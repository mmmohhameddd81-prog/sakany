import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, LayoutDashboard, LogOut, Menu, UserRound, X } from 'lucide-react';
import Logo from '../common/Logo';
import LanguageSwitcher from '../common/LanguageSwitcher';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { useFavorites } from '../../contexts/FavoritesContext';

export default function Navbar() {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const links = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/explore', label: t('nav.explore') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const handleLogout = async () => {
    await logout();
    setOpen(false);
    navigate('/');
  };

  const navClass = ({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link');

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />

        <nav className="main-nav" aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navClass}>
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/favorites" className={navClass}>
            {t('nav.favorites')}
            {favorites.length > 0 && <span className="nav-count">{favorites.length}</span>}
          </NavLink>
        </nav>

        <div className="header-actions">
          <LanguageSwitcher />
          {user ? (
            <>
              <NavLink to="/account" className="header-user" title={user.displayName || user.email}>
                <span className="header-user__avatar">
                  <UserRound size={16} />
                </span>
                <span className="header-user__name">{user.displayName || t('nav.dashboard')}</span>
              </NavLink>
              <button type="button" className="header-logout" onClick={handleLogout} title={t('nav.logout')}>
                <LogOut size={17} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="header-login">
                {t('nav.login')}
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                {t('nav.register')}
              </Link>
            </>
          )}
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? t('nav.closeMenu') : t('nav.menu')}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile">
          <div className="container mobile-nav__inner">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={navClass}>
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/favorites" className={navClass}>
              {t('nav.favorites')}
              {favorites.length > 0 && <span className="nav-count">{favorites.length}</span>}
            </NavLink>
            <div className="mobile-nav__divider" />
            {user ? (
              <>
                <NavLink to="/account" className={navClass}>
                  <LayoutDashboard size={16} /> {t('nav.dashboard')}
                </NavLink>
                <button type="button" className="nav-link nav-link--button" onClick={handleLogout}>
                  <LogOut size={16} /> {t('nav.logout')}
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navClass}>
                  {t('nav.login')}
                </NavLink>
                <NavLink to="/register" className={navClass}>
                  {t('nav.register')}
                </NavLink>
              </>
            )}
            <div className="mobile-nav__footer">
              <Heart size={15} /> {t('hero.trust')}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
