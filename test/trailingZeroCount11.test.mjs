import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount11 } from "../src/trailingZeroCount11.mjs";

test("trailingZeroCount11 counts trailing decimal zeros, with 0 having one", () => {
  assert.equal(trailingZeroCount11(0), 1);
  assert.equal(trailingZeroCount11(7), 0);
  assert.equal(trailingZeroCount11(1200), 2);
});

test("trailingZeroCount11 ignores the sign", () => {
  assert.equal(trailingZeroCount11(-5000), 3);
});

test("trailingZeroCount11 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount11(1.5), RangeError);
});
