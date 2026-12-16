import { useEffect, useRef, useState } from "react";

// data
import { collectionsData } from "../lab/lab-data";

// components
import Header from "../header/header";
import Footer from "../footer/footer";
import Lab from "../lab/lab";
import LabCollection from "../lab/lab-collection";

interface Props {
    onMounted: () => void;
    loadImages: boolean;
}

const getCollectionId = () => new URLSearchParams(window.location.search).get("collection");

const PageContent = ({ onMounted, loadImages }: Props) => {
    const [collectionId, setCollectionId] = useState(getCollectionId);
    const [isFadingOut, setIsFadingOut] = useState(false);

    const pendingCollectionId = useRef<string | null>(null);
    const collection = collectionId ? collectionsData.find((x) => x.id.toLowerCase() === collectionId.toLowerCase()) : null;

    useEffect(() => {
        onMounted();
    }, [onMounted]);

    // browser forward/back buttons
    useEffect(() => {
        const handlePopState = () => {
            navigate(getCollectionId());
        };

        window.addEventListener("popstate", handlePopState);

        return () => {
            window.removeEventListener("popstate", handlePopState);
        };
    }, []);

    // navigation transition
    const navigate = (collectionId: string | null, pushHistory = false) => {
        pendingCollectionId.current = collectionId;

        if (pushHistory) {
            const url = collectionId ? `/?collection=${encodeURIComponent(collectionId)}` : "/";
            window.history.pushState({}, "", url);
        }

        setIsFadingOut(true);
    };

    // return to full list
    const handleLogoClick = () => {
        navigate(null, true);
    };

    // update content
    const handleMainTransitionEnd = (e: React.TransitionEvent<HTMLElement>) => {
        if (e.target !== e.currentTarget || e.propertyName !== "opacity") return;
        if (!isFadingOut) return;

        setCollectionId(pendingCollectionId.current);
        setIsFadingOut(false);
    };

    // analytics
    useEffect(() => {
        document.title = collection ? `${collection.title} - The Lab by Little Big Tank` : "The Lab by Little Big Tank";

        window.gtag?.("event", "page_view", {
            page_title: document.title,
            page_location: window.location.href,
        });
    }, [collection]);

    return (
        <>
            <Header includeLink={!!collection} onLogoClick={handleLogoClick} />

            <main className={isFadingOut ? "main-fading-out" : ""} onTransitionEnd={handleMainTransitionEnd}>
                {collection ? <LabCollection collection={collection} loadImages={loadImages} /> : <Lab loadImages={loadImages} />}
            </main>

            <Footer />
        </>
    );
};

export default PageContent;
