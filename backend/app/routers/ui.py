
from datetime import date, datetime, timezone

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    BackgroundTasks
)

from sqlalchemy import Column, Integer, JSON
from sqlalchemy.orm import Session
from email_validator import validate_email, EmailNotValidError

from app.core.database import get_db, Base
from app.core.deps import get_usuario_actual, ROLES
from app.core.security import hash_password

from app.models.inventario import (
    Categoria, Ubicacion, Elemento, Existencia
)

from app.models.usuarios import Usuario
from app.models.movimientos import Movimiento, Incidencia
from app.models.prestamos import Prestamo, Devolucion, Consumo

from app.services.notification_service import notificar_movimiento


class Preferences(Base):
    __tablename__ = "preferences"

    id = Column(Integer, primary_key=True)
    data = Column(JSON, nullable=False)


router = APIRouter(prefix="/ui", tags=["Frontend"])


roles = {
    "administrador": "Administrador",
    "acopio": "Encargado de acopio",
    "instructor": "Instructor",
    "almacen": "Responsable de almacén"
}

status = {
    "disponible": "Disponible",
    "prestado": "Prestado",
    "mantenimiento": "Dañado",
    "baja": "Perdido"
}


def user(u):
    return dict(
        id=str(u.id),
        name=u.nombre,
        email=u.correo,
        role=roles[u.rol],
        active=u.estado
    )


def bad(msg):
    raise HTTPException(400, msg)


@router.get("/me")
def me(u=Depends(get_usuario_actual)):
    return user(u)


@router.get("/state")
def state(
    db: Session = Depends(get_db),
    u=Depends(get_usuario_actual)
):

    es = {e.id: e for e in db.query(Elemento)}
    us = {x.id: x for x in db.query(Usuario)}

    loc = {
        x.id: x.nombre
        for x in db.query(Ubicacion)
    }

    def name(i):
        return us[i].nombre if i in us else ""

    loans = []
    resources = []
    movements = []

    ps = db.query(Prestamo).all()

    for e in es.values():

        for x in e.existencias:

            if x.cantidad == 0 and any(
                y.cantidad > 0 for y in e.existencias
            ):
                continue

            n = sum(
                z.cantidad for z in ps
                if z.elemento_id == e.id
                and z.ubicacion_id == x.ubicacion_id
                and z.estado == "pendiente"
            )

            resources.append(dict(
                code=e.codigo,
                name=e.nombre,
                category=e.categoria.nombre,
                location=loc[x.ubicacion_id],
                quantity=float(x.cantidad),
                loaned=n,
                status=status.get(e.estado, "Disponible")
            ))

    for z in ps:

        d = z.devoluciones[0] if z.devoluciones else None

        loans.append(dict(
            id=str(z.id),
            code=es[z.elemento_id].codigo,
            name=es[z.elemento_id].nombre,
            quantity=z.cantidad,
            receiver=name(z.receptor_id),
            deliverer=name(z.entregador_id),
            authorizer=name(z.autorizador_id),
            loanDate=str(z.fecha_entrega.date()),
            dueDate=str(z.fecha_prevista),
            status=(
                "Pendiente"
                if z.estado == "pendiente"
                else "Cerrado"
            ),
            returnDate=(
                str(d.fecha_real.date()) if d else None
            ),
            returnState={
                "bueno": "Bueno",
                "danado": "Dañado",
                "perdido": "Perdido"
            }.get(d.estado_elemento) if d else None,
            notes=d.observaciones if d else None
        ))

    types = {
        "ingreso": "Ingreso",
        "consumo": "Salida",
        "prestamo": "Préstamo",
        "devolucion": "Devolución",
        "traslado_salida": "Traslado",
        "traslado_entrada": "Traslado",
        "novedad": "Novedad"
    }

    for m in db.query(Movimiento).order_by(
        Movimiento.id.desc()
    ):

        e = es[m.elemento_id]

        movements.append(dict(
            id=str(m.id),
            date=str(m.fecha.date()),
            type=types.get(m.tipo, m.tipo),
            code=e.codigo,
            name=e.nombre,
            quantity=float(m.cantidad),
            responsible=name(m.responsable_id),
            origin=loc.get(m.ubicacion_origen_id),
            destination=loc.get(m.ubicacion_destino_id),
            location=loc.get(
                m.ubicacion_destino_id
                or m.ubicacion_origen_id, ""
            ),
            detail=m.observaciones or ""
        ))

    return dict(
        resources=resources,
        loans=loans,
        movements=movements,
        users=[
            user(x) for x in us.values()
        ] if u.rol == "administrador" else []
    )


# Consultar usuarios activos para futuros selectores
@router.get("/participants")
def participants(
    db: Session = Depends(get_db),
    u=Depends(get_usuario_actual)
):

    permisos = ROLES.get(u.rol, set())

    if not {"prestamos", "consumos"}.intersection(permisos):
        raise HTTPException(403, "Sin permiso")

    usuarios = db.query(Usuario).filter_by(
        estado=True
    ).all()

    return [
        {
            "id": x.id,
            "name": x.nombre,
            "role": roles[x.rol]
        }
        for x in usuarios
    ]


@router.post("/{kind}")
def mutate(
    kind: str,
    f: dict,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    u=Depends(get_usuario_actual)
):

    notificaciones = []

    perms = {
        "resource": "inventario",
        "income": "ingresos",
        "consume": "consumos",
        "transfer": "traslados",
        "loan": "prestamos",
        "return": "devoluciones",
        "user": "usuarios",
        "toggle": "usuarios"
    }

    if (
        perms.get(kind) not in ROLES.get(u.rol, set())
        or (kind == "resource" and u.rol == "instructor")
    ):
        raise HTTPException(403, "Sin permiso")

    # Consultar ubicación
    def location(n):

        x = db.query(Ubicacion).filter_by(
            nombre=n
        ).first()

        if not x:
            bad("Ubicación inválida")

        return x.id

    # Consultar usuarios activos
    def person(n):

        usuarios = db.query(Usuario).filter_by(
            nombre=n,
            estado=True
        ).all()

        if not usuarios:
            bad("Usuario no registrado: " + str(n))

        if len(usuarios) > 1:
            bad("Existen usuarios con el mismo nombre")

        return usuarios[0].id

    # Validar cantidades
    def qty():

        q = f.get("quantity")

        if (
            not isinstance(q, int)
            or isinstance(q, bool)
            or q <= 0
        ):
            bad("Cantidad inválida")

        return q

    # Registrar trazabilidad
    def movement(
        tipo,
        q,
        origin=None,
        dest=None,
        detail=""
    ):

        db.add(Movimiento(
            elemento_id=e.id,
            tipo=tipo,
            cantidad=q,
            ubicacion_origen_id=origin,
            ubicacion_destino_id=dest,
            responsable_id=u.id,
            observaciones=detail
        ))

    # Obtener nombre de una ubicación
    def nombre_ubicacion(ubicacion_id):

        ubicacion = db.get(Ubicacion, ubicacion_id)

        return (
            ubicacion.nombre
            if ubicacion
            else "No especificada"
        )

    # Preparar correos personalizados
    def preparar_notificaciones(
        operacion,
        recurso,
        cantidad,
        ambiente,
        participantes
    ):

        preferencias = db.get(Preferences, 1)

        if preferencias and not preferencias.data.get(
            "notifications", True
        ):
            return

        enviados = set()

        for persona in participantes:

            if not persona or not persona.estado:
                continue

            correo = persona.correo.strip()

            if correo.lower() in enviados:
                continue

            try:
                correo = validate_email(
                    correo,
                    check_deliverability=False
                ).normalized

            except EmailNotValidError:
                continue

            enviados.add(correo.lower())

            notificaciones.append({
                "nombre": persona.nombre,
                "correo": correo,
                "rol": persona.rol,
                "operacion": operacion,
                "recurso": recurso,
                "cantidad": int(cantidad),
                "ambiente": ambiente,
                "responsable": u.nombre
            })

    # CREAR USUARIO
    if kind == "user":

        role = next(
            (
                k for k, v in roles.items()
                if v == f.get("role")
            ),
            None
        )

        if (
            not role
            or not f.get("name")
            or not f.get("email")
            or not f.get("password")
        ):
            bad("Datos incompletos")

        if len(f["password"]) < 8:
            bad("La contraseña debe tener mínimo 8 caracteres")

        try:
            correo = validate_email(
                f["email"],
                check_deliverability=False
            ).normalized

        except EmailNotValidError:
            bad("Correo electrónico inválido")

        if db.query(Usuario).filter_by(
            correo=correo
        ).first():
            bad("Correo duplicado")

        db.add(Usuario(
            nombre=f["name"].strip(),
            correo=correo,
            rol=role,
            hashed_password=hash_password(f["password"]),
            estado=True
        ))

    # ACTIVAR O DESACTIVAR USUARIO
    elif kind == "toggle":

        x = db.get(Usuario, int(f["id"]))

        if not x or x.id == u.id:
            bad("Usuario inválido")

        x.estado = not x.estado

    # REGISTRAR RECURSO
    elif kind == "resource":

        c = db.query(Categoria).filter_by(
            nombre=f.get("category")
        ).first()

        q = qty()
        l = location(f.get("location"))

        if not c or not f.get("code") or not f.get("name"):
            bad("Datos incompletos")

        if db.query(Elemento).filter_by(
            codigo=f["code"]
        ).first():
            bad("Código duplicado")

        e = Elemento(
            codigo=f["code"],
            nombre=f["name"],
            categoria_id=c.id,
            estado=next(
                (
                    k for k, v in status.items()
                    if v == f.get("status")
                ),
                "disponible"
            )
        )

        db.add(e)
        db.flush()

        db.add(Existencia(
            elemento_id=e.id,
            ubicacion_id=l,
            cantidad=q
        ))

        movement("ingreso", q, dest=l)

        preparar_notificaciones(
            "INGRESO",
            e.nombre,
            q,
            nombre_ubicacion(l),
            [u]
        )

    else:

        z = None

        if kind == "return":

            z = db.query(Prestamo).filter_by(
                id=int(f["loanId"])
            ).with_for_update().first()

            if not z or z.estado != "pendiente":
                bad("Préstamo no pendiente")

            e = db.query(Elemento).filter_by(
                id=z.elemento_id
            ).with_for_update().first()

        else:

            e = db.query(Elemento).filter_by(
                codigo=f.get("code")
            ).with_for_update().first()

        if not e:
            bad("Elemento inexistente")

        x = db.query(Existencia).filter_by(
            elemento_id=e.id
        ).order_by(
            Existencia.cantidad.desc()
        ).first()

        if not x:
            bad("Sin existencias")

        l = x.ubicacion_id

        n = sum(
            a.cantidad
            for a in db.query(Prestamo).filter_by(
                elemento_id=e.id,
                estado="pendiente",
                ubicacion_id=l
            )
        )

        available = x.cantidad - n

        # REGISTRAR INGRESO
        if kind == "income":

            q = qty()

            x.cantidad += q

            movement(
                "ingreso",
                q,
                dest=l,
                detail=f.get("origin", "")
            )

            preparar_notificaciones(
                "INGRESO",
                e.nombre,
                q,
                nombre_ubicacion(l),
                [u]
            )

        # REGISTRAR CONSUMO
        elif kind == "consume":

            q = qty()

            if (
                e.categoria.nombre != "Material de consumo"
                or q > available
            ):
                bad("Saldo insuficiente o categoría inválida")

            solicitante = db.get(
                Usuario,
                person(f["requester"])
            )

            autorizador = db.get(
                Usuario,
                person(f["authorizer"])
            )

            x.cantidad -= q

            db.add(Consumo(
                elemento_id=e.id,
                cantidad=q,
                ficha=f["ficha"],
                finalidad=f["purpose"],
                solicitante_id=solicitante.id,
                autorizador_id=autorizador.id,
                entregador_id=u.id,
                ubicacion_id=l
            ))

            movement(
                "consumo",
                q,
                origin=l,
                detail=f["ficha"] + " " + f["purpose"]
            )

            preparar_notificaciones(
                "CONSUMO",
                e.nombre,
                q,
                nombre_ubicacion(l),
                [solicitante, autorizador, u]
            )

        # REGISTRAR TRASLADO
        elif kind == "transfer":

            d = location(f["destination"])

            if d == l or n or x.cantidad <= 0:
                bad("Traslado inválido")

            q = x.cantidad

            dest = db.query(Existencia).filter_by(
                elemento_id=e.id,
                ubicacion_id=d
            ).first()

            x.cantidad = 0

            if dest:
                dest.cantidad += q

            else:
                db.add(Existencia(
                    elemento_id=e.id,
                    ubicacion_id=d,
                    cantidad=q
                ))

            movement("traslado_salida", q, l, d)

            preparar_notificaciones(
                "TRASLADO",
                e.nombre,
                q,
                (
                    nombre_ubicacion(l)
                    + " hacia "
                    + nombre_ubicacion(d)
                ),
                [u]
            )

        # REGISTRAR PRÉSTAMO
        elif kind == "loan":

            q = qty()

            due = date.fromisoformat(f["dueDate"])
            start = date.fromisoformat(f["loanDate"])

            if (
                q > available
                or e.categoria.nombre == "Material de consumo"
                or e.estado != "disponible"
                or due < start
            ):
                bad("Préstamo inválido")

            receptor = db.get(
                Usuario,
                person(f["receiver"])
            )

            autorizador = db.get(
                Usuario,
                person(f["authorizer"])
            )

            # El entregador es el usuario autenticado
            entregador = u

            db.add(Prestamo(
                elemento_id=e.id,
                cantidad=q,
                receptor_id=receptor.id,
                entregador_id=entregador.id,
                autorizador_id=autorizador.id,
                ubicacion_id=l,
                fecha_entrega=datetime.combine(
                    start,
                    datetime.min.time(),
                    timezone.utc
                ),
                fecha_prevista=due,
                estado="pendiente"
            ))

            movement("prestamo", q, origin=l)

            preparar_notificaciones(
                "PRESTAMO",
                e.nombre,
                q,
                "Origen: " + nombre_ubicacion(l),
                [receptor, entregador, autorizador]
            )

        # REGISTRAR DEVOLUCIÓN
        elif kind == "return":

            x = db.query(Existencia).filter_by(
                elemento_id=e.id,
                ubicacion_id=z.ubicacion_id
            ).first()

            if not x:
                bad("Existencia original no encontrada")

            st = {
                "Bueno": "bueno",
                "Dañado": "danado",
                "Perdido": "perdido"
            }.get(f["state"])

            dt = date.fromisoformat(f["returnDate"])

            if not st or dt < z.fecha_entrega.date():
                bad("Devolución inválida")

            z.estado = "cerrado"

            z.fecha_real = datetime.combine(
                dt,
                datetime.min.time(),
                timezone.utc
            )

            db.add(Devolucion(
                prestamo_id=z.id,
                fecha_real=z.fecha_real,
                estado_elemento=st,
                observaciones=f.get("notes"),
                registrado_por_id=u.id
            ))

            movement(
                "devolucion",
                z.cantidad,
                dest=z.ubicacion_id
            )

            if st != "bueno":

                x.cantidad -= z.cantidad

                db.add(Incidencia(
                    elemento_id=e.id,
                    tipo=st,
                    descripcion=f.get("notes") or st,
                    reportado_por_id=u.id
                ))

                movement(
                    "novedad",
                    z.cantidad,
                    origin=z.ubicacion_id,
                    detail=st
                )

            receptor = db.get(Usuario, z.receptor_id)
            entregador = db.get(Usuario, z.entregador_id)
            autorizador = db.get(Usuario, z.autorizador_id)

            preparar_notificaciones(
                "DEVOLUCION",
                e.nombre,
                z.cantidad,
                nombre_ubicacion(z.ubicacion_id),
                [receptor, entregador, autorizador, u]
            )

    # Guardar la operación antes de enviar correos
    db.commit()

    # Ejecutar notificaciones en segundo plano
    for datos in notificaciones:

        background_tasks.add_task(
            notificar_movimiento,
            **datos
        )

    return {"ok": True}


@router.get("/preferences/settings")
def get_settings(
    db: Session = Depends(get_db),
    u=Depends(get_usuario_actual)
):

    if u.rol != "administrador":
        raise HTTPException(403, "Sin permiso")

    row = db.get(Preferences, 1)

    return row.data if row else {
        "institution": "SENA",
        "email": "",
        "defaultLocation": "",
        "notifications": True
    }


@router.post("/preferences/settings")
def save_settings(
    f: dict,
    db: Session = Depends(get_db),
    u=Depends(get_usuario_actual)
):

    if u.rol != "administrador":
        raise HTTPException(403, "Sin permiso")

    db.merge(Preferences(id=1, data=f))
    db.commit()

    return {"ok": True}
