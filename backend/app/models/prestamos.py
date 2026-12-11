from sqlalchemy import Column, Integer, String, DateTime, func, ForeignKey, Text, Date
from sqlalchemy.orm import relationship
from app.core.database import Base


class Prestamo(Base):
    __tablename__ = "prestamos"

    id = Column(Integer, primary_key=True, index=True)
    elemento_id = Column(Integer, ForeignKey("elementos.id"), nullable=False)
    cantidad = Column(Integer, nullable=False, default=1)
    receptor_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    entregador_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    autorizador_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    ubicacion_id = Column(Integer, ForeignKey("ubicaciones.id"), nullable=True)
    fecha_entrega = Column(DateTime(timezone=True), server_default=func.now())
    fecha_prevista = Column(Date, nullable=False)
    fecha_real = Column(DateTime(timezone=True), nullable=True)
    estado = Column(String(20), nullable=False, default="pendiente")  # pendiente | cerrado
    observaciones = Column(Text, nullable=True)

    devoluciones = relationship("Devolucion", back_populates="prestamo")


class Devolucion(Base):
    __tablename__ = "devoluciones"

    id = Column(Integer, primary_key=True, index=True)
    prestamo_id = Column(Integer, ForeignKey("prestamos.id"), nullable=False)
    fecha_real = Column(DateTime(timezone=True), server_default=func.now())
    estado_elemento = Column(String(30), nullable=False)  # bueno | danado | perdido
    observaciones = Column(Text, nullable=True)
    registrado_por_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)

    prestamo = relationship("Prestamo", back_populates="devoluciones")


class Consumo(Base):
    __tablename__ = "consumos"

    id = Column(Integer, primary_key=True, index=True)
    elemento_id = Column(Integer, ForeignKey("elementos.id"), nullable=False)
    cantidad = Column(Integer, nullable=False)
    ficha = Column(String(100), nullable=False)
    finalidad = Column(String(200), nullable=False)
    solicitante_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    autorizador_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    entregador_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    ubicacion_id = Column(Integer, ForeignKey("ubicaciones.id"), nullable=True)
    fecha = Column(DateTime(timezone=True), server_default=func.now())
