import { createFileRoute } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { PageHeader, Panel } from "@/components/common";
import { SEASON_LABEL, currentSeason, fmtDate, fmtDateTime, moonPhase, nextSainteCatherine, yearMarkers } from "@/lib/astro";
import { useAppData, useHydrated } from "@/lib/storage";

export const Route = createFileRoute("/calendrier")({
  head: () => ({ meta: [{ title: "Calendrier — Seynatura" }, { name: "description", content: "Saisons, équinoxes, solstices et repères traditionnels du jardin." }] }),
  component: CalendarPage,
});

function CalendarPage() {
  const hydrated = useHydrated();
  const { settings } = useAppData();
  if (!hydrated) return <PageHeader title="Calendrier" />;
  const now = new Date();
  const y = now.getFullYear();
  const cur = currentSeason(now, settings.hemisphere);
  const markers = [...yearMarkers(y, settings.hemisphere), ...yearMarkers(y + 1, settings.hemisphere)].filter((m) => m.date >= now).slice(0, 4);
  const moon = moonPhase(now);
  const stc = nextSainteCatherine(now);
  const moonAdvice = moon.name === "Nouvelle lune" || moon.name === "Premier croissant"
    ? "Traditionnellement, cette période est associée aux travaux du sol, aux plantations et aux cultures dont on récolte les racines."
    : moon.name === "Premier quartier" || moon.name === "Gibbeuse croissante"
      ? "Dans les traditions du jardinage lunaire, on privilégie les cultures de feuilles et de tiges pendant la Lune croissante."
      : moon.name === "Pleine lune"
        ? "La pleine lune marque un repère de calendrier. Profitez-en pour observer le jardin et planifier les prochains travaux."
        : "La Lune décroissante est traditionnellement associée à la taille, à l'entretien et aux cultures dont on récolte les parties aériennes.";
  return (
    <>
      <PageHeader title="Calendrier" subtitle={`Hémisphère ${settings.hemisphere} · modifiable dans le Profil`} />
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={`Saison : ${SEASON_LABEL[cur.season]}`}>
          <p className="text-sm text-muted-foreground">Débutée le {fmtDate(cur.start)}.</p>
          <p className="mt-2 text-sm">Prochain repère : <strong>{cur.next.label}</strong>, le {fmtDateTime(cur.next.date)}.</p>
        </Panel>
        <Panel title="Sainte-Catherine">
          <p className="text-sm">Le {fmtDate(stc)}.</p>
          <p className="mt-2 text-sm text-muted-foreground">Tradition populaire : « À la Sainte-Catherine, tout bois prend racine », période réputée favorable aux plantations d'arbres et arbustes.</p>
        </Panel>
        <Panel title="Prochains équinoxes et solstices" className="md:col-span-2">
          <ul className="divide-y">
            {markers.map((m) => (
              <li key={m.date.toISOString()} className="flex items-center gap-3 py-2 text-sm">
                <Sun className="size-4 shrink-0 text-accent" aria-hidden />
                <span className="min-w-0 flex-1 font-medium">{m.label}</span>
                <span className="text-muted-foreground">{fmtDateTime(m.date)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">Calcul astronomique (Meeus), précision de quelques minutes, heure locale.</p>
        </Panel>
        <Panel title="Calendrier lunaire (tradition)" className="md:col-span-2">
          <p className="flex items-center gap-2 text-sm"><Moon className="size-4" aria-hidden /> <strong>{moon.name}</strong> · {Math.round(moon.illumination * 100)} % éclairée · lune {moon.waxing ? "croissante" : "décroissante"}</p>
          <p className="mt-2 text-sm">{moonAdvice}</p>
          <p className="mt-2 text-xs text-muted-foreground">Phase approximative (± 1 jour). Les conseils lunaires relèvent de traditions de jardinage et ne sont pas démontrés scientifiquement. Adaptez toujours les travaux à la météo, au sol et aux besoins réels des plantes.</p>
        </Panel>
      </div>
    </>
  );
}
