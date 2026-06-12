const startScreen =
document.getElementById("startScreen");

const gameContainer =
document.getElementById("gameContainer");

const game =
document.getElementById("game");

const scoreText =
document.getElementById("score");

const timerText =
document.getElementById("timer");

const reward =
document.getElementById("reward");

const message =
document.getElementById("message");

const winScreen =
document.getElementById("winScreen");

const finalScore =
document.getElementById("finalScore");

let score = 0;
let timeLeft = 60;

let gameLoop;
let timerLoop;

const animals = [
    "🐶",
    "🐱",
    "🐰",
    "🐵",
    "🐸",
    "🐼",
    "🦊",
    "🐨"
];

const audioContext =
new (
    window.AudioContext ||
    window.webkitAudioContext
)();

function playPopSound() {

    const oscillator =
    audioContext.createOscillator();

    const gainNode =
    audioContext.createGain();

    oscillator.connect(gainNode);

    gainNode.connect(
        audioContext.destination
    );

    oscillator.type =
    "triangle";

    oscillator.frequency.value =
    700;

    gainNode.gain.value =
    0.08;

    oscillator.start();

    oscillator.stop(
        audioContext.currentTime +
        0.08
    );
}

function startGame() {

    if (
        audioContext.state ===
        "suspended"
    ) {
        audioContext.resume();
    }

    startScreen.classList.add(
        "hidden"
    );

    gameContainer.classList.remove(
        "hidden"
    );

    gameLoop =
    setInterval(
        createAnimal,
        700
    );

    timerLoop =
    setInterval(
        updateTimer,
        1000
    );
}

function createAnimal() {

    const animal =
    document.createElement(
        "div"
    );

    animal.className =
    "animal";

    animal.innerHTML =
    animals[
        Math.floor(
            Math.random() *
            animals.length
        )
    ];

    animal.style.left =
    Math.random() * 85 + "%";

    animal.style.top =
    Math.random() * 75 + "%";

    animal.onclick = () => {

        playPopSound();

        score++;

        scoreText.innerHTML =
        "⭐ Score: " + score;

        const rewards = [
            "⭐",
            "🎉",
            "🌈",
            "✨",
            "🥳",
            "💖"
        ];

        reward.innerHTML =
        rewards[
            Math.floor(
                Math.random() *
                rewards.length
            )
        ];

        reward.style.transform =
        "translate(-50%, -50%) scale(1.5)";

        setTimeout(() => {

            reward.style.transform =
            "translate(-50%, -50%) scale(1)";

        }, 150);

        animal.classList.add(
            "pop"
        );

        if(score === 10){
            message.innerHTML =
            "🎉 Great Job!";
        }

        if(score === 20){
            message.innerHTML =
            "🌈 Super Star!";
        }

        if(score === 30){
            message.innerHTML =
            "🏆 Amazing!";
        }

        if(score === 40){
            message.innerHTML =
            "🚀 Fantastic!";
        }

        setTimeout(() => {
            reward.innerHTML = "";
        }, 300);

        setTimeout(() => {
            animal.remove();
        }, 200);
    };

    game.appendChild(
        animal
    );

    setTimeout(() => {
        animal.remove();
    }, 2500);
}

function updateTimer() {

    timeLeft--;

    timerText.innerHTML =
    "⏰ Time: " + timeLeft;

    if(timeLeft <= 0){

        clearInterval(
            gameLoop
        );

        clearInterval(
            timerLoop
        );

        confetti({
            particleCount: 250,
            spread: 120,
            origin: {
                y: 0.6
            }
        });

        finalScore.innerHTML =
        "🏆 Your Score: " +
        score;

        winScreen.classList.remove(
            "hidden"
        );
    }
}