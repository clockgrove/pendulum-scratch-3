import assert from "node:assert/strict";
import { test } from "node:test";
import { run as listCommand } from "../../src/commands/list.mjs";
import { format } from "../../src/export/m121019090.mjs";
import { add, list } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("notes list --format m121019090 prints list() one tab-separated line per note", async (t) => {
  const client = await freshSchema(t);
  const a = await add(client, { title: "first", tags: ["x", "y"] });
  const b = await add(client, { title: "second" });
  const expected = `${b.id}\tsecond\t\n${a.id}\tfirst\tx;y`;
  assert.equal(format(await list(client)), expected);
  assert.equal(await listCommand(client, ["--format", "m121019090"]), expected);
});
