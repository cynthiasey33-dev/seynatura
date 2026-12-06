import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, fieldClass } from "@/components/common";
import { PhotoInput } from "@/components/PhotoInput";
import { CATEGORIES, EXPOSURES, type Plant } from "@/lib/types";
import { actions, safeWrite, type PlantInput } from "@/lib/storage";

export const blankPlant = (): PlantInput => ({
  name: "", species: "", variety: "", category: "interieur", location: "", culture: "pot",
  exposure: "lumiere-indirecte", acquiredAt: "", notes: "", careNotes: "",
  wateringIntervalDays: null, lastWateredAt: null, photo: null,
});

export function PlantForm({
  open, onOpenChange, plant, initial,
}: { open: boolean; onOpenChange: (o: boolean) => void; plant?: Plant; initial?: PlantInput }) {
  const [v, setV] = useState<PlantInput>(() => plant ?? initial ?? blankPlant());
  const set = <K extends keyof PlantInput>(k: K, val: PlantInput[K]) => setV((p) => ({ ...p, [k]: val }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!v.name.trim()) {
      toast.error("Donnez un nom à votre plante.");
      return;
    }
    const data = { ...v, name: v.name.trim() };
    const ok = safeWrite(
      () => (plant ? actions.updatePlant(plant.id, data) : void actions.addPlant(data)),
      (m) => toast.error(m),
    );
    if (ok) {
      toast.success(plant ? "Plante modifiée" : "Plante ajoutée");
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl text-primary">{plant ? "Modifier la plante" : "Nouvelle plante"}</DialogTitle>
          <DialogDescription>Seul le nom est obligatoire.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Nom *"><input className={fieldClass} value={v.name} onChange={(e) => set("name", e.target.value)} required /></Field>
          <Field label="Espèce"><input className={fieldClass} value={v.species} onChange={(e) => set("species", e.target.value)} placeholder="ex. Citrus limon" /></Field>
          <Field label="Variété"><input className={fieldClass} value={v.variety} onChange={(e) => set("variety", e.target.value)} /></Field>
          <Field label="Catégorie">
            <select className={fieldClass} value={v.category} onChange={(e) => set("category", e.target.value as PlantInput["category"])}>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </Field>
          <Field label="Emplacement"><input className={fieldClass} value={v.location} onChange={(e) => set("location", e.target.value)} placeholder="ex. Salon, terrasse sud" /></Field>
          <Field label="Culture">
            <select className={fieldClass} value={v.culture} onChange={(e) => set("culture", e.target.value as PlantInput["culture"])}>
              <option value="pot">En pot</option>
              <option value="pleine-terre">Pleine terre</option>
            </select>
          </Field>
          <Field label="Exposition">
            <select className={fieldClass} value={v.exposure} onChange={(e) => set("exposure", e.target.value as PlantInput["exposure"])}>
              {EXPOSURES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </Field>
          <Field label="Date d'acquisition"><input type="date" className={fieldClass} value={v.acquiredAt} onChange={(e) => set("acquiredAt", e.target.value)} /></Field>
          <Field label="Arroser tous les … jours" hint="Laissez vide si aucun rythme régulier.">
            <input type="number" min={1} max={365} className={fieldClass} value={v.wateringIntervalDays ?? ""}
              onChange={(e) => set("wateringIntervalDays", e.target.value ? Math.max(1, Math.round(Number(e.target.value))) : null)} />
          </Field>
          <Field label="Dernier arrosage"><input type="date" className={fieldClass} value={v.lastWateredAt ?? ""} onChange={(e) => set("lastWateredAt", e.target.value || null)} /></Field>
          <div className="sm:col-span-2"><Field label="Entretien (taille, engrais, rempotage…)"><textarea className={`${fieldClass} h-20 py-2`} value={v.careNotes} onChange={(e) => set("careNotes", e.target.value)} /></Field></div>
          <div className="sm:col-span-2"><Field label="Notes"><textarea className={`${fieldClass} h-20 py-2`} value={v.notes} onChange={(e) => set("notes", e.target.value)} /></Field></div>
          <div className="sm:col-span-2"><PhotoInput value={v.photo} onChange={(p) => set("photo", p)} /></div>
          <div className="flex justify-end gap-2 sm:col-span-2">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit">{plant ? "Enregistrer" : "Ajouter la plante"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}