let coverNumber = 1;
let btn = document.querySelector(".btn");

const removeCovers = () => {
    let div = document.querySelector(".covers");
    if (div.classList.contains(`${coverNumber}`)) {
        div.remove();
        coverNumber += 1;
    }

    if (coverNumber === 6) {
        btn.style.display = "none";
        launchConfetti();
    }
};

btn.addEventListener("click", () => {
    removeCovers();
});

/* 🎉 Confetti Effect 🎉 */
function launchConfetti() {
    const duration = 2 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(
            Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 }
            })
        );
    }, 250);
}
