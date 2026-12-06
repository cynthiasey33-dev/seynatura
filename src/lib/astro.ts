// Equinoxes and solstices: Jean Meeus, "Astronomical Algorithms", ch. 27 (accurate to ~1 minute).
const TERMS: [number, number, number][] = [
  [485, 324.96, 1934.136], [203, 337.23, 32964.467], [199, 342.08, 20.186],
  [182, 27.85, 445267.112], [156, 73.14, 45036.886], [136, 171.52, 22518.443],
  [77, 222.54, 65928.934], [74, 296.72, 3034.906], [70, 243.58, 9037.513],
  [58, 119.81, 33718.147], [52, 297.17, 150.678], [50, 21.02, 2281.226],
  [45, 247.54, 29929.562], [44, 325.15, 31555.956], [29, 60.93, 4443.417],
  [18, 155.12, 67555.328], [17, 288.79, 4562.452], [16, 198.04, 62894.029],
  [14, 199.76, 31436.921], [12, 95.39, 14577.848], [12, 287.11, 31931.756],
  [12, 320.81, 34777.259], [9, 227.73, 1222.114], [8, 15.45, 16859.074],
];
const rad = (d: number) => (d * Math.PI) / 180;
const jdToDate = (jd: number) => new Date((jd - 2440587.5) * 86_400_000);
export const dateToJd = (d: Date) => d.getTime() / 86_400_000 + 2440587.5;

export type AstroEvent = "mars" | "juin" | "septembre" | "decembre";

export function astroEvent(year: number, which: AstroEvent): Date {
  const Y = (year - 2000) / 1000;
  const c: Record<AstroEvent, number[]> = {
    mars: [2451623.80984, 365242.37404, 0.05169, -0.00411, -0.00057],
    juin: [2451716.56767, 365241.62603, 0.00325, 0.00888, -0.0003],
    septembre: [2451810.21715, 365242.01767, -0.11575, 0.00337, 0.00078],
    decembre: [2451900.05952, 365242.74049, -0.06223, -0.00823, 0.00032],
  };
  const k = c[which];
  const jde0 = k.reduce((acc, v, i) => acc + v * Y ** i, 0);
  const T = (jde0 - 2451545) / 36525;
  const W = rad(35999.373 * T - 2.47);
  const dl = 1 + 0.0334 * Math.cos(W) + 0.0007 * Math.cos(2 * W);
  const S = TERMS.reduce((acc, [A, B, C]) => acc + A * Math.cos(rad(B + C * T)), 0);
  return jdToDate(jde0 + (0.00001 * S) / dl - 69 / 86400); // ~ΔT correction TT→UT
}

export type Season = "printemps" | "ete" | "automne" | "hiver";
export const SEASON_LABEL: Record<Season, string> = {
  printemps: "Printemps", ete: "Été", automne: "Automne", hiver: "Hiver",
};

export interface SeasonMarker { date: Date; label: string; season: Season }

/** The four astronomical markers of a year for the given hemisphere. */
export function yearMarkers(year: number, hemisphere: "nord" | "sud"): SeasonMarker[] {
  const north = hemisphere === "nord";
  return [
    { date: astroEvent(year, "mars"), label: north ? "Équinoxe de printemps" : "Équinoxe d'automne", season: north ? "printemps" : "automne" },
    { date: astroEvent(year, "juin"), label: north ? "Solstice d'été" : "Solstice d'hiver", season: north ? "ete" : "hiver" },
    { date: astroEvent(year, "septembre"), label: north ? "Équinoxe d'automne" : "Équinoxe de printemps", season: north ? "automne" : "printemps" },
    { date: astroEvent(year, "decembre"), label: north ? "Solstice d'hiver" : "Solstice d'été", season: north ? "hiver" : "ete" },
  ];
}

export function currentSeason(now: Date, hemisphere: "nord" | "sud") {
  const y = now.getFullYear();
  const all = [...yearMarkers(y - 1, hemisphere), ...yearMarkers(y, hemisphere), ...yearMarkers(y + 1, hemisphere)];
  let idx = 0;
  all.forEach((m, i) => { if (m.date <= now) idx = i; });
  const cur = all[idx]!;
  const next = all[idx + 1]!;
  return { season: cur.season, start: cur.date, next };
}

// Moon phase: mean synodic month from a known new moon (6 Jan 2000 18:14 UT). Approximate (± ~1 day).
const SYNODIC = 29.530588853;
export function moonAge(d: Date) {
  const age = (dateToJd(d) - 2451550.26) % SYNODIC;
  return age < 0 ? age + SYNODIC : age;
}
export function moonPhase(d: Date) {
  const age = moonAge(d);
  const f = age / SYNODIC;
  const names = [
    "Nouvelle lune", "Premier croissant", "Premier quartier", "Gibbeuse croissante",
    "Pleine lune", "Gibbeuse décroissante", "Dernier quartier", "Dernier croissant",
  ];
  const name = names[Math.floor(f * 8 + 0.5) % 8]!;
  return { age, fraction: f, name, waxing: f < 0.5, illumination: (1 - Math.cos(2 * Math.PI * f)) / 2 };
}

export function nextSainteCatherine(now: Date) {
  const y = now.getFullYear();
  const d = new Date(y, 10, 25);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return d < today ? new Date(y + 1, 10, 25) : d;
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const fmtDateTime = (d: Date) =>
  d.toLocaleString("fr-FR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });