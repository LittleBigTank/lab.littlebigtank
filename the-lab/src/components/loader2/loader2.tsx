import { useEffect, useState } from "react";

interface Props {
    active: boolean;
}

const RING_COUNT = 3;

const Loader2 = ({ active }: Props) => {
    const [stopped, setStopped] = useState<boolean[]>(Array(RING_COUNT).fill(false));

    useEffect(() => {
        if (active) {
            setStopped(Array(RING_COUNT).fill(false));
        }
    }, [active]);

    const handleIteration = (index: number) => {
        if (!active) {
            setStopped((prev) => {
                const next = [...prev];
                next[index] = true;
                return next;
            });
        }
    };

    return (
        <div className="loader2-wrapper">
            <div className="loader">
                <img src="/logo.png" alt="" className="loader-logo" />

                {Array.from({ length: RING_COUNT }, (_, index) => (
                    <span key={index} className={`loader-ring ring-${index + 1} ${stopped[index] ? "stopped" : ""}`} onAnimationIteration={() => handleIteration(index)} />
                ))}

                <span className="sr-only">Loading</span>
            </div>
        </div>
    );
};

export default Loader2;
