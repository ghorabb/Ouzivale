import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { useGetProducts } from '../apis/getProducts';
import Loading from './Loading';
import Error from './Error';

export default function Slider() {
  const navigate = useNavigate();
  const { products, isLoading, isError } = useGetProducts();

  const groupedByCategory = products.reduce((acc, product) => {
    const category = product.category || 'Other';

    if (!acc[category]) acc[category] = [];
    acc[category].push(product);

    return acc;
  }, {});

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

  if (Object.keys(groupedByCategory).length === 0) return null;

  return (
    <div className="mb-10 w-full">
      {/* Mobile sliders */}
      <div className="block space-y-10 md:hidden">
        {Object.entries(groupedByCategory).map(
          ([category, items]) =>
            items.length > 0 && (
              <div key={category}>
                <h2 className="mb-4 text-lg font-bold capitalize text-gray-800 font-secondary">
                  {category}
                </h2>

                <Swiper
                  modules={[Autoplay]}
                  slidesPerView={2}
                  spaceBetween={16}
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                  }}
                  loop={items.length > 2}
                  className="pb-4"
                >
                  {items.map((product) => {
                    const isDiscounted = product.price !== product.finalPrice;

                    return (
                      <SwiperSlide key={product.id}>
                        <div
                          onClick={() => navigate(`/product/${product.id}`)}
                          className="relative w-full cursor-pointer overflow-hidden rounded-2xl bg-Beige shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                        >
                          {/* Stock ribbon */}
                          {product.availableItems === 0 ? (
                            <span className="absolute left-[-32px] top-[22px] z-20 w-[120px] -rotate-45 bg-mainColor py-[2px] text-center text-[10px] font-semibold text-Beige shadow-md">
                              Out of Stock
                            </span>
                          ) : product.availableItems <= 5 ? (
                            <span className="absolute left-[-32px] top-[22px] z-20 w-[120px] -rotate-45 bg-mainColor py-[2px] text-center text-[10px] font-semibold text-Beige shadow-md">
                              Only {product.availableItems} left
                            </span>
                          ) : null}

                          <img
                            src={
                              product.defaultImage?.url || product.defaultImage
                            }
                            alt={product.name}
                            className="h-[150px] w-full rounded-t-2xl object-cover transition-transform duration-300 hover:scale-105"
                          />

                          <div className="flex h-[90px] flex-col justify-center p-3 text-center">
                            <h3 className="truncate text-sm font-semibold text-gray-800 font-secondary">
                              {product.name}
                            </h3>

                            <div className="mt-1">
                              {isDiscounted ? (
                                <>
                                  <p className="text-xs text-gray-400 line-through">
                                    {Intl.NumberFormat().format(product.price)}{' '}
                                    EGP
                                  </p>
                                  <p className="text-sm font-bold text-mainColor">
                                    {Intl.NumberFormat().format(
                                      product.finalPrice,
                                    )}{' '}
                                    EGP
                                  </p>
                                </>
                              ) : (
                                <p className="text-sm font-bold text-mainColor">
                                  {Intl.NumberFormat().format(product.price)}{' '}
                                  EGP
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </div>
            ),
        )}
      </div>

      <div className="hidden md:block"></div>
    </div>
  );
}
