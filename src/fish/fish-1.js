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
// SKELETON (absolute rig offsets)
// --------------------------------------------------

const skeleton = [
    { h: 4,  x: 0,   y: -2 },
    //{ h: 16, x: 5,   y: -8 },
    { h: 24, x: 10,  y: -12 },
    //{ h: 28, x: 15,  y: -15 },
    { h: 34, x: 20,  y: -19 },

    //{ h: 37, x: 25,  y: -22 },
    { h: 41, x: 30,  y: -25 },
    //{ h: 45, x: 35,  y: -28 },
    { h: 47, x: 40,  y: -30 },
    //{ h: 47, x: 45,  y: -30 },

    { h: 47, x: 50,  y: -31 },
    //{ h: 49, x: 55,  y: -33 },
    { h: 47, x: 60,  y: -32 },
    //{ h: 45, x: 65,  y: -31 },
    { h: 43, x: 70,  y: -30 },

    //{ h: 41, x: 75,  y: -29 },
    { h: 39, x: 80,  y: -28 },
    //{ h: 37, x: 85,  y: -27 },
    { h: 35, x: 90,  y: -26 },
    //{ h: 32, x: 95,  y: -24 },

    { h: 23, x: 100, y: -26 },
    //{ h: 22, x: 105, y: -23 },
    { h: 21, x: 110, y: -23 },
    //{ h: 22, x: 115, y: -25 },
    { h: 26, x: 120, y: -28 },
];

// --------------------------------------------------
// MOUSE
// --------------------------------------------------

const mouse = {
    x: innerWidth / 2,
    y: innerHeight / 2
};

window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// --------------------------------------------------
// SPINE (still used only for smoothing, not chaining)
// --------------------------------------------------

const spine = skeleton.map(() => ({
    cx: mouse.x,
    cy: mouse.y
}));

// --------------------------------------------------
// SVG ELEMENTS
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
    // HEAD FOLLOWS MOUSE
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

    // perpendicular axis
    const px = -dy;
    const py = dx;

    // --------------------------------------------------
    // RIGID SPINE (IMPORTANT CHANGE)
    // --------------------------------------------------
    //
    // each segment is computed directly from HEAD
    // NOT from previous node
    //

    for (let i = 1; i < spine.length; i++) {

        const s = skeleton[i];

        const targetX =
            head.cx -
            dx * s.x;

        const targetY =
            head.cy -
            dy * s.x;

        // smooth follow (optional damping)
        spine[i].cx = lerp(spine[i].cx, targetX, 0.25);
        spine[i].cy = lerp(spine[i].cy, targetY, 0.25);
    }

    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    for (let i = 0; i < spine.length; i++) {

        const p = spine[i];
        const s = skeleton[i];

        const prev = spine[i - 1] || p;
        const next = spine[i + 1] || p;

        // segment direction
        let sx = next.cx - prev.cx;
        let sy = next.cy - prev.cy;

        let slen = Math.hypot(sx, sy) || 1;

        sx /= slen;
        sy /= slen;

        const angle = Math.atan2(sy, sx) * 180 / Math.PI;

        // --------------------------------------------------
        // BODY SHAPE
        // --------------------------------------------------

        const rx = s.h * 0.18;
        const ry = s.h;

        // belly offset (stable, no flip issues in this model)
        const offset = s.y;

        const wave =
            Math.sin(Date.now() * 0.003 + i * 0.6) * 1.5;

        const x =
            p.cx +
            px * offset;

        const y =
            p.cy +
            py * offset +
            wave;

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