# Agent Hooks — diseño de automatización
Referencia: workshop p. 13. Configuración pendiente en Kiro; este documento no es un hook ejecutable.

Evento: guardado de archivo (PostFileSave en el taller). Alcance propuesto: backend/routes/**/*.py (ajustar a ruta real). Acción: revisar validación de entradas, autorización y manejo de errores; identificar criterios EARS afectados; crear o actualizar pruebas aisladas de API; ejecutar pruebas disponibles y reportar resultados. No modificar requisitos, secretos ni datos reales; no hacer commit automático. Si no existe infraestructura de pruebas, informar bloqueo.

Validación: crear hook en interfaz Kiro, guardar una ruta de prueba, comprobar disparo y reporte, conservar captura en evidencias. Estado: pendiente de instalación y prueba.
