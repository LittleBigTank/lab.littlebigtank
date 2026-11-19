import "./poster.scss";

// components
import Title from "./title/title";
import WindowOne from "./window-one/window-one";
import WindowTwo from "./window-two/window-two";
import Credits from "./credits/credits";

// hooks
import usePosterDimensions from "../../hooks/usePosterDimensions";

// images
import bgImage from "./images/bg.webp";
import bgTopImage from "./images/bg-top.webp";
import bgBottomImage from "./images/bg-bottom.webp";

import doorsTopImage from "./images/doors-top.webp";
import doorsWindowBottomImage from "./images/doors-window-bottom.webp";
import doorsBottomImage from "./images/doors-bottom.webp";

const posterConfig = {
    maxWidth: 1200,
    minWidth: 460,
    fitRatio: 1,
};

const Poster = () => {
    const posterStyles = usePosterDimensions(posterConfig);

    return (
        <div className="poster" style={posterStyles}>
            <div className="poster-stage">
                <div className="poster-scene">
                    <img src={bgImage} className="poster-scene__bg" alt="" />
                    <img src={bgTopImage} className="poster-scene__bg-top" alt="" />
                    <img src={bgBottomImage} className="poster-scene__bg-bottom" alt="" />
                </div>

                <div className="poster-doors">
                    <div className="poster-doors-windows">
                        <img src={doorsWindowBottomImage} className="poster-doors-windows__bottom" alt="" />
                    </div>

                    <img src={doorsTopImage} className="poster-doors__top" alt="" />
                    <img src={doorsBottomImage} className="poster-doors__bottom" alt="" />
                </div>

                <div className="poster-windows">
                    <WindowOne />
                    <WindowTwo />
                </div>
            </div>

            <div className="poster-title-credits">
                <Title />
                <Credits />
            </div>
        </div>
    );
};

export default Poster;
