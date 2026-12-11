// svgs
import LogoIcon from "../../assets/logo.svg?react";

interface Props {
    includeLink: boolean;
    onLogoClick: () => void;
}

const Header = ({ includeLink, onLogoClick }: Props) => {
    return (
        <header>
            {includeLink ? (
                <a
                    href="/"
                    className="logo-link"
                    onClick={(e) => {
                        e.preventDefault();
                        onLogoClick();
                    }}
                >
                    <LogoIcon className="logo" />
                </a>
            ) : (
                <span className="no-link">
                    <LogoIcon className="logo" />
                </span>
            )}

            <div>
                <h1>The Lab</h1>
                <p>
                    by{" "}
                    <a href="https://littlebigtank.com/" target="_blank" rel="noopener noreferrer">
                        Little Big Tank
                    </a>
                </p>
            </div>
        </header>
    );
};

export default Header;
