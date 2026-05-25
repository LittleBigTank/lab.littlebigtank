window.FISH.createFish = (respawned) => {
    const fishWidth = FISH.rand(60, 180);
    const fishHeight = fishWidth * FISH.rand(0.5, 1);
    const fishSpeed = FISH.rand(1, 4);
    const direction = Math.random() > 0.5 ? 1 : -1;
    const depth = FISH.rand(0.3, 1);
    const fishY = FISH.rand(100, innerHeight - 100);
    const fishX = respawned ? (direction === 1 ? -FISH.rand(50, 300) : innerWidth + FISH.rand(50, 300)) : FISH.rand(0, innerWidth);
    const [col1, col2] = colors[Math.floor(Math.random() * colors.length)];

    // gradient
    const gradientId =`fishGradient${crypto.randomUUID()}`;
    const gradient = FISH.createGradient(gradientId, col1, col2, true);
    defs.appendChild(gradient);

    // fish group
    const fish = document.createElementNS(svgNS, "g");
    svg.appendChild(fish);

    // body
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
    body.setAttribute("stroke", "none");
    fish.appendChild(body);

    // tail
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
    tail.setAttribute("stroke-width", "2");
    fish.appendChild(tail);

    // eye
    const eye = document.createElementNS(svgNS, "circle");
    eye.setAttribute("cx", fishWidth * 0.2);
    eye.setAttribute("cy", -fishHeight * 0.12);
    eye.setAttribute("r", Math.max(1, fishWidth * 0.015));
    eye.setAttribute("fill", "black");
    fish.appendChild(eye);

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
        eye,
        phase: FISH.rand(0, Math.PI * 2)
    };
}

window.FISH.respawnFish = (f) => {
    f.fish.remove();
    const newFish = FISH.createFish(true);
    Object.assign(f, newFish);
}

window.FISH.animateFish = (f, time) => {
    const scale = f.depth;
    f.x += (f.speed * f.direction * f.depth);
    f.y += Math.sin(time * 0.001 + f.phase) * 0.2;

    // off screen
    if (f.x < -200 || f.x > innerWidth + 200)
        FISH.respawnFish(f);

    // flip svg
    const flip = f.direction === 1 ? -1 : 1;

    // bobbing
    /*
    const t = time * 0.0015;
    const curve = Math.sin(t + f.phase) * 60;
    const drift = Math.cos(t * 0.7 + f.phase) * 25;
    const swim = Math.sin(time * 0.004 + f.phase) * 6 * f.depth;
    const buoyancy = Math.sin(time * 0.0015 + f.phase * 2) * 1.5;
    f.fish.setAttribute(
        "transform",
        `
        translate(
            ${f.x + curve}
            ${f.y + drift + swim + buoyancy}
        )
        scale(${flip * scale} ${scale})
        `
    );*/

    const bob = Math.sin(time * 0.002 + f.phase) * 4;
    f.fish.setAttribute(
        "transform",
        `
        translate(${f.x} ${f.y + bob})
        scale(${flip * scale} ${scale})
        `
    );

    // move tail
    const wag = Math.sin(time * 0.01 + f.phase) * 6 * f.depth;
    f.tailAngle = (f.tailAngle || 0) + (wag - (f.tailAngle || 0)) * 0.2;
    const tailBaseX = f.width * 0.98;
    f.tail.setAttribute(
        "transform",
        `rotate(${f.tailAngle} ${tailBaseX} 0)`
    );
}