import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121019094.mjs";

// No database: each case throws before any query, so the client is null.
const cases = {
  "a missing --tag": ["--embedding", "1,2,3"],
  "an empty --tag": ["--tag", "", "--embedding", "1,2,3"],
  "a missing --embedding": ["--tag", "a"],
  "the embedding 1,2": ["--tag", "a", "--embedding", "1,2"],
  "the embedding 1,2,3,4": ["--tag", "a", "--embedding", "1,2,3,4"],
  "the embedding 1,x,3": ["--tag", "a", "--embedding", "1,x,3"],
  "the embedding 1e1,2,3": ["--tag", "a", "--embedding", "1e1,2,3"],
  "--embedding -1,2,3": ["--tag", "a", "--embedding", "-1,2,3"],
  "an embedding number above 3.4e38": ["--tag", "a", "--embedding", `1,2,${"9".repeat(39)}`],
  "an embedding number below -3.4e38": ["--tag", "a", `--embedding=1,-${"9".repeat(39)},3`],
  "--k 0": ["--tag", "a", "--embedding", "1,2,3", "--k", "0"],
  "--k 2147483648": ["--tag", "a", "--embedding", "1,2,3", "--k", "2147483648"],
  "--k +5": ["--tag", "a", "--embedding", "1,2,3", "--k", "+5"],
  "--k with no value": ["--tag", "a", "--embedding", "1,2,3", "--k"],
  "an unknown option": ["--tag", "a", "--embedding", "1,2,3", "--near"],
  "a positional argument": ["--tag", "a", "--embedding", "1,2,3", "5"],
};

for (const [name, args] of Object.entries(cases)) {
  test(`notes m121019094: BAD_ARGS for ${name}`, async () => {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" });
  });
}
