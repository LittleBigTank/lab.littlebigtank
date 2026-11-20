import "./scene.scss";

// images
import bgImage from "./bg.webp";
import bgTopImage from "./bg-top.webp";
import bgBottomImage from "./bg-bottom.webp";

const Scene = () => {
    return (
        <div className="poster-scene">
            <img src={bgImage} className="poster-scene__bg" alt="" />
            <img src={bgTopImage} className="poster-scene__bg-top" alt="" />
            <img src={bgBottomImage} className="poster-scene__bg-bottom" alt="" />
        </div>
    );
};

export default Scene;
