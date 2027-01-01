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
  const monthlyWork: Record<number, { title: string; tasks: string[] }> = {
    0: { title: "Janvier", tasks: ["Vérifier les protections contre le gel et aérer les voiles lors des journées douces.", "Tailler uniquement les arbres fruitiers à pépins hors période de gel.", "Nettoyer les outils et contrôler les réserves de graines."] },
    1: { title: "Février", tasks: ["Préparer les semis précoces sous abri selon les températures.", "Tailler les petits fruits et les rosiers hors gel.", "Apporter du compost mûr en surface au pied des vivaces."] },
    2: { title: "Mars", tasks: ["Reprendre progressivement les plantations et diviser certaines vivaces.", "Semer les légumes de printemps adaptés à votre climat.", "Surveiller les limaces sur les jeunes pousses."] },
    3: { title: "Avril", tasks: ["Planter les vivaces et arbustes en surveillant l'arrosage de reprise.", "Sortir progressivement les plantes frileuses pour les acclimater.", "Pailler les sols déjà réchauffés et désherber avant la montée en graines."] },
    4: { title: "Mai", tasks: ["Installer les plantes sensibles au froid après les dernières gelées locales.", "Pincer les jeunes pousses de certaines aromatiques pour les ramifier.", "Surveiller pucerons et maladies sans traiter systématiquement."] },
    5: { title: "Juin", tasks: ["Pailler les massifs et arroser au pied lorsque le sol en a besoin.", "Récolter régulièrement les aromatiques et fleurs fanées.", "Attacher les plantes grimpantes et guider les nouvelles pousses."] },
    6: { title: "Juillet", tasks: ["Arroser tôt le matin ou le soir en période chaude, après contrôle du sol.", "Récolter les fruits mûrs et retirer les fruits abîmés.", "Ombrer temporairement les jeunes plantations lors des fortes chaleurs."] },
    7: { title: "Août", tasks: ["Continuer les arrosages ciblés et vérifier les plantes en pot chaque jour de chaleur.", "Préparer les emplacements des plantations d'automne.", "Prélever les boutures semi-aoûtées sur les végétaux adaptés."] },
    8: { title: "Septembre", tasks: ["Diviser ou déplacer certaines vivaces lorsque la chaleur baisse.", "Semer les engrais verts sur les parcelles libérées.", "Récolter les graines mûres et noter les variétés réussies."] },
    9: { title: "Octobre", tasks: ["Planter arbres, arbustes et bulbes de printemps lorsque le sol est praticable.", "Ramasser les feuilles saines pour le compost ou le paillage.", "Rentrer progressivement les plantes sensibles au froid."] },
    10: { title: "Novembre", tasks: ["Planter les arbres et arbustes hors gel, en arrosant à la plantation.", "Protéger les pots et les plantes frileuses des premières gelées.", "Nettoyer les outils et laisser quelques abris naturels à la faune."] },
    11: { title: "Décembre", tasks: ["Limiter les interventions sur sol gelé ou détrempé.", "Vérifier les attaches, tuteurs et protections hivernales.", "Planifier les rotations et commandes de graines pour la saison prochaine."] },
  };
  const work = monthlyWork[now.getMonth()];
  const stc = nextSainteCatherine(now);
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
        <Panel title={`Au jardin en ${work.title.toLowerCase()}`} className="md:col-span-2">
          <ul className="list-disc space-y-2 pl-5 text-sm">
            {work.tasks.map((task) => <li key={task}>{task}</li>)}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">Repères généraux pour climat tempéré : adaptez les dates à votre région, à la météo et aux besoins de chaque plante.</p>
        </Panel>
        <Panel title="Lune (tradition)" className="md:col-span-2">
            <p className="flex items-center gap-2 text-sm"><Moon className="size-4" aria-hidden /> {moon.name} · {Math.round(moon.illumination * 100)} % éclairée · lune {moon.waxing ? "croissante" : "décroissante"}</p>
            <p className="mt-2 text-xs text-muted-foreground">Phase approximative (± 1 jour). Le jardinage selon la Lune relève de la tradition ; ses effets ne sont pas démontrés scientifiquement.</p>
        </Panel>
      </div>
    </>
  );
}