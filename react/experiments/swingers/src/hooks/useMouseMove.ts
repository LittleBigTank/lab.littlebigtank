import { useEffect, useRef, useState } from 'react';

export const useMousePosition = (
  throttle: number = 0
) => {
  const lastMoveRef = useRef(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (ev: MouseEvent) => {
      const now = performance.now();
      if (now - lastMoveRef.current < throttle) return;
      lastMoveRef.current = now;

      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, [throttle]);

  return mousePosition;
};
