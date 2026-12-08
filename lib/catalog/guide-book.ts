import "server-only";

import type { Book, Guide } from "@/lib/types";
import type { CatalogRepository } from "./types";

function titleKey(title: string): string {
  return title
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/** Resuelve el libro real de una guía sin crear portadas ni asumir handles por título. */
export async function findGuideBook(
  repository: CatalogRepository,
  guide: Guide,
): Promise<Book | null> {
  if (guide.bookSlug) {
    const related = await repository.getBook(guide.bookSlug);
    if (related) return related;
  }
  const sameSlug = await repository.getBook(guide.slug);
  if (sameSlug && titleKey(sameSlug.title) === titleKey(guide.title)) return sameSlug;
  const matches = (await repository.listBooks()).filter(
    (book) => titleKey(book.title) === titleKey(guide.title),
  );
  return matches.length === 1 ? matches[0] : null;
}
