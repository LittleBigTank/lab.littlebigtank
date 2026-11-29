/*
import { useEffect, useState, useRef } from 'react';

export const useImagePreload = (
  urls: string[]
) => {
  const [loaded, setLoaded] = useState(false);
  const finished = useRef(0);

  useEffect(() => {
    if (!urls || urls.length === 0) {
      setLoaded(true);
      return;
    }

    let isMounted = true;
    finished.current = 0;

    urls.forEach((url) => {
      const img = new Image();

      img.onload = handleFinish;
      img.onerror = handleFinish;

      img.src = url;

      // cached images won't always trigger onload
      if (img.complete) handleFinish();
    });

    function handleFinish() {
      if (!isMounted) return;

      finished.current += 1;

      if (finished.current === urls.length) {
        setLoaded(true);
      }
    }

    return () => { isMounted = false };
  }, [urls]);

  return loaded;
}
*/