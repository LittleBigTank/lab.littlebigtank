// data
import { collectionsData } from "../lab/lab-data";

// hooks
import { useFontsReady } from "../../hooks/useFontsReady";
import { usePageReady } from "../../hooks/usePageReady";

// components
import Lab from "../lab/lab";
import Header from "../header/header";
import Footer from "../footer/footer";
import LabCollection from "../lab/lab-collection";

const Page = () => {
    const params = new URLSearchParams(window.location.search);
    const collectionId = params.get("collection");
    const collection = collectionId ? collectionsData.find((x) => x.id.toLowerCase() === collectionId.toLowerCase()) : null;
    const fontsReady = useFontsReady();
    const pageReady = usePageReady();
    const loadLabImages = fontsReady && pageReady;

    return (
        <div className={`site ${fontsReady ? "fonts-loaded" : ""}`.trim()}>
            <Header />
            <main>
                {collection && <LabCollection collection={collection} loadLabImages={loadLabImages} />}
                {!collection && <Lab loadLabImages={loadLabImages} />}
            </main>
            <Footer />
        </div>
    );
};

export default Page;
