const svgNS = "http://www.w3.org/2000/svg";

const container = document.getElementById("canvas-container");

// --------------------------------------------------
// SVG SETUP
// --------------------------------------------------

const svg = document.createElementNS(svgNS, "svg");
svg.setAttribute("width", "100%");
svg.setAttribute("height", "100%");
svg.style.background = "#111";

container.appendChild(svg);

const group = document.createElementNS(svgNS, "g");
svg.appendChild(group);

// --------------------------------------------------
// SKELETON
// --------------------------------------------------
/*
const skeleton = [
    { h: 4,  x: 0,  y: -2 },
    //{ h: 16, x: 5,  y: -8 },
    { h: 24, x: 10, y: -12 },
    //{ h: 28, x: 15, y: -15 },
    { h: 34, x: 20, y: -19 },

    //{ h: 37, x: 25, y: -22 },
    { h: 41, x: 30, y: -25 },
    //{ h: 45, x: 35, y: -28 },
    { h: 47, x: 40, y: -30 },
    //{ h: 47, x: 45, y: -30 },

    { h: 47, x: 50, y: -31 },
    //{ h: 49, x: 55, y: -33 },
    { h: 47, x: 60, y: -32 },
    //{ h: 45, x: 65, y: -31 },
    { h: 43, x: 70, y: -30 },

    //{ h: 41, x: 75, y: -29 },
    { h: 39, x: 80, y: -28 },
    //{ h: 37, x: 85, y: -27 },
    { h: 35, x: 90, y: -26 },
    //{ h: 32, x: 95, y: -24 },
];*/
const skeleton = [
    { h: 4,  x: 0,  y: -2 },
    //{ h: 16, x: 5,  y: -8 },
    { h: 24, x: 4, y: -12 },
    //{ h: 28, x: 15, y: -15 },
    { h: 34, x: 8, y: -19 },

    //{ h: 37, x: 25, y: -22 },
    { h: 41, x: 12, y: -25 },
    //{ h: 45, x: 35, y: -28 },
    { h: 47, x: 16, y: -30 },
    //{ h: 47, x: 45, y: -30 },

    { h: 47, x: 20, y: -31 },
    //{ h: 49, x: 55, y: -33 },
    { h: 47, x: 24, y: -32 },
    //{ h: 45, x: 65, y: -31 },
    { h: 43, x: 28, y: -30 },

    //{ h: 41, x: 75, y: -29 },
    { h: 39, x: 32, y: -28 },
    //{ h: 37, x: 85, y: -27 },
    { h: 35, x: 36, y: -26 },
    //{ h: 32, x: 95, y: -24 },
];

// --------------------------------------------------
// MOUSE
// --------------------------------------------------

const mouse = { x: innerWidth / 2, y: innerHeight / 2 };

window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// --------------------------------------------------
// SPINE (CHAIN STATE)
// --------------------------------------------------

const spine = skeleton.map(() => ({
    cx: mouse.x,
    cy: mouse.y
}));

// --------------------------------------------------
// RENDER SHAPES
// --------------------------------------------------

const slices = spine.map(() => {
    const ellipse = document.createElementNS(svgNS, "ellipse");

    ellipse.setAttribute("fill", "none");
    ellipse.setAttribute("stroke", "#E3DAC9");
    ellipse.setAttribute("stroke-width", "2");

    group.appendChild(ellipse);

    return ellipse;
});

// --------------------------------------------------
// UTILS
// --------------------------------------------------

const lerp = (a, b, t) => a + (b - a) * t;

// --------------------------------------------------
// ANIMATION
// --------------------------------------------------

function animate() {

    // --------------------------------------------------
    // HEAD
    // --------------------------------------------------

    const head = spine[0];

    head.cx = lerp(head.cx, mouse.x, 0.12);
    head.cy = lerp(head.cy, mouse.y, 0.12);

    // --------------------------------------------------
    // DIRECTION
    // --------------------------------------------------

    let dx = mouse.x - head.cx;
    let dy = mouse.y - head.cy;

    let len = Math.hypot(dx, dy) || 1;

    dx /= len;
    dy /= len;

    const px = -dy;
    const py = dx;

    // --------------------------------------------------
    // PASS 1: CHAIN FOLLOW (organic motion)
    // --------------------------------------------------

    for (let i = 1; i < spine.length; i++) {

        const prev = spine[i - 1];
        const node = spine[i];

        const spacing = skeleton[i].x;

        const tx = prev.cx - dx * spacing;
        const ty = prev.cy - dy * spacing;

        node.cx = lerp(node.cx, tx, 0.18);
        node.cy = lerp(node.cy, ty, 0.18);
    }

    // --------------------------------------------------
    // PASS 2: CONSTRAINT CORRECTION (IMPORTANT)
    // --------------------------------------------------
    //
    // prevents stretching by re-anchoring to head
    //

    for (let i = 1; i < spine.length; i++) {

        const node = spine[i];
        const s = skeleton[i];

        const tx = head.cx - dx * s.x;
        const ty = head.cy - dy * s.x;

        node.cx = lerp(node.cx, tx, 0.06);
        node.cy = lerp(node.cy, ty, 0.06);
    }

    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    for (let i = 0; i < spine.length; i++) {

        const p = spine[i];
        const s = skeleton[i];

        const prev = spine[i - 1] || p;
        const next = spine[i + 1] || p;

        let sx = next.cx - prev.cx;
        let sy = next.cy - prev.cy;

        let slen = Math.hypot(sx, sy) || 1;

        sx /= slen;
        sy /= slen;

        const angle = Math.atan2(sy, sx) * 180 / Math.PI;

        const rx = s.h * 0.18;
        const ry = s.h;

        const offset = s.y;

        const wave =
            Math.sin(Date.now() * 0.003 + i * 0.6) * 1.5;

        const x = p.cx + px * offset;
        const y = p.cy + py * offset + wave;

        const ellipse = slices[i];

        ellipse.setAttribute("cx", x);
        ellipse.setAttribute("cy", y);

        ellipse.setAttribute("rx", rx);
        ellipse.setAttribute("ry", ry);

        ellipse.setAttribute(
            "transform",
            `rotate(${angle} ${x} ${y})`
        );
    }

    requestAnimationFrame(animate);
}

animate();