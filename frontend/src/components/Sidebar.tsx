
import { NavLink } from "react-router-dom";
import { ACCESS, useSession } from "../lib/auth";

import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ArrowDownToLine,
  ArrowUpFromLine,
  ArrowLeftRight,
  ClipboardCheck,
  History,
  ChartNoAxesCombined,
  MoveRight,
  Users,
  MapPin,
  Settings,
  Leaf,
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", path: "/", icon: LayoutDashboard },
  { title: "Inventario", path: "/inventario", icon: Package },
  { title: "Registrar recurso", path: "/registrar", icon: PlusCircle },
  { title: "Ingresos", path: "/ingresos", icon: ArrowDownToLine },
  { title: "Salidas de consumo", path: "/consumos", icon: ArrowUpFromLine },
  { title: "Traslados", path: "/traslados", icon: MoveRight },
  { title: "Préstamos", path: "/prestamos", icon: ArrowLeftRight },
  { title: "Devoluciones", path: "/devoluciones", icon: ClipboardCheck },
  { title: "Trazabilidad", path: "/trazabilidad", icon: History },
  { title: "Reportes", path: "/reportes", icon: ChartNoAxesCombined },
  { title: "Usuarios", path: "/usuarios", icon: Users },
  { title: "Ubicaciones", path: "/ubicaciones", icon: MapPin },
  { title: "Configuración", path: "/configuracion", icon: Settings },
];

export default function Sidebar() {
  const session = useSession();
  const allowed = session ? ACCESS[session.role] : [];
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Leaf size={25} />
        </div>

        <div>
          <h2>TraceLab</h2>
          <p>SENA · ADSO</p>
        </div>
      </div>

      <div className="sidebar-section-title">
        MENÚ PRINCIPAL
      </div>

      <nav className="sidebar-menu">
        {menuItems.filter((item) => allowed.includes(item.path)).map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "menu-link active" : "menu-link"
              }
            >
              <Icon size={19} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-icon">
          <Leaf size={18} />
        </div>

        <div>
          <p>TraceLab</p>
          <span>Gestión inteligente</span>
        </div>
      </div>
    </aside>
  );
}
