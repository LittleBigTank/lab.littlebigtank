import "./page.scss";

import { useEffect, useRef, useState } from "react";

// components
import Loader from "../loader/loader";
import Poster from "../poster/poster";
import AudioPlayer from "../audio-player/audio-player";

// CSS background images
import doorsRepeat from "../poster/stage/doors/doors-repeat.webp";
import doorsTopRepeat from "../poster/stage/doors/doors-top-repeat.webp";
const cssImages = [doorsRepeat, doorsTopRepeat];

const Page = () => {
    const posterRef = useRef<HTMLDivElement>(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const poster = posterRef.current;
        if (!poster) return;

        let cancelled = false;

        const loadImages = async () => {
            const images = Array.from(poster.querySelectorAll("img"));

            // load images faster
            images.forEach((img) => {
                img.loading = "eager";
            });

            // wait for images to load
            const results = await Promise.allSettled([
                ...images.map((img) => img.decode()),
                ...cssImages.map((src) => {
                    const img = new Image();
                    img.src = src;
                    return img.decode();
                }),

                // load font
                document.fonts.load('400 16px "UltraCondensed"'),
            ]);

            // log failures
            results.forEach((result) => {
                if (result.status === "rejected") console.error("Asset failed to load:", result.reason);
            });

            //if (!cancelled) setLoaded(true);
        };

        loadImages();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <div className="page-wrapper">
            {!loaded && <Loader />}
            {loaded && <AudioPlayer />}

            <div ref={posterRef} className={`poster-wrapper ${loaded ? "poster-wrapper--loaded" : ""}`}>
                <Poster />
            </div>
        </div>
    );
};

export default Page;
