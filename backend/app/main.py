from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import auth, usuarios, inventario, prestamos, consumos, traslados, trazabilidad, reportes

app = FastAPI(
    title="Sistema de Gestión de Inventarios — RETO A",
    description="API REST para el Centro de Acopio y ambientes 608, 609 y Taller de Redes.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],   # URL de React en desarrollo
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ──────────────────────────────────────────────────────────
app.include_router(auth.router)           # /auth/login
app.include_router(usuarios.router)       # /usuarios
app.include_router(inventario.router)     # /elementos
app.include_router(inventario.ingreso_router)  # /ingresos
app.include_router(prestamos.router)      # /prestamos
app.include_router(consumos.router)       # /consumos
app.include_router(traslados.router)      # /traslados
app.include_router(trazabilidad.router)   # /movimientos
app.include_router(reportes.router)       # /reportes


@app.get("/", tags=["health"])
def health():
    return {"status": "ok", "version": app.version}

from app.routers import ui
app.include_router(ui.router)
