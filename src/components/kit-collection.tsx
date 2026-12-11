import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Gift,
  ListChecks,
  Mail,
  MessageCircle,
  Pause,
  Play,
  Scissors,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import kitCompleto from "@/assets/kit-completo.jpg";
import characters from "@/assets/personagens-natal.png";
import familiaCriando from "@/assets/familia-criando.jpg";
import familiaVila from "@/assets/familia-vila.jpg";
import cartinhas from "@/assets/kit-cartinhas.jpg";
import missoes from "@/assets/kit-missoes.jpg";
import atividades from "@/assets/kit-atividades.jpg";
import guia from "@/assets/kit-guia.jpg";

const collectionCards = [
  {
    image: kitCompleto,
    alt: "Kit completo com vila de papel, personagens e atividades natalinas",
    label: "CONHEÇA O KIT COMPLETO",
    title: "Um mundo de Natal na sua mesa",
    text: "Casinhas, personagens e pequenos encantos para imprimir e montar.",
    className: "",
  },
  {
    image: characters,
    alt: "Folha A4 original com os personagens natalinos para recortar",
    label: "PERSONAGENS INCLUSOS",
    title: "Pequenos amigos, grandes histórias",
    text: "Duendes, alces e outros personagens para dar vida à sua vila.",
    className: "collection-card-printable",
  },
  {
    image: familiaCriando,
    alt: "Família criando casinhas natalinas de papel à mesa",
    label: "MENOS TELAS, MAIS PRESENÇA",
    title: "A melhor parte é criar juntos",
    text: "Uma tarde de recortes, imaginação e carinho em família.",
    className: "",
  },
  {
    image: familiaVila,
    alt: "Mãe e criança montando uma vila de Natal iluminada",
    label: "IMPRIMA, RECORTE E ENCANTE",
    title: "Uma nova tradição começa aqui",
    text: "Monte o cenário, invente histórias e deixe a magia acontecer.",
    className: "",
  },
];

const bonuses = [
  {
    image: cartinhas,
    icon: Mail,
    title: "Cartinhas do Polo Norte",
    text: "Modelos para escrever ao Papai Noel e a quem você ama.",
  },
  {
    image: missoes,
    icon: ListChecks,
    title: "Missões de bondade",
    text: "Pequenos gestos para espalhar carinho em família.",
  },
  {
    image: atividades,
    icon: Scissors,
    title: "Atividades natalinas",
    text: "Recortes e brincadeiras para continuar a diversão.",
  },
  {
    image: guia,
    icon: BookOpen,
    title: "Guia de montagem",
    text: "Dicas de impressão e um passo a passo para montar.",
  },
];

export function KitCollection({ onBuy }: { onBuy: () => void }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { threshold: 0.2 },
    );
    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || hovered || focused || !visible) return;
    const timer = window.setTimeout(
      () => setActive((active + 1) % collectionCards.length),
      reducedMotion ? 8000 : 6000,
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, hovered, focused, visible, reducedMotion]);

  const move = (direction: number) =>
    setActive((current) => (current + direction + collectionCards.length) % collectionCards.length);

  return (
    <>
      <div className="collection-showcase">
        <div
          ref={carouselRef}
          className="collection-carousel"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Conheça a Vila Mágica de Natal"
          tabIndex={0}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              move(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          <div className="collection-carousel-top">
            <span>
              <Sparkles aria-hidden="true" /> UM POUQUINHO DA NOSSA MAGIA
            </span>
            <span className="collection-carousel-count" aria-hidden="true">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(collectionCards.length).padStart(2, "0")}
            </span>
          </div>
          <div className="collection-carousel-window">
            <div
              className="collection-carousel-track"
              style={{ transform: `translateX(-${active * 100}%)` }}
              aria-live={paused || focused ? "polite" : "off"}
            >
              {collectionCards.map((card, index) => (
                <article
                  className={`collection-card ${card.className}`}
                  key={card.title}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} de ${collectionCards.length}`}
                  aria-hidden={index !== active}
                >
                  <img src={card.image} alt={card.alt} width={800} height={400} loading="lazy" />
                  <div className="collection-card-copy">
                    <span>{card.label}</span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="collection-carousel-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Card anterior">
              <ArrowLeft aria-hidden="true" />
            </button>
            <div className="collection-carousel-dots" role="group" aria-label="Escolher um card">
              {collectionCards.map((card, index) => (
                <button
                  type="button"
                  key={card.title}
                  aria-label={`Mostrar card ${index + 1}: ${card.title}`}
                  aria-current={active === index ? "true" : undefined}
                  onClick={() => setActive(index)}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((current) => !current)}
              aria-label={paused ? "Continuar carrossel" : "Pausar carrossel"}
              aria-pressed={paused}
            >
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Próximo card">
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <aside className="collection-buy-box" aria-labelledby="collection-buy-title">
          <div className="collection-buy-ribbon">
            <Gift aria-hidden="true" /> KIT COMPLETO + BÔNUS INCLUSOS
          </div>
          <div className="collection-buy-decoration" aria-hidden="true">
            <Sparkles />
          </div>
          <h3 id="collection-buy-title">
            Seu kit completo,
            <br />
            <em>para criar juntos.</em>
          </h3>
          <ul>
            <li>
              <Check aria-hidden="true" /> Casinhas e personagens para montar
            </li>
            <li>
              <Check aria-hidden="true" /> PDFs para imprimir em folhas A4
            </li>
            <li>
              <Check aria-hidden="true" /> Cartinhas, atividades e guia inclusos
            </li>
          </ul>
          <Button className="collection-buy-button" onClick={onBuy}>
            <ShoppingBag aria-hidden="true" /> Comprar kit completo
            <ChevronRight aria-hidden="true" />
          </Button>
          <span className="collection-buy-support">
            <MessageCircle aria-hidden="true" />
            Consulte o valor e compre pelo WhatsApp.
          </span>
        </aside>
      </div>

      <section className="collection-bonuses" aria-labelledby="collection-bonus-title">
        <div className="collection-bonus-heading">
          <span className="collection-bonus-ornament" aria-hidden="true">
            <Gift />
          </span>
          <div>
            <span className="eyebrow">MAIS ENCANTOS PARA A SUA FAMÍLIA</span>
            <h3 id="collection-bonus-title">
              Bônus inclusos <em>no seu kit</em>
            </h3>
          </div>
        </div>
        <div className="collection-bonus-grid">
          {bonuses.map((bonus, index) => (
            <article className="collection-bonus" key={bonus.title}>
              <div className="collection-bonus-image">
                <img src={bonus.image} width={367} height={110} alt="" loading="lazy" />
                <span>BÔNUS {String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="collection-bonus-copy">
                <bonus.icon aria-hidden="true" />
                <div>
                  <h4>{bonus.title}</h4>
                  <p>{bonus.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="collection-bonus-note">
          <Check aria-hidden="true" /> Todos acompanham o kit completo.
          <span>Imagens ilustrativas · Arquivos digitais em PDF.</span>
        </p>
      </section>
    </>
  );
}
