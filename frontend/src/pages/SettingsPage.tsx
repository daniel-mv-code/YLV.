import { api } from "../lib/store";

import { useEffect, useState, type FormEvent } from "react";
import MainLayout from "../layouts/MainLayout";
import { Settings, Save, CheckCircle2 } from "lucide-react";

type SettingsData = {
  institution: string;
  email: string;
  defaultLocation: string;
  notifications: boolean;
};

const defaultSettings: SettingsData = {
  institution: "SENA",
  email: "",
  defaultLocation: "",
  notifications: true,
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>(defaultSettings);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    void api('/ui/preferences/settings').then(setSettings).catch(e=>setSuccess(String(e)));
  }, []);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try { await api('/ui/preferences/settings',settings); setSuccess('Configuración guardada correctamente'); }
    catch(e) { setSuccess(String(e)); }
  }

  return (
    <MainLayout>
      <div className="dashboard">
        <div className="dashboard-heading">
          <div>
            <h1>Configuración</h1>
            <p>Administra las preferencias generales de TraceLab.</p>
          </div>
        </div>

        <div className="resource-form-card">
          <div className="resource-form-heading">
            <div className="resource-form-icon">
              <Settings size={24} />
            </div>
            <div>
              <h3>Preferencias generales</h3>
              <p>Actualiza la información institucional del sistema.</p>
            </div>
          </div>

          {success && (
            <div className="form-success">
              <CheckCircle2 size={19} />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="settings-institution">
                  Nombre de la institución *
                </label>
                <input
                  id="settings-institution"
                  value={settings.institution}
                  onChange={(event) =>
                    setSettings({
                      ...settings,
                      institution: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="settings-email">
                  Correo de contacto
                </label>
                <input
                  id="settings-email"
                  type="email"
                  value={settings.email}
                  onChange={(event) =>
                    setSettings({ ...settings, email: event.target.value })
                  }
                  placeholder="contacto@institucion.edu.co"
                />
              </div>

              <div className="form-field">
                <label htmlFor="settings-location">
                  Ubicación predeterminada
                </label>
                <input
                  id="settings-location"
                  value={settings.defaultLocation}
                  onChange={(event) =>
                    setSettings({
                      ...settings,
                      defaultLocation: event.target.value,
                    })
                  }
                  placeholder="Ej. Bloque 3"
                />
              </div>

              <div className="form-field form-field-full">
                <label className="settings-checkbox">
                  <input
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={(event) =>
                      setSettings({
                        ...settings,
                        notifications: event.target.checked,
                      })
                    }
                  />
                  Habilitar preferencias de notificaciones
                </label>
              </div>
            </div>

            <p className="form-required-note">
              * Campos obligatorios
            </p>

            <div className="form-actions">
              <button type="submit" className="primary-button">
                <Save size={17} />
                Guardar configuración
              </button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}
