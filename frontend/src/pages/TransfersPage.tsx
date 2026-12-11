import { useState, type FormEvent } from "react";
import { MoveRight, Save } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Banner, Field, missing, Page } from "../components/Ui";
import { LOCATIONS, today, transfer, useDB, type Result } from "../lib/store";

export default function TransfersPage() {
  const { resources } = useDB();
  const init = { code: "", destination: "", custodian: "", date: today() };
  const [f, setF] = useState(init);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const set = (k: keyof typeof init, v: string) => setF((p) => ({ ...p, [k]: v }));
  const sel = resources.find((r) => r.code === f.code);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = missing(f, ["code", "destination", "custodian", "date"]);
    setErrors(errs);
    if (Object.keys(errs).length) return setResult({ ok: false, error: "Revisa los campos marcados en rojo." });
    const r = await transfer(f);
    setResult(r);
    if (r.ok) setF(init);
  }

  return (
    <MainLayout>
      <Page title="Traslados" subtitle="Mueve un elemento entre el Centro de Acopio y los ambientes de formación.">
        <div className="resource-form-card">
          <div className="resource-form-heading"><div className="resource-form-icon"><MoveRight size={24} /></div><div><h3>Registrar traslado</h3><p>Se guardan origen, destino y custodio.</p></div></div>
          <Banner result={result} />
          <form onSubmit={submit} noValidate>
            <div className="form-grid">
              <Field id="te" label="Elemento *" error={errors.code}>
                <select id="te" value={f.code} onChange={(e) => set("code", e.target.value)}><option value="">Selecciona un elemento</option>
                  {resources.map((r) => <option key={r.code} value={r.code}>{r.code} · {r.name}</option>)}</select></Field>
              <Field id="to" label="Origen"><input id="to" value={sel?.location ?? "—"} readOnly /></Field>
              <Field id="td" label="Destino *" error={errors.destination}>
                <select id="td" value={f.destination} onChange={(e) => set("destination", e.target.value)}><option value="">Selecciona</option>
                  {LOCATIONS.filter((l) => l !== sel?.location).map((l) => <option key={l}>{l}</option>)}</select></Field>
              <Field id="tc" label="Custodio *" error={errors.custodian}><input id="tc" value={f.custodian} onChange={(e) => set("custodian", e.target.value)} placeholder="Quien queda a cargo" /></Field>
              <Field id="tf" label="Fecha *" error={errors.date}><input id="tf" type="date" value={f.date} onChange={(e) => set("date", e.target.value)} /></Field>
            </div>
            <p className="form-required-note">* Campos obligatorios. El traslado mueve todas las unidades del elemento.</p>
            <div className="form-actions"><button className="primary-button" type="submit"><Save size={17} />Registrar traslado</button></div>
          </form>
        </div>
      </Page>
    </MainLayout>
  );
}
