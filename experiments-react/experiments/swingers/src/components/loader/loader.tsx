import { useEffect, useState } from 'react';

// enums
import { LoaderStage } from '../../models/enum';

// styles
import './loader.scss';

interface LoaderProps {
  bgColor: string;
  loaded: boolean;
}

const Loader = ({ bgColor, loaded }: LoaderProps) => {
  const [loadingStage, setLoadingStage] = useState<number>(LoaderStage.Initial);

  useEffect(() => {
    if (loaded && loadingStage === LoaderStage.Initial) {
      setLoadingStage(LoaderStage.Fade);
    }
  }, [loaded, loadingStage]);

  useEffect(() => {
    if (loadingStage !== LoaderStage.Fade) return;

    const timeout = setTimeout(() => {
      setLoadingStage(LoaderStage.Hide);
    }, 550);

    return () => clearTimeout(timeout);
  }, [loadingStage]);

  return (
    <div className={`loader loader-stage-${loadingStage}`} style={{ background: bgColor }}>
      <div className="die-wrapper">
        <div className="die die-1">
          <div className="face-one">
            <span className="dot"></span>
          </div>
          <div className="face-two">
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
          <div className="face-three">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
          <div className="face-four">
            <div className="column">
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <div className="column">
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
          <div className="face-five">
            <div className="column">
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <div className="column">
              <span className="dot"></span>
            </div>
            <div className="column">
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
          <div className="face-six">
            <div className="column">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <div className="column">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
