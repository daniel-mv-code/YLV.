import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import type { ReactElement } from "react";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";
import LoansPage from "./pages/LoansPage";
import ReturnsPage from "./pages/ReturnsPage";
import IncomePage from "./pages/IncomePage";
import ConsumptionPage from "./pages/ConsumptionPage";
import TransfersPage from "./pages/TransfersPage";
import TraceabilityPage from "./pages/TraceabilityPage";
import ReportsPage from "./pages/ReportsPage";
import UsersPage from "./pages/UsersPage";
import LocationsPage from "./pages/LocationsPage";
import SettingsPage from "./pages/SettingsPage";
import Login from "./pages/Login";
import { ACCESS, useSession } from "./lib/auth";

/** Exige sesión y verifica que el rol pueda entrar a la ruta. */
function Guard({ children }: { children: ReactElement }) {
  const session = useSession();
  const { pathname } = useLocation();
  if (!session) return <Navigate to="/login" replace />;
  if (!ACCESS[session.role].includes(pathname)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Guard><Dashboard /></Guard>} />
        <Route path="/inventario" element={<Guard><ModulePage module="inventario" /></Guard>} />
        <Route path="/registrar" element={<Guard><ModulePage module="registrar" /></Guard>} />
        <Route path="/ingresos" element={<Guard><IncomePage /></Guard>} />
        <Route path="/consumos" element={<Guard><ConsumptionPage /></Guard>} />
        <Route path="/traslados" element={<Guard><TransfersPage /></Guard>} />
        <Route path="/prestamos" element={<Guard><LoansPage /></Guard>} />
        <Route path="/devoluciones" element={<Guard><ReturnsPage /></Guard>} />
        <Route path="/trazabilidad" element={<Guard><TraceabilityPage /></Guard>} />
        <Route path="/reportes" element={<Guard><ReportsPage /></Guard>} />
        <Route path="/usuarios" element={<Guard><UsersPage /></Guard>} />
        <Route path="/ubicaciones" element={<Guard><LocationsPage /></Guard>} />
        <Route path="/configuracion" element={<Guard><SettingsPage /></Guard>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
