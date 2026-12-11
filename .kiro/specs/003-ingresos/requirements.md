# 003-ingresos — Requerimientos
Estado: borrador para revisión. Fuente: documentos 02, 03, 04 y 09.

## Historia de usuario
Como Inventario/almacén, quiero registrar entradas de recursos, para apoyar el control de recursos de formación.

## Criterios de aceptación EARS
- **YLV-003-AC01 (evento):** Cuando se confirme un ingreso positivo, el sistema deberá incrementar el saldo y registrar fecha, procedencia y responsable.
- **YLV-003-AC02 (condición no deseada o filtro):** Si la cantidad es cero o negativa, el sistema deberá rechazar el ingreso sin modificar el saldo.
- **YLV-003-AC03 (seguridad, propuesta RNF01):** Si el usuario no tiene autorización para la operación, el sistema deberá denegarla sin modificar datos.

## Trazabilidad
RF03 | PBI002 | pruebas T09.

## Pendientes de aprobación
Confirmar procedencia y ubicación de destino. Los permisos propuestos no se consideran aprobados.
