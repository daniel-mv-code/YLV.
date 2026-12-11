from pydantic import BaseModel, EmailStr
from typing import Optional


class UsuarioCreate(BaseModel):
    nombre: str
    correo: EmailStr
    password: str
    rol: str   # administrador | acopio | instructor | almacen


class UsuarioUpdate(BaseModel):
    nombre: Optional[str] = None
    rol: Optional[str] = None
    estado: Optional[bool] = None


class UsuarioOut(BaseModel):
    id: int
    nombre: str
    correo: str
    rol: str
    estado: bool

    model_config = {"from_attributes": True}


class LoginRequest(BaseModel):
    correo: EmailStr
    password: str


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
