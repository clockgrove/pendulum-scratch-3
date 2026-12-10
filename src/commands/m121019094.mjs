// `notes m121019094 --tag T --embedding 1,2,3 [--k N]`: the k notes carrying tag T nearest the embedding (default 3), one line each.
import { parseArgs } from "node:util";
import { vectorText } from "../notes.mjs";

const badArgs = (message) => Object.assign(new Error(message), { code: "BAD_ARGS" });

// The largest 32-bit signed integer.
const MAX_K = 2147483647;
// The float4 range pgvector stores.
const MAX_ABS = 3.4e38;
const NUMBER = /^-?\d+(\.\d+)?$/;

/** `#<id> <title> (<distance to 3 places>)` lines, nearest first, ties by id; BAD_ARGS for a bad option, before any query. */
export async function run(client, args) {
  let values;
  try {
    ({ values } = parseArgs({
      args,
      options: { tag: { type: "string" }, embedding: { type: "string" }, k: { type: "string", default: "3" } },
    }));
  } catch (e) {
    throw badArgs(e.message);
  }
  if (!values.tag) throw badArgs("--tag is required");
  if (!values.embedding) throw badArgs("--embedding is required");
  const parts = values.embedding.split(",");
  if (parts.length !== 3 || !parts.every((p) => NUMBER.test(p) && Math.abs(Number(p)) <= MAX_ABS)) {
    throw badArgs(`--embedding must be three comma-separated numbers, each at most ${MAX_ABS} in absolute value: ${values.embedding}`);
  }
  const k = /^\d+$/.test(values.k) ? Number(values.k) : NaN;
  if (!(k >= 1 && k <= MAX_K)) throw badArgs(`--k must be a whole number from 1 to ${MAX_K}: ${values.k}`);
  const sql =
    "SELECT id, title, embedding <-> $1::vector AS distance FROM notes WHERE embedding IS NOT NULL AND $2 = ANY(tags) ORDER BY distance, id LIMIT $3";
  const { rows } = await client.query(sql, [vectorText(parts.map(Number)), values.tag, k]);
  return rows.map((r) => `#${r.id} ${r.title} (${r.distance.toFixed(3)})`).join("\n");
}
