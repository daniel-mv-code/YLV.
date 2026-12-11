import { useState, type FormEvent } from "react";
import { Navigate } from "react-router-dom";
import { Leaf, LogIn } from "lucide-react";
import { authenticate } from "../lib/store";
import { login, useSession } from "../lib/auth";

export default function Login() {
  const session = useSession();
  const [email, setEmail] = useState("admin@sena.edu.co");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  if (session) return <Navigate to="/" replace />;

  async function submit(e: FormEvent) {
    e.preventDefault();
    const u = await authenticate(email, password);
    if (!u) { setError("Correo o contraseña incorrectos, o el usuario está inactivo."); return; }
    login({ name: u.name, email: u.email, role: u.role });
  }

  return (
    <div className="login-page">
      <div className="login-hero">
        <div className="brand-icon"><Leaf size={28} /></div>
        <h1>TraceLab</h1>
        <p>Controla, gestiona y haz trazabilidad de los recursos del Centro de Acopio y los ambientes 608, 609 y Taller de Redes.</p>
      </div>
      <form className="login-card" onSubmit={submit} noValidate>
        <h2>Bienvenido a TraceLab</h2>
        <p>Ingresa con tu cuenta institucional</p>
        {error && <div className="form-error" role="alert">{error}</div>}
        <div className="form-field"><label htmlFor="em">Correo institucional</label>
          <input id="em" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></div>
        <div className="form-field"><label htmlFor="pw">Contraseña</label>
          <input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" placeholder="Contraseña institucional" /></div>
        <button className="primary-button" type="submit"><LogIn size={17} />Iniciar sesión</button>
        <div className="login-demo">
          <strong>Cuentas de demostración</strong> (clave definida al inicializar):<br />
          admin@ · acopio@ · almacen@ · instructor@<b>sena.edu.co</b>
        </div>
      </form>
    </div>
  );
}
