const heartColors = ['#ff1493', '#ff69b4', '#ffb6c1', '#ff6eb4'];
const numHearts = 250;
const heartSizes = [15, 20, 25, 30, 35];

const hearts = [];

for (let i = 0; i < numHearts; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    document.body.appendChild(heart);

    const size = heartSizes[Math.floor(Math.random() * heartSizes.length)];
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;

    heart.style.backgroundColor = heartColors[Math.floor(Math.random() * heartColors.length)];
    if (Math.random() > 0.7) heart.classList.add('glow');

    const obj = {
        el: heart,
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + Math.random() * 200,
        swayAmplitude: Math.random() * 50 + 20,
        swaySpeed: Math.random() * 0.02 + 0.01,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 1 + 0.5,
        rotationSpeed: Math.random() * 0.5 - 0.25
    };
    hearts.push(obj);
}

// Animate all hearts continuously
function animateHearts() {
    hearts.forEach(h => {
        h.y -= h.speed;
        const sway = Math.sin(h.y * h.swaySpeed + h.phase) * h.swayAmplitude;
        h.el.style.transform = `translate(${sway}px, ${-h.y}px) rotate(${h.rotationSpeed * h.y}deg) rotate(-45deg)`;

        // Respawn at bottom
        if (h.y < -50) {
            h.y = window.innerHeight + Math.random() * 100;
            h.x = Math.random() * window.innerWidth;
        }
    });
    requestAnimationFrame(animateHearts);
}

animateHearts();