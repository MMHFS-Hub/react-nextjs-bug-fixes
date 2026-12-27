import { diffLines } from "diff";
import { highlight } from "sugar-high";

/** The code as HTML, with a mark on every line that differs from the other. */
export function show(code: string, other: string) {
  const lines = highlight(code.trimEnd()).split("\n");
  const changed = new Set<number>();
  let line = 0;
  for (const { value, added, removed, count } of diffLines(other, code)) {
    if (removed) continue;
    const size = count ?? value.split("\n").length - 1;
    if (added) for (let i = 0; i < size; i++) changed.add(line + i);
    line += size;
  }
  return lines
    .map((text, i) => {
      const mark = changed.has(i) ? ' class="changed"' : "";
      return `<span${mark}>${text || " "}</span>`;
    })
    .join("");
}
