// models
import type { Experiment } from "../../models/experiment";

// data
import { filterIconMap } from "./experiment-data";

interface LabExperimentProps {
    experiment: Experiment;
    visible: boolean;
}

const LabExperiment = ({ experiment, visible }: LabExperimentProps) => {
    return (
        <li
            className="experiment"
            style={
                {
                    display: visible ? "block" : "none",
                } as React.CSSProperties
            }
            tabIndex={0}
        >
            <a
                href={experiment.url}
                target={experiment.url.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className={experiment.bgStyle}
                style={
                    {
                        "--bg": `url("${experiment.image}")`,
                    } as React.CSSProperties
                }
            >
                <span>{experiment.title}</span>

                <div className="icons">
                    {experiment.types.map((type) => {
                        const Icon = filterIconMap[type];
                        return Icon ? <Icon key={type} /> : null;
                    })}
                </div>
            </a>
        </li>
    );
};

export default LabExperiment;
