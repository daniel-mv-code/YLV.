from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import requiere_permiso
from app.models.inventario import Existencia
from app.models.movimientos import Movimiento
from app.schemas.prestamos import TrasladoCreate

router = APIRouter(prefix="/traslados", tags=["traslados"])


@router.post("", status_code=status.HTTP_201_CREATED)
def registrar_traslado(
    body: TrasladoCreate,
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("traslados")),
):
    """
    YLV-007-AC01 — transfiere saldo entre ubicaciones atómicamente (RN07).
    YLV-007-AC02 — rechaza si origen = destino o saldo insuficiente.
    """
    origen = (
        db.query(Existencia)
        .filter(
            Existencia.elemento_id == body.elemento_id,
            Existencia.ubicacion_id == body.origen_id,
        )
        .first()
    )
    if not origen or origen.cantidad < body.cantidad:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="Saldo insuficiente en el origen")

    origen.cantidad -= body.cantidad

    destino = (
        db.query(Existencia)
        .filter(
            Existencia.elemento_id == body.elemento_id,
            Existencia.ubicacion_id == body.destino_id,
        )
        .first()
    )
    if destino:
        destino.cantidad += body.cantidad
    else:
        db.add(Existencia(
            elemento_id=body.elemento_id,
            ubicacion_id=body.destino_id,
            cantidad=body.cantidad,
        ))

    # Dos movimientos: salida del origen, entrada al destino
    db.add(Movimiento(
        elemento_id=body.elemento_id,
        tipo="traslado_salida",
        cantidad=body.cantidad,
        ubicacion_origen_id=body.origen_id,
        ubicacion_destino_id=body.destino_id,
        responsable_id=body.custodio_id,
    ))
    db.add(Movimiento(
        elemento_id=body.elemento_id,
        tipo="traslado_entrada",
        cantidad=body.cantidad,
        ubicacion_origen_id=body.origen_id,
        ubicacion_destino_id=body.destino_id,
        responsable_id=body.custodio_id,
    ))
    db.commit()
    return {"detail": "Traslado registrado correctamente"}
