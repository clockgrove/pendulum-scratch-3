import assert from "node:assert/strict";
import { test } from "node:test";
import { add, list } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("add() refuses a title containing the word m121019093 with M121019093 and stores nothing", async (t) => {
  const client = await freshSchema(t);
  await assert.rejects(add(client, { title: "see M121019093 now" }), { code: "M121019093", message: "title contains m121019093" });
  assert.deepEqual(await list(client), []);
});

test("add() accepts a title without the word m121019093", async (t) => {
  const client = await freshSchema(t);
  const a = await add(client, { title: "see m121019093x now" });
  assert.deepEqual(await list(client), [{ id: a.id, title: "see m121019093x now", tags: [] }]);
});
