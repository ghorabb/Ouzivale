import { Link } from 'react-router-dom';
import { FaInstagram, FaWhatsapp, FaTiktok } from 'react-icons/fa';
import { useState } from 'react';
import LogoIcon from '../components/icons/LogoIcon';
import { useSubscribeNews } from '../apis/useSubscribeNews';

export default function Footer() {
  const [email, setEmail] = useState('');
  const subscribeMutation = useSubscribeNews();

  const handleSubscribe = () => {
    if (!email.trim()) return;

    subscribeMutation.mutate(email, {
      onSuccess: () => {
        setEmail('');
      },
      onError: () => {
        console.log('Failed to subscribe');
      },
    });
  };

  return (
    <footer className="mt-20 rounded-tl-3xl rounded-tr-3xl bg-Beige text-gray-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col md:w-1/4">
          <LogoIcon
            alt="Ouzivale Logo"
            className="h-8 mb-4"
          />
          <p className="text-gray-800 font-secondary">
            At Ouzivale, we believe in the small joys, the kind that fit in your hands and stay in your heart.
          </p>
        </div>

        {/* Newsletter Subscription */}
        <div className="flex flex-col md:w-1/3">
          <h3 className="mb-4 font-semibold font-secondary text-lg">
            Subscribe, so you never miss a cozy moment.
          </h3>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-lg border border-mainColor bg-lightBeige px-4 py-2 focus:border-mainColor focus:outline-none focus:ring-1 focus:ring-mainColor"
            />
            <button
              onClick={handleSubscribe}
              disabled={subscribeMutation.isPending}
              className="rounded-lg bg-mainColor px-4 py-2 text-Beige transition hover:bg-Beige hover:text-mainColor disabled:opacity-50"
            >
              {subscribeMutation.isPending ? 'Sending...' : 'Get News'}
            </button>
          </div>
        </div>

        {/* Links & Contact */}
        <div className="flex flex-col md:w-1/4">
          <h3 className="mb-2 font-semibold">Links</h3>
          <Link
            to="/privacy&policy"
            className="mt-2 inline-block rounded-lg border border-mainColor bg-mainColor px-4 py-2 text-center text-sm text-Beige transition hover:bg-Beige hover:text-mainColor"
          >
            Privacy and Policy
          </Link>
          <Link
            to="/terms&condtions"
            className="mt-2 inline-block rounded-lg border border-mainColor bg-mainColor px-4 py-2 text-center text-sm text-Beige transition hover:bg-Beige hover:text-mainColor"
          >
            Terms and Conditions
          </Link>
          <Link
            to="/shipping&delivery"
            className="mt-2 inline-block rounded-lg border border-mainColor bg-mainColor px-4 py-2 text-center text-sm text-Beige transition hover:bg-Beige hover:text-mainColor"
          >
            Shipping and Delivery
          </Link>
          <Link
            to="/refund&exchanges"
            className="mt-2 inline-block rounded-lg border border-mainColor bg-mainColor px-4 py-2 text-center text-sm text-Beige transition hover:bg-Beige hover:text-mainColor"
          >
            Refunds and Exchanges
          </Link>

          <h3 className="mb-2 mt-6 font-semibold">Get in touch</h3>
          <p className="text-sm text-gray-700">
            For any inquires, contact us at{' '}
            <a
              href="mailto:ouzivale.eg@gmail.com"
              className="text-mainColor underline"
            >
              ouzivale.eg@gmail.com
            </a>
          </p>
          <div className="mt-2 flex gap-4">
            <a
              href="https://www.instagram.com/ouzivale"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mainColor hover:text-[#6b2933]"
            >
              <FaInstagram className="h-6 w-6" />
            </a>
            <a
              href="https://www.tiktok.com/@ouzivale"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mainColor hover:text-[#6b2933]"
            >
              <FaTiktok className="h-6 w-6" />
            </a>
            <a
              href="https://wa.me/201037512345"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mainColor hover:text-[#6b2933]"
            >
              <FaWhatsapp className="h-6 w-6" />
            </a>
          </div>
          {/* address */}
          <div className="mt-2 text-sm text-gray-700">
            <h3 className="font-semibold">Address</h3>
            <p>Damanhour, Beheira, Egypt</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-300 bg-Beige py-4 text-center text-sm text-gray-600">
        &copy; {new Date().getFullYear()} Ouzivale. <br /> Powered by{' '}
        <a
          href="https://github.com/yousefnasra"
          target="_blank"
          rel="noopener noreferrer"
          className="text-mainColor underline hover:underline"
        >
          Yousef Nasra
        </a>
        . All rights reserved.
      </div>
    </footer>
  );
}