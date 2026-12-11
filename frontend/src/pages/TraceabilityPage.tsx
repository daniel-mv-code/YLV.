import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Download } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Page } from "../components/Ui";
import { downloadCSV, LOCATIONS, useDB, type MoveType } from "../lib/store";

const TYPES: MoveType[] = ["Ingreso", "Salida", "Traslado", "Préstamo", "Devolución", "Novedad"];

export default function TraceabilityPage() {
  const { resources, movements } = useDB();
  const [params] = useSearchParams();
  const [code, setCode] = useState(params.get("codigo") ?? "");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [loc, setLoc] = useState("");
  const [type, setType] = useState("");

  const rows = useMemo(() => movements.filter((m) =>
    (!code || m.code === code) && (!from || m.date >= from) && (!to || m.date <= to) &&
    (!loc || m.location === loc || m.origin === loc || m.destination === loc) && (!type || m.type === type)
  ).sort((a, b) => b.date.localeCompare(a.date)), [movements, code, from, to, loc, type]);

  const balances = LOCATIONS.map((l) => ({ l, units: resources.filter((r) => r.location === l).reduce((a, r) => a + r.quantity, 0), items: resources.filter((r) => r.location === l).length }));

  return (
    <MainLayout>
      <Page title="Trazabilidad" subtitle="Historial completo de ingresos, traslados, préstamos, devoluciones e incidencias.">
        <div className="reports-summary">
          {balances.map((b) => <div key={b.l}><span>{b.l}</span><strong>{b.units}</strong><span>{b.items} elementos</span></div>)}
        </div>
        <div className="movements-card" style={{ marginTop: 25 }}>
          <div className="section-header">
            <div><h3>Movimientos</h3><p>{rows.length} registros</p></div>
            <button className="secondary-button" onClick={() => downloadCSV("trazabilidad-tracelab.csv", ["Fecha", "Tipo", "Código", "Elemento", "Cantidad", "Responsable", "Origen", "Destino", "Ubicación", "Detalle"], rows.map((m) => [m.date, m.type, m.code, m.name, m.quantity, m.responsible, m.origin ?? "", m.destination ?? "", m.location, m.detail]))}><Download size={16} />Exportar</button>
          </div>
          <div className="filters-row">
            <select aria-label="Elemento" value={code} onChange={(e) => setCode(e.target.value)}><option value="">Todos los elementos</option>{resources.map((r) => <option key={r.code} value={r.code}>{r.code} · {r.name}</option>)}</select>
            <select aria-label="Ubicación" value={loc} onChange={(e) => setLoc(e.target.value)}><option value="">Todas las ubicaciones</option>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select>
            <select aria-label="Tipo de movimiento" value={type} onChange={(e) => setType(e.target.value)}><option value="">Todos los tipos</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
            <input aria-label="Desde" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            <input aria-label="Hasta" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <div className="table-wrapper"><table className="movements-table">
            <thead><tr><th>Fecha</th><th>Tipo</th><th>Elemento</th><th>Cant.</th><th>Responsable / custodio</th><th>Origen → destino</th><th>Detalle</th></tr></thead>
            <tbody>{rows.length ? rows.map((m) => (
              <tr key={m.id}><td>{m.date}</td><td><span className={`status-badge move-${m.type.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}>{m.type}</span></td>
                <td><strong>{m.code}</strong><br />{m.name}</td><td>{m.quantity}</td><td>{m.responsible}</td>
                <td>{m.origin ? `${m.origin} → ${m.destination}` : m.location}</td><td>{m.detail}</td></tr>
            )) : <tr><td colSpan={7}>No hay movimientos con esos filtros.</td></tr>}</tbody></table></div>
        </div>
      </Page>
    </MainLayout>
  );
}
