import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  Download,
  Gift,
  Heart,
  House,
  ListChecks,
  Mail,
  MessageCircle,
  Pause,
  Play,
  Printer,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  TreePine,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import characters from "@/assets/personagens-natal.png";
import village from "@/assets/vila-natalina.jpg";
import family from "@/assets/familia-natal.jpg";
import familiaCriando from "@/assets/familia-criando.jpg";
import familiaVila from "@/assets/familia-vila.jpg";
import kitCompleto from "@/assets/kit-completo.jpg";
import iconePdf from "@/assets/icone-pdf.png";
import iconeFolhas from "@/assets/icone-folhas.png";
import iconeFamilia from "@/assets/icone-familia.png";
import iconeMagica from "@/assets/icone-magica.png";
import kitCasinhas from "@/assets/kit-casinhas.jpg";
import kitPersonagens from "@/assets/kit-personagens.jpg";
import kitCartinhas from "@/assets/kit-cartinhas.jpg";
import kitMissoes from "@/assets/kit-missoes.jpg";
import kitAtividades from "@/assets/kit-atividades.jpg";
import kitGuia from "@/assets/kit-guia.jpg";
import kitGuirlanda from "@/assets/kit-guirlanda.png";
import kitPresente from "@/assets/kit-presente.jpg";
import heroVideo from "@/assets/hero-video.mp4";
import mariana from "@/assets/perfil-mariana.webp";
import rafael from "@/assets/perfil-rafael.webp";
import camila from "@/assets/perfil-camila.webp";
import { ChristmasSnow } from "@/components/christmas-snow";
import { ChristmasCountdown } from "@/components/christmas-countdown";
import { VipForm } from "@/components/vip-form";
import { NoelAssistant } from "@/components/noel-assistant";
import { ExitOffer } from "@/components/exit-offer";
import { STORE_CONFIG } from "@/lib/store-config";
import { whatsappLink } from "@/lib/leads";

const faqs = [
  {
    q: "O que vem dentro da Vila Mágica de Natal?",
    a: "A vila inclui casinhas para montar, personagens natalinos, cartinhas do Polo Norte, missões de bondade, atividades para recortar e um guia de montagem passo a passo. Tudo em PDF, pronto para imprimir em A4.",
  },
  {
    q: "É um produto físico?",
    a: "Não. É um kit 100% digital em PDF. Você imprime em casa ou em uma gráfica e monta as peças. Nenhum item físico é enviado pelos Correios.",
  },
  {
    q: "Preciso de uma impressora especial?",
    a: "Não precisa de impressora especial: uma impressora comum e folhas A4 bastam. A impressão colorida valoriza os detalhes, e o papel 180g deixa as casinhas mais firmes.",
  },
  {
    q: "As crianças podem montar sozinhas?",
    a: "A montagem é uma atividade em família. A partir de 4 anos, as crianças podem participar com um adulto por perto, principalmente no uso da tesoura.",
  },
  {
    q: "Quando o kit será lançado e quanto vai custar?",
    a: "O lançamento acontece nesta temporada e o valor final está sendo fechado. Quem está na lista VIP recebe o preço e a data antes de todo mundo, com 15% extra. Sem cobrança agora.",
  },
  {
    q: "Como funciona a lista VIP?",
    a: "Você deixa seu nome e contato, recebe o cupom NATAL15 e entra na prioridade de aviso do lançamento. Não é uma compra: não existe cobrança para entrar na lista.",
  },
  {
    q: "Meus dados ficam seguros?",
    a: "Usamos seu contato apenas para enviar o cupom e novidades da Vila Mágica. Sem spam, e você pode pedir para sair quando quiser.",
  },
  {
    q: "Serve para qual idade?",
    a: "A vila encanta dos pequenos aos avós. Para recortar e montar, recomendamos a partir de 4 anos, sempre com a companhia de um adulto.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vila Mágica de Natal | Kit digital para criar o Natal em família" },
      {
        name: "description",
        content:
          "Casinhas, personagens e cartinhas de Natal para imprimir e montar. Entre na lista VIP e garanta 15% extra no lançamento do kit digital Vila Mágica de Natal.",
      },
      { property: "og:title", content: "Vila Mágica de Natal | Um Natal para criar juntos" },
      {
        property: "og:description",
        content:
          "Um kit digital natalino para imprimir, recortar e transformar uma tarde em memória. Cupom de 15% para quem entrar na lista VIP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

const slides = [
  {
    image: village,
    className: "",
    alt: "Vila natalina ilustrativa com casinhas de papel e neve",
    eyebrow: "PEQUENOS RECORTES. GRANDES MEMÓRIAS.",
    title: (
      <>
        Vila Mágica
        <br />
        de Natal.
        <br />
        <em>A magia começa juntos.</em>
      </>
    ),
    description:
      "Um mundo de papel, imaginação e carinho. Transforme o Natal em uma tarde que as crianças vão guardar para sempre.",
  },
  {
    image: characters,
    className: "",
    alt: "Folha original de personagens natalinos para recortar",
    eyebrow: "IMPRIMA. RECORTE. ENCANTE.",
    title: (
      <>
        Um pedacinho
        <br />
        do Natal.
        <br />
        <em>Feito por vocês.</em>
      </>
    ),
    description:
      "Casinhas encantadas e personagens especiais para dar vida a uma vila onde a imaginação da sua família é protagonista.",
  },
  {
    image: familiaCriando,
    className: "",
    alt: "Família montando casinhas de papel juntas em uma cozinha iluminada",
    eyebrow: "MENOS TELAS. MAIS PRESENÇA.",
    title: (
      <>
        O melhor presente
        <br />é estar perto.
        <br />
        <em>Vamos criar juntos?</em>
      </>
    ),
    description:
      "Prepare a mesa, chame as crianças e deixe a criatividade entrar. Uma nova tradição natalina começa com um simples recorte.",
  },
  {
    image: familiaVila,
    className: "family-village-slide",
    alt: "Mãe e criança montando uma vila de Natal de papel com casinhas iluminadas",
    eyebrow: "UMA VILA FEITA DE AMOR",
    title: (
      <>
        A vila inteira
        <br />
        nas mãos de
        <br />
        <em>quem você ama.</em>
      </>
    ),
    description:
      "Casinhas, personagens e luzes de Natal para transformar a mesa em um mundo só de vocês.",
  },
];

const kitItems = [
  {
    icon: House,
    image: kitCasinhas,
    alt: "Ilustração de casinhas natalinas vermelhas, verdes e creme com neve nos telhados",
    title: "Casinhas encantadas",
    text: "A base da sua vila, com peças para recortar, dobrar e montar.",
  },
  {
    icon: Users,
    image: kitPersonagens,
    alt: "Ilustração de Papai Noel, duendes e amigos do Polo Norte",
    title: "Personagens queridos",
    text: "Duendes, alces, anjos e quebra-nozes para dar vida às histórias.",
  },
  {
    icon: Mail,
    image: kitCartinhas,
    alt: "Ilustração de cartinhas natalinas com envelope vermelho e selo dourado",
    title: "Cartinhas do Polo Norte",
    text: "Modelos de cartinha para o Papai Noel e para quem você ama.",
  },
  {
    icon: ListChecks,
    image: kitMissoes,
    alt: "Ilustração de uma lista de missões de bondade com laço vermelho",
    title: "Missões de bondade",
    text: "Pequenos desafios de Natal para fazer em família, longe das telas.",
  },
  {
    icon: Scissors,
    image: kitAtividades,
    alt: "Ilustração de folhas de atividades natalinas com desenhos e labirinto",
    title: "Atividades para recortar",
    text: "Enfeites, brincadeiras e surpresas em papel para continuar a magia.",
  },
  {
    icon: BookOpen,
    image: kitGuia,
    alt: "Ilustração de um guia com as etapas de montagem de uma casinha de papel",
    title: "Guia de montagem",
    text: "Passo a passo simples, com dicas de impressão e de montagem.",
  },
];

const moments = [
  {
    name: "Mariana",
    role: "Mãe de dois pequenos · cena ilustrativa",
    image: mariana,
    theme: "A tarde que eles vão lembrar",
    icon: Heart,
    quote:
      "“Imagino a mesa tomada de recortes, meus filhos orgulhosos de cada casinha e uma tarde inteira sem ninguém pedindo o celular.”",
  },
  {
    name: "Rafael",
    role: "Pai e tio · cena ilustrativa",
    image: rafael,
    theme: "Uma pausa nas telas",
    icon: Users,
    quote:
      "“Meus sobrinhos e filhos criando a vila juntos. É o tipo de memória que eu queria ter tido quando era criança.”",
  },
  {
    name: "Camila",
    role: "Uma família cheia de primos · cena ilustrativa",
    image: camila,
    theme: "Uma nova tradição",
    icon: Sparkles,
    quote:
      "“Cada primo com sua casinha, cada personagem com uma história. Quero que isso vire tradição na nossa família.”",
  },
];

const steps = [
  {
    title: "Imprima seu kit",
    text: "Use folhas A4 e escolha os elementos que vão fazer parte da sua vila.",
  },
  {
    title: "Recorte e monte",
    text: "Prepare tesoura e cola. As crianças criam, e um adulto acompanha os recortes.",
  },
  {
    title: "Brinque e crie memórias",
    text: "Monte o cenário, invente histórias e celebre o prazer de estar juntos.",
  },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Vila Mágica de Natal, início">
      <TreePine className="brand-icon" strokeWidth={1.4} />
      <span className="brand-name">
        Vila Mágica<small>DE NATAL · FEITO DE ENCANTO</small>
      </span>
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

type IntroPhase = "playing" | "leaving" | "done";

const INTRO_FADE_MS = 700;

function Index() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [introPhase, setIntroPhase] = useState<IntroPhase>("playing");
  const [introNeedsPlay, setIntroNeedsPlay] = useState(false);
  const [vipInView, setVipInView] = useState(false);

  const introVideoRef = useRef<HTMLVideoElement>(null);
  const introPhaseRef = useRef<IntroPhase>("playing");
  const introStartedRef = useRef(false);
  const introFadeTimer = useRef<number | null>(null);

  const finishIntro = useCallback(() => {
    if (introPhaseRef.current !== "playing") return;
    introPhaseRef.current = "leaving";
    setIntroNeedsPlay(false);
    setIntroPhase("leaving");
    introFadeTimer.current = window.setTimeout(() => {
      introPhaseRef.current = "done";
      setIntroPhase("done");
    }, INTRO_FADE_MS);
  }, []);

  const playIntro = useCallback(() => {
    const video = introVideoRef.current;
    if (!video) return;
    video.muted = true;
    const attempt = video.play();
    if (!attempt) return;
    attempt
      .then(() => {
        introStartedRef.current = true;
        setIntroNeedsPlay(false);
      })
      .catch(() => setIntroNeedsPlay(true));
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!introStartedRef.current) finishIntro();
    }, 16000);
    return () => window.clearTimeout(timer);
  }, [finishIntro]);

  useEffect(() => {
    if (introPhase !== "playing") return;
    playIntro();
    const timer = window.setTimeout(() => {
      const video = introVideoRef.current;
      if (video?.paused) setIntroNeedsPlay(true);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [introPhase, playIntro]);

  useEffect(
    () => () => {
      if (introFadeTimer.current !== null) window.clearTimeout(introFadeTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (paused || introPhase !== "done") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % slides.length),
      reducedMotion ? 8000 : 5200,
    );
    return () => window.clearInterval(timer);
  }, [paused, introPhase]);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyCta(window.scrollY > 620);
      const vip = document.getElementById("lista-vip");
      const rect = vip?.getBoundingClientRect();
      const inView = rect ? rect.top < window.innerHeight - 120 && rect.bottom > 120 : false;
      setVipInView(inView);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const current = slides[slide] ?? slides[0];
  if (!current) return null;

  const openKit = () => setModalOpen(true);
  const supportWhatsApp =
    whatsappLink("Olá! Vim pelo site da Vila Mágica de Natal e quero saber mais sobre o kit. 🎄") ??
    "#lista-vip";
  const buyKitLink =
    whatsappLink(
      "Olá! Quero comprar o Kit Completo da Vila Mágica de Natal. Pode me passar o valor e como recebo os PDFs? 🎄",
    ) ?? "#lista-vip";
  const openBuyKit = () => window.open(buyKitLink, "_blank", "noopener,noreferrer");

  return (
    <>
      <ChristmasSnow />

      <a className="announcement" href="#lista-vip">
        <Sparkles size={12} aria-hidden="true" />
        <span>
          Lista VIP aberta: cupom <strong>{STORE_CONFIG.couponCode}</strong> + bônus de lançamento
        </span>
        <span className="announcement-sep" aria-hidden="true">
          ✦
        </span>
        <ChristmasCountdown compact />
      </a>

      <header className="header container">
        <Brand />
        <nav className="navigation" aria-label="Navegação principal">
          <a href="#inicio">Início</a>
          <a href="#colecao">O kit</a>
          <a href="#conteudo">O que vem dentro</a>
          <a href="#magia">A magia da vila</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <div className="header-actions">
          <a
            className="header-whatsapp"
            href={supportWhatsApp}
            target="_blank"
            rel="noreferrer"
            aria-label="Falar no WhatsApp da Vila Mágica"
          >
            <WhatsAppIcon /> <span>WhatsApp</span>
          </a>
          <Button
            variant="ghost"
            size="icon"
            className="header-chat"
            aria-label="Abrir atendimento do Noel"
            onClick={() => setChatOpen(true)}
          >
            <MessageCircle aria-hidden="true" />
          </Button>
          <Button size="sm" onClick={() => scrollToId("lista-vip")} className="header-cta">
            Entrar na lista VIP <Gift size={13} aria-hidden="true" />
          </Button>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero" aria-label="Destaques natalinos">
          {slides.map((item, index) => (
            <img
              key={item.image}
              className={`hero-image ${index === slide ? "is-active" : ""} ${index === 1 ? "paper-slide" : ""} ${item.className}`}
              src={item.image}
              alt={item.alt}
              aria-hidden={index !== slide}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
          <div className="hero-shade" />

          {introPhase !== "done" ? (
            <div
              className={`hero-intro ${introPhase === "leaving" ? "is-leaving" : ""}`}
              aria-hidden="true"
            >
              <video
                ref={introVideoRef}
                className="hero-intro-video"
                src={heroVideo}
                poster={village}
                autoPlay
                muted
                playsInline
                preload="auto"
                onCanPlay={playIntro}
                onPlaying={() => {
                  introStartedRef.current = true;
                  setIntroNeedsPlay(false);
                }}
                onEnded={finishIntro}
                onError={finishIntro}
              />
            </div>
          ) : null}

          {introPhase === "playing" && introNeedsPlay ? (
            <button type="button" className="hero-intro-play" onClick={playIntro}>
              <Play aria-hidden="true" /> Assistir abertura
            </button>
          ) : null}

          <div className="container hero-content">
            <div className="eyebrow">
              <Star size={13} aria-hidden="true" />
              {current.eyebrow}
            </div>
            <h1 className="display">{current.title}</h1>
            <p className="hero-description">{current.description}</p>

            <div className="hero-offer">
              <Gift aria-hidden="true" />
              <span>
                <strong>Cupom {STORE_CONFIG.couponCode}</strong> · 15% extra para quem entrar na
                lista VIP
              </span>
            </div>

            <div className="hero-actions">
              <Button size="lg" onClick={() => scrollToId("lista-vip")}>
                Quero meu cupom de lançamento <ArrowRight aria-hidden="true" />
              </Button>
              <a className="hero-link" href="#colecao">
                Ver o que vem no kit <ChevronRight aria-hidden="true" />
              </a>
            </div>

            <div className="hero-trust">
              <span>
                <Download aria-hidden="true" /> 100% digital em PDF
              </span>
              <span>
                <Printer aria-hidden="true" /> Imprima em A4
              </span>
              <span>
                <Users aria-hidden="true" /> Para todas as idades
              </span>
            </div>

            <p className="hero-note">
              Cenário ilustrativo · Veja a folha original dos personagens na coleção
            </p>
          </div>

          <div className="hero-controls container">
            <div className="hero-dots">
              {slides.map((_, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className={slide === index ? "active" : ""}
                  aria-label={`Mostrar destaque ${index + 1}`}
                  aria-pressed={slide === index}
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>
            <div className="hero-arrows">
              <Button
                variant="ghost"
                size="icon"
                aria-label={paused ? "Retomar carrossel" : "Pausar carrossel"}
                aria-pressed={paused}
                onClick={() => setPaused((value) => !value)}
              >
                {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Destaque anterior"
                onClick={() => setSlide((value) => (value - 1 + slides.length) % slides.length)}
              >
                <ArrowLeft aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Próximo destaque"
                onClick={() => setSlide((value) => (value + 1) % slides.length)}
              >
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </div>

          {introPhase === "playing" ? (
            <button type="button" className="hero-skip" onClick={finishIntro}>
              Pular abertura <X size={12} aria-hidden="true" />
            </button>
          ) : null}
        </section>

        <section className="benefits" aria-label="Vantagens do kit">
          <div className="container benefit-grid">
            {[
              {
                image: iconePdf,
                title: "PDF para imprimir",
                text: "Arquivos prontos, do seu jeito",
              },
              { image: iconeFolhas, title: "Folhas A4", text: "Impressora comum resolve" },
              {
                image: iconeFamilia,
                title: "Memórias em família",
                text: "Mais presença, menos telas",
              },
              {
                image: iconeMagica,
                title: "Magia em cada detalhe",
                text: "Para criar, brincar e encantar",
              },
            ].map((benefit) => (
              <div className="benefit" key={benefit.title}>
                <span className="benefit-icon">
                  <img src={benefit.image} alt="" loading="lazy" />
                </span>
                <div>
                  <strong>{benefit.title}</strong>
                  <span>{benefit.text}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="colecao" className="section container">
          <div className="section-heading">
            <div className="eyebrow">
              <Gift size={13} aria-hidden="true" /> NOSSA COLEÇÃO DE ENCANTOS
            </div>
            <h2 className="display">Um Natal inteiro em um só kit</h2>
            <p>
              Conheça os pequenos encantos que fazem parte da Vila Mágica de Natal. Tudo pensado
              para virar uma tarde de criação em família.
            </p>
          </div>

          <div className="collection-banner">
            <img
              src={kitCompleto}
              alt="Kit completo da Vila Mágica de Natal com casinhas, personagens, cartinhas e atividades"
              loading="lazy"
            />
            <div className="collection-banner-bar">
              <div>
                <strong>O kit completo para a sua família</strong>
                <span>Casinhas, personagens, cartinhas, atividades e guia de montagem.</span>
              </div>
              <Button onClick={openBuyKit}>
                Comprar kit completo <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="products">
            <article className="product">
              <div className="product-visual characters">
                <span className="product-tag green">Incluído no kit</span>
                <img
                  src={characters}
                  alt="Página original A4 com trenó, alces, duende, anjo, pinguim e quebra-nozes"
                  loading="lazy"
                />
              </div>
              <div className="product-body">
                <div className="eyebrow">PERSONAGENS · RECORTE E MONTE</div>
                <h3>Pequenos amigos, grandes histórias</h3>
                <p>Duendes, alces e outros personagens para dar vida às aventuras da sua vila.</p>
                <Button variant="outline" onClick={openKit}>
                  Ver os personagens <ChevronRight aria-hidden="true" />
                </Button>
              </div>
            </article>

            <article className="product">
              <div className="product-visual">
                <span className="product-tag green">Incluído no kit</span>
                <div className="paper-scene" aria-label="Ilustração de cartinhas natalinas">
                  <div className="paper-letter">
                    <Mail size={26} aria-hidden="true" />
                    <h4>
                      Querido
                      <br />
                      Papai Noel...
                    </h4>
                    <p>
                      Um pouquinho de carinho,
                      <br />
                      um montão de imaginação.
                    </p>
                  </div>
                  <div className="paper-letter">
                    <Star size={28} aria-hidden="true" />
                    <h4>
                      Uma missão
                      <br />
                      de Natal
                    </h4>
                    <p>
                      A magia está nos pequenos
                      <br />
                      gestos que fazemos juntos.
                    </p>
                  </div>
                </div>
              </div>
              <div className="product-body">
                <div className="eyebrow">CARTINHAS · MISSÕES · ATIVIDADES</div>
                <h3>Surpresas do Polo Norte</h3>
                <p>
                  Cartinhas e atividades natalinas para a brincadeira continuar além das casinhas.
                </p>
                <Button variant="outline" onClick={openKit}>
                  Descobrir as surpresas <ChevronRight aria-hidden="true" />
                </Button>
              </div>
            </article>
          </div>
        </section>

        <section
          id="conteudo"
          className="section kit-contents"
          aria-labelledby="kit-contents-title"
        >
          <div className="container">
            <div className="section-heading kit-heading">
              <img
                className="kit-garland"
                src={kitGuirlanda}
                width={389}
                height={53}
                alt=""
                loading="lazy"
              />
              <div className="eyebrow">
                <Sparkles size={13} aria-hidden="true" /> O QUE VEM DENTRO DA VILA
              </div>
              <h2 id="kit-contents-title" className="display">
                Um kit, infinitas tardes de <em>magia</em>
              </h2>
              <p>
                Cada peça foi pensada para transformar o Natal em momentos de criação, carinho e
                diversão em família.
              </p>
              <div className="kit-heading-divider" aria-hidden="true">
                <Star />
              </div>
            </div>

            <div className="kit-grid">
              {kitItems.map((item) => (
                <article className="kit-item" key={item.title}>
                  <img
                    className="kit-item-image"
                    src={item.image}
                    alt={item.alt}
                    width={367}
                    height={110}
                    loading="lazy"
                  />
                  <div className="kit-item-body">
                    <div className="kit-item-title">
                      <span className="kit-item-icon">
                        <item.icon aria-hidden="true" />
                      </span>
                      <h3>{item.title}</h3>
                    </div>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="kit-cta">
              <img
                className="kit-cta-gift"
                src={kitPresente}
                width={191}
                height={100}
                alt=""
                loading="lazy"
              />
              <div className="kit-cta-copy">
                <strong>Tudo isso em um único kit digital</strong>
                <span>
                  Casinhas, personagens, cartinhas, missões, atividades e guia de montagem.
                </span>
              </div>
              <Button onClick={openBuyKit}>
                <ShoppingBag aria-hidden="true" />
                Comprar kit completo <ArrowRight aria-hidden="true" />
              </Button>
            </div>
            <p className="kit-note">
              Imagens ilustrativas. Você recebe arquivos digitais em PDF para imprimir e montar.
            </p>
          </div>
        </section>

        <section id="magia" className="section story-band">
          <div className="container story-grid">
            <img
              className="story-image"
              src={family}
              alt="Família montando uma vila de Natal de papel sobre a mesa"
              loading="lazy"
            />
            <div className="story-content">
              <div className="eyebrow text-primary">
                <Sparkles size={14} aria-hidden="true" /> O QUE TORNA NOSSA VILA ESPECIAL
              </div>
              <h2 className="display">
                Não é só papel.
                <br />É tempo de qualidade.
              </h2>
              <p>
                É a mesa cheia de recortes. A alegria de ver a primeira casinha pronta. Uma história
                inventada entre primos. E aquela lembrança que fica muito depois do Natal.
              </p>
              <div className="story-list">
                <div>
                  <Check aria-hidden="true" /> Um convite para soltar a criatividade
                </div>
                <div>
                  <Check aria-hidden="true" /> Um projeto para filhos, enteados, sobrinhos e primos
                </div>
                <div>
                  <Check aria-hidden="true" /> Uma vila que ganha o jeitinho da sua família
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="historias" className="section container">
          <div className="section-heading">
            <div className="eyebrow">
              <Heart size={13} aria-hidden="true" /> MENOS TELAS, MAIS HISTÓRIAS JUNTAS
            </div>
            <h2 className="display">Imagine a cena na sua casa</h2>
            <p>
              Três famílias imaginando o mesmo Natal que você pode criar. Histórias ilustrativas,
              feitas para inspirar a sua.
            </p>
          </div>

          <div className="moments">
            {moments.map((moment) => (
              <article className="moment" key={moment.name}>
                <div className="moment-profile">
                  <img
                    src={moment.image}
                    alt={`Retrato ilustrativo de ${moment.name}`}
                    loading="lazy"
                  />
                  <div>
                    <strong>{moment.name}</strong>
                    <span>{moment.role}</span>
                  </div>
                </div>
                <div className="moment-theme">
                  <moment.icon aria-hidden="true" />
                  {moment.theme}
                </div>
                <blockquote>{moment.quote}</blockquote>
              </article>
            ))}
          </div>
        </section>

        <section className="section bg-muted">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">
                <Scissors size={13} aria-hidden="true" /> DO PAPEL À IMAGINAÇÃO
              </div>
              <h2 className="display">A magia acontece em três passos</h2>
            </div>
            <div className="steps">
              {steps.map((item, index) => (
                <div key={item.title}>
                  <div className="step-number">0{index + 1}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="lista-vip" className="vip-section">
          <div className="vip-glow" aria-hidden="true" />
          <div className="container vip-grid">
            <div className="vip-copy">
              <div className="eyebrow eyebrow-gold">
                <Gift size={14} aria-hidden="true" /> LISTA VIP DE LANÇAMENTO
              </div>
              <h2 className="display">Garanta a Vila antes de todo mundo.</h2>
              <p className="vip-lead">
                Deixe seu contato e receba o cupom de 15%, o plano de montagem personalizado e o
                aviso em primeira mão quando o kit abrir.
              </p>

              <ul className="vip-perks">
                <li>
                  <Check aria-hidden="true" />
                  <div>
                    <strong>Cupom {STORE_CONFIG.couponCode}</strong>
                    <span>15% extra no lançamento</span>
                  </div>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <div>
                    <strong>Plano de Natal personalizado</strong>
                    <span>Feito para a sua família, com o Noel</span>
                  </div>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <div>
                    <strong>Prioridade de acesso</strong>
                    <span>Saiba do lançamento antes de todo mundo</span>
                  </div>
                </li>
              </ul>

              <div className="vip-meta">
                <ChristmasCountdown />
                <span className="vip-meta-note">
                  <ShieldCheck aria-hidden="true" /> Sem cobrança agora
                </span>
              </div>
            </div>

            <div className="vip-card">
              <div className="vip-card-top">
                <span>CONDIÇÃO DE LANÇAMENTO</span>
                <strong>{STORE_CONFIG.couponCode}</strong>
              </div>
              <VipForm source="secao-vip" />
            </div>
          </div>
        </section>

        <section id="duvidas" className="section container">
          <div className="section-heading">
            <div className="eyebrow">PODEMOS AJUDAR?</div>
            <h2 className="display">Antes de começar a magia</h2>
          </div>
          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-band">
          <Sparkles className="final-band-icon" size={24} aria-hidden="true" />
          <h2 className="display">O Natal mais mágico é o que criamos juntos.</h2>
          <p>Uma vila de papel. Infinitas histórias. E a sua família no centro de tudo.</p>
          <Button size="lg" onClick={() => scrollToId("lista-vip")}>
            Quero garantir meu cupom <ArrowRight aria-hidden="true" />
          </Button>
          <ChristmasCountdown compact />
        </section>
      </main>

      <footer className="footer container">
        <Brand />
        <p>© 2026 Vila Mágica de Natal. Feito de carinho e imaginação.</p>
        <div className="footer-meta">
          <span>Produto digital · Nenhum item físico é enviado</span>
          <a
            className="footer-whatsapp"
            href={supportWhatsApp}
            target="_blank"
            rel="noreferrer"
            aria-label="Falar no WhatsApp (81) 99509-7461"
          >
            <WhatsAppIcon /> (81) 99509-7461
          </a>
        </div>
      </footer>

      <NoelAssistant open={chatOpen} onOpenChange={setChatOpen} hideLauncher={vipInView} />
      <ExitOffer enabled={!modalOpen && !chatOpen} />

      {showStickyCta ? (
        <div className="mobile-cta">
          <a href="#lista-vip" className="mobile-cta-main">
            <Gift aria-hidden="true" /> Entrar na lista VIP
          </a>
          <button
            type="button"
            className="mobile-cta-chat"
            aria-label="Falar com o Noel"
            onClick={() => setChatOpen(true)}
          >
            <MessageCircle aria-hidden="true" />
          </button>
        </div>
      ) : null}

      {modalOpen ? (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <section
            className="kit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kit-title"
            onClick={(event) => event.stopPropagation()}
          >
            <Button
              className="modal-close"
              variant="ghost"
              size="icon"
              aria-label="Fechar detalhes do kit"
              autoFocus
              onClick={() => setModalOpen(false)}
            >
              <X aria-hidden="true" />
            </Button>
            <div className="eyebrow text-primary">
              <Gift size={15} aria-hidden="true" /> SEU NATAL COMEÇA AQUI
            </div>
            <h2 id="kit-title" className="display">
              Kit Vila Mágica de Natal
            </h2>
            <p>Um kit digital para imprimir, recortar, montar e brincar juntos.</p>

            <div className="modal-kit">
              <img src={characters} alt="Personagens do kit Vila Mágica de Natal" />
              <div>
                <strong>Vila, personagens e atividades</strong>
                <p>
                  Formato PDF · Folhas A4
                  <br />
                  Nenhum produto físico enviado
                </p>
              </div>
            </div>

            <ul className="modal-list">
              <li>
                <Check aria-hidden="true" /> Casinhas, personagens e cartinhas
              </li>
              <li>
                <Check aria-hidden="true" /> Missões de bondade e atividades
              </li>
              <li>
                <Check aria-hidden="true" /> Guia de montagem passo a passo
              </li>
              <li>
                <Check aria-hidden="true" /> Acesso em primeira mão na lista VIP
              </li>
            </ul>

            <div className="modal-offer">
              <ShoppingBag aria-hidden="true" />
              <div>
                <span>Cupom de lançamento</span>
                <strong>
                  {STORE_CONFIG.couponCode} · {STORE_CONFIG.couponLabel}
                </strong>
              </div>
            </div>

            <VipForm source="modal-kit" compact />

            <p className="modal-footnote">
              A loja está em preparação. Nenhuma cobrança é feita agora.
            </p>
          </section>
        </div>
      ) : null}
    </>
  );
}
