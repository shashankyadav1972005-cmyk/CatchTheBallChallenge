let score = 0;
let timeLeft = 30;
let lives = 3;
let gameRunning = false;
let timer;

const ball = document.getElementById("ball");
const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const livesDisplay = document.getElementById("lives");
const startBtn = document.getElementById("startBtn");

function moveBall() {
    const maxX = gameArea.clientWidth - ball.offsetWidth;
    const maxY = gameArea.clientHeight - ball.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    ball.style.left = x + "px";
    ball.style.top = y + "px";
}

function startGame() {
    score = 0;
    timeLeft = 30;
    lives = 3;
    gameRunning = true;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    livesDisplay.textContent = lives;

    ball.style.display = "block";
    startBtn.textContent = "GAME RUNNING";

    moveBall();

    clearInterval(timer);

    timer = setInterval(function () {
        timeLeft--;

        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

ball.addEventListener("click", function () {

    if (!gameRunning) {
        return;
    }

    score++;
    scoreDisplay.textContent = score;

    moveBall();
});

function endGame() {
    gameRunning = false;

    clearInterval(timer);

    ball.style.display = "none";
    startBtn.textContent = "PLAY AGAIN";

    alert("Time's Up! Your Score: " + score);
}

startBtn.addEventListener("click", startGame);