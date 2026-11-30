import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Bath,
  BedDouble,
  Check,
  CheckCircle2,
  Copy,
  Heart,
  Mail,
  MapPin,
  Sofa,
  Sparkles,
} from 'lucide-react';
import PropertyImage from '../components/property/PropertyImage';
import PropertyGrid from '../components/property/PropertyGrid';
import FavoriteButton from '../components/property/FavoriteButton';
import Alert from '../components/common/Alert';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth, friendlyAuthError } from '../contexts/AuthContext';
import { useProperties } from '../hooks/useProperties';
import { submitInquiry } from '../services/inquiries';
import { isFirebaseConfigured } from '../firebase/firebase';
import { formatPrice, localized, localizedList } from '../utils/format';
import { cityLabel, typeLabel } from '../utils/catalog';

export default function PropertyDetails() {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const { user, loading: authLoading } = useAuth();
  const { properties, loading } = useProperties();
  const property = properties.find((item) => item.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (user) {
      setForm((current) => ({
        ...current,
        name: current.name || user.displayName || '',
        email: current.email || user.email || '',
      }));
    }
    setActiveImage(0);
  }, [user, id]);

  if (loading) {
    return <div className="center-state center-state--page"><Spinner /></div>;
  }

  if (!property) {
    return (
      <div className="container section section--compact">
        <EmptyState
          icon={MapPin}
          title={t('details.notFound')}
          action={<Link to="/explore" className="btn btn-primary">{t('favorites.explore')}</Link>}
        />
      </div>
    );
  }

  const images = property.images?.length ? property.images : [null];
  const title = localized(property, 'title', language);
  const description = localized(property, 'description', language);
  const address = localized(property, 'address', language);
  const amenities = localizedList(property, 'amenities', language);
  const city = cityLabel(property.city, language, property);
  const related = properties
    .filter((item) => item.id !== property.id && (item.city === property.city || item.type === property.type))
    .slice(0, 3);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current || status === 'sending' || authLoading) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFeedback({ type: 'error', text: t('auth.errorRequired') });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFeedback({ type: 'error', text: t('auth.errorEmail') });
      return;
    }
    if (isFirebaseConfigured && !user) {
      setFeedback({ type: 'error', text: t('details.loginToInquire') });
      return;
    }

    submittingRef.current = true;
    setStatus('sending');
    setFeedback(null);
    try {
      const result = await submitInquiry({
        user,
        propertyId: property.id,
        propertyTitle: title,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      });
      setStatus('success');
      setFeedback({
        type: result.source === 'firebase' ? 'success' : 'info',
        text:
          result.source === 'local'
            ? t('details.inquiryLocal')
            : result.source === 'queued'
              ? t('details.inquiryQueued')
              : t('details.inquirySuccess'),
      });
      setForm((current) => ({ ...current, message: '' }));
    } catch (error) {
      setStatus('idle');
      setFeedback({ type: 'error', text: friendlyAuthError(error, t) });
    } finally {
      submittingRef.current = false;
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="details-page">
      <section className="section section--compact">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{t('nav.home')}</Link>
            <span>/</span>
            <Link to="/explore">{t('details.breadcrumb')}</Link>
            <span>/</span>
            <span>{title}</span>
          </nav>

          <div className="details-heading">
            <div>
              <div className="details-heading__badges">
                {property.isDemo && <span className="badge badge--demo">{t('common.demoListing')}</span>}
                <span className={`badge ${property.available ? 'badge--available' : 'badge--muted'}`}>
                  <span className="status-dot" />
                  {property.available ? t('common.available') : t('common.unavailable')}
                </span>
              </div>
              <h1>{title}</h1>
              <p className="details-heading__location"><MapPin size={16} /> {address || city}</p>
            </div>
            <div className="details-heading__actions">
              <FavoriteButton propertyId={property.id} className="favorite-button--large" />
              <button type="button" className="btn btn-outline btn-sm" onClick={copyLink}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? t('details.linkCopied') : t('details.share')}
              </button>
            </div>
          </div>

          {property.isDemo && (
            <Alert type="info">{t('common.demoNotice')}</Alert>
          )}

          <div className="details-layout">
            <div className="details-main">
              <div className="gallery">
                <div className="gallery__main">
                  <PropertyImage src={images[activeImage]} alt={title} loading="eager" />
                </div>
                {images.length > 1 && (
                  <div className="gallery__thumbs">
                    {images.map((image, index) => (
                      <button
                        type="button"
                        key={`${image}-${index}`}
                        className={index === activeImage ? 'is-active' : ''}
                        onClick={() => setActiveImage(index)}
                        aria-label={`${t('details.gallery')} ${index + 1}`}
                      >
                        <PropertyImage src={image} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="details-block">
                <h2>{t('details.about')}</h2>
                <p className="details-description">
                  {description || (language === 'ar' ? 'لا يوجد وصف مضاف لهذا العقار.' : 'No description has been added for this property.')}
                </p>
              </div>

              <div className="details-block">
                <h2>{t('details.overview')}</h2>
                <div className="spec-grid">
                  <div className="spec-item"><BedDouble size={20} /><span>{t('common.bedrooms')}</span><strong>{property.bedrooms || '—'}</strong></div>
                  <div className="spec-item"><Bath size={20} /><span>{t('common.bathrooms')}</span><strong>{property.bathrooms || '—'}</strong></div>
                  <div className="spec-item"><Sofa size={20} /><span>{t('common.furnished')}</span><strong>{property.furnished ? t('common.yes') : t('common.no')}</strong></div>
                  <div className="spec-item"><Sparkles size={20} /><span>{t('details.availableFrom')}</span><strong>{property.available ? t('common.available') : t('common.unavailable')}</strong></div>
                </div>
                <div className="details-chips">
                  <span>{typeLabel(property.type, language)}</span>
                  <span>{city}</span>
                </div>
              </div>

              <div className="details-block">
                <h2>{t('details.amenities')}</h2>
                {amenities.length ? (
                  <ul className="amenity-list">
                    {amenities.map((amenity, index) => (
                      <li key={`${amenity}-${index}`}><CheckCircle2 size={17} /> {amenity}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted-text">{t('details.noAmenities')}</p>
                )}
              </div>

              <div className="details-block">
                <h2>{t('details.location')}</h2>
                <div className="location-card">
                  <MapPin size={22} />
                  <div>
                    <strong>{city}</strong>
                    <span>{address || (language === 'ar' ? 'عنوان غير محدد' : 'Address not specified')}</span>
                  </div>
                </div>
              </div>
            </div>

            <aside className="details-sidebar">
              <div className="inquiry-card">
                <div className="inquiry-card__price">
                  <strong>{formatPrice(property.price, language)}</strong>
                  <span> {t('common.egp')} {t('common.perMonth')}</span>
                </div>
                <h2>{t('details.contactTitle')}</h2>
                <p>{t('details.contactText')}</p>

                {!user && (
                  <div className="inquiry-card__login">
                    <Link to="/login" className="btn btn-outline btn-block">
                      {t('details.loginToInquire')}
                    </Link>
                  </div>
                )}

                <form className="form-stack" onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label htmlFor="inquiry-name">{t('details.name')}</label>
                    <input
                      id="inquiry-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="inquiry-email">{t('details.email')}</label>
                    <input
                      id="inquiry-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="inquiry-phone">{t('details.phone')}</label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="inquiry-message">{t('details.message')}</label>
                    <textarea
                      id="inquiry-message"
                      rows="4"
                      required
                      placeholder={t('details.messagePlaceholder')}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending' || authLoading}>
                    {status === 'sending' ? <span className="spinner spinner--sm" /> : <Mail size={17} />}
                    {status === 'sending' ? t('details.sending') : t('details.send')}
                  </button>
                </form>

                {feedback && <Alert type={feedback.type}>{feedback.text}</Alert>}
                <div className="inquiry-card__note"><Heart size={14} /> {t('favorites.syncNote')}</div>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="related-section">
              <h2>{t('details.related')}</h2>
              <PropertyGrid properties={related} />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
