import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, Menu, LogOut } from "lucide-react";
import { logout, useSession } from "../lib/auth";
import { available, displayStatus, today, useDB } from "../lib/store";

export default function Header() {
  const session = useSession();
  const navigate = useNavigate();
  const { loans, resources } = useDB();
  const [q, setQ] = useState("");
  const alerts = loans.filter((l) => l.status === "Pendiente" && l.dueDate < today()).length +
    resources.filter((r) => displayStatus(r) === "Agotado" || (r.category === "Material de consumo" && available(r) <= 5)).length;
  const initials = (session?.name ?? "?").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  function search(e: FormEvent) { e.preventDefault(); navigate(`/inventario?q=${encodeURIComponent(q)}`); }

  return (
    <header className="top-header">
      <button className="mobile-menu-button" aria-label="Menú"><Menu size={22} /></button>
      <form className="header-search" onSubmit={search} role="search">
        <Search size={18} />
        <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar recursos o códigos y presiona Enter..." aria-label="Buscar en el inventario" />
      </form>
      <div className="header-right">
        <button className="notification-button" onClick={() => navigate("/")} aria-label={`${alerts} alertas`} title={`${alerts} alertas`}>
          <Bell size={20} />{alerts > 0 && <span className="notification-dot" />}
        </button>
        <div className="header-divider" />
        <div className="user-profile">
          <div className="user-avatar">{initials}</div>
          <div className="user-info"><strong>{session?.name}</strong><span>{session?.role}</span></div>
        </div>
        <button className="notification-button" onClick={() => { logout(); navigate("/login"); }} aria-label="Cerrar sesión" title="Cerrar sesión"><LogOut size={19} /></button>
      </div>
    </header>
  );
}
