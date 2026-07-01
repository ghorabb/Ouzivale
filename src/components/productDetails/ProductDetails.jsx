import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import Loading from '../../ui/Loading';
import { useCart } from '../../context/CartContext';
import { useGetProducts } from '../../apis/getProducts';
import Error from '../../ui/Error';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

function AccordionItem({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-300 py-3">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-lg font-semibold text-gray-800 font-secondary"
      >
        {title}
        <span className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      {open && <div className="mt-2 text-gray-600">{children}</div>}
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart, addToWishlist } = useCart();
  const { products, isLoading, isError } = useGetProducts();

  const [swiperRef, setSwiperRef] = useState(null);

  if (isLoading)
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loading />
      </div>
    );

  if (isError)
    return (
      <div className="flex h-[80vh] items-center justify-center text-red-500">
        <Error />
      </div>
    );

  const product = products.find((p) => p.id === id || p._id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-gray-700">
        <h2 className="mb-4 text-2xl font-semibold">Mug not found</h2>
        <Link to="/" className="text-mainColor hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const sliderImages = [
    product.defaultImage?.url,
    ...(product.images?.map((img) => img.url) || []),
  ].filter(Boolean);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-12 rounded-3xl bg-Beige p-8 shadow-lg md:flex-row">
        {/* IMAGE SLIDER */}
        <div className="md:w-1/2">
          {/* MAIN SLIDER */}
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            loop={sliderImages.length > 1}
            slidesPerView={1}
            onSwiper={setSwiperRef}
            className="rounded-3xl"
          >
            {sliderImages.map((img, index) => (
              <SwiperSlide key={index} className="flex justify-center">
                <img
                  src={img}
                  alt={product.name}
                  className="w-full max-w-sm rounded-3xl object-cover shadow-md"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* THUMBNAILS */}

          {sliderImages.length > 1 && (
            <div className="mt-4 flex justify-center gap-3">
              {sliderImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => swiperRef?.slideToLoop(index)}
                  className="overflow-hidden rounded-lg border border-gray-300 hover:border-none"
                >
                  <img
                    src={img}
                    alt="thumbnail"
                    className="h-20 w-20 object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* PRODUCT INFO */}
        <div className="space-y-4 md:w-1/2">
          <h2 className="border-b border-gray-300 pb-3 text-3xl font-semibold font-secondary">
            {product.name}
          </h2>

          {/* DESCRIPTION */}
          <div className="border-b border-gray-300 pb-4">
            <h3 className="mb-2 text-lg font-semibold text-gray-800 font-secondary">
              Description:
            </h3>
            <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>
          </div>

          {product.howToCare && (
            <AccordionItem title="How to Care">
              <p className="text-sm">{product.howToCare}</p>
            </AccordionItem>
          )}

          {product.details && (
            <AccordionItem title="Additional Details">
              <p className="text-sm">{product.details}</p>
            </AccordionItem>
          )}

          {product.capacity && (
            <AccordionItem title="Capacity">
              <p className="text-sm">{product.capacity}</p>
            </AccordionItem>
          )}

          {product.measurement && (
            <AccordionItem title="Measurement">
              <p className="text-sm">{product.measurement}</p>
            </AccordionItem>
          )}

          {/* PRICE */}
          <div className="flex items-center gap-3 border-b border-gray-200 pb-4">
            <h3 className="text-lg font-semibold text-gray-800 font-secondary">Price:</h3>
            {product.finalPrice && product.price !== product.finalPrice ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 line-through">
                  {Intl.NumberFormat().format(product.price)} EGP
                </span>
                <span className="text-sm font-bold text-mainColor lg:text-2xl">
                  {Intl.NumberFormat().format(product.finalPrice)} EGP
                </span>
              </div>
            ) : (
              <span className="text-sm font-bold text-mainColor lg:text-2xl">
                {Intl.NumberFormat().format(product.price)} EGP
              </span>
            )}
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col gap-3 pt-4 md:flex-row">
            <button
              onClick={() => addToCart(product)}
              disabled={product.availableItems === 0}
              className={`rounded-lg border border-mainColor px-6 py-2 text-sm font-medium transition ${
                product.availableItems === 0
                  ? 'cursor-not-allowed bg-gray-300 text-gray-500'
                  : 'bg-mainColor text-Beige hover:bg-Beige hover:text-mainColor'
              }`}
            >
              Add to Cart
            </button>

            <button
              onClick={() => addToWishlist(product)}
              className="rounded-lg border border-mainColor px-6 py-2 text-sm font-medium text-mainColor transition hover:bg-[#F2E4E6]"
            >
              Add to Wishlist
            </button>
          </div>

          <Link
            to="/"
            className="mt-4 inline-block text-sm text-mainColor hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
