# 03 - Diagramas de secuencia

## Proyecto YLV

Sistema Inteligente de Gestión de Inventarios, Préstamos y
Trazabilidad de Recursos de Formación.

Metodología: SDD con Kiro.

Estado: propuesta pendiente de aprobación.

## 1. Objetivo

Representar la interacción entre los actores, la interfaz
React, la API FastAPI, los servicios de negocio, los
repositorios y PostgreSQL.

## 2. Autenticación - RNF01

```mermaid
sequenceDiagram
    actor U as Usuario
    participant F as React
    participant A as FastAPI
    participant S as AuthService
    participant R as Repositorio
    participant D as PostgreSQL

    U->>F: Ingresar credenciales
    F->>A: POST /auth/login
    A->>S: Validar credenciales
    S->>R: Buscar usuario por correo
    R->>D: Consultar usuario y rol
    D-->>R: Resultado
    R-->>S: Datos del usuario
    S->>S: Verificar contraseña y estado activo

    alt Credenciales válidas
        S-->>A: Autenticación exitosa
        A-->>F: HTTP 200
        F-->>U: Mostrar panel según rol
    else Credenciales inválidas
        S-->>A: Rechazar autenticación
        A-->>F: HTTP 401
        F-->>U: Mostrar mensaje de error
    end
```

## 3. Registro de recursos - RF01

```mermaid
sequenceDiagram
    actor U as Administrador o Almacen
    participant F as React
    participant A as FastAPI
    participant S as InventarioService
    participant D as PostgreSQL

    U->>F: Completar formulario
    F->>A: POST /elementos
    A->>A: Validar identidad y permisos

    alt Usuario autorizado
        A->>S: Validar datos
        S->>D: Registrar recurso en transacción

        alt Datos válidos y código único
            D-->>S: Registro confirmado
            S-->>A: Recurso creado
            A-->>F: HTTP 201
            F-->>U: Mostrar confirmación
        else Datos inválidos o duplicados
            D-->>S: Rechazar registro
            S-->>A: Error de validación
            A-->>F: Respuesta de error
        end
    else Sin autorización
        A-->>F: HTTP 403
    end
```

## 4. Consulta de inventario - RF02

```mermaid
sequenceDiagram
    actor U as Usuario autorizado
    participant F as React
    participant A as FastAPI
    participant S as InventarioService
    participant D as PostgreSQL

    U->>F: Buscar recurso y aplicar filtros
    F->>A: GET /elementos
    A->>A: Validar acceso
    A->>S: Consultar inventario
    S->>D: Buscar elementos y existencias
    D-->>S: Resultados
    S-->>A: Inventario disponible
    A-->>F: HTTP 200
    F-->>U: Mostrar recursos
```

## 5. Registro de ingresos - RF03

```mermaid
sequenceDiagram
    actor U as Administrador o Almacen
    participant F as React
    participant A as FastAPI
    participant S as IngresoService
    participant D as PostgreSQL

    U->>F: Registrar ingreso
    F->>A: POST /ingresos
    A->>A: Validar permisos
    A->>S: Validar cantidad y datos

    alt Cantidad positiva y datos válidos
        S->>D: Iniciar transacción
        S->>D: Actualizar existencias
        S->>D: Registrar movimiento INGRESO
        S->>D: Confirmar transacción
        D-->>S: Operación exitosa
        S-->>A: Ingreso registrado
        A-->>F: HTTP 201
    else Datos inválidos
        S-->>A: Rechazar ingreso
        A-->>F: HTTP 422
    end
```

## 6. Consumo de recursos - RF04

```mermaid
sequenceDiagram
    actor I as Instructor
    actor AL as Almacen
    actor AC as Acopio
    participant F as React
    participant A as FastAPI
    participant S as ConsumoService
    participant D as PostgreSQL

    I->>F: Solicitar consumo
    F->>A: Enviar solicitud
    A->>S: Validar solicitud
    S->>D: Guardar solicitud propuesta

    AL->>F: Revisar solicitud
    F->>A: Autorizar consumo
    A->>S: Validar autorización
    S->>D: Registrar autorización propuesta

    AC->>F: Confirmar entrega
    F->>A: POST /consumos
    A->>S: Validar permisos y autorización
    S->>D: Iniciar transacción
    S->>D: Bloquear y verificar existencias

    alt Saldo suficiente
        S->>D: Descontar existencias
        S->>D: Registrar movimiento y consumo
        S->>D: Confirmar transacción
        S-->>A: Consumo registrado
        A-->>F: HTTP 201
    else Saldo insuficiente
        S->>D: Revertir transacción
        S-->>A: Rechazar consumo
        A-->>F: HTTP 409
    end
```

Las etapas independientes de solicitud y autorización
requieren ampliar el modelo de datos actual.

## 7. Registro de préstamos - RF05

```mermaid
sequenceDiagram
    actor AC as Acopio
    participant F as React
    participant A as FastAPI
    participant S as PrestamoService
    participant D as PostgreSQL

    AC->>F: Registrar entrega autorizada
    F->>A: POST /prestamos
    A->>A: Validar permisos
    A->>S: Validar responsables y fechas
    S->>D: Iniciar transacción
    S->>D: Bloquear y verificar disponibilidad

    alt Recurso disponible y datos válidos
        S->>D: Registrar préstamo ACTIVO
        S->>D: Actualizar disponibilidad
        S->>D: Registrar trazabilidad
        S->>D: Confirmar transacción
        S-->>A: Préstamo registrado
        A-->>F: HTTP 201
    else Recurso no disponible o datos inválidos
        S->>D: Revertir transacción
        S-->>A: Rechazar préstamo
        A-->>F: Respuesta de error
    end
```

La actualización de existencias por préstamo requiere
definir cantidad y ubicación en el modelo de datos.

## 8. Devolución de recursos - RF06

```mermaid
sequenceDiagram
    actor U as Acopio o Almacen
    participant F as React
    participant A as FastAPI
    participant S as DevolucionService
    participant D as PostgreSQL

    U->>F: Registrar devolución
    F->>A: POST /prestamos/{id}/devolucion
    A->>A: Validar permisos
    A->>S: Procesar devolución
    S->>D: Iniciar transacción
    S->>D: Bloquear y consultar préstamo

    alt Préstamo activo
        S->>D: Registrar devolución

        alt Recurso en buen estado
            S->>D: Restablecer disponibilidad
        else Recurso dañado o perdido
            S->>D: Registrar incidencia
            S->>D: Ajustar disponibilidad según condición
        end

        S->>D: Finalizar préstamo
        S->>D: Registrar trazabilidad
        S->>D: Confirmar transacción
        S-->>A: Devolución registrada
        A-->>F: HTTP 201
    else Préstamo no activo
        S->>D: Revertir transacción
        A-->>F: HTTP 409
    end
```

## 9. Consulta de trazabilidad - RF07

```mermaid
sequenceDiagram
    actor U as Usuario autorizado
    participant F as React
    participant A as FastAPI
    participant S as TrazabilidadService
    participant D as PostgreSQL

    U->>F: Seleccionar filtros
    F->>A: GET /movimientos
    A->>A: Validar permisos y alcance
    A->>S: Consultar historial autorizado
    S->>D: Consultar movimientos y responsables
    D-->>S: Historial filtrado
    S-->>A: Resultados
    A-->>F: HTTP 200
    F-->>U: Mostrar trazabilidad
```

## 10. Traslado de recursos - RF08

```mermaid
sequenceDiagram
    actor U as Almacen o Acopio
    participant F as React
    participant A as FastAPI
    participant S as TrasladoService
    participant D as PostgreSQL

    U->>F: Registrar traslado autorizado
    F->>A: POST /traslados
    A->>A: Validar permisos
    A->>S: Validar origen, destino y custodio
    S->>D: Iniciar transacción
    S->>D: Bloquear existencias de origen

    alt Saldo suficiente y ubicaciones válidas
        S->>D: Descontar cantidad del origen
        S->>D: Incrementar cantidad del destino
        S->>D: Registrar movimiento TRASLADO
        S->>D: Confirmar transacción
        S-->>A: Traslado registrado
        A-->>F: HTTP 201
    else Traslado inválido
        S->>D: Revertir transacción
        S-->>A: Rechazar traslado
        A-->>F: Respuesta de error
    end
```

## 11. Gestión de usuarios - RF09

```mermaid
sequenceDiagram
    actor U as Administrador
    participant F as React
    participant A as FastAPI
    participant S as UsuarioService
    participant D as PostgreSQL

    U->>F: Registrar usuario
    F->>A: POST /usuarios
    A->>A: Validar rol ADMINISTRADOR

    alt Administrador autorizado
        A->>S: Validar datos y rol
        S->>S: Generar hash de contraseña
        S->>D: Registrar usuario
        D-->>S: Resultado
        S-->>A: Usuario creado
        A-->>F: HTTP 201
    else Sin permisos
        A-->>F: HTTP 403
    end
```

## 12. Generación de reportes - RF10

```mermaid
sequenceDiagram
    actor U as Administrador o Almacen
    participant F as React
    participant A as FastAPI
    participant S as ReporteService
    participant D as PostgreSQL

    U->>F: Seleccionar reporte y filtros
    F->>A: GET /reportes/consumos
    A->>A: Validar permisos
    A->>S: Generar reporte
    S->>D: Consultar consumos y movimientos
    D-->>S: Datos del reporte
    S->>S: Generar archivo descargable
    S-->>A: Reporte generado
    A-->>F: HTTP 200
    F-->>U: Descargar reporte
```

## 13. Condiciones generales

- Validar autenticación en todas las rutas privadas.
- Responder HTTP 401 cuando no exista autenticación válida.
- Responder HTTP 403 cuando falten permisos.
- Validar la propiedad y alcance de los registros.
- Validar datos antes de modificar existencias.
- Ejecutar operaciones relacionadas en una misma transacción.
- Revertir la transacción ante cualquier fallo.
- Evitar exponer contraseñas, hashes o información sensible.
- Conservar responsables y trazabilidad.

## 14. Pendientes de aprobación

- Mecanismo definitivo de autenticación.
- Contratos de endpoints y códigos HTTP definitivos.
- Solicitudes y autorizaciones independientes.
- Cantidades y ubicaciones asociadas a préstamos.
- Procedencia de ingresos y custodios de traslados.
- Catálogos de estados.
- Formato de reportes descargables.
- Controlador de PostgreSQL y uso de ORM.
- Estrategia de concurrencia y bloqueo de existencias.

## 15. Alcance

Los diagramas representan el comportamiento esperado del
sistema, no funcionalidades implementadas.

Las operaciones de préstamo, devolución y consumo requieren
validar y ampliar el modelo de datos según las decisiones
aprobadas por el equipo.

