---
inclusion: always
---

# Technology Stack — YLV

## Estado del documento

Versión: 2.0.
Fecha: 11/12/2026.

Actualización basada en el análisis del frontend,
backend y base de datos existentes.

Las nuevas decisiones técnicas están pendientes
de aprobación formal del equipo.

Registro de referencia:
decisions/001-decisiones-arquitectura.md

## 1. Metodología de desarrollo

- Spec-Driven Development (SDD).
- Kiro como herramienta de desarrollo.
- Criterios de aceptación EARS.
- Git y GitHub para control de versiones.
- Desarrollo colaborativo mediante ramas.
- Revisión de cambios mediante Pull Requests.
- Trazabilidad entre requerimientos, diseño y pruebas.

## 2. Frontend

Responsable: Isabela.

Tecnologías de referencia:

- React.
- TypeScript.
- HTML5.
- CSS3.
- Vite.
- npm.
- React Router DOM.
- Recharts.
- Lucide React.
- Oxlint.

Herramienta de pruebas propuesta:

- Vitest.

### Reglas del frontend

- Utilizar componentes reutilizables.
- Separar interfaces y lógica de negocio.
- Utilizar tipado explícito.
- Centralizar las peticiones HTTP.
- Gestionar errores y estados de carga.
- Validar formularios.
- Adaptar interfaces según permisos.
- Mantener interfaces accesibles y responsivas.
- No acceder directamente a PostgreSQL.
- No almacenar contraseñas en el navegador.
- No utilizar localStorage como fuente principal
  de datos de negocio.
- Consumir la API REST del backend.

## 3. Backend

Responsable: Elías.

Tecnologías de referencia:

- Python.
- FastAPI.
- Uvicorn.
- pip.
- requirements.txt.
- SQLAlchemy.
- Psycopg2.
- Pydantic.
- JWT.
- bcrypt.

Herramientas propuestas:

- Alembic para migraciones.
- Pytest para pruebas automatizadas.

El controlador, las dependencias y la estrategia
de migraciones requieren aprobación del responsable
del backend y del responsable de base de datos.

### Reglas del backend

- Separar routers, servicios y repositorios.
- Mantener la lógica de negocio en servicios.
- Centralizar el acceso a datos en repositorios.
- Utilizar modelos SQLAlchemy compatibles con PostgreSQL.
- Utilizar esquemas Pydantic para validación.
- Implementar manejo centralizado de errores.
- Validar autenticación y autorización.
- Utilizar transacciones para operaciones críticas.
- Evitar duplicación de código.
- Documentar los contratos de la API.

## 4. Base de datos

Responsable: Daniel Mora.

Tecnologías:

- PostgreSQL 17.
- pgAdmin 4.
- SQL.
- SQLAlchemy como ORM propuesto.
- Psycopg2 como controlador propuesto.
- Alembic como gestor de migraciones propuesto.

### Modelo de datos

- Modelo relacional.
- Normalización hasta tercera forma normal como objetivo.
- Claves primarias y foráneas.
- Restricciones de integridad.
- Identificadores BIGINT en el esquema inicial.
- Transacciones.
- Control de concurrencia.
- Trazabilidad de operaciones.

### Archivos de referencia

- database/schema.sql
- database/seed.sql
- database/tests.sql
- database/modelo.md
- database/README.md

### Reglas de persistencia

- PostgreSQL es la fuente central de datos.
- No permitir existencias negativas.
- Validar disponibilidad dentro de las transacciones.
- Mantener consistencia entre existencias y movimientos.
- Registrar responsables de las operaciones.
- No eliminar registros históricos sin una política aprobada.
- No modificar el esquema sin actualizar las especificaciones.
- No ejecutar migraciones destructivas sin respaldo.
- Probar las migraciones en una base de datos de pruebas.
- Mantener los modelos SQLAlchemy sincronizados con SQL.

## 5. Arquitectura

El proyecto utiliza una arquitectura de tres capas.

### Capa de presentación

React y TypeScript.

Responsabilidades:

- Interfaces de usuario.
- Navegación.
- Formularios.
- Consumo de la API.
- Visualización de información.

### Capa de lógica de negocio

Python y FastAPI.

Responsabilidades:

- Autenticación.
- Autorización.
- Validación.
- Reglas de negocio.
- Gestión de operaciones.
- Respuestas HTTP.

### Capa de persistencia

SQLAlchemy y PostgreSQL.

Responsabilidades:

- Consultas.
- Almacenamiento.
- Integridad.
- Transacciones.
- Recuperación de información.

Flujo esperado:

Frontend -> API REST -> Servicios -> Repositorios
-> SQLAlchemy -> PostgreSQL.

## 6. Seguridad

### Autenticación

Propuesta:

- JWT.
- Algoritmo HS256.
- Expiración inicial de 60 minutos.
- Validación de firma y expiración.
- Validación de cuenta activa.
- Hash de contraseñas mediante bcrypt.

La duración y gestión de tokens deberán aprobarse
antes de implementar la integración definitiva.

### Autorización

Utilizar RBAC:

- ADMINISTRADOR.
- ALMACEN.
- ACOPIO.
- INSTRUCTOR.

Los permisos deben validarse por acción y alcance
de datos, no solamente por módulo.

La matriz de roles y permisos es el documento
de referencia, pendiente de aprobación definitiva.

### Protección de datos

- Utilizar variables de entorno.
- Mantener secretos fuera del repositorio.
- Utilizar consultas parametrizadas.
- Validar las entradas del usuario.
- Restringir CORS a los orígenes autorizados.
- Utilizar HTTPS en producción.
- Evitar registrar contraseñas y tokens.
- Registrar operaciones relevantes para auditoría.
- Aplicar el principio de mínimo privilegio.
- No devolver hashes de contraseñas en la API.

## 7. API REST

Prefijo obligatorio:

/api/v1/

### Métodos HTTP

- GET: consultar información.
- POST: crear registros o ejecutar operaciones.
- PUT: actualizar registros completos.
- PATCH: actualizar registros parcialmente.
- DELETE: eliminar o desactivar cuando esté permitido.

### Códigos de respuesta

- 200: operación exitosa.
- 201: recurso creado.
- 400: solicitud incorrecta.
- 401: autenticación requerida o inválida.
- 403: permisos insuficientes.
- 404: recurso no encontrado.
- 409: conflicto de información.
- 422: error de validación.
- 500: error interno del servidor.

### Contratos

Cada endpoint debe definir:

- Método HTTP.
- Ruta.
- Roles autorizados.
- Parámetros.
- Cuerpo de solicitud.
- Respuesta esperada.
- Códigos de error.
- Reglas de negocio.
- Criterios de aceptación.

Utilizar OpenAPI y Swagger para documentar la API.

Los contratos deben acordarse entre frontend,
backend y base de datos antes de su integración.

## 8. Estándares de programación

- Aplicar Clean Code.
- Aplicar SOLID cuando corresponda.
- Mantener responsabilidades separadas.
- Utilizar nombres descriptivos.
- Evitar código duplicado.
- Utilizar tipado explícito.
- Documentar componentes importantes.
- Implementar manejo adecuado de errores.
- Evitar dependencias innecesarias.
- Mantener funciones pequeñas y verificables.
- No incorporar funcionalidades sin especificación.

## 9. Pruebas y calidad

### Frontend

- Oxlint.
- Vitest, pendiente de incorporación.
- Pruebas de componentes.
- Pruebas de formularios.
- Pruebas de navegación.
- Pruebas de integración con la API.

### Backend

- Pytest.
- Pruebas unitarias.
- Pruebas de servicios.
- Pruebas de repositorios.
- Pruebas de autenticación.
- Pruebas de autorización.
- Pruebas de endpoints.

### Base de datos

- Pruebas de restricciones.
- Pruebas de claves foráneas.
- Pruebas de unicidad.
- Pruebas de transacciones.
- Pruebas de concurrencia.
- Pruebas de migraciones.
- Validación de existencias.

### Integración

- Postman.
- Pruebas de aceptación.
- Pruebas de extremo a extremo.
- Validación de contratos API.

Las pruebas deben utilizar entornos aislados.

No ejecutar pruebas destructivas sobre datos reales.

## 10. Variables de entorno

Utilizar archivos .env para configuración local.

Mantener archivos .env.example sin secretos.

Configuraciones esperadas:

- Conexión PostgreSQL.
- Clave secreta JWT.
- Duración del token.
- Puerto del servidor.
- Orígenes CORS.
- URL base de la API.

Los nombres definitivos de las variables deberán
acordarse durante la integración.

## 11. Control de versiones

Ramas:

- main: versión aprobada.
- develop: integración.
- docs/analisis-sdd: documentación y especificaciones.
- design/frontend: frontend.
- design/backend: backend.

Convenciones de commits:

- feat: nueva funcionalidad.
- fix: corrección de errores.
- docs: documentación.
- refactor: reorganización del código.
- test: pruebas.
- chore: configuración y mantenimiento.

No integrar cambios sin revisión.

No publicar:

- node_modules.
- Entornos virtuales.
- Archivos .env con secretos.
- Bases de datos locales.
- Tokens.
- Contraseñas.
- Archivos temporales.

## 12. Herramientas de desarrollo

- Visual Studio Code.
- Kiro.
- Git.
- GitHub.
- Postman.
- pgAdmin 4.
- Node.js.
- npm.
- Python.
- pip.

## 13. Agent Hooks

Ubicación:

.kiro/hooks/

Automatizaciones propuestas:

- Revisión de especificaciones.
- Validación de código frontend.
- Validación de código backend.
- Ejecución de pruebas.
- Revisión de seguridad.
- Comprobación de trazabilidad.

Los hooks deberán configurarse y probarse
antes de considerarlos operativos.

## 14. Reglas de desarrollo SDD

- Definir requerimientos antes de programar.
- Establecer criterios de aceptación EARS.
- Aprobar los requerimientos.
- Elaborar y aprobar el diseño.
- Dividir el desarrollo en tareas verificables.
- Implementar de acuerdo con las especificaciones.
- Ejecutar las pruebas correspondientes.
- Mantener trazabilidad.
- Actualizar la documentación cuando cambie el alcance.
- No marcar tareas como completadas sin evidencia.
- No introducir dependencias sin justificación.
- No convertir propuestas en decisiones aprobadas
  sin confirmación de los responsables.

## 15. Decisiones pendientes

- Aprobación formal del stack tecnológico.
- Controlador PostgreSQL definitivo.
- Configuración de Alembic.
- Compatibilidad de modelos SQLAlchemy.
- Gestión y expiración de tokens.
- Contratos definitivos de la API.
- Catálogos de estados.
- Estrategia de despliegue.
- Política de respaldos.
- Métricas de rendimiento.
- Configuración y verificación de Agent Hooks.

Consultar:

decisions/001-decisiones-arquitectura.md
decisions/pendientes.md
