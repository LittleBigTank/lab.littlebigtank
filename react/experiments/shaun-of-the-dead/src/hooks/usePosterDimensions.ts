
import { useState, useEffect, CSSProperties } from "react";

type PosterStyles = CSSProperties & {
    [key: `--${string}`]: string | number;
};

const usePosterDimensions = (): PosterStyles => {
    const getDimensions = () => {
        const minWidth = 460;
        const maxWidth = 1200;

        const width = window.innerWidth;
        const height = window.innerHeight;
        const aspect = width / height;

        // stage width
        let stageWidth = width;
        if (aspect > 0.7)
            stageWidth = height * 0.7;
        if (stageWidth < minWidth)
            stageWidth = minWidth;
        if (stageWidth > maxWidth)
            stageWidth = maxWidth;

        // min height
        let posterMinHeight = 660;
        //if (width > minWidth) {
            //posterMinHeight = stageWidth * 2.5;
           //if (posterMinHeight > 800)
           //     posterMinHeight = 800;
        //}

        // max height
        let posterMaxHeight = height;
        if (aspect < 0.5) {
            if (width < minWidth)
                posterMaxHeight = minWidth * 2;
            else {
                posterMaxHeight = width * 2;
                if (posterMaxHeight < posterMinHeight)
                    posterMaxHeight = posterMinHeight;
            }
        }

        const posterMarginTop = height < posterMinHeight ? posterMinHeight * -0.14 : 0;
        const creditsOffset = 40; //height > posterMaxHeight ? 100 : 20;

        // credits zoom
        let creditsZoom = Math.min(1,
                Math.max(0.15,
                    0.15 + ((stageWidth - 320) / (1200 - 320)) * 0.85
                )
            );
        if (width >= 440)
            creditsZoom = Math.min(1,
                Math.max(0.3,
                    0.3 + ((stageWidth - 320) / (1200 - 320)) * 0.7
                )
            );
        if (width >= 660)
            creditsZoom = Math.min(1,
                Math.max(0.4,
                    0.4 + ((stageWidth - 320) / (1200 - 320)) * 0.6
                )
            );

        return {
            posterMaxHeight,
            posterMinHeight,
            posterMarginTop,
            stageWidth,
            creditsOffset,
            creditsZoom
        };
    };

    const [dimensions, setDimensions] = useState(getDimensions);


    useEffect(() => {
        const handleResize = () => {
            setDimensions(getDimensions());
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    /*
    useEffect(() => {
        let animationFrame: number | null = null;

        const handleResize = () => {
            if (animationFrame !== null)
                return;

            animationFrame = window.requestAnimationFrame(() => {
                setDimensions(getDimensions());
                animationFrame = null;
            });
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);

            if (animationFrame !== null)
                window.cancelAnimationFrame(animationFrame);
        };
    }, []);
    */

    /*
    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout> | null = null;

        const handleResize = () => {
            if (timeout !== null)
                return;

            timeout = setTimeout(() => {
                setDimensions(getDimensions());
                timeout = null;
            }, 50);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);

            if (timeout !== null)
                clearTimeout(timeout);
        };
    }, []);
    */

    return {
        "--poster-max-height": `${dimensions.posterMaxHeight}px`,
        "--poster-min-height": `${dimensions.posterMinHeight}px`,
        "--poster-margin-top": `${dimensions.posterMarginTop}px`,
        "--stage-width": `${dimensions.stageWidth}px`,
        "--credits-offset": `${dimensions.creditsOffset}px`,
        "--credits-zoom": `${dimensions.creditsZoom}`
    };
};

export default usePosterDimensions;
