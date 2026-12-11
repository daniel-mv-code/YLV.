from sqlalchemy import Column, Integer, String, DateTime, func, ForeignKey, Numeric
from sqlalchemy.orm import relationship
from app.core.database import Base


class Categoria(Base):
    __tablename__ = "categorias"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), unique=True, nullable=False)
    elementos = relationship("Elemento", back_populates="categoria")


class Ubicacion(Base):
    __tablename__ = "ubicaciones"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), unique=True, nullable=False)   # 608 | 609 | Taller Redes | Centro Acopio
    existencias = relationship("Existencia", back_populates="ubicacion")


class Elemento(Base):
    __tablename__ = "elementos"

    id = Column(Integer, primary_key=True, index=True)
    codigo = Column(String(50), unique=True, nullable=False, index=True)
    nombre = Column(String(200), nullable=False)
    categoria_id = Column(Integer, ForeignKey("categorias.id"), nullable=False)
    estado = Column(String(30), nullable=False, default="disponible")
    # disponible | prestado | mantenimiento | baja
    creado_en = Column(DateTime(timezone=True), server_default=func.now())

    categoria = relationship("Categoria", back_populates="elementos")
    existencias = relationship("Existencia", back_populates="elemento")
    movimientos = relationship("Movimiento", back_populates="elemento")


class Existencia(Base):
    __tablename__ = "existencias"

    id = Column(Integer, primary_key=True, index=True)
    elemento_id = Column(Integer, ForeignKey("elementos.id"), nullable=False)
    ubicacion_id = Column(Integer, ForeignKey("ubicaciones.id"), nullable=False)
    cantidad = Column(Numeric(10, 2), nullable=False, default=0)
    actualizado_en = Column(DateTime(timezone=True), onupdate=func.now())

    elemento = relationship("Elemento", back_populates="existencias")
    ubicacion = relationship("Ubicacion", back_populates="existencias")
