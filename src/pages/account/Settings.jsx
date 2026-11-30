import { useNavigate } from 'react-router-dom';
import { Languages, LogOut, ShieldCheck } from 'lucide-react';
import LanguageSwitcher from '../../components/common/LanguageSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Settings() {
  const { t } = useLanguage();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="account-panel">
      <div className="account-intro">
        <h2>{t('account.settingsTitle')}</h2>
        <p>{t('account.settingsText')}</p>
      </div>

      <div className="account-card settings-card">
        <div className="settings-row">
          <span className="settings-row__icon"><Languages size={20} /></span>
          <div className="settings-row__text">
            <h3>{t('account.languageSetting')}</h3>
            <p>{t('account.languageSettingText')}</p>
          </div>
          <LanguageSwitcher variant="segmented" />
        </div>
        <div className="settings-row">
          <span className="settings-row__icon"><ShieldCheck size={20} /></span>
          <div className="settings-row__text">
            <h3>{t('account.dataSetting')}</h3>
            <p>{t('account.dataSettingText')}</p>
          </div>
        </div>
        <div className="settings-row">
          <span className="settings-row__icon"><LogOut size={20} /></span>
          <div className="settings-row__text">
            <h3>{t('account.logout')}</h3>
            <p>{t('account.logoutHint')}</p>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
            {t('account.logout')}
          </button>
        </div>
      </div>
    </div>
  );
}
