import type { ReactNode } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { displayStatus, type Resource, type Result, type Status } from "../lib/store";

export function Page({ title, subtitle, action, children }: { title: string; subtitle: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div><h1>{title}</h1><p>{subtitle}</p></div>
        {action}
      </div>
      {children}
    </div>
  );
}

export function Banner({ result }: { result: Result | null }) {
  if (!result) return null;
  return result.ok ? (
    <div className="form-success" role="status"><CheckCircle2 size={19} />{result.message}</div>
  ) : (
    <div className="form-error" role="alert"><AlertCircle size={19} />{result.error}</div>
  );
}

export function Field({ id, label, error, full, children }: { id: string; label: string; error?: string; full?: boolean; children: ReactNode }) {
  return (
    <div className={`form-field${full ? " form-field-full" : ""}${error ? " has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

const cls: Record<Status, string> = { Disponible: "status-active", Prestado: "status-loaned", Dañado: "status-danger", Perdido: "status-danger", Agotado: "status-muted" };
export function StatusBadge({ status }: { status: Status }) { return <span className={`status-badge ${cls[status]}`}>{status}</span>; }
export const statusOf = (r: Resource) => displayStatus(r);

/** Devuelve un mapa de errores para los campos vacíos. */
export function missing(values: Record<string, string | number>, keys: string[]): Record<string, string> {
  const e: Record<string, string> = {};
  for (const k of keys) if (String(values[k] ?? "").trim() === "") e[k] = "Este campo es obligatorio.";
  return e;
}
