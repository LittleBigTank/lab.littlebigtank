import { useEffect, useState } from 'react';

export const useScreenResize = () => {
  const [screenSize, setScreenSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const updateScreenSize = () => {
      setScreenSize({ w: window.innerWidth, h: window.innerHeight });
    };

    window.addEventListener('resize', updateScreenSize);
    updateScreenSize();

    return () => {
      window.removeEventListener('resize', updateScreenSize);
    };
  }, []);

  return screenSize;
};