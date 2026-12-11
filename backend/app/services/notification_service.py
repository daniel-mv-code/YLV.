
from app.services.email_service import enviar_correo


def notificar_movimiento(
    nombre: str,
    correo: str,
    rol: str,
    operacion: str,
    recurso: str,
    cantidad: int,
    ambiente: str,
    responsable: str
) -> bool:

    rol = rol.strip().upper()
    operacion = operacion.strip().upper()

    operaciones = {
        "PRESTAMO": "Préstamo de recursos",
        "DEVOLUCION": "Devolución de recursos",
        "INGRESO": "Ingreso al inventario",
        "CONSUMO": "Consumo de materiales",
        "TRASLADO": "Traslado de recursos"
    }

    if operacion not in operaciones:
        return False

    evento = operaciones[operacion]

    asunto = f"TraceLab | {evento} - Ambiente {ambiente}"

    # Mensaje personalizado según el rol
    if rol == "INSTRUCTOR":

        introduccion = (
            f"Estimado/a {nombre}:\n\n"
            f"Se ha registrado una operación de "
            f"{evento.lower()} relacionada con sus "
            f"actividades de formación."
        )

        recomendacion = (
            "Por favor, verifique los recursos y "
            "consulte el movimiento en TraceLab."
        )

    elif rol == "ALMACEN":

        introduccion = (
            f"Estimado/a {nombre}:\n\n"
            f"Se ha registrado un movimiento de "
            f"inventario: {evento}."
        )

        recomendacion = (
            "Verifique las existencias y realice "
            "el seguimiento correspondiente."
        )

    elif rol == "ACOPIO":

        introduccion = (
            f"Estimado/a {nombre}:\n\n"
            f"Se ha registrado una actualización "
            f"de recursos: {evento}."
        )

        recomendacion = (
            "Consulte la disponibilidad y ubicación "
            "actualizada de los recursos."
        )

    elif rol in ("ADMIN", "ADMINISTRADOR"):

        introduccion = (
            f"Estimado/a {nombre}:\n\n"
            f"El sistema TraceLab ha registrado "
            f"una nueva operación: {evento}."
        )

        recomendacion = (
            "Puede consultar los detalles de esta "
            "operación en el módulo de trazabilidad."
        )

    else:
        return False

    # Información de la operación
    detalles = f"""
DETALLES DEL MOVIMIENTO

Operación: {evento}
Recurso: {recurso}
Cantidad: {cantidad}
Ambiente: {ambiente}
Responsable: {responsable}
"""

    mensaje = f"""
{introduccion}

{detalles}

{recomendacion}

Atentamente,

TraceLab
Sistema de gestión y trazabilidad de recursos
SENA - ADSO

Este correo fue generado automáticamente.
Por favor, no responda a este mensaje.
"""

    return enviar_correo(
        destinatario=correo,
        asunto=asunto,
        mensaje=mensaje
    )
