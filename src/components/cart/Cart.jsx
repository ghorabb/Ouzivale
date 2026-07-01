import toast from 'react-hot-toast';
import { useCart } from '../../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } =
    useCart();
  const navigate = useNavigate();

  //  Use finalPrice instead of price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.finalPrice * item.quantity,
    0,
  );

  const handleCheckout = () => {
    // Check if any item quantity exceeds availableItems
    const invalidItem = cart.find(
      (item) => item.quantity > item.availableItems,
    );

    if (invalidItem) {
      toast.error(
        `The quantity of "${invalidItem.name}" exceeds available stock (${invalidItem.availableItems}).`,
      );
      return;
    }

    navigate('/order');
  };

  return (
    <div className="mx-auto mt-14 max-w-5xl px-4 py-12">
      <h1 className="mb-8 text-center text-3xl font-bold text-gray-800 font-secondary text-secondary">
        Shopping Cart 🛒
      </h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-600">
          <p className="text-lg font-medium">Your cart is empty.</p>
          <Link
            to="/"
            className="mt-4 inline-block rounded-lg border border-mainColor bg-mainColor px-5 py-2 text-Beige transition hover:bg-Beige hover:text-mainColor"
          >
            Back to Home
          </Link>
        </div>
      ) : (
        <>
          <div className="grid gap-6">
            {cart.map((item) => (
              <div
                key={item.id || item._id}
                className="flex flex-col rounded-2xl bg-Beige p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.defaultImage?.url}
                    alt={item.name}
                    className="w-24 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 font-secondary text-secondary">
                      {item.name}
                    </h3>

                    {/* Use finalPrice */}
                    <p className="mt-2 font-bold text-mainColor">
                      {Intl.NumberFormat().format(
                        item.finalPrice * item.quantity,
                      )}{' '}
                      EGP
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        onClick={() => decreaseQuantity(item.id || item._id)}
                        className="rounded-full border border-mainColor px-3 py-1 text-gray-700 hover:bg-[#F2E4E6]"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-medium text-gray-800 text-secondary">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseQuantity(item.id || item._id)}
                        className="rounded-full border border-mainColor px-3 py-1 text-gray-700 hover:bg-[#F2E4E6]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-end gap-4 sm:mt-0">
                  <button
                    onClick={() => removeFromCart(item.id || item._id)}
                    className="rounded-lg border border-mainColor px-4 py-2 text-sm font-medium text-mainColor transition hover:bg-[#F2E4E6]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border bg-Beige p-6 shadow-md">
            <div className="flex justify-between text-lg font-semibold text-gray-800 text-secondary">
              <span className="font-secondary text-xl">Total:</span>
              <span>{Intl.NumberFormat().format(totalPrice)} EGP</span>
            </div>

            <button
              onClick={handleCheckout}
              className="mt-6 w-full rounded-lg border border-mainColor bg-mainColor py-3 font-medium text-Beige transition hover:bg-Beige hover:text-mainColor"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
