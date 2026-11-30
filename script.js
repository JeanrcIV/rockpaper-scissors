function getComputerChoice() {
  const myComputerMove = ["rock", "paper", "scissors"];
  const computerSelection =
    myComputerMove[Math.floor(Math.random() * myComputerMove.length)];
  return computerSelection;
}

const computerSelection = getComputerChoice();

function getHumanChoice(
  humanSelection = prompt("Select an option Rock,paper, or scissors"),
) {
  {
    const humanBattlemoves = ["rock", "paper", "scissors"];
    if (humanSelection === null) {
      return "cancel";
    } else if (humanSelection) {
      return humanSelection.toLocaleLowerCase();
    } else if (humanSelection !== "") {
      return "empty pleae  enter a value";
    } else if (humanSelection !== humanBattlemoves) {
      return "Wrong value try again";
    }
  }
}
const humanSelection = getHumanChoice();

let humanScore = 0;
let computerScore = 0;

function playROund(
  humanChoice = humanSelection,
  computerChoice = computerSelection,
) {
  if (humanChoice == computerChoice) {
    return "tie";
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    humanScore += 1;
    return "You Won!";
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    humanScore += 1;
    return "You Won!";
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    humanScore += 1;
    return "You Won!";
  } else {
    return "computer wins!";
  }
}

function gameplay() {
  for (let i = 0; i < 5; i++) {
    playROund();
  }

  if (humanScore > computerScore) {
    return "Human wins";
  } else if (computerScore > humanScore) {
    return "computer wins";
  } else {
    return "tie";
  }
}

console.log(gameplay());
