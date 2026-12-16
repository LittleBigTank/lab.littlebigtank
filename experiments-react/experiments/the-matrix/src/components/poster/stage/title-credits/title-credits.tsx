import "./title-credits.scss";

// components
import Title from "./title/title";
import Credits from "./credits/credits";

const TitleCredits = () => {
    return (
        <div className="poster-title-credits">
            <Title />
            <Credits />
            <p className="link-line">
                <a href="https://www.warnerbros.com/movies/the-matrix-resurrections" target="_blank">
                    www.whatisthematrix.com
                </a>
            </p>
        </div>
    );
};

export default TitleCredits;
