function getComputerChoice() {
    const computerChoices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return computerChoices[randomIndex];
}

function getHumanChoice() {
    const answer = prompt("Pick one of rock, paper or scissors");
    return answer.toLowerCase();
}

function playRound(humanChoice, computerChoice) {
    console.log("Player:", humanChoice);
    console.log("Computer:", computerChoice);

    if (humanChoice === computerChoice) {
        console.log("Tie!");
        return "tie";
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("You lose!");
        return "computer";
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You win!");
        return "human";
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You lose!");
        return "computer";
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You win!");
        return "human";
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You win!");
        return "human";
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lose!");
        return "computer";
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    // Round 1
    let result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "human") humanScore++;
    else if (result === "computer") computerScore++;

    // Round 2
    result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "human") humanScore++;
    else if (result === "computer") computerScore++;

    // Round 3
    result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "human") humanScore++;
    else if (result === "computer") computerScore++;

    // Round 4
    result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "human") humanScore++;
    else if (result === "computer") computerScore++;

    // Round 5
    result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "human") humanScore++;
    else if (result === "computer") computerScore++;

    console.log("Human Score:", humanScore);
    console.log("Computer Score:", computerScore);

    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (humanScore < computerScore) {
        console.log("You lost the game!");
    } else {
        console.log("The game is a tie!");
    }
}

playGame();