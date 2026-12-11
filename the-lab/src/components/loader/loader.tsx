import { useEffect, useState } from "react";

// hooks
import { useMediaQuery } from "../../hooks/useMediaQuery";

// svgs
import TankLogoIcon from "../../assets/tank-logo.svg?react";

interface Props {
    active: boolean;
    onExiting: () => void;
    onComplete: () => void;
}

const rings = [
    { radius: 67, duration: 1.5, gapStart: 33, gapEnd: 59, taper1X: 125, taper1Y: 36, taper2X: 125, taper2Y: 30, taper3X: 129.5, taper3Y: 32.5 },
    { radius: 71, duration: 1.8, gapStart: 34, gapEnd: 59, taper1X: 128, taper1Y: 33.5, taper2X: 129, taper2Y: 28, taper3X: 133, taper3Y: 30 },
    { radius: 75, duration: 2.1, gapStart: 35, gapEnd: 59, taper1X: 131.5, taper1Y: 31, taper2X: 133, taper2Y: 25, taper3X: 136, taper3Y: 28 },
];

const Loader = ({ active, onExiting, onComplete }: Props) => {
    const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
    const [stopped, setStopped] = useState<boolean[]>(() => Array(rings.length).fill(reducedMotion));
    const [exiting, setExiting] = useState(false);

    // reset loader
    useEffect(() => {
        if (active) {
            setStopped(Array(rings.length).fill(reducedMotion));
            setExiting(false);
        }
    }, [active, reducedMotion]);

    // delay on exit
    useEffect(() => {
        if (active || !stopped.every(Boolean) || exiting) return;

        const timeout = window.setTimeout(() => {
            if (reducedMotion) onComplete();
            else {
                onExiting();
                setExiting(true);
            }
        }, 500);

        return () => window.clearTimeout(timeout);
    }, [active, stopped, exiting, reducedMotion]);

    // ring completes a rotation
    const handleIteration = (index: number) => {
        if (active || stopped[index]) return;

        setStopped((prev) => {
            const next = [...prev];
            next[index] = true;
            return next;
        });
    };

    // once animated off
    const handleAnimationEnd = (event: React.AnimationEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget && event.animationName === "loaderExit") onComplete();
    };

    return (
        <div className={`loader-wrapper ${exiting ? "exiting" : ""}`} onAnimationEnd={handleAnimationEnd}>
            <div className="loader-scale">
                <div className="loader">
                    <TankLogoIcon className="loader-logo" />

                    {rings.map((ring, index) => {
                        const circumference = 2 * Math.PI * ring.radius;
                        const gapAngle = ring.gapEnd - ring.gapStart;

                        const gapLength = circumference * (gapAngle / 360);
                        const visibleLength = circumference - gapLength;
                        const rotation = ring.gapStart - 90 - (360 - gapAngle);

                        return (
                            <svg
                                key={index}
                                className={`loader-ring ring-${index + 1} ${stopped[index] ? "stopped" : ""}`}
                                viewBox="0 0 180 180"
                                style={{
                                    animationDuration: `${ring.duration}s`,
                                }}
                                onAnimationIteration={() => handleIteration(index)}
                                aria-hidden="true"
                            >
                                <circle
                                    cx="90"
                                    cy="90"
                                    r={ring.radius}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="6"
                                    strokeLinecap="butt"
                                    strokeDasharray={`${visibleLength} ${gapLength}`}
                                    transform={`rotate(${rotation} 90 90)`}
                                />
                                <path d={`M ${ring.taper1X} ${ring.taper1Y} L ${ring.taper2X} ${ring.taper2Y} A 6 6 0 0 1 ${ring.taper3X} ${ring.taper3Y} Z`} fill="currentColor" />
                            </svg>
                        );
                    })}

                    <span className="sr-only">Loading</span>
                </div>
            </div>
        </div>
    );
};

export default Loader;
