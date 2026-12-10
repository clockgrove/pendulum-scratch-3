// `notes bump-m121019092 <id>`: increments one note's m121019092_count and prints the new value.

const INT4_MIN = -2147483648n;
const INT4_MAX = 2147483647n;

/**
 * `#<id> m121019092_count=<n>`, or `no note #<id>`; `<id>` is args[0] as given, later arguments are ignored. BAD_ID,
 * before any query, unless args[0] is plain decimal digits with an optional leading minus. An id outside int4 cannot
 * name a note, so it answers `no note` without a query rather than a database error.
 */
export async function run(client, args) {
  const raw = args[0];
  if (typeof raw !== "string" || !/^-?\d+$/.test(raw)) throw Object.assign(new Error(`not a note id: ${raw}`), { code: "BAD_ID" });
  const id = BigInt(raw);
  if (id < INT4_MIN || id > INT4_MAX) return `no note #${raw}`;
  const { rows } = await client.query("UPDATE notes SET m121019092_count = m121019092_count + 1 WHERE id = $1 RETURNING m121019092_count", [id.toString()]);
  return rows.length ? `#${raw} m121019092_count=${rows[0].m121019092_count}` : `no note #${raw}`;
}
