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

const shards = Array.from(
    { length: 8 },
    () => ({
        x: Math.random() * 0.8,
        width: 80 + Math.random() * 300,
        skew: (Math.random() - 0.5) * 120,
        opacity: 0.1 + Math.random() * 0.3
    })
);

const maxFish = 60;
const maxParticles = 100;
const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}

window.addEventListener(
    "resize",
    resize
);

resize();

// light shards
const lightShards = [];
for (const s of shards) {
    lightShards.push(
        FISH.createLightShard(
            s.x,
            s.width,
            s.skew,
            s.opacity
        )
    );
}

// particles
const particles = [];
for (let i = 0; i < maxParticles; i++) {
    particles.push(FISH.createParticle());
}

// fishes
const fishes = [];
for (let i = 0; i < maxFish; i++) {
    fishes.push(FISH.createFish(false));
}

function drawBackground() {
    const gradient = ctx.createLinearGradient(0, 0, 0, innerHeight);
    gradient.addColorStop(0, "#0B3D91");
    gradient.addColorStop(1, "#061A2B");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function animate(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackground();

    const t = time * 0.001;

    // light shards
    for (const s of lightShards)
        FISH.drawLightShard(ctx, s, time);

    // particles
    for (const p of particles) {
        FISH.animateParticle(p, t);
        FISH.drawParticle(ctx, p);
    }

    // fishes
    for (const f of fishes)
        FISH.animateFish(f, time);
    fishes.sort((a, b) => a.depth - b.depth);
    for (const f of fishes)
        FISH.drawFish(ctx, f, time);

    requestAnimationFrame(
        animate
    );
}

requestAnimationFrame(
    animate
);