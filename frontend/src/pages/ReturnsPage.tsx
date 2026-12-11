import { useState, type FormEvent } from "react";
import { RotateCcw, Save } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Banner, Field, missing, Page } from "../components/Ui";
import { returnLoan, today, useDB, type Result } from "../lib/store";
import { useSession } from "../lib/auth";

export default function ReturnsPage() {
  const { loans } = useDB();
  const session = useSession();
  const pending = loans.filter((l) => l.status === "Pendiente");
  const closed = loans.filter((l) => l.status === "Cerrado");
  const init = { loanId: "", returnDate: today(), state: "Bueno", notes: "" };
  const [f, setF] = useState(init);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const set = (k: keyof typeof init, v: string) => setF((p) => ({ ...p, [k]: v }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = missing(f, ["loanId", "returnDate"]);
    const loan = pending.find((l) => l.id === f.loanId);
    if (loan && f.returnDate < loan.loanDate) errs.returnDate = "No puede ser anterior a la entrega.";
    setErrors(errs);
    if (Object.keys(errs).length) return setResult({ ok: false, error: "Revisa los campos marcados en rojo." });
    const r = await returnLoan({ ...f, state: f.state as "Bueno" | "Dañado" | "Perdido", responsible: session?.name ?? "Sistema" });
    setResult(r);
    if (r.ok) setF(init);
  }

  return (
    <MainLayout>
      <Page title="Devoluciones" subtitle="Cierra préstamos y registra el estado y las novedades de cada elemento.">
        <div className="resource-form-card">
          <div className="resource-form-heading"><div className="resource-form-icon"><RotateCcw size={24} /></div><div><h3>Registrar devolución</h3><p>Daños o pérdidas quedan como novedad y no suman al inventario.</p></div></div>
          <Banner result={result} />
          <form onSubmit={submit} noValidate>
            <div className="form-grid">
              <Field id="dl" label="Préstamo pendiente *" error={errors.loanId} full>
                <select id="dl" value={f.loanId} onChange={(e) => set("loanId", e.target.value)}><option value="">Selecciona un préstamo</option>
                  {pending.map((l) => <option key={l.id} value={l.id}>{l.code} · {l.name} ×{l.quantity} · {l.receiver} (prevista {l.dueDate})</option>)}</select></Field>
              <Field id="df" label="Fecha real de devolución *" error={errors.returnDate}><input id="df" type="date" value={f.returnDate} onChange={(e) => set("returnDate", e.target.value)} /></Field>
              <Field id="ds" label="Estado del elemento *">
                <select id="ds" value={f.state} onChange={(e) => set("state", e.target.value)}><option>Bueno</option><option>Dañado</option><option>Perdido</option></select></Field>
              <Field id="dn" label="Observaciones" full><input id="dn" value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Novedades al recibir" /></Field>
            </div>
            <p className="form-required-note">* Campos obligatorios</p>
            <div className="form-actions"><button className="primary-button" type="submit" disabled={!pending.length}><Save size={17} />Confirmar devolución</button></div>
          </form>
        </div>
        <div className="movements-card returns-history">
          <div className="section-header"><div><h3>Historial de devoluciones</h3><p>{closed.length} préstamos cerrados</p></div></div>
          <div className="table-wrapper"><table className="movements-table">
            <thead><tr><th>Elemento</th><th>Recibió</th><th>Fecha real</th><th>Estado</th><th>Observaciones</th></tr></thead>
            <tbody>{closed.length ? closed.map((l) => <tr key={l.id}><td><strong>{l.code}</strong><br />{l.name}</td><td>{l.receiver}</td><td>{l.returnDate}</td>
              <td><span className={`status-badge ${l.returnState === "Bueno" ? "status-active" : "status-danger"}`}>{l.returnState}</span></td><td>{l.notes || "—"}</td></tr>)
              : <tr><td colSpan={5}>Aún no hay devoluciones.</td></tr>}</tbody></table></div>
        </div>
      </Page>
    </MainLayout>
  );
}
