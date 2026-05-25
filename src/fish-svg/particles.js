window.FISH.createParticle = () => {
    const depth = Math.random(); // 0 = near, 1 = far
    const x = Math.random() * innerWidth;
    const y = Math.random() * innerHeight;
    const size = 0.5 + (1 - depth) * 1.5;

    const p = document.createElementNS(svgNS, "circle");
    p.setAttribute("cx", x);
    p.setAttribute("cy", y);
    p.setAttribute("r", size);
    p.setAttribute("fill", "rgba(200, 240, 255, 0.8)");
    p.setAttribute("opacity", 0.1 + (1 - depth) * 0.3);

    p._x = x;
    p._y = y;
    p._depth = depth;
    p._speed = 0.1 + Math.random() * 0.4;
    p._drift = (Math.random() - 0.5) * 0.3;
    p._phase = Math.random() * Math.PI * 2;

    return p;
}

window.FISH.animateParticle = (p, t) => {
    const maxHeight = 10;
    p._y -= p._speed;
    p._x += Math.sin(t + p._phase) * p._drift;

    if (p._y < -maxHeight) {
        p._y = innerHeight + maxHeight;
        p._x = 500;
    }

    p.setAttribute("cx", p._x);
    p.setAttribute("cy", p._y);
}