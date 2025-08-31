const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
const alphabetContainer = document.getElementById("alphabet");

let currentAnswer = "";
let displayWord = [];
let lives = 10;

alphabet.forEach(letter => {
    const button = document.createElement("button");
    button.textContent = letter;
    button.id = letter;
    button.onclick = () => handleGuess(letter);
    alphabetContainer.appendChild(button);
});

async function fetchQuestions() {
    const res = await fetch("http://codeapi.net.cws18.my-hosting-panel.com/hangman.php");
    const data = await res.json();
    return data;
}

async function startGame() {
    const questions = await fetchQuestions();
    const random = questions[Math.floor(Math.random() * questions.length)];

    document.getElementById("question").textContent = random.Question;
    currentAnswer = random.Answer.toLowerCase();
    displayWord = Array(currentAnswer.length).fill("_");

    document.getElementById("word").textContent = displayWord.join(" ");
    document.getElementById("lives").textContent = `You have ${lives} lives`;

}

function handleGuess(letter) {
    document.getElementById(letter).disabled = true;

    if (currentAnswer.includes(letter)) {
        for (let i = 0; i < currentAnswer.length; i++) {
            if (currentAnswer[i] === letter) {
                displayWord[i] = letter;
            }
        }
        document.getElementById("word").textContent = displayWord.join(" ");
        checkWin();
    } else {
        lives--;
        document.getElementById("lives").textContent = `You have ${lives} lives`;

        checkLose();
    }
}

function checkWin() {
    if (!displayWord.includes("_")) {
        setTimeout(() => alert("You have won!"), 100);
    }
}

function checkLose() {
    if (lives <= 0) {
        setTimeout(() => alert("Game Over! The answer was " + currentAnswer), 100);
    }
}

startGame();