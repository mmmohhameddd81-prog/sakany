import { collection, getDocs } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/firebase';
import { toArray } from '../utils/format';
import { demoProperties } from '../data/demoProperties';

/**
 * Firestore documents can be incomplete (the existing sample document may not
 * contain every field). Normalize everything so the UI never crashes.
 */
export function normalizeProperty(id, raw = {}) {
  const data = raw && typeof raw === 'object' ? raw : {};
  let createdAt = data.createdAt ?? null;
  if (createdAt && typeof createdAt.toMillis !== 'function' && typeof createdAt === 'object') {
    createdAt = null;
  }

  return {
    id: id || data.id || '',
    isDemo: Boolean(data.isDemo),
    title: typeof data.title === 'string' && data.title.trim() ? data.title : 'Untitled property',
    titleAr: typeof data.titleAr === 'string' ? data.titleAr : '',
    description: typeof data.description === 'string' ? data.description : '',
    descriptionAr: typeof data.descriptionAr === 'string' ? data.descriptionAr : '',
    city: typeof data.city === 'string' ? data.city : '',
    cityAr: typeof data.cityAr === 'string' ? data.cityAr : '',
    address: typeof data.address === 'string' ? data.address : '',
    addressAr: typeof data.addressAr === 'string' ? data.addressAr : '',
    price: Number.isFinite(Number(data.price)) ? Number(data.price) : 0,
    type: typeof data.type === 'string' && data.type.trim() ? data.type : 'apartment',
    bedrooms: Number.isFinite(Number(data.bedrooms)) ? Number(data.bedrooms) : 0,
    bathrooms: Number.isFinite(Number(data.bathrooms)) ? Number(data.bathrooms) : 0,
    furnished: Boolean(data.furnished),
    available: data.available === undefined ? true : Boolean(data.available),
    images: toArray(data.images).filter((image) => typeof image === 'string' && image),
    amenities: toArray(data.amenities).filter((item) => typeof item === 'string'),
    amenitiesAr: toArray(data.amenitiesAr).filter((item) => typeof item === 'string'),
    createdAt,
  };
}

/**
 * Reads real listings from the existing `properties` collection.
 * Returns { properties, error, configured }.
 */
export async function fetchProperties() {
  if (!isFirebaseConfigured || !db) {
    return { properties: [], error: null, configured: false };
  }
  try {
    const snapshot = await getDocs(collection(db, 'properties'));
    const properties = snapshot.docs.map((doc) => normalizeProperty(doc.id, doc.data()));
    return { properties, error: null, configured: true };
  } catch (error) {
    console.error('[SAKANY] Failed to load properties:', error);
    return { properties: [], error, configured: true };
  }
}

/** Merge real listings with labelled demo listings when there are too few. */
export function withDemoFallback(properties, minimum = 6) {
  const real = properties.filter((property) => !property.isDemo);
  if (real.length >= minimum) return real;
  const needed = Math.max(0, minimum - real.length);
  return [...real, ...demoProperties.slice(0, needed)];
}
