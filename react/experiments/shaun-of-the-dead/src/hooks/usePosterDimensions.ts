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

        const posterMarginTop = -20;
        const creditsOffset = 20;

        return {
            posterMaxHeight,
            posterMinHeight,
            posterMarginTop,
            stageWidth,
            creditsOffset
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

    return {
        "--poster-max-height": `${dimensions.posterMaxHeight}px`,
        "--poster-min-height": `${dimensions.posterMinHeight}px`,
        "--poster-margin-top": `${dimensions.posterMarginTop}px`,
        "--stage-width": `${dimensions.stageWidth}px`,
        "--credits-offset": `${dimensions.creditsOffset}px`,
    };
};

export default usePosterDimensions;

/*
import { useState, useEffect, CSSProperties } from "react";

type PosterStyles = CSSProperties & {
    [key: `--${string}`]: string | number;
};

const usePosterDimensions = ({
    maxWidth = 1200,
    minWidth = 460,
    fitRatio = 1,
    margin = 0,
} = {}): PosterStyles => {
    const getDimensions = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const availableHeight = height - margin;

        const maxAvailableWidth = Math.min(
            maxWidth,
            availableHeight * fitRatio
        );

        const stageWidth = Math.max(
            minWidth,
            Math.min(width, maxAvailableWidth)
        );

        return {
            stageWidth,
            scale: stageWidth / maxWidth,
            aspectRatio: width / height,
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
    }, [maxWidth, minWidth, fitRatio, margin]);

    return {
        "--poster-stage-width": `${dimensions.stageWidth}px`,
        "--poster-scale": dimensions.scale,
        "--poster-aspect-ratio": dimensions.aspectRatio,
    };
};

export default usePosterDimensions;
*/