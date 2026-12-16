import { useEffect, useState } from "react";

export const usePageReady = () => {
    const [ready, setReady] = useState(
        document.readyState === "complete"
    );

    useEffect(() => {
        if (document.readyState === "complete") {
            setReady(true);
            return;
        }

        const handleLoad = () => setReady(true);
        window.addEventListener("load", handleLoad, { once: true });

        return () => {
            window.removeEventListener("load", handleLoad);
        };
    }, []);

    return ready;
};
