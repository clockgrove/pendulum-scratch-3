/** One line per note, in the order of `rows`: `<id>\t<title>\t<tags joined by ;>`, lines joined by "\n", no trailing newline. Values are printed as stored, unescaped. */
export function format(rows) {
  return rows.map((row) => `${row.id}\t${row.title}\t${row.tags.join(";")}`).join("\n");
}
