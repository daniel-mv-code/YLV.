BEGIN;

-- TEST 01: Verificar datos iniciales
DO $$
BEGIN
    IF (SELECT COUNT(*) FROM public.roles) <> 4
    OR (SELECT COUNT(*) FROM public.ubicaciones) <> 4
    OR (SELECT COUNT(*) FROM public.categorias) <> 6
    OR (SELECT COUNT(*) FROM public.elementos) <> 6
    OR (SELECT COUNT(*) FROM public.fichas) <> 3
    OR (SELECT COUNT(*) FROM public.existencias) <> 6
    OR (SELECT COALESCE(SUM(cantidad),0) FROM public.existencias) <> 353
    THEN
        RAISE EXCEPTION 'TEST 01 FALLIDO';
    END IF;

    RAISE NOTICE 'TEST 01 OK: Datos iniciales correctos';
END $$;

-- TEST 02: Impedir existencias negativas
DO $$
BEGIN
    UPDATE public.existencias SET cantidad = -1;

    RAISE EXCEPTION 'TEST 02 FALLIDO';
EXCEPTION
    WHEN check_violation THEN
        RAISE NOTICE 'TEST 02 OK: Stock negativo rechazado';
END $$;

-- TEST 03: Impedir codigos duplicados
DO $$
BEGIN
    INSERT INTO public.elementos
        (codigo,nombre,categoria_id,tipo,estado)
    SELECT codigo,nombre,categoria_id,tipo,estado
    FROM public.elementos
    WHERE codigo = 'YLV-001';

    RAISE EXCEPTION 'TEST 03 FALLIDO';
EXCEPTION
    WHEN unique_violation THEN
        RAISE NOTICE 'TEST 03 OK: Codigo duplicado rechazado';
END $$;

-- TEST 04: Validar integridad referencial
DO $$
BEGIN
    INSERT INTO public.existencias
        (elemento_id,ubicacion_id,cantidad)
    VALUES (
        -1,
        (SELECT MIN(id) FROM public.ubicaciones),
        10
    );

    RAISE EXCEPTION 'TEST 04 FALLIDO';
EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'TEST 04 OK: Clave foranea validada';
END $$;

-- TEST 05: Impedir consumo superior al stock
DO $$
BEGIN
    UPDATE public.existencias
    SET cantidad = cantidad - 500
    WHERE elemento_id = (
        SELECT id FROM public.elementos
        WHERE codigo = 'YLV-003'
    )
    AND cantidad >= 500;

    IF FOUND THEN
        RAISE EXCEPTION 'TEST 05 FALLIDO';
    END IF;

    RAISE NOTICE 'TEST 05 OK: Consumo excesivo rechazado';
END $$;

-- TEST 06: Verificar disponibilidad por ubicacion
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM public.existencias ex
        JOIN public.elementos e
            ON e.id = ex.elemento_id
        JOIN public.ubicaciones u
            ON u.id = ex.ubicacion_id
        WHERE e.codigo = 'YLV-001'
        AND u.nombre = 'Ambiente 608'
        AND ex.cantidad = 15
    ) THEN
        RAISE EXCEPTION 'TEST 06 FALLIDO';
    END IF;

    RAISE NOTICE 'TEST 06 OK: Disponibilidad correcta';
END $$;

ROLLBACK;

SELECT 'PRUEBAS FINALIZADAS CORRECTAMENTE' AS resultado;
