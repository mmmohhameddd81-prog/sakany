import { useLanguage } from '../../contexts/LanguageContext';

export default function Spinner({ label, size = 'md' }) {
  const { t } = useLanguage();
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <span className={`spinner spinner--${size}`} aria-hidden="true" />
      <span className="spinner__label">{label || t('common.loading')}</span>
    </div>
  );
}
