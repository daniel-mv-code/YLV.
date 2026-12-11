# 006-devoluciones — Requerimientos
Estado: borrador para revisión. Fuente: documentos 02, 03, 04 y 09.

## Historia de usuario
Como Inventario/almacén y acopio, quiero cerrar préstamos y registrar novedades, para apoyar el control de recursos de formación.

## Criterios de aceptación EARS
- **YLV-006-AC01 (evento):** Cuando se devuelva un préstamo pendiente, el sistema deberá registrar fecha real, estado y observaciones, cerrar el préstamo y actualizar disponibilidad según condición.
- **YLV-006-AC02 (condición no deseada o filtro):** Si la devolución presenta daño o pérdida, el sistema deberá registrar la novedad sin aumentar indebidamente la disponibilidad.
- **YLV-006-AC03 (seguridad, propuesta RNF01):** Si el usuario no tiene autorización para la operación, el sistema deberá denegarla sin modificar datos.

## Trazabilidad
RF06 | HU-04 / PBI005 | pruebas PA-03, T12.

## Pendientes de aprobación
Confirmar devoluciones parciales y estados; PA-03 ajustada provisionalmente. Los permisos propuestos no se consideran aprobados.
