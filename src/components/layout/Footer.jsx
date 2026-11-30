import { Link } from 'react-router-dom';
import { Github, Instagram, Linkedin, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import Logo from '../common/Logo';
import { useLanguage } from '../../contexts/LanguageContext';

const developerLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/mmmohhameddd81-prog',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohamed-adel-153147332/',
    icon: Linkedin,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/_mohamed_adel_zaki/',
    icon: Instagram,
  },
];

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light />
            <p>{t('footer.description')}</p>
            <div className="footer-social">
              {developerLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-column">
            <h3>{t('footer.quickLinks')}</h3>
            <ul>
              <li><Link to="/">{t('nav.home')}</Link></li>
              <li><Link to="/explore">{t('nav.explore')}</Link></li>
              <li><Link to="/about">{t('nav.about')}</Link></li>
              <li><Link to="/contact">{t('nav.contact')}</Link></li>
              <li><Link to="/favorites">{t('nav.favorites')}</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>{t('footer.account')}</h3>
            <ul>
              <li><Link to="/login">{t('nav.login')}</Link></li>
              <li><Link to="/register">{t('nav.register')}</Link></li>
              <li><Link to="/account">{t('nav.dashboard')}</Link></li>
              <li><Link to="/account/requests">{t('account.requests')}</Link></li>
              <li><Link to="/account/settings">{t('account.settings')}</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>{t('footer.getInTouch')}</h3>
            <ul className="footer-contact">
              <li>
                <Mail size={16} />
                <a href="mailto:mohamedadelzaki20@fmail.com">mohamedadelzaki20@fmail.com</a>
              </li>
              <li className="footer-contact__muted">
                <MapPin size={16} />
                <span>{t('hero.badge')}</span>
              </li>
            </ul>
            <div className="footer-developer">
              <span>{t('footer.developer')}</span>
              <strong>Mohamed Adel Zaki</strong>
              <small>{t('footer.developerTitle')}</small>
              <a
                href="https://github.com/mmmohhameddd81-prog"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-dev-link"
              >
                {t('common.seeAll')} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} SAKANY. {t('footer.rights')}</p>
          <p>{t('footer.demoNote')}</p>
        </div>
      </div>
    </footer>
  );
}
