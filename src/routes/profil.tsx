import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { toast } from "sonner";
import { Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Field, PageHeader, Panel, fieldClass } from "@/components/common";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { actions, exportJson, parseBackup, safeWrite, todayStr, useAppData, useHydrated } from "@/lib/storage";

export const Route = createFileRoute("/profil")({
  head: () => ({ meta: [{ title: "Profil — Seynatura" }, { name: "description", content: "Préférences et sauvegarde de vos données." }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const hydrated = useHydrated();
  const data = useAppData();
  const s = data.settings;
  const fileRef = useRef<HTMLInputElement>(null);
  const set = (p: Partial<typeof s>) => safeWrite(() => actions.updateSettings(p), (m) => toast.error(m));

  const download = () => {
    const blob = new Blob([exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `seynatura-${todayStr()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("Sauvegarde exportée");
  };

  return (
    <>
      <PageHeader title="Profil" subtitle="Préférences et données" />
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="Préférences">
          {hydrated && (
            <div className="flex flex-col gap-4">
              <Field label="Prénom ou nom affiché"><input className={fieldClass} defaultValue={s.displayName} onBlur={(e) => set({ displayName: e.target.value.trim() })} /></Field>
              <Field label="Hémisphère" hint="Détermine les saisons.">
                <select className={fieldClass} value={s.hemisphere} onChange={(e) => set({ hemisphere: e.target.value as "nord" | "sud" })}>
                  <option value="nord">Nord</option><option value="sud">Sud</option>
                </select>
              </Field>
              <Field label="Région"><input className={fieldClass} defaultValue={s.region} onBlur={(e) => set({ region: e.target.value.trim() })} /></Field>
              <Field label="Type de jardin"><input className={fieldClass} placeholder="Balcon, potager, verger…" defaultValue={s.gardenType} onBlur={(e) => set({ gardenType: e.target.value.trim() })} /></Field>
              <label className="flex items-center justify-between gap-3 text-sm"><span>Afficher la Lune (tradition) dans le calendrier</span><Switch checked={s.showLunar} onCheckedChange={(v) => set({ showLunar: v })} /></label>
            </div>
          )}
        </Panel>
        <Panel title="Sauvegarde">
          <p className="text-sm text-muted-foreground">Vos données restent sur cet appareil : {data.plants.length} plante(s), {data.journal.length} observation(s), {data.tasks.length} tâche(s).</p>
          <div className="mt-4 flex flex-col gap-2">
            <Button onClick={download}><Download /> Exporter en JSON</Button>
            <Button variant="outline" onClick={() => fileRef.current?.click()}><Upload /> Importer un fichier JSON</Button>
            <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" aria-label="Fichier de sauvegarde" onChange={async (e) => {
              const f = e.target.files?.[0]; e.target.value = "";
              if (!f) return;
              try {
                const parsed = parseBackup(await f.text());
                if (!window.confirm("Remplacer toutes les données actuelles par ce fichier ?")) return;
                if (safeWrite(() => actions.replaceAll(parsed), (m) => toast.error(m))) toast.success("Données importées");
              } catch (err) { toast.error(err instanceof Error ? err.message : "Import impossible."); }
            }} />
            <ConfirmDelete title="Effacer toutes les données ?" description="Plantes, journal, tâches et préférences seront supprimés de cet appareil. Exportez d'abord si besoin." confirmLabel="Tout effacer"
              onConfirm={() => { actions.reset(); toast.success("Données effacées"); }}
              trigger={<Button variant="ghost" className="text-destructive">Effacer toutes les données</Button>} />
          </div>
        </Panel>
      </div>
    </>
  );
}