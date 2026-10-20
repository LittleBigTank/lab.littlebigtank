window.FISH.createFish = (respawned) => {
    const width = FISH.rand(60, 180);
    const height = width * FISH.rand(0.5, 1);
    const speed = FISH.rand(1, 4);
    const direction = Math.random() > 0.5 ? 1 : -1;
    const depth = FISH.rand(0.3, 1);
    const y = FISH.rand(100, innerHeight - 100);
    const x = respawned
        ? direction === 1 ? -FISH.rand(50, 300) : innerWidth + FISH.rand(50, 300)
        : FISH.rand(0, innerWidth);
    const [col1, col2] = colors[Math.floor(Math.random() * colors.length)];

    return {
        x,
        y,
        width,
        height,
        speed,
        direction,
        depth,
        col1,
        col2,
        phase: FISH.rand(0, Math.PI * 2),
        tailAngle: 0
    };
};

window.FISH.respawnFish = (f) => {
    Object.assign(f, FISH.createFish(true));
};

window.FISH.animateFish = (f, time) => {
    f.x += f.speed * f.direction * f.depth;
    if (f.x < -200
        || f.x > innerWidth + 200)
        FISH.respawnFish(f);

    const wag = Math.sin(time * 0.01 + f.phase) * 6 * f.depth;
    f.tailAngle += (wag - f.tailAngle) * 0.2;
};

window.FISH.drawFish = (ctx, f, time) => {
    const scale = f.depth;
    const fog = 1 - f.depth;
    const bob = Math.sin(time * 0.002 + f.phase) * 5;
    ctx.save();

    ctx.translate(f.x, f.y + bob);
    ctx.scale(f.direction === 1 ? -scale : scale, scale);

    // cheap blue shift
    const fogColour = "#2f5f73";
    const fogAmount = Math.pow(fog, 1.5) * 0.9;
    const gradient = ctx.createLinearGradient(0, 0, f.width, 0);
    gradient.addColorStop(0, FISH.mixColor(f.col1, fogColour, fogAmount));
    gradient.addColorStop(1, FISH.mixColor(f.col2, fogColour, fogAmount));
    ctx.fillStyle = gradient;

    // body
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(f.width * 0.4, f.height * -0.5, f.width, 0);
    ctx.quadraticCurveTo(f.width * 0.4, f.height * 0.5, 0, 0);
    ctx.fill();

    // tail
    ctx.save();
    ctx.translate(f.width * 0.98, 0);
    ctx.rotate(f.tailAngle * Math.PI / 180);
    ctx.translate(-f.width * 0.98, 0);

    ctx.beginPath();
    ctx.moveTo(f.width - 10, 0);
    ctx.lineTo(f.width * 1.2, f.height * -0.2);
    ctx.lineTo(f.width * 1.1, 0);
    ctx.lineTo(f.width * 1.2, f.height * 0.2);
    ctx.closePath();

    ctx.fillStyle =FISH.mixColor(f.col2, fogColour, fogAmount);
    ctx.fill();
    ctx.restore();

    // eye
    ctx.beginPath();
    ctx.arc(
        f.width * 0.2,
        -f.height * 0.12,
        Math.max(
            1,
            f.width * 0.015
        ),
        0,
        Math.PI * 2
    );
    ctx.fillStyle = fog > 0.7 ? "rgba(0,0,0,0.3)" : "black";
    ctx.fill();
    ctx.restore();
};