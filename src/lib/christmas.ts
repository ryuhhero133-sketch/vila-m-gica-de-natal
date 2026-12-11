export function daysUntilChristmas(now: Date = new Date()): number {
  const targetYear =
    now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const christmas = new Date(targetYear, 11, 25);
  return Math.round((christmas.getTime() - today.getTime()) / 86_400_000);
}

export function countdownLabel(days: number): string {
  if (days <= 0) return "O Natal chegou!";
  if (days === 1) return "Falta 1 dia para o Natal";
  return `Faltam ${days} dias para o Natal`;
}
