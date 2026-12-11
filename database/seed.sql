BEGIN;

INSERT INTO public.roles (nombre)
VALUES
    ('ADMINISTRADOR'),
    ('ALMACEN'),
    ('ACOPIO'),
    ('INSTRUCTOR')
ON CONFLICT (nombre) DO NOTHING;

INSERT INTO public.ubicaciones (nombre)
VALUES
    ('Centro de Acopio'),
    ('Ambiente 608'),
    ('Ambiente 609'),
    ('Taller de Redes')
ON CONFLICT (nombre) DO NOTHING;

INSERT INTO public.categorias (nombre)
VALUES
    ('Equipos de computo'),
    ('Herramientas'),
    ('Materiales de formacion'),
    ('Equipos de redes'),
    ('Consumibles'),
    ('Accesorios')
ON CONFLICT (nombre) DO NOTHING;

INSERT INTO public.fichas (codigo)
VALUES
    ('DEMO-001'),
    ('DEMO-002'),
    ('DEMO-003')
ON CONFLICT (codigo) DO NOTHING;

INSERT INTO public.elementos
    (codigo, nombre, categoria_id, tipo, estado)
SELECT
    d.codigo, d.nombre, c.id, d.tipo, 'DISPONIBLE'
FROM (
    VALUES
    ('YLV-001','Computador portatil','Equipos de computo','PRESTABLE'),
    ('YLV-002','Kit de herramientas','Herramientas','PRESTABLE'),
    ('YLV-003','Cable UTP','Materiales de formacion','CONSUMIBLE'),
    ('YLV-004','Router','Equipos de redes','PRESTABLE'),
    ('YLV-005','Conector RJ45','Consumibles','CONSUMIBLE'),
    ('YLV-006','Mouse USB','Accesorios','PRESTABLE')
) AS d(codigo,nombre,categoria,tipo)
JOIN public.categorias c ON c.nombre = d.categoria
ON CONFLICT (codigo) DO NOTHING;

INSERT INTO public.existencias
    (elemento_id, ubicacion_id, cantidad)
SELECT e.id, u.id, d.cantidad
FROM (
    VALUES
    ('YLV-001','Ambiente 608',15),
    ('YLV-002','Centro de Acopio',10),
    ('YLV-003','Centro de Acopio',100),
    ('YLV-004','Taller de Redes',8),
    ('YLV-005','Centro de Acopio',200),
    ('YLV-006','Ambiente 609',20)
) AS d(codigo,ubicacion,cantidad)
JOIN public.elementos e ON e.codigo = d.codigo
JOIN public.ubicaciones u ON u.nombre = d.ubicacion
ON CONFLICT (elemento_id,ubicacion_id) DO NOTHING;

COMMIT;
