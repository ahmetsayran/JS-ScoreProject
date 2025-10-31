function increaseScore(team) {
  const scoreId = `score${team}`;
  const scoreElement = document.getElementById(scoreId);
  let score = parseInt(scoreElement.textContent);
  scoreElement.textContent = ++score;
}

function decreaseScore(team) {
  const scoreId = `score${team}`;
  const scoreElement = document.getElementById(scoreId);
  let score = parseInt(scoreElement.textContent);
  if (score > 0) {
    scoreElement.textContent = --score;
  } else {
    alert("The score cannot be less than zero");
  }
}

document.getElementById("resetButtonA").addEventListener("click", function () {
  document.getElementById("scoreA").innerText = "0";
});

document.getElementById("resetButtonB").addEventListener("click", function () {
  document.getElementById("scoreB").innerText = "0";
});

function scorePrompt(team) {
  const score = prompt("Enter the score:");
  if (score !== null && !isNaN(score)) {
    const scoreNumber = parseInt(score);
    if (Number.isInteger(scoreNumber)) {
      document.getElementById(`score${team}`).textContent = scoreNumber;
  } else {
    alert("Please enter a valid number");
    }
  }else {
    alert("An invalid number was entered.")
  }
}

function namePrompt(team) {
  const name = prompt("Enter the team name:");
  if (name !== null) {
    document.getElementById(`teamName${team}`).textContent = name;
  } else {
    alert("An invalid name was entered.");
  }
}