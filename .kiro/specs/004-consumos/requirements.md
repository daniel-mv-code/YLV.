# 004-consumos — Requerimientos
Estado: borrador para revisión. Fuente: documentos 02, 03, 04 y 09.

## Historia de usuario
Como Instructor (solicitud); confirmador por validar, quiero solicitar y confirmar consumos autorizados, para apoyar el control de recursos de formación.

## Criterios de aceptación EARS
- **YLV-004-AC01 (evento):** Cuando se solicite un consumo, el sistema deberá registrar ficha y finalidad; cuando se confirme una entrega autorizada, deberá descontar el saldo y registrar responsables.
- **YLV-004-AC02 (condición no deseada o filtro):** Si la cantidad supera el saldo disponible, el sistema deberá rechazar la entrega sin modificar existencias.
- **YLV-004-AC03 (seguridad, propuesta RNF01):** Si el usuario no tiene autorización para la operación, el sistema deberá denegarla sin modificar datos.

## Trazabilidad
RF04 | PBI003 | pruebas T10.

## Pendientes de aprobación
Confirmar quién autoriza y confirma; persistencia de solicitudes pendiente. Los permisos propuestos no se consideran aprobados.
