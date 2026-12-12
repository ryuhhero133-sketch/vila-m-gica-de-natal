import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PriceTag } from "@/components/price-tag";
import { PRODUCT_PRICE } from "@/lib/product-content";

afterEach(cleanup);

describe("Super oferta", () => {
  it("mantém o preço atual e o anterior centralizados", () => {
    expect(PRODUCT_PRICE.current).toBe(12.99);
    expect(PRODUCT_PRICE.compareAt).toBe(29.99);
    expect(PRODUCT_PRICE.currentLabel).toBe("R$ 12,99");
    expect(PRODUCT_PRICE.compareAtLabel).toBe("R$ 29,99");
  });

  it("mostra a oferta com preço riscado e preço atual", () => {
    render(<PriceTag />);

    expect(screen.getByText(/super oferta/i)).toBeInTheDocument();
    expect(screen.getByText(PRODUCT_PRICE.compareAtLabel)).toBeInTheDocument();
    expect(screen.getByText(PRODUCT_PRICE.currentLabel)).toBeInTheDocument();
    expect(screen.getByText(PRODUCT_PRICE.compareAtLabel).tagName).toBe("S");
  });
});
