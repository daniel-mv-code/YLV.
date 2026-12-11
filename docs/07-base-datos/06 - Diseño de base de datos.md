# 06 - Diseño de base de datos

Fuente: documentación RETO A; las propuestas técnicas anteriores quedan subordinadas a Steering y a las decisiones aprobadas.

06 | Diseño de base de datos

Sistema Inteligente de Gestión de Inventarios, Préstamos y Trazabilidad de Recursos de Formación

Fuente: RETO A.docx, pp. 1–4. Las decisiones de diseño y ampliaciones son propuestas, no requisitos aprobados.

## Modelo relacional preliminar

## Cardinalidades y restricciones

Rol 1:N usuarios; categoría 1:N elementos; elemento N:M ubicación mediante existencias; elemento 1:N préstamos y movimientos; préstamo 1:0..1 devolución (supuesto sin parciales); movimiento 1:0..1 consumo. Cantidades no negativas, movimientos positivos y fechas válidas. Traslados se representan como movimientos con origen, destino y responsable custodio.

## Diccionario de tipos propuesto

Identificadores y claves foráneas: BIGINT; claves primarias autogeneradas mediante GENERATED ALWAYS AS IDENTITY; códigos y nombres: VARCHAR con longitudes definidas en el esquema SQL; cantidades: INTEGER no negativo en existencias y positivo en movimientos; fechas: TIMESTAMPTZ; estado y tipo: VARCHAR(50), con catálogos pendientes de aprobación; observaciones: TEXT.

El esquema físico inicial está implementado en PostgreSQL 17 y contiene 12 tablas. Su estructura se encuentra en database/schema.sql y su documentación en database/modelo.md.

La identificación individual de equipos, kits, disponibilidad, cantidades de préstamos y custodia requieren validación adicional.

El modelo está implementado inicialmente, pero su aprobación definitiva está pendiente.

| Tabla | Campos principales (PK / FK) |
| --- | --- |
| roles | id PK, nombre único |
| usuarios | id PK, rol_id FK, nombre, email, hash_clave |
| categorias | id PK, nombre |
| ubicaciones | id PK, nombre |
| elementos | id PK, codigo único, nombre, categoria_id FK, tipo, estado |
| existencias | elemento_id FK, ubicacion_id FK, cantidad; PK compuesta |
| fichas | id PK, codigo único |
| prestamos | id PK, elemento_id FK, receptor_id FK, entregador_id FK, autorizador_id FK, fecha_entrega, fecha_prevista, estado |
| devoluciones | id PK, prestamo_id FK, fecha_real, estado, observaciones |
| movimientos | id PK, elemento_id FK, tipo, cantidad, fecha, responsable_id FK, origen_id FK, destino_id FK |
| consumos | id PK, movimiento_id FK, ficha_id FK, finalidad, solicitante_id FK, autorizador_id FK, entregador_id FK |
| incidencias | id PK, elemento_id FK, devolucion_id FK opcional, tipo, observacion |
