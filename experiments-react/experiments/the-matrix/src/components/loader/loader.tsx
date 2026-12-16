import { useEffect, useState } from "react";
import "./loader.scss";

interface Props {
    animate: boolean;
}

const Loader = ({ animate }: Props) => {
    const fullString = "LOADING";
    //const characters = "アカサタナハマヤラワガザダバパイキシチニヒミリウエケセテネヘメレオコソトノホモヨロ";
    const characters = "アカサタヤラワキチヒリウエケセテネオコホモヨロ";

    const [loadingString, setLoadingString] = useState(fullString);

    useEffect(() => {
        const update = () => {
            console.log(animate);
            if (!animate) return;

            const result = fullString.split("");
            const replacements = Math.floor(Math.random() * 3) + 1;
            const indices = new Set<number>();

            while (indices.size < replacements) indices.add(Math.floor(Math.random() * result.length));

            indices.forEach((index) => {
                result[index] = characters[Math.floor(Math.random() * characters.length)];
            });

            setLoadingString(result.join(""));
        };

        const interval = window.setInterval(update, 200);

        return () => window.clearInterval(interval);
    }, [animate]);

    return (
        <div className="loader">
            <span className="loading-text" aria-label="loading" aria-live="off">
                {loadingString.split("").map((char, index) => (
                    <span key={index}>{char}</span>
                ))}
            </span>
        </div>
    );
};

export default Loader;
