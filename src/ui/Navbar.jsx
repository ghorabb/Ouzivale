import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LogoIcon from '../components/icons/LogoIcon';
import Offers from '../components/offers/Offers';
import CartIcon from '../components/cartIcon/LogoIcon';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="fixed left-0 top-0 z-50 w-full bg-Beige shadow-md">
      <Offers />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. Added 'relative' to anchor the mobile absolute logo */}
        <div className="relative flex h-16 items-center justify-between">

          {/* LEFT SIDE: Menu Toggle + Logo + Desktop Links */}
          <div className="flex items-center">
            {/* Mobile Toggle */}
            <button
              className="mr-4 text-gray-700 hover:text-mainColor md:hidden"
              onClick={toggleMenu}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo: Center on mobile, left on desktop */}
            <Link
              to="/"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-bold text-mainColor md:static md:translate-x-0 md:translate-y-0"
            >
              <LogoIcon
                alt="Ouzivale Logo"
                className="h-6"
              />
            </Link>

            {/* Middle - Nav Links (desktop only) */}
            <div className="hidden items-center space-x-8 md:ml-8 md:flex">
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
          </div>

          {/* RIGHT SIDE: Cart */}
          <div className="flex items-center">
            <Link to="/cart" className="relative">
              <CartIcon className="h-6 w-6 text-gray-700 hover:text-mainColor" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 rounded-full bg-mainColor px-1.5 text-xs text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu  */}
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