# 005-prestamos — Diseño técnico

Estado: estructura inicial de base de datos implementada.
Frontend y backend pendientes de implementación.
Fuentes: documentos 04–08, Steering y database/schema.sql.

## Contrato frontend/backend

Pantalla React: registrar préstamos de recursos disponibles.

### Campos previstos

- Elemento.
- Receptor.
- Entregador.
- Autorizador.
- Cantidad.
- Ubicación de origen.
- Fecha de entrega.
- Fecha prevista de devolución.
- Estado del préstamo.

La cantidad y ubicación de origen todavía requieren
una ampliación del modelo SQL.

### Endpoints REST

Prefijo común: `/api/v1`.

| Método | Ruta | Función |
|---|---|---|
| POST | /prestamos | Registrar un préstamo |

Endpoints adicionales propuestos, pendientes de aprobación:

| Método | Ruta | Función |
|---|---|---|
| GET | /prestamos | Consultar préstamos |
| GET | /prestamos/{id} | Consultar detalle de un préstamo |

Los identificadores corresponden a BIGINT en PostgreSQL.
Las solicitudes POST reciben datos JSON validados.

### Códigos de respuesta HTTP

- 200: consulta exitosa.
- 201: préstamo registrado correctamente.
- 401: usuario no autenticado.
- 403: usuario sin permisos.
- 404: recurso inexistente.
- 409: disponibilidad insuficiente o conflicto de negocio.
- 422: datos inválidos.

## Modelo de datos

Tablas relacionadas:

- prestamos.
- usuarios.
- elementos.
- existencias.
- movimientos.
- devoluciones.

### Tabla prestamos

| Campo | Tipo | Restricción |
|---|---|---|
| id | BIGINT | PK autogenerada |
| elemento_id | BIGINT | FK hacia elementos |
| receptor_id | BIGINT | FK hacia usuarios |
| entregador_id | BIGINT | FK hacia usuarios |
| autorizador_id | BIGINT | FK hacia usuarios |
| fecha_entrega | TIMESTAMPTZ | Obligatorio, fecha actual por defecto |
| fecha_prevista | TIMESTAMPTZ | Obligatorio |
| estado | VARCHAR(50) | Obligatorio |

### Restricciones implementadas

- Identificador único autogenerado.
- Integridad referencial con elementos y usuarios.
- Fecha prevista igual o posterior a la fecha de entrega.
- Campos obligatorios.

### Modelo entidad-relación

```mermaid
erDiagram
    elementos ||--o{ prestamos : registra
    usuarios ||--o{ prestamos : recibe
    usuarios ||--o{ prestamos : entrega
    usuarios ||--o{ prestamos : autoriza
    prestamos ||--o{ devoluciones : recibe
    elementos ||--o{ existencias : posee
    elementos ||--o{ movimientos : registra
    ubicaciones ||--o{ existencias : contiene
```

Referencias:

- database/schema.sql
- database/modelo.md
- database/seed.sql

## Flujo de funcionamiento previsto

1. El usuario accede al módulo de préstamos.
2. Selecciona un elemento y su ubicación.
3. Registra la cantidad y los responsables.
4. Establece la fecha prevista de devolución.
5. React envía la solicitud a FastAPI.
6. FastAPI valida los datos y permisos.
7. El servicio consulta la disponibilidad.
8. Se registra el préstamo.
9. Se actualizan las existencias.
10. Se registra el movimiento correspondiente.
11. Se confirma la transacción.
12. Se devuelve el resultado al frontend.

Si alguna operación falla, se debe revertir
la transacción completa.

## Diagrama de flujo propuesto

```mermaid
flowchart TD
    A[Solicitud de prestamo] --> B[Validar permisos]
    B --> C{Tiene permiso?}
    C -- No --> D[Rechazar solicitud]
    C -- Si --> E[Validar datos y fechas]
    E --> F{Datos validos?}
    F -- No --> D
    F -- Si --> G[Consultar existencias]
    G --> H{Hay disponibilidad?}
    H -- No --> D
    H -- Si --> I[Iniciar transaccion]
    I --> J[Registrar prestamo]
    J --> K[Actualizar existencias]
    K --> L[Registrar movimiento]
    L --> M{Operacion exitosa?}
    M -- No --> N[Rollback]
    M -- Si --> O[Commit]
    O --> P[Confirmar prestamo]
```

## Reglas de negocio

- El recurso debe estar disponible.
- La cantidad solicitada debe ser positiva.
- La cantidad solicitada no debe superar las existencias.
- Los responsables deben existir.
- Los usuarios deben contar con los permisos necesarios.
- La fecha prevista no puede ser anterior a la entrega.
- El préstamo debe conservar su trazabilidad.
- Las operaciones relacionadas deben ser atómicas.

Estas reglas requieren implementación y validación
desde el backend, salvo las restricciones ya presentes
en PostgreSQL.

## Validaciones y pruebas

### Criterios de aceptación

- AC01: verificar el registro exitoso del préstamo.
- AC02: rechazar préstamos sin disponibilidad o con
  fechas inválidas sin modificar las existencias.
- AC03: verificar la denegación de operaciones
  no autorizadas.

### Pruebas propuestas

- Registrar un préstamo válido.
- Rechazar elementos inexistentes.
- Rechazar usuarios inexistentes.
- Rechazar cantidades negativas o iguales a cero.
- Rechazar préstamos sin disponibilidad.
- Rechazar fechas inválidas.
- Rechazar usuarios sin permisos.
- Verificar actualización de existencias.
- Verificar registro de movimientos.
- Verificar rollback ante errores.
- Verificar solicitudes concurrentes.

Pruebas fuente: PA-02 y T11.

## Estado de implementación

- [x] Tabla prestamos creada.
- [x] Clave primaria autogenerada.
- [x] Relaciones con elementos y usuarios.
- [x] Restricción de fechas implementada.
- [x] Registro manual de un préstamo en PostgreSQL.
- [ ] Incorporar cantidad prestada.
- [ ] Incorporar ubicación de origen.
- [ ] Aprobar contrato REST.
- [ ] Implementar repositorio de préstamos.
- [ ] Implementar servicio de préstamos.
- [ ] Implementar actualización de existencias.
- [ ] Implementar trazabilidad de movimientos.
- [ ] Implementar endpoints FastAPI.
- [ ] Implementar interfaz React.
- [ ] Ejecutar pruebas funcionales completas.

## Decisiones abiertas

- Definir cantidades prestadas.
- Definir ubicación de origen.
- Definir identificación individual de equipos.
- Definir tratamiento de kits de herramientas.
- Definir estados permitidos del préstamo.
- Definir devoluciones parciales.
- Definir tratamiento de préstamos vencidos.
- Confirmar permisos de autorización y entrega.
- Definir controlador de conexión con PostgreSQL.
- Aprobar contrato frontend/backend.

No se impone ningún ORM.