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
                <span className="chunk">
                    <span className="large">Universal Pictures</span>
                    <span className="large">Studio Canal</span> and <span className="large">Working Title Films</span> present a<span className="large">WT Production</span> in association with{" "}
                    <span className="large">Big Talk Productions</span> <span className="large">Shaun of the Dead</span>
                </span>
            </p>
            <p>
                <span className="line">
                    <span className="chunk">
                        <span className="large">Simon Pegg</span>
                        <span className="large">Kate Ashfield</span>
                        <span className="large">Lucy Davis</span>
                        <span className="large">Nick Frost</span>
                        <span className="large">Dylan Moran</span>
                        <span className="large">Bill Nighy</span>
                        <span className="large">Penelope Wilton</span>
                    </span>
                    <span className="chunk">
                        casting by <span className="large">Jina Jay</span>
                    </span>
                    <span className="chunk">
                        original score by <span className="large">Daniel Mudford</span> and <span className="large">Pete Woodhead</span>
                    </span>
                </span>

                <span className="line">
                    <span className="chunk">
                        line producer <span className="large">Ronaldo Vasconcellos</span>
                    </span>

                    <span className="chunk">
                        costume designer <span className="large">Annie Hardinge</span>
                    </span>

                    <span className="chunk">
                        production designer <span className="large">Marcus Rowland</span>
                    </span>

                    <span className="chunk">
                        editor <span className="large">Chris Dickens</span>
                    </span>

                    <span className="chunk">
                        director of photography <span className="large">David M. Dunlap</span>
                    </span>
                </span>

                <span className="line">
                    <span className="chunk">
                        executive producers
                        <span className="large">Tim Bevan</span>
                        <span className="large">Eric Fellner</span>
                        <span className="large">Natascha Wharton</span>
                        <span className="large">James Wilson</span>
                        <span className="large">Alison Owen</span>
                    </span>

                    <span className="chunk">
                        written by
                        <span className="large">Simon Pegg</span> and
                        <span className="large">Edgar Wright</span>
                    </span>

                    <span className="chunk">
                        produced by
                        <span className="large">Nira Park</span>
                    </span>

                    <span className="chunk">
                        directed by
                        <span className="large">Edgar Wright</span>
                    </span>
                </span>
            </p>

            <p className="icon-row">
                <UnitedInternationalPicturesLogo className="icon" aria-label="United International Pictures" />
                <WorkingTitleLogo className="icon" aria-label="Working Title" />
                <span>
                    <a href="https://www.workingtitlefilms.com/" target="_blank">
                        www.workingtitlefilms.com
                    </a>
                </span>
                <StudioCanalLogo className="icon studio-canal" aria-label="Studio Canal" />
                <UniversalLogo className="icon" aria-label="Universal" />
            </p>
        </div>
    );
};

export default Credits;
