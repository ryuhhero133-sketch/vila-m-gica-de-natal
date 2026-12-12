import { Download } from "lucide-react";
import { PRODUCT_SUMMARY } from "@/lib/product-content";

export function ProductHeroCopy() {
  return (
    <>
      <h1 className="display">
        <span className="hero-question">Seu filho grudado no celular?</span> Neste Natal,{" "}
        <em>troque a tela por uma Vila Mágica</em> montada por vocês dois.
      </h1>
      <p className="hero-description">{PRODUCT_SUMMARY}</p>
      <p className="hero-delivery">
        <Download aria-hidden="true" />
        Receba os PDFs, imprima em A4 e monte em casa — sem frete ou entrega física.
      </p>
    </>
  );
}
