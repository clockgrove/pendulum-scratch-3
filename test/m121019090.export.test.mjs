import assert from "node:assert/strict";
import { test } from "node:test";
import { format } from "../src/export/m121019090.mjs";

test("m121019090: one tab-separated line per row, tags joined by ;, no trailing newline", () => {
  const rows = [
    { id: 2, title: "second", tags: [] },
    { id: 1, title: "first", tags: ["x", "y"] },
  ];
  assert.equal(format(rows), "2\tsecond\t\n1\tfirst\tx;y");
});

test("m121019090: an empty list gives an empty string", () => {
  assert.equal(format([]), "");
});
