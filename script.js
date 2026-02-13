const buttons = document.querySelectorAll("button");
const roundResult = document.getElementById("roundResult");
const scoreDisplay = document.getElementById("score");
const finalWinner = document.getElementById("winner");

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const options = ["rock", "paper", "scissors"];
    return options[Math.floor(Math.random() * options.length)];
}

function playRound(humanChoice) {

    const computerChoice = getComputerChoice();

    if (humanChoice === computerChoice) {
        roundResult.textContent = `Draw! Both chose ${humanChoice}`;
    }
    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        roundResult.textContent = `You Win! ${humanChoice} beats ${computerChoice}`;
    }
    else {
        computerScore++;
        roundResult.textContent = `You Lose! ${computerChoice} beats ${humanChoice}`;
    }

    scoreDisplay.textContent = `Score → You: ${humanScore} | Computer: ${computerScore}`;

    checkWinner();
}

function checkWinner() {
    if (humanScore === 5) {
        finalWinner.textContent = "🎉 You won the game!";
        disableButtons();
    } 
    else if (computerScore === 5) {
        finalWinner.textContent = "💻 Computer won the game!";
        disableButtons();
    }
}

function disableButtons() {
    buttons.forEach(button => button.disabled = true);
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        playRound(button.id);
    });
});

