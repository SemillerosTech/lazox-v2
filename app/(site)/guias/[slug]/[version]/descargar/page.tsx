import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ReadingGuidePage } from "@/components/reading-guide-page";
import { catalog } from "@/lib/catalog";
import { findGuideBook } from "@/lib/catalog/guide-book";
import { isGuideVersion } from "@/lib/guides/reading-guides";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string; version: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, version } = await params;
  const guide = isGuideVersion(version) ? await catalog.getGuide(slug) : null;
  return {
    title: guide?.editions ? `Descargar guía ${version} de ${guide.title}` : "Guía no encontrada",
    robots: { index: false, follow: false },
  };
}

export default async function DownloadGuideEditionPage({ params }: Props) {
  const { slug, version } = await params;
  if (!isGuideVersion(version)) notFound();
  const guide = await catalog.getGuide(slug);
  if (!guide?.editions) notFound();
  const book = version === "resumida" ? await findGuideBook(catalog, guide) : null;
  return <ReadingGuidePage guide={guide} version={version} book={book} printable />;
}
