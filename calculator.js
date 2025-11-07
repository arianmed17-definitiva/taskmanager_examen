function add(a, b) {
  return a + b;
}

module.exports = { add };

function multiply(a, b) {
  return a * b;
}

module.exports = { add, subtract, multiply };

function divide(a, b) {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

module.exports = { add, subtract, multiply, divide };

