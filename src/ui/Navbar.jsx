import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LogoIcon from '../components/icons/LogoIcon';
import Offers from '../components/offers/Offers';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="fixed left-0 top-0 z-50 w-full bg-Beige shadow-md">
      <Offers />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="text-xl font-bold text-mainColor">
            <LogoIcon
              alt="Ouzivale Logo" // Excellent for accessibility
              className="h-9 w-auto object-contain" // Tailwind sets the height and width
            />
          </Link>

          {/*  Middle - Nav Links (desktop only) */}
          <div className="hidden items-center space-x-8 md:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-medium transition-colors ${
                  isActive
                    ? 'border-b-2 border-mainColor pb-1 text-mainColor'
                    : 'text-gray-700 hover:text-mainColor'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/wishlist"
              className={({ isActive }) =>
                `font-medium transition-colors ${
                  isActive
                    ? 'border-b-2 border-mainColor pb-1 text-mainColor'
                    : 'text-gray-700 hover:text-mainColor'
                }`
              }
            >
              Wishlist
            </NavLink>

            <NavLink
              to="/myorder"
              className={({ isActive }) =>
                `font-medium transition-colors ${
                  isActive
                    ? 'border-b-2 border-mainColor pb-1 text-mainColor'
                    : 'text-gray-700 hover:text-mainColor'
                }`
              }
            >
              My Order
            </NavLink>
          </div>

          {/*  - Cart + Mobile Toggle */}
          <div className="flex items-center space-x-4">
            {/*  Cart (visible on all screens now) */}
            <Link to="/cart" className="relative">
              <ShoppingBag className="h-6 w-6 text-gray-700 hover:text-mainColor" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 rounded-full bg-mainColor px-1.5 text-xs text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/*Mobile Toggle (only small screens) */}
            <button
              className="text-gray-700 hover:text-mainColor md:hidden"
              onClick={toggleMenu}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/*  Mobile Menu  */}
      {menuOpen && (
        <div className="border-t bg-white shadow-lg md:hidden">
          <div className="flex flex-col items-center space-y-3 py-3">
            <NavLink
              to="/"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `font-medium ${
                  isActive
                    ? 'text-mainColor'
                    : 'text-gray-700 hover:text-mainColor'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/wishlist"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `font-medium ${
                  isActive
                    ? 'text-mainColor'
                    : 'text-gray-700 hover:text-mainColor'
                }`
              }
            >
              Wishlist
            </NavLink>

            <NavLink
              to="/myorder"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `font-medium ${
                  isActive
                    ? 'text-mainColor'
                    : 'text-gray-700 hover:text-mainColor'
                }`
              }
            >
              My Orders
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
