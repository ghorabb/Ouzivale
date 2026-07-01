import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-lightBeige text-gray-800">
      <Navbar />
      <main className="mt-6 flex-1 pt-8">
        <ScrollToTop />
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
