# Base de datos — Proyecto YLV

## 1. Tecnologías

- PostgreSQL 17.
- pgAdmin 4.
- psql.
- pg_dump.

## 2. Bases de datos

- YLV: base de datos de desarrollo local.
- YLV_test: base independiente para pruebas.

## 3. Archivos

| Archivo | Descripción |
|---|---|
| schema.sql | Estructura de las 12 tablas. |
| seed.sql | Datos iniciales ficticios. |
| tests.sql | Pruebas automatizadas iniciales. |
| modelo.md | Documentación del modelo de datos. |

## 4. Instalación

Crear una base de datos vacía llamada YLV_test
desde pgAdmin 4.

Desde la raíz del repositorio, ejecutar en PowerShell:

```powershell
$psql = "C:\Program Files\PostgreSQL\17\bin\psql.exe"

& $psql -U postgres -h 127.0.0.1 -p 5432 -d YLV_test -v ON_ERROR_STOP=1 -f ".\database\schema.sql"

& $psql -U postgres -h 127.0.0.1 -p 5432 -d YLV_test -v ON_ERROR_STOP=1 -f ".\database\seed.sql"

& $psql -U postgres -h 127.0.0.1 -p 5432 -d YLV_test -v ON_ERROR_STOP=1 -f ".\database\tests.sql"
```

## 5. Resultados verificados

Fecha: 11/12/2026.

- Restauración de las 12 tablas: exitosa.
- Carga de datos iniciales: exitosa.
- Roles: 4.
- Ubicaciones: 4.
- Categorías: 6.
- Elementos: 6.
- Fichas ficticias: 3.
- Unidades iniciales: 353.
- Pruebas automatizadas: 6 de 6 aprobadas.

## 6. Seguridad

- No publicar contraseñas reales.
- No publicar archivos .env.
- Utilizar datos ficticios para las pruebas.
- Ejecutar las pruebas sobre YLV_test.
- No ejecutar schema.sql sobre una base ya inicializada.

## 7. Pendientes

- Integración con FastAPI.
- Autenticación y autorización por roles.
- Creación segura de usuarios iniciales.
- Automatización de préstamos y devoluciones.
- Control transaccional de movimientos.
- Pruebas de concurrencia.
- Aprobación definitiva del modelo de datos.