# 007-traslados — Requerimientos
Estado: borrador para revisión. Fuente: documentos 02, 03, 04 y 09.

## Historia de usuario
Como Actor por validar, quiero trasladar recursos entre ubicaciones, para apoyar el control de recursos de formación.

## Criterios de aceptación EARS
- **YLV-007-AC01 (evento):** Cuando se confirme un traslado válido, el sistema deberá descontar del origen, incrementar el destino y registrar custodio en una sola transacción.
- **YLV-007-AC02 (condición no deseada o filtro):** Si el origen y destino coinciden o el saldo es insuficiente, el sistema deberá rechazar el traslado sin alterar saldos.
- **YLV-007-AC03 (seguridad, propuesta RNF01):** Si el usuario no tiene autorización para la operación, el sistema deberá denegarla sin modificar datos.

## Trazabilidad
RF08 | PBI006 / PBI009 propuesto | pruebas T13.

## Pendientes de aprobación
Confirmar permisos y si requiere recepción separada. Los permisos propuestos no se consideran aprobados.
