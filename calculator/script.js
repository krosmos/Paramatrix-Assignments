// Basic calculator logic — keeps things simple and readable
const displayEl = document.getElementById("display");
const prevEl = document.getElementById("prev");
const keys = document.querySelector(".keys");

let current = "0"; // current input as string
let previous = null; // previous value as number
let op = null; // current operation: '+', '-', '*', '/'
let overwrite = true; // whether next number should overwrite current

function updateDisplay() {
  displayEl.textContent = formatNumber(current);
  prevEl.textContent =
    previous !== null && op ? `${formatNumber(previous)} ${op}` : "";
}

function formatNumber(str) {
  // keep it simple: avoid locales that might insert weird chars
  if (str === "") return "0";
  return String(str);
}

function inputNumber(num) {
  if (overwrite) {
    current = num === "." ? "0." : String(num);
    overwrite = false;
  } else {
    if (num === "." && current.includes(".")) return; // prevent multiple dots
    current =
      current === "0" && num !== "." ? String(num) : current + String(num);
  }
  updateDisplay();
}

function chooseOperation(selectedOp) {
  if (selectedOp === "=") {
    compute();
    op = null;
    overwrite = true;
    updateDisplay();
    return;
  }

  // if there's an existing operation and user changes op, compute first
  if (op && !overwrite) {
    compute();
  }

  previous = Number(current);
  op = selectedOp;
  overwrite = true;
  updateDisplay();
}

function compute() {
  if (op == null || previous === null) return;
  const prev = Number(previous);
  const curr = Number(current);
  let result = 0;
  switch (op) {
    case "+":
      result = prev + curr;
      break;
    case "-":
      result = prev - curr;
      break;
    case "*":
      result = prev * curr;
      break;
    case "/":
      if (curr === 0) {
        // handle division by zero
        current = "Error";
        previous = null;
        op = null;
        overwrite = true;
        return;
      }
      result = prev / curr;
      break;
  }
  // trim unnecessary decimals
  current = Number.isInteger(result)
    ? String(result)
    : String(parseFloat(result.toFixed(10)).toString());
  previous = null;
}

function clearAll() {
  current = "0";
  previous = null;
  op = null;
  overwrite = true;
  updateDisplay();
}
function toggleNeg() {
  if (current === "Error") return;
  current = String(Number(current) * -1);
  updateDisplay();
}
function percent() {
  if (current === "Error") return;
  current = String(Number(current) / 100);
  updateDisplay();
}

// Handle clicks
keys.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const number = btn.dataset.number;
  const action = btn.dataset.action;

  if (number !== undefined) {
    inputNumber(number);
    return;
  }

  switch (action) {
    case "clear":
      clearAll();
      break;
    case "neg":
      toggleNeg();
      break;
    case "percent":
      percent();
      break;
    case "+":
    case "-":
    case "*":
    case "/":
      chooseOperation(action);
      break;
    case "=":
      chooseOperation("=");
      break;
  }
});

// Keyboard support (basic)
window.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    inputNumber(e.key);
  } else if (e.key === ".") inputNumber(".");
  else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/")
    chooseOperation(e.key);
  else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    chooseOperation("=");
  } else if (e.key === "Backspace") {
    current = current.slice(0, -1) || "0";
    updateDisplay();
  } else if (e.key.toLowerCase() === "c") clearAll();
});

// Init
updateDisplay();
