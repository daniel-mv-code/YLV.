# 02 - Especificación de requerimientos

Fuente: documentación RETO A; las propuestas técnicas anteriores quedan subordinadas a Steering y a las decisiones aprobadas.

02 | Especificación de requerimientos

Sistema Inteligente de Gestión de Inventarios, Préstamos y Trazabilidad de Recursos de Formación

Fuente: RETO A.docx, pp. 1–4. Las decisiones de diseño y ampliaciones son propuestas, no requisitos aprobados.

## Requerimientos funcionales

## Reglas de negocio

RN01: código único y campos obligatorios. RN02: ingreso positivo. RN03: consumo no supera saldo; descuento al entregar. RN04: préstamo solo si disponible; fecha prevista no anterior a entrega. RN05: devolución cierra préstamo y actualiza disponibilidad según estado. RN06: daños y pérdidas no incrementan saldo indebidamente. RN07: traslado con origen, destino y custodio; saldos consistentes. RN08: conservar historial y responsables.

## No funcionales propuestos

RNF01: autenticar y verificar permisos en servidor. RNF02: operaciones de saldo atómicas. RNF03: copias de seguridad y restauración verificable. RNF04: interfaz accesible y mensajes claros. RNF05: definir tiempos de respuesta y concurrencia con el responsable; no hay métricas aprobadas.

| ID | Requerimiento | Origen |
| --- | --- | --- |
| RF01 | Registrar elemento con código único, nombre, categoría, cantidad, estado y ubicación | HU-01 / PBI001 |
| RF02 | Buscar por nombre y filtrar por ubicación y categoría; mostrar disponibilidad | HU-02 |
| RF03 | Registrar ingreso con cantidad positiva, fecha, procedencia y responsable | PBI002 |
| RF04 | Solicitar y confirmar consumo por ficha, finalidad, solicitante, autorizador y entregador | PBI003 |
| RF05 | Registrar préstamo con responsables, autorización y fechas; verificar disponibilidad | HU-03 / PBI004 |
| RF06 | Registrar devolución, estado, observaciones y novedades; cerrar préstamo | HU-04 / PBI005 |
| RF07 | Consultar historial y movimientos por elemento, fecha y ubicación | HU-05 / PBI006 |
| RF08 | Registrar traslado con origen, destino y custodio | PBI006 |
| RF09 | Administrar usuarios y roles | Descripción |
| RF10 | Generar reportes e indicadores; informe descargable de consumos | Descripción / PA-06 |
