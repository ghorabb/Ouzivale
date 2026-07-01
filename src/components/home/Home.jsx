import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Slider from '../../ui/Slider';
import { useGetProducts } from '../../apis/getProducts';
import Loading from '../../ui/Loading';
import Error from '../../ui/Error';
import { useState, useEffect, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// Custom debounce hook
function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

export default function Home() {
  const navigate = useNavigate();
  const { addToCart, addToWishlist } = useCart();

  const [keyword, setKeyword] = useState('');
  const debouncedKeyword = useDebounce(keyword, 500);
  const [sortBy, setSortBy] = useState('');

  const { products, isLoading, isError } = useGetProducts(debouncedKeyword);

  const heroImages = [
    {
      mobile:
        'https://res.cloudinary.com/dx9zy1zqr/image/upload/v1768481092/banner_1_citbf3.webp',
      desktop:
        'https://res.cloudinary.com/dx9zy1zqr/image/upload/v1768482943/banner_2_citbf3_10fe9b.jpg',
    },
    {
      mobile:
        'https://res.cloudinary.com/dx9zy1zqr/image/upload/v1768481092/banner_1_citbf3.webp',
      desktop:
        'https://res.cloudinary.com/dx9zy1zqr/image/upload/v1768482943/banner_2_citbf3_10fe9b.jpg',
    },
    {
      mobile:
        'https://res.cloudinary.com/dx9zy1zqr/image/upload/v1768481092/banner_1_citbf3.webp',
      desktop:
        'https://res.cloudinary.com/dx9zy1zqr/image/upload/v1768482943/banner_2_citbf3_10fe9b.jpg',
    },
  ];

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    let temp = [...products];

    if (sortBy === 'high') temp.sort((a, b) => b.finalPrice - a.finalPrice);
    if (sortBy === 'low') temp.sort((a, b) => a.finalPrice - b.finalPrice);
    if (sortBy === 'bestseller')
      temp.sort((a, b) => (b.soldItems || 0) - (a.soldItems || 0));

    return temp;
  }, [products, sortBy]);

  const scrollToProducts = () => {
    const el = document.getElementById('explore-products');
    if (!el) return;

    const yOffset = -120;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero">
        {heroImages.length > 1 ? (
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
            pagination={{ clickable: true }}
            className="hero-swiper swiper-pagination-mainColor"
          >
            {heroImages.map((img, index) => {
              const desktop800 = img.desktop.replace(
                '/upload/',
                '/upload/f_auto,q_auto,c_fill,g_auto,w_800,dpr_auto/',
              );
              const desktop1600 = img.desktop.replace(
                '/upload/',
                '/upload/f_auto,q_auto,c_fill,g_auto,w_1600,dpr_auto/',
              );
              const desktop2400 = img.desktop.replace(
                '/upload/',
                '/upload/f_auto,q_auto,c_fill,g_auto,w_2400,dpr_auto/',
              );

              return (
                <SwiperSlide key={index}>
                  <div className="relative">
                    <picture>
                      <source
                        media="(max-width:600px)"
                        srcSet={`${img.mobile} 800w`}
                        sizes="100vw"
                      />
                      <source
                        media="(min-width:601px)"
                        srcSet={`${desktop800} 800w, ${desktop1600} 1600w, ${desktop2400} 2400w`}
                        sizes="100vw"
                      />
                      <img
                        src={img.mobile}
                        alt="Hero"
                        className="hero-img"
                        fetchpriority={index === 0 ? 'high' : 'auto'}
                      />
                    </picture>

                    {/* button */}

                    <div className="absolute inset-0 bg-black/40" />
                    <button
                      onClick={scrollToProducts}
                      className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 rounded-full bg-mainColor px-8 py-3 text-sm font-semibold text-Beige shadow-lg transition hover:scale-105 hover:bg-Beige hover:text-mainColor lg:bottom-24"
                    >
                      Shop Now
                    </button>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        ) : (
          (() => {
            const img = heroImages[0];

            const desktop800 = img.desktop.replace(
              '/upload/',
              '/upload/f_auto,q_auto,c_fill,g_auto,w_800,dpr_auto/',
            );
            const desktop1600 = img.desktop.replace(
              '/upload/',
              '/upload/f_auto,q_auto,c_fill,g_auto,w_1600,dpr_auto/',
            );
            const desktop2400 = img.desktop.replace(
              '/upload/',
              '/upload/f_auto,q_auto,c_fill,g_auto,w_2400,dpr_auto/',
            );

            return (
              <div className="relative">
                <picture>
                  <source
                    media="(max-width:600px)"
                    srcSet={`${img.mobile} 800w`}
                    sizes="100vw"
                  />
                  <source
                    media="(min-width:601px)"
                    srcSet={`${desktop800} 800w, ${desktop1600} 1600w, ${desktop2400} 2400w`}
                    sizes="100vw"
                  />
                  <img
                    src={img.mobile}
                    alt="Hero"
                    className="hero-img"
                    fetchpriority="high"
                  />
                </picture>

                {/* button */}
                <div className="absolute inset-0 bg-black/40" />
                <button
                  onClick={scrollToProducts}
                  className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 rounded-full bg-mainColor px-8 py-3 text-sm font-semibold text-Beige shadow-lg transition hover:scale-105 hover:bg-Beige hover:text-mainColor lg:bottom-24"
                >
                  Shop Now
                </button>
              </div>
            );
          })()
        )}
      </section>

      {/* ================= PRODUCTS ================= */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <Slider />

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1
            id="explore-products"
            className="font-secondary text-3xl font-bold text-gray-800"
          >
            Explore Our Products
          </h1>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {/* SEARCH BAR */}
            <input
              type="text"
              placeholder="Search mugs..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 text-base outline-none focus:border-mainColor sm:w-[220px]"
            />

            {/* SORT */}
            <select
              className="rounded-xl border border-mainColor px-3 py-2 text-sm focus:outline-none"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="">Sort by Price</option>
              <option value="high">High to Low</option>
              <option value="low">Low to High</option>
              <option value="bestseller">Bestseller</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex h-[40vh] items-center justify-center">
            <Loading />
          </div>
        ) : isError ? (
          <div className="flex h-[40vh] items-center justify-center text-red-500">
            <Error />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-700">
            <h2 className="mb-4 text-2xl font-semibold">No Products Found</h2>
            <button
              onClick={() => setKeyword('')}
              className="font-secondary text-mainColor underline hover:text-gray-800"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const isDiscounted = product.price !== product.finalPrice;

              return (
                <div
                  key={product.id}
                  className="group relative flex flex-col rounded-2xl border border-Beige bg-Beige p-3 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl lg:p-4"
                >
                  <div
                    className="relative cursor-pointer overflow-hidden rounded-xl"
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    {product.availableItems === 0 ? (
                      <span className="absolute left-[-32px] top-[22px] w-[120px] -rotate-45 bg-mainColor py-[2px] text-center text-[10px] font-semibold text-Beige shadow-md">
                        Out of Stock
                      </span>
                    ) : product.availableItems <= 5 ? (
                      <span className="absolute left-[-32px] top-[22px] w-[120px] -rotate-45 bg-mainColor py-[2px] text-center text-[10px] font-semibold text-Beige shadow-md">
                        Only {product.availableItems} left
                      </span>
                    ) : null}

                    <img
                      src={product.defaultImage?.url}
                      alt={product.name}
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  <div className="mt-2 text-center lg:mt-4">
                    <h2 className="font-secondary text-lg font-semibold text-gray-800">
                      {product.name}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                      {product.bio}
                    </p>

                    <div className="mt-3 h-[50px]">
                      {isDiscounted ? (
                        <>
                          <p className="text-sm text-mainColor line-through">
                            {Intl.NumberFormat().format(product.price)} EGP
                          </p>
                          <p className="text-lg font-bold text-mainColor">
                            {Intl.NumberFormat().format(product.finalPrice)} EGP
                          </p>
                        </>
                      ) : (
                        <p className="text-lg font-bold text-mainColor">
                          {Intl.NumberFormat().format(product.price)} EGP
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col gap-2 lg:mt-5">
                    <button
                      onClick={() => addToCart(product)}
                      disabled={product.availableItems === 0}
                      className={`rounded-lg border border-mainColor py-2 text-sm font-medium transition ${
                        product.availableItems === 0
                          ? 'cursor-not-allowed bg-gray-300 text-gray-500'
                          : 'bg-mainColor text-Beige hover:bg-Beige hover:text-mainColor'
                      }`}
                    >
                      Add to Cart
                    </button>

                    <button
                      onClick={() => addToWishlist(product)}
                      className="rounded-lg border border-mainColor py-2 text-sm font-medium text-mainColor transition hover:bg-[#F2E4E6]"
                    >
                      Add to Wishlist
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}