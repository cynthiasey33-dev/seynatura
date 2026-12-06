import type { Plant } from "./types";

const DAY = 86_400_000;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
};

/** Days until next watering (negative = overdue). null when no schedule. */
export function daysUntilWatering(p: Plant, today: string): number | null {
  if (!p.wateringIntervalDays) return null;
  if (!p.lastWateredAt) return 0;
  const next = parse(p.lastWateredAt).getTime() + p.wateringIntervalDays * DAY;
  return Math.round((next - parse(today).getTime()) / DAY);
}

export function plantsToWater(plants: Plant[], today: string) {
  return plants
    .map((p) => ({ plant: p, days: daysUntilWatering(p, today) }))
    .filter((x): x is { plant: Plant; days: number } => x.days !== null && x.days <= 0)
    .sort((a, b) => a.days - b.days);
}

export function wateringLabel(days: number | null): string {
  if (days === null) return "Pas de rythme défini";
  if (days < 0) return `En retard de ${-days} j`;
  if (days === 0) return "À arroser aujourd'hui";
  if (days === 1) return "Demain";
  return `Dans ${days} j`;
}