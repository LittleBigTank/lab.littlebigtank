import "./doors.scss";

// images
import doorsTopImage from "./doors-top.webp";
import doorsWindowBottomImage from "./doors-window-bottom.webp";
import doorsBottomImage from "./doors-bottom.webp";

const Doors = () => {
    return (
        <div className="poster-doors">
            <div className="poster-doors-windows">
                <img src={doorsWindowBottomImage} className="poster-doors-windows__bottom" alt="" />
            </div>

            <img src={doorsTopImage} className="poster-doors__top" alt="" />
            <img src={doorsBottomImage} className="poster-doors__bottom" alt="" />
        </div>
    );
};

export default Doors;
