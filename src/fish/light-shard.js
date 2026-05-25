window.FISH.createLightShard = (
    xPercentage,
    width,
    skew,
    opacity
) => {
    const wobble = () => (Math.random() - 0.5) * 40;
    const x = innerWidth * xPercentage;

    return {
        x1: x + wobble(),
        x2: x + width + wobble(),
        x3: x + skew + wobble(),
        x4: x + width + skew + wobble(),
        opacity,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0005 + Math.random() * 0.001
    };
};

window.FISH.drawLightShard = (ctx, shard, time) => {
    const drift = Math.sin(time * shard.speed + shard.phase) * 20;
    const gradient = ctx.createLinearGradient(0, 0, 0, innerHeight);
    gradient.addColorStop(0, `rgba(255,255,255,${0.22 * shard.opacity})`);
    gradient.addColorStop(0.5, `rgba(255,255,255,${0.08 * shard.opacity})`);
    gradient.addColorStop(1, `rgba(255,255,255,0)`);

    ctx.save();
    ctx.filter = "blur(18px)";
    ctx.fillStyle = gradient;

    ctx.beginPath();
    ctx.moveTo(shard.x1 + drift, 0);
    ctx.lineTo(shard.x2 + drift, 0);
    ctx.lineTo(shard.x4 + drift, innerHeight);
    ctx.lineTo(shard.x3 + drift, innerHeight);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
};