# 05 - Modelado UML preliminar

Fuente: documentación RETO A; las propuestas técnicas anteriores quedan subordinadas a Steering y a las decisiones aprobadas.

05 | Modelado UML preliminar

Sistema Inteligente de Gestión de Inventarios, Préstamos y Trazabilidad de Recursos de Formación

Fuente: RETO A.docx, pp. 1–4. Las decisiones de diseño y ampliaciones son propuestas, no requisitos aprobados.

## Casos de uso — especificación textual

Administrador → consultar trazabilidad; gestionar usuarios (propuesto).

Inventario → registrar elemento, registrar ingreso, consultar inventario.

Instructor → solicitar consumo.

Acopio → registrar préstamo, registrar devolución.

Traslado y reporte → actor pendiente de confirmar.

## Actividad: préstamo

Inicio → consultar recurso → ¿disponible? No: rechazar y finalizar. Sí: registrar responsables, autorización y fechas → validar fechas → guardar préstamo pendiente y actualizar disponibilidad → fin.

## Actividad: devolución

Inicio → seleccionar préstamo pendiente → registrar fecha real, estado y observaciones → ¿hay novedad? Sí: registrar daño o pérdida y ajustar disponibilidad según condición. No: devolver disponibilidad → cerrar préstamo → conservar historial → fin.

## Secuencia propuesta

Actor → Interfaz: solicitud. Interfaz → API: datos. API → Servicio: validar permisos y reglas. Servicio → Base de datos: transacción de préstamo y movimiento. Base de datos → Servicio: confirmación. Servicio → API → Interfaz: resultado o error.

## Estado y límites

Disponible → Prestado → Disponible si devolución apta. Estados Dañado y Perdido son propuestas de catálogo. Este documento describe los diagramas en notación textual; falta formalizarlos gráficamente y validar excepciones.
