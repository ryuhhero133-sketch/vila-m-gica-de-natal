import { useEffect, useId, useRef } from "react";
import { ExternalLink, X } from "lucide-react";

export type ProductImage = { src: string; alt: string };

export function ProductImagePreview({
  image,
  onClose,
}: {
  image: ProductImage;
  onClose: () => void;
}) {
  const titleId = useId();
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
      if (event.key === "Tab") {
        const elements = dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button");
        const first = elements?.[0];
        const last = elements?.[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <div className="product-image-backdrop" role="presentation" onClick={onClose}>
      <section
        ref={dialogRef}
        className="product-image-preview"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="product-image-preview-head">
          <h3 id={titleId}>Veja os detalhes do kit</h3>
          <a href={image.src} target="_blank" rel="noopener noreferrer">
            <ExternalLink aria-hidden="true" /> Ver original
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar imagem ampliada"
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <img src={image.src} alt={image.alt} />
        <p>Imagem ilustrativa do kit digital. Nenhum produto físico é enviado.</p>
      </section>
    </div>
  );
}
