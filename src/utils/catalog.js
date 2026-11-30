import { cityNames, propertyTypes } from '../data/demoProperties';

const hasArabic = (value) => /[\u0600-\u06FF]/.test(String(value || ''));

export function cityLabel(city, language, property) {
  if (!city) return language === 'ar' ? 'مدينة غير محددة' : 'City not specified';
  const known = cityNames.find((item) => item.key.toLowerCase() === String(city).toLowerCase());
  if (language === 'ar') {
    if (known) return known.labelAr;
    if (property?.cityAr) return property.cityAr;
    return hasArabic(city) ? city : city;
  }
  if (known) return known.label;
  if (hasArabic(city) && property?.city) return property.city;
  return city;
}

export function typeLabel(type, language) {
  if (!type) return '';
  const known = propertyTypes.find((item) => item.key === type);
  if (!known) return type;
  return language === 'ar' ? known.labelAr : known.label;
}
