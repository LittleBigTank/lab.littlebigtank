import { useEffect, useMemo, useState } from 'react';

// hooks
import { useMousePosition } from '../../../hooks/useMouseMove';
import { useScreenResize } from '../../../hooks/useScreenResize';
import { useVinceLayout } from '../../../hooks/useVinceLayout';

// styles
import './vince.scss';

// images
import handImage from './images/hand.webp';
import vinceImage from './images/vince.webp';

interface VinceProps {
  loadImages: boolean;
}

const Vince = ({ loadImages }: VinceProps) => {
  const { x: mousePositionX } = useMousePosition(20);
  const { w: screenWidth, h: screenHeight } = useScreenResize();
  const [visible, setVisible] = useState(false);

  const { scale, width, height, marginLeft, top, bottom } = useVinceLayout(screenWidth, screenHeight);

  useEffect(() => {
    if (!visible && screenWidth >= 599) {
      setVisible(true);
    }
  }, [screenWidth, visible]);

  const xPercent = useMemo(() => {
    const raw = mousePositionX / screenWidth - 0.5;
    return Math.max(-0.5, Math.min(0.5, raw));
  }, [mousePositionX, screenWidth]);

  return (
    <div style={{ '--xPercent': xPercent } as React.CSSProperties}>
      <div className="vince" style={{ width, height, marginLeft, top, bottom, scale }}>
        {loadImages && visible && (
          <div className="vince-inner">
            <img src={vinceImage} alt="" />
            <div className="hand">
              <img src={handImage} alt="" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vince;
