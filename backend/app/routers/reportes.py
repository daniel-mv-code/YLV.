import csv
import io
from fastapi import APIRouter, Depends, Query
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from typing import Optional
from datetime import datetime

from app.core.database import get_db
from app.core.deps import requiere_permiso
from app.models.prestamos import Consumo

router = APIRouter(prefix="/reportes", tags=["reportes"])


@router.get("/consumos")
def reporte_consumos(
    fecha_desde: Optional[datetime] = Query(None),
    fecha_hasta: Optional[datetime] = Query(None),
    ubicacion_id: Optional[int] = Query(None),
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("reportes")),
):
    """
    YLV-009-AC01/AC02 — genera CSV descargable con consumos filtrados (PA-06).
    """
    q = db.query(Consumo)
    if fecha_desde:
        q = q.filter(Consumo.fecha >= fecha_desde)
    if fecha_hasta:
        q = q.filter(Consumo.fecha <= fecha_hasta)
    if ubicacion_id:
        q = q.filter(Consumo.ubicacion_id == ubicacion_id)

    consumos = q.all()

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow([
        "id", "elemento_id", "cantidad", "ficha",
        "finalidad", "solicitante_id", "autorizador_id",
        "entregador_id", "ubicacion_id", "fecha",
    ])
    for c in consumos:
        writer.writerow([
            c.id, c.elemento_id, c.cantidad, c.ficha,
            c.finalidad, c.solicitante_id, c.autorizador_id,
            c.entregador_id, c.ubicacion_id,
            c.fecha.isoformat() if c.fecha else "",
        ])

    output.seek(0)
    return StreamingResponse(
        output,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=consumos.csv"},
    )


@router.get("/indicadores")
def indicadores(
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("reportes")),
):
    """YLV-009-AC01 — indicadores básicos de gestión."""
    from app.models.inventario import Elemento
    from app.models.prestamos import Prestamo

    total_elementos = db.query(Elemento).count()
    prestamos_pendientes = db.query(Prestamo).filter(Prestamo.estado == "pendiente").count()
    total_consumos = db.query(Consumo).count()

    return {
        "total_elementos": total_elementos,
        "prestamos_pendientes": prestamos_pendientes,
        "total_consumos": total_consumos,
    }
