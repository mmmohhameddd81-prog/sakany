import { Languages } from 'lucide-react';
import { languages } from '../../data/translations';
import { useLanguage } from '../../contexts/LanguageContext';

export default function LanguageSwitcher({ variant = 'button' }) {
  const { language, setLanguage, t } = useLanguage();

  if (variant === 'segmented') {
    return (
      <div className="language-segment" role="group" aria-label={t('nav.language')}>
        {languages.map((item) => (
          <button
            key={item.code}
            type="button"
            className={language === item.code ? 'is-active' : ''}
            onClick={() => setLanguage(item.code)}
            aria-pressed={language === item.code}
          >
            {item.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <button
      type="button"
      className="language-switch"
      onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
      aria-label={`${t('nav.language')}: ${language === 'en' ? 'العربية' : 'English'}`}
      title={t('nav.language')}
    >
      <Languages size={17} aria-hidden="true" />
      <span>{language === 'en' ? 'ع' : 'EN'}</span>
    </button>
  );
}
