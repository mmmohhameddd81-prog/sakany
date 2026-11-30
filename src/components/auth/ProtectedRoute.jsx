import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { LockKeyhole } from 'lucide-react';
import Spinner from '../common/Spinner';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { missingFirebaseKeys } from '../../firebase/firebase';

export default function ProtectedRoute() {
  const { user, loading, isFirebaseConfigured } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();

  if (loading) {
    return (
      <div className="route-loading">
        <Spinner />
      </div>
    );
  }

  if (!isFirebaseConfigured) {
    const variables = missingFirebaseKeys
      .map((key) => `VITE_FIREBASE_${key.replace(/[A-Z]/g, (m) => `_${m}`).toUpperCase()}`)
      .join(', ');
    return (
      <div className="route-loading route-loading--message">
        <LockKeyhole size={36} />
        <h2>{t('auth.demoNoticeTitle')}</h2>
        <p>{t('auth.demoNoticeText')}</p>
        <code>{variables}</code>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
}
