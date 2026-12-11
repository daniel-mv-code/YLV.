# 003-ingresos — Diseño técnico
Estado: propuesta, no implementada. Fuentes: documentos 04–08 y Steering.

## Contrato frontend/backend
Pantalla React: registrar entradas de recursos. Campos: elemento, cantidad, fecha, procedencia, responsable, ubicación.

Rutas REST preliminares (FastAPI, prefijo común `/api/v1`): `POST /ingresos`. Los GET reciben filtros en query; POST/PATCH reciben JSON validado, salvo autenticación cuyo formato se definirá. Identificadores y tipos se ajustarán al modelo aprobado. Respuesta exitosa: 200 para consulta/actualización, 201 para creación; errores propuestos: 401 sin autenticación, 403 sin permiso, 404 recurso inexistente, 422 datos inválidos, 409 conflicto de negocio. Reportes descargables devuelven archivo con tipo de contenido por definir.

## Modelo de datos
Tablas relacionadas: existencias, movimientos. Campos de negocio: elemento, cantidad, fecha, procedencia, responsable, ubicación. Consultar documento 06 para claves y cardinalidades. Cualquier campo no presente en el modelo preliminar requiere decisión explícita antes de crear el esquema.

## Flujo
React → ruta FastAPI → validación de entrada y permiso → servicio de negocio → repositorio → PostgreSQL → respuesta → actualización de interfaz. Para escrituras que alteran saldo, validar y persistir saldo y movimiento atómicamente; revertir ante fallo. Para consultas no modificar datos.

## Validaciones y pruebas
AC01: verificar operación exitosa; AC02: verificar que al cumplirse la condición (la cantidad es cero o negativa) se obtiene el resultado (rechazar el ingreso sin modificar el saldo); AC03: verificar denegación. Pruebas fuente: T09.

## Decisiones abiertas
Confirmar procedencia y ubicación de destino. Controlador PostgreSQL pendiente; no se impone ORM.
