
import smtplib
import ssl
import logging
from email.message import EmailMessage

from app.core.config import settings


logger = logging.getLogger(__name__)


def enviar_correo(
    destinatario: str,
    asunto: str,
    mensaje: str
) -> bool:

    if not settings.NOTIFICATIONS_ENABLED:
        logger.info("Notificaciones desactivadas.")
        return False

    modo_local = settings.SMTP_HOST in (
        "localhost",
        "127.0.0.1",
        "::1"
    )

    try:
        correo = EmailMessage()

        correo["From"] = (
            settings.SMTP_FROM or settings.SMTP_USER
        )

        correo["To"] = destinatario
        correo["Subject"] = asunto
        correo.set_content(mensaje)

        with smtplib.SMTP(
            settings.SMTP_HOST,
            settings.SMTP_PORT,
            timeout=15
        ) as servidor:

            servidor.ehlo()

            # Modo de producción
            if not modo_local:

                if not settings.SMTP_USER or not settings.SMTP_PASSWORD:
                    logger.warning("Credenciales SMTP incompletas.")
                    return False

                contexto = ssl.create_default_context()

                servidor.starttls(context=contexto)
                servidor.ehlo()

                servidor.login(
                    settings.SMTP_USER,
                    settings.SMTP_PASSWORD
                )

            # Enviar correo
            servidor.send_message(correo)

        logger.info("Correo aceptado por el servidor SMTP.")
        return True

    except Exception as error:

        logger.error(
            "Error SMTP: %s",
            type(error).__name__
        )

        return False
