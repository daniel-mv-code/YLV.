import { useState, type FormEvent } from "react";
import { ArrowUpFromLine, Save } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Banner, Field, missing, Page } from "../components/Ui";
import { available, consume, today, useDB, type Result } from "../lib/store";

export default function ConsumptionPage() {
  const { resources } = useDB();
  const items = resources.filter((r) => r.category === "Material de consumo");
  const init = { code: "", quantity: "", ficha: "", purpose: "", requester: "", authorizer: "", deliverer: "" };
  const [f, setF] = useState(init);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const set = (k: keyof typeof init, v: string) => setF((p) => ({ ...p, [k]: v }));
  const sel = items.find((r) => r.code === f.code);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = missing(f, ["code", "ficha", "purpose", "requester", "authorizer", "deliverer"]);
    const q = Number(f.quantity);
    if (!(q > 0)) errs.quantity = "La cantidad debe ser mayor que cero.";
    else if (sel && q > available(sel)) errs.quantity = `Supera el saldo disponible (${available(sel)}).`;
    setErrors(errs);
    if (Object.keys(errs).length) return setResult({ ok: false, error: "Revisa los campos marcados en rojo." });
    const r = await consume({ ...f, quantity: q, date: today() });
    setResult(r);
    if (r.ok) setF(init);
  }

  return (
    <MainLayout>
      <Page title="Salida de consumo" subtitle="Entrega de materiales de consumo para una ficha de formación.">
        <div className="resource-form-card">
          <div className="resource-form-heading"><div className="resource-form-icon"><ArrowUpFromLine size={24} /></div><div><h3>Registrar salida</h3><p>Al confirmar la entrega, se descuenta el saldo.</p></div></div>
          <Banner result={result} />
          <form onSubmit={submit} noValidate>
            <div className="form-grid">
              <Field id="ce" label="Material *" error={errors.code}>
                <select id="ce" value={f.code} onChange={(e) => set("code", e.target.value)}><option value="">Selecciona un material</option>
                  {items.map((r) => <option key={r.code} value={r.code}>{r.code} · {r.name}</option>)}</select></Field>
              <Field id="cq" label={`Cantidad *${sel ? ` (saldo: ${available(sel)})` : ""}`} error={errors.quantity}><input id="cq" type="number" min={1} value={f.quantity} onChange={(e) => set("quantity", e.target.value)} /></Field>
              <Field id="cf" label="Ficha *" error={errors.ficha}><input id="cf" value={f.ficha} onChange={(e) => set("ficha", e.target.value)} placeholder="Ej. 2875431" /></Field>
              <Field id="cp" label="Finalidad *" error={errors.purpose}><input id="cp" value={f.purpose} onChange={(e) => set("purpose", e.target.value)} placeholder="Ej. Práctica de ponchado" /></Field>
              <Field id="cr" label="Solicitante *" error={errors.requester}><input id="cr" value={f.requester} onChange={(e) => set("requester", e.target.value)} /></Field>
              <Field id="ca" label="Quién autoriza *" error={errors.authorizer}><input id="ca" value={f.authorizer} onChange={(e) => set("authorizer", e.target.value)} /></Field>
              <Field id="cd" label="Quién entrega *" error={errors.deliverer}><input id="cd" value={f.deliverer} onChange={(e) => set("deliverer", e.target.value)} /></Field>
            </div>
            <p className="form-required-note">* Campos obligatorios</p>
            <div className="form-actions"><button className="primary-button" type="submit"><Save size={17} />Confirmar entrega</button></div>
          </form>
        </div>
      </Page>
    </MainLayout>
  );
}
