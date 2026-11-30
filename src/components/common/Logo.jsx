import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Logo({ light = false, compact = false }) {
  const { isArabic } = useLanguage();
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="SAKANY home">
      <span className="logo__mark" aria-hidden="true">
        <Home size={20} strokeWidth={2.4} />
      </span>
      <span className="logo__text">
        <strong>SAKANY</strong>
        {!compact && <small>{isArabic ? 'سكني' : 'Find your place'}</small>}
      </span>
    </Link>
  );
}
