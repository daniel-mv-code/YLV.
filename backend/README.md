# Backend — RETO A

API REST con FastAPI + PostgreSQL para el sistema de gestión de inventarios.

## Stack
- Python 3.11+
- FastAPI 0.111
- SQLAlchemy 2.0 (ORM)
- PostgreSQL (producción) / SQLite (tests)
- JWT con python-jose + passlib/bcrypt

## Estructura
```
backend/
├── app/
│   ├── main.py              ← punto de entrada, CORS, routers
│   ├── core/
│   │   ├── config.py        ← variables de entorno
│   │   ├── database.py      ← engine + get_db
│   │   ├── security.py      ← hash, JWT
│   │   └── deps.py          ← get_usuario_actual, requiere_permiso
│   ├── models/
│   │   ├── usuarios.py
│   │   ├── inventario.py    ← Elemento, Categoria, Ubicacion, Existencia
│   │   ├── prestamos.py     ← Prestamo, Devolucion, Consumo
│   │   └── movimientos.py   ← Movimiento, Incidencia
│   ├── schemas/
│   │   ├── usuarios.py
│   │   ├── inventario.py
│   │   └── prestamos.py     ← también Consumo y Traslado
│   └── routers/
│       ├── auth.py          ← POST /auth/login
│       ├── usuarios.py      ← GET/POST/PATCH /usuarios
│       ├── inventario.py    ← GET/POST /elementos + POST /ingresos
│       ├── prestamos.py     ← POST /prestamos + POST /prestamos/{id}/devolucion
│       ├── consumos.py      ← POST /consumos
│       ├── traslados.py     ← POST /traslados
│       ├── trazabilidad.py  ← GET /movimientos
│       └── reportes.py      ← GET /reportes/consumos + /reportes/indicadores
└── tests/
    └── test_inventario.py   ← PA-01, PA-05, YLV-002-AC01/AC02
```

## Inicio rápido

```bash
# 1. Crear entorno virtual
python -m venv venv
venv\Scripts\activate      # Windows

# 2. Instalar dependencias
pip install -r requirements.txt

# 3. Configurar variables de entorno
copy .env.example .env
# editar .env con tus datos de PostgreSQL

# 4. Crear tablas (Alembic o directo)
python -c "from app.core.database import Base, engine; from app.models import *; Base.metadata.create_all(engine)"

# 5. Iniciar servidor
uvicorn app.main:app --reload

# Documentación interactiva: http://localhost:8000/docs
```

## Ejecutar tests

```bash
pip install pytest httpx
pytest tests/ -v
```

## Endpoints principales

| Método | Ruta | Módulo |
|--------|------|--------|
| POST | /auth/login | auth |
| GET/POST | /usuarios | usuarios |
| PATCH | /usuarios/{id} | usuarios |
| GET/POST | /elementos | inventario |
| POST | /ingresos | ingresos |
| POST | /consumos | consumos |
| POST | /prestamos | prestamos |
| POST | /prestamos/{id}/devolucion | devoluciones |
| POST | /traslados | traslados |
| GET | /movimientos | trazabilidad |
| GET | /reportes/consumos | reportes |
| GET | /reportes/indicadores | reportes |

## Roles y permisos

| Rol | Acceso |
|-----|--------|
| administrador | todo |
| acopio | inventario, ingresos, préstamos, devoluciones, traslados, trazabilidad |
| instructor | inventario, consumos |
| almacen | inventario, trazabilidad, reportes |
