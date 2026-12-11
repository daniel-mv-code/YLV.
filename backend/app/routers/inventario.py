from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.database import get_db
from app.core.deps import requiere_permiso
from app.models.inventario import Elemento, Existencia, Ubicacion, Categoria
from app.models.movimientos import Movimiento
from app.schemas.inventario import (
    ElementoCreate, ElementoOut,
    IngresoCreate, IngresoOut,
    CategoriaOut, UbicacionOut,
)

router = APIRouter(prefix="/elementos", tags=["inventario"])


# ── Catálogos ────────────────────────────────────────────────────────

@router.get("/categorias", response_model=List[CategoriaOut])
def listar_categorias(db: Session = Depends(get_db)):
    return db.query(Categoria).all()


@router.get("/ubicaciones", response_model=List[UbicacionOut])
def listar_ubicaciones(db: Session = Depends(get_db)):
    return db.query(Ubicacion).all()


# ── Elementos ────────────────────────────────────────────────────────

@router.get("", response_model=List[ElementoOut])
def listar_elementos(
    nombre: Optional[str] = Query(None),
    categoria_id: Optional[int] = Query(None),
    ubicacion_id: Optional[int] = Query(None),
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("inventario")),
):
    """
    YLV-002-AC01 — permite filtrar por nombre, categoría y ubicación;
    muestra disponibilidad en tiempo real.
    """
    q = db.query(Elemento)
    if nombre:
        q = q.filter(Elemento.nombre.ilike(f"%{nombre}%"))
    if categoria_id:
        q = q.filter(Elemento.categoria_id == categoria_id)
    if ubicacion_id:
        q = (
            q.join(Existencia, Existencia.elemento_id == Elemento.id)
             .filter(Existencia.ubicacion_id == ubicacion_id)
        )
    return q.all()


@router.post("", response_model=ElementoOut, status_code=status.HTTP_201_CREATED)
def crear_elemento(
    body: ElementoCreate,
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("inventario")),
):
    """
    YLV-002-AC01 — persiste el elemento.
    YLV-002-AC02 — rechaza código duplicado o nombre vacío (validado en schema).
    """
    if db.query(Elemento).filter(Elemento.codigo == body.codigo).first():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="Ya existe un elemento con ese código")
    elemento = Elemento(**body.model_dump())
    db.add(elemento)
    db.commit()
    db.refresh(elemento)
    return elemento


@router.get("/{elemento_id}", response_model=ElementoOut)
def obtener_elemento(
    elemento_id: int,
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("inventario")),
):
    elemento = db.get(Elemento, elemento_id)
    if not elemento:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Elemento no encontrado")
    return elemento


# ── Ingresos ─────────────────────────────────────────────────────────

ingreso_router = APIRouter(prefix="/ingresos", tags=["ingresos"])


@ingreso_router.post("", response_model=IngresoOut, status_code=status.HTTP_201_CREATED)
def registrar_ingreso(
    body: IngresoCreate,
    db: Session = Depends(get_db),
    _=Depends(requiere_permiso("ingresos")),
):
    """
    YLV-003-AC01 — incrementa existencia atómicamente y registra movimiento.
    YLV-003-AC02 — cantidad <= 0 ya rechazada por schema.
    """
    elemento = db.get(Elemento, body.elemento_id)
    if not elemento:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Elemento no encontrado")

    # Actualizar o crear existencia
    existencia = (
        db.query(Existencia)
        .filter(
            Existencia.elemento_id == body.elemento_id,
            Existencia.ubicacion_id == body.ubicacion_id,
        )
        .first()
    )
    if existencia:
        existencia.cantidad += body.cantidad
    else:
        existencia = Existencia(
            elemento_id=body.elemento_id,
            ubicacion_id=body.ubicacion_id,
            cantidad=body.cantidad,
        )
        db.add(existencia)

    # Registrar movimiento de trazabilidad
    mov = Movimiento(
        elemento_id=body.elemento_id,
        tipo="ingreso",
        cantidad=body.cantidad,
        ubicacion_destino_id=body.ubicacion_id,
        responsable_id=body.responsable_id,
        observaciones=f"Procedencia: {body.procedencia}",
    )
    db.add(mov)
    db.commit()
    db.refresh(mov)

    return IngresoOut(
        movimiento_id=mov.id,
        elemento_id=body.elemento_id,
        cantidad=body.cantidad,
        ubicacion_id=body.ubicacion_id,
    )
