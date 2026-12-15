// styles
import "./credits.scss";

// images
import VillageRoadshowPicturesLogo from "./village-roadshow-pictures.svg?react";
import SilverPictures from "./silver-pictures.svg?react";
import RRated from "./r-rated.svg?react";
import WarnerBros from "./warner-bros.svg?react";

const Credits = () => {
    return (
        <div className="credits">
            <p>
                <span className="large no-wrap">Warner Bros.</span> <span className="no-wrap">presents</span>
            </p>
            <p>
                <span className="no-wrap">in association with</span> <span className="large no-wrap">Village Roadshow Pictures-Grucho Film Partnership</span>
            </p>
            <p>
                <span className="line">
                    <span className="chunk no-wrap">
                        a <span className="large">Silver Pictures</span> production
                    </span>
                    <span className="chunk">
                        <span className="large no-wrap">Keanu Reeves</span> <span className="large no-wrap">Lawrence Fishburne</span>
                    </span>
                    <span className="chunk large  no-wrap">"The Matrix"</span>
                    <span className="chunk">
                        <span className="large no-wrap">Carrie-Ann Moss</span> <span className="large no-wrap">Hugo Weaving</span>
                    </span>
                    <span className="chunk no-wrap">
                        and <span className="large">Joe Pantoliano</span>
                    </span>
                    <span className="chunk no-wrap">
                        <span className="double-line">
                            <span>music</span>
                            <span>by</span>
                        </span>
                        <span className="large">Don Davis</span>
                    </span>
                    <span className="chunk no-wrap">
                        editor <span className="large">Zach Staenberg</span>
                    </span>
                </span>

                <span className="line">
                    <span className="chunk no-wrap">
                        <span className="double-line">
                            <span>production</span>
                            <span>designer</span>
                        </span>
                        <span className="large">Owen Paterson</span>
                    </span>

                    <span className="chunk no-wrap">
                        <span className="double-line">
                            <span>director of</span>
                            <span>photography</span>
                        </span>
                        <span className="large">Bill Pope</span>
                    </span>

                    <span className="chunk no-wrap">
                        <span className="double-line">
                            <span>co-</span>
                            <span>producer</span>
                        </span>
                        <span className="large">Dan Cracchiolo</span>
                    </span>

                    <span className="chunk no-wrap">
                        <span className="double-line">
                            <span>executive</span>
                            <span>producers</span>
                        </span>
                        <span className="large">Barrie Osborne</span> <span className="large">Andrew Mason</span> <span className="large">Andy Wachowski</span>{" "}
                        <span className="large">Larry Wachowski</span> <span className="large">Erwin Stoff</span> and <span className="large">Bruce Berman</span>
                    </span>
                </span>
            </p>

            <p className="icon-row">
                <span className="icon-with-stacked-text">
                    <VillageRoadshowPicturesLogo className="icon" aria-label="Village Roadshow Pictures" />
                    <span className="icon-text">Village Roadshow Pictures</span>
                </span>

                <SilverPictures className="icon" aria-label="Silver Pictures" />

                <RRated className="icon" aria-label="R Rated" />

                <p>
                    <span className="chunk no-wrap">
                        <span className="double-line">
                            <span>produced</span>
                            <span>by</span>
                        </span>
                        <span className="large">Joel Silver</span>
                    </span>

                    <span className="chunk no-wrap">
                        <span className="double-line">
                            <span>written and</span>
                            <span>directed by</span>
                        </span>
                        <span className="large">The Wachowski Brothers</span>
                    </span>
                </p>

                <span className="icon-warner-bros">
                    <span className="stacked-icon-text">
                        <span className="icon-text">Warner Bros.</span>
                        <span className="icon-text">A Time Warner Entertainment Company</span>
                        <span className="icon-text">1999 Warner Bros. All Rights Reserved</span>
                    </span>
                    <WarnerBros className="icon-color" aria-label="Warner Bros." />
                </span>
            </p>

            <p className="link-line">
                <a href="https://www.warnerbros.com/movies/the-matrix-resurrections" target="_blank">
                    www.whatisthematrix.com
                </a>
            </p>
        </div>
    );
};

export default Credits;
