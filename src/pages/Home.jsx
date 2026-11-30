import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Heart,
  Languages,
  MapPin,
  MessageCircle,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import SearchBar from '../components/home/SearchBar';
import SectionHeading from '../components/common/SectionHeading';
import Spinner from '../components/common/Spinner';
import Alert from '../components/common/Alert';
import PropertyGrid from '../components/property/PropertyGrid';
import PropertyImage from '../components/property/PropertyImage';
import { useLanguage } from '../contexts/LanguageContext';
import { useProperties } from '../hooks/useProperties';
import { cities } from '../data/demoProperties';

const heroImage =
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=2000&q=85';

export default function Home() {
  const { t, language, isArabic } = useLanguage();
  const { properties, loading, error } = useProperties();
  const featured = properties.slice(0, 3);

  const steps = [
    { icon: Search, title: t('home.how1Title'), text: t('home.how1Text') },
    { icon: BookOpen, title: t('home.how2Title'), text: t('home.how2Text') },
    { icon: MessageCircle, title: t('home.how3Title'), text: t('home.how3Text') },
  ];

  const benefits = [
    { icon: MapPin, title: t('home.benefit1Title'), text: t('home.benefit1Text') },
    { icon: BadgeCheck, title: t('home.benefit2Title'), text: t('home.benefit2Text') },
    { icon: Heart, title: t('home.benefit3Title'), text: t('home.benefit3Text') },
    { icon: Languages, title: t('home.benefit4Title'), text: t('home.benefit4Text') },
  ];

  const testimonials = [
    { text: t('home.testimonial1'), name: t('home.testimonial1Name') },
    { text: t('home.testimonial2'), name: t('home.testimonial2Name') },
    { text: t('home.testimonial3'), name: t('home.testimonial3Name') },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__background" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="hero__overlay" />
        <div className="container hero__content">
          <span className="hero__badge"><Sparkles size={15} /> {t('hero.badge')}</span>
          <h1>
            <span>{t('hero.title1')}</span>
            <em>{t('hero.title2')}</em>
          </h1>
          <p className="hero__subtitle">{t('hero.subtitle')}</p>
          <div className="hero__actions">
            <Link to="/explore" className="btn btn-primary btn-lg">
              {t('hero.cta')} <ArrowRight size={18} />
            </Link>
            <a href="#how-it-works" className="btn btn-ghost-light btn-lg">
              {t('hero.secondary')}
            </a>
          </div>
          <div className="hero__stats">
            <div><strong>{cities.length}</strong><span>{t('hero.stat1')}</span></div>
            <div><strong>5</strong><span>{t('hero.stat2')}</span></div>
            <div><strong>{isArabic ? 'مجاني' : 'Free'}</strong><span>{t('hero.stat3')}</span></div>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="search-section">
        <div className="container">
          <div className="search-card">
            <div className="search-card__head">
              <span className="eyebrow">{t('common.search')}</span>
              <h2>{t('hero.searchTitle')}</h2>
              <p>{t('hero.trust')}</p>
            </div>
            <SearchBar />
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section">
        <div className="container">
          <div className="section__head-row">
            <SectionHeading align="start" eyebrow={t('nav.explore')} title={t('home.featuredTitle')} subtitle={t('home.featuredSubtitle')} />
            <Link to="/explore" className="text-link">{t('common.seeAll')} <ArrowRight size={16} /></Link>
          </div>
          {error && (
            <Alert type="error">{t('explore.errorText')}</Alert>
          )}
          {loading ? (
            <div className="center-state"><Spinner /></div>
          ) : (
            <PropertyGrid properties={featured} />
          )}
        </div>
      </section>

      {/* CITIES */}
      <section className="section section--tinted">
        <div className="container">
          <SectionHeading eyebrow={t('hero.city')} title={t('home.citiesTitle')} subtitle={t('home.citiesSubtitle')} />
          <div className="city-grid">
            {cities.map((city) => (
              <Link
                key={city.key}
                to={`/explore?city=${encodeURIComponent(city.key)}`}
                className="city-card"
              >
                <PropertyImage src={city.image} alt="" className="city-card__image" />
                <div className="city-card__shade" />
                <div className="city-card__content">
                  <span>{language === 'ar' ? city.labelAr : city.label}</span>
                  <ArrowRight size={18} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" id="how-it-works">
        <div className="container">
          <SectionHeading eyebrow={t('nav.home')} title={t('home.howTitle')} subtitle={t('home.howSubtitle')} />
          <div className="steps-grid">
            {steps.map((step, index) => (
              <article className="step-card" key={step.title}>
                <span className="step-card__number">0{index + 1}</span>
                <span className="step-card__icon"><step.icon size={24} /></span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section section--navy">
        <div className="container">
          <SectionHeading light eyebrow="SAKANY" title={t('home.benefitsTitle')} subtitle={t('home.benefitsSubtitle')} />
          <div className="benefit-grid">
            {benefits.map((benefit) => (
              <article className="benefit-card" key={benefit.title}>
                <span className="benefit-card__icon"><benefit.icon size={22} /></span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — clearly labelled demo content */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow={t('home.demoTestimonialNote')} title={t('home.testimonialsTitle')} subtitle={t('home.testimonialsSubtitle')} />
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card" key={item.name}>
                <Quote size={22} className="testimonial-card__quote" />
                <p>{item.text}</p>
                <div className="testimonial-card__author">
                  <span className="testimonial-card__avatar">{item.name.charAt(0)}</span>
                  <strong>{item.name}</strong>
                </div>
              </article>
            ))}
          </div>
          <p className="demo-caption">{t('home.demoTestimonialNote')}</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="container final-cta__inner">
          <span className="final-cta__icon"><ShieldCheck size={26} /></span>
          <h2>{t('home.ctaTitle')}</h2>
          <p>{t('home.ctaSubtitle')}</p>
          <Link to="/explore" className="btn btn-accent btn-lg">
            {t('home.ctaButton')} <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
