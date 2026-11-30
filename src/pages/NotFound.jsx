import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import EmptyState from '../components/common/EmptyState';
import { useLanguage } from '../contexts/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="section section--compact">
      <div className="container">
        <EmptyState
          icon={Compass}
          title={`404 — ${t('common.notFound')}`}
          description={t('common.notFoundDesc')}
          action={<Link to="/" className="btn btn-primary">{t('common.backHome')}</Link>}
        />
      </div>
    </section>
  );
}
