import "./window-one.scss";

// images
import windowSceneImage from "./window1-scene.webp";
import windowHandImage from "./window1-hand.webp";
import windowFrameImage from "./window1-frame.webp";

const WindowOne = () => {
    return (
        <div className="window window-one">
            <img src={windowSceneImage} alt="" className="window-scene" />

            <div className="window-hand-mask">
                <img src={windowHandImage} alt="" className="window-hand" />
            </div>

            <img src={windowFrameImage} alt="" className="window-frame" />
        </div>
    );
};

export default WindowOne;
