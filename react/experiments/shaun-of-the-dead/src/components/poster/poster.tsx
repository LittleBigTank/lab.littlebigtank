// styles
import "./poster.scss";

// components
import Title from "./title/title";
import WindowOne from "./window-one/window-one";
import WindowTwo from "./window-two/window-two";

// images
import bgImage from "./images/bg.webp";
import topImage from "./images/top.webp";
import bottomImage from "./images/bottom.webp";
import doorsJoinImage from "./images/doors-join.webp";
import Credits from "./credits/credits";

const Poster = () => {
    return (
        <div className="poster">
            <div className="poster-scene">
                <img src={bgImage} className="poster-scene__bg" alt="" />
            </div>

            <div className="poster-stage">
                <img src={topImage} className="poster-stage__top" alt="" />
                <img src={bottomImage} className="poster-stage__bottom" alt="" />
                <img src={doorsJoinImage} className="poster-stage__doors-join" alt="" />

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
