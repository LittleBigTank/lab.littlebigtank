const svgNS = "http://www.w3.org/2000/svg";

const container =
    document.getElementById("canvas-container");

if (!container) {
    throw new Error(
        "#canvas-container not found"
    );
}

const svg =
    document.createElementNS(svgNS, "svg");

svg.classList.add("canvas");
svg.setAttribute("width", "100%");
svg.setAttribute("height", "100%");

const defs = document.createElementNS(svgNS, "defs");
const filter = document.createElementNS(svgNS, "filter");
filter.setAttribute("id", "lava");

const blur =
    document.createElementNS(
        svgNS,
        "feGaussianBlur"
    );
blur.setAttribute("stdDeviation", "20");
blur.setAttribute("result", "blur");

const matrix =
    document.createElementNS(
        svgNS,
        "feColorMatrix"
    );
matrix.setAttribute("in", "blur");
matrix.setAttribute("mode", "matrix");
matrix.setAttribute("result", "goo");
matrix.setAttribute(
    "values",
    `
    1 0 0 0 0
    0 1 0 0 0
    0 0 1 0 0
    0 0 0 18 -8
`
);

filter.appendChild(blur);
filter.appendChild(matrix);
defs.appendChild(filter);
svg.appendChild(defs);

const group = document.createElementNS(svgNS, "g");
group.setAttribute(
    "filter",
    "url(#lava)"
);

svg.appendChild(group);
container.appendChild(svg);

// create blobs
const blobs = [];
for (let i = 0; i < 8; i++) {
    const circle =
        document.createElementNS(
            svgNS,
            "circle"
        );

    circle.setAttribute(
        "fill",
        "#0E8C95"
    );

    group.appendChild(circle);

    blobs.push({
        x: Math.random(),
        y: Math.random(),
        vx:
            (Math.random() - 0.5) *
            0.002,
        vy:
            (Math.random() - 0.5) *
            0.002,
        r:
            40 +
            Math.random() * 80,
        el: circle,
    });
}

// animate blobs
function animate() {
    const width =
        window.innerWidth;

    const height =
        window.innerHeight;

    blobs.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;

        if (b.x < 0 || b.x > 1) {
            b.vx *= -1;
        }

        if (b.y < 0 || b.y > 1) {
            b.vy *= -1;
        }

        b.el.setAttribute(
            "cx",
            b.x * width
        );

        b.el.setAttribute(
            "cy",
            b.y * height
        );

        b.el.setAttribute(
            "r",
            b.r
        );
    });

    requestAnimationFrame(
        animate
    );
}

animate();