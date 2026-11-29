import "./poster.scss";

// components
import Scene from "./scene/scene";
import Stage from "./stage/stage";
import TitleCredits from "./title-credits/title-credits";

// hooks
import usePosterDimensions from "../../hooks/usePosterDimensions";

/*const posterConfig = {
    maxWidth: 1200,
    minWidth: 460,
    fitRatio: 1,
};*/

const Poster = () => {
    const posterStyles = usePosterDimensions(); //posterConfig);

    return (
        <div className="poster" style={posterStyles}>
            <Scene />
            <Stage />
            <TitleCredits />
        </div>
    );
};

export default Poster;
