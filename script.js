function getComputerChoice() {
    const options = ["rock", "paper", "scissors"];
    return options[Math.floor(Math.random() * options.length)];
}

function getHumanChoice() {
    const choice = prompt("Choose: rock, paper or scissors");
    return choice.toLowerCase();
}

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        return "draw";
    }
    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        return "human";
    }
    else {
        return "computer";
    }
}

function playGame() {

    let humanScore = 0;
    let computerScore = 0;

    for (let i = 0; i < 5; i++) {

        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();

        console.log("Round", i + 1);
        console.log("You chose:", humanChoice);
        console.log("Computer chose:", computerChoice);

        const result = playRound(humanChoice, computerChoice);

        if (result === "human") {
            humanScore++;
            console.log("You Win!");
        } 
        else if (result === "computer") {
            computerScore++;
            console.log("You Lose!");
        } 
        else {
            console.log("Draw!");
        }

        console.log("Score → You:", humanScore, "Computer:", computerScore);
    }

    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (computerScore > humanScore) {
        console.log("Computer won the game!");
    } else {
        console.log("It's a tie game!");
    }
}

playGame();
