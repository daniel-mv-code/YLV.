from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.deps import requiere_permiso
from app.core.security import hash_password
from app.models.usuarios import Usuario
from app.schemas.usuarios import UsuarioCreate, UsuarioUpdate, UsuarioOut

router = APIRouter(prefix="/usuarios", tags=["usuarios"])


@router.get("", response_model=List[UsuarioOut])
def listar_usuarios(
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("usuarios")),
):
    """YLV-001-AC01 — solo administrador."""
    return db.query(Usuario).all()


@router.post("", response_model=UsuarioOut, status_code=status.HTTP_201_CREATED)
def crear_usuario(
    body: UsuarioCreate,
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("usuarios")),
):
    """YLV-001-AC01 — registra nuevo usuario. YLV-001-AC02 — rechaza correo duplicado."""
    if db.query(Usuario).filter(Usuario.correo == body.correo).first():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="Ya existe un usuario con ese correo")
    usuario = Usuario(
        nombre=body.nombre,
        correo=body.correo,
        hashed_password=hash_password(body.password),
        rol=body.rol,
    )
    db.add(usuario)
    db.commit()
    db.refresh(usuario)
    return usuario


@router.patch("/{usuario_id}", response_model=UsuarioOut)
def actualizar_usuario(
    usuario_id: int,
    body: UsuarioUpdate,
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("usuarios")),
):
    """YLV-001-AC01 — actualiza nombre, rol o estado."""
    usuario = db.get(Usuario, usuario_id)
    if not usuario:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Usuario no encontrado")
    for campo, valor in body.model_dump(exclude_none=True).items():
        setattr(usuario, campo, valor)
    db.commit()
    db.refresh(usuario)
    return usuario
