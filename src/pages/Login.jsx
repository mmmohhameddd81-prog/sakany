import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import Alert from '../components/common/Alert';
import { useAuth, friendlyAuthError } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { isFirebaseConfigured, missingFirebaseKeys } from '../firebase/firebase';

export default function Login() {
  const { t } = useLanguage();
  const { signIn, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.email.trim() || !form.password) {
      setError(t('auth.errorRequired'));
      return;
    }
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await signIn(form);
      navigate(location.state?.from || '/account', { replace: true });
    } catch (err) {
      setError(friendlyAuthError(err, t));
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async () => {
    if (!form.email.trim()) {
      setError(t('validation.email'));
      return;
    }
    try {
      await resetPassword(form.email.trim());
      setNotice(t('auth.resetSent'));
      setError('');
    } catch (err) {
      setError(friendlyAuthError(err, t));
    }
  };

  const variables = missingFirebaseKeys
    .map((key) => `VITE_FIREBASE_${key.replace(/[A-Z]/g, (m) => `_${m}`).toUpperCase()}`)
    .join(', ');

  return (
    <AuthLayout title={t('auth.loginTitle')} subtitle={t('auth.loginSubtitle')}>
      {!isFirebaseConfigured && (
        <Alert type="error">
          <strong>{t('auth.demoNoticeTitle')}.</strong> {t('auth.demoNoticeText')}{' '}
          <code>{variables}</code>
        </Alert>
      )}

      <form className="form-stack auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="login-email">{t('auth.email')}</label>
          <div className="input-with-icon">
            <Mail size={17} aria-hidden="true" />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              placeholder="name@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        <div className="form-field">
          <div className="form-field__label-row">
            <label htmlFor="login-password">{t('auth.password')}</label>
            <button type="button" className="link-button" onClick={handleReset}>
              {t('auth.forgot')}
            </button>
          </div>
          <div className="input-with-icon">
            <LockKeyhole size={17} aria-hidden="true" />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              className="input-with-icon__toggle"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        {error && <Alert type="error">{error}</Alert>}
        {notice && <Alert type="success">{notice}</Alert>}

        <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={busy || !isFirebaseConfigured}>
          {busy ? <span className="spinner spinner--sm" /> : null}
          {busy ? t('common.loading') : t('auth.loginBtn')}
        </button>
      </form>

      <p className="auth-switch">
        {t('auth.noAccount')} <Link to="/register">{t('nav.register')}</Link>
      </p>
    </AuthLayout>
  );
}
