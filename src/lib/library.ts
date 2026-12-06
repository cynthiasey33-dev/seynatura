import type { CategoryId, ExposureId } from "./types";

export type LibraryCategory = Exclude<CategoryId, "autre">;

/**
 * Fiche botanique. Structure prévue pour ~200 fiches.
 * status "demo" = contenu de démonstration non vérifié ; seules les fiches "verifiee"
 * avec au moins une source doivent afficher des conseils d'entretien.
 */
export interface LibrarySheet {
  id: string;
  commonName: string;
  latinName: string;
  category: LibraryCategory;
  status: "demo" | "verifiee";
  summary: string;
  care?: {
    exposure?: ExposureId;
    watering?: string;
    soil?: string;
    hardiness?: string;
    pruning?: string;
  };
  sources: { title: string; url?: string }[];
  tags: string[];
}

export const LIBRARY_CAPACITY = 200;

const demo = (
  id: string,
  commonName: string,
  latinName: string,
  category: LibraryCategory,
  tags: string[] = [],
): LibrarySheet => ({
  id,
  commonName,
  latinName,
  category,
  status: "demo",
  summary: "Fiche de démonstration : les conseils détaillés seront ajoutés après vérification sur des sources fiables.",
  sources: [],
  tags,
});

export const LIBRARY: LibrarySheet[] = [
  demo("monstera-deliciosa", "Monstera", "Monstera deliciosa", "interieur", ["feuillage"]),
  demo("ficus-elastica", "Caoutchouc", "Ficus elastica", "interieur", ["feuillage"]),
  demo("spathiphyllum", "Fleur de lune", "Spathiphyllum", "interieur", ["fleurs"]),
  demo("citrus-limon", "Citronnier", "Citrus limon", "agrumes", ["fruits"]),
  demo("citrus-sinensis", "Oranger", "Citrus sinensis", "agrumes", ["fruits"]),
  demo("ocimum-basilicum", "Basilic", "Ocimum basilicum", "aromatiques", ["cuisine"]),
  demo("thymus-vulgaris", "Thym commun", "Thymus vulgaris", "aromatiques", ["cuisine"]),
  demo("salvia-rosmarinus", "Romarin", "Salvia rosmarinus", "aromatiques", ["cuisine"]),
  demo("rosa-rugosa", "Rosier rugueux", "Rosa rugosa", "rosiers", ["botanique"]),
  demo("rosa-gallica", "Rosier de France", "Rosa gallica", "rosiers", ["ancien"]),
];

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function searchLibrary(q: string, category: LibraryCategory | "toutes") {
  const nq = norm(q.trim());
  return LIBRARY.filter(
    (s) =>
      (category === "toutes" || s.category === category) &&
      (!nq || [s.commonName, s.latinName, ...s.tags].some((v) => norm(v).includes(nq))),
  );
}