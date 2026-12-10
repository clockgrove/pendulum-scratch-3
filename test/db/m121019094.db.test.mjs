import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/m121019094.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("notes m121019094: no note carrying the tag prints an empty string", async (t) => {
  const client = await freshSchema(t);
  await add(client, { title: "other", tags: ["b"], embedding: [1, 2, 3] });
  assert.equal(await run(client, ["--tag", "a", "--embedding", "1,2,3"]), "");
});

test("notes m121019094: tagged notes nearest first, untagged excluded, capped by --k", async (t) => {
  const client = await freshSchema(t);
  const untagged = await add(client, { title: "untagged", tags: ["b"], embedding: [0, 0, 0] });
  const far = await add(client, { title: "far", tags: ["a"], embedding: [0, 0, 5] });
  const near = await add(client, { title: "near", tags: ["a", "b"], embedding: [0, 0, 1] });
  await add(client, { title: "no embedding", tags: ["a"] });
  assert.ok(untagged.id < near.id);
  assert.equal(await run(client, ["--tag", "a", "--embedding", "0,0,0"]), `#${near.id} near (1.000)\n#${far.id} far (5.000)`);
  assert.equal(await run(client, ["--tag", "a", "--embedding", "0,0,0", "--k", "1"]), `#${near.id} near (1.000)`);
  assert.equal(await run(client, ["--tag", "b", "--embedding=-0.5,0,0", "--k", "2147483647"]), `#${untagged.id} untagged (0.500)\n#${near.id} near (1.118)`);
});

test("notes m121019094: notes at equal distance come in id order", async (t) => {
  const client = await freshSchema(t);
  const low = await add(client, { title: "low", tags: ["a"], embedding: [1, 0, 0] });
  const high = await add(client, { title: "high", tags: ["a"], embedding: [0, 1, 0] });
  assert.ok(low.id < high.id);
  // Rewrite the lower id's row so it sits after the higher id's row in the table.
  await client.query("UPDATE notes SET title = title WHERE id = $1", [low.id]);
  assert.equal(await run(client, ["--tag", "a", "--embedding", "0,0,0"]), `#${low.id} low (1.000)\n#${high.id} high (1.000)`);
  assert.equal(await run(client, ["--tag", "a", "--embedding", "0,0,0", "--k", "1"]), `#${low.id} low (1.000)`);
});
