import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { KitCollection } from "@/components/kit-collection";

const firstTitle = "Pequenos amigos, grandes histórias";
const secondTitle = "Um mundo de Natal na sua mesa";

function carousel() {
  return screen.getByRole("region", { name: "Conheça a Vila Mágica de Natal" });
}

describe("Coleção do kit", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", undefined);
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("mostra um card por vez e quatro opções de navegação", () => {
    render(<KitCollection onBuy={vi.fn()} />);

    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(firstTitle);
    expect(
      within(carousel()).queryByRole("heading", { name: secondTitle }),
    ).not.toBeInTheDocument();
    expect(within(carousel()).getAllByRole("button", { name: /Mostrar card/ })).toHaveLength(4);
  });

  it("avança automaticamente a cada seis segundos", () => {
    render(<KitCollection onBuy={vi.fn()} />);

    act(() => vi.advanceTimersByTime(6000));

    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(secondTitle);
  });

  it("navega pelas setas e volta do último card ao primeiro", () => {
    render(<KitCollection onBuy={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: "Card anterior" }));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(
      "Uma nova tradição começa aqui",
    );
    fireEvent.click(screen.getByRole("button", { name: "Próximo card" }));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(firstTitle);
  });

  it("permite escolher um card e navegar pelo teclado", () => {
    render(<KitCollection onBuy={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: /Mostrar card 3:/ }));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(
      "A melhor parte é criar juntos",
    );
    fireEvent.keyDown(carousel(), { key: "ArrowLeft" });
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(secondTitle);
  });

  it("pausa e continua a passagem automática", () => {
    render(<KitCollection onBuy={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: "Pausar carrossel" }));
    act(() => vi.advanceTimersByTime(12000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(firstTitle);

    fireEvent.click(screen.getByRole("button", { name: "Continuar carrossel" }));
    act(() => vi.advanceTimersByTime(6000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(secondTitle);
  });

  it("não troca os cards enquanto o visitante passa o mouse ou usa o teclado", () => {
    render(<KitCollection onBuy={vi.fn()} />);

    fireEvent.mouseEnter(carousel());
    act(() => vi.advanceTimersByTime(6000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(firstTitle);
    fireEvent.mouseLeave(carousel());
    fireEvent.focus(carousel());
    act(() => vi.advanceTimersByTime(6000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(firstTitle);
    fireEvent.blur(carousel(), { relatedTarget: document.body });
    act(() => vi.advanceTimersByTime(6000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(secondTitle);
  });

  it("usa um intervalo mais lento para movimento reduzido", () => {
    const original = window.matchMedia("(prefers-reduced-motion: reduce)");
    vi.spyOn(window, "matchMedia").mockReturnValue({ ...original, matches: true });
    render(<KitCollection onBuy={vi.fn()} />);

    act(() => vi.advanceTimersByTime(6000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(firstTitle);
    act(() => vi.advanceTimersByTime(2000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(secondTitle);
  });

  it("só passa os cards enquanto o carrossel está visível", () => {
    let notifyVisibility: (entries: { isIntersecting: boolean }[]) => void = () => undefined;
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: typeof notifyVisibility) {
          notifyVisibility = callback;
        }
        observe = vi.fn();
        disconnect = vi.fn();
      },
    );
    render(<KitCollection onBuy={vi.fn()} />);

    act(() => vi.advanceTimersByTime(12000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(firstTitle);
    act(() => notifyVisibility([{ isIntersecting: true }]));
    act(() => vi.advanceTimersByTime(6000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(secondTitle);
    act(() => notifyVisibility([{ isIntersecting: false }]));
    act(() => vi.advanceTimersByTime(12000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(secondTitle);
  });

  it("mantém o acesso ao checkout e destaca os quatro bônus inclusos", () => {
    const onBuy = vi.fn();
    render(<KitCollection onBuy={onBuy} />);

    fireEvent.click(screen.getByRole("button", { name: "Comprar kit completo" }));
    expect(onBuy).toHaveBeenCalledOnce();
    expect(
      screen.getByText(
        "Você será direcionado ao checkout seguro. O valor final aparece antes do pagamento.",
      ),
    ).toBeInTheDocument();
    const bonusSection = screen.getByRole("region", { name: "Bônus inclusos no seu kit" });
    expect(within(bonusSection).getAllByRole("heading", { level: 4 })).toHaveLength(4);
    expect(within(bonusSection).getByText("Todos acompanham o kit completo.")).toBeInTheDocument();
  });

  it("começa com o banner atualizado, preserva suas proporções e mantém a caixa no último card", () => {
    render(<KitCollection onBuy={vi.fn()} />);

    const banner = within(carousel()).getByRole("img");
    expect(banner.getAttribute("src")).toContain("kit-vitrine");
    expect(banner).toHaveAttribute("width", "1448");
    expect(banner).toHaveAttribute("height", "1086");
    expect(screen.getByRole("button", { name: `Mostrar card 1: ${firstTitle}` })).toHaveAttribute(
      "aria-current",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: /Mostrar card 2:/ }));
    expect(within(carousel()).getByRole("img").getAttribute("src")).toContain("kit-completo");
    fireEvent.click(screen.getByRole("button", { name: /Mostrar card 4:/ }));
    expect(within(carousel()).getByRole("img").getAttribute("src")).toContain("kit-caixa");
  });

  it("alterna as duas imagens da box automaticamente e permite escolher uma miniatura", () => {
    const onBuy = vi.fn();
    render(<KitCollection onBuy={onBuy} />);

    const box = screen.getByRole("complementary");
    expect(
      within(box)
        .getAllByRole("button", { name: /^Mostrar/ })
        .map((button) => button.getAttribute("aria-label")),
    ).toEqual(["Mostrar apresentação do kit", "Mostrar caixa do kit"]);
    expect(
      within(box).getByRole("button", { name: "Mostrar apresentação do kit" }),
    ).toHaveAttribute("aria-current", "true");
    expect(within(box).getByRole("img").getAttribute("src")).toContain("kit-vitrine");
    act(() => vi.advanceTimersByTime(6000));
    expect(within(box).getByRole("button", { name: "Mostrar caixa do kit" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(within(box).getByRole("img").getAttribute("src")).toContain("kit-caixa");
    fireEvent.click(within(box).getByRole("button", { name: "Mostrar apresentação do kit" }));
    expect(
      within(box).getByRole("button", { name: "Mostrar apresentação do kit" }),
    ).toHaveAttribute("aria-current", "true");
    expect(within(box).getByRole("img").getAttribute("src")).toContain("kit-vitrine");
    expect(onBuy).not.toHaveBeenCalled();
  });

  it("amplia a imagem, prende o foco e devolve o foco ao fechar com Escape", () => {
    render(<KitCollection onBuy={vi.fn()} />);
    const imageButton = within(carousel()).getByRole("button", {
      name: `Ampliar imagem: ${firstTitle}`,
    });
    act(() => imageButton.focus());
    fireEvent.click(imageButton);

    const dialog = screen.getByRole("dialog", { name: "Veja os detalhes do kit" });
    expect(within(dialog).getByRole("img").getAttribute("src")).toContain("kit-vitrine");
    const closeButton = within(dialog).getByRole("button", { name: "Fechar imagem ampliada" });
    expect(closeButton).toHaveFocus();
    expect(document.body.style.overflow).toBe("hidden");
    fireEvent.keyDown(document, { key: "Tab" });
    expect(within(dialog).getByRole("link", { name: "Ver original" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(closeButton).toHaveFocus();
    act(() => vi.advanceTimersByTime(12000));
    expect(within(carousel()).getByRole("heading", { level: 3 })).toHaveTextContent(firstTitle);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(imageButton).toHaveFocus();
    expect(document.body.style.overflow).toBe("");
  });

  it("destaca os quantitativos sem inventar vendas, notas ou avaliações", () => {
    render(<KitCollection onBuy={vi.fn()} />);

    const box = screen.getByRole("complementary");
    expect(within(box).getByText(/KIT EM DESTAQUE/)).toBeInTheDocument();
    for (const count of ["25", "15", "24", "30"]) {
      expect(within(box).getByText(count, { selector: "dd" })).toBeInTheDocument();
    }
    expect(box).not.toHaveTextContent(/mais vendido|5\/5|4[,.]9|avaliaç/i);
  });

  it("mostra a super oferta com o preço anterior, o atual e cinco estrelas, sem citar a plataforma", () => {
    render(<KitCollection onBuy={vi.fn()} />);

    const box = screen.getByRole("complementary");
    expect(box).toHaveTextContent("Super oferta");
    expect(within(box).getByText("R$ 39,90")).toBeInTheDocument();
    expect(within(box).getByText("R$ 12,99")).toBeInTheDocument();
    expect(box.querySelectorAll(".price-tag-stars svg")).toHaveLength(5);
    expect(box).not.toHaveTextContent(/cakto/i);
    expect(document.body).not.toHaveTextContent(/cakto/i);
  });
});
