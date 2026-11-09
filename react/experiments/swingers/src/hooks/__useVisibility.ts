/*
import { useState, useEffect, RefObject } from 'react';

export const useVisibility = (
  ref: RefObject<HTMLDivElement | null>,
  options?: IntersectionObserverInit
): boolean => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observerInstance.unobserve(entry.target);
        }
      });
    }, options);

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, options]);

  return visible;
}
*/