import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Empty, Field, PageHeader, Panel, fieldClass } from "@/components/common";
import { PARTS, SYMPTOMS, diagnose, type Context, type Hypothesis, type SymptomId } from "@/lib/diagnostic";

export const Route = createFileRoute("/diagnostic")({
  head: () => ({ meta: [{ title: "Diagnostic — Seynatura" }, { name: "description", content: "Pistes prudentes pour comprendre les symptômes de vos plantes." }] }),
  component: DiagnosticPage,
});

function DiagnosticPage() {
  const [sel, setSel] = useState<SymptomId[]>([]);
  const [ctx, setCtx] = useState<Context>({ soil: "inconnu", recentChange: false, drainage: "inconnu" });
  const [result, setResult] = useState<Hypothesis[] | null>(null);
  const toggle = (id: SymptomId) => { setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])); setResult(null); };
  const reset = () => { setSel([]); setCtx({ soil: "inconnu", recentChange: false, drainage: "inconnu" }); setResult(null); };
  return (
    <>
      <PageHeader title="Diagnostic" subtitle="Des pistes, pas un verdict" />
      <p className="mb-4 flex gap-2 rounded-xl bg-secondary p-3 text-sm"><AlertTriangle className="size-4 shrink-0 text-accent" aria-hidden />Ces hypothèses sont indicatives. En cas de doute, consultez une jardinerie ou un professionnel.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="1. Symptômes">
          {PARTS.map((p) => (
            <fieldset key={p.id} className="mb-3">
              <legend className="mb-1 text-sm font-medium">{p.label}</legend>
              {SYMPTOMS.filter((s) => s.part === p.id).map((s) => (
                <label key={s.id} className="flex items-center gap-2 py-1 text-sm">
                  <Checkbox checked={sel.includes(s.id)} onCheckedChange={() => toggle(s.id)} /> {s.label}
                </label>
              ))}
            </fieldset>
          ))}
        </Panel>
        <Panel title="2. Contexte">
          <div className="flex flex-col gap-4">
            <Field label="État du substrat">
              <select className={fieldClass} value={ctx.soil} onChange={(e) => { setCtx({ ...ctx, soil: e.target.value as Context["soil"] }); setResult(null); }}>
                <option value="inconnu">Je ne sais pas</option><option value="sec">Sec</option><option value="humide">Humide</option><option value="detrempe">Détrempé</option>
              </select>
            </Field>
            <Field label="Bon drainage (pot percé, sol qui s'égoutte) ?">
              <select className={fieldClass} value={ctx.drainage} onChange={(e) => { setCtx({ ...ctx, drainage: e.target.value as Context["drainage"] }); setResult(null); }}>
                <option value="inconnu">Je ne sais pas</option><option value="oui">Oui</option><option value="non">Non</option>
              </select>
            </Field>
            <label className="flex items-center gap-2 text-sm"><Checkbox checked={ctx.recentChange} onCheckedChange={(v) => { setCtx({ ...ctx, recentChange: v === true }); setResult(null); }} /> Changement récent (déplacement, rempotage…)</label>
            <div className="flex flex-wrap gap-2"><Button disabled={sel.length === 0} onClick={() => setResult(diagnose(sel, ctx))}>Voir les pistes</Button><Button type="button" variant="outline" onClick={reset}>Réinitialiser</Button></div>
          </div>
        </Panel>
      </div>
      {result && (
        <section className="mt-6 space-y-3" aria-live="polite">
          <h2 className="text-3xl font-semibold text-primary">Pistes possibles</h2>
          {result.length === 0 ? <Empty>Aucune piste ne ressort de cette combinaison. Précisez le contexte ou demandez conseil à un professionnel.</Empty> :
            result.map((h) => (
              <Panel key={h.title}>
                <div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-semibold">{h.title}</h3><Badge variant="outline">Probabilité {h.level}</Badge></div>
                <p className="mt-1 text-sm text-muted-foreground">{h.why}</p>
                <ul className="mt-2 list-disc pl-5 text-sm">{h.steps.map((s) => <li key={s}>{s}</li>)}</ul>
              </Panel>
            ))}
        </section>
      )}
    </>
  );
}