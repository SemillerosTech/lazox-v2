import { readdir, readFile, writeFile } from "node:fs/promises";
import { format } from "prettier";

const root = new URL("../content/reading-guides/", import.meta.url);
const guides = [];
for (const entry of (await readdir(root, { withFileTypes: true })).sort((a, b) =>
  a.name.localeCompare(b.name),
)) {
  if (!entry.isDirectory()) continue;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.name))
    throw new Error(`Slug inválido: ${entry.name}`);
  const editions = {};
  let title;
  for (const version of ["resumida", "completa"]) {
    const source = await readFile(new URL(`${entry.name}/${version}.md`, root), "utf8");
    const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n+([\s\S]*)$/);
    if (!match) throw new Error(`Encabezado ausente: ${entry.name}/${version}`);
    const metadata = Object.fromEntries(
      match[1].split(/\r?\n/).map((line) => {
        const colon = line.indexOf(":");
        if (colon < 1) throw new Error(`Metadato inválido: ${line}`);
        return [line.slice(0, colon), JSON.parse(line.slice(colon + 1).trim())];
      }),
    );
    if (
      metadata.slug_propuesto !== entry.name ||
      metadata.version !== version ||
      !metadata.titulo ||
      !metadata.estado_editorial
    )
      throw new Error(`Metadatos inconsistentes: ${entry.name}/${version}`);
    if (title && title !== metadata.titulo) throw new Error(`Títulos distintos: ${entry.name}`);
    title = metadata.titulo;
    editions[version] = { markdown: match[2], editorialStatus: metadata.estado_editorial };
  }
  guides.push({ slug: entry.name, title, editions });
}
await writeFile(
  new URL("../lib/guides/content.generated.ts", import.meta.url),
  await format(
    `// Generado con pnpm guides:prepare desde content/reading-guides. No editar.\nexport const readingGuideSources = ${JSON.stringify(guides, null, 2)};\n`,
    { parser: "typescript" },
  ),
);
console.log(`${guides.length} títulos, ${guides.length * 2} versiones preparadas.`);
