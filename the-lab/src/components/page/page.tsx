import { useCallback, useEffect, useState } from "react";

// hooks
import { useFontsReady } from "../../hooks/useFontsReady";
import { usePageReady } from "../../hooks/usePageReady";

// components
import Loader from "../loader/loader";

interface PageContentProps {
    onMounted: () => void;
    loadImages: boolean;
}

type PageContentComponent = React.ComponentType<PageContentProps>;

const Page = () => {
    const [loaderExiting, setLoaderExiting] = useState(false);
    const [showPage, setShowPage] = useState(false);
    const [PageContent, setPageContent] = useState<PageContentComponent | null>(null);
    const [componentsMounted, setComponentsMounted] = useState(false);

    const fontsReady = useFontsReady();
    const pageReady = usePageReady();
    const loadImages = fontsReady && pageReady;
    const isPageReady = fontsReady && pageReady && componentsMounted;

    // load page content
    useEffect(() => {
        let mounted = true;

        const frame = requestAnimationFrame(() => {
            import("./page-content")
                .then(({ default: Content }) => {
                    if (mounted) setPageContent(() => Content);
                })
                .catch((error) => {
                    console.error("Failed to load page content:", error);
                });
        });

        return () => {
            mounted = false;
            cancelAnimationFrame(frame);
        };
    }, []);

    const handleComponentsMounted = useCallback(() => {
        setComponentsMounted(true);
    }, []);

    return (
        <div className={`site${loaderExiting && !showPage ? " loader-exiting" : ""}${showPage ? " page-ready" : ""}`.trim()}>
            {!showPage && <Loader active={!isPageReady} onExiting={() => setLoaderExiting(true)} onComplete={() => setShowPage(true)} />}

            {PageContent && <PageContent onMounted={handleComponentsMounted} loadImages={loadImages} />}
        </div>
    );
};

export default Page;
