# 04 - Matriz de roles y permisos

## Proyecto YLV

Sistema Inteligente de Gestión de Inventarios, Préstamos y Trazabilidad de Recursos de Formación.

**Metodología:** Spec-Driven Development (SDD) con Kiro.

**Estado:** propuesta pendiente de aprobación del equipo.

**Fuentes:** RETO A, RF01–RF10, RN01–RN08 y especificaciones SDD del proyecto.

## 1. Objetivo

Definir los permisos y restricciones de acceso de cada usuario, aplicando el principio de mínimo privilegio y garantizando la seguridad, integridad y trazabilidad de las operaciones.

## 2. Roles del sistema

| ID inicial | Rol en PostgreSQL | Responsabilidad |
|---|---|---|
| 1 | ADMINISTRADOR | Administrar usuarios y supervisar el sistema. |
| 2 | ALMACEN | Gestionar inventarios y autorizar operaciones. |
| 3 | ACOPIO | Entregar, recibir y registrar recursos. |
| 4 | INSTRUCTOR | Solicitar recursos y consultar sus operaciones. |

Los identificadores corresponden a los datos iniciales. La aplicación deberá identificar los permisos mediante el rol y no mediante identificadores numéricos fijos.

## 3. Convenciones

- P: Permitido.
- D: Denegado.
- L: Permitido con restricciones.
- Los permisos representan una propuesta de diseño pendiente de aprobación.

## 4. Matriz de permisos

### 4.1. Usuarios y autenticación — RF09

| Acción | ADMINISTRADOR | ALMACEN | ACOPIO | INSTRUCTOR |
|---|---|---|---|---|
| Iniciar sesión | P | P | P | P |
| Consultar perfil propio | P | P | P | P |
| Cerrar sesión | P | P | P | P |
| Consultar usuarios | P | D | D | D |
| Registrar usuarios | P | D | D | D |
| Actualizar usuarios | P | D | D | D |
| Asignar roles existentes | P | D | D | D |
| Desactivar usuarios | P | D | D | D |

### 4.2. Inventario — RF01 y RF02

| Acción | ADMINISTRADOR | ALMACEN | ACOPIO | INSTRUCTOR |
|---|---|---|---|---|
| Consultar inventario | P | P | P | P |
| Buscar recursos | P | P | P | P |
| Consultar disponibilidad | P | P | P | P |
| Registrar recursos | P | P | D | D |
| Actualizar datos de recursos | P | P | D | D |
| Gestionar categorías | P | P | D | D |
| Gestionar ubicaciones | P | P | D | D |

### 4.3. Ingresos — RF03

| Acción | ADMINISTRADOR | ALMACEN | ACOPIO | INSTRUCTOR |
|---|---|---|---|---|
| Registrar ingreso | P | P | D | D |
| Consultar ingresos | P | P | P | D |

### 4.4. Consumos — RF04

| Acción | ADMINISTRADOR | ALMACEN | ACOPIO | INSTRUCTOR |
|---|---|---|---|---|
| Solicitar consumo | D | D | D | P |
| Autorizar consumo | D | P | D | D |
| Confirmar entrega | D | D | P | D |
| Consultar consumos | P | P | P | L |

El descuento de existencias se realiza al confirmar la entrega, conforme a RN03.

### 4.5. Préstamos — RF05

| Acción | ADMINISTRADOR | ALMACEN | ACOPIO | INSTRUCTOR |
|---|---|---|---|---|
| Solicitar préstamo | D | D | D | P |
| Autorizar préstamo | D | P | D | D |
| Registrar entrega | D | D | P | D |
| Consultar préstamos | P | P | P | L |

La solicitud y autorización como etapas independientes constituyen una ampliación propuesta. Requieren aprobación y adaptación del modelo de datos.

### 4.6. Devoluciones — RF06

| Acción | ADMINISTRADOR | ALMACEN | ACOPIO | INSTRUCTOR |
|---|---|---|---|---|
| Registrar devolución | D | P | P | D |
| Verificar estado del recurso | D | P | P | D |
| Registrar incidencias | D | P | P | D |
| Consultar devoluciones | P | P | P | L |

### 4.7. Traslados — RF08

| Acción | ADMINISTRADOR | ALMACEN | ACOPIO | INSTRUCTOR |
|---|---|---|---|---|
| Autorizar traslado | D | P | D | D |
| Ejecutar traslado autorizado | D | P | P | D |
| Consultar traslados | P | P | P | D |

### 4.8. Trazabilidad — RF07

| Acción | ADMINISTRADOR | ALMACEN | ACOPIO | INSTRUCTOR |
|---|---|---|---|---|
| Consultar historial | P | P | L | L |
| Filtrar movimientos | P | P | L | L |
| Eliminar historial | D | D | D | D |

### 4.9. Reportes — RF10

| Acción | ADMINISTRADOR | ALMACEN | ACOPIO | INSTRUCTOR |
|---|---|---|---|---|
| Consultar indicadores | P | P | D | D |
| Generar reportes | P | P | D | D |
| Descargar reportes | P | P | D | D |

## 5. Restricciones de acceso

- El instructor solamente consulta sus propias solicitudes, préstamos, consumos y devoluciones.
- Acopio consulta el historial relacionado con sus operaciones y ubicaciones asignadas, sujeto a aprobación y soporte del modelo de datos.
- El administrador no adquiere automáticamente todos los permisos operativos.
- Ningún usuario puede eliminar el historial de movimientos.
- Las existencias solamente se modifican mediante operaciones de inventario autorizadas.
- Toda acción no concedida expresamente deberá denegarse.
- Los permisos no sustituyen las validaciones de las reglas de negocio.

## 6. Requisitos de seguridad propuestos

| Código | Requisito |
|---|---|
| SEG-01 | Las operaciones privadas requieren autenticación. |
| SEG-02 | El backend valida los permisos en cada operación. |
| SEG-03 | Los usuarios inactivos no pueden realizar operaciones protegidas. |
| SEG-04 | Las contraseñas se almacenan mediante hashes seguros. |
| SEG-05 | Se valida la propiedad de los registros cuando corresponda. |
| SEG-06 | Las operaciones no autorizadas no modifican datos. |
| SEG-07 | Los movimientos conservan sus responsables. |
| SEG-08 | El frontend presenta opciones según el rol. |
| SEG-09 | La autorización no depende exclusivamente del frontend. |
| SEG-10 | Se aplica denegación por defecto. |
| SEG-11 | Los usuarios no pueden asignarse permisos a sí mismos sin autorización. |
| SEG-12 | Las operaciones que modifican existencias mantienen la integridad transaccional. |

## 7. Aplicación en la arquitectura

### Frontend — React

- Mostrar menús según el rol autenticado.
- Restringir la navegación hacia interfaces no autorizadas.
- Mostrar mensajes de acceso denegado.
- No considerar las restricciones visuales como mecanismos suficientes de seguridad.

### Backend — Python y FastAPI

- Validar la identidad del usuario.
- Comprobar el estado activo de la cuenta.
- Validar roles, permisos y propiedad de registros.
- Responder con HTTP 401 cuando no exista autenticación válida.
- Responder con HTTP 403 cuando el usuario autenticado no tenga autorización.
- Aplicar las reglas de negocio antes de modificar datos.

### Base de datos — PostgreSQL

- Mantener la relación entre usuarios y roles.
- Aplicar restricciones de integridad.
- Registrar responsables de operaciones.
- Conservar la trazabilidad.
- Utilizar transacciones para las operaciones que modifican existencias.

Los roles funcionales de la aplicación no equivalen necesariamente a roles internos de PostgreSQL.

## 8. Trazabilidad con reglas de negocio

| Regla | Validación |
|---|---|
| RN01 | Código único y campos obligatorios. |
| RN02 | Ingresos con cantidades positivas. |
| RN03 | Consumo sin superar el saldo disponible. |
| RN04 | Préstamo disponible y fechas válidas. |
| RN05 | Cierre del préstamo y actualización de disponibilidad según estado. |
| RN06 | Daños y pérdidas sin incrementos indebidos de existencias. |
| RN07 | Traslados con origen, destino, custodio y saldos consistentes. |
| RN08 | Conservación del historial y responsables. |

## 9. Pruebas de autorización propuestas

| ID | Escenario | Resultado esperado |
|---|---|---|
| PER-01 | Administrador registra usuario válido. | Operación permitida. |
| PER-02 | Instructor intenta registrar usuarios. | HTTP 403. |
| PER-03 | Acopio intenta autorizar un préstamo. | HTTP 403. |
| PER-04 | Almacén registra un ingreso válido. | Operación permitida. |
| PER-05 | Instructor consulta un préstamo propio. | Operación permitida. |
| PER-06 | Instructor consulta un préstamo ajeno. | Acceso denegado. |
| PER-07 | Usuario inactivo intenta acceder. | Acceso denegado. |
| PER-08 | Solicitud sin autenticación válida. | HTTP 401. |
| PER-09 | Usuario intenta eliminar historial. | HTTP 403. |
| PER-10 | Operación no autorizada intenta modificar existencias. | Acceso denegado y datos sin cambios. |
| PER-11 | Usuario autorizado intenta consumir más del saldo. | Operación rechazada y saldo sin cambios. |
| PER-12 | Acopio intenta consultar historial fuera de su alcance. | Acceso denegado. |

Estas pruebas son propuestas y todavía no se han ejecutado sobre el backend.

## 10. Pendientes técnicos

- Confirmar quién autoriza consumos, préstamos y traslados.
- Confirmar quién puede descargar reportes.
- Confirmar si los aprendices serán usuarios del sistema.
- Aprobar el alcance de consulta de Acopio.
- Definir el mecanismo de autenticación.
- Adaptar el modelo para solicitudes y autorizaciones independientes, si se aprueban.
- Definir cantidad y ubicación de los recursos prestados.
- Implementar y probar la autorización en FastAPI.
- Validar la correspondencia entre permisos, interfaces y endpoints.

## 11. Aprobación

| Responsable | Área | Estado |
|---|---|---|
| Daniel | Documentación y base de datos | Pendiente |
| Isabela | Frontend | Pendiente |
| Elías | Backend | Pendiente |

La matriz deberá revisarse y aprobarse antes de implementar los permisos definitivos.