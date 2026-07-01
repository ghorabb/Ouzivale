import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const stored = localStorage.getItem('cart');
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const stored = localStorage.getItem('wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      return [];
    }
  });

  // ✅ Save on change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // ---------- CART ----------
  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (!exists) {
      const updatedCart = [...cart, { ...product, quantity: 1 }];
      setCart(updatedCart);

      // remove from wishlist if it exists
      const updatedWishlist = wishlist.filter((item) => item.id !== product.id);
      setWishlist(updatedWishlist);

      toast.success('Added to cart successfully!', {
        position: 'top-center',
        duration: 2000,
        className: 'text-center font-semibold',
      });
    } else {
      toast('Item already in cart', {
        position: 'top-center',
        duration: 1500,
      });
    }
  };

  const removeFromCart = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    toast.error('Removed from cart', {
      position: 'top-center',
      duration: 2000,
      className: 'text-center font-semibold',
    });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item,
    );
    setCart(updated);
  };
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  // ✅ increase / decrease quantity
  const increaseQuantity = (id) => {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    updateQuantity(id, item.quantity + 1);
  };

  const decreaseQuantity = (id) => {
    const item = cart.find((i) => i.id === id);
    if (!item) return;

    // ✅ remove from cart if quantity would drop to 0
    if (item.quantity <= 1) {
      removeFromCart(id);
      return;
    }

    updateQuantity(id, item.quantity - 1);
  };

  // ---------- WISHLIST ----------
  const addToWishlist = (product) => {
    const exists = wishlist.find((item) => item.id === product.id);
    if (!exists) {
      const updatedWishlist = [...wishlist, product];
      setWishlist(updatedWishlist);
      toast.success('Added to wishlist', {
        position: 'top-center',
        duration: 2000,
        className: 'text-center font-semibold',
      });
    } else {
      toast('Item already in wishlist', {
        position: 'top-center',
        duration: 1500,
      });
    }
  };

  const removeFromWishlist = (id) => {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    toast.error('Removed from wishlist', {
      position: 'top-center',
      duration: 2000,
      className: 'text-center font-semibold',
    });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        addToWishlist,
        removeFromWishlist,
        updateQuantity,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
