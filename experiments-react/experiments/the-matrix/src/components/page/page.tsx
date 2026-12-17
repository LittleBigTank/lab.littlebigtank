import { useEffect, useRef, useState } from "react";
import "./page.scss";

// hooks
import { useFontsReady } from "../../hooks/useFontsReady";
import { usePageReady } from "../../hooks/usePageReady";

// components
import Loader from "../loader/loader";
import Poster from "../poster/poster";

const LOADER_MIN_DURATION = 1000;
const TRANSITION_DURATION = 1000;

const Page = () => {
    const [showPage, setShowPage] = useState(false);
    const [showLoader, setShowLoader] = useState(true);
    const startTime = useRef(Date.now());

    const fontsReady = useFontsReady();
    const pageReady = usePageReady();
    const isPageReady = fontsReady && pageReady;

    useEffect(() => {
        if (!isPageReady) return;

        const elapsed = Date.now() - startTime.current;
        const remaining = Math.max(0, LOADER_MIN_DURATION - elapsed);

        const revealTimeout = window.setTimeout(() => {
            setShowPage(true);

            const removeLoaderTimeout = window.setTimeout(() => {
                setShowLoader(false);
            }, TRANSITION_DURATION);

            cleanupLoader = () => window.clearTimeout(removeLoaderTimeout);
        }, remaining);

        let cleanupLoader = () => {};

        return () => {
            window.clearTimeout(revealTimeout);
            cleanupLoader();
        };
    }, [isPageReady]);

    return (
        <div className={`page-wrapper${showPage ? " page-ready" : ""}`}>
            {showLoader && (
                <div className="loader-layer">
                    <Loader animate={!showPage} />
                </div>
            )}

            <Poster />
        </div>
    );
};

export default Page;
