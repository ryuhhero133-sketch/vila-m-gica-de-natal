import { useEffect, useId, useState, type FormEvent } from "react";
import { Check, Copy, Gift, Mail, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { STORE_CONFIG, hasWhatsApp } from "@/lib/store-config";
import {
  LEAD_SAVED_EVENT,
  formatPhoneBR,
  isValidContact,
  leadWhatsAppLink,
  openNoel,
  saveLead,
  getSavedLead,
  sendLeadToWebhook,
  type Lead,
  type LeadChannel,
} from "@/lib/leads";

type VipFormProps = {
  source: string;
  compact?: boolean;
  onSuccess?: (lead: Lead) => void;
};

const KIDS_OPTIONS = [
  "Ainda não sei",
  "1 criança",
  "2 a 3 crianças",
  "4 ou mais",
  "Só adultos",
] as const;

export function VipForm({ source, compact = false, onSuccess }: VipFormProps) {
  const fieldId = useId();
  const [name, setName] = useState("");
  const [kids, setKids] = useState<string>("Ainda não sei");
  const [channel, setChannel] = useState<LeadChannel>("whatsapp");
  const [contact, setContact] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [savedLead, setSavedLead] = useState<Lead | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSavedLead(getSavedLead());
    const handleSaved = (event: Event) => {
      const lead = (event as CustomEvent<Lead>).detail;
      if (lead) setSavedLead(lead);
    };
    window.addEventListener(LEAD_SAVED_EVENT, handleSaved);
    return () => window.removeEventListener(LEAD_SAVED_EVENT, handleSaved);
  }, []);

  const copyCoupon = async () => {
    const code = savedLead?.coupon ?? STORE_CONFIG.couponCode;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const resetForm = () => {
    setSavedLead(null);
    setName("");
    setContact("");
    setKids("Ainda não sei");
    setChannel("whatsapp");
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError("Me conta seu nome para eu preparar seu cupom.");
      return;
    }
    if (!isValidContact(channel, contact)) {
      setError(
        channel === "whatsapp"
          ? "Digite um WhatsApp válido com DDD, por exemplo (11) 99999-9999."
          : "Digite um e-mail válido, por exemplo voce@email.com.",
      );
      return;
    }

    const lead = saveLead({
      name: trimmedName,
      contact,
      channel,
      intent: "preco",
      audience: "Não informado",
      kids,
      timing: "Ainda estou planejando",
      source,
    });
    void sendLeadToWebhook(lead);
    setError(null);
    setSavedLead(lead);
    onSuccess?.(lead);
  };

  const whatsAppHref = savedLead && hasWhatsApp() ? leadWhatsAppLink(savedLead) : null;
  const firstName = savedLead?.name.split(" ")[0] ?? "";

  if (savedLead) {
    return (
      <div className={cn("vip-form", "vip-success", compact && "is-compact")} role="status">
        <span className="vip-success-badge" aria-hidden="true">
          <Check />
        </span>
        <h3>Pronto, {firstName}!</h3>
        <p>Seu cupom de lançamento está reservado.</p>

        <div className="coupon-ticket">
          <span>SEU CUPOM</span>
          <strong>{savedLead.coupon}</strong>
          <button type="button" onClick={copyCoupon}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied ? "Copiado!" : "Copiar cupom"}
          </button>
        </div>

        <p className="vip-success-note">
          {whatsAppHref
            ? "Toque abaixo para falar com o Noel e garantir sua condição de lançamento."
            : "Guarde este código: ele será aplicado no lançamento do kit. Nenhuma cobrança agora."}
        </p>

        {whatsAppHref ? (
          <a className="vip-whatsapp" href={whatsAppHref} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> Falar com o Noel no WhatsApp
          </a>
        ) : null}

        <Button type="button" variant="outline" className="vip-plan-button" onClick={openNoel}>
          <Sparkles aria-hidden="true" /> Montar meu plano de Natal
        </Button>

        <button type="button" className="vip-again" onClick={resetForm}>
          Cadastrar outro contato
        </button>
      </div>
    );
  }

  return (
    <form className={cn("vip-form", compact && "is-compact")} onSubmit={handleSubmit} noValidate>
      <div className="vip-form-heading">
        <span className="vip-form-icon" aria-hidden="true">
          <Gift />
        </span>
        <div>
          <strong>Receba o cupom de lançamento</strong>
          <p>Leva menos de 30 segundos. Sem cobrança agora.</p>
        </div>
      </div>

      <div className="vip-field">
        <label htmlFor={`${fieldId}-name`}>Seu nome</label>
        <input
          id={`${fieldId}-name`}
          className="vip-input"
          type="text"
          autoComplete="given-name"
          placeholder="Como podemos te chamar?"
          value={name}
          maxLength={60}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className="vip-field">
        <label htmlFor={`${fieldId}-kids`}>Quantas crianças vão criar com você?</label>
        <select
          id={`${fieldId}-kids`}
          className="vip-input vip-select"
          value={kids}
          onChange={(event) => setKids(event.target.value)}
        >
          {KIDS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="vip-field">
        <span className="vip-label">Onde prefere receber?</span>
        <div className="vip-channel" role="group" aria-label="Canal de contato">
          <button
            type="button"
            className={channel === "whatsapp" ? "is-active" : ""}
            aria-pressed={channel === "whatsapp"}
            onClick={() => {
              setChannel("whatsapp");
              setContact("");
              setError(null);
            }}
          >
            <MessageCircle aria-hidden="true" /> WhatsApp
          </button>
          <button
            type="button"
            className={channel === "email" ? "is-active" : ""}
            aria-pressed={channel === "email"}
            onClick={() => {
              setChannel("email");
              setContact("");
              setError(null);
            }}
          >
            <Mail aria-hidden="true" /> E-mail
          </button>
        </div>
      </div>

      <div className="vip-field">
        <label htmlFor={`${fieldId}-contact`}>
          {channel === "whatsapp" ? "Seu WhatsApp (com DDD)" : "Seu melhor e-mail"}
        </label>
        <input
          id={`${fieldId}-contact`}
          className="vip-input"
          type={channel === "whatsapp" ? "tel" : "email"}
          inputMode={channel === "whatsapp" ? "tel" : "email"}
          autoComplete={channel === "whatsapp" ? "tel" : "email"}
          placeholder={channel === "whatsapp" ? "(11) 99999-9999" : "voce@email.com"}
          value={contact}
          maxLength={channel === "whatsapp" ? 16 : 120}
          onChange={(event) =>
            setContact(
              channel === "whatsapp" ? formatPhoneBR(event.target.value) : event.target.value,
            )
          }
        />
      </div>

      {error ? (
        <p className="vip-error" role="alert">
          {error}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="vip-submit">
        Quero meu cupom de {STORE_CONFIG.couponLabel.split(" ")[0]} <Gift aria-hidden="true" />
      </Button>

      <p className="vip-privacy">
        Ao enviar, você autoriza receber o cupom e novidades da Vila. Sem spam — cancele quando
        quiser.
      </p>
    </form>
  );
}
