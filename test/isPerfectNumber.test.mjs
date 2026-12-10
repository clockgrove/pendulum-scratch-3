import { test } from "node:test";
import assert from "node:assert/strict";
import { isPerfectNumber } from "../src/isPerfectNumber.mjs";

test("isPerfectNumber is true for 6 and 28", () => {
  assert.equal(isPerfectNumber(6), true);
  assert.equal(isPerfectNumber(28), true);
});

test("isPerfectNumber is false for 12 and 1", () => {
  assert.equal(isPerfectNumber(12), false);
  assert.equal(isPerfectNumber(1), false);
});

test("isPerfectNumber throws RangeError for 0, -6 and 1.5", () => {
  assert.throws(() => isPerfectNumber(0), RangeError);
  assert.throws(() => isPerfectNumber(-6), RangeError);
  assert.throws(() => isPerfectNumber(1.5), RangeError);
});
