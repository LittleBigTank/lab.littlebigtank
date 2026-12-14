import "./poster.scss";

// components
import Stage from "./stage/stage";
import Title from "./title/title";

const Poster = () => {
    return (
        <div className="poster">
            <Stage />
            <Title />
        </div>
    );
};

export default Poster;
