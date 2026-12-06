export const PARTS = [
  { id: "feuilles", label: "Feuilles" },
  { id: "tiges", label: "Tiges / branches" },
  { id: "racines", label: "Racines / collet" },
  { id: "fleurs", label: "Fleurs / fruits" },
] as const;

export const SYMPTOMS = [
  { id: "jaunissement", label: "Feuilles qui jaunissent", part: "feuilles" },
  { id: "brunissement", label: "Bords ou pointes brunes, sèches", part: "feuilles" },
  { id: "taches", label: "Taches sur les feuilles", part: "feuilles" },
  { id: "feutrage", label: "Dépôt blanc poudreux", part: "feuilles" },
  { id: "chute", label: "Chute de feuilles", part: "feuilles" },
  { id: "insectes", label: "Petits insectes visibles ou miellat collant", part: "feuilles" },
  { id: "toile", label: "Fines toiles, feuilles piquetées", part: "feuilles" },
  { id: "flétrissement", label: "Plante molle / flétrie", part: "tiges" },
  { id: "etiolement", label: "Tiges longues et grêles", part: "tiges" },
  { id: "pourriture", label: "Base noire, molle ou odeur", part: "racines" },
  { id: "pas-floraison", label: "Peu ou pas de fleurs", part: "fleurs" },
  { id: "chute-fruits", label: "Chute de fleurs ou de jeunes fruits", part: "fleurs" },
] as const;
export type SymptomId = (typeof SYMPTOMS)[number]["id"];

export interface Context {
  soil: "sec" | "humide" | "detrempe" | "inconnu";
  recentChange: boolean;
  drainage: "oui" | "non" | "inconnu";
}

export interface Hypothesis { title: string; why: string; steps: string[]; level: "faible" | "possible" }

export function diagnose(symptoms: SymptomId[], ctx: Context): Hypothesis[] {
  const has = (s: SymptomId) => symptoms.includes(s);
  const out: Hypothesis[] = [];
  const wet = ctx.soil === "detrempe" || ctx.soil === "humide" || ctx.drainage === "non";

  if ((has("jaunissement") || has("flétrissement") || has("pourriture")) && wet)
    out.push({
      title: "Excès d'eau ou mauvais drainage",
      why: "Les symptômes indiqués avec un substrat humide ou sans drainage sont souvent associés à un excès d'eau.",
      steps: ["Vérifier que le pot s'égoutte bien.", "Laisser sécher le dessus du substrat avant d'arroser à nouveau.", "Observer les racines : brunes et molles, elles sont abîmées."],
      level: "possible",
    });
  if ((has("flétrissement") || has("brunissement")) && ctx.soil === "sec")
    out.push({
      title: "Manque d'eau",
      why: "Un substrat sec avec feuillage flétri ou bords secs peut indiquer un arrosage insuffisant.",
      steps: ["Arroser progressivement jusqu'à écoulement.", "Ajuster le rythme d'arrosage dans la fiche de la plante."],
      level: "possible",
    });
  if (has("insectes") || has("toile"))
    out.push({
      title: "Présence possible de ravageurs",
      why: "Insectes, miellat ou fines toiles évoquent des ravageurs (pucerons, cochenilles, acariens…).",
      steps: ["Examiner le revers des feuilles à la loupe.", "Isoler la plante des autres.", "Retirer manuellement ou rincer à l'eau ; demander conseil avant tout traitement."],
      level: "possible",
    });
  if (has("feutrage") || has("taches"))
    out.push({
      title: "Maladie cryptogamique possible",
      why: "Dépôt poudreux ou taches peuvent venir de champignons, mais d'autres causes existent.",
      steps: ["Retirer les feuilles très atteintes.", "Améliorer l'aération, éviter de mouiller le feuillage.", "Faire identifier par un professionnel si cela s'étend."],
      level: "faible",
    });
  if (has("etiolement") || has("pas-floraison"))
    out.push({
      title: "Lumière peut-être insuffisante",
      why: "Des tiges allongées ou une floraison absente sont fréquemment liées au manque de lumière.",
      steps: ["Rapprocher progressivement d'une source de lumière adaptée à l'espèce."],
      level: "faible",
    });
  if ((has("chute") || has("chute-fruits")) && ctx.recentChange)
    out.push({
      title: "Stress lié à un changement récent",
      why: "Un déplacement, rempotage ou changement de température peut provoquer une chute temporaire.",
      steps: ["Éviter de nouveaux changements pendant quelques semaines.", "Observer et noter l'évolution dans le journal."],
      level: "possible",
    });
  return out;
}