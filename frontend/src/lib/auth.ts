import { useSyncExternalStore } from "react";
import type { Role } from "./store";

export interface Session { name: string; email: string; role: Role }
const KEY = "tracelab-session";
let current: Session | null = (() => { try { return JSON.parse(sessionStorage.getItem("tracelab-token") ? localStorage.getItem(KEY) || "null" : "null") as Session | null; } catch { return null; } })();
const ls = new Set<() => void>();
export function login(s: Session) { current = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* sin almacenamiento */ } ls.forEach((l) => l()); }
export function logout() { current = null; sessionStorage.removeItem("tracelab-token"); try { localStorage.removeItem(KEY); } catch { /* sin almacenamiento */ } ls.forEach((l) => l()); }
export function useSession(): Session | null { return useSyncExternalStore((cb) => { ls.add(cb); return () => ls.delete(cb); }, () => current); }

/** Rutas permitidas por rol. */
export const ACCESS: Record<Role, string[]> = {
  "Administrador": ["/", "/inventario", "/registrar", "/ingresos", "/consumos", "/traslados", "/prestamos", "/devoluciones", "/trazabilidad", "/reportes", "/usuarios", "/ubicaciones", "/configuracion"],
  "Encargado de acopio": ["/", "/inventario", "/registrar", "/ingresos", "/consumos", "/traslados", "/prestamos", "/devoluciones", "/trazabilidad", "/reportes"],
  "Responsable de almacén": ["/", "/inventario", "/registrar", "/ingresos", "/traslados", "/trazabilidad", "/reportes"],
  "Instructor": ["/", "/inventario", "/consumos", "/trazabilidad"],
};
