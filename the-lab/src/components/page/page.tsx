// data
import { collectionsData } from "../lab/experiment-data";

// components
import Lab from "../lab/lab";
import Header from "../header/header";
import Footer from "../footer/footer";
import LabCollection from "../lab/lab-collection";

const Page = () => {
    const params = new URLSearchParams(window.location.search);
    const collectionId = params.get("collection");
    const collection = collectionId ? collectionsData.find((x) => x.id.toLowerCase() === collectionId.toLowerCase()) : null;

    return (
        <>
            <Header />
            <main>
                {collection && <LabCollection collection={collection} />}
                {!collection && <Lab />}
            </main>
            <Footer />
        </>
    );
};

export default Page;
