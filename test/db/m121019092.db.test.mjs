import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/bump-m121019092.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("notes bump-m121019092 starts at 0 and counts each bump", async (t) => {
  const client = await freshSchema(t);
  const { id } = await add(client, { title: "counted" });
  const count = async () => (await client.query("SELECT m121019092_count FROM notes WHERE id = $1", [id])).rows[0].m121019092_count;
  assert.equal(await count(), 0);
  assert.equal(await run(client, [String(id)]), `#${id} m121019092_count=1`);
  assert.equal(await run(client, [String(id), "ignored"]), `#${id} m121019092_count=2`);
  assert.equal(await count(), 2);
});

test("notes bump-m121019092 answers no note for an unknown id and an id outside int4", async (t) => {
  const client = await freshSchema(t);
  const { id } = await add(client, { title: "other" });
  assert.equal(await run(client, [String(id + 1)]), `no note #${id + 1}`);
  assert.equal(await run(client, ["2147483648"]), "no note #2147483648");
  // Outside int4 makes no query: a null client would throw if it did.
  assert.equal(await run(null, ["2147483648"]), "no note #2147483648");
  assert.equal(await run(null, ["-2147483649"]), "no note #-2147483649");
});

test("notes bump-m121019092 throws BAD_ID before any query for a missing or non-decimal id", async () => {
  for (const args of [[], ["1e2"], ["1.5"], ["0x10"], ["+7"], [" 7"], [""]]) {
    await assert.rejects(run(null, args), { code: "BAD_ID" }, JSON.stringify(args));
  }
});
