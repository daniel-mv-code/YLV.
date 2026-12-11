# 02 - Diagrama de clases

## Proyecto YLV

Sistema Inteligente de Gestión de Inventarios, Préstamos y
Trazabilidad de Recursos de Formación.

Metodología: SDD con Kiro.

Estado: modelo estructural pendiente de aprobación.

## 1. Objetivo

Representar las entidades persistentes, atributos y relaciones
del sistema, tomando como referencia database/schema.sql.

## 2. Diagrama de clases

```mermaid
classDiagram
direction TB

class Rol {
    +BIGINT id
    +VARCHAR nombre
}

class Usuario {
    +BIGINT id
    +BIGINT rol_id
    +VARCHAR nombre
    +VARCHAR email
    -TEXT hash_clave
    +BOOLEAN activo
}

class Categoria {
    +BIGINT id
    +VARCHAR nombre
}

class Ubicacion {
    +BIGINT id
    +VARCHAR nombre
}

class Elemento {
    +BIGINT id
    +VARCHAR codigo
    +VARCHAR nombre
    +BIGINT categoria_id
    +VARCHAR tipo
    +VARCHAR estado
}

class Existencia {
    +BIGINT elemento_id
    +BIGINT ubicacion_id
    +INTEGER cantidad
}

class Ficha {
    +BIGINT id
    +VARCHAR codigo
}

class Prestamo {
    +BIGINT id
    +BIGINT elemento_id
    +BIGINT receptor_id
    +BIGINT entregador_id
    +BIGINT autorizador_id
    +TIMESTAMPTZ fecha_entrega
    +TIMESTAMPTZ fecha_prevista
    +VARCHAR estado
}

class Devolucion {
    +BIGINT id
    +BIGINT prestamo_id
    +TIMESTAMPTZ fecha_real
    +VARCHAR estado
    +TEXT observaciones
}

class Movimiento {
    +BIGINT id
    +BIGINT elemento_id
    +VARCHAR tipo
    +INTEGER cantidad
    +TIMESTAMPTZ fecha
    +BIGINT responsable_id
    +BIGINT origen_id
    +BIGINT destino_id
}

class Consumo {
    +BIGINT id
    +BIGINT movimiento_id
    +BIGINT ficha_id
    +TEXT finalidad
    +BIGINT solicitante_id
    +BIGINT autorizador_id
    +BIGINT entregador_id
}

class Incidencia {
    +BIGINT id
    +BIGINT elemento_id
    +BIGINT devolucion_id
    +VARCHAR tipo
    +TEXT observacion
}

Rol "1" -- "0..*" Usuario : asigna
Categoria "1" -- "0..*" Elemento : clasifica
Elemento "1" -- "0..*" Existencia : posee
Ubicacion "1" -- "0..*" Existencia : almacena

Elemento "1" -- "0..*" Prestamo
Usuario "1" -- "0..*" Prestamo : receptor
Usuario "1" -- "0..*" Prestamo : entregador
Usuario "1" -- "0..*" Prestamo : autorizador

Prestamo "1" -- "0..*" Devolucion

Elemento "1" -- "0..*" Movimiento
Usuario "1" -- "0..*" Movimiento : responsable
Ubicacion "0..1" -- "0..*" Movimiento : origen
Ubicacion "0..1" -- "0..*" Movimiento : destino

Movimiento "1" -- "0..1" Consumo
Ficha "1" -- "0..*" Consumo
Usuario "1" -- "0..*" Consumo : solicitante
Usuario "1" -- "0..*" Consumo : autorizador
Usuario "1" -- "0..*" Consumo : entregador

Elemento "1" -- "0..*" Incidencia
Devolucion "0..1" -- "0..*" Incidencia
```

## 3. Correspondencia con PostgreSQL

| Clase | Tabla |
| --- | --- |
| Rol | roles |
| Usuario | usuarios |
| Categoria | categorias |
| Ubicacion | ubicaciones |
| Elemento | elementos |
| Existencia | existencias |
| Ficha | fichas |
| Prestamo | prestamos |
| Devolucion | devoluciones |
| Movimiento | movimientos |
| Consumo | consumos |
| Incidencia | incidencias |

## 4. Responsabilidades

- Rol: identificar el perfil funcional del usuario.
- Usuario: representar las cuentas del sistema.
- Categoria: clasificar los recursos.
- Ubicacion: identificar los espacios de almacenamiento.
- Elemento: representar los recursos registrados.
- Existencia: controlar cantidades por elemento y ubicación.
- Ficha: identificar los grupos de formación.
- Prestamo: registrar préstamos y responsables.
- Devolucion: registrar la recepción de recursos prestados.
- Movimiento: conservar los cambios de inventario.
- Consumo: registrar salidas asociadas a actividades formativas.
- Incidencia: registrar daños, pérdidas y otras novedades.

## 5. Servicios de negocio propuestos

| Servicio | Responsabilidad | Requerimiento |
| --- | --- | --- |
| UsuarioService | Gestionar usuarios y roles | RF09 |
| AuthService | Autenticar usuarios | RNF01 |
| InventarioService | Gestionar y consultar recursos | RF01, RF02 |
| IngresoService | Registrar entradas | RF03 |
| ConsumoService | Gestionar consumos | RF04 |
| PrestamoService | Gestionar préstamos | RF05 |
| DevolucionService | Gestionar devoluciones | RF06 |
| TrazabilidadService | Consultar movimientos | RF07 |
| TrasladoService | Gestionar traslados | RF08 |
| ReporteService | Generar reportes | RF10 |

Los servicios representan responsabilidades lógicas propuestas.
No obligan a utilizar clases de Python ni un ORM específico.

## 6. Restricciones de integridad

- Código de elemento único.
- Correo de usuario único.
- Existencias mayores o iguales a cero.
- Cantidad de movimiento positiva.
- Fecha prevista no anterior a la fecha de entrega.
- Claves foráneas para conservar integridad referencial.
- Clave primaria compuesta en existencias.
- Un consumo como máximo por movimiento.
- Origen o destino obligatorio en movimientos.
- Origen y destino diferentes cuando ambos existen.

## 7. Reglas de negocio relacionadas

RN01: identificación única de recursos.
RN02: ingresos positivos.
RN03: consumos sin superar existencias.
RN04: disponibilidad y fechas válidas en préstamos.
RN05: devolución y cierre del préstamo.
RN06: tratamiento de daños y pérdidas.
RN07: traslados con saldos consistentes.
RN08: conservación del historial y responsables.

## 8. Pendientes de diseño

- Definir cantidad y ubicación de los recursos prestados.
- Determinar si se permiten devoluciones parciales.
- Definir solicitudes y autorizaciones independientes.
- Confirmar los catálogos de estados y tipos.
- Definir la procedencia de los ingresos.
- Definir la identificación del custodio en traslados.
- Definir la asignación de ubicaciones a usuarios.
- Garantizar la actualización transaccional de existencias.
- Definir el controlador de conexión y el uso de ORM.
- Aprobar el modelo con el equipo.

## 9. Alcance

El diagrama representa la estructura persistente inicial de
PostgreSQL. No representa clases de Python implementadas.

Los servicios, métodos y comportamientos definitivos deberán
formalizarse en las especificaciones SDD antes de programar.
