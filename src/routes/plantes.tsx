import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Droplets, Pencil, Plus, Sprout, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Empty, PageHeader, fieldClass, fmtDay } from "@/components/common";
import { PlantForm, blankPlant } from "@/components/PlantForm";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { actions, safeWrite, todayStr, useAppData, useHydrated, type PlantInput } from "@/lib/storage";
import { daysUntilWatering, wateringLabel } from "@/lib/care";
import { CATEGORIES, categoryLabel, exposureLabel, type Plant } from "@/lib/types";
import { LIBRARY } from "@/lib/library";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/plantes")({
  validateSearch: (s: Record<string, unknown>): { depuis?: string } =>
    typeof s["depuis"] === "string" ? { depuis: s["depuis"] } : {},
  head: () => pageHead("Mes plantes", "Ajoutez, modifiez et suivez l'entretien de vos plantes."),
  component: Plantes,
});

function Plantes() {
  const data = useAppData();
  const hydrated = useHydrated();
  const { depuis } = Route.useSearch();
  const navigate = useNavigate();
  const [editing, setEditing] = useState<{ plant?: Plant; initial?: PlantInput; key: number } | null>(null);
  const [cat, setCat] = useState("toutes");
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!depuis) return;
    const sheet = LIBRARY.find((s) => s.id === depuis);
    if (sheet) setEditing({ initial: { ...blankPlant(), name: sheet.commonName, species: sheet.latinName, category: sheet.category }, key: Date.now() });
    void navigate({ to: "/plantes", search: {}, replace: true });
  }, [depuis, navigate]);

  const today = hydrated ? todayStr() : "";
  const list = data.plants.filter(
    (p) => (cat === "toutes" || p.category === cat) && `${p.name} ${p.species} ${p.variety} ${p.location}`.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <>
      <PageHeader
        title="Mes plantes"
        subtitle={`${data.plants.length} plante${data.plants.length > 1 ? "s" : ""}`}
        action={<Button onClick={() => setEditing({ key: Date.now() })}><Plus /> Ajouter</Button>}
      />
      <div className="mb-5 grid gap-2 sm:grid-cols-[minmax(0,1fr)_14rem]">
        <input className={fieldClass} placeholder="Rechercher une plante" aria-label="Rechercher une plante" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className={fieldClass} aria-label="Filtrer par catégorie" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="toutes">Toutes les catégories</option>
          {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>

      {hydrated && list.length === 0 && (
        <Empty>{data.plants.length === 0 ? "Aucune plante pour l'instant. Ajoutez la première !" : "Aucune plante ne correspond."}</Empty>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const days = daysUntilWatering(p, today);
          return (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft">
              {p.photo ? (
                <img src={p.photo} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center bg-secondary"><Sprout className="size-10 text-primary/40" aria-hidden /></div>
              )}
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="min-w-0">
                  <h2 className="truncate text-2xl font-semibold text-primary">{p.name}</h2>
                  {(p.species || p.variety) && <p className="truncate text-sm italic text-muted-foreground">{[p.species, p.variety].filter(Boolean).join(" · ")}</p>}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="secondary">{categoryLabel(p.category)}</Badge>
                  <Badge variant="outline">{p.culture === "pot" ? "En pot" : "Pleine terre"}</Badge>
                  <Badge variant="outline">{exposureLabel(p.exposure)}</Badge>
                </div>
                <dl className="space-y-0.5 text-sm text-muted-foreground">
                  {p.location && <div><dt className="inline">Emplacement : </dt><dd className="inline">{p.location}</dd></div>}
                  {p.acquiredAt && <div><dt className="inline">Acquise le </dt><dd className="inline">{fmtDay(p.acquiredAt)}</dd></div>}
                  <div><dt className="inline">Arrosage : </dt><dd className={`inline ${days !== null && days <= 0 ? "font-medium text-destructive" : ""}`}>{wateringLabel(days)}</dd></div>
                </dl>
                {p.careNotes && <p className="text-sm"><span className="font-medium">Entretien : </span>{p.careNotes}</p>}
                {p.notes && <p className="line-clamp-3 text-sm text-muted-foreground">{p.notes}</p>}
                <div className="mt-auto flex gap-2 pt-2">
                  {p.wateringIntervalDays && (
                    <Button size="sm" variant="outline" onClick={() => safeWrite(() => actions.waterPlant(p.id), (m) => toast.error(m)) && toast.success(`${p.name} arrosée`)}>
                      <Droplets /> Arrosé
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => setEditing({ plant: p, key: Date.now() })} aria-label={`Modifier ${p.name}`}><Pencil /></Button>
                  <ConfirmDelete
                    title={`Supprimer « ${p.name} » ?`}
                    description="La plante et ses tâches seront supprimées. Les observations du journal sont conservées."
                    onConfirm={() => { actions.deletePlant(p.id); toast.success("Plante supprimée"); }}
                    trigger={<Button size="sm" variant="ghost" aria-label={`Supprimer ${p.name}`}><Trash2 /></Button>}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {editing && (
        <PlantForm key={editing.key} open onOpenChange={(o) => !o && setEditing(null)} {...(editing.plant ? { plant: editing.plant } : {})} {...(editing.initial ? { initial: editing.initial } : {})} />
      )}
    </>
  );
}