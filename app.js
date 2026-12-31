let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScoreID = document.querySelector("#user-score");
const compScoreID = document.querySelector("#comp-score");

let clickSound = new Audio("sfx/click.mp3");
let winnerSound = new Audio("sfx/winner.mp3");
let loserSound = new Audio("sfx/loser.mp3");
let drawSound = new Audio("sfx/draw.mp3");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const gameDraw = () => {
  console.log("game draw");
  msg.innerText = "Game Draw";
  msg.style.backgroundColor = "#081b31";
  drawSound.currentTime = 0;
  drawSound.play().catch(() => {});
};

const winnerCheck = (userWin, userChoice, compChoice) => {
  if (userWin) {
    console.log("you win!");
    msg.innerText = `You win! ${userChoice} beats ${compChoice}`;
    userScore = userScore + 1;
    console.log("you win", userScore);
    userScoreID.innerText = userScore;
    msg.style.backgroundColor = "#4f8049";
    winnerSound.currentTime = 0;
    winnerSound.play().catch(() => {});
  } else {
    console.log("comp win");
    msg.innerText = `AI win! ${compChoice} beats ${userChoice}`;
    compScore = compScore + 1;
    console.log("comp win", compScore);
    compScoreID.innerText = compScore;
    msg.style.backgroundColor = "#862a32";
    loserSound.currentTime = 0;
    loserSound.play().catch(() => {});
  }
};

const playGame = (userChoiceID) => {
  console.log("you chose", userChoiceID);
  //genCompChoice
  const compChoice = genCompChoice();
  console.log("computar choice", compChoice);
  if (userChoiceID === compChoice) {
    gameDraw();
  } else {
    let userWin = true;
    if (userChoiceID === "rock") {
      //paper, scissors
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoiceID === "paper") {
      //scissors,rock
      userWin = compChoice === "scissors" ? false : true;
    } else {
      //rock,paper
      userWin = compChoice === "rock" ? false : true;
    }
    winnerCheck(userWin, userChoiceID, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
    const userChoiceID = choice.getAttribute("ID");
    playGame(userChoiceID);
  });
});
