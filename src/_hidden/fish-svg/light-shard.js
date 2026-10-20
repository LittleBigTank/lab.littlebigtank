window.FISH.createRayBlur = () => {
    const rayBlur = document.createElementNS(svgNS, "filter");
    rayBlur.setAttribute("id", "rayBlur");

    const blur = document.createElementNS(svgNS, "feGaussianBlur");
    blur.setAttribute("stdDeviation", "18"); // stronger, softer light

    rayBlur.appendChild(blur);
    return rayBlur;
};

window.FISH.createLightGradient = () => {
    const grad = document.createElementNS(svgNS, "linearGradient");
    grad.setAttribute("id", "lightBeamGrad");
    grad.setAttribute("x1", "0");
    grad.setAttribute("x2", "0");
    grad.setAttribute("y1", "0");
    grad.setAttribute("y2", "1");

    const top = document.createElementNS(svgNS, "stop");
    top.setAttribute("offset", "0%");
    top.setAttribute("stop-color", "white");
    top.setAttribute("stop-opacity", "0.22");

    const mid = document.createElementNS(svgNS, "stop");
    mid.setAttribute("offset", "50%");
    mid.setAttribute("stop-color", "white");
    mid.setAttribute("stop-opacity", "0.08");

    const bottom = document.createElementNS(svgNS, "stop");
    bottom.setAttribute("offset", "100%");
    bottom.setAttribute("stop-color", "white");
    bottom.setAttribute("stop-opacity", "0");

    grad.appendChild(top);
    grad.appendChild(mid);
    grad.appendChild(bottom);

    return grad;
};

window.FISH.createLightShard = (xPercentage, width, skew, opacity) => {
    const x = innerWidth * xPercentage;

    const shard = document.createElementNS(svgNS, "path");

    // add subtle randomness so beams are not “CG perfect”
    const wobble = () => (Math.random() - 0.5) * 40;

    const x1 = x + wobble();
    const x2 = x + width + wobble();
    const x3 = x + skew + wobble();
    const x4 = x + width + skew + wobble();

    shard.setAttribute(
        "d",
        `
        M ${x1} 0
        L ${x2} 0
        L ${x4} ${innerHeight}
        L ${x3} ${innerHeight}
        Z
        `
    );

    // IMPORTANT CHANGE: gradient instead of flat white
    shard.setAttribute("fill", "url(#lightBeamGrad)");

    // base opacity now acts as intensity multiplier
    shard.setAttribute("opacity", opacity);

    // blur makes it feel underwater instead of geometric
    shard.setAttribute("filter", "url(#rayBlur)");

    // store motion data for animation later (optional but useful)
    shard._phase = Math.random() * Math.PI * 2;
    shard._speed = 0.0005 + Math.random() * 0.001;

    return shard;
};



    /*const t = time * 0.001;
    for (const shard of lightShards) {
        const drift = Math.sin(t * shard._speed + shard._phase) * 20;

        shard.setAttribute(
            "transform",
            `translate(${drift} 0)`
        );
    }*/