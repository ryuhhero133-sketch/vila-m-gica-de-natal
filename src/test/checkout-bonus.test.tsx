import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChristmasBonusForm } from "@/components/christmas-bonus-form";
import { NoelAssistant } from "@/components/noel-assistant";
import { openCheckout } from "@/lib/checkout";
import {
  buildBonusRequestMessage,
  getSavedBonusRequest,
  isValidOrderReference,
  saveBonusRequest,
} from "@/lib/christmas-bonus";
import { getSavedLead, saveLead } from "@/lib/leads";
import {
  CHRISTMAS_BONUS,
  STORE_CONFIG,
  getWhatsAppGroupLink,
  hasWhatsAppGroup,
} from "@/lib/store-config";

const checkoutUrl = "https://pay.cakto.com.br/eta6rkz_1453373";
const groupUrl = "https://chat.whatsapp.com/JjjcBL4iSPPFpWlp1ivEHh";
const buyer = {
  name: "Cliente Teste",
  contact: "familia@example.com",
  channel: "email" as const,
  orderReference: "PEDIDO-CAKTO-123",
  purchaseDeclared: true,
  source: "teste-bonus",
};

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("Checkout Cakto", () => {
  it("abre exatamente o checkout informado, sem simular pagamento", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    openCheckout();

    expect(STORE_CONFIG.checkoutUrl).toBe(checkoutUrl);
    expect(open).toHaveBeenCalledWith(checkoutUrl, "_blank", "noopener,noreferrer");
  });

  it("permite comprar diretamente pelo Noel sem exigir cadastro", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<NoelAssistant open onOpenChange={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: "Comprar kit completo" }));

    expect(open).toHaveBeenCalledWith(checkoutUrl, "_blank", "noopener,noreferrer");
    expect(document.body).not.toHaveTextContent(/lista VIP|pré-lançamento|pagamento aprovado/i);
  });

  it("não abre pagamento automaticamente ao receber dúvidas sobre compra ou uma negativa", () => {
    vi.useFakeTimers();
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<NoelAssistant open onOpenChange={vi.fn()} />);
    const input = screen.getByRole("textbox", { name: "Mensagem para o Noel" });

    for (const text of ["Quanto custa para comprar o kit?", "Não quero comprar agora"]) {
      fireEvent.change(input, { target: { value: text } });
      fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));
      act(() => vi.advanceTimersByTime(540));
    }
    expect(open).not.toHaveBeenCalled();
  });
});

describe("Grupo de Natal no WhatsApp", () => {
  it("usa exatamente o convite, sem telefone individual ou mensagens na URL", () => {
    expect(getWhatsAppGroupLink()).toBe(groupUrl);
    expect(hasWhatsAppGroup()).toBe(true);
    expect(STORE_CONFIG).not.toHaveProperty("whatsappNumber");
    expect(new URL(getWhatsAppGroupLink()!).search).toBe("");
    expect(STORE_CONFIG.checkoutUrl).toBe(checkoutUrl);
  });

  it("abre somente o convite do grupo pelo Noel, sem enviar dados de cadastro", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<NoelAssistant open onOpenChange={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: "Entrar no grupo" }));

    expect(open).toHaveBeenCalledWith(groupUrl, "_blank", "noopener,noreferrer");
    expect(open.mock.calls[0]?.[0]).not.toContain("text=");
  });

  it("copia o pedido somente após ação explícita para compartilhar no privado", async () => {
    const previousClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    try {
      saveBonusRequest(buyer);
      render(<ChristmasBonusForm source="teste" />);

      expect(writeText).not.toHaveBeenCalled();
      expect(screen.getByRole("link", { name: "Entrar no grupo de Natal" })).toHaveAttribute(
        "href",
        groupUrl,
      );
      expect(screen.getByRole("status")).toHaveTextContent(
        "Não publique seu código de pedido nem seus dados pessoais no grupo.",
      );
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Copiar dados para o privado" }));
      });
      expect(writeText).toHaveBeenCalledWith(expect.stringContaining(buyer.orderReference));
      expect(screen.getByRole("button", { name: "Dados copiados" })).toBeInTheDocument();
      expect(getSavedBonusRequest()?.status).toBe("pending_validation");
    } finally {
      if (previousClipboard) Object.defineProperty(navigator, "clipboard", previousClipboard);
      else Reflect.deleteProperty(navigator, "clipboard");
    }
  });
});

describe("Bônus de Natal — somente solicitações para conferência", () => {
  it("exige pedido e declaração de compra", () => {
    expect(isValidOrderReference("")).toBe(false);
    expect(isValidOrderReference("ab")).toBe(false);
    expect(isValidOrderReference("A".repeat(81))).toBe(false);
    expect(isValidOrderReference("pedido\n123")).toBe(false);
    expect(() => saveBonusRequest({ ...buyer, orderReference: "" })).toThrow(/código do pedido/);
    expect(() => saveBonusRequest({ ...buyer, purchaseDeclared: false })).toThrow(/compradores/);
    expect(getSavedBonusRequest()).toBeNull();
  });

  it("sempre salva uma solicitação pendente, nunca uma compra aprovada ou um ganhador", () => {
    const request = saveBonusRequest(buyer);

    expect(request.status).toBe("pending_validation");
    expect(getSavedBonusRequest()?.orderReference).toBe(buyer.orderReference);
    expect(CHRISTMAS_BONUS.status).toBe("preparing");
    const message = buildBonusRequestMessage(request);
    expect(message).toContain(buyer.orderReference);
    expect(message).toContain("A compra ainda precisa ser validada pela equipe.");
    expect(message).not.toMatch(/pagamento aprovado|participação confirmada|vencedor/i);
  });

  it("não aceita status de compra aprovada adulterado no armazenamento do navegador", () => {
    const request = saveBonusRequest(buyer);
    window.localStorage.setItem(
      "vila-magica:christmas-bonus:v1",
      JSON.stringify({ ...request, status: "approved" }),
    );

    expect(getSavedBonusRequest()).toBeNull();
  });

  it("não transforma antigos contatos em compradores elegíveis e preserva os dados anteriores", () => {
    saveLead({
      name: buyer.name,
      contact: buyer.contact,
      channel: buyer.channel,
      source: "cadastro-antigo",
      intent: "explorando",
      audience: "Meus filhos",
      kids: "1 criança",
      timing: "Antes do Natal",
    });
    render(<ChristmasBonusForm source="teste" />);

    expect(getSavedBonusRequest()).toBeNull();
    expect(getSavedLead()?.name).toBe(buyer.name);
    expect(screen.getByLabelText("Código do pedido da Cakto")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("bloqueia o formulário sem pedido e sem a declaração de compra", () => {
    render(<ChristmasBonusForm source="teste" />);
    fireEvent.change(screen.getByLabelText("Seu nome"), { target: { value: buyer.name } });
    fireEvent.click(screen.getByRole("button", { name: "E-mail" }));
    fireEvent.change(screen.getByLabelText("Seu melhor e-mail"), {
      target: { value: buyer.contact },
    });
    fireEvent.click(screen.getByRole("button", { name: "Solicitar validação" }));

    expect(screen.getByRole("alert")).toHaveTextContent(/código do pedido/);
    fireEvent.change(screen.getByLabelText("Código do pedido da Cakto"), {
      target: { value: buyer.orderReference },
    });
    fireEvent.click(screen.getByRole("button", { name: "Solicitar validação" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/exclusivo para quem comprou/);
    expect(getSavedBonusRequest()).toBeNull();
  });

  it("prepara os dados para envio humano e mantém a participação não confirmada", () => {
    render(<ChristmasBonusForm source="teste" />);
    fireEvent.change(screen.getByLabelText("Seu nome"), { target: { value: buyer.name } });
    fireEvent.click(screen.getByRole("button", { name: "E-mail" }));
    fireEvent.change(screen.getByLabelText("Seu melhor e-mail"), {
      target: { value: buyer.contact },
    });
    fireEvent.change(screen.getByLabelText("Código do pedido da Cakto"), {
      target: { value: buyer.orderReference },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Solicitar validação" }));

    expect(screen.getByRole("status")).toHaveTextContent("Compra ainda não validada");
    expect(screen.getByRole("status")).toHaveTextContent(/participação não está confirmada/);
    const link = screen.getByRole("link", { name: "Entrar no grupo de Natal" });
    expect(link).toHaveAttribute("href", groupUrl);
    expect(new URL(link.getAttribute("href")!).search).toBe("");
    expect(link.getAttribute("href")).not.toContain(buyer.orderReference);
    expect(screen.getByRole("status")).toHaveTextContent("sem envio automático ao grupo");
  });

  it("orienta quem ainda não comprou ao checkout oficial", () => {
    render(<ChristmasBonusForm source="teste" />);

    expect(
      screen.getByRole("link", { name: "Ainda não comprou? Comprar kit completo" }),
    ).toHaveAttribute("href", checkoutUrl);
    expect(document.body).toHaveTextContent("Sorteio em preparação");
    expect(document.body).not.toHaveTextContent(/lista VIP|pré-lançamento|inscrição confirmada/i);
  });
});
