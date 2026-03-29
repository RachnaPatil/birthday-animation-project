/* ===== MUSIC ===== */
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let isPlaying = false;

// Unlock music on first click
document.body.addEventListener("click", () => {
    if (music && !isPlaying) {
        music.play().catch(() => { });
        isPlaying = true;
        if (musicBtn) musicBtn.textContent = "🔊";
    }
}, { once: true });

// Toggle button
if (musicBtn) {
    musicBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!music) return;

        if (music.paused) {
            music.play();
            musicBtn.textContent = "🔊";
        } else {
            music.pause();
            musicBtn.textContent = "🔇";
        }
    });
}

/* ===== TYPING ===== */
const typing = document.getElementById("typing");
if (typing) {
    const text = "May your life be filled with happiness, love, and endless smiles 💖";
    let i = 0;
    typing.textContent = "";

    function type() {
        if (i < text.length) {
            typing.textContent += text.charAt(i);
            i++;
            setTimeout(type, 55);
        }
    }
    type();
}

/* ===== CONFETTI ===== */
const canvas = document.getElementById("confetti");
if (canvas) {
    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const dots = Array.from({ length: 120 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 4 + 2,
        c: `hsl(${Math.random() * 360},100%,60%)`
    }));

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        dots.forEach(d => {
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fillStyle = d.c;
            ctx.fill();
            d.y += 2;
            if (d.y > canvas.height) d.y = -10;
        });
        requestAnimationFrame(draw);
    }
    draw();
}