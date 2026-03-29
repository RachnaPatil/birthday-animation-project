const heartColors = ['#ff1493', '#ff69b4', '#ffb6c1', '#ff6eb4'];
const sparkleColors = ['#fff', '#ffb6c1', '#ff69b4', '#ffe4e1'];

const numHearts = 180;
const numSparkles = 120;
const heartSizes = [15, 20, 25]; // depth effect

// Create hearts
for (let i = 0; i < numHearts; i++) createHeart();

// Create sparkles
for (let i = 0; i < numSparkles; i++) createSparkle();

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    document.body.appendChild(heart);

    // Size
    const size = heartSizes[Math.floor(Math.random() * heartSizes.length)];
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;

    // Color
    heart.style.backgroundColor = heartColors[Math.floor(Math.random() * heartColors.length)];

    // Position
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    // Sway
    heart.style.setProperty('--sway', (Math.random() * 80 - 40) + 'px');

    // Glow
    if (Math.random() > 0.7) heart.classList.add('glow');

    // Speed
    heart.style.animationDuration = `${Math.random() * 5 + 5}s`;

    // Re-create on end
    heart.addEventListener('animationend', () => {
        heart.remove();
        createHeart();
    });
}

function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    document.body.appendChild(sparkle);

    const size = Math.random() * 3 + 2; // 2-5px
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.backgroundColor = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];

    sparkle.style.left = `${Math.random() * 100}vw`;
    sparkle.style.top = `${Math.random() * 100}vh`;
    sparkle.style.animationDuration = `${Math.random() * 2 + 1}s`;
    sparkle.style.animationDelay = `${Math.random() * 2}s`;

    sparkle.addEventListener('animationiteration', () => {
        sparkle.style.left = `${Math.random() * 100}vw`;
        sparkle.style.top = `${Math.random() * 100}vh`;
    });
}