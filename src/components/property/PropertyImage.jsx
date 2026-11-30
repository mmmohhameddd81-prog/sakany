import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

/** Image with a graceful, intentional fallback when a URL fails to load. */
export default function PropertyImage({ src, alt, className = '', loading = 'lazy' }) {
  const [failed, setFailed] = useState(false);
  const { t } = useLanguage();

  if (!src || failed) {
    return (
      <div className={`property-image property-image--fallback ${className}`} role="img" aria-label={alt || ''}>
        <ImageOff size={30} strokeWidth={1.5} />
        <span>{t('common.imageUnavailable')}</span>
      </div>
    );
  }

  return (
    <div className={`property-image ${className}`}>
      <img src={src} alt={alt || ''} loading={loading} onError={() => setFailed(true)} />
    </div>
  );
}
