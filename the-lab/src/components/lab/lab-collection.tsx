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
        <section className="section section__collection">
            <div className="collection-introduction">
                <h2>{collection.title}</h2>
                <div dangerouslySetInnerHTML={{ __html: collection.description }} />
            </div>

            <hr />

            <ul className="lab-grid lab-grid__collection">
                {experiments.map((x) => (
                    <LabExperiment key={x.id} experiment={x} visible={true} showIcons={false} />
                ))}
            </ul>
        </section>
    );
};

export default LabCollection;
