import Link from "next/link";
import Image from "next/image";

import { Logo } from "@/components/logo";
import { PrintGuideButton } from "@/components/print-guide-button";
import { GuideDownloadLinks } from "@/components/guide-download-links";
import { buttonClasses } from "@/lib/styles";
import { renderGuideMarkdown } from "@/lib/guides/markdown";
import type { GuideVersion } from "@/lib/guides/reading-guides";
import type { Book, Guide } from "@/lib/types";
import griny from "@/public/images/lazox-griny-verde-menta.png";
import bolin from "@/public/images/lazox-bolin-sonrisa-rosada.png";

export function GuideDraftNotice({ guide }: { guide: Guide }) {
  return (
    <aside
      role="note"
      className="mt-6 rounded-2xl border border-brand-yellow bg-brand-yellow/20 p-4 text-sm text-brand-ink print:border-0 print:bg-transparent print:p-0"
    >
      <p>
        Guía en borrador para revisión editorial. La licencia con Semilleros de Sentido A.C. todavía
        debe confirmarse como firmada antes de publicarla.
      </p>
      {guide.editorialNote && <p className="mt-2 font-semibold">{guide.editorialNote}</p>}
    </aside>
  );
}

export function ReadingGuidePage({
  guide,
  version,
  printable = false,
  book,
}: {
  guide: Guide;
  version?: GuideVersion;
  printable?: boolean;
  book?: Book | null;
}) {
  const edition = version ? guide.editions?.[version] : undefined;
  const showCover = version === "resumida" && Boolean(book?.coverImage);
  return (
    <div
      className={`min-h-screen bg-background text-brand-ink ${version === "resumida" ? "guide-summary" : ""}`}
    >
      <header className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-6 print:hidden">
        <Link href="/" aria-label="Lazox — Inicio">
          <Logo className="h-8 w-auto" priority />
        </Link>
        <Link
          href={version ? `/guias/${guide.slug}` : "/guias"}
          className="text-sm font-bold text-brand-pink hover:underline"
        >
          {version ? "Elegir otra versión" : "Todas las guías"}
        </Link>
      </header>
      <main className="mx-auto max-w-4xl px-4 pb-16 print:pb-0">
        <Logo className="mb-4 hidden h-6 w-auto print:block" />
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-pink">
          {version ? `Guía ${version}` : "Guías de lectura"}
        </p>
        <div className="mt-3 flex items-center justify-between gap-4">
          <h1
            className={`min-w-0 font-extrabold [overflow-wrap:anywhere] ${showCover ? "text-3xl sm:text-4xl md:text-5xl" : "text-4xl md:text-5xl"}`}
          >
            {guide.title}
          </h1>
          {showCover && book?.coverImage ? (
            <Link
              href={`/libros/${book.slug}`}
              aria-label={`Ver el libro ${book.title}`}
              className="block w-20 shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-pink sm:w-24 print:w-12"
              data-guide-cover
            >
              <span className="relative block aspect-[3/4]">
                <Image
                  src={book.coverImage}
                  alt={book.coverImageAlt ?? `Portada de ${book.title}`}
                  fill
                  sizes="(min-width: 640px) 96px, 80px"
                  priority
                  className="rounded-lg object-contain drop-shadow-md print:drop-shadow-none"
                />
              </span>
            </Link>
          ) : (
            version === "resumida" && (
              <Image
                src={griny}
                alt=""
                aria-hidden="true"
                sizes="64px"
                priority
                data-guide-character="griny"
                className="pointer-events-none h-auto w-12 shrink-0 -rotate-6 select-none md:w-16 print:w-10"
              />
            )
          )}
        </div>
        {version && (
          <p className="mt-3 text-muted-foreground">
            {version === "resumida"
              ? "Para conversar en familia."
              : "Para docentes y mediadores de lectura."}
          </p>
        )}
        <GuideDraftNotice guide={guide} />
        {version && edition ? (
          <>
            <div
              className="mt-6 flex flex-wrap items-center gap-3 print:hidden"
              data-tour="guide-download"
            >
              {printable ? (
                <PrintGuideButton />
              ) : (
                <Link
                  href={`/guias/${guide.slug}/${version}/descargar`}
                  data-guide-download-tour="open-download"
                  className={buttonClasses("primary")}
                >
                  Descargar guía {version}
                </Link>
              )}
              <a
                href={`/guias/${guide.slug}/${version}/archivo`}
                download
                className={buttonClasses("outline")}
              >
                Descargar Markdown
              </a>
              {printable && (
                <Link
                  href={`/guias/${guide.slug}/${version}`}
                  className="text-sm font-bold text-brand-pink hover:underline"
                >
                  Leer en pantalla
                </Link>
              )}
            </div>
            {printable && (
              <p className="mt-3 text-sm text-muted-foreground print:hidden">
                Para guardar un PDF, elija «Guardar como PDF» en la ventana de impresión de su
                navegador.
              </p>
            )}
            <article
              className="guide-markdown rich-text mt-10 leading-relaxed print:mt-6"
              data-tour="guide-content"
              dangerouslySetInnerHTML={{ __html: renderGuideMarkdown(edition.markdown) }}
            />
            {version === "resumida" && (
              <div
                aria-hidden="true"
                className="mt-6 flex items-center justify-end gap-4 print:break-inside-avoid"
              >
                <span className="h-2 max-w-32 flex-1 rounded-full bg-brand-mint" />
                {showCover && (
                  <Image
                    src={griny}
                    alt=""
                    sizes="48px"
                    loading="eager"
                    data-guide-character="griny"
                    className="pointer-events-none h-auto w-8 shrink-0 -rotate-6 select-none md:w-10 print:w-7"
                  />
                )}
                <Image
                  src={bolin}
                  alt=""
                  sizes="64px"
                  loading="eager"
                  data-guide-character="bolin"
                  className="pointer-events-none h-auto w-14 shrink-0 rotate-6 select-none md:w-16 print:w-10"
                />
              </div>
            )}
          </>
        ) : (
          <>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed">
              Elija la guía resumida para una lectura breve en familia o la completa para consultar
              las secciones para familias y docentes.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2" data-guide-download-tour="versions">
              {(["resumida", "completa"] as const).map((item) => (
                <section
                  key={item}
                  className={`rounded-3xl p-6 ${item === "resumida" ? "bg-brand-mint" : "bg-brand-soft-pink"}`}
                >
                  <h2 className="text-2xl font-extrabold">Guía {item}</h2>
                  <p className="mt-3 leading-relaxed">
                    {item === "resumida"
                      ? "Una sinopsis breve, una pregunta para conversar y una propuesta para acompañar la lectura."
                      : guide.slug === "inseparables"
                        ? "Todo el contenido disponible de la guía actual, sin análisis académico añadido."
                        : "Las partes para familias y docentes, con preguntas por grado, tablas, cuidados de lectura y referencias."}
                  </p>
                  <Link
                    href={`/guias/${guide.slug}/${item}`}
                    className="mt-5 inline-block font-bold text-brand-pink underline"
                  >
                    Leer guía {item}
                  </Link>
                </section>
              ))}
            </div>
            <div className="mt-6">
              <GuideDownloadLinks slug={guide.slug} hasEditions />
              <p className="mt-3 text-sm text-muted-foreground">
                Sin registro. Puede imprimir, guardar como PDF o descargar el Markdown.
              </p>
            </div>
          </>
        )}
        <footer className="mt-12 border-t border-border pt-6 print:mt-4 print:break-inside-avoid print:pt-3">
          <p className="text-sm font-semibold">{guide.license.attribution}</p>
        </footer>
      </main>
    </div>
  );
}
