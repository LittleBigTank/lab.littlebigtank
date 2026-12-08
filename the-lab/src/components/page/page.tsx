import { useEffect, useState } from "react";

// data
import { collectionsData } from "../lab/lab-data";

// hooks
import { useFontsReady } from "../../hooks/useFontsReady";
import { usePageReady } from "../../hooks/usePageReady";

// components
import Header from "../header/header";
import Footer from "../footer/footer";
import Lab from "../lab/lab";
import LabCollection from "../lab/lab-collection";
import Loader from "../loader/loader";

const getCollectionId = () => new URLSearchParams(window.location.search).get("collection");

const Page = () => {
    const [collectionId, setCollectionId] = useState(getCollectionId);
    const [showPage, setShowPage] = useState(false);
    const [isFadingOut, setIsFadingOut] = useState(false);

    const collection = collectionId ? collectionsData.find((x) => x.id.toLowerCase() === collectionId.toLowerCase()) : null;
    const fontsReady = useFontsReady();
    const pageReady = usePageReady();
    const isPageReady = fontsReady && pageReady;

    // analytics
    useEffect(() => {
        window.gtag?.("event", "page_view", {
            page_title: document.title,
            page_location: window.location.href,
            page_path: window.location.pathname + window.location.search,
        });
    }, [collection]);

    // to full list
    const handleLogoClick = () => {
        setIsFadingOut(true);
    };

    // change the URL and content
    const handleMainTransitionEnd = (e: React.TransitionEvent<HTMLElement>) => {
        if (e.target !== e.currentTarget || e.propertyName !== "opacity") return;
        if (!isFadingOut) return;

        window.history.replaceState({}, "", "/");

        setCollectionId(null);
        setIsFadingOut(false);
    };

    return (
        <div className={`site ${showPage ? "page-ready" : ""}`}>
            <Loader active={!isPageReady} onComplete={() => setShowPage(true)} />

            <Header includeLink={!!collection} onLogoClick={handleLogoClick} />
            <main className={isFadingOut ? "main-fading-out" : ""} onTransitionEnd={handleMainTransitionEnd}>
                {collection ? <LabCollection collection={collection} loadLabImages={isPageReady} /> : <Lab loadLabImages={isPageReady} />}
            </main>
            <Footer />
        </div>
    );
};

export default Page;
