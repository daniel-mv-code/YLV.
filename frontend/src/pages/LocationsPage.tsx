import MainLayout from "../layouts/MainLayout";
import { Page, StatusBadge, statusOf } from "../components/Ui";
import { LOCATIONS, useDB } from "../lib/store";

export default function LocationsPage() {
  const { resources } = useDB();
  return (
    <MainLayout>
      <Page title="Ubicaciones" subtitle="Dónde está cada recurso: Centro de Acopio, ambientes 608, 609 y Taller de Redes.">
        {LOCATIONS.map((l) => {
          const rs = resources.filter((r) => r.location === l);
          return (
            <div className="movements-card" key={l} style={{ marginBottom: 25 }}>
              <div className="section-header"><div><h3>{l}</h3><p>{rs.length} elementos · {rs.reduce((a, r) => a + r.quantity, 0)} unidades</p></div></div>
              <div className="table-wrapper"><table className="movements-table">
                <thead><tr><th>Código</th><th>Elemento</th><th>Categoría</th><th>Existencia</th><th>Estado</th></tr></thead>
                <tbody>{rs.length ? rs.map((r) => <tr key={r.code}><td className="movement-code">{r.code}</td><td>{r.name}</td><td>{r.category}</td><td>{r.quantity}</td><td><StatusBadge status={statusOf(r)} /></td></tr>) : <tr><td colSpan={5}>Sin elementos en esta ubicación.</td></tr>}</tbody></table></div>
            </div>
          );
        })}
      </Page>
    </MainLayout>
  );
}
