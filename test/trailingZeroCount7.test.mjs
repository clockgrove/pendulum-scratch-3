import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount7 } from "../src/trailingZeroCount7.mjs";

test("trailingZeroCount7 counts trailing decimal zeros, with 0 having one", () => {
  assert.equal(trailingZeroCount7(0), 1);
  assert.equal(trailingZeroCount7(7), 0);
  assert.equal(trailingZeroCount7(1200), 2);
});

test("trailingZeroCount7 ignores the sign", () => {
  assert.equal(trailingZeroCount7(-5000), 3);
});

test("trailingZeroCount7 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount7(1.5), RangeError);
});
