import Link from "next/link";
import { Download } from "lucide-react";

import { buttonClasses } from "@/lib/styles";

export function GuideDownloadLinks({
  slug,
  hasEditions = false,
}: {
  slug: string;
  hasEditions?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-3" data-tour="product-guide">
      {hasEditions ? (
        (["resumida", "completa"] as const).map((version) => (
          <Link
            key={version}
            href={`/guias/${slug}/${version}/descargar`}
            data-tour={version === "resumida" ? "product-guide-summary" : undefined}
            className={buttonClasses("outline", "w-full sm:w-auto")}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            Descargar guía {version}
          </Link>
        ))
      ) : (
        <Link
          href={`/guias/${slug}/descargar`}
          className={buttonClasses("outline", "w-full sm:w-auto")}
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          Descargar la guía · sin registro
        </Link>
      )}
    </div>
  );
}
