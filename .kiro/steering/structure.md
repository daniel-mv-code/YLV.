---
inclusion: always
---

# Project Structure — YLV

## Estado del documento

Versión: 2.0.
Fecha: 11/12/2026.

Estructura actualizada a partir del análisis del
frontend, backend y base de datos existentes.

La estructura objetivo está pendiente de aprobación
formal del equipo.

## 1. Organización del repositorio

YLV utiliza un monorepositorio que centraliza:

- Frontend.
- Backend.
- Base de datos.
- Documentación.
- Especificaciones SDD.
- Pruebas.
- Evidencias.
- Decisiones de arquitectura.

Esta organización facilita el trabajo colaborativo,
la trazabilidad y la integración de los componentes.

## 2. Estructura general

YLV/
├── .kiro/
│   ├── steering/
│   │   ├── product.md
│   │   ├── tech.md
│   │   └── structure.md
│   ├── specs/
│   │   ├── 001-usuarios/
│   │   ├── 002-inventario/
│   │   ├── 003-ingresos/
│   │   ├── 004-consumos/
│   │   ├── 005-prestamos/
│   │   ├── 006-devoluciones/
│   │   ├── 007-traslados/
│   │   ├── 008-trazabilidad/
│   │   └── 009-reportes/
│   └── hooks/
├── frontend/
├── backend/
├── database/
├── docs/
├── tests/
├── decisions/
├── evidencias/
├── README.md
├── INSTALLATION.md
└── .gitignore

La estructura representa la organización objetivo.

Algunos componentes requieren implementación,
integración o configuración adicional.

## 3. Steering

Ubicación: .kiro/steering/

Archivos:

- product.md: contexto, objetivos y alcance.
- tech.md: tecnologías y estándares técnicos.
- structure.md: organización y responsabilidades.

Los documentos Steering deben mantenerse
sincronizados con las decisiones aprobadas.

## 4. Especificaciones SDD

Ubicación: .kiro/specs/

Cada módulo debe contener:

- requirements.md: requerimientos y criterios EARS.
- design.md: diseño técnico y contratos.
- tasks.md: tareas de implementación y validación.

Estructura:

modulo/
├── requirements.md
├── design.md
└── tasks.md

Las especificaciones deben actualizarse antes de
modificar las funcionalidades correspondientes.

No duplicar especificaciones independientes
fuera de esta ubicación.

## 5. Frontend

Ubicación: frontend/

Responsable: Isabela.

Rama: design/frontend.

Tecnologías de referencia:

- React.
- TypeScript.
- Vite.
- npm.
- React Router DOM.
- Recharts.
- Lucide React.
- Oxlint.

### Estructura objetivo

frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── layouts/
│   ├── services/
│   ├── hooks/
│   ├── routes/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
└── .env.example

La estructura deberá adaptarse al frontend existente
sin eliminar componentes funcionales innecesariamente.

### Responsabilidades

- assets: imágenes y recursos estáticos.
- components: componentes reutilizables.
- pages: pantallas de los módulos.
- layouts: estructuras generales de interfaz.
- services: comunicación con la API REST.
- hooks: lógica reutilizable de React.
- routes: navegación y protección de rutas.
- types: interfaces y tipos TypeScript.
- utils: funciones auxiliares.

### Reglas

- No acceder directamente a PostgreSQL.
- Centralizar las peticiones HTTP.
- Mantener contratos compatibles con el backend.
- Gestionar estados de carga y errores.
- Validar formularios.
- Adaptar interfaces según permisos.
- No utilizar localStorage como persistencia
  principal de datos de negocio.
- Conservar las interfaces existentes cuando
  cumplan los requerimientos aprobados.

## 6. Backend

Ubicación: backend/

Responsable: Elías.

Rama: design/backend.

Tecnologías de referencia:

- Python.
- FastAPI.
- Uvicorn.
- pip.
- SQLAlchemy.
- Psycopg2.
- Pydantic.
- JWT.
- bcrypt.

Herramientas propuestas:

- Alembic.
- Pytest.

### Estructura objetivo

backend/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── core/
│   ├── routers/
│   ├── services/
│   ├── repositories/
│   ├── models/
│   ├── schemas/
│   └── utils/
├── tests/
├── alembic/
│   └── versions/
├── alembic.ini
├── requirements.txt
└── .env.example

La configuración de Alembic está pendiente.

Las carpetas services y repositories deberán
completarse progresivamente.

### Responsabilidades

- main.py: inicialización de FastAPI.
- core: configuración, conexión y seguridad.
- routers: endpoints HTTP.
- services: lógica y reglas de negocio.
- repositories: acceso a datos.
- models: modelos SQLAlchemy.
- schemas: validación mediante Pydantic.
- utils: funciones reutilizables.
- tests: pruebas automatizadas.
- alembic: migraciones versionadas.

### Reglas

- No concentrar toda la lógica en los routers.
- Validar permisos desde el backend.
- Utilizar el prefijo /api/v1/.
- Mantener modelos compatibles con PostgreSQL.
- Utilizar transacciones en operaciones críticas.
- Validar disponibilidad dentro de las transacciones.
- Evitar modificaciones concurrentes inconsistentes.
- No publicar credenciales.
- No ejecutar cambios automáticos del esquema
  sin una estrategia de migraciones aprobada.

## 7. Base de datos

Ubicación: database/

Responsable: Daniel Mora.

Rama: docs/analisis-sdd.

Tecnologías:

- PostgreSQL 17.
- pgAdmin 4.
- SQL.

### Estructura actual

database/
├── schema.sql
├── seed.sql
├── tests.sql
├── modelo.md
└── README.md

### Responsabilidades

- schema.sql: esquema inicial de PostgreSQL.
- seed.sql: datos iniciales reproducibles.
- tests.sql: pruebas de integridad.
- modelo.md: documentación del modelo relacional.
- README.md: instrucciones de instalación y pruebas.

### Estado actual

- Base de datos de desarrollo: YLV.
- Base de datos de pruebas: YLV_test.
- Doce tablas iniciales.
- Seis pruebas SQL automatizadas verificadas.

### Migraciones

Se propone utilizar Alembic dentro de backend/alembic/.

Las migraciones deberán coordinarse entre Daniel y Elías.

No mantener dos historiales independientes
de migraciones para el mismo esquema.

El archivo schema.sql representa el esquema inicial
de referencia.

Una vez configurado Alembic, deberá documentarse
el procedimiento para crear una base nueva o
actualizar una base existente.

No aplicar migraciones sobre YLV sin probarlas
previamente en un entorno aislado.

## 8. Documentación

Ubicación: docs/

docs/
├── 00-documento-original/
├── 01-analisis/
├── 02-requerimientos/
├── 03-historias-de-usuario/
├── 04-reglas-de-negocio/
├── 05-roles-permisos/
├── 06-diagramas-uml/
├── 07-base-datos/
├── 08-arquitectura/
├── 09-diseno-de-interfaces/
├── 10-trazabilidad/
├── 11-plan-de-pruebas/
└── 12-planificacion/

La documentación debe mantenerse sincronizada
con las especificaciones SDD.

### Diagramas UML

Ubicación: docs/06-diagramas-uml/

Archivos:

- 01-casos-de-uso.puml
- 02-diagrama-clases.md
- 03-diagramas-secuencia.md
- 04-diagramas-actividades.md
- 05-diagrama-componentes.md
- 06-diagramas-estados.md
- 05 - Modelado UML preliminar.md

El documento de modelado preliminar funciona
como índice general de diagramas.

La validación gráfica y aprobación definitiva
están pendientes.

## 9. Contratos API

Ubicación propuesta:

docs/08-arquitectura/contratos-api.md

Debe contener:

- Rutas.
- Métodos HTTP.
- Parámetros.
- Cuerpos de solicitud.
- Respuestas.
- Roles autorizados.
- Códigos de error.
- Reglas de negocio.

Los contratos deben coincidir con las especificaciones
design.md de cada módulo.

FastAPI deberá generar documentación OpenAPI
coherente con los contratos aprobados.

## 10. Pruebas

### Frontend

Ubicación propuesta: frontend/src/

Pruebas de componentes, formularios y navegación.

Herramienta propuesta: Vitest.

### Backend

Ubicación: backend/tests/

Pruebas unitarias, servicios, repositorios,
autenticación y endpoints.

Herramienta propuesta: Pytest.

### Base de datos

Ubicación: database/tests.sql

Pruebas de restricciones e integridad.

### Integración

Ubicación: tests/

Pruebas de aceptación, integración y extremo a extremo.

No utilizar datos reales en pruebas destructivas.

## 11. Decisiones de arquitectura

Ubicación: decisions/

decisions/
├── pendientes.md
└── 001-decisiones-arquitectura.md

Cada decisión debe registrar:

- Identificador.
- Contexto.
- Problema.
- Alternativas.
- Decisión propuesta o adoptada.
- Justificación.
- Consecuencias.
- Fecha.
- Responsable.
- Estado de aprobación.

No considerar una propuesta como aprobada
sin confirmación de los responsables.

## 12. Evidencias

Ubicación: evidencias/

Estructura propuesta:

evidencias/
├── base-datos/
├── frontend/
├── backend/
├── integracion/
├── pruebas/
└── kiro/

Contiene:

- Capturas.
- Resultados de pruebas.
- Registros de validación.
- Evidencias de integración.
- Evidencias de Agent Hooks.

No incluir contraseñas, tokens, credenciales
ni información personal innecesaria.

## 13. Agent Hooks

Ubicación: .kiro/hooks/

Automatizaciones propuestas:

- Validación de especificaciones.
- Análisis estático del frontend.
- Validación del backend.
- Ejecución de pruebas.
- Revisión de seguridad.
- Comprobación de trazabilidad.

La carpeta existe, pero las automatizaciones
deben configurarse y verificarse en Kiro.

No considerar operativo un hook sin evidencia
de su ejecución.

## 14. Control de versiones

| Rama | Responsable | Finalidad |
| --- | --- | --- |
| main | Equipo | Versión aprobada |
| develop | Equipo | Integración |
| docs/analisis-sdd | Daniel | Documentación y base de datos |
| design/frontend | Isabela | Frontend |
| design/backend | Elías | Backend |

Los cambios deberán integrarse mediante Pull Requests.

No modificar componentes de otros integrantes
sin coordinación previa.

## 15. Convenciones de organización

- Utilizar nombres descriptivos.
- Evitar archivos duplicados.
- Mantener responsabilidades separadas.
- Mantener contratos API sincronizados.
- No publicar node_modules.
- No publicar entornos virtuales.
- No publicar archivos .env con secretos.
- No publicar bases de datos locales.
- Mantener actualizadas las especificaciones.
- Documentar cambios de arquitectura.
- Conservar el historial de Git.

## 16. Flujo de desarrollo SDD

1. Definir requerimientos.
2. Establecer criterios de aceptación EARS.
3. Revisar y aprobar requerimientos.
4. Elaborar el diseño técnico.
5. Revisar y aprobar el diseño.
6. Definir tareas verificables.
7. Implementar o adaptar funcionalidades.
8. Ejecutar pruebas.
9. Revisar cambios mediante Pull Requests.
10. Integrar los componentes.
11. Registrar evidencias.
12. Actualizar documentación y trazabilidad.

## 17. Integración del código existente

El frontend y backend recibidos constituyen
la base de desarrollo inicial.

Antes de integrarlos se deberá:

1. Revisar las dependencias.
2. Identificar incompatibilidades.
3. Aprobar decisiones técnicas.
4. Actualizar especificaciones.
5. Unificar contratos API.
6. Sincronizar modelos con PostgreSQL.
7. Diseñar y probar migraciones.
8. Adaptar permisos.
9. Ejecutar pruebas.
10. Integrar mediante Git.

No reemplazar automáticamente los desarrollos
existentes ni la base de datos.

## 18. Referencias

- .kiro/steering/product.md
- .kiro/steering/tech.md
- decisions/001-decisiones-arquitectura.md
- decisions/pendientes.md
- database/modelo.md
- database/README.md
- README.md
- INSTALLATION.md
