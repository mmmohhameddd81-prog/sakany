import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import PropertyFilters from '../components/property/PropertyFilters';
import PropertyGrid from '../components/property/PropertyGrid';
import EmptyState from '../components/common/EmptyState';
import Spinner from '../components/common/Spinner';
import Alert from '../components/common/Alert';
import { useLanguage } from '../contexts/LanguageContext';
import { useProperties } from '../hooks/useProperties';

const emptyFilters = {
  search: '',
  city: '',
  type: '',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
  furnished: '',
  sort: 'newest',
};

function initialFilters(params) {
  return {
    ...emptyFilters,
    city: params.get('city') || '',
    type: params.get('type') || '',
    maxPrice: params.get('maxPrice') || '',
  };
}

export default function Explore() {
  const { t, language } = useLanguage();
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => initialFilters(searchParams));
  const [showFilters, setShowFilters] = useState(false);
  const { properties, loading, error, configured, reload } = useProperties();

  const changeFilter = (name, value) => setFilters((current) => ({ ...current, [name]: value }));
  const resetFilters = () => setFilters({ ...emptyFilters });

  const results = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    const min = filters.minPrice === '' ? null : Number(filters.minPrice);
    const max = filters.maxPrice === '' ? null : Number(filters.maxPrice);

    const filtered = properties.filter((property) => {
      if (query) {
        const haystack = [
          property.title,
          property.titleAr,
          property.address,
          property.addressAr,
          property.city,
          property.cityAr,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (filters.city && property.city !== filters.city) return false;
      if (filters.type && property.type !== filters.type) return false;
      if (min !== null && Number.isFinite(min) && property.price < min) return false;
      if (max !== null && Number.isFinite(max) && property.price > max) return false;
      if (filters.bedrooms && property.bedrooms < Number(filters.bedrooms)) return false;
      if (filters.furnished === 'yes' && !property.furnished) return false;
      if (filters.furnished === 'no' && property.furnished) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      if (filters.sort === 'price-asc') return a.price - b.price;
      if (filters.sort === 'price-desc') return b.price - a.price;
      const aTime = a.createdAt?.toMillis?.() ?? a.createdAt?.seconds ?? 0;
      const bTime = b.createdAt?.toMillis?.() ?? b.createdAt?.seconds ?? 0;
      return bTime - aTime;
    });
  }, [properties, filters]);

  return (
    <div className="explore-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t('nav.explore')}</span>
          <h1>{t('explore.title')}</h1>
          <p>{t('explore.subtitle')}</p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="container">
          <div className="explore-toolbar">
            <div className="explore-search">
              <Search size={19} aria-hidden="true" />
              <input
                type="search"
                value={filters.search}
                onChange={(e) => changeFilter('search', e.target.value)}
                placeholder={t('explore.searchPlaceholder')}
                aria-label={t('explore.searchPlaceholder')}
              />
              {filters.search && (
                <button type="button" onClick={() => changeFilter('search', '')} aria-label={t('common.close')}>
                  <X size={16} />
                </button>
              )}
            </div>
            <button
              type="button"
              className="btn btn-outline explore-filters-toggle"
              onClick={() => setShowFilters((value) => !value)}
              aria-expanded={showFilters}
            >
              <SlidersHorizontal size={17} />
              {showFilters ? t('explore.hideFilters') : t('explore.showFilters')}
            </button>
          </div>

          <div className={`explore-layout ${showFilters ? 'filters-visible' : ''}`}>
            <PropertyFilters
              filters={filters}
              onChange={changeFilter}
              onReset={resetFilters}
              resultCount={results.length}
            />

            <div className="explore-results">
              {!configured && (
                <Alert type="info">{t('common.demoNotice')}</Alert>
              )}
              {error && (
                <Alert type="error">
                  {t('explore.errorText')}
                  <button type="button" className="alert__action" onClick={reload}>
                    {t('common.retry')}
                  </button>
                </Alert>
              )}

              {loading ? (
                <div className="center-state"><Spinner label={t('explore.loading')} /></div>
              ) : results.length ? (
                <PropertyGrid properties={results} />
              ) : (
                <EmptyState
                  title={t('explore.emptyTitle')}
                  description={t('explore.emptyText')}
                  action={
                    <button type="button" className="btn btn-primary" onClick={resetFilters}>
                      {t('common.clearFilters')}
                    </button>
                  }
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
