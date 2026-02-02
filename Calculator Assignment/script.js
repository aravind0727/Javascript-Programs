let displayValue = "0";
let firstNumber = null;
let operator = null;
let waitingForSecond = false;

function updateDisplay() {
  document.getElementById("display").textContent = displayValue;
}

function appendNumber(num) {
  if (waitingForSecond) {
    displayValue = num;
    waitingForSecond = false;
  } else {
    displayValue = displayValue === "0" ? num : displayValue + num;
  }
  updateDisplay();
}

function setOperator(op) {
  if (operator !== null) return;

  firstNumber = Number(displayValue);
  operator = op;
  waitingForSecond = true;
}

function calculate() {
  if (operator === null || waitingForSecond) return;

  let secondNumber = Number(displayValue);
  let result;

  switch (operator) {
    case "+":
      result = firstNumber + secondNumber;
      break;
    case "-":
      result = firstNumber - secondNumber;
      break;
    case "*":
      result = firstNumber * secondNumber;
      break;
    case "/":
      result = secondNumber === 0 ? "Error" : firstNumber / secondNumber;
      break;
  }

  displayValue = result.toString();
  operator = null;
  firstNumber = null;
  updateDisplay();
}

function clearDisplay() {
  displayValue = "0";
  firstNumber = null;
  operator = null;
  waitingForSecond = false;
  updateDisplay();
}
