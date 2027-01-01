import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Empty, Field, PageHeader, fieldClass, fmtDay } from "@/components/common";
import { PhotoInput } from "@/components/PhotoInput";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { actions, safeWrite, todayStr, useAppData, useHydrated } from "@/lib/storage";

export const Route = createFileRoute("/journal")({
  head: () => ({ meta: [{ title: "Journal — Seynatura" }, { name: "description", content: "Vos observations de jardin, datées et illustrées." }] }),
  component: JournalPage,
});

function JournalPage() {
  const hydrated = useHydrated();
  const data = useAppData();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("toutes");
  const [query, setQuery] = useState("");
  const entries = [...data.journal]
    .filter((e) => (filter === "toutes" || e.plantId === filter) && (e.title + " " + e.notes + " " + (data.plants.find((p) => p.id === e.plantId)?.name ?? "")).toLowerCase().includes(query.toLowerCase().trim()))
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
  const plantName = (id: string | null) => data.plants.find((p) => p.id === id)?.name;
  return (
    <>
      <PageHeader title="Journal" subtitle="Observations et interventions" action={<Button onClick={() => setOpen(true)}><Plus /> Observation</Button>} />
      <div className="mb-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_14rem]">
        <input aria-label="Rechercher dans le journal" className={fieldClass} placeholder="Rechercher une observation, une plante…" value={query} onChange={(e) => setQuery(e.target.value)} />
        {data.plants.length > 0 && (
          <select aria-label="Filtrer par plante" className={fieldClass} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="toutes">Toutes les plantes</option>
            {data.plants.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        )}
      </div>
      <p className="mb-3 text-sm text-muted-foreground">{entries.length} observation{entries.length > 1 ? "s" : ""} affichée{entries.length > 1 ? "s" : ""} sur {data.journal.length}</p>
      {hydrated && entries.length === 0 && <Empty>{data.journal.length === 0 ? "Aucune observation pour l'instant." : "Aucune observation ne correspond à la recherche."}</Empty>}
      <ol className="space-y-4">
        {entries.map((e) => (
          <li key={e.id} className="grid gap-4 rounded-2xl border bg-card p-4 shadow-soft sm:grid-cols-[8rem_minmax(0,1fr)]">
            {e.photo && <img src={e.photo} alt={e.title} loading="lazy" className="h-32 w-full rounded-lg object-cover sm:w-32" />}
            <div className={`min-w-0 ${e.photo ? "" : "sm:col-span-2"}`}>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{fmtDay(e.date)}{plantName(e.plantId) ? ` · ${plantName(e.plantId)}` : ""}</p>
                  <h2 className="truncate text-2xl font-semibold text-primary">{e.title}</h2>
                </div>
                <ConfirmDelete title="Supprimer cette observation ?" description="Cette action est définitive." onConfirm={() => { actions.deleteJournal(e.id); toast.success("Observation supprimée"); }}
                  trigger={<Button size="icon" variant="ghost" aria-label={`Supprimer ${e.title}`}><Trash2 /></Button>} />
              </div>
              {e.notes && <p className="mt-1 whitespace-pre-line text-sm">{e.notes}</p>}
            </div>
          </li>
        ))}
      </ol>
      {open && <EntryForm onClose={() => setOpen(false)} />}
    </>
  );
}

function EntryForm({ onClose }: { onClose: () => void }) {
  const { plants } = useAppData();
  const [date, setDate] = useState(todayStr());
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [plantId, setPlantId] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>Nouvelle observation</DialogTitle></DialogHeader>
        <form className="flex flex-col gap-4" onSubmit={(ev) => {
          ev.preventDefault();
          if (!title.trim()) { toast.error("Le titre est obligatoire."); return; }
          if (safeWrite(() => actions.addJournal({ date, title: title.trim(), notes, plantId: plantId || null, photo }), (m) => toast.error(m))) {
            toast.success("Observation enregistrée"); onClose();
          }
        }}>
          <Field label="Titre *"><input className={fieldClass} value={title} onChange={(e) => setTitle(e.target.value)} required /></Field>
          <Field label="Date"><input type="date" className={fieldClass} value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
          <Field label="Plante concernée">
            <select className={fieldClass} value={plantId} onChange={(e) => setPlantId(e.target.value)}>
              <option value="">Aucune / jardin en général</option>
              {plants.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </Field>
          <Field label="Notes"><Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} /></Field>
          <PhotoInput value={photo} onChange={setPhoto} />
          <Button type="submit">Enregistrer</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}