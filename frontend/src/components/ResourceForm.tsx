import { useState, type FormEvent } from "react";
import { PackagePlus, Save } from "lucide-react";
import { addResource, CATEGORIES, LOCATIONS, type Result } from "../lib/store";
import { useSession } from "../lib/auth";
import { Banner, Field, missing } from "./Ui";

const empty = { code: "", name: "", category: "", location: "", quantity: 1, status: "Disponible", description: "" };

export default function ResourceForm() {
  const session = useSession();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const set = (k: keyof typeof empty, v: string | number) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = missing(form, ["code", "name", "category", "location", "status"]);
    if (!Number.isInteger(Number(form.quantity)) || Number(form.quantity) < 1) errs.quantity = "Debe ser un entero mayor que cero.";
    setErrors(errs);
    if (Object.keys(errs).length) { setResult({ ok: false, error: "Revisa los campos marcados en rojo." }); return; }
    const r = await addResource({ ...form, quantity: Number(form.quantity) }, session?.name ?? "Sistema");
    setResult(r);
    if (r.ok) setForm(empty);
  }

  return (
    <div className="resource-form-card">
      <div className="resource-form-heading">
        <div className="resource-form-icon"><PackagePlus size={24} /></div>
        <div><h3>Información del elemento</h3><p>Completa los datos para registrar un nuevo elemento.</p></div>
      </div>
      <Banner result={result} />
      <form onSubmit={submit} noValidate>
        <div className="form-grid">
          <Field id="rc" label="Código único *" error={errors.code}><input id="rc" value={form.code} onChange={(e) => set("code", e.target.value)} placeholder="Ej. EQ-010" /></Field>
          <Field id="rn" label="Nombre *" error={errors.name}><input id="rn" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Ej. Portátil Lenovo" /></Field>
          <Field id="rg" label="Categoría *" error={errors.category}>
            <select id="rg" value={form.category} onChange={(e) => set("category", e.target.value)}><option value="">Selecciona</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field id="ru" label="Ubicación *" error={errors.location}>
            <select id="ru" value={form.location} onChange={(e) => set("location", e.target.value)}><option value="">Selecciona</option>{LOCATIONS.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field id="rq" label="Cantidad *" error={errors.quantity}><input id="rq" type="number" min={1} value={form.quantity} onChange={(e) => set("quantity", e.target.value)} /></Field>
          <Field id="rs" label="Estado *" error={errors.status}>
            <select id="rs" value={form.status} onChange={(e) => set("status", e.target.value)}>{["Disponible", "Dañado"].map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field id="rd" label="Descripción" full><input id="rd" value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Opcional" /></Field>
        </div>
        <p className="form-required-note">* Campos obligatorios</p>
        <div className="form-actions"><button type="submit" className="primary-button"><Save size={17} />Guardar elemento</button></div>
      </form>
    </div>
  );
}
