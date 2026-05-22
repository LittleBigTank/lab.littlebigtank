window.FISH.createRayBlur = () => {
    const rayBlur = document.createElementNS(svgNS, "filter");
    rayBlur.setAttribute("id", "rayBlur");
    const blur = document.createElementNS(svgNS, "feGaussianBlur");
    blur.setAttribute("stdDeviation", "10");
    rayBlur.appendChild(blur);

    return rayBlur;
}

window.FISH.createLightShard = (xPercentage, width, skew, opacity) => {
    const x = innerWidth * xPercentage;
    const shard = document.createElementNS(svgNS, "path");

    shard.setAttribute(
        "d",
        `
        M ${x} 0
        L ${x + width} 0
        L ${x + width + skew} ${innerHeight}
        L ${x + skew} ${innerHeight}
        Z
        `
    );

    // soft white light
    shard.setAttribute("fill", "white");

    // fade + depth variation
    shard.setAttribute("opacity", opacity);

    // slight blur via SVG filter (defined below)
    shard.setAttribute("filter", "url(#rayBlur)");

    return shard;
}