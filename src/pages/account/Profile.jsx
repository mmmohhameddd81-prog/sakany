import { useState } from 'react';
import { Mail, UserRound } from 'lucide-react';
import Alert from '../../components/common/Alert';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Profile() {
  const { user, updateDisplayName, warning } = useAuth();
  const { t } = useLanguage();
  const [name, setName] = useState(user?.displayName || '');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError(t('auth.errorName'));
      return;
    }
    setStatus('saving');
    setError('');
    try {
      await updateDisplayName(name.trim());
      setStatus('success');
    } catch (err) {
      setStatus('idle');
      setError(t('auth.generic'));
    }
  };

  return (
    <div className="account-panel">
      <div className="account-intro">
        <h2>{t('account.profileTitle')}</h2>
        <p>{t('account.profileText')}</p>
      </div>

      {warning && <Alert type="error">{warning}</Alert>}

      <div className="account-card account-card--form">
        <form className="form-stack" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="profile-name">{t('account.displayName')}</label>
            <div className="input-with-icon">
              <UserRound size={17} aria-hidden="true" />
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="profile-email">{t('account.emailReadonly')}</label>
            <div className="input-with-icon">
              <Mail size={17} aria-hidden="true" />
              <input id="profile-email" type="email" value={user?.email || ''} readOnly />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" disabled={status === 'saving'}>
            {status === 'saving' ? <span className="spinner spinner--sm" /> : null}
            {status === 'saving' ? t('common.saving') : t('account.updateName')}
          </button>
        </form>
        {status === 'success' && <Alert type="success">{t('account.profileUpdated')}</Alert>}
        {error && <Alert type="error">{error}</Alert>}
      </div>
    </div>
  );
}
