/*
  Calculator (Vanilla JS)

  Bonus Features:
  - Full keyboard input support
  - Backspace functionality
  - Percentage and exponent calculations
*/

/* =========================
   State (calculator memory)
   ========================= */

// Stores the value currently shown on the calculator screen
let display = "";

// Stores the previous number before an operator is applied
let previousValue = null;

// Stores the selected operator (+, -, ×, ÷, %, ^)
let operator = null;

// Tracks whether the calculator is waiting for the next number input
let waitingForOperand = false;

/* =========================
   DOM elements
   ========================= */

const displayEl = document.getElementById("display");
const equalsBtn = document.getElementById("equalsBtn");
const clearBtn = document.getElementById("clearBtn");
const backspaceBtn = document.getElementById("backspaceBtn");

/* =========================
   Helper: update UI display
   ========================= */

function render() {
  displayEl.textContent = display;
}

/* =========================
   Input handlers
   ========================= */

// Handles number button clicks
function handleNumber(num) {
  if (waitingForOperand) {
    display = num;
    waitingForOperand = false;
  } else {
    display = display === "" ? num : display + num;
  }
  render();
}

// Handles decimal input (prevents multiple decimals)
function handleDecimal() {
  if (waitingForOperand) {
    display = "0.";
    waitingForOperand = false;
  } else if (!display.includes(".")) {
    display = display === "" ? "0." : display + ".";
  }
  render();
}

// Performs the calculation based on the operator
function performCalculation(firstValue, secondValue, op) {
  switch (op) {
    case "+":
      return firstValue + secondValue;
    case "-":
      return firstValue - secondValue;
    case "×":
      return firstValue * secondValue;
    case "÷":
      return firstValue / secondValue;
    case "%":
      return firstValue % secondValue;
    case "^":
      return Math.pow(firstValue, secondValue);
    default:
      return secondValue;
  }
}

// Handles operator button clicks (+, -, ×, ÷, %, ^)
function handleOperator(nextOperator) {
  const inputValue = parseFloat(display);

  // If display is empty and user presses an operator, do nothing
  if (Number.isNaN(inputValue)) return;

  if (previousValue === null) {
    previousValue = inputValue;
  } else if (operator) {
    const currentValue = previousValue || 0;
    const newValue = performCalculation(currentValue, inputValue, operator);

    display = String(newValue);
    previousValue = newValue;
  }

  // Next number should replace display instead of appending
  waitingForOperand = true;
  operator = nextOperator;

  render();
}

// Computes the final result when "=" is pressed
function handleEquals() {
  const inputValue = parseFloat(display);

  if (previousValue !== null && operator && !Number.isNaN(inputValue)) {
    const newValue = performCalculation(previousValue, inputValue, operator);

    display = String(newValue);
    previousValue = null;
    operator = null;

    // After equals, next number input should start fresh
    waitingForOperand = true;
    render();
  }
}

// Clears all state and resets calculator
function handleClear() {
  display = "";
  previousValue = null;
  operator = null;
  waitingForOperand = false;
  render();
}

// Removes the last character from display (like phone calculators)
function handleBackspace() {
  if (!waitingForOperand) {
    display = display.slice(0, -1);
    render();
  }
}

/* =========================
   Button wiring
   ========================= */

document.querySelectorAll("[data-number]").forEach((btn) => {
  btn.addEventListener("click", () => handleNumber(btn.dataset.number));
});

document.querySelectorAll("[data-decimal]").forEach((btn) => {
  btn.addEventListener("click", handleDecimal);
});

document.querySelectorAll("[data-operator]").forEach((btn) => {
  btn.addEventListener("click", () => handleOperator(btn.dataset.operator));
});

equalsBtn.addEventListener("click", handleEquals);
clearBtn.addEventListener("click", handleClear);
backspaceBtn.addEventListener("click", handleBackspace);

/* =========================
   Keyboard support
   ========================= */

window.addEventListener("keydown", (e) => {
  // Prevent page scrolling when pressing keys like space / arrows (safe for this app)
  e.preventDefault();

  if (e.key >= "0" && e.key <= "9") {
    handleNumber(e.key);
  } else if (e.key === ".") {
    handleDecimal();
  } else if (e.key === "+") {
    handleOperator("+");
  } else if (e.key === "-") {
    handleOperator("-");
  } else if (e.key === "*") {
    handleOperator("×");
  } else if (e.key === "/") {
    handleOperator("÷");
  } else if (e.key === "%") {
    handleOperator("%");
  } else if (e.key === "^") {
    handleOperator("^");
  } else if (e.key === "Enter" || e.key === "=") {
    handleEquals();
  } else if (e.key === "Escape" || e.key.toLowerCase() === "c") {
    handleClear();
  } else if (e.key === "Backspace") {
    handleBackspace();
  }
});

/* =========================
   Initial render
   ========================= */

render();
