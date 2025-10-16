// --- Arithmetic Functions ---

function addNumbers(a, b) {
  return a + b;
}

function subtractNumbers(a, b) {
  return a - b;
}

function multiplyNumbers(a, b) {
  return a * b;
}

function divideNumbers(a, b) {
  // Handle division by zero
  if (b === 0) {
    return "Error: Cannot divide by zero!";
  }
  return a / b;
}

// --- Helper: Get input values safely ---
function getInputValues() {
  const num1 = parseFloat(document.getElementById("num1").value) || 0;
  const num2 = parseFloat(document.getElementById("num2").value) || 0;
  return { num1, num2 };
}

// --- Display result ---
function displayResult(result) {
  const output = document.getElementById("calculation-result");
  output.textContent = "Result: " + result;
}

// --- Event Listeners ---
document.getElementById("add-btn").addEventListener("click", function() {
  const { num1, num2 } = getInputValues();
  displayResult(addNumbers(num1, num2));
});

document.getElementById("subtract-btn").addEventListener("click", function() {
  const { num1, num2 } = getInputValues();
  displayResult(subtractNumbers(num1, num2));
});

document.getElementById("multiply-btn").addEventListener("click", function() {
  const { num1, num2 } = getInputValues();
  displayResult(multiplyNumbers(num1, num2));
});

document.getElementById("divide-btn").addEventListener("click", function() {
  const { num1, num2 } = getInputValues();
  displayResult(divideNumbers(num1, num2));
});
