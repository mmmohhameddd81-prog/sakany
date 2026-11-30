import { useState } from 'react';
import { Info, X } from 'lucide-react';
import { isFirebaseConfigured, missingFirebaseKeys } from '../../firebase/firebase';
import { useLanguage } from '../../contexts/LanguageContext';
import { readJSON, writeJSON, STORAGE_KEYS } from '../../utils/localStorage';

/** Honest banner shown only when Firebase credentials are missing. */
export default function DemoNotice() {
  const { t } = useLanguage();
  const [dismissed, setDismissed] = useState(() => readJSON(STORAGE_KEYS.demoNotice, false));

  if (isFirebaseConfigured || dismissed) return null;

  const variables = missingFirebaseKeys
    .map((key) => `VITE_FIREBASE_${key.replace(/[A-Z]/g, (m) => `_${m}`).toUpperCase()}`)
    .join(', ');

  return (
    <div className="demo-notice" role="status">
      <Info size={16} aria-hidden="true" />
      <span>
        <strong>{t('common.demoMode')}:</strong> {t('common.demoModeTooltip')}{' '}
        <code>{variables}</code>
      </span>
      <button
        type="button"
        aria-label={t('common.dismiss')}
        onClick={() => {
          writeJSON(STORAGE_KEYS.demoNotice, true);
          setDismissed(true);
        }}
      >
        <X size={15} />
      </button>
    </div>
  );
}
