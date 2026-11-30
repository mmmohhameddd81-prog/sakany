import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, SlidersHorizontal, Wallet } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { cityNames, propertyTypes } from '../../data/demoProperties';
import { cityLabel } from '../../utils/catalog';

export default function SearchBar() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [budget, setBudget] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (type) params.set('type', type);
    if (budget) params.set('maxPrice', budget);
    navigate(`/explore${params.size ? `?${params.toString()}` : ''}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-bar__field">
        <MapPin size={18} aria-hidden="true" />
        <div>
          <label htmlFor="hero-city">{t('hero.city')}</label>
          <select id="hero-city" value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">{t('hero.cityPlaceholder')}</option>
            {cityNames.map((item) => (
              <option key={item.key} value={item.key}>{cityLabel(item.key, language)}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="search-bar__field">
        <SlidersHorizontal size={18} aria-hidden="true" />
        <div>
          <label htmlFor="hero-type">{t('hero.type')}</label>
          <select id="hero-type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{t('common.all')}</option>
            {propertyTypes.map((item) => (
              <option key={item.key} value={item.key}>
                {language === 'ar' ? item.labelAr : item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="search-bar__field">
        <Wallet size={18} aria-hidden="true" />
        <div>
          <label htmlFor="hero-budget">{t('hero.budget')}</label>
          <input
            id="hero-budget"
            type="number"
            min="0"
            inputMode="numeric"
            placeholder={t('hero.budgetPlaceholder')}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary search-bar__submit">
        <Search size={18} /> <span>{t('hero.searchBtn')}</span>
      </button>
    </form>
  );
}
