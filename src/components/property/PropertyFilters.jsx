import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { cityNames, propertyTypes } from '../../data/demoProperties';
import { cityLabel } from '../../utils/catalog';

export default function PropertyFilters({ filters, onChange, onReset, resultCount }) {
  const { t, language } = useLanguage();

  return (
    <aside className="filters-panel">
      <div className="filters-panel__head">
        <h2><SlidersHorizontal size={18} /> {t('explore.filtersHeading')}</h2>
        <button type="button" className="filters-panel__reset" onClick={onReset}>
          <RotateCcw size={14} /> {t('explore.reset')}
        </button>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-city">{t('explore.city')}</label>
        <select id="filter-city" value={filters.city} onChange={(e) => onChange('city', e.target.value)}>
          <option value="">{t('explore.allCities')}</option>
          {cityNames.map((city) => (
            <option key={city.key} value={city.key}>
              {cityLabel(city.key, language)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-type">{t('explore.type')}</label>
        <select id="filter-type" value={filters.type} onChange={(e) => onChange('type', e.target.value)}>
          <option value="">{t('explore.allTypes')}</option>
          {propertyTypes.map((type) => (
            <option key={type.key} value={type.key}>
              {language === 'ar' ? type.labelAr : type.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-row">
        <div className="filter-field">
          <label htmlFor="filter-min">{t('explore.minPrice')}</label>
          <input
            id="filter-min"
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="0"
            value={filters.minPrice}
            onChange={(e) => onChange('minPrice', e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label htmlFor="filter-max">{t('explore.maxPrice')}</label>
          <input
            id="filter-max"
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="20000"
            value={filters.maxPrice}
            onChange={(e) => onChange('maxPrice', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-beds">{t('explore.bedrooms')}</label>
        <select id="filter-beds" value={filters.bedrooms} onChange={(e) => onChange('bedrooms', e.target.value)}>
          <option value="">{t('explore.anyBedrooms')}</option>
          {[1, 2, 3, 4].map((count) => (
            <option key={count} value={count}>{count}+</option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-furnished">{t('explore.furnished')}</label>
        <select
          id="filter-furnished"
          value={filters.furnished}
          onChange={(e) => onChange('furnished', e.target.value)}
        >
          <option value="">{t('common.any')}</option>
          <option value="yes">{t('explore.furnishedOnly')}</option>
          <option value="no">{t('explore.unfurnishedOnly')}</option>
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-sort">{t('explore.sort')}</label>
        <select id="filter-sort" value={filters.sort} onChange={(e) => onChange('sort', e.target.value)}>
          <option value="newest">{t('explore.sortNewest')}</option>
          <option value="price-asc">{t('explore.sortPriceLow')}</option>
          <option value="price-desc">{t('explore.sortPriceHigh')}</option>
        </select>
      </div>

      <div className="filters-panel__count">
        {t('explore.resultCount', {
          count: resultCount,
          label: resultCount === 1 ? t('common.result') : t('common.results'),
        })}
      </div>
    </aside>
  );
}
