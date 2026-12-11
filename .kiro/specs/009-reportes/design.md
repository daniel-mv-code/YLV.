# 009-reportes — Diseño técnico
Estado: propuesta, no implementada. Fuentes: documentos 04–08 y Steering.

## Contrato frontend/backend
Pantalla React: generar indicadores y descargar informe de consumos. Campos: periodo, ubicación, filtros de consumo.

Rutas REST preliminares (FastAPI, prefijo común `/api/v1`): `GET /reportes/consumos; GET /reportes/indicadores (propuesto)`. Los GET reciben filtros en query; POST/PATCH reciben JSON validado, salvo autenticación cuyo formato se definirá. Identificadores y tipos se ajustarán al modelo aprobado. Respuesta exitosa: 200 para consulta/actualización, 201 para creación; errores propuestos: 401 sin autenticación, 403 sin permiso, 404 recurso inexistente, 422 datos inválidos, 409 conflicto de negocio. Reportes descargables devuelven archivo con tipo de contenido por definir.

## Modelo de datos
Tablas relacionadas: consumos, movimientos, fichas. Campos de negocio: periodo, ubicación, filtros de consumo. Consultar documento 06 para claves y cardinalidades. Cualquier campo no presente en el modelo preliminar requiere decisión explícita antes de crear el esquema.

## Flujo
React → ruta FastAPI → validación de entrada y permiso → servicio de negocio → repositorio → PostgreSQL → respuesta → actualización de interfaz. Para escrituras que alteran saldo, validar y persistir saldo y movimiento atómicamente; revertir ante fallo. Para consultas no modificar datos.

## Validaciones y pruebas
AC01: verificar operación exitosa; AC02: verificar que al cumplirse la condición (se solicita el informe con filtros válidos y permiso) se obtiene el resultado (generar un archivo descargable con consumos coincidentes); AC03: verificar denegación. Pruebas fuente: PA-06.

## Decisiones abiertas
Confirmar formato, indicadores y permisos. Controlador PostgreSQL pendiente; no se impone ORM.
