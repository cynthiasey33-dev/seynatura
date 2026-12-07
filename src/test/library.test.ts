import { describe, expect, it } from "vitest";
import { LIBRARY, LIBRARY_CAPACITY, searchLibrary } from "@/lib/library";

describe("Bibliothèque botanique", () => {
  it("contient 200 entrées réparties dans les quatre catégories prévues", () => {
    expect(LIBRARY).toHaveLength(LIBRARY_CAPACITY);
    expect(LIBRARY.filter((plant) => plant.category === "interieur")).toHaveLength(80);
    expect(LIBRARY.filter((plant) => plant.category === "agrumes")).toHaveLength(40);
    expect(LIBRARY.filter((plant) => plant.category === "aromatiques")).toHaveLength(40);
    expect(LIBRARY.filter((plant) => plant.category === "rosiers")).toHaveLength(40);
  });

  it("utilise un identifiant unique pour chaque entrée", () => {
    expect(new Set(LIBRARY.map((plant) => plant.id)).size).toBe(LIBRARY.length);
  });

  it("garde les fiches non vérifiées en statut de démonstration", () => {
    expect(LIBRARY.every((plant) => plant.status === "demo")).toBe(true);
    expect(LIBRARY.every((plant) => plant.sources.length === 0)).toBe(true);
  });

  it("recherche les noms sans tenir compte des accents ni de la casse", () => {
    expect(searchLibrary("citron", "agrumes").length).toBeGreaterThan(0);
    expect(searchLibrary("MONSTERA", "toutes").length).toBeGreaterThan(0);
  });
});
