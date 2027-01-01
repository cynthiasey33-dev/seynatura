import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Info, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, PageHeader, fieldClass } from "@/components/common";
import { LIBRARY, LIBRARY_CAPACITY, searchLibrary, type LibraryCategory } from "@/lib/library";
import { CATEGORIES, categoryLabel } from "@/lib/types";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/bibliotheque")({
  head: () => pageHead("Bibliothèque botanique", "Fiches botaniques : plantes d'intérieur, agrumes, aromatiques et rosiers."),
  component: Bibliotheque,
});

const FILTERS = CATEGORIES.filter((c) => c.id !== "autre");

function Bibliotheque() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<LibraryCategory | "toutes">("toutes");
  const results = searchLibrary(q, cat);

  return (
    <>
      <PageHeader title="Bibliothèque botanique" subtitle={`${LIBRARY.length} fiches sur ${LIBRARY_CAPACITY} prévues`} />
      <div role="note" className="mb-5 flex gap-3 rounded-xl border border-wood/40 bg-accent/40 p-4 text-sm text-accent-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        <p>Contenu de démonstration : ces fiches ne présentent que des noms. Les conseils d'entretien seront ajoutés uniquement après vérification sur des sources fiables.</p>
      </div>
      <input className={`${fieldClass} mb-3`} placeholder="Rechercher (nom commun, nom latin)" aria-label="Rechercher dans la bibliothèque" value={q} onChange={(e) => setQ(e.target.value)} />
      <div role="group" aria-label="Filtrer par catégorie" className="mb-3 flex flex-wrap gap-2">
        {[{ id: "toutes" as const, label: "Toutes" }, ...FILTERS].map((c) => (
          <Button key={c.id} size="sm" variant={cat === c.id ? "default" : "outline"} aria-pressed={cat === c.id} onClick={() => setCat(c.id as LibraryCategory | "toutes")}>
            {c.label}
          </Button>
        ))}
      </div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground" aria-live="polite">
        <p>{results.length} fiche{results.length > 1 ? "s" : ""} affichée{results.length > 1 ? "s" : ""} sur {LIBRARY.length}</p>
        {(q || cat !== "toutes") && (
          <Button size="sm" variant="ghost" onClick={() => { setQ(""); setCat("toutes"); }}>
            Effacer les filtres
          </Button>
        )}
      </div>
      {results.length === 0 && <Empty>Aucune fiche ne correspond à votre recherche. Essayez un autre nom ou effacez les filtres.</Empty>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((s) => (
          <li key={s.id} className="flex flex-col gap-2 rounded-2xl border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary">{categoryLabel(s.category)}</Badge>
              {s.status === "demo" ? <Badge variant="outline" className="border-wood text-wood">Démo · non vérifiée</Badge> : <Badge>Vérifiée</Badge>}
            </div>
            <h2 className="text-2xl font-semibold text-primary">{s.commonName}</h2>
            <p className="text-sm italic text-muted-foreground">{s.latinName}</p>
            <p className="text-sm">{s.summary}</p>
            <Button asChild size="sm" variant="outline" className="mt-auto self-start">
              <Link to="/plantes" search={{ depuis: s.id }}><Plus /> Ajouter à mes plantes</Link>
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
}