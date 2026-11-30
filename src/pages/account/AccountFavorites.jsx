import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import PropertyGrid from '../../components/property/PropertyGrid';
import EmptyState from '../../components/common/EmptyState';
import Spinner from '../../components/common/Spinner';
import Alert from '../../components/common/Alert';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProperties } from '../../hooks/useProperties';

export default function AccountFavorites() {
  const { favorites, error } = useFavorites();
  const { t } = useLanguage();
  const { properties, loading } = useProperties();
  const saved = properties.filter((property) => favorites.includes(property.id));

  return (
    <div className="account-panel">
      <div className="account-intro">
        <h2>{t('account.favoritesTitle')}</h2>
        <p>{t('account.favoritesText')}</p>
      </div>
      {error && <Alert type="error">{t(error)}</Alert>}
      {loading ? (
        <Spinner />
      ) : saved.length ? (
        <PropertyGrid properties={saved} className="property-grid--account" />
      ) : (
        <EmptyState
          icon={Heart}
          title={t('favorites.emptyTitle')}
          description={t('favorites.emptyText')}
          action={<Link to="/explore" className="btn btn-primary">{t('favorites.explore')}</Link>}
        />
      )}
    </div>
  );
}
