import { useEffect, useId, useState, type FormEvent } from "react";
import { Check, ClipboardCheck, Copy, Gift, Mail, MessageCircle, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPhoneBR, isValidContact, type LeadChannel } from "@/lib/leads";
import { CHRISTMAS_BONUS, STORE_CONFIG, getWhatsAppGroupLink } from "@/lib/store-config";
import {
  BONUS_REQUEST_SAVED_EVENT,
  buildBonusRequestMessage,
  getSavedBonusRequest,
  isValidOrderReference,
  saveBonusRequest,
  type BonusRequest,
} from "@/lib/christmas-bonus";

export function ChristmasBonusForm({ source }: { source: string }) {
  const fieldId = useId();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [channel, setChannel] = useState<LeadChannel>("whatsapp");
  const [orderReference, setOrderReference] = useState("");
  const [purchaseDeclared, setPurchaseDeclared] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [request, setRequest] = useState<BonusRequest | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  useEffect(() => {
    setRequest(getSavedBonusRequest());
    const onSaved = () => setRequest(getSavedBonusRequest());
    window.addEventListener(BONUS_REQUEST_SAVED_EVENT, onSaved);
    return () => window.removeEventListener(BONUS_REQUEST_SAVED_EVENT, onSaved);
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Informe seu nome para preparar a solicitação.");
      return;
    }
    if (!isValidContact(channel, contact)) {
      setError(
        channel === "whatsapp"
          ? "Informe um WhatsApp válido com DDD."
          : "Informe um e-mail válido.",
      );
      return;
    }
    if (!isValidOrderReference(orderReference)) {
      setError("Informe o código do pedido recebido após a compra do kit.");
      return;
    }
    if (!purchaseDeclared) {
      setError("Este cadastro é exclusivo para quem comprou o kit. Confirme a declaração abaixo.");
      return;
    }
    const saved = saveBonusRequest({
      name,
      contact,
      channel,
      orderReference,
      purchaseDeclared,
      source,
    });
    setRequest(saved);
    setCopied(false);
    setCopyError(null);
    setError(null);
  };

  const copyForPrivateValidation = async () => {
    if (!request) return;
    try {
      await navigator.clipboard.writeText(buildBonusRequestMessage(request));
      setCopied(true);
      setCopyError(null);
    } catch {
      setCopyError(
        "Não foi possível copiar. Use o código do pedido ao falar com a administração em particular.",
      );
    }
  };

  if (request) {
    const href = getWhatsAppGroupLink();
    return (
      <div className="vip-form vip-success bonus-request-success" role="status">
        <span className="vip-success-badge" aria-hidden="true">
          <ClipboardCheck />
        </span>
        <h3>Pedido preparado, {request.name.split(" ")[0]}!</h3>
        <p>Entre no grupo e procure a administração em particular para conferir sua compra.</p>
        <div className="bonus-order-summary">
          <span>CÓDIGO DO PEDIDO</span>
          <strong>{request.orderReference}</strong>
          <span>Compra ainda não validada</span>
        </div>
        <p className="vip-success-note">
          Seus dados ficam preparados neste navegador, sem envio automático ao grupo. A participação
          não está confirmada: depende da validação do pagamento e do regulamento.
        </p>
        {href ? (
          <a className="vip-whatsapp" href={href} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" /> Entrar no grupo de Natal
          </a>
        ) : null}
        <Button
          type="button"
          variant="outline"
          className="vip-plan-button"
          onClick={copyForPrivateValidation}
        >
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? "Dados copiados" : "Copiar dados para o privado"}
        </Button>
        {copyError ? (
          <p className="vip-error" role="alert">
            {copyError}
          </p>
        ) : null}
        <p className="bonus-group-privacy">
          Não publique seu código de pedido nem seus dados pessoais no grupo. Compartilhe essas
          informações somente no privado com a administração.
        </p>
        <p className="bonus-preparation-note">{CHRISTMAS_BONUS.notice}</p>
        <button
          type="button"
          className="vip-again"
          onClick={() => {
            setRequest(null);
            setOrderReference("");
            setPurchaseDeclared(false);
            setCopied(false);
            setCopyError(null);
          }}
        >
          Preparar outro pedido
        </button>
      </div>
    );
  }

  return (
    <form className="vip-form bonus-request-form" onSubmit={submit} noValidate>
      <div className="vip-form-heading">
        <span className="vip-form-icon" aria-hidden="true">
          <Gift />
        </span>
        <div>
          <strong>Já comprou o kit?</strong>
          <p>Informe seu pedido para solicitar a validação.</p>
        </div>
      </div>
      <div className="vip-field">
        <label htmlFor={`${fieldId}-name`}>Seu nome</label>
        <input
          id={`${fieldId}-name`}
          className="vip-input"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={60}
          autoComplete="name"
          required
        />
      </div>
      <div className="vip-field">
        <span className="vip-label">Contato para a validação</span>
        <div className="vip-channel" role="group" aria-label="Canal de contato">
          {(["whatsapp", "email"] as const).map((option) => (
            <button
              key={option}
              type="button"
              className={channel === option ? "is-active" : ""}
              aria-pressed={channel === option}
              onClick={() => {
                setChannel(option);
                setContact("");
                setError(null);
              }}
            >
              {option === "whatsapp" ? (
                <MessageCircle aria-hidden="true" />
              ) : (
                <Mail aria-hidden="true" />
              )}
              {option === "whatsapp" ? "WhatsApp" : "E-mail"}
            </button>
          ))}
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
          value={contact}
          maxLength={channel === "whatsapp" ? 16 : 120}
          onChange={(event) =>
            setContact(
              channel === "whatsapp" ? formatPhoneBR(event.target.value) : event.target.value,
            )
          }
          required
        />
      </div>
      <div className="vip-field">
        <label htmlFor={`${fieldId}-order`}>Código do pedido da Cakto</label>
        <input
          id={`${fieldId}-order`}
          className="vip-input"
          value={orderReference}
          onChange={(event) => setOrderReference(event.target.value)}
          maxLength={80}
          autoComplete="off"
          placeholder="Código recebido após a compra"
          aria-describedby={`${fieldId}-order-help`}
          required
        />
        <p id={`${fieldId}-order-help`} className="bonus-field-help">
          Use o código no e-mail da compra. Não publique o pedido no grupo nem envie senha ou dados
          do cartão.
        </p>
      </div>
      <label className="bonus-purchase-confirmation">
        <input
          type="checkbox"
          checked={purchaseDeclared}
          onChange={(event) => setPurchaseDeclared(event.target.checked)}
          required
        />
        <span>
          Já comprei o kit e entendo que o pedido e o pagamento serão conferidos pela equipe.
        </span>
      </label>
      {error ? (
        <p className="vip-error" role="alert">
          {error}
        </p>
      ) : null}
      <Button type="submit" className="vip-submit">
        <ClipboardCheck aria-hidden="true" /> Solicitar validação
      </Button>
      <p className="vip-privacy">
        Os dados são preparados neste navegador. Para validar a compra, entre no grupo e fale com a
        administração em particular. Não publique dados pessoais no grupo. Este cadastro não
        substitui a compra.
      </p>
      <p className="bonus-preparation-note">{CHRISTMAS_BONUS.notice}</p>
      <a
        className="bonus-checkout-link"
        href={STORE_CONFIG.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ShoppingBag aria-hidden="true" /> Ainda não comprou? Comprar kit completo
      </a>
    </form>
  );
}
