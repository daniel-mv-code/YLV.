from pydantic import BaseModel, field_validator, model_validator
from typing import Optional
from datetime import date, datetime


class PrestamoCreate(BaseModel):
    elemento_id: int
    receptor_id: int
    entregador_id: int
    autorizador_id: int
    ubicacion_id: Optional[int] = None
    fecha_prevista: date

    @model_validator(mode="after")
    def fecha_prevista_no_pasada(self) -> "PrestamoCreate":
        if self.fecha_prevista < date.today():
            raise ValueError("La fecha prevista de devolución no puede ser anterior a hoy")
        return self


class PrestamoOut(BaseModel):
    id: int
    elemento_id: int
    receptor_id: int
    entregador_id: int
    autorizador_id: int
    fecha_entrega: datetime
    fecha_prevista: date
    estado: str

    model_config = {"from_attributes": True}


class DevolucionCreate(BaseModel):
    estado_elemento: str   # bueno | danado | perdido
    observaciones: Optional[str] = None
    registrado_por_id: int


class DevolucionOut(BaseModel):
    id: int
    prestamo_id: int
    fecha_real: datetime
    estado_elemento: str

    model_config = {"from_attributes": True}


class ConsumoCreate(BaseModel):
    elemento_id: int
    cantidad: int
    ficha: str
    finalidad: str
    solicitante_id: int
    autorizador_id: int
    entregador_id: int
    ubicacion_id: Optional[int] = None

    @field_validator("cantidad")
    @classmethod
    def cantidad_positiva(cls, v: int) -> int:
        if v <= 0:
            raise ValueError("La cantidad debe ser mayor que cero")
        return v


class ConsumoOut(BaseModel):
    id: int
    elemento_id: int
    cantidad: int
    ficha: str
    fecha: datetime

    model_config = {"from_attributes": True}


class TrasladoCreate(BaseModel):
    elemento_id: int
    cantidad: int
    origen_id: int
    destino_id: int
    custodio_id: int

    @field_validator("cantidad")
    @classmethod
    def cantidad_positiva(cls, v: int) -> int:
        if v <= 0:
            raise ValueError("La cantidad debe ser mayor que cero")
        return v

    @model_validator(mode="after")
    def origen_distinto_destino(self) -> "TrasladoCreate":
        if self.origen_id == self.destino_id:
            raise ValueError("El origen y el destino no pueden ser iguales")
        return self
