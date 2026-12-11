# 05 - Modelado UML del proyecto YLV

## 1. Información general

Proyecto: Sistema Inteligente de Gestión de Inventarios,
Préstamos y Trazabilidad de Recursos de Formación.

Metodología: Spec-Driven Development (SDD) con Kiro.

Estado: documentación elaborada, pendiente de validación
gráfica completa y aprobación del equipo.

## 2. Objetivo

Documentar gráficamente la estructura, arquitectura,
comportamiento e interacción de los componentes del sistema
antes de iniciar el desarrollo funcional.

## 3. Índice de diagramas UML

| ID | Diagrama | Archivo |
| --- | --- | --- |
| UML-01 | Casos de uso | [Consultar](01-casos-de-uso.puml) |
| UML-02 | Clases | [Consultar](02-diagrama-clases.md) |
| UML-03 | Secuencia | [Consultar](03-diagramas-secuencia.md) |
| UML-04 | Actividades | [Consultar](04-diagramas-actividades.md) |
| UML-05 | Componentes | [Consultar](05-diagrama-componentes.md) |
| UML-06 | Estados | [Consultar](06-diagramas-estados.md) |

## 4. Inventario del modelado

| Tipo | Cantidad |
| --- | --- |
| Casos de uso | 1 |
| Clases | 1 |
| Secuencia | 11 |
| Actividades | 11 |
| Componentes | 4 |
| Estados | 7 |
| Total | 35 |

## 5. Actores del sistema

- ADMINISTRADOR.
- ALMACEN.
- ACOPIO.
- INSTRUCTOR.

Las responsabilidades y restricciones se encuentran en la
matriz de roles y permisos.

[Consultar matriz de permisos](../05-roles-permisos/04%20-%20Matriz%20de%20roles%20y%20permisos.md)

## 6. Trazabilidad de requerimientos

| Requerimiento | Funcionalidad | Diagramas relacionados |
| --- | --- | --- |
| RF01 | Registro de recursos | UML-01, 02, 03, 04, 05, 06 |
| RF02 | Consulta de inventario | UML-01, 02, 03, 04, 05 |
| RF03 | Registro de ingresos | UML-01, 02, 03, 04, 05 |
| RF04 | Consumos | UML-01, 02, 03, 04, 05, 06 |
| RF05 | Préstamos | UML-01, 02, 03, 04, 05, 06 |
| RF06 | Devoluciones | UML-01, 02, 03, 04, 05, 06 |
| RF07 | Trazabilidad | UML-01, 02, 03, 04, 05 |
| RF08 | Traslados | UML-01, 02, 03, 04, 05, 06 |
| RF09 | Usuarios y roles | UML-01, 02, 03, 04, 05, 06 |
| RF10 | Reportes | UML-01, 03, 04, 05 |
| RNF01 | Autenticación y autorización | UML-01, 03, 04, 05, 06 |

## 7. Arquitectura del sistema

El modelado utiliza una arquitectura de tres capas:

- Presentación: React.
- Lógica de negocio: Python y FastAPI.
- Acceso a datos: repositorios y PostgreSQL 17.

La comunicación entre frontend y backend se realiza
mediante una API REST.

El frontend no se conecta directamente a PostgreSQL.

## 8. Relación con SDD

Los diagramas complementan las especificaciones ubicadas
en .kiro/specs/.

Cada módulo dispone de:

- requirements.md: requerimientos y criterios de aceptación.
- design.md: diseño técnico.
- tasks.md: tareas de implementación.

Los cambios en los diagramas deben mantener coherencia
con estas especificaciones y los documentos Steering.

## 9. Relación con la base de datos

El diagrama de clases toma como referencia las doce tablas
existentes en PostgreSQL.

Documentos relacionados:

- [Modelo de datos](../../database/modelo.md)
- [Esquema SQL](../../database/schema.sql)
- [Datos iniciales](../../database/seed.sql)
- [Pruebas SQL](../../database/tests.sql)

La base de datos inicial ha sido creada y cuenta con seis
pruebas SQL automatizadas ejecutadas correctamente.

Esto no significa que todos los procesos de negocio
estén implementados.

## 10. Herramientas de visualización

### PlantUML

Extensión de Visual Studio Code:

jebbs.plantuml

Abrir el archivo .puml y utilizar Alt + D.

La visualización puede requerir configuración adicional.

### Mermaid

Extensión de Visual Studio Code:

bierner.markdown-mermaid

Abrir el archivo Markdown y utilizar Ctrl + Shift + V.

GitHub permite visualizar bloques Mermaid compatibles
directamente desde los documentos Markdown.

## 11. Pendientes técnicos

- Aprobar la matriz de roles y permisos.
- Aprobar los diagramas y flujos de negocio.
- Definir el mecanismo de autenticación.
- Definir el controlador de conexión con PostgreSQL.
- Confirmar el uso o no de ORM.
- Definir cantidades y ubicaciones de préstamos.
- Definir solicitudes y autorizaciones independientes.
- Definir procedencia de ingresos y custodios.
- Definir devoluciones parciales.
- Aprobar los catálogos de estados.
- Definir seguimiento de incidencias.
- Validar los contratos de la API.
- Validar todos los diagramas gráficamente.

## 12. Responsables

| Integrante | Área | Estado de revisión |
| --- | --- | --- |
| Daniel | Documentación y base de datos | Pendiente |
| Isabela | Frontend | Pendiente |
| Elías | Backend | Pendiente |

## 13. Control de cambios

Cualquier modificación deberá:

1. Identificar el requerimiento afectado.
2. Actualizar la especificación correspondiente.
3. Actualizar los diagramas relacionados.
4. Revisar el impacto sobre la base de datos.
5. Actualizar las pruebas de aceptación.
6. Obtener la aprobación correspondiente.
7. Registrar el cambio mediante Git.

## 14. Alcance

El modelado representa el diseño inicial del sistema.

Los diagramas no constituyen evidencia de funcionalidades
implementadas en React o FastAPI.

Las ampliaciones propuestas deberán aprobarse antes
de iniciar su implementación.