window.FISH.spawnBubbleBurst = () => {
    const burst = [];
    const x = Math.random() * innerWidth;

    for (let i = 0; i < 20; i++) {
        burst.push({
            x: x + (Math.random() - 0.5) * 40,
            y: innerHeight + Math.random() * 50,
            r: 2 + Math.random() * 4,
            vy: 0.5 + Math.random() * 1.5,
            o: 0.6
        });
    }

    return burst;
}

window.FISH.drawBubbleBurst = (burst) => {
    for (const b of burst) {
        b.y -= b.vy;
        b.o -= 0.001;

        const alpha = Math.max(0, b.o);

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,240,255,${alpha})`;
        ctx.fill();
    }
};