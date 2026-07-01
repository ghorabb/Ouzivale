import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetOrderById } from '../../apis/getOrderById';
import Loading from '../../ui/Loading';
import { toast } from 'react-hot-toast';

export default function MyOrder() {
  const [searchParams] = useSearchParams();
  const initialOrderId =
    searchParams.get('orderId') || localStorage.getItem('lastOrderId') || '';

  const [orderId, setOrderId] = useState(initialOrderId);
  const [inputValue, setInputValue] = useState(initialOrderId);

  const { data: order, isLoading, isError } = useGetOrderById(orderId);

  useEffect(() => {
    if (isError) toast.error('Order not found!');
  }, [isError]);

  useEffect(() => {
    if (order && order.id) {
      localStorage.setItem('lastOrderId', order.id);
      localStorage.setItem('lastOrderData', JSON.stringify(order));
    }
  }, [order]);

  useEffect(() => {
    if (!orderId) {
      const savedOrderId = localStorage.getItem('lastOrderId');
      const savedOrderData = localStorage.getItem('lastOrderData');
      if (savedOrderId && savedOrderData) {
        setOrderId(savedOrderId);
        setInputValue(savedOrderId);
      }
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      toast.error('Please enter an Order ID');
      return;
    }
    setOrderId(inputValue.trim());
  };

  return (
    <div className="mx-auto mt-14 max-w-4xl p-6">
      <h1 className="mb-6 text-center text-3xl font-bold text-gray-800 font-secondary">
        My Order 🧾
      </h1>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="mb-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
      >
        <input
          type="text"
          placeholder="Enter your Order ID"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full max-w-md rounded-lg border border-mainColor bg-lightBeige px-4 py-2 focus:border-mainColor focus:outline-none focus:ring-1 focus:ring-mainColor"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-mainColor px-4 py-2 text-Beige transition hover:bg-Beige hover:text-mainColor lg:w-24"
        >
          Search
        </button>
      </form>

      {/* Loading */}
      {isLoading && (
        <div className="flex justify-center">
          <Loading />
        </div>
      )}

      {/* No order yet */}
      {!isLoading && !order && (
        <p className="text-center text-gray-600">
          Enter an Order ID to view your order details.
        </p>
      )}

      {/* Order Details */}
      {order && (
        <div className="rounded-2xl bg-Beige p-6 shadow-lg">
          <div className="mb-6 border-b border-gray-300 pb-4 text-start sm:text-left">
            <h2 className="text-lg font-semibold text-center text-gray-800 sm:text-xl">
              Order ID:{' '}
              <span className="text-base text-mainColor sm:text-lg">
                {order.id}
              </span>
            </h2>

            <p className="mt-2 text-gray-600">
              Status:{' '}
              <span className="font-medium text-mainColor">{order.status}</span>
            </p>

            <div className="text-gray-600">
              <p>Governorate: {order.governorate}</p>
              <p>City: {order.city}</p>
            </div>

            <p className="text-gray-600">Address: {order.address}</p>
          </div>

          {/* Products */}
          <div className="space-y-4">
            {order.products.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-xl border border-gray-300 bg-lightBeige p-4 sm:flex-row"
              >
                <img
                  src={item.productId?.defaultImage?.url}
                  alt={item.name}
                  className="h-32 w-32 rounded-xl object-cover"
                />
                <div className="flex flex-col justify-between">
                  <h3 className="text-lg font-semibold text-gray-800 font-secondary">
                    {item.name}
                  </h3>
                  <p className="text-gray-600">Quantity: {item.quantity}</p>
                  <p className="text-gray-700">
                    Item Price:{' '}
                    <span className="font-medium">{item.itemPrice} EGP</span>
                  </p>
                  <p className="text-gray-700">
                    Total:{' '}
                    <span className="font-medium">{item.totalPrice} EGP</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 rounded-xl bg-lightBeige p-4 text-left">
            {order.coupon && (
              <p className="overflow-hidden text-ellipsis whitespace-nowrap text-sm text-gray-700 sm:text-base">
                Coupon <strong>{order.coupon.code}</strong>{' '}
                <span className="text-green-600">
                  ({order.coupon.discount}% off)
                </span>
              </p>
            )}
            <p className="whitespace-nowrap text-sm text-gray-700 sm:text-base">
              Delivery Fee: {order.deliveryFee} EGP
            </p>
            <p className="mt-2 whitespace-nowrap text-lg font-bold text-mainColor sm:text-xl">
              Final Price: {order.finalPrice} EGP
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
