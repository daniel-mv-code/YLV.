# 004-consumos — Diseño técnico
Estado: propuesta, no implementada. Fuentes: documentos 04–08 y Steering.

## Contrato frontend/backend
Pantalla React: solicitar y confirmar consumos autorizados. Campos: elemento, cantidad, ficha, finalidad, solicitante, autorizador, entregador, ubicación.

Rutas REST preliminares (FastAPI, prefijo común `/api/v1`): `POST /consumos; POST /consumos/solicitudes (propuesto)`. Los GET reciben filtros en query; POST/PATCH reciben JSON validado, salvo autenticación cuyo formato se definirá. Identificadores y tipos se ajustarán al modelo aprobado. Respuesta exitosa: 200 para consulta/actualización, 201 para creación; errores propuestos: 401 sin autenticación, 403 sin permiso, 404 recurso inexistente, 422 datos inválidos, 409 conflicto de negocio. Reportes descargables devuelven archivo con tipo de contenido por definir.

## Modelo de datos
Tablas relacionadas: consumos, fichas, movimientos, existencias. Campos de negocio: elemento, cantidad, ficha, finalidad, solicitante, autorizador, entregador, ubicación. Consultar documento 06 para claves y cardinalidades. Cualquier campo no presente en el modelo preliminar requiere decisión explícita antes de crear el esquema.

## Flujo
React → ruta FastAPI → validación de entrada y permiso → servicio de negocio → repositorio → PostgreSQL → respuesta → actualización de interfaz. Para escrituras que alteran saldo, validar y persistir saldo y movimiento atómicamente; revertir ante fallo. Para consultas no modificar datos.

## Validaciones y pruebas
AC01: verificar operación exitosa; AC02: verificar que al cumplirse la condición (la cantidad supera el saldo disponible) se obtiene el resultado (rechazar la entrega sin modificar existencias); AC03: verificar denegación. Pruebas fuente: T10.

## Decisiones abiertas
Confirmar quién autoriza y confirma; persistencia de solicitudes pendiente. Controlador PostgreSQL pendiente; no se impone ORM.
