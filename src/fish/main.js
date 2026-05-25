const colors = [
    ["#00F5D4", "#0077B6"],
    ["#C77DFF", "#5A189A"],
    ["#FF9F1C", "#2EC4B6"],
    ["#EF476F", "#FFD166"],
    ["#00F5D4", "#00A6FB"],
    ["#FFD166", "#FF9F1C"],
    ["#FF6B6B", "#FFB4A2"],
    ["#F72585", "#B5179E"]
];

const maxFish = 60;
const maxParticles = 100;
const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

// events
let eventTimer = 0;
let bubbleBursts = [];
bubbleBursts.push(FISH.spawnBubbleBurst());

// light shards
const lightShards = [];

const shards = Array.from({ length: 8 }, () => ({
    x: Math.random() * 0.8,
    width: 80 + Math.random() * 300,
    skew: (Math.random() - 0.5) * 120,
    opacity: 0.1 + Math.random() * 0.3
}));

for (const s of shards) {
    lightShards.push(FISH.createLightShard(s.x, s.width, s.skew, s.opacity));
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

window.FISH.fishes = fishes;

// animate
const animate = (time) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const t = time * 0.001;

    // water
    const waveX = Math.sin(t * 0.8) * 10;
    const waveY = Math.cos(t * 0.5) * 6;
    FISH.drawBackground(t);

    ctx.save();
    ctx.translate(waveX, waveY);

    // light shards
    for (const s of lightShards) {
        FISH.drawLightShard(ctx, s, time);
    }

    // particles
    for (const p of particles) {
        FISH.animateParticle(p, t);
        FISH.drawParticle(ctx, p);
    }

    // bubbles
    for (const burst of bubbleBursts)
        FISH.drawBubbleBurst(burst);
    bubbleBursts = bubbleBursts.filter(b => b[0].o > 0);

    // fishes
    fishes.sort((a, b) => a.depth - b.depth);
    for (const f of fishes) {
        FISH.animateFish(f, time, fishes);
        FISH.drawFish(ctx, f, time, waveX * 0.5, waveY * 0.5);
    }
    ctx.restore();

    // events
    eventTimer++;
    if (eventTimer % 600 === 0)
        bubbleBursts.push(FISH.spawnBubbleBurst());

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);