import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Select from 'react-select';
import { Link } from 'react-router-dom';

import { useCart } from '../../context/CartContext';
import { useApplyCoupon } from '../../apis/applyCoupons';
import { useCreateOrder } from '../../apis/createOrder';

import Loading from '../../ui/Loading';

import { validGovernorates } from '../../data/validGovernorates';
import { governorateCities } from '../../data/governorateCities';
import { useCreateOrderPay } from '../../apis/CreateOrderPay';
import { Banknote, CreditCard } from 'lucide-react';

export default function OrderForm() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();

  const [selectedGovernorate, setSelectedGovernorate] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [deliveryFee, setDeliveryFee] = useState(null);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  const { applyCoupon, isLoading: applyingCoupon } = useApplyCoupon();

  const { createOrder } = useCreateOrder();
  const { createOrderPay } = useCreateOrderPay();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.finalPrice * item.quantity,
    0,
  );

  const discountAmount = (totalPrice * discount) / 100;

  // Governorate
  const handleGovernorateChange = (selected) => {
    const gov = selected?.value || '';
    setSelectedGovernorate(gov);
    setValue('governorate', gov, { shouldValidate: true });
    setSelectedCity('');
    setValue('city', '', { shouldValidate: true });
    setDeliveryFee(null);
  };

  // City + delivery fee
  const handleCityChange = (selected) => {
    const city = selected?.value || '';
    setSelectedCity(city);
    setValue('city', city, { shouldValidate: true });

    let fee = 0;

    // --- ZONE DEFINITIONS ---
    const zone1 = ['Cairo', 'Giza'];
    const zone2 = ['Alexandria'];
    const zone3_delta = [
      'Damietta',
      'Dakahlia',
      'Sharqia',
      'Qalyubia',
      'Kafr El Sheikh',
      'Gharbia',
      'Monufia',
      'Beheira',
    ];
    const zone4_canal = ['Port Said', 'Ismailia', 'Suez'];
    const zone5_upper_red_matruh = [
      'Fayoum',
      'Beni Suef',
      'Minya',
      'Assiut',
      'Sohag',
      'Qena',
      'Luxor',
      'Aswan',
      'Red Sea',
      'North Coast',
    ];
    const zone6_frontier = [
      'North Sinai',
      'South Sinai',
      'New Valley',
      'Matruh',
    ];

    // --- PRICING LOGIC (Base Charge) ---
    if (selectedGovernorate === 'Beheira' && city === 'Damanhour') {
      fee = 50; // Special case for Damanhour in Beheira
    } else if (zone1.includes(selectedGovernorate)) {
      fee = 105; // Zone 1
    } else if (zone2.includes(selectedGovernorate)) {
      fee = 105; // Zone 2
    } else if (zone3_delta.includes(selectedGovernorate)) {
      fee = 110; // Zone 3
    } else if (zone4_canal.includes(selectedGovernorate)) {
      fee = 110; // Zone 4
    } else if (zone5_upper_red_matruh.includes(selectedGovernorate)) {
      fee = 130; // Zone 5
    } else if (zone6_frontier.includes(selectedGovernorate)) {
      fee = 140; // Zone 6
    } else {
      fee = 100; // Default fallback if unknown
    }
    setDeliveryFee(fee);
  };

  // Coupon
  const handleApplyCoupon = () => {
    if (!couponInput.trim()) {
      setCouponError('Please enter a coupon code');
      return;
    }

    applyCoupon(couponInput.trim(), {
      onSuccess: (res) => {
        const discountValue = res?.results?.coupon?.discount || 0;
        if (discountValue) {
          setAppliedCoupon(couponInput);
          setDiscount(discountValue);
          setCouponError('');
          toast.success(`Coupon applied! ${discountValue}% OFF`);
        } else {
          setCouponError('Invalid or expired coupon');
        }
      },
      onError: () => setCouponError('Failed to apply coupon'),
    });
  };

  // SUBMIT
  const onSubmit = (data) => {
    if (!cart.length) return toast.error('Your cart is empty');

    const products = cart.map((item) => ({
      productId: item._id || item.id,
      quantity: item.quantity,
    }));

    const orderData = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      products,
      governorate: selectedGovernorate,
      city: selectedCity,
      address: data.address,
      deliveryFee: deliveryFee || 0,
      paymentMethod: data.paymentMethod,
      ...(data.notes ? { notes: data.notes } : {}),
      ...(appliedCoupon ? { coupon: appliedCoupon } : {}),
    };

    setPlacingOrder(true);

    // CASH ON DELIVERY
    if (data.paymentMethod === 'cash_on_delivery') {
      createOrder(orderData, {
        onSuccess: (res) => {
          toast.success('Order placed successfully!');
          clearCart();
          reset();

          const orderId = res.results.order._id;
          navigate(`/myorder?orderId=${orderId}`);
        },
        onError: (err) =>
          toast.error(err?.response?.data?.message || 'Failed to create order'),
        onSettled: () => setPlacingOrder(false),
      });
    }

    //  ONLINE PAYMENT
    if (data.paymentMethod === 'online_payment') {
      createOrderPay(orderData, {
        onSuccess: (res) => {
          toast.success('Redirecting to payment...');
          const url = res?.paymob?.url;
          clearCart();
          reset();
          if (url) {
            window.location.href = url;
          } else {
            toast.error('Payment URL not found');
          }
        },
        onError: (err) =>
          toast.error(
            err?.response?.data?.message || 'Failed to start payment',
          ),
        onSettled: () => setPlacingOrder(false),
      });
    }
  };

  const governorateOptions = validGovernorates.map((g) => ({
    value: g,
    label: g,
  }));

  const cityOptions = selectedGovernorate
    ? (governorateCities[selectedGovernorate] || []).map((c) => ({
        value: c,
        label: c,
      }))
    : [];

  const selectStyles = {
    control: (base, state) => ({
      ...base,
      borderRadius: '0.5rem',
      padding: '2px',
      borderColor: state.isFocused ? '#31492B' : '#31492B',
      boxShadow: state.isFocused ? '0 0 0 1px #31492B' : 'none',
      '&:hover': { borderColor: '#31492B' },
      backgroundColor: '#F5F2EB',
    }),
    singleValue: (base) => ({ ...base, color: '#374151' }),
    placeholder: (base) => ({ ...base, color: '#9CA3AF' }),
    menu: (base) => ({
      ...base,
      backgroundColor: '#F5F2EB',
      zIndex: 9999,
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? '#E8E3D9' : '#F5F2EB',
      color: '#374151',
      '&:active': { backgroundColor: '#D6CFC4' },
    }),
  };

  return (
    <div className="mx-auto mt-14 max-w-xl rounded-3xl bg-Beige p-8 shadow-lg">
      <h1 className="mb-8 text-center font-secondary text-3xl font-bold text-gray-800">
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className={`space-y-6 ${
          placingOrder ? 'pointer-events-none select-none blur-sm' : ''
        }`}
      >
        {/* First Name & Last Name side by side */}
        <div className="grid grid-cols-2 gap-4">
          {/* First Name */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              First Name
            </label>
            <input
              type="text"
              placeholder="firstName"
              {...register('firstName', {
                required: 'First name is required',
                minLength: {
                  value: 2,
                  message: 'At least 2 characters',
                },
              })}
              className="w-full rounded-lg border border-mainColor bg-lightBeige px-4 py-2 focus:border-mainColor focus:outline-none focus:ring-1 focus:ring-mainColor"
            />
            {errors.firstName && (
              <p className="text-sm text-red-500">{errors.firstName.message}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Last Name
            </label>
            <input
              type="text"
              placeholder="lastName"
              {...register('lastName', {
                required: 'Last name is required',
                minLength: {
                  value: 2,
                  message: 'At least 2 characters',
                },
              })}
              className="w-full rounded-lg border border-mainColor bg-lightBeige px-4 py-2 focus:border-mainColor focus:outline-none focus:ring-1 focus:ring-mainColor"
            />
            {errors.lastName && (
              <p className="text-sm text-red-500">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.(com|net)$/,
                message: 'Email must end with .com or .net',
              },
            })}
            className="w-full rounded-lg border border-mainColor bg-lightBeige px-4 py-2 focus:border-mainColor focus:outline-none focus:ring-1 focus:ring-mainColor"
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block font-medium text-gray-700">Phone</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            {...register('phone', {
              required: 'Phone number is required',
              pattern: {
                value: /^01[0-25][0-9]{8}$/,
                message:
                  'Enter a valid Egyptian number (e.g. 010, 011, 012, 015)',
              },
            })}
            className="w-full rounded-lg border border-mainColor bg-lightBeige px-4 py-2 focus:border-mainColor focus:outline-none focus:ring-1 focus:ring-mainColor"
          />
          {errors.phone && (
            <p className="text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* Governorate */}
        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Governorate
          </label>
          <Select
            options={governorateOptions}
            onChange={handleGovernorateChange}
            placeholder="Select your governorate"
            styles={selectStyles}
            value={
              governorateOptions.find(
                (opt) => opt.value === selectedGovernorate,
              ) || null
            }
          />
          <input
            type="hidden"
            {...register('governorate', {
              required: 'Governorate is required',
            })}
            value={selectedGovernorate}
          />
          {errors.governorate && (
            <p className="text-sm text-red-500">{errors.governorate.message}</p>
          )}
        </div>

        {/* City */}
        <div>
          <label className="mb-2 block font-medium text-gray-700">City</label>
          <Select
            options={cityOptions}
            onChange={handleCityChange}
            placeholder="Select your city"
            styles={selectStyles}
            value={
              cityOptions.find((opt) => opt.value === selectedCity) || null
            }
          />
          <input
            type="hidden"
            {...register('city', { required: 'City is required' })}
            value={selectedCity}
          />
          {errors.city && (
            <p className="text-sm text-red-500">{errors.city.message}</p>
          )}
          {deliveryFee !== null && (
            <p className="mt-1 text-sm text-green-700">
              {deliveryFee === 0 ? (
                <strong>🎉 Free Delivery!</strong>
              ) : (
                <>
                  Delivery Fee: <strong>{deliveryFee} EGP 📦🚚</strong>
                </>
              )}
            </p>
          )}
        </div>

        {/* Address */}
        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Address
          </label>
          <textarea
            placeholder="Enter your full address"
            {...register('address', {
              required: 'Address is required',
            })}
            rows="3"
            className="w-full rounded-lg border border-mainColor bg-lightBeige px-4 py-2 focus:border-mainColor focus:outline-none focus:ring-1 focus:ring-mainColor"
          />
          {errors.address && (
            <p className="text-sm text-red-500">{errors.address.message}</p>
          )}
        </div>

        {/* Coupon */}
        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Coupon (optional)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              className="w-full rounded-lg border border-mainColor bg-lightBeige px-4 py-2 focus:border-mainColor focus:outline-none focus:ring-1 focus:ring-mainColor"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              disabled={applyingCoupon}
              className="flex items-center justify-center rounded-lg bg-mainColor px-4 text-Beige"
            >
              {applyingCoupon ? <Loading /> : 'Apply'}
            </button>
          </div>
          {couponError && (
            <p className="mt-1 text-sm text-red-500">{couponError}</p>
          )}
          {appliedCoupon && !couponError && (
            <div className="mt-1 space-y-1 text-xs text-green-700">
              <p>
                ✅ Coupon <strong>{appliedCoupon}</strong> applied successfully!
              </p>
              <p>
                🎉 You got <strong>{discount}%</strong> OFF (
                <span className="text-red-600">- {discountAmount} EGP</span>)
              </p>
            </div>
          )}
        </div>

        {/* Notes */}
        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Notes (optional)
          </label>
          <textarea
            placeholder="Additional notes"
            {...register('notes')}
            rows="2"
            className="w-full rounded-lg border border-mainColor bg-lightBeige px-4 py-2 focus:border-mainColor focus:outline-none focus:ring-1 focus:ring-mainColor"
          />
        </div>

        {/* Payment Method */}
        <div>
          <label className="mb-3 block font-medium text-gray-700">
            Payment Method
          </label>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Cash on Delivery */}
            <label
              className={`flex cursor-pointer items-center justify-between rounded-xl border p-2 transition ${
                watch('paymentMethod') === 'cash_on_delivery'
                  ? 'border-mainColor bg-[#fff5f5]'
                  : 'border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Banknote className="h-5 w-5 text-mainColor" />
                <span className="font-secondary font-medium text-gray-800">
                  Cash on Delivery
                </span>
              </div>

              <input
                type="radio"
                value="cash_on_delivery"
                {...register('paymentMethod', {
                  required: 'Select a payment method',
                })}
                className="hidden"
              />
            </label>

            {/* Online Payment */}
            <label
              className={`flex cursor-pointer items-center justify-between rounded-xl border p-2 transition ${
                watch('paymentMethod') === 'online_payment'
                  ? 'border-mainColor bg-[#fff5f5]'
                  : 'border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-mainColor" />
                <span className="font-secondary font-medium text-gray-800">
                  Online Payment
                </span>
              </div>

              <input
                type="radio"
                value="online_payment"
                {...register('paymentMethod', {
                  required: 'Select a payment method',
                })}
                className="hidden"
              />
            </label>
          </div>

          {errors.paymentMethod && (
            <p className="mt-1 text-sm text-red-500">
              {errors.paymentMethod.message}
            </p>
          )}
        </div>
        {/* Policies Agreement */}
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              {...register('agreePolicies', {
                required: 'You must agree to the Terms & Condtions policies.',
              })}
              className="mt-1 h-4 w-4 rounded border-mainColor text-mainColor focus:ring-mainColor"
            />

            <span>
              By checking this box, you agree to our{' '}
              <Link
                to="/terms&condtions"
                className="font-semibold text-mainColor hover:underline"
              >
                Terms & Condtions Policies.
              </Link>
            </span>
          </label>

          {errors.agreePolicies && (
            <p className="mt-1 text-sm text-red-500">
              {errors.agreePolicies.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <div>
          <button
            type="submit"
            disabled={placingOrder}
            className="flex w-full items-center justify-center rounded-lg border border-mainColor bg-mainColor py-3 font-semibold text-Beige transition hover:bg-Beige hover:text-mainColor"
          >
            {placingOrder ? <Loading /> : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
}
