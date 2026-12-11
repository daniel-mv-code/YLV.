# Modelo relacional — Proyecto YLV

## 1. Información general

- Motor: PostgreSQL 17.
- Base de desarrollo: YLV.
- Base de pruebas: YLV_test.
- Esquema: public.
- Total de tablas: 12.
- Estado: implementado y verificado inicialmente.
- Metodología: Spec-Driven Development (SDD).
- Aprobación definitiva del modelo: pendiente.

## 2. Diccionario de tablas

| Tabla | Campos principales | Función |
|---|---|---|
| roles | id PK, nombre UNIQUE | Administrar los roles. |
| usuarios | id PK, rol_id FK, nombre, email UNIQUE, hash_clave, activo | Gestionar usuarios. |
| categorias | id PK, nombre UNIQUE | Clasificar los elementos. |
| ubicaciones | id PK, nombre UNIQUE | Identificar los espacios físicos. |
| elementos | id PK, codigo UNIQUE, nombre, categoria_id FK, tipo, estado | Registrar los recursos. |
| existencias | elemento_id FK, ubicacion_id FK, cantidad | Controlar el inventario por ubicación. |
| fichas | id PK, codigo UNIQUE | Identificar fichas de formación. |
| prestamos | id PK, elemento_id FK, receptor_id FK, entregador_id FK, autorizador_id FK, fecha_entrega, fecha_prevista, estado | Registrar préstamos. |
| devoluciones | id PK, prestamo_id FK, fecha_real, estado, observaciones | Registrar devoluciones. |
| movimientos | id PK, elemento_id FK, tipo, cantidad, fecha, responsable_id FK, origen_id FK, destino_id FK | Registrar movimientos del inventario. |
| consumos | id PK, movimiento_id FK UNIQUE, ficha_id FK, finalidad, solicitante_id FK, autorizador_id FK, entregador_id FK | Registrar consumo de materiales. |
| incidencias | id PK, elemento_id FK, devolucion_id FK opcional, tipo, observacion | Registrar daños, pérdidas y novedades. |

## 3. Tipos de datos implementados

| Tipo | Aplicación |
|---|---|
| BIGINT | Identificadores y claves foráneas. |
| GENERATED ALWAYS AS IDENTITY | Generación automática de identificadores. |
| VARCHAR(30) | Código de ficha. |
| VARCHAR(50) | Roles, códigos de elementos, tipos y estados. |
| VARCHAR(100) | Nombre de categoría. |
| VARCHAR(150) | Nombres de usuarios, elementos, ubicaciones y correos. |
| INTEGER | Cantidades del inventario. |
| BOOLEAN | Estado activo del usuario. |
| TIMESTAMPTZ | Fechas de operaciones. |
| TEXT | Hash de contraseña, finalidad y observaciones. |

## 4. Modelo entidad-relación

```mermaid
erDiagram
    roles ||--o{ usuarios : asigna
    categorias ||--o{ elementos : clasifica
    elementos ||--o{ existencias : posee
    ubicaciones ||--o{ existencias : contiene
    elementos ||--o{ prestamos : registra
    usuarios ||--o{ prestamos : recibe
    usuarios ||--o{ prestamos : entrega
    usuarios ||--o{ prestamos : autoriza
    prestamos ||--o{ devoluciones : recibe
    elementos ||--o{ movimientos : registra
    usuarios ||--o{ movimientos : responsable
    ubicaciones o|--o{ movimientos : origen
    ubicaciones o|--o{ movimientos : destino
    fichas ||--o{ consumos : identifica
    movimientos ||--o| consumos : detalla
    usuarios ||--o{ consumos : solicita
    usuarios ||--o{ consumos : autoriza
    usuarios ||--o{ consumos : entrega
    elementos ||--o{ incidencias : presenta
    devoluciones o|--o{ incidencias : relaciona
```

## 5. Restricciones implementadas

- Claves primarias para identificar registros.
- Claves foráneas para garantizar integridad referencial.
- Clave primaria compuesta en existencias.
- Código de elemento único.
- Código de ficha único.
- Correo electrónico único.
- Nombres únicos en roles, categorías y ubicaciones.
- Cantidad de existencias mayor o igual a cero.
- Cantidad de movimientos mayor que cero.
- Fecha prevista del préstamo igual o posterior a la entrega.
- Origen o destino obligatorio en los movimientos.
- Origen y destino diferentes cuando ambos existen.
- Relación única entre consumo y movimiento.
- Estado activo del usuario por defecto.
- Extensión pgcrypto disponible para operaciones criptográficas.

## 6. Datos iniciales de demostración

### Roles

- ADMINISTRADOR.
- ALMACEN.
- ACOPIO.
- INSTRUCTOR.

### Ubicaciones

- Centro de Acopio.
- Ambiente 608.
- Ambiente 609.
- Taller de Redes.

### Inventario inicial

| Código | Elemento | Cantidad |
|---|---|---:|
| YLV-001 | Computador portátil | 15 |
| YLV-002 | Kit de herramientas | 10 |
| YLV-003 | Cable UTP | 100 |
| YLV-004 | Router | 8 |
| YLV-005 | Conector RJ45 | 200 |
| YLV-006 | Mouse USB | 20 |
| TOTAL | | 353 |

Los datos son ficticios y se cargan mediante seed.sql.

## 7. Pruebas automatizadas

Fecha de ejecución: 11/12/2026.

| Prueba | Descripción | Resultado |
|---|---|---|
| TEST 01 | Validación de datos iniciales | Aprobado |
| TEST 02 | Rechazo de existencias negativas | Aprobado |
| TEST 03 | Rechazo de códigos duplicados | Aprobado |
| TEST 04 | Integridad referencial | Aprobado |
| TEST 05 | Consumo excesivo mediante actualización condicionada | Aprobado |
| TEST 06 | Disponibilidad por ubicación | Aprobado |

Resultado: 6 de 6 pruebas aprobadas.

Las pruebas se ejecutaron sobre YLV_test y finalizaron
con ROLLBACK para conservar los datos iniciales.

## 8. Decisiones técnicas

- PostgreSQL como sistema gestor de base de datos.
- Identificadores BIGINT autogenerados.
- Inventario distribuido mediante existencias por ubicación.
- Registro de ingresos, consumos y traslados mediante movimientos.
- Contraseñas almacenadas mediante hash.
- Separación entre base de desarrollo y base de pruebas.
- Scripts SQL versionados mediante Git.
- Integración prevista con FastAPI.

## 9. Pendientes de implementación y validación

- Definir el controlador de conexión de FastAPI con PostgreSQL.
- Implementar autenticación y autorización.
- Validar permisos por rol desde el backend.
- Implementar creación segura de usuarios iniciales.
- Automatizar actualización de existencias en préstamos y devoluciones.
- Definir cantidad y ubicación de los préstamos.
- Revisar si un préstamo admite devoluciones parciales.
- Definir catálogos válidos de tipos y estados.
- Implementar control transaccional y de concurrencia.
- Garantizar trazabilidad de las existencias iniciales.
- Automatizar pruebas completas de operaciones.
- Revisar dependencias funcionales y normalización.
- Aprobar definitivamente el modelo con el equipo.

## 10. Archivos relacionados

- database/schema.sql
- database/seed.sql
- database/tests.sql
- database/README.md
- .kiro/specs/
- docs/07-base-datos/
- docs/10-trazabilidad/
- docs/11-plan-de-pruebas/

El archivo schema.sql constituye la referencia de la
estructura SQL actualmente implementada.