import { useEffect, useState } from "react";

export const useFontsReady = () => {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let mounted = true;

        document.fonts.ready.then(() => {
            if (mounted) {
                setReady(true);
            }
        });

        return () => {
            mounted = false;
        };
    }, []);

    return ready;
};
