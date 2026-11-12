// styles
import "./title.scss";

// images
import titleImage from "./title.webp";

const Title = () => {
    return (
        <div className="title">
            <img src={titleImage} alt="" />
        </div>
    );
};

export default Title;
