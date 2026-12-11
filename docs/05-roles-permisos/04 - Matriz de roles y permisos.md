# 04 - Matriz de roles y permisos

Fuente: documentación RETO A; las propuestas técnicas anteriores quedan subordinadas a Steering y a las decisiones aprobadas.

04 | Matriz de roles y permisos

Sistema Inteligente de Gestión de Inventarios, Préstamos y Trazabilidad de Recursos de Formación

Fuente: RETO A.docx, pp. 1–4. Las decisiones de diseño y ampliaciones son propuestas, no requisitos aprobados.

## Matriz preliminar

## Interpretación

* Permiso propuesto. Los Sí sin asterisco corresponden a funciones expresas o agrupadas del documento. La agrupación de inventario y almacén es provisional. Autorizador, receptor, entregador y custodio son responsabilidades de una operación, no necesariamente roles de acceso.

## Pendientes

Identificar quién autoriza, quién confirma consumos y traslados, quién descarga reportes y si existen aprendices como usuarios. Aplicar mínimo privilegio y denegar acciones no aprobadas.

| Acción | Admin | Inventario / almacén | Acopio | Instructor |
| --- | --- | --- | --- | --- |
| Registrar recurso | Sí | Sí | Por validar | No* |
| Consultar inventario | Sí* | Sí | Sí* | Sí* |
| Registrar ingreso | Sí* | Sí | Por validar | No* |
| Solicitar consumo | Por validar | Por validar | Por validar | Sí |
| Registrar préstamo | Por validar | Por validar | Sí | No* |
| Registrar devolución | Por validar | Sí | Sí | No* |
| Consultar historial | Sí | Por validar | Por validar | Por validar |
| Gestionar usuarios | Sí* | No* | No* | No* |
