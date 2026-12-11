import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function ResourcesChart({ data }: { data: { categoria: string; cantidad: number }[] }) {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <div><h3>Existencias por categoría</h3><p>Unidades registradas en el inventario</p></div>
        <span className="chart-badge">2026</span>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5ece7" />
            <XAxis dataKey="categoria" tick={{ fontSize: 12, fill: "#7a8b80" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#7a8b80" }} axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="cantidad" fill="#078447" radius={[6, 6, 0, 0]} barSize={45} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
