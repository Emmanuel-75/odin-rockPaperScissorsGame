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

// Function logic to get the human choice
let getHumanChoice = () => {
  let humanDecision = prompt("Enter a choice between rock, paper and scissors")
    .trim()
    .toLowerCase();
  return humanDecision;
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

// Logs result of a round
function playGame() {
  let humanChoice = getHumanChoice();
  let computerChoice = getComputerChoice();
  console.log(playRound(humanChoice, computerChoice));
  console.log(
    `Human Choice(${humanScore}) vs Computer Choice(${computerScore})`,
  );
}

// Logic for 5 rounds and logging of a final round
function gameLogic() {
  let NumberOfRoundsLeft = 5;
  while (NumberOfRoundsLeft > 0) {
    playGame();
    NumberOfRoundsLeft--;
  }
  console.log("FINAL RESULT:");
  humanScore == computerScore
    ? console.log("That was a tie")
    : humanScore > computerScore
      ? console.log("You win")
      : console.log("You lose");
}

gameLogic();
