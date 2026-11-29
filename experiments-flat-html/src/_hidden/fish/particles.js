window.FISH.createParticle = () => {
    const depth = Math.random();

    return {
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        depth,
        size: 0.5 + (1 - depth) * 1.5,
        speed: 0.1 + Math.random() * 0.4,
        drift: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.1 + (1 - depth) * 0.3
    };
};

window.FISH.animateParticle = (p, t) => {
    p.y -= p.speed;
    p.x += Math.sin(t + p.phase) * p.drift;

    if (p.y < -10) {
        p.y = innerHeight + 10;
        p.x = Math.random() * innerWidth;
    }
};

window.FISH.drawParticle = (ctx, p) => {
    ctx.globalAlpha = p.opacity;

    ctx.beginPath();
    ctx.arc(
        p.x,
        p.y,
        p.size,
        0,
        Math.PI * 2
    );
    ctx.fillStyle = "rgb(200,240,255)";
    ctx.fill();
    ctx.globalAlpha = 1;
};