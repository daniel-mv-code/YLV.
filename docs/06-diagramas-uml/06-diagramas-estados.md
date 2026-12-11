# 06 - Diagramas de estados

## Proyecto YLV

Sistema Inteligente de Gestión de Inventarios, Préstamos
y Trazabilidad de Recursos de Formación.

Metodología: SDD con Kiro.

Estado: propuesta pendiente de aprobación.

## 1. Objetivo

Representar los estados y transiciones de las entidades
del sistema durante su ciclo de vida.

## 2. Estados de un recurso prestable

```mermaid
stateDiagram-v2
    [*] --> DISPONIBLE
    DISPONIBLE --> PRESTADO: Entrega autorizada
    PRESTADO --> DISPONIBLE: Devolucion apta
    PRESTADO --> DANADO: Devolucion con novedad
    PRESTADO --> PERDIDO: Perdida confirmada
    DANADO --> DISPONIBLE: Reparacion verificada
    PERDIDO --> [*]
```

### Reglas

- Solo se prestan recursos disponibles.
- Una devolución apta restablece la disponibilidad.
- Los daños y pérdidas no aumentan indebidamente el saldo.
- La recuperación de recursos dañados requiere validación.

Este diagrama representa una unidad individual.
El modelo actual agrupa cantidades por elemento y ubicación.
La identificación individual de unidades está pendiente.

Requerimientos: RF01, RF05 y RF06.
Reglas: RN04, RN05 y RN06.

## 3. Estados de un préstamo

```mermaid
stateDiagram-v2
    [*] --> ACTIVO: Registrar entrega
    ACTIVO --> FINALIZADO: Registrar devolucion
    FINALIZADO --> [*]
```

Los estados ACTIVO y FINALIZADO fueron utilizados
en las pruebas manuales de PostgreSQL.

### Reglas

- El préstamo requiere disponibilidad.
- La fecha prevista no puede ser anterior a la entrega.
- Solo se finaliza un préstamo activo.
- La devolución debe conservar sus observaciones.
- El cierre debe actualizar la disponibilidad según condición.

Requerimientos: RF05 y RF06.
Reglas: RN04 y RN05.

## 4. Solicitud de préstamo propuesta

```mermaid
stateDiagram-v2
    [*] --> SOLICITADO
    SOLICITADO --> AUTORIZADO: Aprobar solicitud
    SOLICITADO --> RECHAZADO: Denegar solicitud
    SOLICITADO --> CANCELADO: Cancelar solicitud
    AUTORIZADO --> ENTREGADO: Confirmar entrega
    ENTREGADO --> [*]
    RECHAZADO --> [*]
    CANCELADO --> [*]
```

La entrega genera un préstamo ACTIVO.

Este flujo requiere ampliar el modelo de datos.
Los estados de solicitud no existen como catálogo
independiente en la estructura actual.

Requerimiento: RF05.

## 5. Estados de una solicitud de consumo

```mermaid
stateDiagram-v2
    [*] --> SOLICITADO
    SOLICITADO --> AUTORIZADO: Almacen autoriza
    SOLICITADO --> RECHAZADO: Almacen rechaza
    SOLICITADO --> CANCELADO: Cancelar solicitud
    AUTORIZADO --> ENTREGADO: Acopio confirma entrega
    ENTREGADO --> [*]
    RECHAZADO --> [*]
    CANCELADO --> [*]
```

### Reglas

- El instructor solicita el consumo.
- Almacén revisa y autoriza la solicitud.
- Acopio confirma la entrega.
- Las existencias se descuentan al confirmar la entrega.
- El saldo debe verificarse dentro de la transacción.
- No se permite confirmar dos veces la misma entrega.

Las etapas independientes requieren ampliar el modelo.

Requerimiento: RF04.
Regla: RN03.

## 6. Estados de un traslado

```mermaid
stateDiagram-v2
    [*] --> PENDIENTE
    PENDIENTE --> AUTORIZADO: Aprobar traslado
    PENDIENTE --> RECHAZADO: Denegar traslado
    AUTORIZADO --> EJECUTADO: Confirmar movimiento
    EJECUTADO --> [*]
    RECHAZADO --> [*]
```

### Reglas

- El origen y el destino deben ser diferentes.
- El origen debe contar con existencias suficientes.
- Se debe identificar al responsable y al custodio.
- El traslado no modifica la cantidad total del inventario.
- Los cambios de saldo se ejecutan en una transacción.

El modelo actual registra movimientos de traslado.
Los estados previos de autorización son una propuesta.

Requerimiento: RF08.
Regla: RN07.

## 7. Estados de una cuenta de usuario

```mermaid
stateDiagram-v2
    [*] --> ACTIVO: Registrar usuario
    ACTIVO --> INACTIVO: Desactivar cuenta
    INACTIVO --> ACTIVO: Reactivar cuenta
```

### Reglas

- Solo un administrador autorizado gestiona las cuentas.
- Los usuarios inactivos no pueden acceder al sistema.
- La desactivación no elimina el historial del usuario.
- El estado de la cuenta se valida en el backend.

Correspondencia con PostgreSQL:

| Estado | Campo activo |
| --- | --- |
| ACTIVO | TRUE |
| INACTIVO | FALSE |

Requerimiento: RF09.
Requisito no funcional: RNF01.

## 8. Estados propuestos de una incidencia

```mermaid
stateDiagram-v2
    [*] --> REGISTRADA
    REGISTRADA --> EN_REVISION: Revisar novedad
    EN_REVISION --> RESUELTA: Resolver incidencia
    EN_REVISION --> CERRADA_SIN_RECUPERACION: Confirmar perdida
    RESUELTA --> [*]
    CERRADA_SIN_RECUPERACION --> [*]
```

El modelo actual permite registrar incidencias,
pero no contiene un campo de estado para su seguimiento.

Este ciclo de vida requiere aprobación y ampliación
de la tabla incidencias.

Requerimiento: RF06.
Regla: RN06.

## 9. Matriz de trazabilidad

| Diagrama | Requerimiento | Regla |
| --- | --- | --- |
| Recursos | RF01, RF05, RF06 | RN04, RN05, RN06 |
| Préstamos | RF05, RF06 | RN04, RN05 |
| Solicitud de préstamo | RF05 | RN04 |
| Consumos | RF04 | RN03 |
| Traslados | RF08 | RN07 |
| Usuarios | RF09 | RNF01 |
| Incidencias | RF06 | RN06 |

## 10. Correspondencia con la base de datos

| Entidad | Soporte actual |
| --- | --- |
| Elementos | Campo estado de tipo VARCHAR |
| Préstamos | Campo estado de tipo VARCHAR |
| Usuarios | Campo activo de tipo BOOLEAN |
| Consumos | Registro de consumo ejecutado |
| Traslados | Registro mediante movimientos |
| Incidencias | Registro de tipo y observación |

Los campos VARCHAR actuales no restringen los valores
a un catálogo definitivo de estados.

## 11. Pendientes de aprobación

- Aprobar los catálogos de estados.
- Definir transiciones permitidas.
- Definir permisos para cada transición.
- Definir identificación individual de recursos.
- Definir cantidades y ubicaciones de préstamos.
- Definir solicitudes y autorizaciones independientes.
- Definir cancelaciones y devoluciones parciales.
- Definir seguimiento de incidencias.
- Incorporar restricciones y pruebas de transición.

## 12. Alcance

Los diagramas representan comportamientos esperados.

Los estados y transiciones propuestos no constituyen
funcionalidades implementadas.

Cualquier ampliación deberá actualizar primero las
especificaciones SDD, el modelo de datos y las pruebas
de aceptación correspondientes.

