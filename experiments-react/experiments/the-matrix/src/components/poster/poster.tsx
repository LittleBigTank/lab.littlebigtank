import "./poster.scss";

// components
import Background from "./background/background";
import Stage from "./stage/stage";

const Poster = () => {
    return (
        <div className="poster">
            <Background />
            <Stage />
        </div>
    );
};

export default Poster;
