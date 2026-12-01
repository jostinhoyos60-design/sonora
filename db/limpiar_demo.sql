-- =====================================================
-- Limpieza de datos de demo + reproducciones simuladas (Mateo)
-- Ejecutar DESPUÉS de: schema, mateo, datos_demo, samuel, samuel_datos, samuel_audio
-- Se puede ejecutar más de una vez sin duplicar datos.
-- =====================================================
USE sonora;

-- 1) Borrar artistas falsos. Sus canciones y reproducciones
--    se borran solas (ON DELETE CASCADE).
DELETE FROM artistas WHERE nombre IN (
  'Artista de prueba', 'Luna Costeña', 'Los Marinos',
  'DJ Brisa', 'Rafa Beat', 'Sol y Tambor'
);

-- 2) Quitar reproducciones anónimas anteriores (las simuladas) para no duplicar.
--    Las de usuarios con sesión iniciada se conservan.
DELETE FROM reproducciones WHERE usuario_id IS NULL;

-- 3) Simular reproducciones para las canciones reales (entre 3 y 63 cada una,
--    repartidas en los últimos 14 días). Son datos de PRUEBA para la demo.
DROP TEMPORARY TABLE IF EXISTS tmp_conteo;
CREATE TEMPORARY TABLE tmp_conteo AS
  SELECT id, 3 + FLOOR(POW(RAND(), 2) * 60) AS cantidad FROM canciones;

DROP TEMPORARY TABLE IF EXISTS tmp_numeros;
CREATE TEMPORARY TABLE tmp_numeros AS
  SELECT a.n + b.n * 10 + 1 AS n
  FROM (SELECT 0 AS n UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4
        UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) a
  CROSS JOIN
       (SELECT 0 AS n UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4
        UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) b;

INSERT INTO reproducciones (cancion_id, fecha)
SELECT t.id, NOW() - INTERVAL FLOOR(RAND() * 14 * 24) HOUR
FROM tmp_conteo t
JOIN tmp_numeros n ON n.n <= t.cantidad;

DROP TEMPORARY TABLE tmp_conteo;
DROP TEMPORARY TABLE tmp_numeros;

-- Comprobación: Top 10
-- SELECT * FROM v_ranking ORDER BY posicion LIMIT 10;
