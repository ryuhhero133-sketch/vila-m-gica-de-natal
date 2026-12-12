import { Sparkles } from "lucide-react";
import { PRODUCT_PRICE } from "@/lib/product-content";

type PriceTagProps = {
  className?: string;
  note?: string | null;
};

export function PriceTag({
  className = "",
  note = "Pagamento único · acesso digital",
}: PriceTagProps) {
  return (
    <div className={`price-tag ${className}`.trim()}>
      <span className="price-tag-badge">
        <Sparkles aria-hidden="true" /> Super oferta
      </span>
      <span className="price-tag-values">
        <span className="price-tag-compare">
          De <s>{PRODUCT_PRICE.compareAtLabel}</s>
        </span>
        <span className="price-tag-current">
          por apenas <strong>{PRODUCT_PRICE.currentLabel}</strong>
        </span>
      </span>
      {note ? <span className="price-tag-note">{note}</span> : null}
    </div>
  );
}
