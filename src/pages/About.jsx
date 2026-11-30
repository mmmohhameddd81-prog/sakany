import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, HeartHandshake } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import { useLanguage } from '../contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  const values = [
    { icon: Eye, title: t('about.value1Title'), text: t('about.value1Text') },
    { icon: HeartHandshake, title: t('about.value2Title'), text: t('about.value2Text') },
    { icon: Compass, title: t('about.value3Title'), text: t('about.value3Text') },
  ];

  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">SAKANY | سكني</span>
          <h1>{t('about.title')}</h1>
          <p>{t('about.subtitle')}</p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="container">
          <div className="story-grid">
            <div>
              <span className="eyebrow">{t('about.storyTitle')}</span>
              <h2>{t('about.missionTitle')}</h2>
              <p>{t('about.story1')}</p>
              <p>{t('about.story2')}</p>
            </div>
            <div className="story-quote">
              <span className="story-quote__mark">“</span>
              <p>{t('about.missionText')}</p>
              <strong>SAKANY — {t('hero.title2')}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading title={t('about.valuesTitle')} />
          <div className="steps-grid">
            {values.map((value) => (
              <article className="step-card" key={value.title}>
                <span className="step-card__icon"><value.icon size={24} /></span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta__inner">
          <h2>{t('about.ctaTitle')}</h2>
          <Link to="/explore" className="btn btn-accent btn-lg">
            {t('about.ctaButton')} <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
