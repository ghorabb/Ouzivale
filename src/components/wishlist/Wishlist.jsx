import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="mx-auto mt-14 flex max-w-5xl flex-col items-center justify-center p-4 px-4 py-12 text-center md:p-8">
        <h2 className="mb-4 text-2xl font-semibold text-gray-700">
          Your wishlist is empty
        </h2>
        <Link
          to="/"
          className="rounded-full border border-mainColor bg-mainColor px-6 py-2 text-Beige transition-all hover:bg-Beige hover:text-mainColor"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-14 max-w-5xl p-4 px-4 py-12 md:p-8">
      <h1 className="mb-8 text-center text-3xl font-bold text-gray-800 font-secondary">
        My Wishlist
      </h1>

      <div className="grid gap-6">
        {wishlist.map((item) => (
          <div
            key={item.id || item._id}
            className="flex flex-col items-center justify-between rounded-2xl bg-Beige p-4 shadow-md transition-all hover:shadow-lg md:flex-row"
          >
            {/* Left: image + info */}
            <div className="flex w-full items-center gap-4 md:w-auto">
              <Link to={`/product/${item.id || item._id}`}>
                <img
                  src={item.defaultImage?.url}
                  alt={item.name}
                  className="w-24 flex-shrink-0 rounded-xl object-cover"
                />
              </Link>

              <div className="flex-1 text-center md:text-left">
                <Link to={`/product/${item.id || item._id}`}>
                  <h2 className="text-lg font-semibold text-gray-800 font-secondary transition-colors hover:text-mainColor">
                    {item.name}
                  </h2>
                </Link>

                {/*  Use finalPrice */}
                <p className="mt-1 font-semibold text-mainColor">
                  {Intl.NumberFormat().format(item.finalPrice)} EGP
                </p>

                <button
                  onClick={() => removeFromWishlist(item.id || item._id)}
                  className="mt-2 text-sm font-medium text-mainColor hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>

            {/* Right: Add to Cart button */}
            <button
              onClick={() => addToCart(item)}
              disabled={item.availableItems === 0}
              className={`mt-4 rounded-full border border-mainColor bg-mainColor px-5 py-2 font-medium transition-all md:mt-0 md:w-auto${
                item.availableItems === 0
                  ? 'cursor-not-allowed bg-gray-300 text-gray-500'
                  : 'bg-mainColor text-Beige hover:bg-Beige hover:text-mainColor'
              }`}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
