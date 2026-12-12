/**
 * Configuração central da loja.
 *
 * Para ativar o atendimento e o envio de leads pelo WhatsApp, preencha
 * `whatsappNumber` com o número da loja no formato internacional, somente
 * dígitos. Exemplo: "5511999999999" (55 = Brasil, 11 = DDD, 9 + número).
 *
 * `leadWebhookUrl` é opcional. Se preenchido, cada lead também é enviado em
 * JSON (POST) para esse endereço, o que permite integrar com planilhas,
 * automações ou um CRM.
 */
export const STORE_CONFIG = {
  checkoutUrl: "https://pay.cakto.com.br/eta6rkz_1453373",
  whatsappNumber: "5581995097461",
  leadWebhookUrl: "",
} as const;

export const CHRISTMAS_BONUS = {
  sectionId: "bonus-de-natal",
  dateLabel: "25 de dezembro",
  status: "preparing",
  notice:
    "Sorteio em preparação. O bônus, o regulamento e as condições serão divulgados antes da abertura. O cadastro não confirma participação.",
} as const;

export const hasWhatsApp = () => STORE_CONFIG.whatsappNumber.replace(/\D/g, "").length >= 10;

export const hasWebhook = () => STORE_CONFIG.leadWebhookUrl.trim().length > 0;
