import "./loader.scss";

// images
import loaderLogoImage from "./loaderLogo.gif";

const Loader = () => {
    return (
        <div className="loader">
            <img src={loaderLogoImage} width="60" height="97" fetchPriority="high" decoding="async" alt="" />
            <span>LOADING</span>
        </div>
    );
};

export default Loader;
