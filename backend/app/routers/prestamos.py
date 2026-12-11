from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.deps import requiere_permiso
from app.models.inventario import Elemento, Existencia
from app.models.movimientos import Movimiento
from app.models.prestamos import Prestamo, Devolucion, Consumo
from app.models.movimientos import Incidencia
from app.schemas.prestamos import (
    PrestamoCreate, PrestamoOut,
    DevolucionCreate, DevolucionOut,
    ConsumoCreate, ConsumoOut,
    TrasladoCreate,
)

router = APIRouter(prefix="/prestamos", tags=["prestamos"])


@router.post("", response_model=PrestamoOut, status_code=status.HTTP_201_CREATED)
def registrar_prestamo(
    body: PrestamoCreate,
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("prestamos")),
):
    """
    YLV-005-AC01 — registra préstamo y actualiza estado a 'prestado'.
    YLV-005-AC02 — rechaza si elemento no está disponible o fecha inválida.
    """
    elemento = db.get(Elemento, body.elemento_id)
    if not elemento:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Elemento no encontrado")
    if elemento.estado != "disponible":
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="El elemento no está disponible para préstamo")

    prestamo = Prestamo(**body.model_dump())
    elemento.estado = "prestado"
    db.add(prestamo)

    mov = Movimiento(
        elemento_id=body.elemento_id,
        tipo="prestamo",
        cantidad=1,
        responsable_id=body.entregador_id,
        ubicacion_origen_id=body.ubicacion_id,
    )
    db.add(mov)
    db.commit()
    db.refresh(prestamo)
    return prestamo


@router.get("", response_model=List[PrestamoOut])
def listar_prestamos(
    estado: str = "pendiente",
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("prestamos")),
):
    return db.query(Prestamo).filter(Prestamo.estado == estado).all()


@router.post("/{prestamo_id}/devolucion",
             response_model=DevolucionOut,
             status_code=status.HTTP_201_CREATED)
def registrar_devolucion(
    prestamo_id: int,
    body: DevolucionCreate,
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("devoluciones")),
):
    """
    YLV-006-AC01 — cierra préstamo.
    YLV-006-AC02 — daño/pérdida: registra incidencia sin incrementar saldo.
    PA-03 — estado vuelve a 'disponible' si estado_elemento == 'bueno'.
    """
    prestamo = db.get(Prestamo, prestamo_id)
    if not prestamo:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Préstamo no encontrado")
    if prestamo.estado != "pendiente":
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="El préstamo ya fue cerrado")

    devolucion = Devolucion(
        prestamo_id=prestamo_id,
        estado_elemento=body.estado_elemento,
        observaciones=body.observaciones,
        registrado_por_id=body.registrado_por_id,
    )
    db.add(devolucion)
    prestamo.estado = "cerrado"

    elemento = db.get(Elemento, prestamo.elemento_id)
    if body.estado_elemento == "bueno":
        elemento.estado = "disponible"
    else:
        elemento.estado = "baja" if body.estado_elemento == "perdido" else "mantenimiento"
        incidencia = Incidencia(
            elemento_id=prestamo.elemento_id,
            tipo=body.estado_elemento,
            descripcion=body.observaciones or "Sin descripción",
            reportado_por_id=body.registrado_por_id,
        )
        db.add(incidencia)

    mov = Movimiento(
        elemento_id=prestamo.elemento_id,
        tipo="devolucion",
        cantidad=1,
        responsable_id=body.registrado_por_id,
        referencia_id=prestamo_id,
        observaciones=body.observaciones,
    )
    db.add(mov)
    db.commit()
    db.refresh(devolucion)
    return devolucion
