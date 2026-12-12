export const PRODUCT_CONTENT = {
  buildings: 25,
  characters: 15,
  missions: 24,
  activities: 30,
  edition: "Edição especial de Natal",
} as const;

export const PRODUCT_PRICE = {
  current: 12.99,
  compareAt: 29.99,
  currentLabel: "R$ 12,99",
  compareAtLabel: "R$ 29,99",
  currency: "BRL",
} as const;

export const PRODUCT_FACTS = [
  { count: PRODUCT_CONTENT.buildings, label: "construções" },
  { count: PRODUCT_CONTENT.characters, label: "personagens mágicos" },
  { count: PRODUCT_CONTENT.missions, label: "missões secretas" },
  { count: PRODUCT_CONTENT.activities, label: "atividades de férias" },
] as const;

export const PRODUCT_SUMMARY =
  `Kit digital imprimível com ${PRODUCT_CONTENT.buildings} construções, ` +
  `${PRODUCT_CONTENT.characters} personagens mágicos, ${PRODUCT_CONTENT.missions} missões secretas, ` +
  `Cartinhas do Polo Norte e ${PRODUCT_CONTENT.activities} atividades de férias — além de vários bônus incríveis.`;
