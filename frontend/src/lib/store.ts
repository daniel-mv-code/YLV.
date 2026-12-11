
/// <reference types="vite/client" />

import { useSyncExternalStore } from "react";

export const LOCATIONS = [
  "Centro de Acopio",
  "Ambiente 608",
  "Ambiente 609",
  "Taller de Redes"
] as const;

export const CATEGORIES = [
  "Material de consumo",
  "Herramienta",
  "Kit",
  "Equipo"
] as const;

export const ROLES = [
  "Administrador",
  "Encargado de acopio",
  "Instructor",
  "Responsable de almacén"
] as const;

export type Role = (typeof ROLES)[number];

export type Status =
  | "Disponible"
  | "Prestado"
  | "Dañado"
  | "Perdido"
  | "Agotado";

export type MoveType =
  | "Ingreso"
  | "Salida"
  | "Traslado"
  | "Préstamo"
  | "Devolución"
  | "Novedad";

export interface Resource {
  code: string;
  name: string;
  category: string;
  location: string;
  quantity: number;
  loaned: number;
  status: Status;
  description?: string;
}

export interface Movement {
  id: string;
  date: string;
  type: MoveType;
  code: string;
  name: string;
  quantity: number;
  responsible: string;
  origin?: string;
  destination?: string;
  location: string;
  detail: string;
}

export interface Loan {
  id: string;
  code: string;
  name: string;
  quantity: number;
  receiver: string;
  deliverer: string;
  authorizer: string;
  loanDate: string;
  dueDate: string;
  returnDate?: string;
  returnState?: string;
  notes?: string;
  status: "Pendiente" | "Cerrado";
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
}

interface DB {
  resources: Resource[];
  movements: Movement[];
  loans: Loan[];
  users: AppUser[];
}

export interface Result {
  ok: boolean;
  message?: string;
  error?: string;
}

const TOKEN_KEY = "tracelab-token";

export const today = () =>
  new Date().toISOString().slice(0, 10);

const isConsumable = (c: string) =>
  c === "Material de consumo";

export const available = (r: Resource) =>
  r.quantity - r.loaned;

// Calcula el estado del recurso.
export function displayStatus(r: Resource): Status {
  if (r.status === "Dañado" || r.status === "Perdido") {
    return r.status;
  }

  if (
    r.quantity <= 0 ||
    (isConsumable(r.category) && r.quantity === 0)
  ) {
    return "Agotado";
  }

  if (r.loaned >= r.quantity) {
    return "Prestado";
  }

  return "Disponible";
}

// Estado global de la aplicación.
let db: DB = {
  resources: [],
  movements: [],
  loans: [],
  users: []
};

const listeners = new Set<() => void>();

// Suscripción al estado global de React.
export function useDB(): DB {
  return useSyncExternalStore(
    (cb: () => void) => {
      listeners.add(cb);

      return () => {
        listeners.delete(cb);
      };
    },
    () => db
  );
}

// Dirección del backend.
const base: string =
  import.meta.env.VITE_API_URL ||
  "http://localhost:8000";

// Valida el formato del token JWT.
function isValidToken(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= 8192 &&
    /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(value)
  );
}

// Recupera únicamente tokens con formato válido.
function getToken(): string | null {
  const token = sessionStorage.getItem(TOKEN_KEY);

  if (!isValidToken(token)) {
    sessionStorage.removeItem(TOKEN_KEY);
    return null;
  }

  return token;
}

// Comunicación entre frontend y backend.
export async function api(
  path: string,
  body?: unknown
) {
  const token = getToken();

  const r = await fetch(base + path, {
    method: body === undefined ? "GET" : "POST",

    headers: {
      "Content-Type": "application/json",
      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {})
    },

    ...(body === undefined
      ? {}
      : { body: JSON.stringify(body) })
  });

  const data = await r.json();

  if (!r.ok) {
    throw new Error(
      typeof data.detail === "string"
        ? data.detail
        : JSON.stringify(data.detail)
    );
  }

  return data;
}

// Actualiza los datos desde el backend.
export async function refresh() {
  db = await api("/ui/state");

  listeners.forEach((l) => l());
}

// Ejecuta operaciones contra la API.
async function action(
  kind: string,
  body: unknown
): Promise<Result> {
  try {
    await api("/ui/" + kind, body);

    await refresh();

    return {
      ok: true,
      message: "Operación registrada"
    };

  } catch (e) {
    return {
      ok: false,
      error: String(e)
    };
  }
}

// Autenticación del usuario.
export async function authenticate(
  email: string,
  password: string
) {
  try {
    sessionStorage.removeItem(TOKEN_KEY);

    const response = await api("/auth/login", {
      correo: email.trim(),
      password
    });

    const accessToken: unknown =
      response?.access_token;

    if (!isValidToken(accessToken)) {
      throw new Error("Token de acceso inválido");
    }

    sessionStorage.setItem(
      TOKEN_KEY,
      accessToken
    );

    const u = await api("/ui/me");

    await refresh();

    return u;

  } catch {
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("tracelab-session");

    return null;
  }
}

// Registrar recursos.
export const addResource = (
  f: unknown,
  responsible: string
) => action("resource", {
  ...f as object,
  responsible
});

// Registrar ingresos.
export const addIncome = (f: unknown) =>
  action("income", f);

// Registrar consumos.
export const consume = (f: unknown) =>
  action("consume", f);

// Registrar traslados.
export const transfer = (f: unknown) =>
  action("transfer", f);

// Registrar préstamos.
export const createLoan = (f: unknown) =>
  action("loan", f);

// Registrar devoluciones.
export const returnLoan = (f: unknown) =>
  action("return", f);

// Registrar usuarios.
export const addUser = (f: unknown) =>
  action("user", f);

// Activar o desactivar usuarios.
export const toggleUser = async (id: string) => {
  const r = await action("toggle", { id });

  if (!r.ok) {
    alert(r.error);
  }
};

// Recupera los datos cuando existe una sesión.
if (getToken()) {
  void refresh().catch(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("tracelab-session");

    window.location.reload();
  });
}

// Exportación de reportes CSV.
export function downloadCSV(
  filename: string,
  headers: string[],
  rows: (string | number)[][]
) {
  const esc = (v: string | number) =>
    `"${String(v).replace(/"/g, '""')}"`;

  const csv = [headers, ...rows]
    .map((r) => r.map(esc).join(","))
    .join("\r\n");

  const url = URL.createObjectURL(
    new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8"
    })
  );

  const a = document.createElement("a");

  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}
