from app.core.database import Base, engine, SessionLocal
from app.models import inventario, usuarios, movimientos, prestamos
from app.core.security import hash_password
from getpass import getpass
from app.routers import ui
Base.metadata.create_all(engine)
with SessionLocal() as db:
    for name in ['Material de consumo','Herramienta','Kit','Equipo']:
        if not db.query(inventario.Categoria).filter_by(nombre=name).first(): db.add(inventario.Categoria(nombre=name))
    for name in ['Centro de Acopio','Ambiente 608','Ambiente 609','Taller de Redes']:
        if not db.query(inventario.Ubicacion).filter_by(nombre=name).first(): db.add(inventario.Ubicacion(nombre=name))
    for role,name in [('administrador','María Rodríguez'),('acopio','Carlos Gómez'),('instructor','Andrés Peña'),('almacen','Diana Torres')]:
        email=('admin' if role=='administrador' else role)+'@sena.edu.co'
        if not db.query(usuarios.Usuario).filter_by(correo=email).first():
            password=getpass('Contraseña para '+email+': ')
            if len(password)<8: raise ValueError('Mínimo 8 caracteres')
            db.add(usuarios.Usuario(nombre=name,correo=email,rol=role,estado=True,hashed_password=hash_password(password)))
    db.commit()
print('Base inicializada')
