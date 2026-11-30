import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Alert({ type = 'info', children, onClose }) {
  const { t } = useLanguage();
  const Icon = type === 'error' ? AlertCircle : type === 'success' ? CheckCircle2 : Info;
  return (
    <div className={`alert alert--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon size={18} className="alert__icon" aria-hidden="true" />
      <div className="alert__body">{children}</div>
      {onClose && (
        <button className="alert__close" type="button" onClick={onClose} aria-label={t('common.dismiss')}>
          <X size={16} />
        </button>
      )}
    </div>
  );
}
