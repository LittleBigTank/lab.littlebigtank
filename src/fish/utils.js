window.FISH.rand = (min, max) => {
    return Math.random() * (max - min) + min;
};

window.FISH.mixColor = (c1, c2, amount) => {
    const a = parseInt(c1.slice(1), 16);
    const b = parseInt(c2.slice(1), 16);

    const r1 = (a >> 16) & 255;
    const g1 = (a >> 8) & 255;
    const b1 = a & 255;

    const r2 = (b >> 16) & 255;
    const g2 = (b >> 8) & 255;
    const b2 = b & 255;

    const r = Math.round(r1 + (r2 - r1) * amount);
    const g = Math.round(g1 + (g2 - g1) * amount);
    const b3 = Math.round(b1 + (b2 - b1) * amount);
    const darken = 1 - (amount * 0.25);

    return `rgb(${r * darken}, ${g * darken}, ${b3 * darken})`;
};