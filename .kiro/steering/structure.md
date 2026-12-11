
---
inclusion: always
---

# Project Structure — YLV

## Organización del repositorio

YLV utiliza un monorepositorio que centraliza el
frontend, backend, base de datos, documentación
y especificaciones del proyecto.

Esta organización facilita el trabajo colaborativo
y la integración de los componentes.

## Estructura general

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

La carpeta hooks se incorporará posteriormente.

## Steering

Ubicación: .kiro/steering/

Contiene las reglas generales del proyecto:

- product.md: contexto y objetivos del producto.
- tech.md: tecnologías y estándares técnicos.
- structure.md: organización del proyecto.

## Specifications

Ubicación: .kiro/specs/

Cada módulo debe contener:

- requirements.md: requerimientos y criterios EARS.
- design.md: diseño técnico y contratos.
- tasks.md: tareas de implementación y validación.

No se deben duplicar las especificaciones fuera
de esta ubicación.

## Frontend

Ubicación: frontend/

Responsable: Isabela.

Estructura interna propuesta:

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
│   └── utils/
├── package.json
└── package-lock.json

Responsabilidades:

- Interfaces de usuario.
- Navegación.
- Formularios.
- Consumo de la API REST.
- Visualización de inventarios y reportes.

El frontend no debe acceder directamente
a la base de datos.

## Backend

Ubicación: backend/

Responsable: Elías.

Estructura interna propuesta:

backend/
├── app/
│   ├── main.py
│   ├── core/
│   ├── routers/
│   ├── services/
│   ├── repositories/
│   ├── models/
│   ├── schemas/
│   └── utils/
├── tests/
├── pyproject.toml
└── uv.lock

Responsabilidades:

- routers: endpoints de la API REST.
- services: lógica y reglas de negocio.
- repositories: acceso a los datos.
- models: modelos de persistencia.
- schemas: validación de datos.
- core: configuración y seguridad.
- utils: funciones reutilizables.

Las rutas no deben concentrar toda la lógica
de negocio.

La estructura definitiva deberá coordinarse
con el responsable del backend.

## Base de datos

Ubicación: database/

Responsable: Daniel Mora.

Estructura propuesta:

database/
├── diagrams/
├── migrations/
├── schema.sql
├── seed.sql
└── README.md

Responsabilidades:

- Modelo entidad-relación.
- Modelo relacional.
- Creación de tablas.
- Claves primarias y foráneas.
- Restricciones de integridad.
- Datos iniciales.
- Migraciones.

El mecanismo de migraciones deberá acordarse
con el responsable del backend.

## Documentación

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
con las especificaciones de Kiro.

## Pruebas

Ubicación: tests/

Contiene las pruebas transversales del sistema:

- Pruebas de integración.
- Pruebas de aceptación.
- Pruebas de extremo a extremo.

Las pruebas unitarias podrán mantenerse dentro
del frontend y backend.

## Decisiones técnicas

Ubicación: decisions/

Contiene el registro de decisiones de arquitectura,
tecnologías y cambios importantes del proyecto.

Cada decisión debe registrar:

- Contexto.
- Problema.
- Alternativas.
- Decisión adoptada.
- Justificación.
- Consecuencias.
- Estado de aprobación.

## Evidencias

Ubicación: evidencias/

Contiene capturas, resultados de pruebas y registros
del proceso de desarrollo.

No debe contener contraseñas, tokens ni credenciales.

## Agent Hooks

Ubicación: .kiro/hooks/

Contendrá las automatizaciones de Kiro para:

- Validación del código.
- Ejecución de pruebas.
- Revisión de seguridad.
- Comprobación de especificaciones.

Los hooks deberán configurarse y verificarse
antes de considerarlos operativos.

## Convenciones de organización

- Utilizar nombres descriptivos.
- Evitar archivos duplicados.
- Mantener responsabilidades separadas.
- No publicar archivos de entorno con secretos.
- No publicar node_modules ni entornos virtuales.
- Mantener las especificaciones actualizadas.
- No modificar componentes de otros integrantes
  sin coordinación previa.

## Flujo de desarrollo SDD

1. Definir requerimientos.
2. Establecer criterios de aceptación EARS.
3. Revisar y aprobar requerimientos.
4. Elaborar el diseño técnico.
5. Revisar y aprobar el diseño.
6. Definir las tareas.
7. Implementar las funcionalidades.
8. Ejecutar las pruebas.
9. Revisar los cambios mediante Pull Requests.
10. Integrar los componentes.

Toda funcionalidad debe mantener trazabilidad
entre requerimientos, diseño, tareas y pruebas.
