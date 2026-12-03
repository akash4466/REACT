import { useEffect, useRef, useState } from 'react';

export function useFetchData(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState('');
  const loadedRef = useRef(false);

  useEffect(() => {
    let ignore = false;
    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!ignore) {
          loadedRef.current = true;
          setData(json);
        }
      } catch (err) {
        if (!ignore) setError(err.message || 'Could not load data');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    loadData();
    return () => { ignore = true; };
  }, [url]);

  useEffect(() => {
    if (loadedRef.current) {
      setLastUpdated(new Date().toTimeString().slice(0, 8));
    }
  }, [data]);

  return { data, loading, error, lastUpdated };
}
