import { Link } from 'react-router-dom';
import { Bath, BedDouble, MapPin, Sofa } from 'lucide-react';
import PropertyImage from './PropertyImage';
import FavoriteButton from './FavoriteButton';
import { useLanguage } from '../../contexts/LanguageContext';
import { localized, formatPrice } from '../../utils/format';
import { cityLabel, typeLabel } from '../../utils/catalog';

export default function PropertyCard({ property }) {
  const { t, language } = useLanguage();
  const title = localized(property, 'title', language);
  const address = localized(property, 'address', language);
  const city = cityLabel(property.city, language, property);
  const type = typeLabel(property.type, language);

  return (
    <article className="property-card">
      <div className="property-card__media">
        <Link to={`/properties/${property.id}`} aria-label={title}>
          <PropertyImage src={property.images?.[0]} alt={title} />
        </Link>
        <div className="property-card__badges">
          {property.isDemo && <span className="badge badge--demo">{t('common.demoListing')}</span>}
          {!property.available && <span className="badge badge--muted">{t('common.unavailable')}</span>}
        </div>
        <FavoriteButton propertyId={property.id} className="property-card__fav" />
      </div>

      <div className="property-card__body">
        <div className="property-card__meta">
          <span>{type}</span>
          <span className="dot" />
          <span>{city}</span>
        </div>
        <h3>
          <Link to={`/properties/${property.id}`}>{title}</Link>
        </h3>
        {address && (
          <p className="property-card__address">
            <MapPin size={14} aria-hidden="true" /> {address}
          </p>
        )}
        <div className="property-card__specs">
          <span><BedDouble size={15} /> {property.bedrooms || '—'} {t('common.bedrooms')}</span>
          <span><Bath size={15} /> {property.bathrooms || '—'} {t('common.bathrooms')}</span>
          <span><Sofa size={15} /> {property.furnished ? t('common.furnished') : t('common.unfurnished')}</span>
        </div>
        <div className="property-card__footer">
          <div className="property-card__price">
            <strong>{formatPrice(property.price, language)}</strong>
            <span> {t('common.egp')} {t('common.perMonth')}</span>
          </div>
          <Link to={`/properties/${property.id}`} className="property-card__link">
            {t('common.viewDetails')} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
