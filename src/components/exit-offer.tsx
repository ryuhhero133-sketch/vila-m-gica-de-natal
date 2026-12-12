import { useEffect, useState } from "react";
import { ShoppingBag, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PriceTag } from "@/components/price-tag";
import { getSavedBonusRequest } from "@/lib/christmas-bonus";
import { CHRISTMAS_BONUS, STORE_CONFIG } from "@/lib/store-config";

const DISMISS_KEY = "vila-magica:exit-offer-dismissed";

type ExitOfferProps = {
  enabled: boolean;
};

/**
 * Convite de compra: aparece uma única vez por sessão para quem ainda não preparou
 * um pedido de comprador. No celular, entra depois de um tempo de leitura; no desktop, também
 * quando o cursor sai pelo topo da página.
 */
export function ExitOffer({ enabled }: ExitOfferProps) {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) === "1") setDismissed(true);
    } catch {
      // sessão indisponível
    }
    if (getSavedBonusRequest()) setDismissed(true);
  }, []);

  useEffect(() => {
    if (!enabled || dismissed) return;

    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setOpen(true);
    };

    const isDesktop = window.matchMedia("(min-width: 760px)").matches;
    const timer = window.setTimeout(show, isDesktop ? 38000 : 52000);
    const onMouseOut = (event: MouseEvent) => {
      if (event.clientY <= 6) show();
    };

    if (isDesktop) document.addEventListener("mouseout", onMouseOut);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [enabled, dismissed]);

  useEffect(() => {
    if (!enabled) setOpen(false);
  }, [enabled]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setDismissed(true);
        try {
          window.sessionStorage.setItem(DISMISS_KEY, "1");
        } catch {
          // sessão indisponível
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) return null;

  const dismiss = () => {
    setOpen(false);
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // sessão indisponível
    }
  };

  return (
    <div className="modal-backdrop offer-backdrop" role="presentation" onClick={dismiss}>
      <section
        className="offer-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="offer-close" aria-label="Fechar oferta" onClick={dismiss}>
          <X aria-hidden="true" />
        </button>
        <span className="eyebrow offer-eyebrow">
          <Sparkles aria-hidden="true" /> ESPERE UM POUQUINHO...
        </span>
        <h2 id="offer-title" className="display">
          Leve a Vila Mágica com você.
        </h2>
        <p className="offer-description">
          Casinhas, personagens, atividades e bônus em um kit digital para imprimir em A4. Aproveite
          a super oferta e leve a vila completa para casa.
        </p>
        <PriceTag className="offer-price" />
        <Button asChild className="offer-buy-button">
          <a href={STORE_CONFIG.checkoutUrl} target="_blank" rel="noopener noreferrer">
            <ShoppingBag aria-hidden="true" /> Comprar kit completo
          </a>
        </Button>
        <a className="offer-bonus-link" href={`#${CHRISTMAS_BONUS.sectionId}`} onClick={dismiss}>
          Já comprei. Quero saber do bônus de Natal.
        </a>
        <button type="button" className="offer-dismiss" onClick={dismiss}>
          Continuar conhecendo a vila
        </button>
      </section>
    </div>
  );
}
