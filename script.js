function getComputerChoice() {
  const computerOptions = ["rock", "paper", "scissors"];
  let computerOptionsrandom = Math.floor(
    Math.random() * computerOptions.length,
  );
  let computer = computerOptions[computerOptionsrandom];
  return computer;
}

function getHumanChoice() {
  let humaninput = prompt("rock,paper,scissors");
  if (humaninput == null || humaninput == "") {
    return "No value detected";
  }
  humaninput = humaninput.trim().toLowerCase();
  if (humaninput == "rock") {
    return "rock";
  } else if (humaninput == "paper") {
    return "paper";
  } else if (humaninput == "scissors") {
    return "scissors";
  } else {
    console.log("Fail");
    return;
  }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    // human wins below
    return "Tie";
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    humanScore += 1;
    return "Human wins";
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    humanScore += 1;

    return "Human wins";
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    humanScore += 1;

    return "Human wins";
  }
  // COMPUTER WINS Below
  else if (computerChoice == "rock" && humanChoice == "scissors") {
    computerScore += 1;

    return "Computer wins";
  } else if (computerChoice == "scissors" && humanChoice == "paper") {
    computerScore += 1;

    return "Computer wins";
  } else if (computerChoice == "paper" && humanChoice == "rock") {
    computerScore += 1;

    return "Computer wins";
  } else {
    return "Please enter a valid input";
  }
}
function playGame() {
  let humanSelection = getHumanChoice();

  for (let i = 0; i < 5; i++) {
    let computerSelection = getComputerChoice();
    let humanSelection = getHumanChoice();
    if (humanSelection === undefined) {
      continue;
    }
    let roundresult = playRound(humanSelection, computerSelection);
    console.log(roundresult);
  }

  if (humanScore > computerScore) {
    console.log("Human wins overall");
  } else if (humanScore == computerScore) {
    console.log("tie");
  } else if (computerScore > humanScore) {
    console.log("computer wins overall");
  }
}
playGame();
console.log(humanScore);
console.log(computerScore);
