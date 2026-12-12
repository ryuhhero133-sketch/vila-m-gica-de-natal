/**
 * Configuração central da loja.
 *
 * `whatsappGroupUrl` é o convite do grupo. Não recebe mensagens preenchidas
 * nem dados do pedido na URL. A validação deve acontecer em particular com
 * a administração, sem publicar dados pessoais no grupo.
 *
 * `leadWebhookUrl` é opcional. Se preenchido, cada lead também é enviado em
 * JSON (POST) para esse endereço, o que permite integrar com planilhas,
 * automações ou um CRM.
 */
export const STORE_CONFIG = {
  checkoutUrl: "https://pay.cakto.com.br/eta6rkz_1453373",
  whatsappGroupUrl: "https://chat.whatsapp.com/JjjcBL4iSPPFpWlp1ivEHh",
  leadWebhookUrl: "",
} as const;

export const CHRISTMAS_BONUS = {
  sectionId: "bonus-de-natal",
  dateLabel: "25 de dezembro",
  status: "preparing",
  notice:
    "Sorteio em preparação. O bônus, o regulamento e as condições serão divulgados antes da abertura. O cadastro não confirma participação.",
} as const;

export function getWhatsAppGroupLink(): string | null {
  try {
    const url = new URL(STORE_CONFIG.whatsappGroupUrl);
    if (
      url.origin !== "https://chat.whatsapp.com" ||
      !/^\/[A-Za-z0-9_-]+$/.test(url.pathname) ||
      url.search ||
      url.hash
    ) {
      return null;
    }
    return url.href;
  } catch {
    return null;
  }
}

export const hasWhatsAppGroup = () => getWhatsAppGroupLink() !== null;

export const hasWebhook = () => STORE_CONFIG.leadWebhookUrl.trim().length > 0;
