// script.js
class NeonClock {
    constructor() {
        this.hourEl = document.getElementById('hour');
        this.minuteEl = document.getElementById('minute');
        this.secondEl = document.getElementById('second');
        this.ampmEl = document.getElementById('ampm');
        this.dateEl = document.getElementById('date');
        this.canvas = document.getElementById('particles-canvas');
        this.ctx = this.canvas.getContext('2d');

        this.initCanvas();
        this.initParticles();
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);
    }

    initCanvas() {
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    initParticles() {
        this.particles = [];
        this.lastParticles = []; // For trails
        for (let i = 0; i < 80; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                radius: Math.random() * 1.5 + 0.3,
                alpha: Math.random() * 0.4 + 0.1,
                hue: Math.random() * 60 + 180
            });
        }
        this.animateParticles();
    }

    animateParticles() {
        // Fade trail effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

            this.ctx.save();
            this.ctx.globalAlpha = p.alpha;
            this.ctx.translate(p.x, p.y);

            const gradient = this.ctx.createRadialGradient(0, 0, 0, 0, 0, p.radius * 4);
            gradient.addColorStop(0, `hsla(${p.hue}, 100%, 50%, ${p.alpha * 0.8})`);
            gradient.addColorStop(0.6, `hsla(${p.hue}, 100%, 50%, ${p.alpha * 0.3})`);
            gradient.addColorStop(1, 'transparent');

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(0, 0, p.radius * 4, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });

        requestAnimationFrame(() => this.animateParticles());
    }

    updateClock() {
        const now = new Date();

        let hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        const ampm = hours >= 12 ? 'PM' : 'AM';

        hours = hours % 12;
        hours = hours ? hours : 12;

        this.hourEl.textContent = hours.toString().padStart(2, '0');
        this.minuteEl.textContent = minutes.toString().padStart(2, '0');
        this.secondEl.textContent = seconds.toString().padStart(2, '0');
        this.ampmEl.textContent = ampm;

        const dateOptions = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        this.dateEl.textContent = now.toLocaleDateString('en-US', dateOptions);
    }
}

document.addEventListener('DOMContentLoaded', () => new NeonClock());
