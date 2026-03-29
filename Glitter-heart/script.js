const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

/* ================== SETUP ================== */
function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

let rotation = 0;
let pulse = 1;
let pulseDir = 1;

/* ================== BACKGROUND STARS ================== */
const stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    speed: Math.random() * 0.15 + 0.05,
    size: Math.random() * 1.2 + 0.3,
    alpha: Math.random() * 0.4 + 0.2
}));

/* ================== AMBIENT DUST ================== */
const dust = Array.from({ length: 80 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    phase: Math.random() * Math.PI * 2,
    radius: Math.random() * 0.8 + 0.3
}));

/* ================== HEART CURVE ================== */
function heart(t, depth) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);

    return {
        x: x * 11.5,
        y: -y * 11.5,
        d: depth
    };
}

/* ================== BACKGROUND ================== */
function drawBackground() {
    ctx.fillStyle = "rgba(5,5,10,0.35)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // stars
    stars.forEach(s => {
        ctx.fillStyle = `rgba(190,200,255,${s.alpha})`;
        ctx.fillRect(s.x, s.y, s.size, s.size);
        s.y += s.speed;
        if (s.y > canvas.height) s.y = 0;
    });

    // ambient dust
    dust.forEach(d => {
        d.phase += 0.01;
        const a = (Math.sin(d.phase) + 1) * 0.03;
        ctx.fillStyle = `rgba(255,210,235,${a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fill();
    });
}

/* ================== ANIMATION ================== */
function animate() {
    drawBackground();

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    // breathing pulse
    pulse += pulseDir * 0.0018;
    if (pulse > 1.025) pulseDir = -1;
    if (pulse < 0.975) pulseDir = 1;

    // controlled cinematic rotation (2.5-D)
    rotation += 0.009;

    for (let d = -40; d <= 40; d += 3) {
        for (let t = 0; t < Math.PI * 2; t += 0.065) {
            const p = heart(t, d);

            const rx = p.x * Math.cos(rotation) - p.d * Math.sin(rotation);
            const depth = 1 - Math.abs(p.d) / 130;

            const x = rx * pulse + cx;
            const y = p.y * pulse + cy;

            const alpha = 0.10 + depth * 0.25;
            const size = 2 + depth * 1.8;

            ctx.fillStyle = `rgba(255,165,215,${alpha})`;
            ctx.shadowColor = "rgba(255,200,240,0.55)";
            ctx.shadowBlur = 26;

            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    requestAnimationFrame(animate);
}

animate();