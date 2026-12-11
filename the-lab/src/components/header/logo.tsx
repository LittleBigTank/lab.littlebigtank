// svgs
import LogoTankIcon from "../../assets/logo-tank.svg?react";
import LogoRingsIcon from "../../assets/logo-rings.svg?react";

const Logo = () => {
    return (
        <span className="logo">
            <LogoTankIcon className="logo-tank" />
            <LogoRingsIcon className="logo-rings" />
        </span>
    );
};

export default Logo;
