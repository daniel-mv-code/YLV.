# 008-trazabilidad — Diseño técnico
Estado: propuesta, no implementada. Fuentes: documentos 04–08 y Steering.

## Contrato frontend/backend
Pantalla React: consultar historial de movimientos e incidencias. Campos: elemento, fecha inicial/final, ubicación.

Rutas REST preliminares (FastAPI, prefijo común `/api/v1`): `GET /movimientos`. Los GET reciben filtros en query; POST/PATCH reciben JSON validado, salvo autenticación cuyo formato se definirá. Identificadores y tipos se ajustarán al modelo aprobado. Respuesta exitosa: 200 para consulta/actualización, 201 para creación; errores propuestos: 401 sin autenticación, 403 sin permiso, 404 recurso inexistente, 422 datos inválidos, 409 conflicto de negocio. Reportes descargables devuelven archivo con tipo de contenido por definir.

## Modelo de datos
Tablas relacionadas: movimientos, incidencias, prestamos, devoluciones. Campos de negocio: elemento, fecha inicial/final, ubicación. Consultar documento 06 para claves y cardinalidades. Cualquier campo no presente en el modelo preliminar requiere decisión explícita antes de crear el esquema.

## Flujo
React → ruta FastAPI → validación de entrada y permiso → servicio de negocio → repositorio → PostgreSQL → respuesta → actualización de interfaz. Para escrituras que alteran saldo, validar y persistir saldo y movimiento atómicamente; revertir ante fallo. Para consultas no modificar datos.

## Validaciones y pruebas
AC01: verificar operación exitosa; AC02: verificar que al cumplirse la condición (se aplican filtros de elemento, fecha o ubicación) se obtiene el resultado (mostrar únicamente movimientos coincidentes y sus responsables); AC03: verificar denegación. Pruebas fuente: PA-04.

## Decisiones abiertas
Confirmar acceso de otros roles y retención. Controlador PostgreSQL pendiente; no se impone ORM.
