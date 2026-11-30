import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import Alert from '../components/common/Alert';
import { useAuth, friendlyAuthError } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { isFirebaseConfigured, missingFirebaseKeys } from '../firebase/firebase';

export default function Register() {
  const { t } = useLanguage();
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const validate = () => {
    if (!form.fullName.trim() || !form.email.trim() || !form.password || !form.confirmPassword) {
      return t('auth.errorRequired');
    }
    if (form.fullName.trim().length < 2) return t('auth.errorName');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return t('auth.errorEmail');
    if (form.password.length < 6) return t('auth.errorPassword');
    if (form.password !== form.confirmPassword) return t('auth.errorMatch');
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setBusy(true);
    setError('');
    try {
      await signUp({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate('/account', { replace: true });
    } catch (err) {
      setError(friendlyAuthError(err, t));
    } finally {
      setBusy(false);
    }
  };

  const variables = missingFirebaseKeys
    .map((key) => `VITE_FIREBASE_${key.replace(/[A-Z]/g, (m) => `_${m}`).toUpperCase()}`)
    .join(', ');

  return (
    <AuthLayout title={t('auth.registerTitle')} subtitle={t('auth.registerSubtitle')}>
      {!isFirebaseConfigured && (
        <Alert type="error">
          <strong>{t('auth.demoNoticeTitle')}.</strong> {t('auth.demoNoticeText')}{' '}
          <code>{variables}</code>
        </Alert>
      )}

      <form className="form-stack auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="register-name">{t('auth.fullName')}</label>
          <div className="input-with-icon">
            <UserRound size={17} aria-hidden="true" />
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="register-email">{t('auth.email')}</label>
          <div className="input-with-icon">
            <Mail size={17} aria-hidden="true" />
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              required
              placeholder="name@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="register-password">{t('auth.password')}</label>
            <div className="input-with-icon">
              <LockKeyhole size={17} aria-hidden="true" />
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="register-confirm">{t('auth.confirmPassword')}</label>
            <div className="input-with-icon">
              <LockKeyhole size={17} aria-hidden="true" />
              <input
                id="register-confirm"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          className="link-button link-button--inline"
          onClick={() => setShowPassword((value) => !value)}
        >
          {showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
        </button>

        {error && <Alert type="error">{error}</Alert>}

        <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={busy || !isFirebaseConfigured}>
          {busy ? <span className="spinner spinner--sm" /> : null}
          {busy ? t('common.loading') : t('auth.registerBtn')}
        </button>
      </form>

      <p className="auth-switch">
        {t('auth.haveAccount')} <Link to="/login">{t('nav.login')}</Link>
      </p>
    </AuthLayout>
  );
}
