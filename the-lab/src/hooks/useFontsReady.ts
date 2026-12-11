import { useEffect, useState } from "react";

export const useFontsReady = () => {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let mounted = true;

        Promise.all([
            document.fonts.load("700 1em Comfortaa"),
            document.fonts.load("400 1em Inter"),
        ])
            .catch((error) => {
                console.warn("Font loading failed:", error);
            })
            .finally(() => {
                if (mounted)
                    setReady(true);
            });

        return () => {
            mounted = false;
        };
    }, []);

    return ready;
};