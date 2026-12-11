# 001-usuarios — Diseño técnico

Estado: estructura de base de datos implementada.
Frontend y backend pendientes de implementación.
Fuentes: documentos 04–08, Steering y database/schema.sql.

## Contrato frontend/backend

Pantalla React: administrar usuarios y roles.

Campos: nombre, correo electrónico, rol y estado activo.

### Endpoints REST propuestos

Prefijo común: `/api/v1`.

| Método | Ruta | Función |
|---|---|---|
| POST | /auth/login | Iniciar sesión |
| GET | /usuarios | Consultar usuarios |
| POST | /usuarios | Registrar usuarios |
| PATCH | /usuarios/{id} | Actualizar usuarios |

Los identificadores corresponden a BIGINT en PostgreSQL.

Los GET reciben filtros mediante query parameters.
Los POST y PATCH reciben datos JSON validados.
El formato de autenticación está pendiente de aprobación.

### Códigos de respuesta HTTP

- 200: consulta o actualización exitosa.
- 201: usuario creado correctamente.
- 401: usuario no autenticado.
- 403: usuario sin permisos.
- 404: recurso inexistente.
- 422: datos inválidos.
- 409: conflicto de negocio.

## Modelo de datos

Tablas implementadas en PostgreSQL: usuarios y roles.

### Tabla usuarios

| Campo | Tipo | Restricción |
|---|---|---|
| id | BIGINT | PK autogenerada |
| rol_id | BIGINT | FK hacia roles, obligatorio |
| nombre | VARCHAR(150) | Obligatorio |
| email | VARCHAR(150) | Obligatorio y único |
| hash_clave | TEXT | Obligatorio |
| activo | BOOLEAN | Obligatorio, TRUE por defecto |

### Tabla roles

| Campo | Tipo | Restricción |
|---|---|---|
| id | BIGINT | PK autogenerada |
| nombre | VARCHAR(50) | Obligatorio y único |

### Roles iniciales

- ADMINISTRADOR.
- ALMACEN.
- ACOPIO.
- INSTRUCTOR.

### Relación

Un rol puede estar asociado a múltiples usuarios.
Cada usuario debe tener un rol asignado.

```mermaid
erDiagram
    roles ||--o{ usuarios : asigna
    roles {
        bigint id PK
        varchar nombre UK
    }
    usuarios {
        bigint id PK
        bigint rol_id FK
        varchar nombre
        varchar email UK
        text hash_clave
        boolean activo
    }
```

Referencias:

- database/schema.sql
- database/modelo.md
- database/seed.sql

## Flujo de funcionamiento

React → FastAPI → Validación de entrada →
Autenticación y autorización → Servicio de negocio →
Repositorio → PostgreSQL → Respuesta →
Actualización de interfaz.

Las consultas no deben modificar datos.

Las operaciones de escritura deben revertirse
si ocurre un error durante la transacción.

## Seguridad

- No almacenar contraseñas en texto plano.
- Almacenar únicamente hashes de contraseñas.
- No devolver hash_clave en respuestas de la API.
- Validar permisos desde el backend.
- Rechazar correos electrónicos duplicados.
- Validar el estado activo del usuario.
- No permitir que un usuario se asigne privilegios
  sin la autorización correspondiente.
- No publicar credenciales en GitHub.

Estas medidas deben implementarse y probarse
durante el desarrollo del backend.

## Validaciones y pruebas

### Criterios de aceptación

- AC01: verificar operación exitosa.
- AC02: rechazar operaciones de usuarios sin permisos
  sin modificar los datos.
- AC03: verificar la denegación de acceso.

### Pruebas propuestas

- Registro correcto de usuario.
- Rechazo de correo duplicado.
- Rechazo de campos obligatorios vacíos.
- Rechazo de roles inexistentes.
- Autenticación con credenciales válidas.
- Rechazo de credenciales incorrectas.
- Rechazo de usuarios inactivos.
- Validación de permisos por rol.
- Verificación de que la API no expone hash_clave.

Prueba fuente: T14.

## Estado de implementación

- [x] Tabla roles creada.
- [x] Tabla usuarios creada.
- [x] Relación entre usuarios y roles creada.
- [x] Restricción de correo único creada.
- [x] Campo activo implementado en PostgreSQL.
- [x] Cuatro roles iniciales cargados.
- [ ] Contrato REST aprobado por el equipo.
- [ ] Servicio de autenticación.
- [ ] Servicio de autorización.
- [ ] Repositorio de usuarios.
- [ ] Endpoints FastAPI.
- [ ] Interfaces React.
- [ ] Pruebas funcionales del módulo.

## Decisiones abiertas

- Confirmar matriz de permisos.
- Definir mecanismo de autenticación.
- Definir duración de sesiones o tokens.
- Definir algoritmo de hash para el backend.
- Definir controlador de conexión con PostgreSQL.
- Definir formato definitivo de respuestas JSON.
- Aprobar contrato frontend/backend con el equipo.

No se impone ningún ORM.