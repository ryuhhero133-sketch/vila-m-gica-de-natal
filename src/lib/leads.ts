import { STORE_CONFIG, hasWebhook } from "./store-config";

export type LeadChannel = "whatsapp" | "email";
export type LeadTemperature = "quente" | "morno" | "frio";

export interface LeadAnswers {
  /** comprar = intenção explícita, preco = pesquisando valor, explorando = descobrindo */
  intent: string;
  audience: string;
  kids: string;
  timing: string;
}

export interface Lead extends LeadAnswers {
  id: string;
  name: string;
  contact: string;
  channel: LeadChannel;
  score: number;
  temperature: LeadTemperature;
  source: string;
  coupon: string;
  createdAt: string;
}

const LEADS_KEY = "vila-magica:leads:v1";
const MAX_LEADS = 120;

export const LEAD_SAVED_EVENT = "vila-magica:lead-saved";
export const OPEN_NOEL_EVENT = "vila-magica:open-noel";

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function formatPhoneBR(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function isValidWhatsApp(value: string): boolean {
  const digits = onlyDigits(value);
  return digits.length >= 10 && digits.length <= 13;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isValidContact(channel: LeadChannel, value: string): boolean {
  return channel === "whatsapp" ? isValidWhatsApp(value) : isValidEmail(value);
}

/**
 * Pontua a lead de 0 a 10 combinando intenção declarada, tamanho da família e
 * urgência. Leads "quentes" demonstraram intenção de compra e prazo real.
 */
export function scoreLead(answers: LeadAnswers): { score: number; temperature: LeadTemperature } {
  let score = 0;

  if (answers.intent === "comprar") score += 3;
  else if (answers.intent === "preco") score += 2;
  else score += 1;

  switch (answers.timing) {
    case "Antes do Natal":
      score += 3;
      break;
    case "Na véspera":
      score += 2;
      break;
    case "Entre o Natal e o Ano Novo":
      score += 1;
      break;
    default:
      score += 0;
  }

  switch (answers.kids) {
    case "4 ou mais":
      score += 2;
      break;
    case "2 a 3 crianças":
      score += 2;
      break;
    case "1 criança":
      score += 1;
      break;
    default:
      score += 1;
  }

  if (answers.audience === "Toda a família") score += 1;

  const capped = Math.min(10, score);
  const temperature: LeadTemperature = capped >= 6 ? "quente" : capped >= 4 ? "morno" : "frio";
  return { score: capped, temperature };
}

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function createId(): string {
  const uuid = globalThis.crypto?.randomUUID?.();
  return uuid ?? `lead-${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
}

export function getLeads(): Lead[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(LEADS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isLead);
  } catch {
    return [];
  }
}

function isLead(value: unknown): value is Lead {
  if (value === null || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate["id"] === "string" &&
    typeof candidate["name"] === "string" &&
    typeof candidate["contact"] === "string" &&
    typeof candidate["createdAt"] === "string"
  );
}

export function getSavedLead(): Lead | null {
  const leads = getLeads();
  return leads.length > 0 ? (leads[leads.length - 1] ?? null) : null;
}

export interface SaveLeadInput extends LeadAnswers {
  name: string;
  contact: string;
  channel: LeadChannel;
  source: string;
}

export function saveLead(input: SaveLeadInput): Lead {
  const { score, temperature } = scoreLead(input);
  const lead: Lead = {
    ...input,
    contact:
      input.channel === "whatsapp" ? onlyDigits(input.contact) : input.contact.trim().toLowerCase(),
    id: createId(),
    score,
    temperature,
    coupon: STORE_CONFIG.couponCode,
    createdAt: new Date().toISOString(),
  };

  if (!canUseStorage()) return lead;

  try {
    const leads = getLeads().filter((item) => {
      const sameContact = item.channel === lead.channel && item.contact === lead.contact;
      return !sameContact;
    });
    leads.push(lead);
    window.localStorage.setItem(LEADS_KEY, JSON.stringify(leads.slice(-MAX_LEADS)));
  } catch {
    // Armazenamento indisponível: a experiência segue normalmente.
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<Lead>(LEAD_SAVED_EVENT, { detail: lead }));
  }

  return lead;
}

export function openNoel(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_NOEL_EVENT));
}

export function buildLeadMessage(lead: Lead): string {
  return [
    "🎄 *Novo lead — Vila Mágica de Natal*",
    "",
    `*Nome:* ${lead.name}`,
    `*Contato:* ${lead.contact}`,
    `*Canal:* ${lead.channel === "whatsapp" ? "WhatsApp" : "E-mail"}`,
    `*Presente para:* ${lead.audience}`,
    `*Crianças:* ${lead.kids}`,
    `*Quando vai montar:* ${lead.timing}`,
    `*Temperatura:* ${lead.temperature} (${lead.score}/10)`,
    `*Cupom:* ${lead.coupon}`,
    `*Origem:* ${lead.source}`,
  ].join("\n");
}

export function whatsappLink(message?: string): string | null {
  const digits = onlyDigits(STORE_CONFIG.whatsappNumber);
  if (digits.length < 10) return null;
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function leadWhatsAppLink(lead: Lead): string | null {
  return whatsappLink(buildLeadMessage(lead));
}

/** Envia a lead para um webhook configurado. Nunca lança erros. */
export async function sendLeadToWebhook(lead: Lead): Promise<boolean> {
  if (!hasWebhook() || typeof window === "undefined") return false;
  try {
    const response = await fetch(STORE_CONFIG.leadWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      keepalive: true,
    });
    return response.ok;
  } catch {
    return false;
  }
}

export function clearLeads(): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.removeItem(LEADS_KEY);
  } catch {
    // silencioso
  }
}
