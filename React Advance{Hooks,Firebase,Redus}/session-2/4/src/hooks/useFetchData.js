import { useEffect, useState } from 'react';

export function useFetchData(url) {
  const [data, setData] = useState([]);

  useEffect(() => {
    let ignore = false;
    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        if (!ignore) setData(json);
      });
    return () => { ignore = true; };
  }, [url]);

  return data;
}
