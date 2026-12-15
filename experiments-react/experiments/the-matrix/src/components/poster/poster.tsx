import "./poster.scss";

// components
import Actors from "./actors/actors";
import Stage from "./stage/stage";
import TitleCredits from "./title-credits/title-credits";

const Poster = () => {
    return (
        <div className="poster">
            <Actors />
            <Stage />
            <TitleCredits />
        </div>
    );
};

export default Poster;
