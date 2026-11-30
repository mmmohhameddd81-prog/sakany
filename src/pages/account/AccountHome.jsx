import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MessageSquareText, UserRound } from 'lucide-react';
import Alert from '../../components/common/Alert';
import Spinner from '../../components/common/Spinner';
import { useAuth } from '../../contexts/AuthContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useInquiries } from '../../hooks/useInquiries';
import { useProperties } from '../../hooks/useProperties';
import { formatDate, localized } from '../../utils/format';
import { isFirebaseConfigured } from '../../firebase/firebase';

export default function AccountHome() {
  const { user } = useAuth();
  const { favorites } = useFavorites();
  const { t, language } = useLanguage();
  const { inquiries, loading } = useInquiries(user?.uid);
  const { properties } = useProperties();

  const quickLinks = [
    { to: '/account/profile', label: t('account.profile'), icon: UserRound },
    { to: '/account/requests', label: t('account.requests'), icon: MessageSquareText },
    { to: '/account/favorites', label: t('account.favorites'), icon: Heart },
  ];

  const propertyTitle = (id) => {
    const property = properties.find((item) => item.id === id);
    return property ? localized(property, 'title', language) : id;
  };

  return (
    <div className="account-panel">
      {user?.displayName && (
        <Alert type="success">{t('account.welcome', { name: user.displayName })}</Alert>
      )}

      <div className="account-intro">
        <h2>{user?.displayName ? t('account.welcome', { name: user.displayName }) : t('account.welcomeGeneric')}</h2>
        <p>{t('account.subtitle')}</p>
      </div>

      <div className="account-stats">
        <div className="account-stat">
          <span className="account-stat__icon"><MessageSquareText size={20} /></span>
          <strong>{inquiries.length}</strong>
          <span>{t('account.statRequests')}</span>
        </div>
        <div className="account-stat">
          <span className="account-stat__icon"><Heart size={20} /></span>
          <strong>{favorites.length}</strong>
          <span>{t('account.statFavorites')}</span>
        </div>
        <div className="account-stat">
          <span className="account-stat__icon"><UserRound size={20} /></span>
          <strong>{user?.email ? user.email.split('@')[1] : '—'}</strong>
          <span>{user?.metadata?.creationTime ? t('account.memberSince', { date: formatDate(user.metadata.creationTime, language) }) : t('account.profile')}</span>
        </div>
      </div>

      <div className="account-two-column">
        <div className="account-card">
          <h3>{t('account.quickLinks')}</h3>
          <div className="quick-links">
            {quickLinks.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to}>
                <Icon size={18} /> <span>{label}</span> <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </div>

        <div className="account-card">
          <div className="account-card__head">
            <h3>{t('account.recentInquiries')}</h3>
            <Link to="/account/requests" className="text-link">{t('account.viewAll')}</Link>
          </div>
          {loading ? (
            <Spinner />
          ) : inquiries.length ? (
            <ul className="mini-list">
              {inquiries.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <strong>{propertyTitle(item.propertyId)}</strong>
                  <span>{formatDate(item.createdAt, language)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted-text">{t('account.noRequests')}</p>
          )}
          {!isFirebaseConfigured && <p className="muted-text">{t('account.requestsLocal')}</p>}
        </div>
      </div>
    </div>
  );
}
