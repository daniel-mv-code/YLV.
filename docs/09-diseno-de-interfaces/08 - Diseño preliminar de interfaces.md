# 08 - Diseño preliminar de interfaces

Fuente: documentación RETO A; las propuestas técnicas anteriores quedan subordinadas a Steering y a las decisiones aprobadas.

08 | Diseño preliminar de interfaces

Sistema Inteligente de Gestión de Inventarios, Préstamos y Trazabilidad de Recursos de Formación

Fuente: RETO A.docx, pp. 1–4. Las decisiones de diseño y ampliaciones son propuestas, no requisitos aprobados.

## Mapa de navegación

Inicio de sesión → panel → inventario / ingresos / consumos / préstamos / devoluciones / traslados / historial / reportes / usuarios. Mostrar opciones según permisos.

## Especificación de pantallas

## Criterios de interfaz

Mostrar errores junto a campos, confirmar operaciones, indicar resultados y evitar envíos repetidos. Diseño adaptable propuesto. Esta es una especificación de pantallas, no un prototipo visual interactivo.

| Pantalla | Controles y resultados |
| --- | --- |
| Inventario | Buscar, categoría, ubicación, tabla código/nombre/cantidad/estado; nuevo elemento |
| Registro | Código, nombre, categoría, ubicación, cantidad, estado; guardar/cancelar |
| Ingreso | Elemento, cantidad, fecha, procedencia, responsable |
| Consumo | Elemento, cantidad, ficha, finalidad, solicitante, autorizador, entregador |
| Préstamo | Elemento, receptor, entregador, autorizador, fecha entrega y prevista |
| Devolución | Préstamo pendiente, fecha real, estado, observaciones, novedad |
| Traslado | Elemento, cantidad, origen, destino, custodio |
| Historial | Filtros por elemento, fecha, ubicación; tabla de movimientos |
| Reportes | Periodo, ubicación, consumos, descargar |
| Usuarios | Nombre, correo, rol, estado; propuesta |
