const colors = ['#ff1493', '#ff69b4', '#ffb6c1', '#ff6eb4'];
const numHearts = 150; // more hearts for fuller effect

for (let i = 0; i < numHearts; i++) {
    createHeart();
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    document.body.appendChild(heart);

    // Fixed size, classic heart
    heart.style.width = `20px`;
    heart.style.height = `20px`;

    // Random color
    heart.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    // Random horizontal position
    heart.style.left = `${Math.random() * 100}vw`;

    // Random opacity
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    // Random sway for left-right motion
    const sway = (Math.random() * 80 - 40) + 'px'; // -40px to +40px
    heart.style.setProperty('--sway', sway);

    // Random glow
    if (Math.random() > 0.7) {
        heart.classList.add('glow');
    }

    // Random animation duration
    heart.style.animationDuration = `${Math.random() * 5 + 5}s`;

    // Remove after animation ends and recreate
    heart.addEventListener('animationend', () => {
        heart.remove();
        createHeart();
    });
}