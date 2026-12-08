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
                    <img src="/logo.png" alt="Little Big Tank" width="56" height="56" />
                </a>
            ) : (
                <span className="no-link">
                    <img src="/logo.png" alt="Little Big Tank" width="56" height="56" />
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
