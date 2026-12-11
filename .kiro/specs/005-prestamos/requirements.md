# 005-prestamos — Requerimientos
Estado: borrador para revisión. Fuente: documentos 02, 03, 04 y 09.

## Historia de usuario
Como Acopio, quiero registrar préstamos de recursos disponibles, para apoyar el control de recursos de formación.

## Criterios de aceptación EARS
- **YLV-005-AC01 (evento):** Cuando se registre un préstamo autorizado con disponibilidad y fechas válidas, el sistema deberá guardarlo como pendiente y actualizar disponibilidad.
- **YLV-005-AC02 (condición no deseada o filtro):** Si el recurso no está disponible o la fecha prevista es anterior a la entrega, el sistema deberá rechazar el préstamo sin modificar disponibilidad.
- **YLV-005-AC03 (seguridad, propuesta RNF01):** Si el usuario no tiene autorización para la operación, el sistema deberá denegarla sin modificar datos.

## Trazabilidad
RF05 | HU-03 / PBI004 | pruebas PA-02, T11.

## Pendientes de aprobación
Confirmar cantidades, kits, vencimientos y custodia. Los permisos propuestos no se consideran aprobados.
