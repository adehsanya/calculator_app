// script.js — calculator logic (vanilla JavaScript)
// Manages calculator state, updates the UI, and handles input
// from both on-screen buttons and the keyboard.
// State variables:
// - display: the string currently shown on the calculator screen
// - previousValue: stored numeric value used for pending binary operations
// - operator: pending operator (e.g. "+", "-", "×", "÷")
// - waitingForOperand: when true the next number input replaces the display
let display = "";
let previousValue = null;
let operator = null;
let waitingForOperand = false;

const displayEl = document.getElementById("display");
const equalsBtn = document.getElementById("equalsBtn");
const clearBtn = document.getElementById("clearBtn");
const backspaceBtn = document.getElementById("backspaceBtn");

// Sync the internal `display` string to the visible DOM element.
function render() {
  displayEl.textContent = display;
}

// Handle numeric input (0-9).
// `num` is a single-character string representing the digit pressed.
// If `waitingForOperand` is true, this digit replaces the display;
// otherwise the digit is appended to the current display value.
function handleNumber(num) {
  if (waitingForOperand) {
    display = num;
    waitingForOperand = false;
  } else {
    display = display === "" ? num : display + num;
  }
  render();
}

// Insert a decimal point into the display.
// Ensures only one decimal point exists and handles empty-display cases.
function handleDecimal() {
  if (waitingForOperand) {
    display = "0.";
    waitingForOperand = false;
  } else if (!display.includes(".")) {
    display = display === "" ? "0." : display + ".";
  }
  render();
}

// Execute a binary operation between `firstValue` and `secondValue`.
// Supports addition, subtraction, multiplication, division, modulus and power.
function performCalculation(firstValue, secondValue, op) {
  switch (op) {
    case "+": return firstValue + secondValue;
    case "-": return firstValue - secondValue;
    case "×": return firstValue * secondValue;
    case "÷": return firstValue / secondValue;
    case "%": return firstValue % secondValue;
    case "^": return Math.pow(firstValue, secondValue);
    default:  return secondValue;
  }
}

// Handle operator input (+, -, ×, ÷, etc.).
// If there is a pending operator, compute the intermediate result first,
// otherwise store the current display value as `previousValue`.
// After handling, set `waitingForOperand` so the next numeric input
// will replace the display instead of appending.
function handleOperator(nextOperator) {
  const inputValue = parseFloat(display);

  // If the current display doesn't parse to a number, ignore operator input.
  if (Number.isNaN(inputValue)) return;

  if (previousValue === null) {
    previousValue = inputValue;
  } else if (operator) {
    const currentValue = previousValue || 0;
    const newValue = performCalculation(currentValue, inputValue, operator);
    display = String(newValue);
    previousValue = newValue;
  }

  waitingForOperand = true;
  operator = nextOperator;
  render();
}

// Evaluate the pending operation (if any) and show the result.
// Clears the stored `previousValue` and `operator` after computing.
function handleEquals() {
  const inputValue = parseFloat(display);

  if (previousValue !== null && operator && !Number.isNaN(inputValue)) {
    const newValue = performCalculation(previousValue, inputValue, operator);
    display = String(newValue);
    previousValue = null;
    operator = null;
    waitingForOperand = true;
    render();
  }
}

// Reset the calculator to its initial empty state and update the display.
function handleClear() {
  display = "";
  previousValue = null;
  operator = null;
  waitingForOperand = false;
  render();
}

// Remove the last character from the display (backspace).
// No-op if we're waiting for the next operand (prevents editing result)
function handleBackspace() {
  if (!waitingForOperand) {
    display = display.slice(0, -1);
    render();
  }
}

// Wire calculator buttons to their handlers using data attributes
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

// Keyboard support: map key presses to calculator actions.
// Note: this listener prevents the default browser behavior for handled keys
// so keypresses don't trigger scrolling or form submission while using the
// calculator via keyboard.
window.addEventListener("keydown", (e) => {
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

// Render initial display when the script loads.
render();
