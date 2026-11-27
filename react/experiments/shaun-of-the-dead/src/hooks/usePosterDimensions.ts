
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
        
        // stage width
        const stageWidth = getStageWith(width, height, minWidth, maxWidth);

        // min height
        let posterMinHeight = 700;

        // max height
        const tempPosterMaxHeight = getPosterMaxHeight(width, height, minWidth, posterMinHeight);

        // margin top
        const { posterMarginTop, posterMaxHeight } = getPosterMarginTop(height, stageWidth, tempPosterMaxHeight);

        // credits offset
        const creditsOffset = getCreditsOffset(width, height, posterMaxHeight);

        // credits zoom
        let creditsZoom = getCreditsZoom(width, stageWidth);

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

    return {
        "--poster-max-height": `${dimensions.posterMaxHeight}px`,
        "--poster-min-height": `${dimensions.posterMinHeight}px`,
        "--poster-margin-top": `${dimensions.posterMarginTop}px`,
        "--stage-width": `${dimensions.stageWidth}px`,
        "--credits-offset": `${dimensions.creditsOffset}px`,
        "--credits-zoom": `${dimensions.creditsZoom}`
    };
};

const getStageWith = (width: number, height: number, minWidth: number, maxWidth: number): number => {
    const aspect = width / height;

    let stageWidth = width;
    if (aspect > 0.7)
        stageWidth = height * 0.7;
    if (stageWidth < minWidth)
        stageWidth = minWidth;
    if (stageWidth > maxWidth)
        stageWidth = maxWidth;

    return stageWidth;
}

const getPosterMaxHeight = (width: number, height: number, minWidth: number, posterMinHeight: number): number => {
    const aspect = width / height;

    let posterMaxHeight = height;
    if (aspect < 0.47619) {
        if (width < minWidth)
            posterMaxHeight = minWidth * 2.1;
        else {
            posterMaxHeight = width * 2.1;
            if (posterMaxHeight < posterMinHeight)
                posterMaxHeight = posterMinHeight;
        }
    }

    return posterMaxHeight;
}

const getPosterMarginTop = (
    height: number,
    stageWidth: number,
    posterMaxHeight: number
): {
    posterMarginTop: number;
    posterMaxHeight: number;
} => {
    const maxMarginTop = 90;
    // 890/1200 is 1.3483.. 460/800 is 1.73
    //const optimalMinHeight = stageWidth === 460 ? 800 : Math.min(1200, stageWidth * 1.6);
    const optimalMinHeight = Math.min(1200, stageWidth * 1.6);
    let posterMarginTop = 0;

    if (height < optimalMinHeight) {
        posterMarginTop = (optimalMinHeight - height) * 0.5;

        if (posterMarginTop > maxMarginTop)
            posterMarginTop = maxMarginTop;

        posterMaxHeight += posterMarginTop;
        posterMarginTop *= -1;
    }

    return {
        posterMarginTop,
        posterMaxHeight
    };
};



const getCreditsOffset = (width: number, height: number, posterMaxHeight: number): number => {
    const maxCreditsOffset = width >= 440 ? 40 : 20;

    return Math.min(
        Math.max(height - posterMaxHeight, 0) + 20,
        maxCreditsOffset
    );
}

const getCreditsZoom = (width: number, stageWidth: number): number => {
    let creditsZoom = Math.min(1,
        Math.max(0.15,
             0.15 + ((stageWidth - 320) / (1200 - 320)) * 0.85)
    );

    if (width >= 440)
        creditsZoom = Math.min(1,
            Math.max(0.3,
                0.3 + ((stageWidth - 320) / (1200 - 320)) * 0.7)
        );

    if (width >= 660)
        creditsZoom = Math.min(1,
            Math.max(0.4,
                0.4 + ((stageWidth - 320) / (1200 - 320)) * 0.6)
        );

    return creditsZoom;
}

export default usePosterDimensions;


/* throttles */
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