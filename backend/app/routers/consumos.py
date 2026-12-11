from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import requiere_permiso
from app.models.inventario import Existencia
from app.models.movimientos import Movimiento
from app.models.prestamos import Consumo
from app.schemas.prestamos import ConsumoCreate, ConsumoOut

router = APIRouter(prefix="/consumos", tags=["consumos"])


@router.post("", response_model=ConsumoOut, status_code=status.HTTP_201_CREATED)
def registrar_consumo(
    body: ConsumoCreate,
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("consumos")),
):
    """
    YLV-004-AC01 — descuenta saldo atómicamente.
    YLV-004-AC02 — rechaza si cantidad supera saldo disponible (RN03).
    """
    existencia = (
        db.query(Existencia)
        .filter(
            Existencia.elemento_id == body.elemento_id,
            Existencia.ubicacion_id == body.ubicacion_id,
        )
        .first()
    )
    if not existencia:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="No hay existencias de ese elemento en la ubicación indicada")
    if existencia.cantidad < body.cantidad:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail=f"Saldo insuficiente: disponible {existencia.cantidad}, solicitado {body.cantidad}")

    existencia.cantidad -= body.cantidad

    consumo = Consumo(**body.model_dump())
    db.add(consumo)

    mov = Movimiento(
        elemento_id=body.elemento_id,
        tipo="consumo",
        cantidad=body.cantidad,
        ubicacion_origen_id=body.ubicacion_id,
        responsable_id=body.entregador_id,
        observaciones=f"Ficha: {body.ficha} | {body.finalidad}",
    )
    db.add(mov)
    db.commit()
    db.refresh(consumo)
    return consumo
