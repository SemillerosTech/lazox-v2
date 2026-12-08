"use client";

import { isRentalOnly } from "@/lib/rental";
import { useState } from "react";

import { GuideDownloadLinks } from "@/components/guide-download-links";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { Price } from "@/components/price";
import { PriceOptions } from "@/components/price-options";
import { getBookPriceOptions, isDualPricingEnabled } from "@/lib/pricing";
import type { Book, PriceOption } from "@/lib/types";

export function BookPurchase({
  book,
  guideSlug,
  hasGuideEditions = false,
  purchasesEnabled = true,
}: {
  book: Book;
  guideSlug?: string | undefined;
  hasGuideEditions?: boolean;
  purchasesEnabled?: boolean;
}) {
  const [selected, setSelected] = useState<PriceOption>("normal");
  const options = getBookPriceOptions(book);
  const showTwoPrices = options.length > 1 && isDualPricingEnabled();

  if (isRentalOnly(book)) return null;

  return (
    <div className="mt-6">
      {showTwoPrices ? (
        <PriceOptions options={options} value={selected} onChange={setSelected} />
      ) : (
        <Price price={book.price} className="text-3xl" />
      )}

      <div className="mt-6 flex flex-wrap items-start gap-3">
        <AddToCartButton
          bookId={book.id}
          priceOption={showTwoPrices ? selected : "normal"}
          dataTour="product-add-cart"
          className="w-full sm:w-auto"
          enabled={purchasesEnabled}
        />
        {guideSlug && <GuideDownloadLinks slug={guideSlug} hasEditions={hasGuideEditions} />}
      </div>
    </div>
  );
}
