import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import PropertyGrid from '../components/property/PropertyGrid';
import EmptyState from '../components/common/EmptyState';
import Spinner from '../components/common/Spinner';
import Alert from '../components/common/Alert';
import { useFavorites } from '../contexts/FavoritesContext';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useProperties } from '../hooks/useProperties';

export default function Favorites() {
  const { favorites, error } = useFavorites();
  const { user } = useAuth();
  const { t } = useLanguage();
  const { properties, loading } = useProperties();
  const saved = properties.filter((property) => favorites.includes(property.id));

  return (
    <div className="favorites-page">
      <section className="page-hero page-hero--simple">
        <div className="container">
          <span className="eyebrow"><Heart size={15} /> {t('nav.favorites')}</span>
          <h1>{t('favorites.title')}</h1>
          <p>{t('favorites.subtitle')}</p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="container">
          {error && <Alert type="error">{t(error)}</Alert>}
          <p className="favorites-note">
            {user ? t('favorites.syncNote') : t('favorites.localNote')}
          </p>

          {loading ? (
            <div className="center-state"><Spinner /></div>
          ) : saved.length ? (
            <PropertyGrid properties={saved} />
          ) : (
            <EmptyState
              icon={Heart}
              title={t('favorites.emptyTitle')}
              description={t('favorites.emptyText')}
              action={<Link to="/explore" className="btn btn-primary">{t('favorites.explore')}</Link>}
            />
          )}
        </div>
      </section>
    </div>
  );
}
