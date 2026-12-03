import { useEffect, useState } from 'react';

export function useFetchData(url) {
  const [data, setData] = useState([]);

  useEffect(() => {
    let ignore = false;

    async function load() {
      const response = await fetch(url);
      const json = await response.json();
      if (!ignore) {
        setData(json);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [url]);

  return data;
}
