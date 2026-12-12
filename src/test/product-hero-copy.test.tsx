import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProductHeroCopy } from "@/components/product-hero-copy";
import { PRODUCT_SUMMARY } from "@/lib/product-content";

afterEach(cleanup);

describe("Chamada principal do kit", () => {
  it("mostra a nova headline e todos os quantitativos informados", () => {
    render(<ProductHeroCopy />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Seu filho grudado no celular? Neste Natal, troque a tela por uma Vila Mágica montada por vocês dois.",
    );
    expect(screen.getByText(PRODUCT_SUMMARY)).toBeInTheDocument();
    expect(PRODUCT_SUMMARY).toContain("25 construções");
    expect(PRODUCT_SUMMARY).toContain("15 personagens mágicos");
    expect(PRODUCT_SUMMARY).toContain("24 missões secretas");
    expect(PRODUCT_SUMMARY).toContain("30 atividades de férias");
  });

  it("explica o formato digital sem anunciar download automático ou promoções retiradas", () => {
    render(<ProductHeroCopy />);

    expect(screen.getByText(/Receba os PDFs, imprima em A4/)).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(
      /download imediato|download automático|estoque|cupom|NATAL15|15%/,
    );
  });
});
