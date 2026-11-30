import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Heart,
  Home,
  LogOut,
  MessageSquareText,
  Settings,
  UserRound,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import DemoNotice from '../common/DemoNotice';
import ScrollToTop from '../common/ScrollToTop';
import Navbar from './Navbar';
import Footer from './Footer';

export default function AccountLayout() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const items = [
    { to: '/account', label: t('account.overview'), icon: Home, end: true },
    { to: '/account/profile', label: t('account.profile'), icon: UserRound },
    { to: '/account/requests', label: t('account.requests'), icon: MessageSquareText },
    { to: '/account/favorites', label: t('account.favorites'), icon: Heart },
    { to: '/account/settings', label: t('account.settings'), icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="site-shell">
      <ScrollToTop />
      <DemoNotice />
      <Navbar />
      <main className="site-main account-page">
        <div className="container">
          <div className="account-header">
            <div>
              <span className="eyebrow">{t('account.title')}</span>
              <h1>{t('account.subtitle')}</h1>
            </div>
            <div className="account-header__user">
              <span className="account-header__avatar"><UserRound size={20} /></span>
              <div>
                <strong>{user?.displayName || t('account.guest')}</strong>
                <small>{user?.email}</small>
              </div>
            </div>
          </div>

          <div className="account-layout">
            <aside className="account-sidebar">
              <nav className="account-nav" aria-label={t('account.title')}>
                {items.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) => (isActive ? 'account-nav__item is-active' : 'account-nav__item')}
                  >
                    <Icon size={18} />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </nav>
              <button type="button" className="account-nav__logout" onClick={handleLogout}>
                <LogOut size={18} />
                <span>{t('account.logout')}</span>
              </button>
              <Link to="/explore" className="account-sidebar__explore">
                {t('account.sendInquiry')} →
              </Link>
            </aside>

            <section className="account-content">
              <Outlet />
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
