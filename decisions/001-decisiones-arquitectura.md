# 001 - Registro de decisiones de arquitectura

## 1. Información general

Proyecto: YLV.

Fecha: 11/12/2026.

Metodología: Spec-Driven Development (SDD) con Kiro.

Estado: propuesta técnica pendiente de aprobación.

## 2. Responsables

- Daniel Mora: documentación, base de datos e integración.
- Isabela: frontend.
- Elías: backend.

## 3. Contexto

El proyecto dispone de documentación inicial, especificaciones
SDD, diagramas UML y una base de datos PostgreSQL.

También dispone de desarrollos iniciales de frontend y backend.

Se busca aprovechar el trabajo existente, resolver las
incompatibilidades y establecer una arquitectura compartida.

## 4. Decisiones tecnológicas

| ID | Decisión propuesta | Justificación |
| --- | --- | --- |
| DEC-01 | React | Conservar el frontend existente. |
| DEC-02 | TypeScript | Mantener el tipado del frontend. |
| DEC-03 | Vite | Mantener la herramienta de construcción. |
| DEC-04 | npm | Gestionar dependencias frontend. |
| DEC-05 | Python y FastAPI | Conservar la API existente. |
| DEC-06 | Uvicorn | Ejecutar el servidor FastAPI. |
| DEC-07 | pip y requirements.txt | Mantener la gestión actual de dependencias Python. |
| DEC-08 | SQLAlchemy | Aprovechar los modelos existentes. |
| DEC-09 | Psycopg2 | Mantener inicialmente el controlador del backend. |
| DEC-10 | Alembic | Gestionar migraciones versionadas. |
| DEC-11 | PostgreSQL 17 | Mantener la base de datos relacional. |
| DEC-12 | Pydantic | Validar solicitudes y respuestas. |
| DEC-13 | JWT | Gestionar la autenticación con expiración. |
| DEC-14 | bcrypt | Mantener compatibilidad con los hashes existentes. |
| DEC-15 | RBAC | Controlar permisos por rol y acción. |
| DEC-16 | Pytest | Ejecutar pruebas del backend. |
| DEC-17 | Vitest | Incorporar pruebas del frontend. |
| DEC-18 | Oxlint | Mantener análisis estático frontend. |
| DEC-19 | Recharts | Visualizar indicadores y estadísticas. |
| DEC-20 | React Router DOM | Gestionar navegación frontend. |
| DEC-21 | Postman | Verificar contratos y endpoints. |
| DEC-22 | Git y GitHub | Controlar versiones e integración. |
| DEC-23 | Kiro | Gestionar especificaciones y automatizaciones. |

Todas las decisiones de esta tabla requieren revisión
y aprobación de los responsables correspondientes.

## 5. Alternativas consideradas

| Aspecto | Alternativas | Selección propuesta |
| --- | --- | --- |
| Dependencias Python | UV o pip | pip |
| Acceso a datos | SQL directo o SQLAlchemy | SQLAlchemy |
| Controlador PostgreSQL | Psycopg 3 o Psycopg2 | Psycopg2 |
| Migraciones | SQL manual o Alembic | Alembic |
| Autenticación | Sesiones o JWT | JWT |
| Hash | Argon2id o bcrypt | bcrypt |
| Persistencia | localStorage o PostgreSQL | PostgreSQL |
| Repositorio | Repositorios separados o monorepo | Monorepo |

Se prioriza la compatibilidad con el desarrollo existente.

La selección no impide evaluar alternativas posteriormente
mediante un nuevo registro de decisión.

## 6. Arquitectura propuesta

Mantener una arquitectura de tres capas:

1. Presentación: React y TypeScript.
2. Lógica de negocio: Python y FastAPI.
3. Persistencia: SQLAlchemy y PostgreSQL.

El backend debe separar:

- Routers.
- Servicios.
- Repositorios.
- Modelos.
- Esquemas.
- Configuración y seguridad.

El frontend no debe acceder directamente a PostgreSQL.

## 7. Decisiones funcionales

| ID | Decisión propuesta |
| --- | --- |
| DF-01 | Mantener los cuatro roles definidos. |
| DF-02 | Validar permisos por acción y alcance de datos. |
| DF-03 | Gestionar existencias por elemento y ubicación. |
| DF-04 | Identificar individualmente los recursos cuando corresponda. |
| DF-05 | Registrar procedencia y responsables de ingresos. |
| DF-06 | Separar solicitud, autorización y entrega de consumos. |
| DF-07 | Registrar cantidad y ubicación de préstamos. |
| DF-08 | Implementar inicialmente devoluciones completas. |
| DF-09 | Separar autorización, ejecución y recepción de traslados. |
| DF-10 | Registrar custodios y responsables. |
| DF-11 | Conservar el historial de movimientos. |
| DF-12 | Mantener CSV y evaluar exportaciones Excel y PDF. |
| DF-13 | Incorporar alertas e indicadores automáticos. |
| DF-14 | Restringir consultas según el rol. |
| DF-15 | Aprobar catálogos y transiciones de estados. |

## 8. Decisiones de integración

### DI-01. Contratos API

Utilizar el prefijo /api/v1/.

Definir métodos HTTP, parámetros, solicitudes,
respuestas y códigos de error antes de integrar.

### DI-02. Persistencia centralizada

PostgreSQL será la fuente principal de los datos
de negocio.

El almacenamiento local del navegador no deberá
sustituir la persistencia del servidor.

### DI-03. Compatibilidad de modelos

Revisar los modelos SQLAlchemy frente al esquema
SQL de PostgreSQL.

Las diferencias deberán resolverse mediante cambios
coordinados y migraciones verificadas.

### DI-04. Conservación de datos

No eliminar ni reemplazar la base de datos existente
sin respaldo, revisión y aprobación.

### DI-05. Identidad del producto

YLV se mantiene como nombre del proyecto.

El nombre comercial TraceLab deberá confirmarse
con los integrantes del equipo.

## 9. Seguridad

- Validar autenticación desde el backend.
- Validar autorización por acción.
- Comprobar que las cuentas estén activas.
- Verificar la expiración de los tokens.
- Utilizar hashing seguro para contraseñas.
- Utilizar variables de entorno.
- No publicar secretos ni credenciales.
- Validar entradas y utilizar consultas parametrizadas.
- Registrar operaciones relevantes.
- Utilizar transacciones en operaciones de inventario.
- Prevenir modificaciones concurrentes inconsistentes.

## 10. Consecuencias de las decisiones

### Frontend

- Conservar las interfaces existentes.
- Implementar autenticación.
- Incorporar servicios de consumo de API.
- Sustituir datos locales de negocio.
- Adaptar interfaces a los permisos autorizados.
- Completar funcionalidades faltantes.

### Backend

- Revisar modelos SQLAlchemy.
- Configurar migraciones Alembic.
- Separar servicios y repositorios.
- Unificar rutas bajo /api/v1/.
- Corregir permisos por acción.
- Ampliar pruebas automatizadas.

### Base de datos

- Conservar el esquema inicial como referencia.
- Diseñar migraciones necesarias.
- Revisar restricciones e integridad.
- Mantener datos iniciales reproducibles.
- Actualizar pruebas SQL.
- Documentar los cambios del modelo.

### Documentación

- Actualizar los documentos Steering.
- Actualizar las nueve especificaciones SDD.
- Actualizar diagramas UML.
- Actualizar matriz de roles y permisos.
- Actualizar matriz de trazabilidad.
- Documentar contratos API.

## 11. Decisiones todavía pendientes

- Aprobación definitiva de roles y permisos.
- Aprobación del controlador PostgreSQL.
- Estrategia inicial de migraciones Alembic.
- Duración definitiva y gestión de tokens.
- Identificación individual de recursos.
- Gestión de kits y cantidades.
- Solicitudes y autorizaciones independientes.
- Devoluciones parciales.
- Recepción de traslados.
- Catálogos de estados.
- Formatos definitivos de reportes.
- Alcance del componente inteligente.
- Política de retención y respaldos.
- Métricas de rendimiento.
- Entorno de despliegue.
- Nombre comercial del sistema.

## 12. Aprobación

| Responsable | Área | Estado | Fecha |
| --- | --- | --- | --- |
| Daniel Mora | Documentación y base de datos | Pendiente | - |
| Isabela | Frontend | Pendiente | - |
| Elías | Backend | Pendiente | - |

## 13. Control de cambios

Las decisiones deberán aprobarse antes de modificar
las funcionalidades correspondientes.

Cada cambio deberá registrar:

- Identificador de la decisión.
- Fecha.
- Responsable.
- Justificación.
- Consecuencias.
- Requerimientos afectados.
- Pruebas relacionadas.
- Estado de aprobación.

## 14. Alcance

Este documento registra propuestas de arquitectura.

No representa una aprobación formal del equipo ni
certifica que las aplicaciones existentes funcionen
correctamente.

La integración y las pruebas deberán realizarse
en etapas posteriores.
