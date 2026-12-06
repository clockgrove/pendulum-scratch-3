import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount8 } from "../src/trailingZeroCount8.mjs";

test("trailingZeroCount8 counts trailing decimal zeros, with 0 having one", () => {
  assert.equal(trailingZeroCount8(0), 1);
  assert.equal(trailingZeroCount8(7), 0);
  assert.equal(trailingZeroCount8(1200), 2);
});

test("trailingZeroCount8 ignores the sign", () => {
  assert.equal(trailingZeroCount8(-5000), 3);
});

test("trailingZeroCount8 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount8(1.5), RangeError);
});
