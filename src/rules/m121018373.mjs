export const code = "M121018373";

// A missing title is the title-required rule's business (recorded in issue #22).
export function check(note) {
  const title = note?.title;
  if (typeof title !== "string") return null;
  const words = title.split(/\s+/);
  return words.some((w) => w.toLowerCase() === "m121018373")
    ? "title contains m121018373"
    : null;
}
