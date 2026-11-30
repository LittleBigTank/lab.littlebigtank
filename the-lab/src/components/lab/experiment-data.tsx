// models
import type { Experiment } from "../../models/experiment";
import type { ExperimentFilter } from "../../models/experiment-filter";

// svgs
//import BeakerIcon from "../../assets/beaker.svg?react";
import ChartPieIcon from "../../assets/chart-pie.svg?react";
import CodeIcon from "../../assets/code.svg?react";
import CursorArrowIcon from "../../assets/cursor-arrow.svg?react";
import EyeIcon from "../../assets/eye.svg?react";
//import RocketIcon from "../../assets/rocket.svg?react";
import SpeakerIcon from "../../assets/speaker.svg?react";

const experimentsData: Experiment[] = [
    {
        title: "Shaun of the Dead",
        image: "/images/experiments/shaun-of-the-dead.webp",
        types: ["C", "V"],
        url: "https://lab.littlebigtank.com/shaun-of-the-dead/",
        bgStyle: "shaun-of-the-dead",
    },
    { title: "TNK II", image: "/images/experiments/tnkii.webp", types: ["I", "J", "P", "V"], url: "https://tnkii.littlebigtank.com", bgStyle: "black" },
    { title: "Card", image: "/images/experiments/card.webp", types: ["C", "I", "V"], url: "https://lab.littlebigtank.com/card/", bgStyle: "grey-border" },
    { title: "3D Viewer", image: "/images/experiments/3d-viewer.webp", types: ["I", "J", "V"], url: "https://3d-viewer.littlebigtank.com", bgStyle: "bg-3d-viewer" },
    { title: "Swingers", image: "/images/experiments/swingers.webp", types: ["I", "J", "V"], url: "https://swingers-movie.littlebigtank.com", bgStyle: "swingers" },
    {
        title: "Groundhog Day Radio",
        image: "/images/experiments/groundhog-day-radio.webp",
        types: ["A", "I", "J", "V"],
        url: "https://lab.littlebigtank.com/groundhog-day-radio/",
        bgStyle: "cover",
    },
    { title: "Flip Board", image: "/images/experiments/flip-board.webp", types: ["I", "J"], url: "https://lab.littlebigtank.com/flip-board/", bgStyle: "flip-board" },
    { title: "Disco Ball", image: "/images/experiments/disco-ball.webp", types: ["C", "V"], url: "https://lab.littlebigtank.com/disco-ball/", bgStyle: "black" },
    { title: "Disco Light", image: "/images/experiments/disco-light.webp", types: ["C", "V"], url: "https://lab.littlebigtank.com/disco-light/", bgStyle: "disco-light" },
    { title: "Dandelion", image: "/images/experiments/dandelion.webp", types: ["C", "I", "V"], url: "https://lab.littlebigtank.com/dandelion/", bgStyle: "dandelion" },
    { title: "Dice", image: "/images/experiments/dice.webp", types: ["C", "I", "V"], url: "https://lab.littlebigtank.com/dice/", bgStyle: "dice" },
    { title: "Autumn", image: "/images/experiments/autumn.webp", types: ["C", "V"], url: "https://lab.littlebigtank.com/autumn/", bgStyle: "repeat" },
    { title: "Snow", image: "/images/experiments/snow.webp", types: ["C", "V"], url: "https://lab.littlebigtank.com/snow/", bgStyle: "repeat" },
    { title: "Buttons", image: "/images/experiments/buttons.webp", types: ["C"], url: "https://lab.littlebigtank.com/buttons/", bgStyle: "grey-border" },
    { title: "Maze", image: "/images/experiments/maze.webp", types: ["C", "V"], url: "https://lab.littlebigtank.com/maze/", bgStyle: "grey-border" },
    { title: "Atom", image: "/images/experiments/atom.webp", types: ["C", "V"], url: "https://lab.littlebigtank.com/atom/", bgStyle: "grey-border" },
    { title: "Loaders", image: "/images/experiments/loaders.webp", types: ["C"], url: "https://lab.littlebigtank.com/loaders/", bgStyle: "grey-border" },
    { title: "Charts", image: "/images/experiments/charts.webp", types: ["I", "V"], url: "https://charts.littlebigtank.com", bgStyle: "grey-border" },
    {
        title: "Competition POC",
        image: "/images/experiments/competition-poc.webp",
        types: ["I", "P"],
        url: "https://competition-poc.littlebigtank.com",
        bgStyle: "cover",
    },
    { title: "Components", image: "/images/experiments/components.webp", types: ["C"], url: "https://lab.littlebigtank.com/components/", bgStyle: "grey-border" },
    { title: "Rain", image: "/images/experiments/rain.webp", types: ["I", "J", "V"], url: "https://lab.littlebigtank.com/rain/", bgStyle: "rain" },
    { title: "Manipulation", image: "/images/experiments/manipulation.webp", types: ["I", "J"], url: "https://lab.littlebigtank.com/manipulation/", bgStyle: "grey-border" },
    {
        title: "Space Invaders",
        image: "/images/experiments/space-invaders.webp",
        types: ["G", "J"],
        url: "https://lab.littlebigtank.com/space-invaders/",
        bgStyle: "space-invaders",
    },
    { title: "Quick Change", image: "/images/experiments/quick-change.webp", types: ["G", "J"], url: "https://lab.littlebigtank.com/quick-change/", bgStyle: "grey-border" },
    { title: "Jukebox", image: "/images/experiments/jukebox.webp", types: ["A", "J"], url: "https://lab.littlebigtank.com/jukebox/", bgStyle: "jukebox" },
    { title: "Tree", image: "/images/experiments/tree.webp", types: ["I", "J", "V"], url: "https://lab.littlebigtank.com/tree/", bgStyle: "grey-border" },
];

const filtersData: ExperimentFilter[] = [
    { key: "All", text: "All" },
    { key: "A", text: "Audio", icon: SpeakerIcon },
    { key: "C", text: "CSS Heavy/Only", icon: ChartPieIcon },
    /*{ key: "G", text: "Game", icon: RocketIcon },*/
    { key: "I", text: "Interactive", icon: CursorArrowIcon },
    { key: "J", text: "Javascript", icon: CodeIcon },
    /*{ key: "P", text: "Proof of Concept", icon: BeakerIcon },*/
    { key: "V", text: "Visual", icon: EyeIcon },
];

const filterIconMap = Object.fromEntries(filtersData.map((x) => [x.key, x.icon]));

export { experimentsData, filtersData, filterIconMap };
