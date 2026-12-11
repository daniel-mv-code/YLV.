import { useState, type FormEvent } from "react";
import { ArrowDownToLine, Save } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Banner, Field, missing, Page } from "../components/Ui";
import { addIncome, today, useDB, type Result } from "../lib/store";
import { useSession } from "../lib/auth";

export default function IncomePage() {
  const { resources } = useDB();
  const session = useSession();
  const init = { code: "", quantity: "", date: today(), origin: "", responsible: session?.name ?? "" };
  const [f, setF] = useState(init);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const set = (k: keyof typeof init, v: string) => setF((p) => ({ ...p, [k]: v }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = missing(f, ["code", "date", "origin", "responsible"]);
    if (!(Number(f.quantity) > 0)) errs.quantity = "La cantidad debe ser mayor que cero.";
    setErrors(errs);
    if (Object.keys(errs).length) return setResult({ ok: false, error: "Revisa los campos marcados en rojo." });
    const r = await addIncome({ ...f, quantity: Number(f.quantity) });
    setResult(r);
    if (r.ok) setF({ ...init, responsible: f.responsible });
  }

  return (
    <MainLayout>
      <Page title="Ingresos" subtitle="Registra el ingreso de materiales y equipos al inventario.">
        <div className="resource-form-card">
          <div className="resource-form-heading"><div className="resource-form-icon"><ArrowDownToLine size={24} /></div><div><h3>Registrar ingreso</h3><p>Al confirmar, se incrementa la existencia del elemento.</p></div></div>
          <Banner result={result} />
          <form onSubmit={submit} noValidate>
            <div className="form-grid">
              <Field id="ie" label="Elemento *" error={errors.code}>
                <select id="ie" value={f.code} onChange={(e) => set("code", e.target.value)}><option value="">Selecciona un elemento</option>
                  {resources.map((r) => <option key={r.code} value={r.code}>{r.code} · {r.name} (existencia {r.quantity})</option>)}</select></Field>
              <Field id="iq" label="Cantidad *" error={errors.quantity}><input id="iq" type="number" min={1} value={f.quantity} onChange={(e) => set("quantity", e.target.value)} /></Field>
              <Field id="id" label="Fecha *" error={errors.date}><input id="id" type="date" value={f.date} onChange={(e) => set("date", e.target.value)} /></Field>
              <Field id="io" label="Procedencia *" error={errors.origin}><input id="io" value={f.origin} onChange={(e) => set("origin", e.target.value)} placeholder="Compra, donación, traslado..." /></Field>
              <Field id="ir" label="Responsable *" error={errors.responsible}><input id="ir" value={f.responsible} onChange={(e) => set("responsible", e.target.value)} /></Field>
            </div>
            <p className="form-required-note">* Campos obligatorios</p>
            <div className="form-actions"><button className="primary-button" type="submit"><Save size={17} />Registrar ingreso</button></div>
          </form>
        </div>
      </Page>
    </MainLayout>
  );
}
