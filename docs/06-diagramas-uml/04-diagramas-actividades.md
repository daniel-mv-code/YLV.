# 04 - Diagramas de actividades

## Proyecto YLV

Sistema Inteligente de Gestión de Inventarios, Préstamos
y Trazabilidad de Recursos de Formación.

Metodología: SDD con Kiro.

Estado: propuesta pendiente de aprobación.

## 1. Objetivo

Representar los procesos del sistema, sus decisiones,
validaciones, restricciones y reglas de negocio.

## 2. Autenticación - RNF01

```mermaid
flowchart TD
    A([Inicio]) --> B[Ingresar correo y contraseña]
    B --> C[Consultar usuario]
    C --> D{Credenciales válidas?}
    D -- No --> E[Mostrar error de autenticación]
    D -- Sí --> F{Usuario activo?}
    F -- No --> E
    F -- Sí --> G[Identificar rol]
    G --> H[Establecer autenticación]
    H --> I[Mostrar panel autorizado]
    I --> J([Fin])
    E --> J
```

## 3. Registro de recursos - RF01 y RN01

```mermaid
flowchart TD
    A([Inicio]) --> B[Completar formulario]
    B --> C{Usuario autorizado?}
    C -- No --> X[Denegar acceso]
    C -- Sí --> D[Validar campos obligatorios]
    D --> E{Datos válidos?}
    E -- No --> F[Mostrar errores]
    F --> B
    E -- Sí --> G[Iniciar transacción]
    G --> H[Registrar elemento con código único]
    H --> I{Registro exitoso?}
    I -- No --> R[Revertir transacción]
    I -- Sí --> J[Registrar existencias iniciales]
    J --> K[Confirmar transacción]
    K --> L[Mostrar confirmación]
    L --> M([Fin])
    R --> M
    X --> M
```

## 4. Consulta de inventario - RF02

```mermaid
flowchart TD
    A([Inicio]) --> B[Consultar inventario]
    B --> C{Usuario autorizado?}
    C -- No --> X[Denegar acceso]
    C -- Sí --> D[Ingresar búsqueda y filtros]
    D --> E[Consultar elementos y existencias]
    E --> F{Existen resultados?}
    F -- Sí --> G[Mostrar recursos y disponibilidad]
    F -- No --> H[Mostrar mensaje sin resultados]
    G --> I([Fin])
    H --> I
    X --> I
```

## 5. Registro de ingresos - RF03 y RN02

```mermaid
flowchart TD
    A([Inicio]) --> B[Registrar datos del ingreso]
    B --> C{Usuario autorizado?}
    C -- No --> X[Denegar acceso]
    C -- Sí --> D[Validar elemento y ubicación]
    D --> E{Datos válidos y cantidad positiva?}
    E -- No --> F[Rechazar ingreso]
    E -- Sí --> G[Iniciar transacción]
    G --> H[Incrementar existencias]
    H --> I[Registrar movimiento de ingreso]
    I --> J[Confirmar transacción]
    J --> K[Mostrar confirmación]
    K --> L([Fin])
    F --> L
    X --> L
```

## 6. Consumo de recursos - RF04 y RN03

```mermaid
flowchart TD
    A([Inicio]) --> B[Instructor solicita consumo]
    B --> C[Validar solicitud y permisos]
    C --> D{Solicitud válida?}
    D -- No --> X[Rechazar solicitud]
    D -- Sí --> E[Almacén revisa solicitud]
    E --> F{Consumo autorizado?}
    F -- No --> X
    F -- Sí --> G[Acopio confirma entrega]
    G --> H[Validar autorización y permisos]
    H --> I{Confirmación válida?}
    I -- No --> X
    I -- Sí --> J[Iniciar transacción]
    J --> K[Bloquear y verificar existencias]
    K --> L{Saldo suficiente?}
    L -- No --> R[Revertir transacción]
    L -- Sí --> M[Descontar existencias]
    M --> N[Registrar movimiento y consumo]
    N --> O[Confirmar transacción]
    O --> P([Fin])
    R --> P
    X --> P
```

Las etapas independientes de solicitud y autorización
requieren aprobación y ampliación del modelo de datos.

## 7. Registro de préstamos - RF05 y RN04

```mermaid
flowchart TD
    A([Inicio]) --> B[Registrar entrega autorizada]
    B --> C{Usuario autorizado?}
    C -- No --> X[Denegar acceso]
    C -- Sí --> D[Validar responsables y fechas]
    D --> E{Datos válidos?}
    E -- No --> Y[Rechazar préstamo]
    E -- Sí --> F[Iniciar transacción]
    F --> G[Bloquear y consultar existencias]
    G --> H{Recurso disponible?}
    H -- No --> R[Revertir transacción]
    H -- Sí --> I[Registrar préstamo activo]
    I --> J[Actualizar disponibilidad]
    J --> K[Registrar trazabilidad]
    K --> L[Confirmar transacción]
    L --> M([Fin])
    R --> M
    X --> M
    Y --> M
```

La actualización de disponibilidad requiere definir
la cantidad y ubicación del recurso prestado.

## 8. Devoluciones - RF06, RN05 y RN06

```mermaid
flowchart TD
    A([Inicio]) --> B[Seleccionar préstamo]
    B --> C{Usuario autorizado?}
    C -- No --> X[Denegar acceso]
    C -- Sí --> D[Registrar condición y observaciones]
    D --> E[Iniciar transacción]
    E --> F[Bloquear y consultar préstamo]
    F --> G{Préstamo activo?}
    G -- No --> R[Revertir transacción]
    G -- Sí --> H[Registrar devolución]
    H --> I{Recurso en buen estado?}
    I -- Sí --> J[Restablecer disponibilidad]
    I -- No --> K[Registrar incidencia]
    K --> L[Ajustar disponibilidad según condición]
    J --> M[Finalizar préstamo]
    L --> M
    M --> N[Registrar trazabilidad]
    N --> O[Confirmar transacción]
    O --> P([Fin])
    R --> P
    X --> P
```

Los recursos dañados o perdidos no deben aumentar
indebidamente las existencias disponibles.

## 9. Consulta de trazabilidad - RF07 y RN08

```mermaid
flowchart TD
    A([Inicio]) --> B[Solicitar historial]
    B --> C{Usuario autorizado?}
    C -- No --> X[Denegar acceso]
    C -- Sí --> D[Determinar alcance del usuario]
    D --> E[Seleccionar filtros]
    E --> F[Consultar movimientos autorizados]
    F --> G[Mostrar historial y responsables]
    G --> H([Fin])
    X --> H
```

## 10. Traslado de recursos - RF08 y RN07

```mermaid
flowchart TD
    A([Inicio]) --> B[Registrar traslado autorizado]
    B --> C{Usuario autorizado?}
    C -- No --> X[Denegar acceso]
    C -- Sí --> D[Validar origen destino y custodio]
    D --> E{Datos válidos?}
    E -- No --> Y[Rechazar traslado]
    E -- Sí --> F[Iniciar transacción]
    F --> G[Bloquear existencias de origen]
    G --> H{Saldo suficiente?}
    H -- No --> R[Revertir transacción]
    H -- Sí --> I[Descontar existencias del origen]
    I --> J[Incrementar existencias del destino]
    J --> K[Registrar movimiento de traslado]
    K --> L[Confirmar transacción]
    L --> M([Fin])
    R --> M
    X --> M
    Y --> M
```

La cantidad total debe mantenerse después del traslado.

## 11. Gestión de usuarios - RF09

```mermaid
flowchart TD
    A([Inicio]) --> B[Solicitar gestión de usuarios]
    B --> C{Administrador autorizado?}
    C -- No --> X[Denegar acceso]
    C -- Sí --> D[Seleccionar operación]
    D --> E{Tipo de operación}
    E -- Registrar --> F[Validar datos y rol]
    F --> G[Generar hash de contraseña]
    G --> H[Registrar usuario]
    E -- Actualizar --> I[Validar cambios y permisos]
    I --> J[Actualizar usuario]
    E -- Desactivar --> K[Desactivar cuenta]
    H --> L[Mostrar resultado]
    J --> L
    K --> L
    L --> M([Fin])
    X --> M
```

## 12. Generación de reportes - RF10

```mermaid
flowchart TD
    A([Inicio]) --> B[Seleccionar reporte]
    B --> C{Usuario autorizado?}
    C -- No --> X[Denegar acceso]
    C -- Sí --> D[Seleccionar filtros]
    D --> E[Consultar información]
    E --> F[Procesar indicadores]
    F --> G[Generar reporte]
    G --> H{Solicita descarga?}
    H -- Sí --> I[Generar archivo descargable]
    H -- No --> J[Mostrar reporte]
    I --> K([Fin])
    J --> K
    X --> K
```

## 13. Reglas generales

- Validar autenticación y permisos en el backend.
- Aplicar las reglas de negocio antes de modificar datos.
- Comprobar la disponibilidad dentro de la transacción.
- Revertir todas las modificaciones ante cualquier fallo.
- Registrar responsables y movimientos.
- No permitir existencias negativas.
- No eliminar el historial.
- Evitar operaciones duplicadas.
- Mostrar mensajes claros ante errores.
- Validar el alcance de consulta de cada usuario.

## 14. Trazabilidad

| Actividad | Requerimiento | Regla |
| --- | --- | --- |
| Autenticación | RNF01 | Seguridad propuesta |
| Registro de recursos | RF01 | RN01 |
| Consulta de inventario | RF02 | Disponibilidad |
| Ingresos | RF03 | RN02 |
| Consumos | RF04 | RN03 |
| Préstamos | RF05 | RN04 |
| Devoluciones | RF06 | RN05 y RN06 |
| Trazabilidad | RF07 | RN08 |
| Traslados | RF08 | RN07 |
| Usuarios | RF09 | Matriz de permisos |
| Reportes | RF10 | Matriz de permisos |

## 15. Pendientes

- Aprobar los flujos y permisos con el equipo.
- Definir los estados de solicitudes y autorizaciones.
- Definir cantidades y ubicaciones de préstamos.
- Definir procedencia de ingresos y custodios.
- Definir tratamiento de devoluciones parciales.
- Definir catálogos de estados y tipos.
- Validar escenarios alternativos y excepciones.
- Implementar pruebas de concurrencia.

## 16. Alcance

Los diagramas representan procesos propuestos y no
funcionalidades implementadas.

Los cambios de existencias, movimientos y registros
asociados deberán ejecutarse de forma atómica.

Los flujos simplifican los errores técnicos. Ante cualquier
fallo de escritura se deberá revertir la transacción.
