from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime

from app.core.database import get_db
from app.core.deps import requiere_permiso
from app.models.movimientos import Movimiento
from pydantic import BaseModel


class MovimientoOut(BaseModel):
    id: int
    elemento_id: int
    tipo: str
    cantidad: float
    responsable_id: int
    fecha: datetime
    observaciones: Optional[str] = None

    model_config = {"from_attributes": True}


router = APIRouter(prefix="/movimientos", tags=["trazabilidad"])


@router.get("", response_model=List[MovimientoOut])
def consultar_movimientos(
    elemento_id: Optional[int] = Query(None),
    ubicacion_id: Optional[int] = Query(None),
    fecha_desde: Optional[datetime] = Query(None),
    fecha_hasta: Optional[datetime] = Query(None),
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("trazabilidad")),
):
    """
    YLV-008-AC01 — historial completo con filtros.
    YLV-008-AC02 — solo movimientos coincidentes con los filtros aplicados (PA-04).
    """
    q = db.query(Movimiento)
    if elemento_id:
        q = q.filter(Movimiento.elemento_id == elemento_id)
    if ubicacion_id:
        q = q.filter(
            (Movimiento.ubicacion_origen_id == ubicacion_id) |
            (Movimiento.ubicacion_destino_id == ubicacion_id)
        )
    if fecha_desde:
        q = q.filter(Movimiento.fecha >= fecha_desde)
    if fecha_hasta:
        q = q.filter(Movimiento.fecha <= fecha_hasta)
    return q.order_by(Movimiento.fecha.desc()).all()
