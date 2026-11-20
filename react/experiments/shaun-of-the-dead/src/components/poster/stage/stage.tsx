import "./stage.scss";

// components
import Doors from "./doors/doors";
import WindowOne from "./window-one/window-one";
import WindowTwo from "./window-two/window-two";

const Stage = () => {
    return (
        <div className="poster-stage">
            <Doors />

            <div className="poster-windows">
                <WindowOne />
                <WindowTwo />
            </div>
        </div>
    );
};

export default Stage;
