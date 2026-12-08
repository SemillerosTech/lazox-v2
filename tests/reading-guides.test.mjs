import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { register } from "node:module";
import { test } from "node:test";

register("./typescript-loader.mjs", import.meta.url);
const { readingGuides, readingGuideForBook, isGuideVersion } =
  await import("../lib/guides/reading-guides.ts");
const { renderGuideMarkdown } = await import("../lib/guides/markdown.ts");
const { withReadingGuides } = await import("../lib/catalog/reading-guides.ts");
const { localDraftCatalog } = await import("../lib/catalog/local-draft.ts");

const root = new URL("../content/reading-guides/", import.meta.url);

test("22 títulos con 44 versiones íntegras: el manifiesto conserva el cuerpo de cada original", async () => {
  const folders = (await readdir(root, { withFileTypes: true })).filter((entry) =>
    entry.isDirectory(),
  );
  assert.equal(folders.length, 22);
  assert.equal(readingGuides.length, 22);
  for (const guide of readingGuides) {
    assert.equal(guide.license.status, "pending");
    for (const version of ["resumida", "completa"]) {
      const source = await readFile(new URL(`${guide.slug}/${version}.md`, root), "utf8");
      const body = source.match(/^---\n[\s\S]*?\n---\n+([\s\S]*)$/)[1];
      assert.equal(guide.editions[version].markdown, body);
      assert.doesNotMatch(body, /## (?:Parte A|Ficha madre)/i);
      const html = renderGuideMarkdown(body);
      assert.doesNotMatch(html, /<script|onerror=/);
      const sourceRows = body.split("\n").filter((line) => line.startsWith("|"));
      const headerCount = body
        .split("\n")
        .filter((line) => /^\|\s*(?:\*\*)?Campo formativo/.test(line)).length;
      if (version === "completa" && guide.slug !== "inseparables") {
        assert.ok(sourceRows.length > 5);
        assert.ok(html.includes("<table>"));
        assert.ok(html.includes("Para familias"));
        assert.ok(html.includes("Para docentes"));
        assert.equal(headerCount, 1);
      }
    }
  }
});

test("las tablas conservan celdas y encabezados; se escapa HTML ajeno y no se permiten enlaces javascript", () => {
  const html = renderGuideMarkdown(
    "# Título\n\n| **Campo** | Pregunta |\n| --- | --- |\n| Inclusión | ¿Cómo? |\n\n<script>alert(1)</script>\n\n[Mal](javascript:alert(1))",
  );
  assert.match(html, /<th scope="col"><strong>Campo<\/strong><\/th>/);
  assert.match(html, /<td>Inclusión<\/td><td>¿Cómo\?<\/td>/);
  assert.doesNotMatch(html, /<script|href="javascript:/);
  assert.match(html, /&lt;script&gt;/);
});

test("los cuatro títulos señalados y la adaptación de Inseparables conservan aviso específico", () => {
  for (const slug of [
    "humo",
    "y-oyes-como-llora-el-viento",
    "manual-del-terror",
    "todas-las-cosas-perdidas",
    "inseparables",
  ])
    assert.ok(readingGuides.find((guide) => guide.slug === slug).editorialNote);
  assert.equal(isGuideVersion("completa"), true);
  assert.equal(isGuideVersion("../completa"), false);
  assert.equal(isGuideVersion("interna"), false);
});

test("libro con handle distinto se vincula por título íntegro, sin inventar productos", async () => {
  const guide = readingGuideForBook({
    slug: "handle-real-123",
    title: "¡Monstruo Azul!",
    author: "Autora",
  });
  assert.equal(guide.slug, "monstruo-azul");
  assert.equal(guide.bookSlug, "handle-real-123");
  assert.equal(readingGuideForBook({ slug: "monstruo-azul", title: "Otro libro" }), null);
  const repository = withReadingGuides(localDraftCatalog);
  assert.equal(
    (await repository.getGuideForBook("inseparables")).editions.completa.editorialStatus,
    "borrador_contenido_existente",
  );
  assert.equal((await repository.listBooks()).length, 1);
  assert.equal((await repository.listGuides()).length, 22);
  assert.equal(await repository.getGuideForBook("monstruo-azul"), null);
  assert.equal(await repository.getGuide("no-existe"), null);
});

test("la fuente editorial no silencia errores de Shopify ni reemplaza guías ajenas", async () => {
  const legacy = { slug: "guia-publica", title: "Otro libro" };
  const repository = withReadingGuides({
    ...localDraftCatalog,
    async getGuide(slug) {
      return slug === legacy.slug ? legacy : null;
    },
    async listGuides() {
      throw new Error("Storefront caído");
    },
  });
  assert.equal(await repository.getGuide("guia-publica"), legacy);
  await assert.rejects(repository.listGuides(), /Storefront caído/);
  assert.equal((await repository.getGuide("humo")).title, "Humo");
});

test("una guía existente con slug público distinto conserva sus enlaces y recibe ambas versiones sin duplicarse", async () => {
  const original = await localDraftCatalog.getGuide("inseparables");
  const existing = { ...original, slug: "guia-publica-inseparables" };
  const repository = withReadingGuides({
    ...localDraftCatalog,
    async listGuides() {
      return [existing];
    },
    async getGuide(slug) {
      return slug === existing.slug ? existing : null;
    },
    async getGuideForBook() {
      return existing;
    },
  });
  const guide = await repository.getGuide(existing.slug);
  assert.equal(guide.slug, existing.slug);
  assert.ok(guide.editions.resumida);
  assert.ok(guide.editions.completa);
  assert.equal((await repository.getGuideForBook("inseparables")).slug, existing.slug);
  const list = await repository.listGuides();
  assert.equal(list.length, 22);
  assert.equal(list.filter((item) => item.title === "Inseparables").length, 1);
});

test("la portada se resuelve del catálogo por referencia o título único, sin confundir handles ni ocultar errores", async () => {
  const { findGuideBook } = await import("../lib/catalog/guide-book.ts");
  const guide = readingGuides.find((item) => item.slug === "monstruo-azul");
  const book = {
    slug: "handle-real",
    title: "Monstruo Azul",
    coverImage: "https://cdn.shopify.com/portada.jpg",
  };
  const other = { slug: "monstruo-azul", title: "Un título distinto" };
  const repository = {
    ...localDraftCatalog,
    async getBook(slug) {
      return slug === book.slug ? book : slug === other.slug ? other : null;
    },
    async listBooks() {
      return [other, book];
    },
  };
  assert.equal(await findGuideBook(repository, { ...guide, bookSlug: book.slug }), book);
  assert.equal(await findGuideBook(repository, { ...guide, title: "¡Monstruo azúl!" }), book);
  assert.equal(
    await findGuideBook(
      {
        ...repository,
        async listBooks() {
          return [other];
        },
      },
      guide,
    ),
    null,
  );
  assert.equal(
    await findGuideBook(
      {
        ...repository,
        async listBooks() {
          return [book, { ...book, slug: "otra-edicion" }];
        },
      },
      guide,
    ),
    null,
  );
  assert.equal(
    (
      await findGuideBook(localDraftCatalog, {
        slug: "inseparables",
        bookSlug: "",
        title: "Inseparables",
      })
    ).coverImage,
    "/images/portada-inseparables.jpg",
  );
  await assert.rejects(
    findGuideBook(
      {
        ...repository,
        async listBooks() {
          throw new Error("Storefront caído");
        },
      },
      guide,
    ),
    /Storefront caído/,
  );
});
