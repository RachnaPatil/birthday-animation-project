const canvas = document.getElementById('holiCanvas');
const ctx = canvas.getContext('2d');

let W = window.innerWidth;
let H = window.innerHeight;
canvas.width = W;
canvas.height = H;

window.addEventListener('resize', () => {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
});

// Rainbow Holi colors
const colors = ['#FF007F', '#FFDD00', '#00FF88', '#0080FF', '#FF8000', '#FF33CC', '#FFEE00', '#33FFCC'];

// Particle class
class Particle {
    constructor(x, y, radius = 4, interactive = false) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.vx = (Math.random() - 0.5) * (interactive ? 4 : 2);
        this.vy = (Math.random() - 0.5) * (interactive ? 4 : 2);
        this.alpha = 1;
        this.fade = Math.random() * 0.008 + 0.003;
        this.angle = Math.random() * 360;
        this.angularSpeed = (Math.random() - 0.5) * 0.05;
        this.trail = [];
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Draw trail
        for (let i = 0; i < this.trail.length; i++) {
            const t = this.trail[i];
            ctx.beginPath();
            ctx.globalAlpha = t.alpha * 0.4;
            ctx.fillStyle = t.color;
            ctx.arc(t.x, t.y, this.radius * 0.7, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    update() {
        this.trail.push({ x: this.x, y: this.y, color: this.color, alpha: this.alpha });
        if (this.trail.length > 8) this.trail.shift();

        this.x += this.vx;
        this.y += this.vy;
        this.angle += this.angularSpeed;
        this.alpha -= this.fade;
        return this.alpha > 0;
    }
}

let particles = [];

// Falling Holi confetti from top
function spawnFallingConfetti() {
    const x = Math.random() * W;
    const y = -10;
    const p = new Particle(x, y, Math.random() * 5 + 3, false);
    p.vx = (Math.random() - 0.5) * 1;
    p.vy = Math.random() * 2 + 1;
    particles.push(p);
}
setInterval(spawnFallingConfetti, 300);

// Animation loop
function animate() {
    ctx.fillStyle = 'rgba(10,10,31,0.2)';
    ctx.fillRect(0, 0, W, H);

    particles = particles.filter(p => p.update());
    particles.forEach(p => p.draw());

    requestAnimationFrame(animate);
}
animate();

// Spawn interactive particles
function spawnParticles(x, y, count = 6) {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, Math.random() * 5 + 3, true));
    }
}

// Mouse interaction
canvas.addEventListener('mousemove', (e) => {
    spawnParticles(e.clientX, e.clientY, 6);
});
canvas.addEventListener('click', (e) => {
    spawnParticles(e.clientX, e.clientY, 30);
});

// Random bursts
setInterval(() => {
    const x = Math.random() * W;
    const y = Math.random() * H;
    spawnParticles(x, y, 15);
}, 1200);
// Mute/Unmute functionality
const music = document.getElementById('holiMusic');
const muteBtn = document.getElementById('muteBtn');
let isMuted = false;

muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    music.muted = isMuted;
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
});

// Ensure music starts on first interaction
function startMusic() {
    music.play().catch(() => { });
    window.removeEventListener('click', startMusic);
    window.removeEventListener('mousemove', startMusic);
}
window.addEventListener('click', startMusic);
window.addEventListener('mousemove', startMusic);