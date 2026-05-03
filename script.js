const typedNumber = document.querySelector(".typedNumber");
const xNumber = Math.floor(Math.random() * 5) + 1;
const check = document.querySelector(".check");
const box = document.querySelector(".box");
const tryAmount = document.querySelector(".tryAmount");
const highScore = document.querySelector(".highScore");
const againBtn = document.querySelector(".againBtn");
const guessing = document.querySelector(".guessing");

let x = 20;

function Check() {
  if (typedNumber.value == xNumber) {
    box.style.backgroundColor = "green";
    number.style.color = "white";
    number.textContent = xNumber;
    highScore.textContent = 21 - x;
  } else {
    x = x - 1;
    tryAmount.textContent = x;
  }

  if (typedNumber.value > xNumber) {
    guessing.textContent = "Too High !!!";
  } else if (typedNumber.value < xNumber) {
    guessing.textContent = "Too Low !!!";
  } else {
    guessing.textContent = "Correct !!!";
  }
}

check.addEventListener("click", Check);
againBtn.addEventListener("click", Reset);

typedNumber.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    Check();
  }
});

function Reset() {
  number.textContent = "?";
  typedNumber.value = "";
  x = 20;
  tryAmount.textContent = x;
  box.style.backgroundColor = "white";
  number.style.color = "black";
}
