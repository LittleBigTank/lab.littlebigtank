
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
        let posterMinHeight = 620;
        if (width > minWidth) {
            posterMinHeight = width * (620 / minWidth);
            if (posterMinHeight > 800)
                posterMinHeight = 800;
        }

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

        const posterMarginTop = 0;
        const creditsOffset = 0;

        const creditsZoom = Math.min(1,
            Math.max(0.45,
                0.45 + ((stageWidth - 320) / (1200 - 320)) * 0.55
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
