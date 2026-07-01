import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom';

import AppLayout from './ui/AppLayout';
import Error from './ui/Error';
import Wishlist from './components/wishlist/Wishlist';
import MyOrder from './components/myOrder/MyOrder';
import Cart from './components/cart/Cart';
import ProductDetails from './components/productDetails/ProductDetails';
import OrderForm from './components/orderForm/OrderForm';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from './components/home/Home';
import TermsAndCondtions from './components/termsAndCondtions/TermsAndCondtions';
import ShippingAndDelivery from './components/ShippingAndDelivery/ShippingAndDelivery';
import RefundsAndExchanges from './components/RefundsAndExchanges/RefundsAndExchanges';
import PrivacyAndPolicy from './components/PrivacyAndPolicy/PrivacyAndPolicy';
import { Offline } from 'react-detect-offline';

const queryClient = new QueryClient();

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<AppLayout />} errorElement={<Error />}>
      <Route index element={<Home />} />
      <Route path="wishlist" element={<Wishlist />} />
      <Route path="myorder" element={<MyOrder />} />
      <Route path="cart" element={<Cart />} />
      <Route path="product/:id" element={<ProductDetails />} />
      <Route path="order" element={<OrderForm />} />
      <Route path="terms&condtions" element={<TermsAndCondtions />} />
      <Route path="shipping&delivery" element={<ShippingAndDelivery />} />
      <Route path="refund&exchanges" element={<RefundsAndExchanges />} />
      <Route path="privacy&policy" element={<PrivacyAndPolicy />} />
    </Route>,
  ),
);

export default function App() {
  return (
    <CartProvider>
      <QueryClientProvider client={queryClient}>
        <Offline>
          <div
            style={{
              position: 'fixed',
              bottom: '20px',
              left: '20px',
              background: '#7B2E3A',
              color: '#F5F2EB',
              padding: '10px 16px',
              borderRadius: '16px',
              zIndex: 1000,
              minWidth: '200px',
              textAlign: 'center',
            }}
          >
            You are currently offline!
          </div>
        </Offline>
        <RouterProvider router={router} />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 1500,
            style: {
              background: '#333',
              color: '#fff',
              fontSize: '14px',
              borderRadius: '8px',
            },
            success: {
              iconTheme: {
                primary: '#22c55e', // green
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444', // red
                secondary: '#fff',
              },
            },
          }}
        />
      </QueryClientProvider>
    </CartProvider>
  );
}
