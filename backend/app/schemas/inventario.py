from pydantic import BaseModel, field_validator
from typing import Optional
from decimal import Decimal


class ElementoCreate(BaseModel):
    codigo: str
    nombre: str
    categoria_id: int
    estado: str = "disponible"

    @field_validator("nombre")
    @classmethod
    def nombre_no_vacio(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("El nombre no puede estar vacío")
        return v.strip()


class ElementoOut(BaseModel):
    id: int
    codigo: str
    nombre: str
    categoria_id: int
    estado: str

    model_config = {"from_attributes": True}


class IngresoCreate(BaseModel):
    elemento_id: int
    cantidad: Decimal
    ubicacion_id: int
    procedencia: str
    responsable_id: int

    @field_validator("cantidad")
    @classmethod
    def cantidad_positiva(cls, v: Decimal) -> Decimal:
        if v <= 0:
            raise ValueError("La cantidad debe ser mayor que cero")
        return v


class IngresoOut(BaseModel):
    movimiento_id: int
    elemento_id: int
    cantidad: Decimal
    ubicacion_id: int

    model_config = {"from_attributes": True}


class CategoriaOut(BaseModel):
    id: int
    nombre: str

    model_config = {"from_attributes": True}


class UbicacionOut(BaseModel):
    id: int
    nombre: str

    model_config = {"from_attributes": True}
