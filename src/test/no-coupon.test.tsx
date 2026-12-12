import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ExitOffer } from "@/components/exit-offer";
import { NoelAssistant } from "@/components/noel-assistant";
import { ChristmasBonusForm } from "@/components/christmas-bonus-form";
import { buildLeadMessage, getSavedLead, saveLead } from "@/lib/leads";
import { STORE_CONFIG } from "@/lib/store-config";

const promotion = /cupom|coupon|NATAL15|15\s*%|desconto/i;
const storageKey = "vila-magica:leads:v1";
const contact = {
  name: "Cliente Teste",
  contact: "familia@example.com",
  channel: "email" as const,
  intent: "comprar",
  audience: "Meus filhos",
  kids: "1 criança",
  timing: "Antes do Natal",
  source: "teste",
};

function choose(label: string) {
  fireEvent.click(screen.getByRole("button", { name: label }));
  act(() => vi.advanceTimersByTime(540));
}

function send(text: string) {
  fireEvent.change(screen.getByRole("textbox", { name: "Mensagem para o Noel" }), {
    target: { value: text },
  });
  fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));
  act(() => vi.advanceTimersByTime(540));
}

describe("Experiência sem cupom", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    window.sessionStorage.clear();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("salva novos contatos sem emitir um código de desconto", () => {
    const lead = saveLead(contact);

    expect(lead).not.toHaveProperty("coupon");
    expect(buildLeadMessage(lead)).not.toMatch(promotion);
    expect(getSavedLead()?.contact).toBe(contact.contact);
  });

  it("preserva contatos antigos sem incluir o cupom na mensagem do WhatsApp", () => {
    const legacyLead = { ...saveLead(contact), coupon: "NATAL15" };
    window.localStorage.setItem(storageKey, JSON.stringify([legacyLead]));

    expect(getSavedLead()?.name).toBe(contact.name);
    expect(buildLeadMessage(legacyLead)).not.toMatch(promotion);
  });

  it("prepara o pedido de comprador sem oferecer desconto ou confirmar participação", () => {
    render(<ChristmasBonusForm source="teste" />);
    expect(document.body).not.toHaveTextContent(promotion);

    fireEvent.change(screen.getByLabelText("Seu nome"), { target: { value: contact.name } });
    fireEvent.click(screen.getByRole("button", { name: "E-mail" }));
    fireEvent.change(screen.getByLabelText("Seu melhor e-mail"), {
      target: { value: contact.contact },
    });
    fireEvent.change(screen.getByLabelText("Código do pedido"), {
      target: { value: "PEDIDO-TESTE-123" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Solicitar validação" }));

    expect(screen.getByText("Compra ainda não validada")).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(promotion);
    const link = screen.getByRole("link", { name: "Entrar no grupo de Natal" });
    expect(link).toHaveAttribute("href", STORE_CONFIG.whatsappGroupUrl);
    expect(new URL(link.getAttribute("href")!).search).toBe("");
  });

  it("não reexibe o código quando um visitante com cadastro antigo volta ao formulário", () => {
    const legacyLead = { ...saveLead(contact), coupon: "NATAL15" };
    window.localStorage.setItem(storageKey, JSON.stringify([legacyLead]));
    render(<ChristmasBonusForm source="teste" />);

    expect(screen.getByLabelText("Código do pedido")).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(promotion);
    expect(screen.queryByRole("button", { name: /copiar/i })).not.toBeInTheDocument();
  });

  it("mostra a super oferta na resposta sobre preço do Noel, sem cupom", () => {
    render(<NoelAssistant open onOpenChange={vi.fn()} />);
    expect(document.body).not.toHaveTextContent(promotion);

    choose("Quanto custa?");

    expect(screen.getByText(/O kit completo está em super oferta/)).toBeInTheDocument();
    expect(document.body).toHaveTextContent("R$ 12,99");
    expect(document.body).not.toHaveTextContent(/cakto/i);
    expect(document.body).not.toHaveTextContent(promotion);
  });

  it("conclui a conversa e baixa o plano personalizado sem cupom", () => {
    let downloadedText = "";
    const OriginalBlob = globalThis.Blob;
    const OriginalURL = globalThis.URL;
    const createObjectURL = vi.fn(() => "blob:plano-de-natal");
    const revokeObjectURL = vi.fn();
    vi.stubGlobal(
      "Blob",
      class extends OriginalBlob {
        constructor(parts: BlobPart[] = [], options?: BlobPropertyBag) {
          super(parts, options);
          downloadedText = parts.join("");
        }
      },
    );
    vi.stubGlobal(
      "URL",
      class extends OriginalURL {
        static override createObjectURL = createObjectURL;
        static override revokeObjectURL = revokeObjectURL;
      },
    );
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    render(<NoelAssistant open onOpenChange={vi.fn()} />);

    choose("Montar meu plano");
    choose("Meus filhos");
    choose("1 criança");
    choose("Antes do Natal");
    send(contact.name);
    choose("E-mail");
    send(contact.contact);

    expect(screen.getByText(/Seu cadastro foi salvo/)).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(promotion);
    expect(screen.queryByRole("button", { name: /copiar/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Baixar meu plano" }));
    expect(downloadedText).toContain("Seu Plano de Natal em família");
    expect(downloadedText).not.toMatch(promotion);
    expect(revokeObjectURL).toHaveBeenCalledWith("blob:plano-de-natal");
  });

  it("mantém o popup de contato sem prometer um desconto", () => {
    render(<ExitOffer enabled />);
    act(() => vi.advanceTimersByTime(52000));

    expect(
      screen.getByRole("dialog", { name: "Leve a Vila Mágica com você." }),
    ).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(promotion);
  });
});
