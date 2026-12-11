from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import decode_token
from app.models.usuarios import Usuario

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

ROLES = {
    "administrador": {"usuarios", "inventario", "ingresos", "consumos",
                      "prestamos", "devoluciones", "traslados",
                      "trazabilidad", "reportes"},
    "acopio":        {"inventario", "ingresos", "prestamos",
                      "devoluciones", "traslados", "trazabilidad", "consumos", "reportes"},
    "instructor":    {"inventario", "consumos", "trazabilidad"},
    "almacen":       {"inventario", "trazabilidad", "reportes", "ingresos", "traslados"},
}


def get_usuario_actual(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> Usuario:
    credencial_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Token inválido o expirado",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = decode_token(token)
        usuario_id: int = payload.get("sub")
        if usuario_id is None:
            raise credencial_error
    except JWTError:
        raise credencial_error

    usuario = db.get(Usuario, int(usuario_id))
    if not usuario or not usuario.estado:
        raise credencial_error
    return usuario


def requiere_permiso(modulo: str):
    """Factoria de dependencias: verifica que el rol del usuario tenga acceso al módulo."""
    def _check(usuario: Usuario = Depends(get_usuario_actual)) -> Usuario:
        if modulo not in ROLES.get(usuario.rol, set()):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"El rol '{usuario.rol}' no tiene permiso para '{modulo}'",
            )
        return usuario
    return _check
