import { catalog } from "@/lib/catalog";
import { isGuideVersion } from "@/lib/guides/reading-guides";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string; version: string }> },
) {
  const { slug, version } = await params;
  const headers = { "X-Robots-Tag": "noindex, nofollow" };
  if (!isGuideVersion(version)) return new Response("Guía no encontrada", { status: 404, headers });
  const guide = await catalog.getGuide(slug);
  if (!guide?.editions) return new Response("Guía no encontrada", { status: 404, headers });
  const notice =
    "> Guía en borrador para revisión editorial. La licencia con Semilleros de Sentido A.C. debe confirmarse como firmada antes de publicarla.\n";
  const note = guide.editorialNote ? `\n> ${guide.editorialNote}\n` : "";
  const body =
    notice + note + "\n" + guide.editions[version].markdown + `\n\n${guide.license.attribution}\n`;
  return new Response(body, {
    headers: {
      ...headers,
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${guide.slug}-${version}.md"`,
      "Cache-Control": "no-store",
    },
  });
}
