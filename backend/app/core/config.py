
from pydantic_settings import BaseSettings


class Settings(BaseSettings):

    # Configuración de la base de datos
    DATABASE_URL: str

    # Configuración de seguridad JWT
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    # Configuración del servidor de correo SMTP
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_FROM: str = ""

    # Activar o desactivar las notificaciones
    NOTIFICATIONS_ENABLED: bool = False

    # Cargar las variables desde el archivo .env
    class Config:
        env_file = ".env"


settings = Settings()
