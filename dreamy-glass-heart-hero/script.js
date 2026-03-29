const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let W, H;
function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

/* -------- CONFIG -------- */
const COUNT = 1800;
const LAYERS = 24;
const FOCAL = 700;

let angle = 0;
let formed = false;
const startTime = Date.now();

/* Heart pulse */
let pulse = 1;
let pulseDir = 1;

const particles = [];

/* Heart formula */
function heart(t) {
    return {
        x: 16 * Math.pow(Math.sin(t), 3),
        y:
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
    };
}

/* Create particles */
for (let i = 0; i < COUNT; i++) {
    const t = Math.random() * Math.PI * 2;
    const layer = Math.floor(Math.random() * LAYERS);
    const z = (layer - LAYERS / 2) * 6;
    const h = heart(t);

    particles.push({
        x: Math.random() * W - W / 2,
        y: Math.random() * H - H / 2,
        z,
        tx: h.x * 18,
        ty: -h.y * 18,
        size: 1.4,
        speed: 0.06,
        twinkle: Math.random() * Math.PI * 2
    });
}

/* Perspective projection */
function project(p) {
    const scale = (FOCAL / (FOCAL + p.z)) * pulse;
    return {
        x: p.x * scale + W / 2,
        y: p.y * scale + H / 2,
        r: p.size * scale
    };
}

/* Animation loop */
function animate() {
    ctx.clearRect(0, 0, W, H);

    if ((Date.now() - startTime) / 1000 > 3) formed = true;

    /* True infinite 360° rotation */
    angle += 0.015;

    /* Soft heartbeat */
    pulse += pulseDir * 0.003;
    if (pulse > 1.06) pulseDir = -1;
    if (pulse < 0.97) pulseDir = 1;

    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    particles.forEach(p => {
        p.twinkle += 0.03;
        const glow = (Math.sin(p.twinkle) + 1) * 0.2;

        ctx.fillStyle = `rgba(255,170,210,${0.7 + glow})`;
        ctx.shadowColor = "rgba(255,180,230,0.9)";
        ctx.shadowBlur = 25 + glow * 30;

        if (formed) {
            const rx = p.tx * cos - p.z * sin;
            const rz = p.tx * sin + p.z * cos;

            p.x += (rx - p.x) * p.speed;
            p.y += (p.ty - p.y) * p.speed;
            p.z += (rz - p.z) * p.speed;
        } else {
            p.x += Math.sin(Date.now() * 0.001 + p.y) * 0.3;
            p.y += Math.cos(Date.now() * 0.001 + p.x) * 0.3;
        }

        const pr = project(p);
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, pr.r, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(animate);
}

animate();