import { useSyncExternalStore } from "react";

export const LOCATIONS = ["Centro de Acopio", "Ambiente 608", "Ambiente 609", "Taller de Redes"] as const;
export const CATEGORIES = ["Material de consumo", "Herramienta", "Kit", "Equipo"] as const;
export const ROLES = ["Administrador", "Encargado de acopio", "Instructor", "Responsable de almacén"] as const;
export type Role = (typeof ROLES)[number];
export type Status = "Disponible" | "Prestado" | "Dañado" | "Perdido" | "Agotado";
export type MoveType = "Ingreso" | "Salida" | "Traslado" | "Préstamo" | "Devolución" | "Novedad";

export interface Resource {
  code: string; name: string; category: string; location: string;
  quantity: number; loaned: number; status: Status; description?: string;
}
export interface Movement {
  id: string; date: string; type: MoveType; code: string; name: string; quantity: number;
  responsible: string; origin?: string; destination?: string; location: string; detail: string;
}
export interface Loan {
  id: string; code: string; name: string; quantity: number; receiver: string; deliverer: string;
  authorizer: string; loanDate: string; dueDate: string; returnDate?: string;
  returnState?: string; notes?: string; status: "Pendiente" | "Cerrado";
}
export interface AppUser { id: string; name: string; email: string; role: Role; active: boolean }
interface DB { resources: Resource[]; movements: Movement[]; loans: Loan[]; users: AppUser[] }
export interface Result { ok: boolean; message?: string; error?: string }

export const today = () => new Date().toISOString().slice(0, 10);
const isConsumable = (c: string) => c === "Material de consumo";
export const available = (r: Resource) => r.quantity - r.loaned;

/** Estado que se muestra: se calcula a partir de existencias y préstamos. */
export function displayStatus(r: Resource): Status {
  if (r.status === "Dañado" || r.status === "Perdido") return r.status;
  if (r.quantity <= 0 || (isConsumable(r.category) && r.quantity === 0)) return "Agotado";
  if (r.loaned >= r.quantity) return "Prestado";
  return "Disponible";
}

let db: DB = {resources:[], movements:[], loans:[], users:[]};
const listeners = new Set<() => void>();
export function useDB(): DB { return useSyncExternalStore(cb=>{listeners.add(cb);return ()=>listeners.delete(cb)},()=>db); }
const base = import.meta.env.VITE_API_URL || 'http://localhost:8000';
export async function api(path:string, body?:unknown) { const token=sessionStorage.getItem('tracelab-token'); const r=await fetch(base+path,{method:body===undefined?'GET':'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})}); const data=await r.json(); if(!r.ok) throw new Error(typeof data.detail==='string'?data.detail:JSON.stringify(data.detail)); return data; }
export async function refresh(){db=await api('/ui/state');listeners.forEach(l=>l());}
async function action(kind:string, body:unknown):Promise<Result>{try{await api('/ui/'+kind,body);await refresh();return {ok:true,message:'Operación registrada'};}catch(e){return {ok:false,error:String(e)};}}
export async function authenticate(email:string,password:string){try{const token=await api('/auth/login',{correo:email,password});sessionStorage.setItem('tracelab-token',token.access_token);const u=await api('/ui/me');await refresh();return u;}catch{sessionStorage.removeItem('tracelab-token');return null;}}
export const addResource=(f:unknown,responsible:string)=>action('resource',{...f as object,responsible});
export const addIncome=(f:unknown)=>action('income',f);
export const consume=(f:unknown)=>action('consume',f);
export const transfer=(f:unknown)=>action('transfer',f);
export const createLoan=(f:unknown)=>action('loan',f);
export const returnLoan=(f:unknown)=>action('return',f);
export const addUser=(f:unknown)=>action('user',f);
export const toggleUser=async(id:string)=>{const r=await action('toggle',{id});if(!r.ok)alert(r.error);};
if(sessionStorage.getItem('tracelab-token')) void refresh().catch(()=>{sessionStorage.removeItem('tracelab-token');localStorage.removeItem('tracelab-session');window.location.reload();});

export function downloadCSV(filename: string, headers: string[], rows: (string | number)[][]) {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [headers, ...rows].map((r) => r.map(esc).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
