// models
import { Collection } from "../../models/collection";
import { experimentsData } from "./experiment-data";

// components
import LabExperiment from "./lab-experiment";

interface Props {
    collection: Collection;
}

const LabCollection = ({ collection }: Props) => {
    const experiments = experimentsData.filter((experiment) => collection.experiments.includes(experiment.id));

    return (
        <section className="section section-collection">
            <div className="collection-introduction">
                <h2>{collection.title}</h2>
                <div dangerouslySetInnerHTML={{ __html: collection.description }} />
            </div>

            <ul className="lab-grid">
                {experiments.map((x) => (
                    <LabExperiment key={x.id} experiment={x} visible={true} showIcons={false} />
                ))}
            </ul>
        </section>
    );
};

export default LabCollection;
