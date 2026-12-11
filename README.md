# YLV / TraceLab — integración

Proyecto principal YLV con frontend React/TypeScript, backend FastAPI y PostgreSQL. Se conserva `.git` y la documentación SDD en `.kiro`, `docs`, `database` y `decisions`. La documentación original está en README-SDD.md.

## Instalación en Windows (PowerShell)

Requisitos: Python 3.11 o 3.12, Node 22, PostgreSQL y Git. En pgAdmin crea una base **nueva y vacía** llamada `ylv` (Query Tool sobre postgres: `CREATE DATABASE ylv;`). No ejecutes database/schema.sql ni seed.sql: corresponden al diseño previo incompatible. El esquema operativo se crea desde los modelos SQLAlchemy con init_db.py.

Terminal 1, desde YLV:

```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
.\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_hex(32))"
notepad .env
```

En `.env` cambia CAMBIAR por la contraseña de PostgreSQL y SECRET_KEY por la clave generada. Si la contraseña contiene caracteres especiales, codifícala para URL. Luego:

```powershell
.\.venv\Scripts\python.exe init_db.py
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

El inicializador solicita una contraseña de mínimo 8 caracteres para cada cuenta demo. Guarda esas contraseñas de forma privada. Usuarios: admin@sena.edu.co, acopio@sena.edu.co, instructor@sena.edu.co, almacen@sena.edu.co. Nombres: María Rodríguez, Carlos Gómez, Andrés Peña, Diana Torres. En los formularios que piden nombres de usuarios escribe exactamente el nombre registrado. API: http://localhost:8000/docs.

Terminal 2, desde YLV:

```powershell
cd frontend
Copy-Item .env.example .env
npm ci
npm run dev -- --port 5173 --strictPort
```

Abre http://localhost:5173 e inicia sesión. Inventario empieza vacío. Registra un equipo y un material de consumo.

## Verificación pendiente en entorno real

1. Iniciar sesión como admin; verificar que contraseña incorrecta falla.
2. Registrar un equipo con 10 unidades; ingresar 2; verificar 12.
3. Prestar 2 a Andrés Peña, autorizador María Rodríguez; comprobar disponibilidad 10; devolver en buen estado y comprobar 12.
4. Registrar material de consumo, consumir una parte y verificar saldo. Trasladar un elemento sin préstamos pendientes.
5. Revisar trazabilidad, reportes, ubicaciones y configuración; recargar página y reiniciar API para comprobar persistencia.
6. Crear usuario, desactivarlo y verificar acceso denegado. Probar permisos de instructor.
7. Ejecutar `npm run build` desde frontend. Consultar tablas en pgAdmin.

## Decisiones y limitaciones

Se agregó un adaptador `/ui` que usa los modelos existentes, JWT y permisos; la interfaz ya no utiliza inventario simulado. El esquema de diseño se conserva como referencia, no como migración ejecutable. Los endpoints originales se mantienen por compatibilidad, pero no están reconciliados totalmente con el adaptador (en especial préstamos por cantidad); no mezclar escrituras por ambas interfaces. La UI supone una ubicación activa por código. Los nombres de usuarios deben existir. La fecha de ciertos movimientos se asigna en el servidor. No se verificó la compilación completa ni la ejecución con PostgreSQL en este entorno: faltan dependencias y caché npm. No es una entrega certificada para producción.

## GitHub (después de las pruebas)

Desde YLV: `git status`, `git remote -v`, `git branch --show-current`. Conserva el historial y verifica el remoto antes de publicar. Crea rama `git switch -c feat/integracion-tracelab`, revisa `git add .` y `git diff --cached --stat`, luego `git commit -m "feat: integrar frontend backend y base de datos"` y `git push -u origin feat/integracion-tracelab`. Abre un Pull Request hacia la rama acordada por el equipo. No subas `.env` ni contraseñas.
