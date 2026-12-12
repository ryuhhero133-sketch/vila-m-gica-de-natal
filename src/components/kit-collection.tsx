import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Gift,
  ListChecks,
  Mail,
  ExternalLink,
  Pause,
  Play,
  Scissors,
  ShoppingBag,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PriceTag } from "@/components/price-tag";
import { ProductImagePreview, type ProductImage } from "@/components/product-image-preview";
import { PRODUCT_CONTENT, PRODUCT_FACTS } from "@/lib/product-content";
import kitCompleto from "@/assets/kit-completo.jpg";
import familiaCriando from "@/assets/familia-criando.jpg";
import kitVitrine from "@/assets/kit-vitrine.webp";
import kitCaixa from "@/assets/kit-caixa.webp";
import cartinhas from "@/assets/kit-cartinhas.jpg";
import missoes from "@/assets/kit-missoes.jpg";
import atividades from "@/assets/kit-atividades.jpg";
import guia from "@/assets/kit-guia.jpg";

const collectionCards = [
  {
    image: kitVitrine,
    alt: "Apresentação do kit Vila Mágica com caixa, casinhas, personagens e bônus inclusos",
    width: 1448,
    height: 1086,
    label: "CONHEÇA CADA ENCANTO DO KIT",
    title: "Pequenos amigos, grandes histórias",
    text: `${PRODUCT_CONTENT.characters} personagens mágicos, construções e bônus para dar vida às histórias da sua família.`,
    className: "collection-card-promo",
  },
  {
    image: kitCompleto,
    alt: "Kit completo com vila de papel, personagens e atividades natalinas",
    label: "CONHEÇA O KIT COMPLETO",
    title: "Um mundo de Natal na sua mesa",
    text: "Casinhas, personagens e pequenos encantos para imprimir e montar.",
    className: "",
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
    image: kitCaixa,
    alt: "Caixa ilustrativa Vila Mágica de Natal com Papai Noel, Mamãe Noel, duende e casinhas",
    label: "KIT COMPLETO + BÔNUS INCLUSOS",
    title: "Uma nova tradição começa aqui",
    text: "Seu mundo de Natal em PDF: imprima em A4, monte em casa e crie uma tradição de vocês.",
    className: "collection-card-box",
  },
];

const purchaseImages = [
  {
    src: kitVitrine,
    alt: "Apresentação dos arquivos, construções, personagens e bônus do kit",
    thumbnailLabel: "Mostrar apresentação do kit",
    width: 1448,
    height: 1086,
  },
  {
    src: kitCaixa,
    alt: "Caixa ilustrativa do kit completo Vila Mágica de Natal",
    thumbnailLabel: "Mostrar caixa do kit",
    width: 800,
    height: 1000,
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
  const [purchaseImage, setPurchaseImage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [expandedImage, setExpandedImage] = useState<ProductImage | null>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const closePreview = useCallback(() => setExpandedImage(null), []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { threshold: 0.2 },
    );
    observer.observe(showcase);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || hovered || focused || !visible || expandedImage) return;
    const timer = window.setTimeout(
      () => {
        setActive((active + 1) % collectionCards.length);
        setPurchaseImage((current) => (current + 1) % purchaseImages.length);
      },
      reducedMotion ? 8000 : 6000,
    );
    return () => window.clearTimeout(timer);
  }, [active, purchaseImage, paused, hovered, focused, visible, reducedMotion, expandedImage]);

  const move = (direction: number) =>
    setActive((current) => (current + direction + collectionCards.length) % collectionCards.length);

  return (
    <>
      <div className="collection-showcase" ref={showcaseRef}>
        <div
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
                  <button
                    type="button"
                    className="collection-card-image-button"
                    aria-label={`Ampliar imagem: ${card.title}`}
                    tabIndex={index === active ? 0 : -1}
                    onClick={() => setExpandedImage({ src: card.image, alt: card.alt })}
                  >
                    <img
                      src={card.image}
                      alt={card.alt}
                      width={card.width ?? 800}
                      height={card.height ?? 500}
                      loading="lazy"
                    />
                    <span className="collection-image-zoom">
                      <ZoomIn aria-hidden="true" /> Ampliar imagem
                    </span>
                  </button>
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

        <aside
          className="collection-buy-box"
          aria-labelledby="collection-buy-title"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
        >
          <div className="collection-buy-ribbon">
            <Sparkles aria-hidden="true" /> KIT EM DESTAQUE · NATAL EM FAMÍLIA
          </div>
          <div className="collection-buy-decoration" aria-hidden="true">
            <Sparkles />
          </div>
          <div className="collection-buy-gallery">
            <div className="collection-buy-images">
              {purchaseImages.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  className={`collection-buy-image ${index === purchaseImage ? "is-active" : ""}`}
                  aria-label={`Ampliar ${image.alt}`}
                  aria-hidden={index !== purchaseImage}
                  tabIndex={index === purchaseImage ? 0 : -1}
                  onClick={() => setExpandedImage(image)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                  />
                  <span className="collection-image-zoom">
                    <ZoomIn aria-hidden="true" /> Ver detalhes
                  </span>
                </button>
              ))}
            </div>
            <div className="collection-buy-thumbnails" role="group" aria-label="Imagens do produto">
              {purchaseImages.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  aria-label={image.thumbnailLabel}
                  aria-current={index === purchaseImage ? "true" : undefined}
                  onClick={() => setPurchaseImage(index)}
                >
                  <img src={image.src} alt="" width={48} height={48} loading="lazy" />
                </button>
              ))}
              <span>Kit completo + bônus inclusos</span>
            </div>
          </div>
          <div className="collection-buy-details">
            <h3 id="collection-buy-title">
              Seu kit completo,
              <br />
              <em>para criar juntos.</em>
            </h3>
            <PriceTag className="collection-price" note="Pagamento único · PDF para imprimir" />
            <dl className="collection-product-facts">
              {PRODUCT_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.count}</dd>
                </div>
              ))}
            </dl>
            <p className="collection-buy-includes">
              <Gift aria-hidden="true" />
              Cartinhas do Polo Norte, guia de montagem e vários bônus incríveis.
            </p>
            <Button className="collection-buy-button" onClick={onBuy}>
              <ShoppingBag aria-hidden="true" /> Comprar kit completo
              <ChevronRight aria-hidden="true" />
            </Button>
            <span className="collection-buy-support">
              <ExternalLink aria-hidden="true" />
              Você será direcionado ao checkout seguro. O valor final aparece antes do pagamento.
            </span>
            <span className="collection-buy-digital">100% digital · PDF para imprimir em A4</span>
          </div>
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
      {expandedImage ? <ProductImagePreview image={expandedImage} onClose={closePreview} /> : null}
    </>
  );
}
