from sqlalchemy import Column, Integer, String, DateTime, func, ForeignKey, Numeric, Text
from sqlalchemy.orm import relationship
from app.core.database import Base


class Movimiento(Base):
    """
    Tabla central de trazabilidad.
    tipo: ingreso | consumo | prestamo | devolucion | traslado_salida | traslado_entrada
    """
    __tablename__ = "movimientos"

    id = Column(Integer, primary_key=True, index=True)
    elemento_id = Column(Integer, ForeignKey("elementos.id"), nullable=False)
    tipo = Column(String(30), nullable=False)
    cantidad = Column(Numeric(10, 2), nullable=False)
    ubicacion_origen_id = Column(Integer, ForeignKey("ubicaciones.id"), nullable=True)
    ubicacion_destino_id = Column(Integer, ForeignKey("ubicaciones.id"), nullable=True)
    responsable_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    referencia_id = Column(Integer, nullable=True)   # id del préstamo / consumo / traslado
    observaciones = Column(Text, nullable=True)
    fecha = Column(DateTime(timezone=True), server_default=func.now())

    elemento = relationship("Elemento", back_populates="movimientos")


class Incidencia(Base):
    __tablename__ = "incidencias"

    id = Column(Integer, primary_key=True, index=True)
    elemento_id = Column(Integer, ForeignKey("elementos.id"), nullable=False)
    tipo = Column(String(30), nullable=False)   # dano | perdida | novedad
    descripcion = Column(Text, nullable=False)
    reportado_por_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    fecha = Column(DateTime(timezone=True), server_default=func.now())
