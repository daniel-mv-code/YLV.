# 001-usuarios — Requerimientos
Estado: borrador para revisión. Fuente: documentos 02, 03, 04 y 09.

## Historia de usuario
Como Administrador, quiero administrar usuarios y roles, para apoyar el control de recursos de formación.

## Criterios de aceptación EARS
- **YLV-001-AC01 (evento):** Cuando un administrador autorizado gestione un usuario con datos válidos, el sistema deberá guardar el usuario y su rol.
- **YLV-001-AC02 (condición no deseada o filtro):** Si un usuario sin permiso intenta una acción, el sistema deberá denegar el acceso sin modificar datos.
- **YLV-001-AC03 (seguridad, propuesta RNF01):** Si el usuario no tiene autorización para la operación, el sistema deberá denegarla sin modificar datos.

## Trazabilidad
RF09 | Descripción / PBI007 propuesto | pruebas T14.

## Pendientes de aprobación
Confirmar matriz de permisos y mecanismo de autenticación. Los permisos propuestos no se consideran aprobados.
