# YLV — Sistema Inteligente de Gestión de Inventarios, Préstamos y Trazabilidad de Recursos de Formación

![Etapa](https://img.shields.io/badge/Etapa-Análisis%20y%20diseño-blue) ![Metodología](https://img.shields.io/badge/Metodología-SDD-green)

## 1. Descripción del proyecto

YLV busca centralizar la gestión de materiales, herramientas, kits y equipos de formación del Centro de Acopio y los ambientes 608, 609 y Taller de Redes. Permitirá consultar disponibilidad, registrar ingresos, consumos, préstamos, devoluciones y traslados, identificar responsables y conservar el historial de movimientos.

**Estado actual:** análisis y diseño. Las funcionalidades descritas son objetivos del sistema, no funcionalidades ya implementadas.

## 2. Objetivos

- Centralizar la información de los recursos de formación.
- Controlar existencias, estados y ubicaciones.
- Gestionar préstamos, devoluciones, consumos y traslados.
- Garantizar la trazabilidad de los movimientos y sus responsables.
- Generar reportes e indicadores para apoyar la toma de decisiones.
- Definir especificaciones y criterios de aceptación antes de programar.

## 3. Tecnologías seleccionadas

| Componente | Tecnología | Propósito |
|---|---|---|
| Frontend | React | Interfaz de usuario |
| Backend | Python / FastAPI | API y lógica de negocio |
| Base de datos | PostgreSQL | Persistencia de información |
| Administración de datos | pgAdmin 4 | Gestión de PostgreSQL |
| Control de versiones | Git y GitHub | Colaboración e historial |
| Documentación | Markdown y Mermaid | Especificaciones y diagramas |
| Metodología | Spec-Driven Development (SDD) | Desarrollo guiado por especificaciones |

## 4. Estructura del repositorio

La siguiente es la estructura objetivo; la existencia y contenido de todos los archivos debe verificarse en el repositorio local.

```text
YLV/
├── .git/                         # Historial local de Git
├── .kiro/                        # Desarrollo guiado por especificaciones
│   ├── steering/
│   │   ├── product.md            # Contexto y objetivos del producto
│   │   ├── tech.md               # Tecnologías y estándares técnicos
│   │   └── structure.md          # Arquitectura y organización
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
│       └── README.md             # Guía de automatizaciones
├── backend/                      # API REST con Python y FastAPI
├── database/                     # Base de datos PostgreSQL
│   ├── README.md                 # Instrucciones de base de datos
│   ├── modelo.md                 # Modelo y relaciones
│   ├── schema.sql                # Estructura de las 12 tablas
│   ├── seed.sql                  # Datos iniciales
│   └── tests.sql                 # Pruebas de base de datos
├── decisions/
│   ├── clarifications.md         # Aclaraciones del proyecto
│   ├── technical-decisions.md    # Decisiones técnicas
│   └── pendientes.md             # Decisiones pendientes
├── docs/
│   ├── 00-documento-original/
│   ├── 01-analisis/
│   ├── 02-requerimientos/
│   ├── 03-historias-de-usuario/
│   ├── 04-reglas-de-negocio/
│   ├── 05-roles-permisos/
│   ├── 06-diagramas-uml/
│   ├── 07-base-datos/
│   ├── 08-arquitectura/
│   ├── 09-diseno-de-interfaces/
│   ├── 10-trazabilidad/
│   ├── 11-plan-de-pruebas/
│   └── 12-planificacion/
├── evidencias/                   # Evidencias del desarrollo
├── frontend/                     # Interfaz de usuario con React
├── tests/                        # Pruebas del software
├── .env.example                  # Plantilla de variables de entorno
├── .gitignore                    # Archivos excluidos de Git
├── INSTALLATION.md               # Guía de instalación
└── README.md                     # Documentación principal
```

### 4.1. Función de las carpetas principales

| Carpeta | Responsabilidad | Justificación |
|---|---|---|
| `frontend/` | Pantallas, componentes, formularios y comunicación con la API. | Separa la experiencia de usuario de las reglas de negocio. |
| `backend/` | API, autenticación, autorización, validaciones y lógica de negocio. | Centraliza las reglas y evita depender de validaciones del navegador. |
| `database/` | Modelos entidad-relación y relacional, diccionario de datos, scripts SQL y futuras migraciones. | Facilita el diseño, mantenimiento y evolución de la persistencia. |
| `docs/` | Análisis, diseño y planificación general. | Proporciona una fuente común de información para el equipo. |
| `specs/` | Especificaciones individuales de cada módulo. | Permite implementar y verificar funcionalidades a partir de requisitos claros. |
| `.kiro/` | Principios y normas de desarrollo. | Mantiene criterios comunes de calidad y organización. |
| `decisions/` | Decisiones técnicas, justificaciones y aclaraciones pendientes. | Conserva el contexto de las decisiones y evita suposiciones no aprobadas. |
| `tests/` | Pruebas unitarias, de integración, funcionales y de aceptación. | Permite comprobar el cumplimiento de las especificaciones. |
| `evidencias/` | Capturas, resultados de pruebas y registros de avances. | Facilita demostrar el trabajo realizado. |
| `.git/` | Historial, ramas y configuración local de Git. | Permite el control de versiones; Git la administra automáticamente y no se publica como carpeta del proyecto. |

### 4.2. Documentación general

| Carpeta dentro de `docs/` | Contenido |
|---|---|
| `00-documento-original` | Documento original RETO A. |
| `01-analisis` | Problemas, necesidades, objetivos, alcance y soluciones. |
| `02-requerimientos` | Requerimientos funcionales y no funcionales. |
| `03-historias-de-usuario` | Necesidades de usuarios y criterios de aceptación. |
| `04-reglas-de-negocio` | Condiciones y restricciones de las operaciones. |
| `05-roles-y-permisos` | Matriz de acciones autorizadas por rol. |
| `06-diagramas-uml` | Diagramas de comportamiento y estructura. |
| `07-modelo-de-datos` | Entidades, atributos, relaciones y cardinalidades. |
| `08-diseno-de-interfaces` | Prototipos, wireframes y pantallas. |
| `09-trazabilidad` | Relación entre requerimientos, historias, módulos y pruebas. |
| `10-plan-de-pruebas` | Casos, condiciones y resultados esperados de las pruebas. |
| `11-arquitectura` | Componentes técnicos y comunicación entre ellos. |
| `12-planificacion` | Actividades, responsables y entregas. |

La numeración facilita navegar por los documentos siguiendo un orden lógico. El modelo conceptual se documenta en `docs/07-modelo-de-datos`; los artefactos técnicos de persistencia se mantienen en `database/`, evitando duplicar versiones sin control.

### 4.3. Especificaciones funcionales

| Módulo dentro de `specs/` | Función |
|---|---|
| `001-usuarios` | Autenticación, usuarios, roles y permisos. |
| `002-inventario` | Registro, búsqueda y disponibilidad de recursos. |
| `003-ingresos` | Entrada de recursos y actualización de existencias. |
| `004-consumos` | Solicitud y entrega de materiales consumibles. |
| `005-prestamos` | Registro y seguimiento de préstamos. |
| `006-devoluciones` | Recepción, estado y disponibilidad de recursos devueltos. |
| `007-traslados` | Movimiento de recursos entre ubicaciones. |
| `008-trazabilidad` | Historial de movimientos y responsables. |
| `009-reportes` | Informes e indicadores. |

Estructura interna propuesta para cada módulo:

```text
005-prestamos/
├── spec.md          # Qué debe hacer el módulo
├── plan.md          # Cómo se implementará
├── tasks.md         # Actividades de implementación
└── acceptance.md    # Criterios de aceptación
```

## 5. Arquitectura del software

Se propone una arquitectura de tres capas dentro de un único repositorio (monorepo). La separación de responsabilidades facilita el desarrollo paralelo y reduce el acoplamiento entre componentes.

```mermaid
flowchart TD
    U[Usuario] <--> F[Presentación: React]
    F <-->|HTTP / JSON| B[Negocio: FastAPI]
    B <-->|Consultas y transacciones| D[(Persistencia: PostgreSQL)]
```

- **Presentación:** recibe las acciones del usuario y muestra resultados. No accede directamente a la base de datos.
- **Negocio:** valida solicitudes, aplica permisos y reglas de negocio, y coordina las operaciones.
- **Persistencia:** almacena los datos y garantiza su integridad mediante restricciones y transacciones.

### 5.1. Ejemplo: registrar un préstamo

```mermaid
sequenceDiagram
    actor U as Usuario
    participant F as Frontend
    participant B as Backend
    participant D as PostgreSQL
    U->>F: Diligenciar formulario de préstamo
    F->>B: Solicitar registro
    B->>B: Validar permisos y fechas
    B->>D: Verificar disponibilidad y registrar operación
    alt Operación válida
        D-->>B: Préstamo registrado y disponibilidad actualizada
        B-->>F: Confirmación
        F-->>U: Mostrar resultado exitoso
    else Operación no válida
        D-->>B: Operación rechazada
        B-->>F: Respuesta de error
        F-->>U: Mostrar motivo del rechazo
    end
```

El préstamo debe registrar quién entrega, quién recibe, quién autoriza y las fechas correspondientes. No se debe prestar un recurso no disponible. El registro y la actualización de disponibilidad deberán realizarse de forma consistente.

## 6. Metodología Spec-Driven Development (SDD)

SDD consiste en definir y revisar las especificaciones antes de implementar las funcionalidades. La metodología SDD se organiza mediante Kiro, utilizando Steering, Requirements, Design, Tasks y Agent Hooks.

```mermaid
flowchart TD
    A[Identificar problema] --> B[Definir principios]
    B --> C[Analizar requerimientos]
    C --> D[Especificar funcionalidades]
    D --> E[Diseñar solución]
    E --> F[Implementar]
    F --> G[Verificar mediante pruebas]
    G --> H[Registrar evidencias]
    G -->|Ajustes necesarios| D
```

1. Identificar las necesidades a partir del RETO A.
2. Establecer principios y acuerdos del equipo.
3. Analizar requerimientos y reglas de negocio.
4. Definir especificaciones y criterios de aceptación por módulo.
5. Diseñar interfaces, arquitectura y datos.
6. Implementar las funcionalidades aprobadas.
7. Verificar el cumplimiento mediante pruebas.
8. Registrar resultados y evidencias.

## 7. Archivos principales

| Archivo | Función |
|---|---|
| `README.md` | Presentación y guía de navegación del proyecto. Las instrucciones de ejecución se añadirán cuando exista una aplicación ejecutable. |
| `.gitignore` | Excluye dependencias, archivos temporales y configuraciones sensibles. |
| `.env.example` | Plantilla de variables de entorno sin secretos reales. |
| `.kiro/steering/` | Principios y normas del proyecto. |
| `decisions/clarifications.md` | Preguntas y aclaraciones pendientes. |
| `decisions/technical-decisions.md` | Decisiones técnicas y sus justificaciones. |
| `.gitkeep` | Archivo convencional para conservar carpetas vacías en Git. |

## 8. Equipo y responsabilidades

| Actividad | Isabela | Elías | Mora |
|---|---|---|---|
| Frontend | Principal | | |
| Backend | | Principal | |
| Base de datos | | | Principal |
| Documentación | Apoyo | Apoyo | Principal |
| Especificaciones SDD | Participa | Participa | Participa |
| GitHub y revisión | Participa | Participa | Participa |
| Pruebas | Participa | Participa | Participa |

## 9. Estrategia de ramas y colaboración

| Rama | Propósito | Responsable |
|---|---|---|
| `main` | Versión aprobada | Equipo |
| `develop` | Integración de avances | Equipo |
| `design/frontend` | Diseño de interfaces | Isabela |
| `design/backend` | Diseño de API y lógica | Elías |
| `docs/analisis-sdd` | Documentación y diseño de datos | Mora |

```mermaid
flowchart LR
    F[design/frontend] -->|Pull Request| D[develop]
    B[design/backend] -->|Pull Request| D
    S[docs/analisis-sdd] -->|Pull Request| D
    D -->|Revisión y aprobación| M[main]
```

Cada integrante trabaja en su rama, registra cambios mediante commits descriptivos y propone su integración a `develop` mediante Pull Requests. Una vez revisados los avances, se propone su integración a `main`. Las protecciones de ramas son recomendadas, pero su configuración aún debe verificarse.

Ejemplo de actualización de una rama de trabajo:

```bash
git status
git add README.md
git commit -m "docs: actualizar documentación del proyecto"
git push
```

No publicar contraseñas, tokens, archivos `.env` reales ni datos personales innecesarios en código, documentación o evidencias.

## 10. Justificación de la estructura

| Ventaja | Aplicación en YLV |
|---|---|
| Modularidad | Cada componente y módulo tiene una responsabilidad definida. |
| Escalabilidad | Se pueden incorporar funcionalidades sin reorganizar todo el repositorio. |
| Mantenibilidad | Facilita localizar, revisar y corregir problemas. |
| Trazabilidad | Vincula requisitos, especificaciones, implementación y pruebas. |
| Colaboración | Permite trabajar en paralelo mediante ramas y revisiones. |
| Documentación centralizada | Proporciona información común y versionada. |
| Calidad | Define criterios de aceptación antes de programar. |
| Seguridad | Facilita separar secretos, validar permisos y revisar cambios; no garantiza seguridad por sí sola. |

## 11. Estado y siguientes pasos

- [x] Crear repositorio y ramas de trabajo.
- [ ] Verificar la estructura local y los archivos recuperados de RETO-A.
- [ ] Completar análisis, requerimientos y reglas de negocio.
- [ ] Definir roles, permisos y aclaraciones pendientes.
- [ ] Elaborar especificaciones de los módulos.
- [ ] Diseñar interfaces, API y modelo de datos.
- [ ] Elaborar matriz de trazabilidad y plan de pruebas.
- [ ] Revisar e integrar documentación mediante Pull Requests.
- [ ] Implementar el software en la etapa posterior.

## 12. Conclusión

YLV se organiza mediante una arquitectura de tres capas, separando presentación, lógica de negocio y persistencia. La metodología SDD complementa esta arquitectura al establecer requerimientos, especificaciones y criterios de aceptación antes de implementar el software. Esta organización favorece el mantenimiento, la trazabilidad, la calidad y el trabajo colaborativo mediante Git y GitHub.

## Instalacion y configuracion

Consulta la [guia de instalacion y dependencias](INSTALLATION.md) para preparar el entorno de desarrollo.
