import "./stage.scss";

import Actors from "./actors/actors";
import TitleCredits from "./title-credits/title-credits";

const Stage = () => {
    return (
        <section className="stage">
            <Actors />
            <TitleCredits />
        </section>
    );
};

export default Stage;
