import { Link } from 'react-router-dom';
import { Home, ShieldCheck } from 'lucide-react';
import Logo from '../common/Logo';
import { useLanguage } from '../../contexts/LanguageContext';

const image =
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=85';

export default function AuthLayout({ title, subtitle, children }) {
  const { t } = useLanguage();
  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-card__panel">
          <div className="auth-card__panel-bg" style={{ backgroundImage: `url(${image})` }} />
          <div className="auth-card__panel-overlay" />
          <div className="auth-card__panel-content">
            <Logo light />
            <div>
              <span className="auth-card__panel-icon"><Home size={22} /></span>
              <h2>{t('auth.sideTitle')}</h2>
              <p>{t('auth.sideText')}</p>
            </div>
            <div className="auth-card__panel-footer"><ShieldCheck size={16} /> SAKANY</div>
          </div>
        </div>

        <div className="auth-card__form">
          <div className="auth-card__mobile-logo"><Logo /></div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
