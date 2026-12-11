# 07 - Arquitectura del software

Fuente: documentación RETO A; las propuestas técnicas anteriores quedan subordinadas a Steering y a las decisiones aprobadas.

07 | Arquitectura del software

Sistema Inteligente de Gestión de Inventarios, Préstamos y Trazabilidad de Recursos de Formación

Fuente: RETO A.docx, pp. 1–4. Las decisiones de diseño y ampliaciones son propuestas, no requisitos aprobados.

## Arquitectura propuesta

Cliente web → API REST → servicios de negocio → repositorios → PostgreSQL. Autenticación y autorización como middleware; transacciones para saldos y movimientos.

## Tecnologías sugeridas

Frontend desarrollado con React; backend desarrollado con Python y FastAPI; PostgreSQL 17 como sistema gestor de base de datos; pgAdmin 4 para administración; Git y GitHub para control de versiones y colaboración; Visual Studio Code como entorno de desarrollo; Postman para pruebas de la API REST.

El proyecto adopta Spec-Driven Development (SDD) con Kiro, mediante archivos requirements.md, design.md y tasks.md, acompañados de documentos Steering.

Se establece una arquitectura de tres capas: presentación, lógica de negocio y acceso a datos.

El controlador de conexión con PostgreSQL y el uso de un ORM están pendientes de aprobación. Estas tecnologías corresponden a decisiones del proyecto y no a exigencias originales del reto.

## API preliminar

## Controles

Validación en servidor, permisos por acción, contraseñas con hash, secretos fuera del repositorio, transacciones y pruebas de integración. Definir despliegue y respaldo con el equipo.

| Método y ruta | Propósito |
| --- | --- |
| GET /elementos | Consultar y filtrar |
| POST /elementos | Registrar recurso |
| POST /ingresos | Aumentar existencias |
| POST /consumos | Confirmar salida autorizada |
| POST /prestamos | Registrar préstamo |
| POST /prestamos/:id/devolucion | Cerrar préstamo |
| POST /traslados | Mover existencias |
| GET /movimientos | Consultar historial |
| GET /reportes/consumos | Descargar informe |
| POST /auth/login | Autenticación propuesta |
