import { useMemo, useState } from "react";
import { Download, FileText } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Page } from "../components/Ui";
import { available, downloadCSV, LOCATIONS, today, useDB } from "../lib/store";

export default function ReportsPage() {
  const { resources, movements, loans } = useDB();
  const [from, setFrom] = useState("2026-11-01");
  const [to, setTo] = useState(today());
  const [loc, setLoc] = useState("");

  const inRange = useMemo(() => movements.filter((m) => m.date >= from && m.date <= to && (!loc || m.location === loc)), [movements, from, to, loc]);
  const consumos = inRange.filter((m) => m.type === "Salida");
  const sum = (a: typeof inRange) => a.reduce((s, m) => s + m.quantity, 0);

  return (
    <MainLayout>
      <Page title="Reportes" subtitle="Indicadores y reportes descargables para la toma de decisiones.">
        <div className="movements-card">
          <div className="filters-row">
            <input aria-label="Desde" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            <input aria-label="Hasta" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
            <select aria-label="Ubicación" value={loc} onChange={(e) => setLoc(e.target.value)}><option value="">Todas las ubicaciones</option>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select>
          </div>
          <div className="reports-summary">
            <div><span>Movimientos</span><strong>{inRange.length}</strong></div>
            <div><span>Unidades consumidas</span><strong>{sum(consumos)}</strong></div>
            <div><span>Préstamos pendientes</span><strong>{loans.filter((l) => l.status === "Pendiente").length}</strong></div>
            <div><span>Préstamos vencidos</span><strong>{loans.filter((l) => l.status === "Pendiente" && l.dueDate < today()).length}</strong></div>
          </div>
        </div>
        <div className="movements-card" style={{ marginTop: 25 }}>
          <div className="section-header">
            <div><h3>Reporte de consumos</h3><p>{consumos.length} salidas en el periodo</p></div>
            <button className="primary-button" onClick={() => downloadCSV(`reporte-consumos-${from}_${to}.csv`, ["Fecha", "Código", "Elemento", "Cantidad", "Entregó", "Ubicación", "Detalle (ficha, finalidad, solicitante, autoriza)"], consumos.map((m) => [m.date, m.code, m.name, m.quantity, m.responsible, m.location, m.detail]))}><FileText size={16} />Descargar reporte de consumos</button>
          </div>
          <div className="table-wrapper"><table className="movements-table">
            <thead><tr><th>Fecha</th><th>Elemento</th><th>Cant.</th><th>Entregó</th><th>Detalle</th></tr></thead>
            <tbody>{consumos.length ? consumos.map((m) => <tr key={m.id}><td>{m.date}</td><td>{m.code} · {m.name}</td><td>{m.quantity}</td><td>{m.responsible}</td><td>{m.detail}</td></tr>) : <tr><td colSpan={5}>No hay consumos en el periodo.</td></tr>}</tbody></table></div>
        </div>
        <div className="movements-card" style={{ marginTop: 25 }}>
          <div className="section-header">
            <div><h3>Existencias por ubicación</h3><p>Saldos actuales del inventario</p></div>
            <button className="secondary-button" onClick={() => downloadCSV("existencias-por-ubicacion.csv", ["Ubicación", "Código", "Elemento", "Existencia", "Disponible"], resources.filter((r) => !loc || r.location === loc).map((r) => [r.location, r.code, r.name, r.quantity, available(r)]))}><Download size={16} />Descargar</button>
          </div>
          <div className="table-wrapper"><table className="movements-table">
            <thead><tr><th>Ubicación</th><th>Elementos</th><th>Unidades</th><th>Disponibles</th></tr></thead>
            <tbody>{LOCATIONS.map((l) => { const rs = resources.filter((r) => r.location === l); return <tr key={l}><td>{l}</td><td>{rs.length}</td><td>{rs.reduce((a, r) => a + r.quantity, 0)}</td><td>{rs.reduce((a, r) => a + available(r), 0)}</td></tr>; })}</tbody></table></div>
        </div>
      </Page>
    </MainLayout>
  );
}
