import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Download, PackagePlus, Search, History } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import ResourceForm from "../components/ResourceForm";
import { Page, StatusBadge, statusOf } from "../components/Ui";
import { available, CATEGORIES, downloadCSV, LOCATIONS, useDB } from "../lib/store";

export default function ModulePage({ module }: { module: "inventario" | "registrar" }) {
  const { resources } = useDB();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [loc, setLoc] = useState("");
  const [cat, setCat] = useState("");

  if (module === "registrar") {
    return <MainLayout><Page title="Registrar elemento" subtitle="Registra materiales, herramientas, kits y equipos."><ResourceForm /></Page></MainLayout>;
  }

  const rows = resources.filter((r) =>
    (r.name.toLowerCase().includes(q.toLowerCase()) || r.code.toLowerCase().includes(q.toLowerCase())) &&
    (!loc || r.location === loc) && (!cat || r.category === cat));

  return (
    <MainLayout>
      <Page title="Inventario" subtitle="Existencias, ubicación y disponibilidad en tiempo real."
        action={<Link to="/registrar" className="primary-button"><PackagePlus size={18} />Registrar elemento</Link>}>
        <div className="movements-card">
          <div className="section-header">
            <div><h3>Elementos registrados</h3><p>{resources.length} elementos en el inventario</p></div>
            <button className="secondary-button" onClick={() => downloadCSV("inventario-tracelab.csv", ["Código", "Nombre", "Categoría", "Ubicación", "Cantidad", "Disponible", "Estado"], rows.map((r) => [r.code, r.name, r.category, r.location, r.quantity, available(r), statusOf(r)]))}><Download size={16} />Exportar</button>
          </div>
          <div className="filters-row">
            <div className="search-box-module"><Search size={18} /><input aria-label="Buscar por nombre" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre o código..." /></div>
            <select aria-label="Filtrar por ubicación" value={loc} onChange={(e) => setLoc(e.target.value)}><option value="">Todas las ubicaciones</option>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select>
            <select aria-label="Filtrar por categoría" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">Todas las categorías</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </div>
          <div className="table-wrapper">
            <table className="movements-table">
              <thead><tr><th>Código</th><th>Nombre</th><th>Categoría</th><th>Ubicación</th><th>Existencia</th><th>Disponible</th><th>Estado</th><th>Historial</th></tr></thead>
              <tbody>
                {rows.length ? rows.map((r) => (
                  <tr key={r.code}>
                    <td className="movement-code">{r.code}</td><td>{r.name}</td><td>{r.category}</td><td>{r.location}</td>
                    <td>{r.quantity}</td><td>{available(r)}</td><td><StatusBadge status={statusOf(r)} /></td>
                    <td><Link to={`/trazabilidad?codigo=${r.code}`} title="Ver trazabilidad" aria-label={`Ver trazabilidad de ${r.name}`}><History size={17} /></Link></td>
                  </tr>
                )) : <tr><td colSpan={8}>No hay elementos con esos filtros.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="table-footer">Mostrando {rows.length} de {resources.length} elementos.</div>
        </div>
      </Page>
    </MainLayout>
  );
}
