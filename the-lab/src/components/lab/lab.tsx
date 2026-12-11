import { useRef, useState } from "react";
import { gsap, Flip } from "../../utils/gsap-flip";

// models
import type { Experiment } from "../../models/experiment";

// hooks
import { useMediaQuery } from "../../hooks/useMediaQuery";

// components
import LabExperiment from "./lab-experiment";

// data
import { experimentsData, filtersData } from "./lab-data";

interface Props {
    loadImages: boolean;
}

const Lab = ({ loadImages }: Props) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeFilter, setActiveFilter] = useState("All");
    const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

    const handleFilter = (type: string) => {
        if (type === activeFilter) return;
        if (!containerRef.current) return;

        const container = containerRef.current;
        const prevHeight = container.offsetHeight;
        const state = Flip.getState(".experiment");
        setActiveFilter(type);

        requestAnimationFrame(() => {
            const newHeight = container.scrollHeight;

            gsap.set(container, { height: prevHeight });
            gsap.to(container, {
                height: newHeight,
                duration: reducedMotion ? 0 : 0.6,
                ease: "power2.inOut",
                onComplete: () => {
                    container.style.height = "auto";
                },
            });

            Flip.from(state, {
                duration: reducedMotion ? 0 : 0.6,
                ease: "power2.inOut",
                absolute: true,
                scale: true,

                onEnter: (els: any) => gsap.fromTo(els, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: reducedMotion ? 0 : 0.4 }),

                onLeave: (els: any) =>
                    gsap.to(els, {
                        opacity: 0,
                        scale: 0.8,
                        duration: reducedMotion ? 0 : 0.4,
                    }),
            });
        });
    };

    const isVisible = (exp: Experiment): boolean => {
        if (activeFilter === "All") return true;
        return exp.types.includes(activeFilter);
    };

    return (
        <section className="section section-lab">
            <div className="lab-filters button-list">
                {filtersData.map((x) => (
                    <button key={x.key} onClick={() => handleFilter(x.key)} className={activeFilter === x.key ? "button active" : "button"}>
                        {x.icon ? <x.icon /> : null}
                        {x.text}
                    </button>
                ))}
            </div>

            <div ref={containerRef}>
                <ul className="lab-grid lab-grid__full-list">
                    {experimentsData.map((x) => (
                        <LabExperiment key={x.id} experiment={x} visible={isVisible(x)} showIcons={true} loadImages={loadImages} />
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Lab;
