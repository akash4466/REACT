import { useEffect, useRef, useState } from 'react';

function formatTime(date) {
  return date.toTimeString().slice(0, 8);
}

export function useFetchData(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState('');
  const hasSuccessfulLoadRef = useRef(false);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const json = await response.json();
        if (!ignore) {
          hasSuccessfulLoadRef.current = true;
          setData(json);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Could not load data');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => {
      ignore = true;
    };
  }, [url]);

  useEffect(() => {
    if (hasSuccessfulLoadRef.current) {
      setLastUpdated(formatTime(new Date()));
    }
  }, [data]);

  return { data, loading, error, lastUpdated };
}
