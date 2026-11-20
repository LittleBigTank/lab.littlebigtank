import "./title-credits.scss";

// components
import Title from "./title/title";
import Credits from "./credits/credits";

const TitleCredits = () => {
    return (
        <div className="poster-title-credits">
            <Title />
            <Credits />
        </div>
    );
};

export default TitleCredits;
