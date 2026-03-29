const giftBox = document.getElementById("giftBox");
const giftScreen = document.getElementById("giftScreen");
const countdownScreen = document.getElementById("countdownScreen");
const countText = document.getElementById("countText");
const main = document.querySelector(".main");
const music = document.getElementById("music");

// 🎁 OPEN GIFT
giftBox.onclick = () => {

    giftBox.classList.add("openGift");

    setTimeout(() => {
        giftScreen.style.display = "none";
        startCountdown();
    }, 800);
};

// 🎬 COUNTDOWN
function startCountdown() {
    let count = 3;
    countdownScreen.style.display = "flex";

    const timer = setInterval(() => {
        countText.innerText = count;
        count--;

        if (count < 0) {
            clearInterval(timer);
            countdownScreen.style.display = "none";
            showMain();
        }
    }, 1000);
}

// 🌟 SHOW MAIN SITE
function showMain() {
    main.classList.add("show");
    music.play().catch(() => { });
}

// 🎵 MUSIC BUTTON
const musicBtn = document.getElementById("musicBtn");

musicBtn.onclick = () => {
    if (music.paused) {
        music.play();
        musicBtn.innerText = "⏸ Pause Music";
    } else {
        music.pause();
        musicBtn.innerText = "🎵 Play Birthday Song";
    }
};

// ✨ MAGIC SPARKS
document.getElementById("surpriseBtn").onclick = () => {
    for (let i = 0; i < 70; i++) {
        let spark = document.createElement("div");
        spark.className = "spark";
        spark.innerText = "✨";
        spark.style.left = Math.random() * 100 + "vw";
        document.body.appendChild(spark);

        setTimeout(() => spark.remove(), 4000);
    }
};

// 🎆 FIREWORKS ON CAKE
document.querySelector(".cake").onclick = () => {
    for (let i = 0; i < 80; i++) {
        let fire = document.createElement("div");
        fire.className = "firework";
        fire.style.left = Math.random() * 100 + "vw";
        fire.style.top = Math.random() * 80 + "vh";
        document.body.appendChild(fire);

        setTimeout(() => fire.remove(), 1500);
    }
};

// 💖 FLOATING HEARTS
setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}, 900);

// 🎬 CINEMATIC ZOOM
window.addEventListener("load", () => {
    document.body.classList.add("cinematicStart");
});