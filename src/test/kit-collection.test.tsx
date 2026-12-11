import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { KitCollection } from "@/components/kit-collection";

const firstTitle = "Um mundo de Natal na sua mesa";
const secondTitle = "Pequenos amigos, grandes histórias";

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

  it("mantém a compra no atendimento e destaca os quatro bônus inclusos", () => {
    const onBuy = vi.fn();
    render(<KitCollection onBuy={onBuy} />);

    fireEvent.click(screen.getByRole("button", { name: "Comprar kit completo" }));
    expect(onBuy).toHaveBeenCalledOnce();
    expect(screen.getByText("Consulte o valor e compre pelo WhatsApp.")).toBeInTheDocument();
    const bonusSection = screen.getByRole("region", { name: "Bônus inclusos no seu kit" });
    expect(within(bonusSection).getAllByRole("heading", { level: 4 })).toHaveLength(4);
    expect(within(bonusSection).getByText("Todos acompanham o kit completo.")).toBeInTheDocument();
  });
});
