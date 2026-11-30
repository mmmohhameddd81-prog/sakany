import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import DemoNotice from '../common/DemoNotice';
import ScrollToTop from '../common/ScrollToTop';

export default function PublicLayout() {
  return (
    <div className="site-shell">
      <ScrollToTop />
      <DemoNotice />
      <Navbar />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
