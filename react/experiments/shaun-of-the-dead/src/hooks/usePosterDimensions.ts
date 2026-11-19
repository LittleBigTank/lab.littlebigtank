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