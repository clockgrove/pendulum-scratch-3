// `notes m121019091 [--limit N]`: the N newest note titles (default 5) on one line, newest first.
import { parseArgs } from "node:util";
import { list } from "../notes.mjs";

const badArgs = (message) => Object.assign(new Error(message), { code: "BAD_ARGS" });

// The largest 32-bit signed integer.
const MAX_LIMIT = 2147483647;

/** The newest titles joined by ` | `, empty for an empty store; BAD_ARGS for a bad option or limit, before any query. */
export async function run(client, args) {
  let values;
  try {
    ({ values } = parseArgs({ args, options: { limit: { type: "string", default: "5" } } }));
  } catch (e) {
    throw badArgs(e.message);
  }
  const limit = /^\d+$/.test(values.limit) ? Number(values.limit) : NaN;
  if (!(limit >= 1 && limit <= MAX_LIMIT)) throw badArgs(`--limit must be a whole number from 1 to ${MAX_LIMIT}: ${values.limit}`);
  return (await list(client))
    .slice(0, limit)
    .map((r) => r.title)
    .join(" | ");
}
