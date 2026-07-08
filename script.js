const buttons = document.querySelectorAll("button");
const resultDisplay = document.querySelector("#resultDisplay");
const hScore = document.querySelector("#hScore");
const cScore = document.querySelector("#cScore");

buttons.forEach((button) =>
  button.addEventListener("click", () => {
    const roundResult = playRound(button.textContent, getComputerChoice());
    const score = document.createElement("p");
    score.textContent = roundResult;
    resultDisplay.appendChild(score);
    hScore.textContent = humanScore;
    cScore.textContent = computerScore;
    if (humanScore == 5 || computerScore == 5) endGame();
  }),
);

// Function logic to get the computer choice
let getComputerChoice = function () {
  let optionPicker = Math.floor(Math.random() * 3);
  let computerDecision;
  if (optionPicker == 0) {
    computerDecision = "rock";
  } else if (optionPicker == 1) {
    computerDecision = "paper";
  } else if (optionPicker == 2) {
    computerDecision = "scissors";
  }
  return computerDecision;
};

// Declare player score variables
let humanScore = 0;
let computerScore = 0;

// Logic for a each round
function playRound(humanChoice, computerChoice) {
  if (
    (humanChoice == "rock" && computerChoice == "rock") ||
    (humanChoice == "paper" && computerChoice == "paper") ||
    (humanChoice == "scissors" && computerChoice == "scissors")
  ) {
    return `${humanChoice} vs ${computerChoice} results in a tie`;
  } else if (humanChoice == "rock" && computerChoice == "paper") {
    computerScore++;
    return "You lost! Paper beats Rock";
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    humanScore++;
    return "You won! Rock beats Scissors";
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    humanScore++;
    return "You won! Paper beats Rock";
  } else if (humanChoice == "paper" && computerChoice == "scissors") {
    computerScore++;
    return "You lost! Scissors beats Paper";
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    humanScore++;
    return "You  won! Scissors beats paper";
  } else if (humanChoice == "scissors" && computerChoice == "rock") {
    computerScore++;
    return "You lost! Rock beats Scissors";
  }
}

function endGame() {
  const lastRoundMessage = document.createElement("p");
  if (humanScore == 5) {
    lastRoundMessage.textContent = "🥳 You won!!";
  } else if (computerScore == 5) {
    lastRoundMessage.textContent = "🥲 You lost!!";
  }
  resultDisplay.appendChild(lastRoundMessage);
  buttons.forEach((button) => (button.disabled = "true"));
}
