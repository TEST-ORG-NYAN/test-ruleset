function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a + b; // bug cố ý để test fail
}

module.exports = { add, multiply };
