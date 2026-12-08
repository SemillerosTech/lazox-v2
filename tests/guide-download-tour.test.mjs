import assert from "node:assert/strict";
import { register } from "node:module";
import { test } from "node:test";

register("./typescript-loader.mjs", import.meta.url);
const { buildGuideDownloadSteps } =
  await import("../features/guide-download-tour/guide-download.steps.ts");

test("el ejemplo utiliza el slug recibido del primer resultado y recorre selector, resumida y PDF", () => {
  const steps = buildGuideDownloadSteps({ slug: "primera-guia-real", hasEditions: true });
  assert.deepEqual(
    steps.map((step) => step.route),
    [
      "/guias",
      "/guias/primera-guia-real",
      "/guias/primera-guia-real/resumida",
      "/guias/primera-guia-real/resumida/descargar",
    ],
  );
  assert.match(steps[0].target, /first-guide/);
  assert.match(steps.at(-1).target, /print/);
  assert.ok(steps.every((step) => !step.route.includes("inseparables")));
});

test("una guía anterior sin versiones conserva sus rutas y no inventa una resumida", () => {
  const steps = buildGuideDownloadSteps({ slug: "guia-anterior", hasEditions: false });
  assert.equal(steps.length, 3);
  assert.deepEqual(
    steps.map((step) => step.route),
    ["/guias", "/guias/guia-anterior", "/guias/guia-anterior/descargar"],
  );
});

test("el identificador permanece dentro de un segmento de ruta", () => {
  const steps = buildGuideDownloadSteps({ slug: "titulo/con espacios?", hasEditions: true });
  assert.equal(steps[1].route, "/guias/titulo%2Fcon%20espacios%3F");
});
