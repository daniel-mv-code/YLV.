
---
inclusion: always
---

# Technology Stack — YLV

## Metodología de desarrollo

- Spec-Driven Development (SDD).
- Kiro como herramienta de desarrollo guiado por especificaciones.
- Git y GitHub para el control de versiones.
- Desarrollo colaborativo mediante ramas y Pull Requests.

## Frontend

- React.
- TypeScript (propuesto).
- HTML5.
- CSS3.
- Vite (propuesto).
- npm como gestor de dependencias.

Responsable: Isabela.

## Backend

- Python.
- FastAPI.
- API REST.
- Uvicorn como servidor propuesto.
- UV como gestor de dependencias propuesto.

Responsable: Elías.

## Base de datos

- PostgreSQL.
- pgAdmin 4.
- SQL.
- Modelo de datos relacional.
- Normalización hasta tercera forma normal.
- Claves primarias y foráneas.
- Restricciones de integridad.
- Transacciones para operaciones de inventario.

Responsable: Daniel Mora.

El ORM y el controlador de conexión deberán acordarse
con el responsable del backend antes de implementarlos.

## Arquitectura

El proyecto utiliza una arquitectura de tres capas:

1. Presentación: frontend desarrollado con React.
2. Lógica de negocio: backend desarrollado con FastAPI.
3. Persistencia: base de datos PostgreSQL.

El frontend se comunica con el backend mediante una API REST.
El frontend no debe acceder directamente a la base de datos.

## Estándares de programación

- Aplicar principios de Clean Code.
- Aplicar principios SOLID cuando corresponda.
- Mantener responsabilidades separadas.
- Utilizar nombres descriptivos.
- Evitar duplicación de código.
- Utilizar tipado explícito cuando corresponda.
- Documentar funciones y componentes importantes.
- Implementar manejo adecuado de errores.
- Validar los datos recibidos por la API.

## Seguridad

- Implementar autenticación y autorización.
- Validar permisos desde el backend.
- Almacenar contraseñas mediante hashing seguro.
- Utilizar variables de entorno.
- No publicar credenciales en GitHub.
- Validar las entradas del usuario.
- Utilizar consultas parametrizadas.
- Registrar operaciones relevantes para auditoría.

## API REST

Utilizar el prefijo:

/api/v1/

Métodos HTTP:

- GET: consultar información.
- POST: crear registros.
- PUT: actualizar registros completos.
- PATCH: actualizar registros parcialmente.
- DELETE: eliminar o desactivar según las reglas de negocio.

Códigos de respuesta:

- 200: operación exitosa.
- 201: recurso creado.
- 400: solicitud incorrecta.
- 401: usuario no autenticado.
- 403: acceso no autorizado.
- 404: recurso no encontrado.
- 409: conflicto de información.
- 422: error de validación.
- 500: error interno del servidor.

Los contratos de API deberán acordarse entre frontend,
backend y base de datos antes de su implementación.

## Herramientas de desarrollo

- Visual Studio Code.
- Kiro.
- Git.
- GitHub.
- Postman.
- pgAdmin 4.

## Control de versiones

Ramas de trabajo:

- main: versión aprobada.
- develop: integración.
- docs/analisis-sdd: documentación y especificaciones.
- design/frontend: desarrollo frontend.
- design/backend: desarrollo backend.

Convenciones de commits:

- feat: nueva funcionalidad.
- fix: corrección de errores.
- docs: documentación.
- refactor: reorganización del código.
- test: pruebas.
- chore: configuración y mantenimiento.

Los cambios deberán revisarse mediante Pull Requests.

## Pruebas y calidad

- Pruebas unitarias.
- Pruebas de integración.
- Pruebas de endpoints.
- Pruebas de base de datos.
- Pruebas de aceptación.
- Validación de reglas de negocio.

Herramientas propuestas:

- Pytest para backend.
- Vitest para frontend.
- Postman para API REST.
- Agent Hooks de Kiro para automatizaciones.

## Reglas de desarrollo SDD

- Definir requerimientos antes de programar.
- Utilizar criterios de aceptación EARS.
- Aprobar el diseño antes de implementar.
- Dividir el desarrollo en tareas verificables.
- Mantener trazabilidad entre requisitos y pruebas.
- Actualizar las especificaciones cuando cambie el alcance.
- No marcar tareas como completadas sin verificarlas.
- No incorporar dependencias sin justificación técnica.
