# 09 - Trazabilidad y plan de pruebas

Fuente: documentación RETO A; las propuestas técnicas anteriores quedan subordinadas a Steering y a las decisiones aprobadas.

09 | Trazabilidad y plan de pruebas

Sistema Inteligente de Gestión de Inventarios, Préstamos y Trazabilidad de Recursos de Formación

Fuente: RETO A.docx, pp. 1–4. Las decisiones de diseño y ampliaciones son propuestas, no requisitos aprobados.

## Matriz de trazabilidad

## Pruebas de aceptación originales

## Pruebas adicionales propuestas

## Ejecución

Preparar datos aislados, ejecutar, registrar resultado real, evidencia, responsable y estado. Todas pendientes; no se ha programado ni probado el sistema. * PA-03 original no distingue daños; ajuste propuesto para conciliar PBI005.

| RF | Origen | Prueba |
| --- | --- | --- |
| RF01 | HU-01 / PBI001 | PA-01, PA-05, T07 |
| RF02 | HU-02 | T08 |
| RF03 | PBI002 | T09 |
| RF04 | PBI003 | T10 |
| RF05 | HU-03 / PBI004 | PA-02, T11 |
| RF06 | HU-04 / PBI005 | PA-03, T12 |
| RF07 | HU-05 / PBI006 | PA-04 |
| RF08 | PBI006 | T13 |
| RF09 | Descripción | T14 |
| RF10 | Descripción / PA-06 | PA-06 |

| ID | Escenario | Esperado |
| --- | --- | --- |
| PA-01 | Nuevo portátil | Guardado |
| PA-02 | Préstamo kit | Prestado |
| PA-03 | Devolución | Disponible si apto* |
| PA-04 | Historial | Todos los movimientos |
| PA-05 | Sin nombre | Rechazado |
| PA-06 | Reporte consumos | Descargable |

| ID | Escenario | Esperado |
| --- | --- | --- |
| T07 | Código duplicado | Rechazo |
| T08 | Filtro ubicación | Solo coincidencias |
| T09 | Ingreso cero | Rechazo |
| T10 | Consumo supera saldo | Rechazo sin cambio |
| T11 | No disponible o fecha inválida | Rechazo |
| T12 | Devolución dañada | Novedad sin saldo indebido |
| T13 | Traslado válido | Saldos coherentes |
| T14 | Usuario sin permiso | Acceso denegado |
