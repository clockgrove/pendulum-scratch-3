import { test } from "node:test";
import assert from "node:assert/strict";
import { format } from "../src/export/m121018370.mjs";

test("m121018370 format prints one tab-separated line per row, in order, with no trailing newline", () => {
  const rows = [
    { id: 2, title: "Second", tags: ["b", "a"] },
    { id: 1, title: "First", tags: [] },
  ];
  assert.equal(format(rows), "2\tSecond\tb;a\n1\tFirst\t");
});

test("m121018370 format gives an empty string for the empty list", () => {
  assert.equal(format([]), "");
});
