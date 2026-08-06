const startBtn = document.getElementById("startBtn");
const mainContent = document.getElementById("mainContent");
const hero = document.querySelector(".hero");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

// Open Surprise
startBtn.addEventListener("click", () => {

    hero.style.display = "none";

    mainContent.classList.remove("hidden");

    music.play().catch(() => { });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Music Button
musicBtn.addEventListener("click", () => {

    if (music.paused) {

        music.play();
        musicBtn.innerHTML = "⏸ Pause Music";

    } else {

        music.pause();
        musicBtn.innerHTML = "🎵 Play Music";

    }

});

// Floating Hearts
const hearts = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (20 + Math.random() * 30) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 400);