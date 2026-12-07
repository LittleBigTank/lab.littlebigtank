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

const Page = () => {
    const params = new URLSearchParams(window.location.search);
    const collectionId = params.get("collection");
    const collection = collectionId ? collectionsData.find((x) => x.id.toLowerCase() === collectionId.toLowerCase()) : null;

    const fontsReady = useFontsReady();
    const pageReady = usePageReady();
    const isPageReady = fontsReady && pageReady;
    const [showPage, setShowPage] = useState(false);

    useEffect(() => {
        window.gtag?.("event", "page_view", {
            page_title: document.title,
            page_location: window.location.href,
            page_path: window.location.pathname + window.location.search,
        });
    }, [collection]);

    return (
        <div className={`site ${showPage ? "page-ready" : ""}`}>
            <Loader active={!isPageReady} onComplete={() => setShowPage(true)} />
            <Header includeLink={!!collection} />
            <main>
                {collection && <LabCollection collection={collection} loadLabImages={isPageReady} />}
                {!collection && <Lab loadLabImages={isPageReady} />}
            </main>
            <Footer />
        </div>
    );
};

export default Page;
