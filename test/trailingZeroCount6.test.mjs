import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount6 } from "../src/trailingZeroCount6.mjs";

test("trailingZeroCount6 counts trailing decimal zeros, with 0 having one", () => {
  assert.equal(trailingZeroCount6(0), 1);
  assert.equal(trailingZeroCount6(7), 0);
  assert.equal(trailingZeroCount6(1200), 2);
});

test("trailingZeroCount6 ignores the sign", () => {
  assert.equal(trailingZeroCount6(-5000), 3);
});

test("trailingZeroCount6 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount6(1.5), RangeError);
});
