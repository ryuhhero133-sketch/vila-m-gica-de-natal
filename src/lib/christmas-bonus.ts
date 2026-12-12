import { isValidContact, onlyDigits, whatsappLink, type LeadChannel } from "@/lib/leads";
import { CHRISTMAS_BONUS } from "@/lib/store-config";

export type BonusRequest = {
  id: string;
  name: string;
  contact: string;
  channel: LeadChannel;
  orderReference: string;
  purchaseDeclared: true;
  status: "pending_validation";
  source: string;
  createdAt: string;
};

type BonusRequestInput = {
  name: string;
  contact: string;
  channel: LeadChannel;
  orderReference: string;
  purchaseDeclared: boolean;
  source: string;
};

const STORAGE_KEY = "vila-magica:christmas-bonus:v1";
export const BONUS_REQUEST_SAVED_EVENT = "vila-magica:bonus-request-saved";

export function isValidOrderReference(value: string): boolean {
  const reference = value.trim();
  return reference.length >= 3 && reference.length <= 80 && !/[\r\n]/.test(reference);
}

export function getSavedBonusRequest(): BonusRequest | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const request = value as Record<string, unknown>;
    if (
      typeof request["id"] !== "string" ||
      typeof request["name"] !== "string" ||
      typeof request["contact"] !== "string" ||
      (request["channel"] !== "email" && request["channel"] !== "whatsapp") ||
      typeof request["orderReference"] !== "string" ||
      !isValidOrderReference(request["orderReference"]) ||
      request["purchaseDeclared"] !== true ||
      request["status"] !== "pending_validation" ||
      typeof request["source"] !== "string" ||
      typeof request["createdAt"] !== "string"
    ) {
      return null;
    }
    return value as BonusRequest;
  } catch {
    return null;
  }
}

/**
 * Prepara uma solicitação, não uma inscrição confirmada.
 * O navegador não verifica pagamento na Cakto nem confirma elegibilidade.
 * A equipe precisa conferir a compra e as regras antes de confirmar participação.
 */
export function saveBonusRequest(input: BonusRequestInput): BonusRequest {
  if (input.name.trim().length < 2) throw new Error("Informe seu nome.");
  if (!isValidContact(input.channel, input.contact)) throw new Error("Informe um contato válido.");
  if (!isValidOrderReference(input.orderReference)) throw new Error("Informe o código do pedido.");
  if (!input.purchaseDeclared) throw new Error("Este cadastro é exclusivo para compradores.");

  const request: BonusRequest = {
    id: globalThis.crypto?.randomUUID?.() ?? `bonus-${Date.now()}`,
    name: input.name.trim(),
    contact:
      input.channel === "whatsapp" ? onlyDigits(input.contact) : input.contact.trim().toLowerCase(),
    channel: input.channel,
    orderReference: input.orderReference.trim(),
    purchaseDeclared: true,
    status: "pending_validation",
    source: input.source,
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(request));
    } catch {
      // A mensagem para validação continua disponível sem armazenamento local.
    }
    window.dispatchEvent(new CustomEvent(BONUS_REQUEST_SAVED_EVENT, { detail: request }));
  }
  return request;
}

export function buildBonusRequestMessage(request: BonusRequest): string {
  return [
    "🎄 *Bônus de Natal — solicitação para validação*",
    "",
    `*Nome:* ${request.name}`,
    `*Contato:* ${request.contact}`,
    `*Código do pedido:* ${request.orderReference}`,
    `*Origem:* ${request.source}`,
    "",
    `Comprei o kit e quero informações sobre o sorteio previsto para ${CHRISTMAS_BONUS.dateLabel}.`,
    "A compra ainda precisa ser validada pela equipe.",
    "Sei que minha participação depende da confirmação do pagamento e do regulamento.",
  ].join("\n");
}

export function bonusRequestWhatsAppLink(request: BonusRequest): string | null {
  return whatsappLink(buildBonusRequestMessage(request));
}
