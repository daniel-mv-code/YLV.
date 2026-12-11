
---
inclusion: always
---

# Product Overview — YLV

## Nombre del proyecto

Sistema Inteligente de Gestión de Inventarios,
Préstamos y Trazabilidad de Recursos de Formación.

## Descripción

YLV es un sistema de información orientado a gestionar
los recursos de formación, controlar las existencias
y registrar los movimientos de materiales,
herramientas y equipos.

## Problemática

- Falta de control centralizado del inventario.
- Dificultad para consultar la disponibilidad de recursos.
- Poca trazabilidad de préstamos y devoluciones.
- Dificultad para controlar ingresos, consumos y traslados.
- Riesgo de inconsistencias en los registros.

## Objetivo general

Desarrollar un sistema que permita administrar los
recursos de formación y garantizar la trazabilidad
de sus movimientos.

## Alcance

El sistema contempla el Centro de Acopio, los ambientes
608 y 609 y el Taller de Redes.

## Módulos

1. Usuarios.
2. Inventario.
3. Ingresos.
4. Consumos.
5. Préstamos.
6. Devoluciones.
7. Traslados.
8. Trazabilidad.
9. Reportes.

## Roles propuestos

- Administrador.
- Responsable de inventario o almacén.
- Responsable del Centro de Acopio.
- Instructor.

Los permisos específicos deberán definirse y aprobarse
en las especificaciones correspondientes.

## Reglas generales de negocio

- Cada recurso debe tener un código único.
- Las cantidades registradas deben ser válidas.
- No se permiten existencias negativas.
- Los préstamos requieren disponibilidad.
- Las devoluciones deben registrar el estado del recurso.
- Los traslados deben identificar origen y destino.
- Los movimientos deben registrar al responsable.
- Las operaciones deben respetar los permisos del usuario.

## Equipo de desarrollo

- Isabela: frontend y diseño de interfaces.
- Elías: backend y lógica de negocio.
- Daniel Mora: documentación, base de datos e integración.

## Metodología

El proyecto utiliza Spec-Driven Development (SDD)
con Kiro.

Cada módulo debe contar con:

- requirements.md
- design.md
- tasks.md

Las funcionalidades deben implementarse después de
definir y revisar sus requerimientos y diseño.

Los cambios deberán mantener la trazabilidad entre
requerimientos, diseño, tareas y pruebas.

## Criterios generales de éxito

- Inventario centralizado.
- Control de disponibilidad de recursos.
- Trazabilidad de movimientos.
- Acceso controlado según los roles.
- Generación de reportes.
- Integridad de la información.
