import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount9 } from "../src/trailingZeroCount9.mjs";

test("trailingZeroCount9 counts trailing decimal zeros, with 0 having one", () => {
  assert.equal(trailingZeroCount9(0), 1);
  assert.equal(trailingZeroCount9(7), 0);
  assert.equal(trailingZeroCount9(1200), 2);
});

test("trailingZeroCount9 ignores the sign", () => {
  assert.equal(trailingZeroCount9(-5000), 3);
});

test("trailingZeroCount9 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount9(1.5), RangeError);
});
