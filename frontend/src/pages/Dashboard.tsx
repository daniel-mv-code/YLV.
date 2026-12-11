import { Link } from "react-router-dom";
import { Package, CheckCircle2, ArrowLeftRight, AlertTriangle, Clock } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import ResourcesChart from "../components/ResourcesChart";
import { Page } from "../components/Ui";
import { available, CATEGORIES, displayStatus, today, useDB } from "../lib/store";

export default function Dashboard() {
  const { resources, loans, movements } = useDB();
  const pending = loans.filter((l) => l.status === "Pendiente");
  const overdue = pending.filter((l) => l.dueDate < today());
  const low = resources.filter((r) => r.category === "Material de consumo" && available(r) <= 5);
  const out = resources.filter((r) => displayStatus(r) === "Agotado" || displayStatus(r) === "Dañado" || displayStatus(r) === "Perdido");
  const alerts = [
    ...overdue.map((l) => ({ level: "red", title: `Préstamo vencido: ${l.name}`, description: `${l.receiver} debía devolverlo el ${l.dueDate}.` })),
    ...low.map((r) => ({ level: "orange", title: `Bajo stock: ${r.name}`, description: `Quedan ${available(r)} unidades en ${r.location}.` })),
    ...out.map((r) => ({ level: "red", title: `${r.name}: ${displayStatus(r)}`, description: `Ubicación: ${r.location}.` })),
  ];
  const stats = [
    { title: "Elementos registrados", value: resources.length, description: `${resources.reduce((a, r) => a + r.quantity, 0)} unidades en total`, icon: Package, color: "green" },
    { title: "Disponibles", value: resources.filter((r) => displayStatus(r) === "Disponible").length, description: "Listos para usar o prestar", icon: CheckCircle2, color: "blue" },
    { title: "Préstamos activos", value: pending.length, description: `${overdue.length} vencidos`, icon: ArrowLeftRight, color: "orange" },
    { title: "Alertas", value: alerts.length, description: "Requieren revisión", icon: AlertTriangle, color: "red" },
  ];
  const data = CATEGORIES.map((c) => ({ categoria: c, cantidad: resources.filter((r) => r.category === c).reduce((a, r) => a + r.quantity, 0) }));

  return (
    <MainLayout>
      <Page title="Dashboard" subtitle="Indicadores del inventario, préstamos y alertas en tiempo real.">
        <div className="stats-grid">
          {stats.map((s) => { const Icon = s.icon; return (
            <div className="stat-card" key={s.title}>
              <div className="stat-top"><div className={`stat-icon ${s.color}`}><Icon size={22} /></div></div>
              <p className="stat-title">{s.title}</p><h2>{s.value}</h2><p className="stat-description">{s.description}</p>
            </div>); })}
        </div>
        <div className="dashboard-grid">
          <ResourcesChart data={data} />
          <div className="alerts-card">
            <div className="section-header"><div><h3>Alertas del sistema</h3><p>Situaciones que requieren atención</p></div><span className="alert-count">{alerts.length}</span></div>
            <div className="alerts-list">
              {alerts.length ? alerts.slice(0, 5).map((a, i) => (
                <div className="alert-item" key={i}><div className={`alert-icon ${a.level}`}><AlertTriangle size={18} /></div><div><h4>{a.title}</h4><p>{a.description}</p></div></div>
              )) : <p>Sin alertas por ahora.</p>}
            </div>
          </div>
        </div>
        <div className="movements-card">
          <div className="section-header"><div><h3>Movimientos recientes</h3><p>Últimos registros de actividad</p></div><Link to="/trazabilidad" className="secondary-button">Ver historial</Link></div>
          <div className="table-wrapper"><table className="movements-table">
            <thead><tr><th>Fecha</th><th>Tipo</th><th>Elemento</th><th>Cant.</th><th>Responsable</th><th>Ubicación</th></tr></thead>
            <tbody>{movements.slice(0, 6).map((m) => <tr key={m.id}><td>{m.date}</td><td>{m.type}</td><td>{m.name}</td><td>{m.quantity}</td><td>{m.responsible}</td><td>{m.location}</td></tr>)}</tbody></table></div>
          <div className="table-footer"><Clock size={15} />Datos guardados en este navegador</div>
        </div>
      </Page>
    </MainLayout>
  );
}
