import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { BookOpen, CalendarDays, NotebookPen, Stethoscope, UserRound, Droplets, Plus, Trash2 } from "lucide-react";
import hero from "@/assets/hero-botanique.svg";
import { Button } from "@/components/ui/button";
import { Empty, Panel, fieldClass, fmtDay } from "@/components/common";
import { actions, safeWrite, todayStr, useAppData, useHydrated } from "@/lib/storage";
import { plantsToWater, wateringLabel } from "@/lib/care";
import { currentSeason, fmtDate, SEASON_LABEL } from "@/lib/astro";
import { CATEGORIES } from "@/lib/types";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Accueil", "Tableau de bord de votre jardin : saison, tâches et résumé de vos plantes."),
  component: Index,
});

function Index() {
  const data = useAppData();
  const hydrated = useHydrated();
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");

  const now = hydrated ? new Date() : null;
  const today = hydrated ? todayStr() : "";
  const season = now ? currentSeason(now, data.settings.hemisphere) : null;
  const toWater = hydrated ? plantsToWater(data.plants, today) : [];
  const openTasks = data.tasks.filter((t) => !t.done).sort((a, b) => (a.dueDate ?? "9").localeCompare(b.dueDate ?? "9"));

  const addTask = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (safeWrite(() => actions.addTask(title.trim(), due || null), (m) => toast.error(m))) {
      setTitle("");
      setDue("");
    }
  };

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-forest text-primary-foreground shadow-soft">
        <img src={hero} alt="" width={1536} height={1024} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="relative p-6 sm:p-10">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">
            {now ? fmtDate(now) : "\u00a0"}
          </p>
          <h1 className="mt-2 text-4xl font-semibold sm:text-6xl">
            {data.settings.displayName ? `Bonjour ${data.settings.displayName}` : "Votre jardin"}
          </h1>
          {season && (
            <p className="mt-3 max-w-lg text-primary-foreground/85">
              {SEASON_LABEL[season.season]} (hémisphère {data.settings.hemisphere}) · prochain repère :{" "}
              {season.next.label.toLowerCase()} le {season.next.date.toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}.
            </p>
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="À faire">
          {toWater.length > 0 && (
            <ul className="mb-4 space-y-2" aria-label="Arrosages à faire">
              {toWater.map(({ plant, days }) => (
                <li key={plant.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg bg-muted p-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{plant.name}</p>
                    <p className="text-xs text-muted-foreground">{wateringLabel(days)}</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => safeWrite(() => actions.waterPlant(plant.id), (m) => toast.error(m))}>
                    <Droplets /> Arrosé
                  </Button>
                </li>
              ))}
            </ul>
          )}
          <ul className="space-y-1" aria-label="Tâches">
            {openTasks.map((t) => (
              <li key={t.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-muted">
                <input type="checkbox" className="size-4 accent-primary" checked={t.done} onChange={() => actions.toggleTask(t.id)} aria-label={`Terminer : ${t.title}`} />
                <span className="min-w-0">
                  <span className="block truncate">{t.title}</span>
                  {t.dueDate && <span className={`text-xs ${t.dueDate < today ? "text-destructive" : "text-muted-foreground"}`}>{fmtDay(t.dueDate)}</span>}
                </span>
                <Button size="icon" variant="ghost" className="size-8" onClick={() => actions.deleteTask(t.id)} aria-label={`Supprimer la tâche ${t.title}`}><Trash2 /></Button>
              </li>
            ))}
          </ul>
          {hydrated && toWater.length === 0 && openTasks.length === 0 && <Empty>Rien à faire pour l'instant.</Empty>}
          <form onSubmit={addTask} className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-2 sm:grid-cols-[minmax(0,1fr)_9.5rem_auto]">
            <input className={fieldClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Nouvelle tâche" aria-label="Nouvelle tâche" />
            <input type="date" className={`${fieldClass} hidden sm:block`} value={due} onChange={(e) => setDue(e.target.value)} aria-label="Échéance" />
            <Button type="submit" aria-label="Ajouter la tâche"><Plus /></Button>
          </form>
        </Panel>

        <Panel title="Mon jardin">
          <p className="font-serif text-5xl font-semibold text-primary">{data.plants.length}</p>
          <p className="text-sm text-muted-foreground">plante{data.plants.length > 1 ? "s" : ""} suivie{data.plants.length > 1 ? "s" : ""} · {data.journal.length} observation{data.journal.length > 1 ? "s" : ""}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.id} className="flex justify-between rounded-lg bg-muted px-3 py-2">
                <span className="truncate">{c.label}</span>
                <span className="font-semibold">{data.plants.filter((p) => p.category === c.id).length}</span>
              </li>
            ))}
          </ul>
          {hydrated && data.plants.length === 0 && (
            <Button asChild className="mt-4"><Link to="/plantes">Ajouter ma première plante</Link></Button>
          )}
        </Panel>
      </div>

      <nav aria-label="Raccourcis" className="grid grid-cols-2 gap-3">
        <Link to="/plantes" className="flex flex-col items-start gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-wood hover:bg-accent/40">
          <Plus className="size-6 text-wood" aria-hidden /><span className="font-medium">Mes plantes</span>
        </Link>
        <Link to="/bibliotheque" className="flex flex-col items-start gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-wood hover:bg-accent/40">
          <BookOpen className="size-6 text-wood" aria-hidden /><span className="font-medium">Bibliothèque</span>
        </Link>
        <Link to="/journal" className="flex flex-col items-start gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-wood hover:bg-accent/40">
          <NotebookPen className="size-6 text-wood" aria-hidden /><span className="font-medium">Journal</span>
        </Link>
        <Link to="/calendrier" className="flex flex-col items-start gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-wood hover:bg-accent/40">
          <CalendarDays className="size-6 text-wood" aria-hidden /><span className="font-medium">Calendrier</span>
        </Link>
        <Link to="/diagnostic" className="flex flex-col items-start gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-wood hover:bg-accent/40">
          <Stethoscope className="size-6 text-wood" aria-hidden /><span className="font-medium">Diagnostic</span>
        </Link>
        <Link to="/profil" className="flex flex-col items-start gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-wood hover:bg-accent/40">
          <UserRound className="size-6 text-wood" aria-hidden /><span className="font-medium">Profil & sauvegarde</span>
        </Link>
      </nav>
    </div>
  );
}