import type { CSSProperties } from "react";
import { Snowflake } from "lucide-react";

type Flake = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
  sway: number;
  opacity: number;
  blur: number;
  icon: boolean;
};

/** Gerador determinístico: servidor e navegador desenham exatamente a mesma neve. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FLAKES: Flake[] = (() => {
  const random = mulberry32(20261225);
  return Array.from({ length: 84 }, (_, index) => {
    // depth 0 = floco distante (menor, lento, desfocado); 1 = floco próximo.
    const depth = random();
    const size = 2.6 + depth * 6.4 + random() * 1.8;
    const duration = 20 - depth * 9 + random() * 5;
    return {
      id: index,
      left: random() * 100,
      delay: -random() * duration,
      duration,
      size,
      drift: (random() * 2 - 1) * (28 + depth * 82),
      sway: 2.4 + random() * 3.4,
      opacity: 0.28 + depth * 0.62,
      blur: depth > 0.62 ? 0 : (1 - depth) * 1.4,
      icon: index % 9 === 0 && size > 6,
    };
  });
})();

export function ChristmasSnow() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((flake) => {
        const particleStyle = {
          left: `${flake.left}%`,
          opacity: flake.opacity,
          animationDelay: `${flake.delay}s`,
          animationDuration: `${flake.duration}s`,
          filter: flake.blur > 0.1 ? `blur(${flake.blur.toFixed(1)}px)` : undefined,
          "--snow-drift": `${flake.drift.toFixed(1)}px`,
        } as CSSProperties;

        const swayStyle = {
          animationDuration: `${flake.sway.toFixed(2)}s`,
        } as CSSProperties;

        return (
          <span className="snow-particle" key={flake.id} style={particleStyle}>
            <span className="snow-inner" style={swayStyle}>
              {flake.icon ? (
                <Snowflake
                  style={{ width: `${flake.size + 5}px`, height: `${flake.size + 5}px` }}
                  strokeWidth={1.4}
                />
              ) : (
                <span
                  className="snow-dot"
                  style={{
                    width: `${flake.size}px`,
                    height: `${flake.size}px`,
                    animationDuration: `${(2.6 + flake.sway).toFixed(2)}s`,
                  }}
                />
              )}
            </span>
          </span>
        );
      })}
    </div>
  );
}
