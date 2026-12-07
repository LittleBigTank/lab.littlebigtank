interface Props {
    includeLink: boolean;
}

const Header = ({ includeLink }: Props) => {
    return (
        <header>
            {includeLink && (
                <a href="https://lab.littlebigtank.com/" className="logo-link">
                    <img src="/logo.png" alt="Little Big Tank" width="56" height="56" />
                </a>
            )}

            {!includeLink && (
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
