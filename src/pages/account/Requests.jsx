import { Link } from 'react-router-dom';
import { CalendarDays, MessageSquareText } from 'lucide-react';
import Alert from '../../components/common/Alert';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useInquiries } from '../../hooks/useInquiries';
import { useProperties } from '../../hooks/useProperties';
import { formatDate, localized } from '../../utils/format';
import { isFirebaseConfigured } from '../../firebase/firebase';

export default function Requests() {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const { inquiries, loading } = useInquiries(user?.uid);
  const { properties } = useProperties();

  const titleOf = (id) => {
    const property = properties.find((item) => item.id === id);
    return property ? localized(property, 'title', language) : id;
  };

  const statusLabel = (status) =>
    status === 'closed'
      ? t('account.statusClosed')
      : status === 'read'
        ? t('account.statusRead')
        : t('account.statusNew');

  return (
    <div className="account-panel">
      <div className="account-intro">
        <h2>{t('account.requestsTitle')}</h2>
        <p>{t('account.requestsText')}</p>
      </div>

      {!isFirebaseConfigured && <Alert type="info">{t('account.requestsLocal')}</Alert>}

      {loading ? (
        <Spinner />
      ) : inquiries.length ? (
        <div className="request-list">
          {inquiries.map((item) => (
            <article className="request-card" key={item.id}>
              <div className="request-card__head">
                <div>
                  <span className="eyebrow">{t('account.property')}</span>
                  <h3>{titleOf(item.propertyId)}</h3>
                </div>
                <span className={`badge ${item.status === 'closed' ? 'badge--muted' : 'badge--available'}`}>
                  {statusLabel(item.status)}
                </span>
              </div>
              <p className="request-card__message">{item.message}</p>
              <div className="request-card__meta">
                <span><CalendarDays size={14} /> {formatDate(item.createdAt, language)}</span>
                {item.email && <span><MessageSquareText size={14} /> {item.email}</span>}
              </div>
              {item.propertyId && (
                <Link to={`/properties/${item.propertyId}`} className="text-link">
                  {t('common.viewDetails')} →
                </Link>
              )}
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={MessageSquareText}
          title={t('account.noRequests')}
          action={<Link to="/explore" className="btn btn-primary">{t('favorites.explore')}</Link>}
        />
      )}
    </div>
  );
}
