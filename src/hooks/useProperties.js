import { useCallback, useEffect, useState } from 'react';
import { fetchProperties, withDemoFallback } from '../services/properties';

/** Loads properties once and fills gaps with clearly labelled demo listings. */
export function useProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [configured, setConfigured] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const load = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchProperties()
      .then(({ properties: items, error: fetchError, configured: isConfigured }) => {
        if (!active) return;
        setProperties(withDemoFallback(items));
        setError(fetchError);
        setConfigured(isConfigured);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setProperties(withDemoFallback([]));
        setError(err);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  return { properties, loading, error, configured, reload: load };
}
