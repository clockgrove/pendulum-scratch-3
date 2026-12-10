import { test } from "node:test";
import assert from "node:assert/strict";
import { code, check } from "../src/rules/m121018373.mjs";

test("m121018373 rule exports its code", () => {
  assert.equal(code, "M121018373");
});

test("m121018373 rule refuses the word, in any case", () => {
  assert.equal(check({ title: "about m121018373 today" }), "title contains m121018373");
  assert.equal(check({ title: "M121018373" }), "title contains m121018373");
});

test("m121018373 rule passes a longer word or punctuation attached to it", () => {
  assert.equal(check({ title: "xm121018373y" }), null);
  assert.equal(check({ title: "see m121018373." }), null);
  assert.equal(check({ title: "plain title" }), null);
});

test("m121018373 rule leaves a missing title to title-required", () => {
  assert.equal(check({}), null);
  assert.equal(check({ title: 42 }), null);
});
