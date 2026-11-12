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

const Poster = () => {
    return (
        <div className="poster">
            <div className="scene-bg">
                <img src={bgImage} className="scene-bg-bg" alt="" />
                <img src={topImage} className="scene-bg-top" alt="" />
                <img src={bottomImage} className="scene-bg-bottom" alt="" />
            </div>

            <WindowOne />
            <WindowTwo />
            <Title />
        </div>
    );
};

export default Poster;
