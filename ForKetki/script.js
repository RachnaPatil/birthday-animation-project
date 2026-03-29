// Randomize initial sparkles positions
const sparkles = document.querySelectorAll('.sparkle');
sparkles.forEach(sparkle => {
    sparkle.style.left = Math.random() * window.innerWidth + 'px';
    sparkle.style.top = Math.random() * window.innerHeight + 'px';
});

// Randomize hearts horizontal positions
const hearts = document.querySelectorAll('.heart');
hearts.forEach(heart => {
    heart.style.left = Math.random() * window.innerWidth + 'px';
});