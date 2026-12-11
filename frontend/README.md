# TraceLab – Frontend (Reto A)

Sistema de gestión de inventarios, préstamos y trazabilidad de recursos de formación
(Centro de Acopio, ambientes 608, 609 y Taller de Redes).

## Ejecutar (Node 18.18 o superior)
```bash
npm install
npm run dev      # desarrollo: abre http://localhost:5173
npm run build    # producción (carpeta dist)
```

Si vienes de otra copia del proyecto, borra antes `node_modules` y `package-lock.json` y vuelve a ejecutar `npm install`.
Para reiniciar los datos de demostración, borra los datos del sitio en el navegador (DevTools → Application → Local Storage).

## Cuentas de demostración (clave `1234`)
| Rol | Correo |
|---|---|
| Administrador | admin@sena.edu.co |
| Encargado de acopio | acopio@sena.edu.co |
| Responsable de almacén | almacen@sena.edu.co |
| Instructor | instructor@sena.edu.co |

## Estructura
- `src/lib/store.ts`: datos y reglas de negocio (única fuente de verdad, guardada en localStorage). **Es lo que el backend reemplazará**: cada función (`addResource`, `addIncome`, `consume`, `transfer`, `createLoan`, `returnLoan`) equivale a un endpoint.
- `src/lib/auth.ts`: sesión y permisos por rol.
- `src/pages/*`: una pantalla por módulo. `src/components/*`: piezas reutilizables.

## Cobertura del reto
| Requisito | Dónde |
|---|---|
| HU-01 / PBI001 / PA-01 / PA-05 | Registrar elemento (validación, código único) |
| HU-02 | Inventario (búsqueda, filtros por ubicación y categoría) |
| PBI002 | Ingresos (cantidad > 0, suma existencia) |
| PBI003 | Salidas de consumo (rechaza sobre el saldo, autoriza y entrega) |
| HU-03 / PBI004 / PA-02 | Préstamos (entrega, recibe, autoriza, fechas, pasa a "Prestado") |
| HU-04 / PBI005 / PA-03 | Devoluciones (estado, observaciones, novedades) |
| HU-05 / PBI006 / PA-04 | Trazabilidad (filtros por elemento, fecha, ubicación, tipo) y Traslados |
| PA-06 | Reportes (descarga CSV de consumos) |
| Usuarios y roles | Login por rol, menú y rutas restringidas, gestión de usuarios |
