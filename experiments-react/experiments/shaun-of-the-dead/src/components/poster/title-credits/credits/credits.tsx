// styles
import "./credits.scss";

// images
import StudioCanalLogo from "./studio-canal.svg?react";
import UniversalLogo from "./universal.svg?react";
import WorkingTitleLogo from "./working-title.svg?react";
import UnitedInternationalPicturesLogo from "./united-international-pictures.svg?react";

const Credits = () => {
    return (
        <div className="credits">
            <p>
                <span className="large no-wrap chunk">Universal Pictures</span> <span className="large no-wrap">Studio Canal</span> and <span className="large">Working Title Films</span>{" "}
                <span className="no-wrap">present a</span>{" "}
                <span className="large no-wrap">
                    <span className="sub-wrap">
                        WT<sub>2</sub>
                    </span>{" "}
                    Production
                </span>{" "}
                <span className="no-wrap">in association with</span> <span className="large no-wrap chunk">Big Talk Productions</span> <span className="large no-wrap">Shaun of the Dead</span>
            </p>
            <p>
                <span className="line">
                    <span className="chunk">
                        <span className="large no-wrap">Simon Pegg</span> <span className="large no-wrap">Kate Ashfield</span> <span className="large no-wrap">Lucy Davis</span>{" "}
                        <span className="large no-wrap">Nick Frost</span> <span className="large no-wrap">Dylan Moran</span> <span className="large no-wrap">Bill Nighy</span>{" "}
                        <span className="large no-wrap">Penelope Wilton</span>
                    </span>
                    <span className="chunk no-wrap">
                        casting by <span className="large">Jina Jay</span>
                    </span>
                    <span className="chunk no-wrap">
                        original score by <span className="large">Daniel Mudford</span> and <span className="large">Pete Woodhead</span>
                    </span>
                </span>

                <span className="line">
                    <span className="chunk no-wrap">
                        line producer <span className="large">Ronaldo Vasconcellos</span>
                    </span>

                    <span className="chunk no-wrap">
                        costume designer <span className="large">Annie Hardinge</span>
                    </span>

                    <span className="chunk no-wrap">
                        production designer <span className="large">Marcus Rowland</span>
                    </span>

                    <span className="chunk no-wrap">
                        editor <span className="large">Chris Dickens</span>
                    </span>

                    <span className="chunk no-wrap">
                        director of photography <span className="large">David M. Dunlap</span>
                    </span>
                </span>

                <span className="line">
                    <span className="chunk">
                        <span className="no-wrap">
                            executive producers <span className="large no-wrap">Tim Bevan</span>
                        </span>{" "}
                        <span className="large no-wrap">Eric Fellner</span> <span className="large no-wrap">Natascha Wharton</span> <span className="large no-wrap">James Wilson</span>{" "}
                        <span className="large no-wrap">Alison Owen</span>
                    </span>

                    <span className="chunk no-wrap">
                        written by <span className="large">Simon Pegg</span> and <span className="large">Edgar Wright</span>
                    </span>

                    <span className="chunk no-wrap">
                        produced by <span className="large">Nira Park</span>
                    </span>

                    <span className="chunk no-wrap">
                        directed by <span className="large">Edgar Wright</span>
                    </span>
                </span>
            </p>

            <p className="icon-row">
                <div>
                    <UnitedInternationalPicturesLogo className="icon" aria-label="United International Pictures" />
                    <WorkingTitleLogo className="icon" aria-label="Working Title" />
                </div>
                <span>
                    <a href="https://www.workingtitlefilms.com/" target="_blank">
                        www.workingtitlefilms.com
                    </a>
                </span>
                <div>
                    <StudioCanalLogo className="icon studio-canal" aria-label="Studio Canal" />
                    <UniversalLogo className="icon" aria-label="Universal" />
                </div>
            </p>
        </div>
    );
};

export default Credits;
