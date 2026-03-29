// 🎁 ELEMENTS
const giftBox = document.getElementById("giftBox");
const giftScreen = document.getElementById("giftScreen");
const main = document.getElementById("mainContent");
const music = document.getElementById("music");
const countdownScreen = document.getElementById("countdownScreen");
const countText = document.getElementById("countText");
const musicBtn = document.getElementById("musicBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const viralBtn = document.getElementById("viralModeBtn");
const cake = document.querySelector(".cake");
const balloonContainer = document.getElementById("balloonContainer");

// ===== CLICK GIFT → COUNTDOWN =====
giftBox.onclick = () => {
    giftBox.classList.add("openGift");
    setTimeout(() => {
        giftBox.style.display = "none";
        startCountdown();
    }, 800);
};

// ===== COUNTDOWN SYSTEM =====
function startCountdown() {
    countdownScreen.style.display = "flex";
    let count = 3;

    const timer = setInterval(() => {
        countText.innerText = count;
        countText.classList.add("ding");
        setTimeout(() => countText.classList.remove("ding"), 500);

        count--;
        if (count < 0) {
            clearInterval(timer);
            countText.innerText = "🎉";
            setTimeout(() => launchWebsite(), 800);
        }
    }, 1000);
}

// ===== SHOW MAIN WEBSITE =====
function launchWebsite() {
    countdownScreen.style.display = "none";
    giftScreen.style.display = "none";
    main.classList.add("show");
    document.body.classList.add("nightMode");
    music.play().catch(() => { });
    floatingHeartsAndStars();
    generateBalloons(15); // floating balloons
}

// ===== MUSIC BUTTON =====
musicBtn.onclick = () => {
    if (music.paused) { music.play(); musicBtn.innerText = "⏸ Pause Music"; }
    else { music.pause(); musicBtn.innerText = "🎵 Play Birthday Song"; }
};

// ===== MAGIC CONFETTI =====
surpriseBtn.onclick = () => { createMagic(80); };

// ===== ULTRA VIRAL MODE =====
viralBtn.onclick = () => { createMagic(200); alert("💥 Ultra Viral Mode Activated!"); };

// ===== CREATE MAGIC FUNCTION =====
function createMagic(count) {
    for (let i = 0; i < count; i++) {
        let star = document.createElement("div");
        star.innerText = ["✨", "💖", "🎉", "⭐"][Math.floor(Math.random() * 4)];
        star.style.position = "fixed";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = "-20px";
        star.style.fontSize = (20 + Math.random() * 20) + "px";
        star.style.animation = "fall 4s linear";
        document.body.appendChild(star);
        setTimeout(() => star.remove(), 4000);
    }
}

// ===== FLOATING HEARTS & STARS CONTINUOUSLY =====
function floatingHeartsAndStars() {
    setInterval(() => {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerText = ["💖", "✨", "🎉"][Math.floor(Math.random() * 3)];
        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (20 + Math.random() * 30) + "px";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }, 300);
}

// ===== CLICK CAKE → FIREWORKS =====
cake.onclick = () => {
    for (let i = 0; i < 50; i++) {
        let firework = document.createElement("div");
        firework.className = "firework";
        firework.style.left = cake.offsetLeft + 50 + "px";
        firework.style.top = cake.offsetTop + "px";
        document.body.appendChild(firework);
        setTimeout(() => firework.remove(), 1500);
    }
};

// ===== FLOATING SECRET MESSAGES =====
function floatingMessage(text) {
    let msg = document.createElement("div");
    msg.innerText = text;
    msg.style.position = "fixed";
    msg.style.top = Math.random() * 80 + "%";
    msg.style.left = Math.random() * 70 + "%";
    msg.style.fontSize = "28px";
    msg.style.color = "#ff69b4";
    msg.style.animation = "floatMsg 5s ease forwards";
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 5000);
}
setInterval(() => floatingMessage("Love you 💖"), 5000);

// ===== FLOATING BALLOONS & POP =====
function generateBalloons(count) {
    for (let i = 0; i < count; i++) {
        let balloon = document.createElement("span");
        balloon.innerText = "🎈";
        balloon.style.left = Math.random() * 90 + "%";
        balloon.style.top = (Math.random() * 60 + 20) + "%";
        balloon.style.fontSize = (30 + Math.random() * 30) + "px";
        balloon.style.position = "absolute";
        balloonContainer.appendChild(balloon);

        // float up
        let floatInterval = setInterval(() => {
            let top = parseFloat(balloon.style.top);
            if (top <= -10) { clearInterval(floatInterval); balloon.remove(); }
            else balloon.style.top = top - 0.5 + "%";
        }, 20);

        // pop on click
        balloon.onclick = () => {
            createMagic(5);
            balloon.remove();
            clearInterval(floatInterval);
        };
    }
}

// ===== FALL KEYFRAME IN JS =====
const style = document.createElement("style");
style.innerHTML = `@keyframes fall{to{transform:translateY(110vh) rotate(360deg);opacity:0;}} @keyframes floatMsg{to{transform:translateY(-150px);opacity:0;}}`;
document.head.appendChild(style);