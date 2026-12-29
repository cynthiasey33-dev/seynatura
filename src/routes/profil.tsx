import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Download, Upload, LogIn, LogOut, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Field, PageHeader, Panel, fieldClass } from "@/components/common";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { actions, exportJson, parseBackup, safeWrite, todayStr, useAppData, useHydrated } from "@/lib/storage";
import { loadCloudBackup, saveCloudBackup, signIn, signOut, signUp, useSupabaseUser } from "@/lib/supabase-auth";

export const Route = createFileRoute("/profil")({
  head: () => ({ meta: [{ title: "Profil — Seynatura" }, { name: "description", content: "Préférences, compte et sauvegarde de vos données." }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const hydrated = useHydrated();
  const data = useAppData();
  const s = data.settings;
  const fileRef = useRef<HTMLInputElement>(null);
  const { user, loading: authLoading, setUser } = useSupabaseUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [authBusy, setAuthBusy] = useState(false);\n  const [cloudBusy, setCloudBusy] = useState(false);
  const set = (p: Partial<typeof s>) => safeWrite(() => actions.updateSettings(p), (m) => toast.error(m));

  const submitAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password.length < 8) { toast.error("Le mot de passe doit contenir au moins 8 caractères."); return; }
    setAuthBusy(true);
    try {
      if (authMode === "login") {
        const account = await signIn(email.trim(), password);
        setUser(account);
        toast.success("Connexion réussie.");
      } else {
        const result = await signUp(email.trim(), password);
        if (result.user && !result.needsEmailConfirmation) {
          setUser(result.user);
          toast.success("Compte créé et connecté.");
        } else {
          toast.success("Compte créé. Consultez votre boîte mail pour confirmer l'adresse avant de vous connecter.");
        }
      }
      setPassword("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Connexion impossible.");
    } finally { setAuthBusy(false); }
  };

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
      <div className="mb-4">
        <Panel title="Mon compte Seynatura">
          {authLoading ? <p className="text-sm text-muted-foreground">Vérification du compte…</p> : user ? (
            <div className="flex flex-col gap-3">
              <p className="text-sm">Connecté avec <strong>{user.email}</strong></p>
              <p className="text-xs text-muted-foreground">Compte connecté. Vous pouvez transférer manuellement votre carnet vers votre espace sécurisé en ligne. Aucun transfert ne se fait sans votre action.</p>
              <div className="flex flex-wrap gap-2">
                <Button disabled={cloudBusy} onClick={async () => {
                  setCloudBusy(true);
                  try {
                    const existing = await loadCloudBackup();
                    if (existing && !window.confirm("Une sauvegarde existe déjà en ligne. La remplacer par les données de cet appareil ?")) return;
                    await saveCloudBackup(data);
                    toast.success("Sauvegarde envoyée dans votre espace en ligne.");
                  } catch (err) { toast.error(err instanceof Error ? err.message : "Envoi impossible."); }
                  finally { setCloudBusy(false); }
                }}>{cloudBusy ? "Transfert…" : "Envoyer mes données en ligne"}</Button>
                <Button variant="outline" disabled={cloudBusy} onClick={async () => {
                  setCloudBusy(true);
                  try {
                    const backup = await loadCloudBackup();
                    if (!backup) { toast.message("Aucune sauvegarde en ligne pour ce compte."); return; }
                    const hasLocal = data.plants.length + data.journal.length + data.tasks.length > 0;
                    if (hasLocal && !window.confirm("Remplacer les données de cet appareil par la sauvegarde en ligne ? Exportez vos données locales avant de continuer si nécessaire.")) return;
                    const parsed = parseBackup(JSON.stringify(backup.payload));
                    actions.replaceAll(parsed);
                    toast.success("Sauvegarde en ligne restaurée.");
                  } catch (err) { toast.error(err instanceof Error ? err.message : "Restauration impossible."); }
                  finally { setCloudBusy(false); }
                }}>Restaurer depuis le cloud</Button>
                <Button variant="ghost" onClick={async () => { try { await signOut(); setUser(null); toast.success("Déconnexion effectuée."); } catch (err) { toast.error(err instanceof Error ? err.message : "Déconnexion impossible."); } }}><LogOut /> Se déconnecter</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={submitAuth} className="flex flex-col gap-3">
              <p className="text-sm text-muted-foreground">Créez votre compte ou connectez-vous pour préparer la sauvegarde de vos données en ligne.</p>
              <div className="flex gap-2">
                <Button type="button" size="sm" variant={authMode === "login" ? "default" : "outline"} onClick={() => setAuthMode("login")}><LogIn /> Connexion</Button>
                <Button type="button" size="sm" variant={authMode === "signup" ? "default" : "outline"} onClick={() => setAuthMode("signup")}><UserPlus /> Créer un compte</Button>
              </div>
              <Field label="Adresse e-mail"><input className={fieldClass} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@exemple.fr" /></Field>
              <Field label="Mot de passe" hint="8 caractères minimum."><input className={fieldClass} type="password" autoComplete={authMode === "login" ? "current-password" : "new-password"} minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
              <div><Button type="submit" disabled={authBusy}>{authBusy ? "Veuillez patienter…" : authMode === "login" ? "Se connecter" : "Créer mon compte"}</Button></div>
            </form>
          )}
        </Panel>
      </div>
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
