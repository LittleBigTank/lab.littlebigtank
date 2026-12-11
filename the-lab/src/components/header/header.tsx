// components
import Logo from "./logo";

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
                    <Logo />
                </a>
            ) : (
                <span className="no-link">
                    <Logo />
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
