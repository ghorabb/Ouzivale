import Marquee from 'react-fast-marquee';
import { useGetOffers } from '../../apis/getOffers';

export default function Offers() {
  const { offers, isPending } = useGetOffers();

  if (isPending || !offers.length) return null;

  return (
    <div className="bg-mainColor py-2 text-Beige">
      <Marquee gradient={false} speed={50} pauseOnHover>
        {offers.map((offer) => (
          <span
            key={offer._id}
            className="mx-6 text-sm font-semibold md:text-base"
          >
            {offer.message}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
