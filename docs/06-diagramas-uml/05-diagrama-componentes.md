# 05 - Diagrama de componentes

## Proyecto YLV

Sistema Inteligente de Gestión de Inventarios, Préstamos
y Trazabilidad de Recursos de Formación.

Metodología: SDD con Kiro.

Estado: propuesta pendiente de aprobación.

## 1. Objetivo

Representar los componentes del sistema, sus dependencias,
responsabilidades y mecanismos de comunicación.

## 2. Arquitectura general

El sistema utiliza una arquitectura de tres capas:

- Presentación.
- Lógica de negocio.
- Acceso a datos.

## 3. Diagrama general de componentes

```mermaid
flowchart TD
    U[Usuarios del sistema]

    subgraph P[Presentación - React]
        UI[Interfaces de usuario]
        NAV[Navegación y menús]
        FORM[Formularios]
        CLIENT[Cliente API REST]

        UI --> NAV
        UI --> FORM
        NAV --> CLIENT
        FORM --> CLIENT
    end

    subgraph B[Lógica de negocio - FastAPI]
        API[Rutas API REST]
        AUTH[Autenticación]
        PERM[Autorización]
        VAL[Validación de datos]
        SERV[Servicios de negocio]

        API --> AUTH
        AUTH --> PERM
        PERM --> VAL
        VAL --> SERV
    end

    subgraph D[Acceso a datos]
        REP[Repositorios]
        CON[Conexión PostgreSQL]
        DB[(PostgreSQL 17)]

        REP --> CON
        CON --> DB
    end

    U --> UI
    CLIENT <-->|HTTP y JSON| API
    SERV <--> REP
```

## 4. Componentes del frontend

```mermaid
flowchart TD
    APP[Aplicación React]

    APP --> AUTH[Autenticación]
    APP --> DASH[Panel principal]
    APP --> NAV[Navegación por roles]

    NAV --> USU[Usuarios]
    NAV --> INV[Inventario]
    NAV --> ING[Ingresos]
    NAV --> CONS[Consumos]
    NAV --> PRE[Préstamos]
    NAV --> DEV[Devoluciones]
    NAV --> TRA[Traslados]
    NAV --> HIST[Trazabilidad]
    NAV --> REP[Reportes]

    AUTH --> CLIENT[Cliente API REST]
    USU --> CLIENT
    INV --> CLIENT
    ING --> CLIENT
    CONS --> CLIENT
    PRE --> CLIENT
    DEV --> CLIENT
    TRA --> CLIENT
    HIST --> CLIENT
    REP --> CLIENT

    CLIENT <--> API[FastAPI]
```

Los módulos visibles dependerán de los permisos
aprobados para cada usuario.

## 5. Componentes del backend

```mermaid
flowchart TD
    API[FastAPI]

    API --> AUTH[Autenticación]
    AUTH --> PERM[Autorización]
    PERM --> VAL[Validación]
    VAL --> ROUTES[Rutas por módulo]

    ROUTES --> USU[Usuarios]
    ROUTES --> INV[Inventario]
    ROUTES --> ING[Ingresos]
    ROUTES --> CONS[Consumos]
    ROUTES --> PRE[Préstamos]
    ROUTES --> DEV[Devoluciones]
    ROUTES --> TRA[Traslados]
    ROUTES --> HIST[Trazabilidad]
    ROUTES --> REP[Reportes]

    USU --> SERV[Servicios de negocio]
    INV --> SERV
    ING --> SERV
    CONS --> SERV
    PRE --> SERV
    DEV --> SERV
    TRA --> SERV
    HIST --> SERV
    REP --> SERV

    SERV --> REPO[Repositorios]
    REPO --> DB[(PostgreSQL)]
```

El diagrama representa responsabilidades lógicas.
La organización definitiva de archivos y dependencias
se establecerá en las especificaciones SDD.

La ruta de inicio de sesión no requiere autenticación
previa. Las rutas privadas sí requieren autenticación
y autorización.

## 6. Componentes de la base de datos

```mermaid
flowchart TD
    DB[(PostgreSQL 17)]

    DB --> SEG[Usuarios y seguridad]
    DB --> INV[Inventario]
    DB --> OPE[Operaciones]

    SEG --> ROL[roles]
    SEG --> USU[usuarios]

    INV --> CAT[categorias]
    INV --> UBI[ubicaciones]
    INV --> ELE[elementos]
    INV --> EXI[existencias]

    OPE --> FIC[fichas]
    OPE --> PRE[prestamos]
    OPE --> DEV[devoluciones]
    OPE --> MOV[movimientos]
    OPE --> CON[consumos]
    OPE --> INC[incidencias]
```

La agrupación es conceptual. Las doce tablas
pertenecen actualmente al esquema public.

## 7. Responsabilidades por componente

| Componente | Responsabilidad |
| --- | --- |
| React | Presentar interfaces y recibir datos |
| Cliente API | Enviar solicitudes HTTP |
| FastAPI | Exponer endpoints REST |
| Autenticación | Verificar identidad |
| Autorización | Validar permisos y alcance |
| Validación | Comprobar datos recibidos |
| Servicios | Aplicar reglas de negocio |
| Repositorios | Gestionar acceso a datos |
| Conexión | Comunicar backend y PostgreSQL |
| PostgreSQL | Persistir datos y aplicar restricciones |

## 8. Contratos preliminares de comunicación

| Método | Endpoint | Requerimiento |
| --- | --- | --- |
| POST | /auth/login | RNF01 |
| GET | /elementos | RF02 |
| POST | /elementos | RF01 |
| POST | /ingresos | RF03 |
| POST | /consumos | RF04 |
| POST | /prestamos | RF05 |
| POST | /prestamos/{id}/devolucion | RF06 |
| GET | /movimientos | RF07 |
| POST | /traslados | RF08 |
| GET | /usuarios | RF09 |
| POST | /usuarios | RF09 |
| GET | /reportes/consumos | RF10 |

Las rutas son preliminares y deberán coincidir
con los contratos de las especificaciones SDD.

## 9. Distribución del equipo

| Integrante | Responsabilidad | Rama |
| --- | --- | --- |
| Isabela | Frontend React | design/frontend |
| Elías | Backend FastAPI | design/backend |
| Daniel | Documentación, base de datos e integración | docs/analisis-sdd |

La rama develop se utiliza para integrar avances.

La rama main conserva las versiones aprobadas.

## 10. Restricciones arquitectónicas

- El frontend no accede directamente a PostgreSQL.
- Los permisos se validan en el backend.
- Las reglas de negocio se centralizan en servicios.
- El acceso a datos se organiza mediante repositorios.
- Las operaciones de inventario utilizan transacciones.
- Las credenciales no se publican en GitHub.
- Los hashes de contraseñas no se exponen al frontend.
- Los errores deben manejarse de forma consistente.
- Los contratos de la API deben documentarse.
- Los cambios deben conservar trazabilidad con SDD.

## 11. Herramientas de desarrollo

| Herramienta | Uso |
| --- | --- |
| Kiro | Desarrollo guiado por especificaciones |
| Visual Studio Code | Edición de archivos |
| Git | Control de versiones |
| GitHub | Colaboración e integración |
| pgAdmin 4 | Administración de PostgreSQL |
| Postman | Pruebas de la API |
| Mermaid | Documentación de diagramas |
| PlantUML | Diagramas de casos de uso |

## 12. Pendientes de aprobación

- Controlador de conexión con PostgreSQL.
- Uso o no de ORM.
- Mecanismo de autenticación.
- Contratos definitivos de la API.
- Organización interna de frontend y backend.
- Configuración CORS.
- Formato de reportes.
- Estrategia de despliegue.
- Manejo de errores y registros del sistema.

## 13. Alcance

Este documento representa la arquitectura propuesta.

La base de datos inicial ya existe y cuenta con doce
tablas. Los componentes de React y FastAPI descritos
aquí todavía no representan funcionalidades implementadas.
