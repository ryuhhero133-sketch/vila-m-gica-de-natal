import { describe, expect, it } from "vitest";
import { formatPhoneBR, isValidEmail, isValidWhatsApp, onlyDigits, scoreLead } from "@/lib/leads";
import { countdownLabel, daysUntilChristmas } from "@/lib/christmas";

describe("scoreLead", () => {
  it("classifica como quente quem tem intenção, família e prazo antes do Natal", () => {
    const result = scoreLead({
      intent: "comprar",
      audience: "Meus filhos",
      kids: "2 a 3 crianças",
      timing: "Antes do Natal",
    });

    expect(result.temperature).toBe("quente");
    expect(result.score).toBeGreaterThanOrEqual(6);
  });

  it("classifica como morno quem pesquisou preço para a família toda", () => {
    const result = scoreLead({
      intent: "preco",
      audience: "Toda a família",
      kids: "1 criança",
      timing: "Ainda estou planejando",
    });

    expect(result.temperature).toBe("morno");
  });

  it("mantém como frio quem está apenas explorando", () => {
    const result = scoreLead({
      intent: "explorando",
      audience: "Meus filhos",
      kids: "1 criança",
      timing: "Ainda estou planejando",
    });

    expect(result.temperature).toBe("frio");
    expect(result.score).toBeLessThan(4);
  });

  it("nunca passa de 10 pontos", () => {
    const result = scoreLead({
      intent: "comprar",
      audience: "Toda a família",
      kids: "4 ou mais",
      timing: "Antes do Natal",
    });

    expect(result.score).toBeLessThanOrEqual(10);
  });
});

describe("contato", () => {
  it("formata celular e telefone fixo brasileiros", () => {
    expect(formatPhoneBR("11999998888")).toBe("(11) 99999-8888");
    expect(formatPhoneBR("1133334444")).toBe("(11) 3333-4444");
  });

  it("valida WhatsApp e e-mail", () => {
    expect(isValidWhatsApp("(11) 99999-8888")).toBe(true);
    expect(isValidWhatsApp("123")).toBe(false);
    expect(isValidEmail("familia@vila.com")).toBe(true);
    expect(isValidEmail("familia@vila")).toBe(false);
  });

  it("extrai apenas dígitos do telefone", () => {
    expect(onlyDigits("+55 (11) 99999-8888")).toBe("5511999998888");
  });
});

describe("contagem regressiva", () => {
  it("conta os dias até o Natal", () => {
    expect(daysUntilChristmas(new Date(2026, 11, 10))).toBe(15);
    expect(daysUntilChristmas(new Date(2026, 11, 25))).toBe(0);
  });

  it("aponta para o próximo Natal depois do dia 25", () => {
    expect(daysUntilChristmas(new Date(2026, 11, 26))).toBe(364);
  });

  it("escreve o rótulo com singular e plural", () => {
    expect(countdownLabel(0)).toBe("O Natal chegou!");
    expect(countdownLabel(1)).toBe("Falta 1 dia para o Natal");
    expect(countdownLabel(15)).toBe("Faltam 15 dias para o Natal");
  });
});
