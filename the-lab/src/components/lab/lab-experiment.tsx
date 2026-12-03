import { useEffect, useRef, useState } from "react";
import type { Experiment } from "../../models/experiment";

// data
import { filterIconMap } from "./lab-data";

interface Props {
    experiment: Experiment;
    visible: boolean;
    showIcons: boolean;
    loadLabImages: boolean;
}

const LabExperiment = ({ experiment, visible, showIcons, loadLabImages }: Props) => {
    const bgRef = useRef<HTMLDivElement>(null);
    const [shouldLoad, setShouldLoad] = useState(false);
    const [loaded, setLoaded] = useState(false);

    // page loadd and experiment on screen + 300px
    useEffect(() => {
        if (!loadLabImages) return;

        const element = bgRef.current;
        if (!element) return;

        if (!("IntersectionObserver" in window)) {
            setShouldLoad(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true);
                    observer.disconnect();
                }
            },
            {
                rootMargin: "300px",
            },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [loadLabImages]);

    // load bg image
    useEffect(() => {
        if (!shouldLoad) return;

        let cancelled = false;
        const img = new Image();

        const reveal = async () => {
            try {
                await img.decode();
            } catch {
                // Keep the placeholder if decoding fails.
                return;
            }

            if (!cancelled) setLoaded(true);
        };

        img.onload = reveal;
        img.src = experiment.image;

        if (img.complete && img.naturalWidth > 0) reveal();

        return () => {
            cancelled = true;
            img.onload = null;
        };
    }, [shouldLoad, experiment.image]);

    return (
        <li
            className={`experiment ${visible ? "is-visible" : ""}`}
            style={{
                display: visible ? "block" : "none",
            }}
            tabIndex={0}
        >
            <a href={experiment.url} target={experiment.url.startsWith("http") ? "_blank" : "_self"} rel="noopener noreferrer" className={experiment.bgStyle}>
                <div
                    ref={bgRef}
                    className={`experiment-bg ${loaded ? "loaded" : ""}`}
                    style={
                        {
                            "--bg": loaded ? `url("${experiment.image}")` : "none",
                        } as React.CSSProperties
                    }
                />

                <span>{experiment.title}</span>

                {showIcons && (
                    <div className="icons">
                        {experiment.types.map((type) => {
                            const Icon = filterIconMap[type];
                            return Icon ? <Icon key={type} /> : null;
                        })}
                    </div>
                )}
            </a>
        </li>
    );
};

export default LabExperiment;
