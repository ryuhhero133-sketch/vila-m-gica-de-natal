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
  couponCode: "NATAL15",
  couponLabel: "15% extra no lançamento",
  whatsappNumber: "5581995097461",
  leadWebhookUrl: "",
} as const;

export const hasWhatsApp = () => STORE_CONFIG.whatsappNumber.replace(/\D/g, "").length >= 10;

export const hasWebhook = () => STORE_CONFIG.leadWebhookUrl.trim().length > 0;
