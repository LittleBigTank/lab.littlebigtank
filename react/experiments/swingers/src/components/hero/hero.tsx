import { useCallback, useEffect, useRef, useState } from "react";

// components
import Credits from "./credits/credits";
import Menu from "./menu/menu";
import Tagline from "./tagline/tagline";
import Vince from "./vince/vince";

// styles
import "./hero.scss";

// images
import bgImage from "./images/bg.webp";
import matchboxImage from "./images/matchbox.webp";
import Loader from "../loader/loader";

interface HeroProps {
    fontsReady: boolean;
}

const Hero = (props: HeroProps) => {
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [minTimeElapsed, setMinTimeElapsed] = useState(false);
    const preLoadComplete = props.fontsReady && imagesLoaded && minTimeElapsed;

    const bgImageRef = useRef<HTMLImageElement>(null);
    const matchboxImageRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        const timeout = setTimeout(() => setMinTimeElapsed(true), 1000);
        return () => clearTimeout(timeout);
    }, []);

    const imageLoaded = useCallback(() => {
        const bgLoaded = bgImageRef.current?.complete;
        const matchboxLoaded = matchboxImageRef.current?.complete;
        if (bgLoaded && matchboxLoaded) setImagesLoaded(true);
    }, []);

    useEffect(() => {
        imageLoaded();
    }, [imageLoaded]);

    return (
        <div className="hero">
            <Loader bgColor="#FA891F" loaded={preLoadComplete} />

            <div className="hero-bg">
                <img src={bgImage} alt="" ref={bgImageRef} onLoad={imageLoaded} />
            </div>

            <div className="hero-content">
                <Vince loadImages={imagesLoaded} />

                <div className="credits-menu-stack">
                    <Tagline />

                    <Menu>
                        <img src={matchboxImage} alt="" className="matchbox-image" ref={matchboxImageRef} onLoad={imageLoaded} />
                    </Menu>

                    <div className="credits-stack">
                        <Credits />
                        <p className="doug">a comedy by Doug Liman</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
