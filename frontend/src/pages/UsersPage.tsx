import { useState, type FormEvent } from "react";
import { Save, UserPlus } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Banner, Field, missing, Page } from "../components/Ui";
import { addUser, ROLES, toggleUser, useDB, type Result, type Role } from "../lib/store";

export default function UsersPage() {
  const { users } = useDB();
  const init = { name: "", email: "", role: "Instructor" as Role, password: "" };
  const [f, setF] = useState(init);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = missing(f, ["name", "email", "password"]);
    setErrors(errs);
    if (Object.keys(errs).length) return setResult({ ok: false, error: "Revisa los campos marcados en rojo." });
    const r = await addUser(f);
    setResult(r);
    if (r.ok) setF(init);
  }

  return (
    <MainLayout>
      <Page title="Usuarios y roles" subtitle="Administradores, encargados de acopio, instructores y responsables de almacén.">
        <div className="resource-form-card">
          <div className="resource-form-heading"><div className="resource-form-icon"><UserPlus size={24} /></div><div><h3>Nuevo usuario</h3><p>El rol define qué módulos puede usar.</p></div></div>
          <Banner result={result} />
          <form onSubmit={submit} noValidate>
            <div className="form-grid">
              <Field id="un" label="Nombre *" error={errors.name}><input id="un" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
              <Field id="ue" label="Correo *" error={errors.email}><input id="ue" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Field>
              <Field id="ur" label="Rol *"><select id="ur" value={f.role} onChange={(e) => setF({ ...f, role: e.target.value as Role })}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select></Field>
              <Field id="up" label="Contraseña *" error={errors.password}><input id="up" type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></Field>
            </div>
            <div className="form-actions"><button className="primary-button" type="submit"><Save size={17} />Crear usuario</button></div>
          </form>
        </div>
        <div className="movements-card">
          <div className="section-header"><div><h3>Usuarios registrados</h3><p>{users.length} usuarios</p></div></div>
          <div className="table-wrapper"><table className="movements-table">
            <thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th><th></th></tr></thead>
            <tbody>{users.map((u) => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
              <td><span className={`status-badge ${u.active ? "status-active" : "status-muted"}`}>{u.active ? "Activo" : "Inactivo"}</span></td>
              <td><button className="secondary-button return-button" onClick={() => toggleUser(u.id)}>{u.active ? "Desactivar" : "Activar"}</button></td></tr>)}</tbody></table></div>
        </div>
      </Page>
    </MainLayout>
  );
}
