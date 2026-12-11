# 009-reportes — Requerimientos
Estado: borrador para revisión. Fuente: documentos 02, 03, 04 y 09.

## Historia de usuario
Como Actor por validar, quiero generar indicadores y descargar informe de consumos, para apoyar el control de recursos de formación.

## Criterios de aceptación EARS
- **YLV-009-AC01 (evento):** Cuando un usuario autorizado solicite reportes, el sistema deberá generar los indicadores definidos y permitir descargar el informe de consumos.
- **YLV-009-AC02 (condición no deseada o filtro):** Si se solicita el informe con filtros válidos y permiso, el sistema deberá generar un archivo descargable con consumos coincidentes.
- **YLV-009-AC03 (seguridad, propuesta RNF01):** Si el usuario no tiene autorización para la operación, el sistema deberá denegarla sin modificar datos.

## Trazabilidad
RF10 | Descripción / PA-06 / PBI008 propuesto | pruebas PA-06.

## Pendientes de aprobación
Confirmar formato, indicadores y permisos. Los permisos propuestos no se consideran aprobados.
