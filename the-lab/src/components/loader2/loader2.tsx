import { useEffect, useState } from "react";

// svgs
import TankLogoIcon from "../../assets/tank-logo.svg?react";
import TankLogo2Icon from "../../assets/tank-logo2.svg?react";

interface Props {
    active: boolean;
}

const rings = [
    { radius: 67, duration: 1.5, gapStart: 33, gapEnd: 59, taper1X: 125, taper1Y: 36, taper2X: 125, taper2Y: 30, taper3X: 129.5, taper3Y: 32.5 },
    { radius: 71, duration: 1.8, gapStart: 34, gapEnd: 59, taper1X: 128, taper1Y: 33.5, taper2X: 129, taper2Y: 28, taper3X: 133, taper3Y: 30 },
    { radius: 75, duration: 2.1, gapStart: 35, gapEnd: 59, taper1X: 131.5, taper1Y: 31, taper2X: 133, taper2Y: 25, taper3X: 136, taper3Y: 28 } /* ,
    { radius: 75, duration: 2.1, gapStart: 36, gapEnd: 59 },
    { radius: 79, duration: 2.4, gapStart: 37, gapEnd: 59 },
    { radius: 83, duration: 2.7, gapStart: 38, gapEnd: 59 },*/,
];

const Loader2 = ({ active }: Props) => {
    const [stopped, setStopped] = useState<boolean[]>(Array(rings.length).fill(false));

    useEffect(() => {
        if (active) {
            setStopped(Array(rings.length).fill(false));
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
                <TankLogoIcon className="loader-logo" />
                <TankLogo2Icon className="loader-logo2" />

                {rings.map((ring, index) => {
                    const circumference = 2 * Math.PI * ring.radius;
                    const gapAngle = ring.gapEnd - ring.gapStart;

                    const gapLength = circumference * (gapAngle / 360);
                    const visibleLength = circumference - gapLength;

                    // SVG starts at 3 o'clock; CSS conic gradients start at 12.
                    // Offset the gap so it matches the original top-right position.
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
                                stroke="#999"
                                strokeWidth="6"
                                strokeLinecap="butt"
                                strokeDasharray={`${visibleLength} ${gapLength}`}
                                transform={`rotate(${rotation} 90 90)`}
                            />
                            <path d={`M ${ring.taper1X} ${ring.taper1Y} L ${ring.taper2X} ${ring.taper2Y} A 6 6 0 0 1 ${ring.taper3X} ${ring.taper3Y} Z`} fill="#999" />
                        </svg>
                    );
                })}

                <span className="sr-only">Loading</span>
            </div>
        </div>
    );
};

export default Loader2;
