import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121019091.mjs";

// No database: each case throws before any query, so the client is null.
for (const limit of ["0", "1e1", "+5", "5.0", " 5", "", "2147483648"]) {
  test(`notes m121019091: BAD_ARGS for --limit ${JSON.stringify(limit)}`, async () => {
    await assert.rejects(run(null, ["--limit", limit]), { code: "BAD_ARGS" });
  });
}

test("notes m121019091: BAD_ARGS for --limit with no value", async () => {
  await assert.rejects(run(null, ["--limit"]), { code: "BAD_ARGS" });
});

test("notes m121019091: BAD_ARGS for an unknown option", async () => {
  await assert.rejects(run(null, ["--near"]), { code: "BAD_ARGS" });
});

test("notes m121019091: BAD_ARGS for a positional argument", async () => {
  await assert.rejects(run(null, ["5"]), { code: "BAD_ARGS" });
});
