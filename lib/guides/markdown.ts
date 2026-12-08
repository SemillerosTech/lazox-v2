import "server-only";

import sanitizeHtml from "sanitize-html";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Subconjunto Markdown del paquete editorial: párrafos, énfasis, listas, citas y tablas. */
function inline(text: string): string {
  return escapeHtml(text)
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" rel="noopener noreferrer">$1</a>',
    )
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
const tableRule = (line: string) =>
  /^\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());

export function renderGuideMarkdown(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: string[] = [];
  for (let i = 0; i < lines.length;) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }
    // El título ya se presenta como h1 en la plantilla.
    if (/^# /.test(line)) {
      i++;
      continue;
    }
    const heading = line.match(/^(#{2,4})\s+(.+)$/);
    if (heading) {
      blocks.push(`<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`);
      i++;
      continue;
    }
    if (i + 1 < lines.length && line.includes("|") && tableRule(lines[i + 1])) {
      const headers = cells(line);
      const rows: string[] = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(
          `<tr>${cells(lines[i++])
            .map((cell) => `<td>${inline(cell)}</td>`)
            .join("")}</tr>`,
        );
      }
      blocks.push(
        `<div class="guide-table"><table><thead><tr>${headers.map((cell) => `<th scope="col">${inline(cell)}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`,
      );
      continue;
    }
    if (/^[-*] /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i].trim()))
        items.push(`<li>${inline(lines[i++].trim().slice(2))}</li>`);
      blocks.push(`<ul>${items.join("")}</ul>`);
      continue;
    }
    if (line.startsWith("> ")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> "))
        quote.push(lines[i++].trim().slice(2));
      blocks.push(`<blockquote><p>${inline(quote.join(" "))}</p></blockquote>`);
      continue;
    }
    const paragraph: string[] = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#{1,4} |[-*] |> |\|)/.test(lines[i].trim()))
      paragraph.push(lines[i++].trim());
    blocks.push(`<p>${inline(paragraph.join(" "))}</p>`);
  }
  return sanitizeHtml(blocks.join("\n"), {
    allowedTags: [
      "p",
      "h2",
      "h3",
      "h4",
      "strong",
      "em",
      "ul",
      "li",
      "blockquote",
      "a",
      "div",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
    ],
    allowedAttributes: { a: ["href", "rel"], div: ["class"], th: ["scope"] },
    allowedClasses: { div: ["guide-table"] },
    allowedSchemes: ["https", "http"],
  });
}
