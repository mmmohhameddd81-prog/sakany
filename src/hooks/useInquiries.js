import { useEffect, useState } from 'react';
import { subscribeToInquiries } from '../services/inquiries';

export function useInquiries(uid) {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = subscribeToInquiries(uid, (items) => {
      setInquiries(items);
      setLoading(false);
    });
    return unsubscribe;
  }, [uid]);

  return { inquiries, loading };
}
