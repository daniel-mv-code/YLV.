---
inclusion: always
---

# Product Overview — YLV

## Estado del documento

Versión: 2.0.
Fecha: 11/12/2026.

Documento actualizado considerando los requerimientos
del RETO A y los desarrollos existentes.

Las ampliaciones funcionales están pendientes
de aprobación formal del equipo.

## 1. Identidad del proyecto

Nombre del proyecto: YLV.

Nombre completo:

Sistema Inteligente de Gestión de Inventarios,
Préstamos y Trazabilidad de Recursos de Formación.

Nombre comercial propuesto: TraceLab.

El nombre TraceLab corresponde al frontend recibido
y deberá confirmarse con el equipo.

## 2. Descripción del producto

YLV es un sistema de información orientado a gestionar
los recursos de formación, controlar las existencias
y registrar los movimientos de materiales,
herramientas y equipos.

El sistema busca centralizar la información,
facilitar la consulta de disponibilidad y garantizar
la trazabilidad de las operaciones.

## 3. Problemática

- Falta de control centralizado del inventario.
- Dificultad para consultar disponibilidad.
- Poca trazabilidad de préstamos y devoluciones.
- Dificultad para controlar ingresos y consumos.
- Falta de seguimiento de traslados.
- Riesgo de inconsistencias en los registros.
- Dificultad para identificar responsables.
- Limitaciones para generar reportes consolidados.

## 4. Objetivo general

Desarrollar un sistema que permita administrar los
recursos de formación y garantizar la trazabilidad
de sus movimientos mediante una plataforma centralizada.

## 5. Objetivos específicos

- Centralizar la información del inventario.
- Consultar existencias por ubicación.
- Controlar ingresos y consumos.
- Gestionar préstamos y devoluciones.
- Registrar traslados de recursos.
- Identificar responsables de las operaciones.
- Implementar acceso controlado por roles.
- Generar reportes e indicadores.
- Garantizar la integridad de la información.
- Facilitar la toma de decisiones.

## 6. Alcance

El sistema contempla inicialmente:

- Centro de Acopio.
- Ambiente 608.
- Ambiente 609.
- Taller de Redes.

Tipos de recursos:

- Equipos de cómputo.
- Herramientas.
- Materiales de formación.
- Equipos de redes.
- Consumibles.
- Accesorios.

El sistema deberá permitir administrar categorías
y ubicaciones según los permisos establecidos.

## 7. Módulos funcionales

### 001 - Usuarios

Requerimiento relacionado: RF-09.

- Autenticación.
- Administración de usuarios.
- Asignación de roles.
- Activación y desactivación de cuentas.
- Control de permisos.

### 002 - Inventario

Requerimientos relacionados: RF-01 y RF-02.

- Registro de recursos.
- Identificación mediante códigos únicos.
- Clasificación por categorías.
- Consulta de existencias.
- Búsqueda y filtros.
- Consulta de disponibilidad por ubicación.

### 003 - Ingresos

Requerimiento relacionado: RF-03.

- Registro de entradas.
- Identificación del recurso.
- Registro de cantidades.
- Registro de procedencia.
- Identificación de ubicación de destino.
- Registro del responsable.
- Actualización de existencias.

### 004 - Consumos

Requerimiento relacionado: RF-04.

- Solicitud de materiales.
- Identificación de ficha de formación.
- Registro de finalidad.
- Autorización del consumo.
- Confirmación de entrega.
- Actualización de existencias.
- Registro de responsables.

La persistencia independiente de solicitudes
y autorizaciones requiere aprobación y diseño.

### 005 - Préstamos

Requerimiento relacionado: RF-05.

- Solicitud de recursos prestables.
- Validación de disponibilidad.
- Registro de responsables.
- Registro de fechas.
- Autorización y entrega.
- Consulta de préstamos activos.
- Identificación de préstamos vencidos.

La gestión de cantidades, ubicaciones y kits
requiere ajustes en el modelo de datos.

### 006 - Devoluciones

Requerimiento relacionado: RF-06.

- Registro de devoluciones.
- Verificación del estado del recurso.
- Registro de observaciones.
- Actualización del préstamo.
- Actualización de disponibilidad.
- Registro de daños o pérdidas.

Se propone implementar devoluciones completas
en la primera versión.

Las devoluciones parciales requieren aprobación.

### 007 - Traslados

Requerimiento relacionado: RF-08.

- Identificación del recurso.
- Registro de cantidades.
- Identificación de origen y destino.
- Validación de existencias.
- Registro de responsables y custodios.
- Actualización de existencias.
- Registro del movimiento.

Se propone separar autorización, ejecución
y recepción del traslado.

Este flujo requiere aprobación y ajustes
en el modelo de datos.

### 008 - Trazabilidad

Requerimiento relacionado: RF-07.

- Consulta del historial de movimientos.
- Identificación de responsables.
- Consulta de fechas.
- Consulta de ubicaciones.
- Filtros por recurso y operación.
- Acceso según permisos.

Los registros históricos deberán conservarse
según una política de retención aprobada.

### 009 - Reportes

Requerimiento relacionado: RF-10.

- Reportes de inventario.
- Reportes de ingresos.
- Reportes de consumos.
- Reportes de préstamos.
- Reportes de devoluciones.
- Reportes de traslados.
- Indicadores de gestión.
- Exportación de información.

Se conservará CSV como formato inicial de referencia.

Se propone incorporar exportaciones Excel y PDF,
pendientes de aprobación y desarrollo.

## 8. Roles del sistema

### ADMINISTRADOR

- Administrar usuarios.
- Gestionar roles.
- Consultar información general.
- Administrar catálogos.
- Consultar trazabilidad.
- Generar reportes.

### ALMACEN

- Gestionar inventario.
- Registrar ingresos.
- Autorizar operaciones.
- Gestionar traslados.
- Consultar trazabilidad.
- Generar reportes.

### ACOPIO

- Consultar inventario.
- Confirmar entregas autorizadas.
- Gestionar devoluciones.
- Ejecutar traslados autorizados.
- Registrar incidencias.
- Consultar movimientos autorizados.

### INSTRUCTOR

- Consultar disponibilidad.
- Solicitar materiales.
- Solicitar préstamos.
- Consultar sus operaciones.

Los permisos anteriores son una descripción general.

La matriz detallada de roles y permisos deberá
aprobarse antes de implementar la autorización.

El backend deberá validar permisos por acción
y alcance de los datos.

## 9. Reglas generales de negocio

### RN-01 - Identificación

Cada recurso debe contar con un código único.

### RN-02 - Ingresos

Las cantidades de ingreso deben ser mayores que cero.

### RN-03 - Consumos

No se podrá consumir una cantidad superior
a las existencias disponibles.

### RN-04 - Préstamos

Los préstamos requieren disponibilidad y fechas válidas.

### RN-05 - Devoluciones

Toda devolución deberá registrar el estado del recurso.

### RN-06 - Daños y pérdidas

Los recursos dañados o perdidos no deberán
reincorporarse indebidamente a las existencias
disponibles.

### RN-07 - Traslados

Los traslados deberán identificar origen,
destino, cantidades y responsables.

Las existencias deberán mantenerse consistentes.

### RN-08 - Trazabilidad

Toda operación relevante deberá registrar
su responsable y fecha.

### Reglas complementarias propuestas

- Validar permisos desde el backend.
- Evitar existencias negativas.
- Utilizar transacciones en operaciones críticas.
- Prevenir inconsistencias por concurrencia.
- Conservar el historial de movimientos.
- Validar las transiciones de estados.
- Impedir operaciones duplicadas cuando corresponda.

## 10. Componente inteligente

Se propone que el componente inteligente esté
orientado inicialmente a automatizaciones,
alertas e indicadores de gestión.

### Alertas propuestas

- Existencias bajas.
- Préstamos próximos a vencer.
- Préstamos vencidos.
- Recursos no disponibles.
- Recursos dañados o perdidos.
- Operaciones pendientes de autorización.

### Indicadores propuestos

- Total de recursos registrados.
- Existencias por ubicación.
- Préstamos activos.
- Préstamos vencidos.
- Consumos por ficha.
- Recursos con mayor demanda.
- Incidencias registradas.
- Movimientos por período.

Los umbrales, fórmulas y condiciones de las alertas
deberán definirse en las especificaciones.

La incorporación de inteligencia artificial
no forma parte del alcance inicial propuesto.

El significado definitivo del componente inteligente
deberá validarse con los responsables del proyecto.

## 11. Primera versión funcional - MVP

La primera versión deberá priorizar:

- Autenticación.
- Administración de usuarios.
- Control de permisos.
- Inventario centralizado.
- Ingresos.
- Consumos.
- Préstamos.
- Devoluciones completas.
- Traslados.
- Trazabilidad.
- Reportes básicos.
- Alertas e indicadores básicos.

### Funcionalidades sujetas a ampliación

- Devoluciones parciales.
- Gestión avanzada de kits.
- Identificación individual de unidades.
- Reportes avanzados.
- Notificaciones externas.
- Análisis predictivo.
- Inteligencia artificial.

La clasificación definitiva del alcance deberá
aprobarse sin eliminar requerimientos obligatorios
del RETO A.

## 12. Requerimientos no funcionales

### Seguridad

- Autenticación obligatoria para operaciones privadas.
- Autorización según roles y acciones.
- Protección de contraseñas.
- Protección de credenciales.
- Validación de entradas.

### Integridad

- Restricciones de base de datos.
- Consistencia de existencias.
- Transacciones.
- Prevención de registros inválidos.

### Usabilidad

- Interfaces claras.
- Navegación consistente.
- Formularios comprensibles.
- Mensajes de error adecuados.
- Diseño responsivo y accesible.

### Mantenibilidad

- Separación de responsabilidades.
- Código organizado.
- Documentación actualizada.
- Pruebas automatizadas.
- Control de versiones.

### Disponibilidad y rendimiento

- Respuestas adecuadas a las operaciones.
- Estrategia de respaldo y recuperación.
- Control de errores.
- Gestión de concurrencia.

Las métricas cuantitativas deberán acordarse
antes de la aceptación definitiva.

## 13. Estado actual del desarrollo

### Frontend

Existe una base visual desarrollada con React,
TypeScript y Vite.

Se deberán conservar las interfaces compatibles
con los requerimientos aprobados.

La conexión con la API REST y la sustitución
del almacenamiento local están pendientes.

### Backend

Existe una base desarrollada con Python,
FastAPI y SQLAlchemy.

Se requiere revisar:

- Compatibilidad de modelos.
- Permisos por acción.
- Servicios y repositorios.
- Contratos API.
- Transacciones.
- Pruebas automatizadas.

### Base de datos

Existe una base PostgreSQL con doce tablas iniciales.

Se dispone de:

- Esquema SQL.
- Datos iniciales.
- Modelo relacional documentado.
- Seis pruebas SQL verificadas.

La compatibilidad con el backend y las migraciones
requieren revisión adicional.

El estado actual no representa un sistema
completamente integrado ni terminado.

## 14. Integración del producto

El flujo esperado es:

Usuario -> Frontend -> API REST -> Backend
-> PostgreSQL.

PostgreSQL deberá ser la fuente central
de los datos de negocio.

El frontend no deberá acceder directamente
a la base de datos.

Los contratos de comunicación deberán aprobarse
antes de integrar los componentes.

## 15. Equipo de desarrollo

### Isabela

Responsabilidades:

- Frontend.
- Diseño de interfaces.
- Navegación.
- Formularios.
- Integración con la API.

Rama: design/frontend.

### Elías

Responsabilidades:

- Backend.
- API REST.
- Lógica de negocio.
- Autenticación y autorización.
- Servicios y repositorios.
- Pruebas backend.

Rama: design/backend.

### Daniel Mora

Responsabilidades:

- Análisis de requerimientos.
- Documentación SDD.
- Base de datos.
- Modelado UML.
- Trazabilidad.
- Coordinación de contratos.
- Integración.
- Validación de pruebas.

Rama: docs/analisis-sdd.

## 16. Metodología de desarrollo

El proyecto utiliza Spec-Driven Development
con Kiro.

Cada módulo debe contener:

- requirements.md
- design.md
- tasks.md

Flujo de trabajo:

1. Definir requerimientos.
2. Establecer criterios EARS.
3. Aprobar requerimientos.
4. Elaborar el diseño.
5. Aprobar el diseño.
6. Definir tareas.
7. Implementar o adaptar funcionalidades.
8. Ejecutar pruebas.
9. Registrar evidencias.
10. Integrar mediante Pull Requests.

Toda funcionalidad deberá mantener trazabilidad
entre requerimientos, diseño, tareas y pruebas.

## 17. Criterios generales de éxito

- Inventario centralizado en PostgreSQL.
- Disponibilidad consultable por ubicación.
- Existencias consistentes.
- Ingresos y consumos registrados.
- Préstamos y devoluciones controlados.
- Traslados trazables.
- Acceso controlado por roles.
- Historial de movimientos.
- Reportes verificables.
- Alertas e indicadores funcionales.
- Integración entre frontend y backend.
- Pruebas de aceptación satisfactorias.
- Documentación sincronizada con el código.

## 18. Control del alcance

No incorporar funcionalidades que contradigan
los requerimientos aprobados.

No considerar implementada una funcionalidad
solamente porque exista una interfaz visual.

No considerar integrada una funcionalidad
sin verificar la comunicación con la API
y la persistencia de sus datos.

Los cambios de alcance deberán documentarse,
justificarse y aprobarse.

## 19. Documentos de referencia

- .kiro/steering/tech.md
- .kiro/steering/structure.md
- .kiro/specs/
- decisions/001-decisiones-arquitectura.md
- decisions/pendientes.md
- docs/02-requerimientos/
- docs/04-reglas-de-negocio/
- docs/05-roles-permisos/
- docs/06-diagramas-uml/
- docs/10-trazabilidad/
- docs/11-plan-de-pruebas/
- database/modelo.md
- database/README.md
