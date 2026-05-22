const svgNS = "http://www.w3.org/2000/svg";

const fishAmount = 60;

const colors = [
    ["#00F5D4", "#0077B6"],
    ["#4CC9F0", "#4361EE"],
    ["#80FFDB", "#5390D9"],
    ["#C77DFF", "#5A189A"],
    ["#FF9F1C", "#2EC4B6"],
    ["#EF476F", "#FFD166"],
    ["#1B4965", "#5FA8D3"],
    ["#A3B18A", "#588157"]
];
const shards = [
    {x: 0.2, width: 200, skew: 20, opacity: 0.05},
    {x: 0.2, width: 100, skew: 60, opacity: 0.05}
];

// container
const container = document.getElementById("canvas-container");

// svg
const svg = document.createElementNS(svgNS, "svg");
svg.setAttribute("width", "100%");
svg.setAttribute("height", "100%");
container.appendChild(svg);

// defs
const defs = document.createElementNS(svgNS, "defs");
svg.appendChild(defs);

// background
const bgGradient = FISH.createGradient("bgGradient", "#0B3D91", "#061A2B", false);
defs.appendChild(bgGradient);
svg.appendChild(FISH.createBackground());

// light shards
defs.appendChild(FISH.createRayBlur());
const lightLayer = document.createElementNS(svgNS, "g");
svg.appendChild(lightLayer);

const lightShards = [];
for (let i = 0; i < shards.length; i++) {
    const lightShard = FISH.createLightShard(shards[i].x, shards[i].width, shards[i].skew, shards[i].opacity);
    lightLayer.appendChild(lightShard);
    lightShards.push(lightShard);
}

// fish
const fishes = [];
for (let i = 0; i < fishAmount; i++) {
    fishes.push(FISH.createFish(false));
}

// animate
function animate(time) {
    fishes.forEach((f) => {
        FISH.animate(f, time);
    });

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);