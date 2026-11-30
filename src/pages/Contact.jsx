import { useState } from 'react';
import { Clock3, Mail, MessageSquareText, Send } from 'lucide-react';
import Alert from '../components/common/Alert';
import Spinner from '../components/common/Spinner';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { submitContactMessage } from '../services/inquiries';

export default function Contact() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setFeedback({ type: 'error', text: t('auth.errorRequired') });
      return;
    }
    setStatus('sending');
    setFeedback(null);
    try {
      const result = await submitContactMessage({ user, ...form });
      setStatus('success');
      setFeedback({
        type: result.source === 'local' ? 'info' : 'success',
        text: result.source === 'local' ? t('contact.local') : t('contact.success'),
      });
      setForm((current) => ({ ...current, subject: '', message: '' }));
    } catch (error) {
      setStatus('idle');
      setFeedback({ type: 'error', text: t('auth.generic') });
    }
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">SAKANY | سكني</span>
          <h1>{t('contact.title')}</h1>
          <p>{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="container contact-layout">
          <div className="contact-info">
            <div className="contact-info__card">
              <span className="contact-info__icon"><Mail size={22} /></span>
              <h2>{t('contact.email')}</h2>
              <a href="mailto:mohamedadelzaki20@fmail.com">mohamedadelzaki20@fmail.com</a>
              <p>{t('contact.emailNote')}</p>
            </div>
            <div className="contact-info__card">
              <span className="contact-info__icon"><Clock3 size={22} /></span>
              <h2>{t('contact.hoursTitle')}</h2>
              <p>{t('contact.hoursText')}</p>
            </div>
            <p className="contact-info__demo">
              <MessageSquareText size={15} /> {t('contact.demoNote')}
            </p>
          </div>

          <div className="contact-form-card">
            <h2>{t('contact.formTitle')}</h2>
            <form className="form-stack" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">{t('contact.name')}</label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">{t('auth.email')}</label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="contact-subject">{t('contact.subject')}</label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  placeholder={t('contact.subjectPlaceholder')}
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">{t('contact.message')}</label>
                <textarea
                  id="contact-message"
                  rows="6"
                  required
                  placeholder={t('contact.messagePlaceholder')}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? <span className="spinner spinner--sm" /> : <Send size={17} />}
                {status === 'sending' ? t('contact.sending') : t('contact.send')}
              </button>
            </form>
            {feedback && <Alert type={feedback.type}>{feedback.text}</Alert>}
          </div>
        </div>
      </section>
    </div>
  );
}
