// models
import { Collection } from "../../models/collection";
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
        id: "the-matrix",
        title: "The Matrix",
        image: "/images/experiments/the-matrix.webp",
        types: ["J", "V"],
        url: "/the-matrix/",
        bgStyle: "the-matrix",
    },
    {
        id: "shaun-of-the-dead",
        title: "Shaun of the Dead",
        image: "/images/experiments/shaun-of-the-dead.webp",
        types: ["C", "V"],
        url: "/shaun-of-the-dead/",
        bgStyle: "shaun-of-the-dead",
    },
    { id: "tnkii", title: "TNK II", image: "/images/experiments/tnkii.webp", types: ["I", "J", "P", "V"], url: "https://tnkii.littlebigtank.com", bgStyle: "black" },
    { id: "card", title: "Card", image: "/images/experiments/card.webp", types: ["C", "I", "V"], url: "/card/", bgStyle: "grey-border" },
    { id: "3d-viewer", title: "3D Viewer", image: "/images/experiments/3d-viewer.webp", types: ["I", "J", "V"], url: "https://3d-viewer.littlebigtank.com", bgStyle: "bg-3d-viewer" },
    { id: "swingers", title: "Swingers", image: "/images/experiments/swingers.webp", types: ["I", "J", "V"], url: "/swingers/", bgStyle: "swingers" },
    {
        id: "groundhog-day-radio",
        title: "Groundhog Day Radio",
        image: "/images/experiments/groundhog-day-radio.webp",
        types: ["A", "I", "J", "V"],
        url: "/groundhog-day-radio/",
        bgStyle: "groundhog-day-radio",
    },
    { id: "flip-board", title: "Flip Board", image: "/images/experiments/flip-board.webp", types: ["I", "J"], url: "/flip-board/", bgStyle: "flip-board" },
    { id: "disco-ball", title: "Disco Ball", image: "/images/experiments/disco-ball.webp", types: ["C", "V"], url: "/disco-ball/", bgStyle: "black" },
    { id: "disco-light", title: "Disco Light", image: "/images/experiments/disco-light.webp", types: ["C", "V"], url: "/disco-light/", bgStyle: "disco-light" },
    { id: "dandelion", title: "Dandelion", image: "/images/experiments/dandelion.webp", types: ["C", "I", "V"], url: "/dandelion/", bgStyle: "dandelion" },
    { id: "dice", title: "Dice", image: "/images/experiments/dice.webp", types: ["C", "I", "V"], url: "/dice/", bgStyle: "dice" },
    { id: "autumn", title: "Autumn", image: "/images/experiments/autumn.webp", types: ["C", "V"], url: "/autumn/", bgStyle: "autumn" },
    { id: "snow", title: "Snow", image: "/images/experiments/snow.webp", types: ["C", "V"], url: "/snow/", bgStyle: "snow" },
    { id: "buttons", title: "Buttons", image: "/images/experiments/buttons.gif", types: ["C"], url: "/buttons/", bgStyle: "grey-border" },
    { id: "maze", title: "Maze", image: "/images/experiments/maze.gif", types: ["C", "V"], url: "/maze/", bgStyle: "grey-border" },
    { id: "atom", title: "Atom", image: "/images/experiments/atom.webp", types: ["C", "V"], url: "/atom/", bgStyle: "grey-border" },
    { id: "loaders", title: "Loaders", image: "/images/experiments/loaders.gif", types: ["C"], url: "/loaders/", bgStyle: "grey-border" },
    { id: "charts", title: "Charts", image: "/images/experiments/charts.webp", types: ["I", "V"], url: "https://charts.littlebigtank.com", bgStyle: "grey-border" },
    {
        id: "competition-poc",
        title: "Competition POC",
        image: "/images/experiments/competition-poc.webp",
        types: ["I", "P"],
        url: "https://competition-poc.littlebigtank.com",
        bgStyle: "competition-poc",
    },
    { id: "components", title: "Components", image: "/images/experiments/components.webp", types: ["C"], url: "/components/", bgStyle: "grey-border" },
    { id: "rain", title: "Rain", image: "/images/experiments/rain.webp", types: ["I", "J", "V"], url: "/rain/", bgStyle: "rain" },
    { id: "manipulation", title: "Manipulation", image: "/images/experiments/manipulation.webp", types: ["I", "J"], url: "/manipulation/", bgStyle: "grey-border" },
    {
        id: "space-invaders",
        title: "Space Invaders",
        image: "/images/experiments/space-invaders.gif",
        types: ["G", "J"],
        url: "/space-invaders/",
        bgStyle: "space-invaders",
    },
    { id: "quick-change", title: "Quick Change", image: "/images/experiments/quick-change.webp", types: ["G", "J"], url: "/quick-change/", bgStyle: "grey-border" },
    { id: "jukebox", title: "Jukebox", image: "/images/experiments/jukebox.webp", types: ["A", "J"], url: "/jukebox/", bgStyle: "jukebox" },
    { id: "tree", title: "Tree", image: "/images/experiments/tree.webp", types: ["I", "J", "V"], url: "/tree/", bgStyle: "grey-border" },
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

const collectionsData: Collection[] = [
    {
        id: "movies",
        title: "The Movies Collection",
        description: `<p>Movies used to have elaborate promotional websites, built to capture the atmosphere of a film and invite you into its world.</p>
            <p>Over time trailers, descriptions, cast lists and promotional snippets scattered across larger platforms. Creativity was lost for convenience.</p>
            <p>A movie poster is more than an advertisement. It's a carefully considered piece of artwork, often capturing the entire spirit of a film in a single image.</p>
            <p>This collection explores what happens when the artwork and ideas behind cinema become the starting point for something digital: responsive compositions and interactive experiences that give familiar worlds room to breathe, move and live beyond the printed page.</p>
            <p class='text-small'>Note: For the best experience, resize your viewport to see how each piece responds at different sizes.</p>`,
        experiments: ["the-matrix", "shaun-of-the-dead", "swingers", "groundhog-day-radio"],
    },
];

const filterIconMap = Object.fromEntries(filtersData.map((x) => [x.key, x.icon]));

export { collectionsData, experimentsData, filtersData, filterIconMap };
