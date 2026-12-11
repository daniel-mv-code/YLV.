# 002-inventario — Requerimientos
Estado: borrador para revisión. Fuente: documentos 02, 03, 04 y 09.

## Historia de usuario
Como Administrador e inventario/almacén, quiero registrar recursos y consultar disponibilidad, para apoyar el control de recursos de formación.

## Criterios de aceptación EARS
- **YLV-002-AC01 (evento):** Cuando se registre un recurso válido, el sistema deberá persistirlo y permitir su consulta inmediata. Cuando se filtre por nombre, ubicación o categoría, deberá mostrar coincidencias y disponibilidad.
- **YLV-002-AC02 (condición no deseada o filtro):** Si el código está duplicado o falta el nombre, el sistema deberá rechazar el registro sin crear existencias.
- **YLV-002-AC03 (seguridad, propuesta RNF01):** Si el usuario no tiene autorización para la operación, el sistema deberá denegarla sin modificar datos.

## Trazabilidad
RF01, RF02 | HU-01, HU-02 / PBI001 | pruebas PA-01, PA-05, T07, T08.

## Pendientes de aprobación
Confirmar identificación individual, unidades y catálogo de estados. Los permisos propuestos no se consideran aprobados.
