
import { useSyncExternalStore } from "react";
import type { Role } from "./store";

export interface Session {
  name: string;
  email: string;
  role: Role;
}

// Rutas permitidas por rol.
export const ACCESS: Record<Role, string[]> = {
  "Administrador": [
    "/", "/inventario", "/registrar", "/ingresos",
    "/consumos", "/traslados", "/prestamos",
    "/devoluciones", "/trazabilidad", "/reportes",
    "/usuarios", "/ubicaciones", "/configuracion"
  ],
  "Encargado de acopio": [
    "/", "/inventario", "/registrar", "/ingresos",
    "/consumos", "/traslados", "/prestamos",
    "/devoluciones", "/trazabilidad", "/reportes"
  ],
  "Responsable de almacén": [
    "/", "/inventario", "/registrar", "/ingresos",
    "/traslados", "/trazabilidad", "/reportes"
  ],
  "Instructor": [
    "/", "/inventario", "/consumos", "/trazabilidad"
  ],
};

const KEY = "tracelab-session";

// Valida la estructura de los datos de sesión.
function isValidSession(value: unknown): value is Session {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const session = value as Record<string, unknown>;

  return (
    typeof session.name === "string" &&
    session.name.trim().length > 0 &&
    session.name.length <= 150 &&
    typeof session.email === "string" &&
    session.email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(session.email) &&
    typeof session.role === "string" &&
    Object.prototype.hasOwnProperty.call(ACCESS, session.role)
  );
}

// Recupera únicamente sesiones con una estructura válida.
function loadSession(): Session | null {
  try {
    if (!sessionStorage.getItem("tracelab-token")) {
      return null;
    }

    const stored = localStorage.getItem(KEY);

    if (!stored) {
      return null;
    }

    const parsed: unknown = JSON.parse(stored);

    return isValidSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

let current: Session | null = loadSession();

const ls = new Set<() => void>();

// Valida la sesión antes de almacenarla.
export function login(s: Session) {
  if (!isValidSession(s)) {
    logout();
    throw new Error("Datos de sesión inválidos");
  }

  const validatedSession: Session = {
    name: s.name.trim(),
    email: s.email.trim(),
    role: s.role,
  };

  current = validatedSession;

  try {
    localStorage.setItem(
      KEY,
      JSON.stringify(validatedSession)
    );
  } catch {
    // Continúa sin almacenamiento persistente.
  }

  ls.forEach((l) => l());
}

// Elimina los datos de la sesión.
export function logout() {
  current = null;

  try {
    sessionStorage.removeItem("tracelab-token");
    localStorage.removeItem(KEY);
  } catch {
    // Almacenamiento no disponible.
  }

  ls.forEach((l) => l());
}

// Permite consultar la sesión desde React.
export function useSession(): Session | null {
  return useSyncExternalStore(
    (cb) => {
      ls.add(cb);
      return () => ls.delete(cb);
    },
    () => current
  );
}
