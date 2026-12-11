import { useState, type FormEvent } from "react";
import { ClipboardList, Save } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Banner, Field, missing, Page } from "../components/Ui";
import { available, createLoan, displayStatus, today, useDB, type Result } from "../lib/store";
import { useSession } from "../lib/auth";

export default function LoansPage() {
  const { resources, loans } = useDB();
  const session = useSession();
  const lendable = resources.filter((r) => r.category !== "Material de consumo");
  const init = { code: "", quantity: "1", receiver: "", deliverer: session?.name ?? "", authorizer: "", loanDate: today(), dueDate: "" };
  const [f, setF] = useState(init);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const set = (k: keyof typeof init, v: string) => setF((p) => ({ ...p, [k]: v }));
  const sel = lendable.find((r) => r.code === f.code);
  const blocked = !!sel && displayStatus(sel) !== "Disponible";
  const pending = loans.filter((l) => l.status === "Pendiente");

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = missing(f, ["code", "receiver", "deliverer", "authorizer", "loanDate", "dueDate"]);
    if (f.dueDate && f.loanDate && f.dueDate < f.loanDate) errs.dueDate = "No puede ser anterior a la entrega.";
    if (sel && !(Number(f.quantity) >= 1 && Number(f.quantity) <= available(sel))) errs.quantity = `Entre 1 y ${available(sel)}.`;
    setErrors(errs);
    if (Object.keys(errs).length) return setResult({ ok: false, error: "Revisa los campos marcados en rojo." });
    const r = await createLoan({ ...f, quantity: Number(f.quantity) });
    setResult(r);
    if (r.ok) setF({ ...init, deliverer: f.deliverer });
  }

  return (
    <MainLayout>
      <Page title="Préstamos" subtitle="Registra quién tiene cada equipo o herramienta.">
        <div className="resource-form-card">
          <div className="resource-form-heading"><div className="resource-form-icon"><ClipboardList size={24} /></div><div><h3>Registrar préstamo</h3><p>El elemento queda como “Prestado” hasta su devolución.</p></div></div>
          <Banner result={result} />
          <form onSubmit={submit} noValidate>
            <div className="form-grid">
              <Field id="le" label="Elemento *" error={errors.code}>
                <select id="le" value={f.code} onChange={(e) => set("code", e.target.value)}><option value="">Selecciona un elemento</option>
                  {lendable.map((r) => <option key={r.code} value={r.code}>{r.code} · {r.name} — {displayStatus(r)}</option>)}</select></Field>
              <Field id="lq" label={`Cantidad *${sel ? ` (disponibles: ${available(sel)})` : ""}`} error={errors.quantity}><input id="lq" type="number" min={1} value={f.quantity} onChange={(e) => set("quantity", e.target.value)} /></Field>
              <Field id="ld" label="Quién entrega *" error={errors.deliverer}><input id="ld" value={f.deliverer} onChange={(e) => set("deliverer", e.target.value)} /></Field>
              <Field id="lr" label="Quién recibe *" error={errors.receiver}><input id="lr" value={f.receiver} onChange={(e) => set("receiver", e.target.value)} placeholder="Nombre del responsable" /></Field>
              <Field id="la" label="Quién autoriza *" error={errors.authorizer}><input id="la" value={f.authorizer} onChange={(e) => set("authorizer", e.target.value)} /></Field>
              <Field id="ll" label="Fecha de entrega *" error={errors.loanDate}><input id="ll" type="date" value={f.loanDate} onChange={(e) => set("loanDate", e.target.value)} /></Field>
              <Field id="lu" label="Devolución prevista *" error={errors.dueDate}><input id="lu" type="date" min={f.loanDate} value={f.dueDate} onChange={(e) => set("dueDate", e.target.value)} /></Field>
            </div>
            {blocked && <div className="form-error" role="alert">Este elemento no está disponible ({displayStatus(sel!)}); no se puede prestar.</div>}
            <p className="form-required-note">* Campos obligatorios</p>
            <div className="form-actions"><button className="primary-button" type="submit" disabled={blocked}><Save size={17} />Prestar</button></div>
          </form>
        </div>
        <div className="movements-card">
          <div className="section-header"><div><h3>Préstamos pendientes</h3><p>{pending.length} sin devolver</p></div></div>
          <div className="table-wrapper"><table className="movements-table">
            <thead><tr><th>Elemento</th><th>Cant.</th><th>Recibe</th><th>Entrega</th><th>Autoriza</th><th>Fecha entrega</th><th>Devolución prevista</th><th>Estado</th></tr></thead>
            <tbody>{pending.length ? pending.map((l) => {
              const late = l.dueDate < today();
              return <tr key={l.id}><td><strong>{l.code}</strong><br />{l.name}</td><td>{l.quantity}</td><td>{l.receiver}</td><td>{l.deliverer}</td><td>{l.authorizer}</td><td>{l.loanDate}</td><td>{l.dueDate}</td>
                <td><span className={`status-badge ${late ? "status-danger" : "status-loaned"}`}>{late ? "Vencido" : "Pendiente"}</span></td></tr>;
            }) : <tr><td colSpan={8}>No hay préstamos pendientes.</td></tr>}</tbody></table></div>
        </div>
      </Page>
    </MainLayout>
  );
}
