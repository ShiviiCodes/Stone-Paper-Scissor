const choices = document.querySelectorAll('.choice');
const playerImg = document.getElementById('player-img');
const computerImg = document.getElementById('computer-img');
const resultText = document.getElementById('result-text');
const countdownText = document.getElementById('countdown');
const playerScoreSpan = document.getElementById('player-score');
const computerScoreSpan = document.getElementById('computer-score');
const resetBtn = document.getElementById('reset-btn');
const themeToggle = document.getElementById('theme-toggle');

let playerScore = 0;
let computerScore = 0;
let isAnimating = false;

const images = {
    rock: 'images/rock.png',
    paper: 'images/paper.png',
    scissors: 'images/scissors.png',
    question: 'images/question.png'
};

// Sounds
const clickSound = document.getElementById('click-sound');
const winSound = document.getElementById('win-sound');
const loseSound = document.getElementById('lose-sound');
const drawSound = document.getElementById('draw-sound');

choices.forEach(choice => {
    choice.addEventListener('click', async () => {
        if (isAnimating) return;
        clickSound.play();
        const playerChoice = choice.dataset.choice;
        const computerChoice = getComputerChoice();
        await playCountdown(playerChoice, computerChoice);
    });
});

function getComputerChoice() {
    const options = ['rock', 'paper', 'scissors'];
    return options[Math.floor(Math.random() * options.length)];
}

async function playCountdown(playerChoice, computerChoice) {
    isAnimating = true;
    countdownText.textContent = '3...';
    await delay(500);
    countdownText.textContent = '2...';
    await delay(500);
    countdownText.textContent = '1...';
    await delay(500);
    countdownText.textContent = 'Shoot!';
    await delay(400);
    countdownText.textContent = '';

    playRound(playerChoice, computerChoice);
    isAnimating = false;
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function playRound(playerChoice, computerChoice) {
    playerImg.src = images[playerChoice];
    computerImg.src = images[computerChoice];

    playerImg.style.animation = 'bounce 0.6s ease';
    computerImg.style.animation = 'bounce 0.6s ease';
    setTimeout(() => {
        playerImg.style.animation = '';
        computerImg.style.animation = '';
    }, 600);

    const result = getWinner(playerChoice, computerChoice);

    if (result === 'player') {
        playerScore++;
        resultText.textContent = getRandomWinMessage();
        resultText.style.color = '#00ff99';
        winSound.play();
    } else if (result === 'computer') {
        computerScore++;
        resultText.textContent = getRandomLoseMessage();
        resultText.style.color = '#ff4d4d';
        loseSound.play();
    } else {
        resultText.textContent = getRandomDrawMessage();
        resultText.style.color = '#fff';
        drawSound.play();
    }

    updateScore();
}

function getWinner(player, computer) {
    if (player === computer) return 'draw';
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'player';
    } else {
        return 'computer';
    }
}

function updateScore() {
    playerScoreSpan.textContent = playerScore;
    computerScoreSpan.textContent = computerScore;
}

resetBtn.addEventListener('click', () => {
    playerScore = 0;
    computerScore = 0;
    updateScore();
    playerImg.src = images.question;
    computerImg.src = images.question;
    resultText.textContent = 'Make your move!';
    resultText.style.color = '#fff';
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    themeToggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
});

function getRandomWinMessage() {
    const messages = ['🔥 You crushed it!', '💪 Great move!', '🎉 Victory is yours!', '👏 You win this round!'];
    return messages[Math.floor(Math.random() * messages.length)];
}

function getRandomLoseMessage() {
    const messages = ['😢 You lost this round!', '💻 Computer outsmarted you!', '😈 Try again!', '🙈 Better luck next time!'];
    return messages[Math.floor(Math.random() * messages.length)];
}

function getRandomDrawMessage() {
    const messages = ['😐 It’s a draw!', '🤝 Stalemate!', '⚖️ Even match!', '😅 Same move!'];
    return messages[Math.floor(Math.random() * messages.length)];
}
