"""
Pruebas aisladas para el módulo de inventario.
Cubren PA-01, PA-05 y las reglas YLV-002-AC01/AC02.
Usan SQLite en memoria (sin PostgreSQL real).
"""
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.database import Base, get_db
from app.core.deps import requiere_permiso
from app.models.usuarios import Usuario
from app.main import app

SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


def override_permiso(_modulo):
    """Omite verificación de JWT en tests."""
    def _dep():
        pass
    return _dep


app.dependency_overrides[get_db] = override_get_db

# Reemplaza todos los requiere_permiso
for modulo in ["inventario", "ingresos", "prestamos", "consumos",
               "traslados", "trazabilidad", "reportes", "usuarios"]:
    app.dependency_overrides[requiere_permiso(modulo)] = override_permiso(modulo)

Base.metadata.create_all(bind=engine)
client = TestClient(app)


@pytest.fixture(autouse=True)
def limpiar_bd():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    # Crear categoría de prueba
    db = TestingSessionLocal()
    from app.models.inventario import Categoria
    db.add(Categoria(nombre="Equipos"))
    db.commit()
    db.close()
    yield


def test_pa01_registrar_portatil():
    """PA-01 — el sistema guarda el equipo exitosamente."""
    resp = client.post("/elementos", json={
        "codigo": "PC-001",
        "nombre": "Portátil Dell",
        "categoria_id": 1,
        "estado": "disponible",
    })
    assert resp.status_code == 201
    data = resp.json()
    assert data["codigo"] == "PC-001"
    assert data["nombre"] == "Portátil Dell"


def test_pa05_registro_sin_nombre():
    """PA-05 — el sistema rechaza el registro si falta el nombre."""
    resp = client.post("/elementos", json={
        "codigo": "PC-002",
        "nombre": "   ",
        "categoria_id": 1,
    })
    assert resp.status_code == 422


def test_codigo_duplicado():
    """YLV-002-AC02 — rechaza código duplicado (409)."""
    client.post("/elementos", json={
        "codigo": "KIT-001",
        "nombre": "Kit de redes",
        "categoria_id": 1,
    })
    resp = client.post("/elementos", json={
        "codigo": "KIT-001",
        "nombre": "Otro kit",
        "categoria_id": 1,
    })
    assert resp.status_code == 409


def test_consulta_inventario():
    """YLV-002-AC01 — elemento creado aparece en consulta."""
    client.post("/elementos", json={
        "codigo": "SW-001",
        "nombre": "Switch 24p",
        "categoria_id": 1,
    })
    resp = client.get("/elementos?nombre=Switch")
    assert resp.status_code == 200
    assert len(resp.json()) == 1
