# 008-trazabilidad — Requerimientos
Estado: borrador para revisión. Fuente: documentos 02, 03, 04 y 09.

## Historia de usuario
Como Administrador, quiero consultar historial de movimientos e incidencias, para apoyar el control de recursos de formación.

## Criterios de aceptación EARS
- **YLV-008-AC01 (evento):** Cuando el administrador consulte el historial, el sistema deberá mostrar ingresos, traslados, préstamos, devoluciones e incidencias con responsables.
- **YLV-008-AC02 (condición no deseada o filtro):** Si se aplican filtros de elemento, fecha o ubicación, el sistema deberá mostrar únicamente movimientos coincidentes y sus responsables.
- **YLV-008-AC03 (seguridad, propuesta RNF01):** Si el usuario no tiene autorización para la operación, el sistema deberá denegarla sin modificar datos.

## Trazabilidad
RF07 | HU-05 / PBI006 | pruebas PA-04.

## Pendientes de aprobación
Confirmar acceso de otros roles y retención. Los permisos propuestos no se consideran aprobados.
