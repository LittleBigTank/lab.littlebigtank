window.FISH.createParticles = (count = 250) => {
    const group = document.createElementNS(svgNS, "g");
    group.setAttribute("class", "particles");

    const particles = [];

    for (let i = 0; i < count; i++) {
        const p = document.createElementNS(svgNS, "circle");

        const depth = Math.random(); // 0 = near, 1 = far

        const x = Math.random() * innerWidth;
        const y = Math.random() * innerHeight;

        const size = 0.5 + (1 - depth) * 1.5;

        p.setAttribute("cx", x);
        p.setAttribute("cy", y);
        p.setAttribute("r", size);

        // subtle blue-white tint (important for underwater feel)
        p.setAttribute("fill", "rgba(200, 240, 255, 0.8)");

        p.setAttribute("opacity", 0.1 + (1 - depth) * 0.3);

        p._x = x;
        p._y = y;
        p._depth = depth;
        p._speed = 0.1 + Math.random() * 0.4;
        p._drift = (Math.random() - 0.5) * 0.3;
        p._phase = Math.random() * Math.PI * 2;

        group.appendChild(p);
        particles.push(p);
    }

    return { group, particles };
};