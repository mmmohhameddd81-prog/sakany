/** Shared formatting and localization helpers. */

const numberFormatter = (locale) =>
  new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US');

export function formatPrice(value, language = 'en') {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return '0';
  return numberFormatter(language).format(Math.round(amount));
}

export function formatDate(value, language = 'en') {
  if (!value) return '—';
  let date = null;
  if (value instanceof Date) date = value;
  else if (typeof value?.toDate === 'function') date = value.toDate();
  else if (typeof value?.toMillis === 'function') date = new Date(value.toMillis());
  else if (typeof value === 'number') date = new Date(value);
  else if (typeof value === 'string') date = new Date(value);
  if (!date || Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/** Pick an Arabic field when it exists, otherwise fall back to the English value. */
export function localized(property, field, language) {
  if (!property) return '';
  if (language === 'ar') {
    const arValue = property[`${field}Ar`];
    if (typeof arValue === 'string' && arValue.trim()) return arValue;
  }
  const value = property[field];
  return typeof value === 'string' || typeof value === 'number' ? String(value) : '';
}

export function localizedList(property, field, language) {
  if (!property) return [];
  if (language === 'ar') {
    const arValue = property[`${field}Ar`];
    if (Array.isArray(arValue) && arValue.length) return arValue;
  }
  return Array.isArray(property[field]) ? property[field] : [];
}

export function toArray(value) {
  return Array.isArray(value) ? value : [];
}
