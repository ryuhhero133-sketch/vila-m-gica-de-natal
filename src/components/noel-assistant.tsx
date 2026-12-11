import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy, Download, MessageCircle, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STORE_CONFIG, hasWhatsApp } from "@/lib/store-config";
import {
  OPEN_NOEL_EVENT,
  isValidContact,
  leadWhatsAppLink,
  saveLead,
  sendLeadToWebhook,
  whatsappLink,
  type Lead,
  type LeadChannel,
} from "@/lib/leads";

type Step = "intro" | "audience" | "kids" | "timing" | "name" | "channel" | "contact" | "done";

type Plan = {
  title: string;
  items: string[];
};

type Message = {
  id: number;
  from: "bot" | "user";
  text: string;
  plan?: Plan;
};

type Profile = {
  intent: string;
  audience: string;
  kids: string;
  timing: string;
  name: string;
  channel: LeadChannel;
  contact: string;
};

type NoelAssistantProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hideLauncher?: boolean;
};

const GREETING =
  "Ho, ho, ho! 🎅 Eu sou o Noel, seu consultor natalino. Posso te contar o que vem no kit, tirar dúvidas e reservar seu cupom de 15% do lançamento. Por onde começamos?";

const PRICE_ANSWER = `O kit está em pré-lançamento nesta temporada. Quem entra na lista VIP garante ${STORE_CONFIG.couponLabel} e recebe o valor final antes de todo mundo. Sem cobrança agora — só o cupom reservado. 🎁`;

const FAQS: Array<{ keys: string[]; answer: string }> = [
  {
    keys: ["preco", "preço", "quanto", "custa", "valor", "investimento"],
    answer: PRICE_ANSWER,
  },
  {
    keys: ["fisico", "físico", "pdf", "digital", "recebo", "correio", "entrega"],
    answer:
      "É 100% digital: você recebe os arquivos em PDF para imprimir em casa e montar quantas vezes quiser. Nenhum item físico é enviado pelos Correios. 📄",
  },
  {
    keys: ["impressora", "imprimir", "papel", "a4", "grafica", "gráfica"],
    answer:
      "Funciona em impressora comum, em folha A4. A impressão colorida deixa os detalhes mais bonitos; papel 180g dá mais firmeza às casinhas. Você também pode imprimir em uma gráfica. 🖨️",
  },
  {
    keys: ["idade", "crianca", "criança", "filho", "anos", "sozinha"],
    answer:
      "A vila encanta dos pequenos aos avós. Para recortar e montar, a recomendação é a partir de 4 anos, sempre com um adulto por perto por causa da tesoura. ✂️",
  },
  {
    keys: ["vem", "inclui", "conteudo", "conteúdo", "kit", "itens", "dentro"],
    answer:
      "Dentro da Vila Mágica vêm: casinhas para montar, personagens natalinos, cartinhas do Polo Norte, missões de bondade, atividades para recortar e um guia de montagem passo a passo. 🎄",
  },
  {
    keys: ["comprar", "compra", "pagar", "pagamento", "pix", "cartao", "cartão", "boleto"],
    answer:
      "A compra abre no lançamento. Agora você pode reservar seu cupom na lista VIP: sem cobrança, sem compromisso. Quem está na lista recebe o link de compra primeiro e com 15% extra. 💳",
  },
  {
    keys: ["garantia", "reembolso", "devolucao", "devolução", "risco", "seguro"],
    answer:
      "A compra será segura e com garantia de 7 dias, como prevê o Código de Defesa do Consumidor. Se o kit não fizer sentido para a sua família, você pode pedir o reembolso. ✅",
  },
  {
    keys: ["humano", "atendente", "pessoa", "whatsapp", "zap", "contato", "falar"],
    answer: hasWhatsApp()
      ? "Claro! Toque em “Falar no WhatsApp” que nosso atendimento humano continua a conversa com você. 💬"
      : "O atendimento humano entra no ar junto com a loja. Por aqui eu consigo responder sobre o kit, o lançamento e o cupom — e você pode deixar seu contato na lista VIP para ser avisado. 💬",
  },
  {
    keys: ["tempo", "demora", "montar", "horas", "quanto tempo"],
    answer:
      "A primeira montagem leva de 40 minutos a 1 hora e meia, dependendo de quantas casinhas vocês escolherem. Depois, a brincadeira rende tardes inteiras. ⏰",
  },
];

const EMPTY_PROFILE: Profile = {
  intent: "explorando",
  audience: "",
  kids: "",
  timing: "",
  name: "",
  channel: "whatsapp",
  contact: "",
};

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function createPlan(audience: string, kids: string, timing: string): Plan {
  const audienceLine =
    audience === "Vou presentear alguém"
      ? "Escolha uma casinha e um personagem para presentear — e escreva um cartão do Polo Norte junto."
      : audience === "Toda a família"
        ? "Convide avós, tios e primos: cada pessoa monta uma peça e a vila vira uma criação coletiva."
        : "Reserve um canto da mesa e deixe as crianças escolherem as casinhas que vão montar.";

  const kidsLine =
    kids === "4 ou mais"
      ? "Divida em duplas: cada dupla monta uma casinha e inventa uma história para os personagens."
      : kids === "2 a 3 crianças"
        ? "Separe uma casinha para cada criança e deixem os personagens circular entre as histórias."
        : kids === "1 criança"
          ? "Deixe a criança liderar a montagem e escolha junto qual personagem abre a história."
          : "Monte a vila como uma atividade de família — vale convidar os adultos para recortar também.";

  const timingLine =
    timing === "Antes do Natal"
      ? "Comece esta semana: imprima, recorte e monte com calma, sem correria na véspera."
      : timing === "Na véspera"
        ? "Imprima com antecedência e deixe os recortes prontos. Na véspera, é só montar e brincar."
        : timing === "Entre o Natal e o Ano Novo"
          ? "Use os dias entre as festas: a vila vira o programa favorito das férias."
          : "Escolha uma tarde livre, imprima as folhas e transforme a montagem em um ritual de fim de ano.";

  return {
    title: "Seu Plano de Natal em família",
    items: [
      audienceLine,
      kidsLine,
      timingLine,
      "Feche a tarde com uma cartinha do Polo Norte — é o detalhe que vira tradição.",
    ],
  };
}

function findFaq(text: string): string | null {
  const normalized = normalize(text);
  for (const faq of FAQS) {
    if (faq.keys.some((key) => normalized.includes(normalize(key)))) return faq.answer;
  }
  return null;
}

function matchChoice(text: string, step: Step): string | null {
  const t = normalize(text);

  if (step === "audience") {
    if (/(sobrinh|entedad|prim)/.test(t)) return "Sobrinhos e enteados";
    if (/(filho|filha|crianca)/.test(t)) return "Meus filhos";
    if (/(familia|todos|avos|tios)/.test(t)) return "Toda a família";
    if (/(presente|presentear|alguem)/.test(t)) return "Vou presentear alguém";
    return null;
  }

  if (step === "kids") {
    if (/(nenhuma|sem crianca|so adulto|adultos)/.test(t)) return "Só adultos";
    if (/(4|quatro|cinco|seis|mais|muit)/.test(t)) return "4 ou mais";
    if (/(2|3|dois|duas|tres)/.test(t)) return "2 a 3 crianças";
    if (/\b(1|um|uma)\b/.test(t)) return "1 criança";
    return null;
  }

  if (step === "timing") {
    if (/(vespera|dia 24)/.test(t)) return "Na véspera";
    if (/(antes|semana|dezembro|preparar)/.test(t)) return "Antes do Natal";
    if (/(depois|ano novo|entre)/.test(t)) return "Entre o Natal e o Ano Novo";
    if (/(planej|nao sei|talvez|decidir)/.test(t)) return "Ainda estou planejando";
    return null;
  }

  if (step === "channel") {
    if (/(whats|zap|telefone|celular)/.test(t)) return "WhatsApp";
    if (/(email|e-mail|mail)/.test(t)) return "E-mail";
    return null;
  }

  if (step === "intro" || step === "done") {
    if (/(garantir|comprar|reservar|quero o kit|cupom)/.test(t)) return "Quero garantir o kit";
    if (/(preco|custa|valor|quanto)/.test(t)) return "Quanto custa?";
    if (/(fisico|pdf|digital|correio)/.test(t)) return "É físico?";
    if (/(vem no kit|inclui|conteudo|dentro)/.test(t)) return "O que vem no kit?";
    if (/(humano|atendente|pessoa|whatsapp|zap)/.test(t)) return "Falar com um atendente";
  }

  return null;
}

export function NoelAssistant({ open, onOpenChange, hideLauncher = false }: NoelAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState<Step>("intro");
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [savedLead, setSavedLead] = useState<Lead | null>(null);
  const [couponCopied, setCouponCopied] = useState(false);

  const idRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const nextId = () => {
    idRef.current += 1;
    return idRef.current;
  };

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const scheduleBot = (texts: string[], nextStep: Step, nextPlan?: Plan) => {
    clearTimer();
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      const nextMessages: Message[] = texts.map((text, index) => ({
        id: nextId(),
        from: "bot",
        text,
        ...(nextPlan && index === texts.length - 1 ? { plan: nextPlan } : {}),
      }));
      setMessages((previous) => [...previous, ...nextMessages]);
      if (nextPlan) setPlan(nextPlan);
      setStep(nextStep);
      setTyping(false);
      timerRef.current = null;
    }, 540);
  };

  const appendUser = (text: string) => {
    setMessages((previous) => [...previous, { id: nextId(), from: "user" as const, text }]);
  };

  useEffect(() => {
    if (open && messages.length === 0) {
      idRef.current += 1;
      setMessages([{ id: idRef.current, from: "bot", text: GREETING }]);
    }
  }, [open, messages.length]);

  useEffect(() => {
    const node = bodyRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    const handler = () => onOpenChange(true);
    window.addEventListener(OPEN_NOEL_EVENT, handler);
    return () => window.removeEventListener(OPEN_NOEL_EVENT, handler);
  }, [onOpenChange]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const resetConversation = () => {
    clearTimer();
    setTyping(false);
    setMessages([{ id: nextId(), from: "bot", text: GREETING }]);
    setStep("intro");
    setInput("");
    setProfile(EMPTY_PROFILE);
    setPlan(null);
    setSavedLead(null);
    setCouponCopied(false);
  };

  const finishLead = (contact: string) => {
    const lead = saveLead({
      name: profile.name,
      contact,
      channel: profile.channel,
      intent: profile.intent,
      audience: profile.audience || "Não informado",
      kids: profile.kids || "Não informado",
      timing: profile.timing || "Ainda estou planejando",
      source: "agente-noel",
    });
    void sendLeadToWebhook(lead);
    setSavedLead(lead);

    const successTexts = [
      `Pronto, ${profile.name}! Seu cupom *${lead.coupon}* está reservado. 🎁`,
      `Seu plano de Natal já está anotado. Quando o kit abrir, você recebe o aviso antes de todo mundo — e o cupom garante ${STORE_CONFIG.couponLabel}.`,
      hasWhatsApp()
        ? "Se quiser falar agora com o atendimento, toque em “Falar no WhatsApp”. Vou adorar continuar essa conversa! ❄️"
        : "Guarde este código com carinho. Nos vemos no lançamento! ❄️",
    ];
    scheduleBot(successTexts, "done");
  };

  const copyCoupon = async () => {
    const code = savedLead?.coupon ?? STORE_CONFIG.couponCode;
    try {
      await navigator.clipboard.writeText(code);
      setCouponCopied(true);
      window.setTimeout(() => setCouponCopied(false), 2500);
      scheduleBot([`Cupom *${code}* copiado! Cole na hora da compra. ❄️`], "done");
    } catch {
      scheduleBot([`Seu cupom é *${code}*. Toque e segure para copiar. ❄️`], "done");
    }
  };

  const downloadPlan = () => {
    if (!plan) return;
    const content = [
      "VILA MÁGICA DE NATAL",
      plan.title,
      "",
      ...plan.items.map((item) => `- ${item}`),
      "",
      `Cupom de lançamento: ${savedLead?.coupon ?? STORE_CONFIG.couponCode}`,
      "Feito para criar memórias em família.",
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "plano-de-natal-vila-magica.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    scheduleBot(
      ["Plano de Natal salvo nos seus downloads! 📄 Leve ele para a mesa na hora de montar. ❄️"],
      "done",
    );
  };

  const handleContactSubmit = (contact: string) => {
    if (!isValidContact(profile.channel, contact)) {
      scheduleBot(
        [
          profile.channel === "whatsapp"
            ? "Esse WhatsApp não parece completo. Me manda com DDD, por exemplo (11) 99999-9999? 📱"
            : "Esse e-mail não parece válido. Pode digitar novamente? Exemplo: voce@email.com ✉️",
        ],
        step,
      );
      return;
    }
    const normalizedContact =
      profile.channel === "whatsapp" ? contact.replace(/\D/g, "") : contact.trim().toLowerCase();
    setProfile((previous) => ({ ...previous, contact: normalizedContact }));
    finishLead(normalizedContact);
  };

  const applyChoice = (label: string) => {
    if (step === "audience") {
      setProfile((previous) => ({ ...previous, audience: label }));
      scheduleBot(
        ["Que delícia! 🎄 Agora me conta: quantas crianças vão participar da montagem?"],
        "kids",
      );
      return;
    }

    if (step === "kids") {
      setProfile((previous) => ({ ...previous, kids: label }));
      scheduleBot(["E quando você pretende montar a vila?"], "timing");
      return;
    }

    if (step === "timing") {
      const nextPlan = createPlan(profile.audience, profile.kids, label);
      setProfile((previous) => ({ ...previous, timing: label }));
      scheduleBot(
        [
          "Perfeito! Já sei qual plano combina com vocês. Olha só:",
          "Para eu salvar seu plano e reservar o cupom de 15%, como posso te chamar?",
        ],
        "name",
        nextPlan,
      );
      return;
    }

    if (step === "channel") {
      const channel: LeadChannel = label === "E-mail" ? "email" : "whatsapp";
      setProfile((previous) => ({ ...previous, channel }));
      scheduleBot(
        [
          channel === "whatsapp"
            ? "Show! Qual é o seu WhatsApp? Me manda com DDD. 📱"
            : "Show! Qual é o seu melhor e-mail? ✉️",
        ],
        "contact",
      );
      return;
    }

    if (step === "done") {
      if (label === "Copiar meu cupom") {
        void copyCoupon();
        return;
      }
      if (label === "Baixar meu plano") {
        downloadPlan();
        return;
      }
      if (label === "Falar no WhatsApp") {
        const href = savedLead ? leadWhatsAppLink(savedLead) : whatsappLink();
        if (href) window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      if (label === "Ver o kit completo") {
        onOpenChange(false);
        window.setTimeout(() => {
          document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" });
        }, 180);
        return;
      }
    }

    if (label === "Quero garantir o kit") {
      setProfile((previous) => ({ ...previous, intent: "comprar" }));
      scheduleBot(
        ["Ótima escolha! 🎁 Para eu preparar seu plano, me conta: para quem é a vila deste ano?"],
        "audience",
      );
      return;
    }

    if (label === "Quanto custa?") {
      setProfile((previous) => ({ ...previous, intent: "preco" }));
      scheduleBot(
        [
          PRICE_ANSWER,
          "Se quiser, já reservo seu cupom enquanto o valor final é fechado. Toque em “Quero garantir o kit”.",
        ],
        "intro",
      );
      return;
    }

    if (label === "O que vem no kit?" || label === "É físico?") {
      const answer = findFaq(label);
      if (answer) scheduleBot([answer], "intro");
      return;
    }

    if (label === "Falar com um atendente") {
      const href = whatsappLink();
      if (href) {
        window.open(href, "_blank", "noopener,noreferrer");
        scheduleBot(
          ["Abri o WhatsApp para você. Se a janela não abrir, é só tocar no número da loja. 💬"],
          step,
        );
      } else {
        scheduleBot(
          [
            "O atendimento humano ainda está sendo preparado. Enquanto isso, eu consigo te ajudar por aqui — e você pode reservar seu cupom na lista VIP. 🎅",
          ],
          step,
        );
      }
      return;
    }

    scheduleBot(["Escolha uma das opções abaixo para eu continuar te ajudando. 👇"], step);
  };

  const handleChoice = (label: string) => {
    if (typing) return;
    appendUser(label);
    applyChoice(label);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (typing) return;
    const text = input.trim();
    if (!text) return;
    appendUser(text);
    setInput("");

    if (step === "name") {
      const cleaned = text
        .replace(/^(meu nome (é|e)|sou (o|a)|pode me chamar de|me chama de|aqui (é|e))\s+/i, "")
        .trim()
        .slice(0, 60);
      if (cleaned.length < 2) {
        scheduleBot(["Me conta seu primeiro nome para eu preparar seu cupom. ✨"], "name");
        return;
      }
      setProfile((previous) => ({ ...previous, name: cleaned }));
      scheduleBot(
        [
          `Prazer, ${cleaned}! 🎅 Agora me diz como prefere receber o aviso do lançamento e o cupom:`,
        ],
        "channel",
      );
      return;
    }

    if (step === "contact") {
      handleContactSubmit(text);
      return;
    }

    const matched = matchChoice(text, step);
    if (matched) {
      applyChoice(matched);
      return;
    }

    if (/(quero (comprar|garantir|reservar)|quero o kit)/.test(normalize(text))) {
      applyChoice("Quero garantir o kit");
      return;
    }

    const faqAnswer = findFaq(text);
    if (faqAnswer) {
      scheduleBot([faqAnswer], step);
      return;
    }

    scheduleBot(
      [
        "Boa pergunta! Para eu não te dar uma resposta incompleta, escolha uma das opções abaixo — ou fale com a gente na lista VIP. 🎁",
      ],
      step,
    );
  };

  const firstName = profile.name.split(" ")[0] ?? "";

  const options: string[] = (() => {
    switch (step) {
      case "audience":
        return ["Meus filhos", "Sobrinhos e enteados", "Toda a família", "Vou presentear alguém"];
      case "kids":
        return ["1 criança", "2 a 3 crianças", "4 ou mais", "Só adultos"];
      case "timing":
        return [
          "Antes do Natal",
          "Na véspera",
          "Entre o Natal e o Ano Novo",
          "Ainda estou planejando",
        ];
      case "channel":
        return ["WhatsApp", "E-mail"];
      case "done":
        return [
          "Copiar meu cupom",
          ...(plan ? ["Baixar meu plano"] : []),
          ...(hasWhatsApp() ? ["Falar no WhatsApp"] : []),
          "Ver o kit completo",
        ];
      case "name":
      case "contact":
        return [];
      default:
        return [
          "Quero garantir o kit",
          "Quanto custa?",
          "O que vem no kit?",
          "É físico?",
          ...(hasWhatsApp() ? ["Falar com um atendente"] : []),
        ];
    }
  })();

  const placeholder =
    step === "name"
      ? "Seu primeiro nome..."
      : step === "contact"
        ? profile.channel === "whatsapp"
          ? "WhatsApp com DDD..."
          : "Seu melhor e-mail..."
        : "Digite sua dúvida...";

  return (
    <>
      {!hideLauncher ? (
        <div className="chat-launcher" data-noel-open={open ? "true" : "false"}>
          {!open && <span className="chat-label">Atendimento do Noel 🎅</span>}
          <Button
            className="noel-launcher-button"
            aria-label={open ? "Fechar atendimento do Noel" : "Abrir atendimento do Noel"}
            aria-expanded={open}
            onClick={() => onOpenChange(!open)}
          >
            {open ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
          </Button>
        </div>
      ) : null}

      {open ? (
        <aside className="chat-panel noel-panel" aria-label="Atendimento do Noel">
          <div className="chat-head noel-head">
            <div className="noel-identity">
              <span className="noel-avatar" aria-hidden="true">
                🎅
              </span>
              <div>
                <strong>Noel, seu consultor</strong>
                <p>
                  <span className="noel-online" aria-hidden="true" /> Online agora · resposta na
                  hora
                </p>
              </div>
            </div>
            <div className="noel-head-actions">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Recomeçar conversa"
                onClick={resetConversation}
              >
                <RotateCcw aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Fechar conversa"
                onClick={() => onOpenChange(false)}
              >
                <X aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="chat-body noel-body" ref={bodyRef} aria-live="polite">
            {messages.map((message) => (
              <div className={`noel-message from-${message.from}`} key={message.id}>
                {message.from === "bot" ? (
                  <span className="noel-message-avatar" aria-hidden="true">
                    🎅
                  </span>
                ) : null}
                <div className="noel-bubble">
                  {message.text ? <p>{message.text}</p> : null}
                  {message.plan ? (
                    <div className="noel-plan">
                      <strong>
                        <Sparkles aria-hidden="true" /> {message.plan.title}
                      </strong>
                      <ul>
                        {message.plan.items.map((item) => (
                          <li key={item}>
                            <Check aria-hidden="true" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}

            {typing ? (
              <div className="noel-typing" aria-label="Noel está digitando">
                <i />
                <i />
                <i />
              </div>
            ) : null}

            {!typing && options.length > 0 ? (
              <div className="chat-options noel-options">
                {options.map((option) => (
                  <button key={option} type="button" onClick={() => handleChoice(option)}>
                    {option === "Copiar meu cupom" && couponCopied ? "Copiado!" : option}
                    {option === "Copiar meu cupom" ? <Copy aria-hidden="true" /> : null}
                    {option === "Baixar meu plano" ? <Download aria-hidden="true" /> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <form className="noel-input" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={placeholder}
              aria-label="Mensagem para o Noel"
              maxLength={160}
            />
            <Button type="submit" size="icon" aria-label="Enviar mensagem">
              <Send aria-hidden="true" />
            </Button>
          </form>

          <div className="noel-foot">
            <span>
              {firstName ? `Conversando com ${firstName}` : "Atendimento automático · Vila Mágica"}
            </span>
            <strong>{savedLead?.coupon ?? STORE_CONFIG.couponCode}</strong>
          </div>
        </aside>
      ) : null}
    </>
  );
}
