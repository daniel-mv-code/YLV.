# YLV — Guía de instalación y dependencias

## 1. Propósito

Unificar el entorno de desarrollo del equipo YLV. El proyecto utiliza Spec-Driven Development (SDD), un monorepositorio, React, FastAPI y PostgreSQL. SDD no sustituye los gestores de dependencias.

> Estado: preparación y diseño. Los manifiestos y archivos de bloqueo descritos son objetivos de configuración; los comandos de instalación de dependencias requieren que dichos archivos existan. Las librerías adicionales quedan sujetas a aprobación del plan técnico.

## 2. Prerrequisitos

| Herramienta | Versión propuesta | Responsable |
|---|---|---|
| [Visual Studio Code](https://code.visualstudio.com/) | Estable | Todos |
| [Git](https://git-scm.com/downloads) | Estable | Todos |
| [Node.js y npm](https://nodejs.org/) | Node 24 LTS | Isabela |
| [Python](https://www.python.org/downloads/) | 3.12 | Elías y Mora |
| [PostgreSQL](https://www.postgresql.org/download/) | 17 | Elías y Mora |
| [pgAdmin 4](https://www.pgadmin.org/download/) | Estable | Elías y Mora |
| [UV](https://docs.astral.sh/uv/getting-started/installation/) | Estable | Elías y Mora; todos si usan Spec Kit |
| [Postman](https://www.postman.com/downloads/) | Opcional | Todos |
| [GitHub Spec Kit](https://github.com/github/spec-kit) | Pendiente de acordar | Equipo |

Instalar únicamente las herramientas necesarias para cada rol. En equipos compartidos, respetar los permisos institucionales. Verificar las instalaciones en PowerShell:

```powershell
git --version
code --version
node --version
npm --version
python --version
uv --version
psql --version
```

Ejecutar solo las comprobaciones correspondientes al rol. Si `psql` no se reconoce, revisar el PATH o utilizar pgAdmin.

## 3. Clonar el repositorio

Aceptar la invitación de GitHub antes de trabajar.

```powershell
cd "$HOME\Documents"
git clone https://github.com/daniel-mv-code/YLV..git YLV
cd YLV
code .
```

| Integrante | Rama |
|---|---|
| Isabela | `design/frontend` |
| Elías | `design/backend` |
| Mora | `docs/analisis-sdd` |

```powershell
git fetch origin
git switch design/frontend
```

Sustituir la rama por la correspondiente al integrante. Integrar primero la estructura común en `develop` mediante Pull Request y actualizar las ramas de trabajo de forma coordinada.

## 4. Archivos de dependencias

| Archivo | Función |
|---|---|
| `frontend/package.json` | Dependencias y scripts JavaScript |
| `frontend/package-lock.json` | Versiones exactas resueltas por npm |
| `backend/pyproject.toml` | Configuración y dependencias Python |
| `backend/uv.lock` | Versiones exactas resueltas por UV |
| `backend/.python-version` | Versión Python del proyecto |
| `.env.example` | Plantilla de configuración sin secretos |
| `.gitignore` | Exclusiones de archivos locales |

## 5. Backend — FastAPI y UV

UV es la alternativa propuesta a `pip install -r requirements.txt`. Para instalar UV en Windows, se puede usar:

```powershell
winget install --id astral-sh.uv -e
```

Reabrir la terminal y comprobar `uv --version`. Si winget no está disponible, consultar la guía oficial enlazada arriba.

### Configuración propuesta de `backend/pyproject.toml`

```toml
[project]
name = "ylv-backend"
version = "0.1.0"
description = "API REST del sistema YLV"
requires-python = ">=3.12,<3.13"
dependencies = [
    "fastapi",
    "uvicorn[standard]",
    "sqlalchemy",
    "alembic",
    "psycopg[binary]",
    "pydantic-settings",
    "python-dotenv"
]

[dependency-groups]
dev = ["pytest", "httpx", "ruff"]
```

| Dependencia | Función |
|---|---|
| FastAPI | API REST |
| Uvicorn | Servidor ASGI |
| SQLAlchemy | ORM y acceso a datos |
| Alembic | Migraciones |
| Psycopg | Conexión PostgreSQL |
| Pydantic Settings / Python Dotenv | Configuración de entorno |
| Pytest / HTTPX | Pruebas |
| Ruff | Calidad y formato de código |

### Inicialización (solo responsable, tras aprobar el plan)

Crear el manifiesto anterior en `backend/` sin sobrescribir archivos existentes. Desde la raíz:

```powershell
cd backend
uv python pin 3.12
uv lock
uv sync --locked
```

Publicar `pyproject.toml`, `uv.lock` y `.python-version`. No publicar `.venv/`.

### Instalación para compañeros (después de publicar los archivos)

```powershell
cd backend
uv sync --locked
uv run python --version
```

## 6. Frontend — React y npm

Dependencias propuestas: React, React DOM, React Router, Axios, Vite, TypeScript, ESLint, Prettier y Vitest.

El responsable del frontend deberá inicializar React con Vite tras aprobar el plan técnico, respetando los archivos existentes. `package.json` define las dependencias; `npm install` genera o actualiza `package-lock.json`. Ambos deben publicarse.

Cuando los manifiestos estén disponibles, desde la raíz del repositorio:

```powershell
cd frontend
npm ci
```

`npm ci` instala las versiones del archivo de bloqueo. No publicar `node_modules/`. Los comandos de ejecución, como `npm run dev`, estarán disponibles cuando el proyecto y sus scripts estén implementados.

## 7. Base de datos

Instalar PostgreSQL y pgAdmin. El modelo, scripts `database/schema.sql` y `database/seed.sql` están pendientes de diseño. No ejecutar scripts ni migraciones hasta aprobar el modelo y confirmar la conexión a una base de desarrollo. No compartir contraseñas reales en GitHub.

## 8. SDD y Spec Kit

La secuencia de trabajo será: constitución → especificaciones → plan técnico → tareas → implementación → pruebas. Los manifiestos materializan las decisiones técnicas del plan.

La estructura `.specify/` actual está inspirada en Spec Kit; no implica que la herramienta esté instalada. Su instalación e inicialización se coordinarán una sola vez en el repositorio, siguiendo la documentación oficial y revisando posibles conflictos con los archivos existentes.

## 9. Seguridad y control de versiones

Publicar manifiestos y archivos de bloqueo, documentación y plantillas de configuración. Excluir `.env`, credenciales, `.venv/`, `node_modules/`, archivos temporales y claves privadas. Revisar `git status` antes de cada commit. En computadores compartidos, cerrar la sesión personal cuando termine el trabajo.

## 10. Lista de comprobación

- [ ] Prerrequisitos instalados según el rol.
- [ ] Invitación aceptada y repositorio clonado.
- [ ] Rama de trabajo seleccionada y actualizada.
- [ ] Plan técnico aprobado.
- [ ] Manifiestos y archivos de bloqueo publicados.
- [ ] Dependencias instaladas con `uv sync --locked` o `npm ci`.
- [ ] Configuración local sin secretos publicados.
- [ ] Pruebas de funcionamiento cuando exista la implementación.
