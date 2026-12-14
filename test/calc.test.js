const test = require("node:test");
const assert = require("node:assert");
const { add, multiply } = require("../src/calc");

test("add", () => {
  assert.strictEqual(add(2, 3), 5);
});

test("multiply", () => {
  assert.strictEqual(multiply(2, 3), 6);
});

test("subtract", () => {
  const { subtract } = require("../src/calc");
  assert.strictEqual(subtract(5, 3), 2);
});
