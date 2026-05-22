const svgNS = "http://www.w3.org/2000/svg";

const fishAmount = 60;
const rand = (min, max) => Math.random() * (max - min) + min;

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

const lightSources = [
    { x: 0.12, spread: 0.08 },
    { x: 0.52, spread: 0.12 },
    { x: 0.82, spread: 0.07 }
];

// 🌊 surface wave function (NEW)
const surfaceWave = (x, time) => {
    return (
        Math.sin(x * 6 + time * 0.0015) * 0.5 +
        Math.sin(x * 12 + time * 0.0009) * 0.3
    );
};

const createGradient = (gradientId, col1, col2, gradientHoriz) => {
    const gradient = document.createElementNS(svgNS, "linearGradient");
    gradient.setAttribute("id", gradientId);

    if (gradientHoriz) {
        gradient.setAttribute("x1", "0%");
        gradient.setAttribute("y1", "0%");
        gradient.setAttribute("x2", "100%");
        gradient.setAttribute("y2", "0%");
    } else {
        gradient.setAttribute("x1", "0%");
        gradient.setAttribute("y1", "0%");
        gradient.setAttribute("x2", "0%");
        gradient.setAttribute("y2", "100%");
    }

    const stop1 = document.createElementNS(svgNS, "stop");
    stop1.setAttribute("offset", "0%");
    stop1.setAttribute("stop-color", col1);

    const stop2 = document.createElementNS(svgNS, "stop");
    stop2.setAttribute("offset", "100%");
    stop2.setAttribute("stop-color", col2);

    gradient.appendChild(stop1);
    gradient.appendChild(stop2);

    return gradient;
};

const createFish = (respawned) => {
    const fishWidth = rand(60, 180);
    const fishHeight = fishWidth * rand(0.5, 1);
    const fishSpeed = rand(1, 4);
    const direction = Math.random() > 0.5 ? 1 : -1;
    const depth = rand(0.3, 1);

    const fishY = rand(100, innerHeight - 100);

    const fishX = respawned
        ? (direction === 1 ? -rand(50, 300) : innerWidth + rand(50, 300))
        : rand(0, innerWidth);

    const [col1, col2] = colors[Math.floor(Math.random() * colors.length)];

    const gradientId = `fishGradient${crypto.randomUUID()}`;
    const gradient = createGradient(gradientId, col1, col2, true);
    defs.appendChild(gradient);

    const fish = document.createElementNS(svgNS, "g");
    svg.appendChild(fish);

    const body = document.createElementNS(svgNS, "path");
    body.setAttribute(
        "d",
        `
        M 0 0
        Q ${fishWidth * 0.4} ${fishHeight * -0.5} ${fishWidth} 0
        Q ${fishWidth * 0.4} ${fishHeight * 0.5} 0 0
        `
    );
    body.setAttribute("fill", `url(#${gradientId})`);
    fish.appendChild(body);

    const tail = document.createElementNS(svgNS, "path");
    tail.setAttribute(
        "d",
        `
        M ${fishWidth - 10} 0
        L ${fishWidth * 1.2} ${fishHeight * -0.2}
        L ${fishWidth * 1.1} 0
        L ${fishWidth * 1.2} ${fishHeight * 0.2}
        Z
        `
    );
    tail.setAttribute("fill", col2);
    tail.setAttribute("stroke", col2);
    fish.appendChild(tail);

    return {
        fish,
        body,
        tail,
        x: fishX,
        y: fishY,
        width: fishWidth,
        height: fishHeight,
        speed: fishSpeed,
        direction,
        depth,
        phase: rand(0, Math.PI * 2)
    };
};

const respawnFish = (f) => {
    f.fish.remove();
    Object.assign(f, createFish(true));
};

const createLightShard = (xPercentage, width, skew, opacity) => {
    const x = innerWidth * xPercentage;

    const shard = document.createElementNS(svgNS, "path");
    shard.setAttribute(
        "d",
        `
        M ${x} 0
        L ${x + width} 0
        L ${x + width + skew} ${innerHeight}
        L ${x + skew} ${innerHeight}
        Z
        `
    );

    shard.setAttribute("fill", "white");
    shard.setAttribute("opacity", opacity);
    shard.setAttribute("filter", "url(#rayBlur)");

    return shard;
};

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
const bgGradient = createGradient("bgGradient", "#0B3D91", "#061A2B", false);
defs.appendChild(bgGradient);

const background = document.createElementNS(svgNS, "rect");
background.setAttribute("width", "100%");
background.setAttribute("height", "100%");
background.setAttribute("fill", "url(#bgGradient)");
svg.appendChild(background);

// blur
const rayBlur = document.createElementNS(svgNS, "filter");
rayBlur.setAttribute("id", "rayBlur");
const blur = document.createElementNS(svgNS, "feGaussianBlur");
blur.setAttribute("stdDeviation", "10");
rayBlur.appendChild(blur);
defs.appendChild(rayBlur);

// light system
const lightLayer = document.createElementNS(svgNS, "g");
svg.appendChild(lightLayer);

// generate shards from 3 surface sources
const shards = [];

lightSources.forEach((source, si) => {
    const count = si === 1 ? 4 : 3;

    for (let i = 0; i < count; i++) {
        const offset = (Math.random() - 0.5) * source.spread;

        shards.push({
            x: source.x + offset,
            baseX: source.x + offset,
            width: rand(120, 280),
            skew: rand(-60, 60),
            opacity: rand(0.02, 0.05),
            source: si,
            phase: Math.random() * 100
        });
    }
});

const lightShards = [];

for (let i = 0; i < shards.length; i++) {
    const s = shards[i];

    const shard = createLightShard(s.x, s.width, s.skew, s.opacity);

    shard.dataset.baseX = s.baseX;
    shard.setAttribute("data-base-opacity", s.opacity);
    shard.setAttribute("data-phase", s.phase);

    lightLayer.appendChild(shard);
    lightShards.push(shard);
}

// fish
const fishes = [];
for (let i = 0; i < fishAmount; i++) {
    fishes.push(createFish(false));
}

// animation loop
function animate(time) {
    fishes.forEach((f) => {
        const scale = f.depth;

        f.x += f.speed * f.direction * f.depth;
        f.y += Math.sin(time * 0.001 + f.phase) * 0.2;

        if (f.x < -200 || f.x > innerWidth + 200) {
            respawnFish(f);
        }

        const t = time * 0.0015;
        const curve = Math.sin(t + f.phase) * 60;
        const drift = Math.cos(t * 0.7 + f.phase) * 25;

        const swim = Math.sin(time * 0.004 + f.phase) * 6 * f.depth;
        const buoyancy = Math.sin(time * 0.0015 + f.phase * 2) * 1.5;

        const flip = f.direction === 1 ? -1 : 1;

        f.fish.setAttribute(
            "transform",
            `
            translate(${f.x + curve} ${f.y + drift + swim + buoyancy})
            scale(${flip * scale} ${scale})
            `
        );

        const wag = Math.sin(time * 0.01 + f.phase) * 6 * f.depth;
        f.tailAngle = (f.tailAngle || 0) + (wag - (f.tailAngle || 0)) * 0.2;

        f.tail.setAttribute(
            "transform",
            `rotate(${f.tailAngle} ${f.width * 0.98} 0)`
        );
    });

    // 🌊 CAUSTIC LIGHT FIELD (UPDATED)
    lightShards.forEach((s) => {
        const t = time;

        const base = parseFloat(s.getAttribute("data-base-opacity") || 0.03);
        const phase = parseFloat(s.getAttribute("data-phase") || 0);
        const x = parseFloat(s.dataset.baseX || 0);

        const wave =
            surfaceWave(x, t) +
            Math.sin(t * 0.001 + phase) * 0.15;

        const intensity = Math.max(0, 0.6 + wave);
        const shimmer = Math.sin(t * 0.0012 + phase) * 0.01;

        s.setAttribute("opacity", base * intensity + shimmer);
    });

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);