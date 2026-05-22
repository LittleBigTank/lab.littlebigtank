const svgNS = "http://www.w3.org/2000/svg";

const colors = [
    ["#00F5D4", "#0077B6"],
    ["#80FFDB", "#5390D9"],
    ["#C77DFF", "#5A189A"],
    ["#FF9F1C", "#2EC4B6"],
    ["#EF476F", "#FFD166"],
    ["#00F5D4", "#00A6FB"],
    ["#80FFDB", "#56CFE1"],
    ["#FFD166", "#FF9F1C"],
    ["#FF6B6B", "#FFB4A2"],
    ["#F72585", "#B5179E"]
];
const shards = Array.from({ length: 8 }, () => ({
    x: Math.random() * 0.8,
    width: 80 + Math.random() * 300,
    skew: (Math.random() - 0.5) * 120,
    opacity: 0.1 + Math.random() * 0.3
}));
const maxFish = 60;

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
defs.appendChild(FISH.createLightGradient());
defs.appendChild(FISH.createRayBlur());
const lightLayer = document.createElementNS(svgNS, "g");
svg.appendChild(lightLayer);

const lightShards = [];
for (let i = 0; i < shards.length; i++) {
    const lightShard = FISH.createLightShard(shards[i].x, shards[i].width, shards[i].skew, shards[i].opacity);
    lightLayer.appendChild(lightShard);
    lightShards.push(lightShard);
}

// particles
const particleSystem = FISH.createParticles(300);
svg.appendChild(particleSystem.group);

// fish
const fishes = [];
for (let i = 0; i < maxFish; i++) {
    fishes.push(FISH.createFish(false));
}

// animate
function animate(time) {
    fishes.forEach((f) => {
        FISH.animate(f, time);
    });

    /*const t = time * 0.001;
    for (const shard of lightShards) {
        const drift = Math.sin(t * shard._speed + shard._phase) * 20;

        shard.setAttribute(
            "transform",
            `translate(${drift} 0)`
        );
    }*/

    const t = time * 0.001;
    // 🫧 PARTICLES UPDATE
    for (const p of particleSystem.particles) {
        p._y -= p._speed; // rising motion

        p._x += Math.sin(t + p._phase) * p._drift;

        // reset when out of screen
        if (p._y < -10) {
            p._y = innerHeight + 10;
            p._x = Math.random() * innerWidth;
        }

        p.setAttribute("transform", `translate(${p._x} ${p._y})`);
        //p.setAttribute("opacity", 0.15 + Math.sin(t + p._phase) * 0.05);
    }

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);