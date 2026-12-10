import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount10 } from "../src/trailingZeroCount10.mjs";

test("trailingZeroCount10 counts trailing decimal zeros, with 0 having one", () => {
  assert.equal(trailingZeroCount10(0), 1);
  assert.equal(trailingZeroCount10(7), 0);
  assert.equal(trailingZeroCount10(1200), 2);
});

test("trailingZeroCount10 ignores the sign", () => {
  assert.equal(trailingZeroCount10(-5000), 3);
});

test("trailingZeroCount10 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount10(1.5), RangeError);
});
