import { useEffect, useRef, useState } from "react";
import { gsap, Flip } from "../../utils/gsap-flip";

// models
import type { Experiment } from "../../models/experiment";

// components
import LabExperiment from "./lab-experiment";

// data
import { experimentsData, filtersData } from "./experiment-data";

const Lab = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeFilter, setActiveFilter] = useState("All");
    //const [loadThumbails, setLoadThumbnails] = useState(false);
    //const [animateIn, setAnimateIn] = useState(true);

    useEffect(() => {
        const element = containerRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(([entry], obs) => {
            if (entry.isIntersecting) {
                //setLoadThumbnails(true);
                obs.disconnect();
            }
        });

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    const handleFilter = (type: string) => {
        if (type === activeFilter) return;
        if (!containerRef.current) return;

        const container = containerRef.current;
        const prevHeight = container.offsetHeight;
        const state = Flip.getState(".experiment");
        setActiveFilter(type);

        // remove wobble
        //const rect = container.getBoundingClientRect();
        //if (rect.top < window.innerHeight * 0.6) setAnimateIn(false);

        requestAnimationFrame(() => {
            const newHeight = container.scrollHeight;

            gsap.set(container, { height: prevHeight });
            gsap.to(container, {
                height: newHeight,
                duration: 0.6,
                ease: "power2.inOut",
                onComplete: () => {
                    container.style.height = "auto";

                    // restore animation
                    //requestAnimationFrame(() => {
                    //    requestAnimationFrame(() => {
                    //        setAnimateIn(true);
                    //    });
                    //});
                },
            });

            Flip.from(state, {
                duration: 0.6,
                ease: "power2.inOut",
                absolute: true,
                scale: true,

                onEnter: (els: any) => gsap.fromTo(els, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4 }),

                onLeave: (els: any) =>
                    gsap.to(els, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 0.4,
                    }),
            });
        });
    };

    const isVisible = (exp: Experiment): boolean => {
        if (activeFilter === "All") return true;
        return exp.types.includes(activeFilter);
    };

    return (
        <section className="section lab-section">
            <div className="xs-panel sm-panel" ref={containerRef}>
                <div className="lab-filters">
                    <div className="button-list">
                        {filtersData.map((x) => (
                            <button key={x.key} onClick={() => handleFilter(x.key)} className={activeFilter === x.key ? "button active" : "button"}>
                                {x.icon ? <x.icon /> : null}
                                {x.text}
                            </button>
                        ))}
                    </div>
                </div>

                <ul className="lab-grid">
                    {experimentsData.map((x) => (
                        <LabExperiment key={x.title} experiment={x} visible={isVisible(x)} />
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Lab;
