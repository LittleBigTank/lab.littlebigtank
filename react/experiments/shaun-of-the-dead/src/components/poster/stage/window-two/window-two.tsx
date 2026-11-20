import "./window-two.scss";

// images
import windowTopImage from "./window2-top.webp";
import windowSceneImage from "./window2-scene.webp";
import windowHandImage from "./window2-hand.webp";
import windowFrameImage from "./window2-frame.webp";

const WindowTwo = () => {
    return (
        <div className="window window-two">
            <img src={windowTopImage} alt="" className="window-top" />
            <div className="window-inner">
                <img src={windowSceneImage} alt="" className="window-scene" />

                <div className="window-hand-mask">
                    <img src={windowHandImage} alt="" className="window-hand" />
                </div>

                <img src={windowFrameImage} alt="" className="window-frame" />
            </div>
        </div>
    );
};

export default WindowTwo;
