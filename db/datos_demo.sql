-- =====================================================
-- Datos de DEMO para probar hits y ranking.
-- TEMPORAL: Samuel los reemplaza con el catálogo real.
-- Ejecutar una sola vez, después de schema.sql y mateo.sql.
-- =====================================================
USE sonora;

INSERT INTO artistas (nombre) VALUES
  ('Luna Costeña'), ('Los Marinos'), ('DJ Brisa'), ('Rafa Beat'), ('Sol y Tambor');

INSERT INTO canciones (titulo, artista_id, genero_id, duracion_seg)
SELECT t.titulo, a.id, g.id, t.dur
FROM (
  SELECT 'Mareas de Verano' AS titulo, 'Luna Costeña' AS artista, 'Pop' AS genero, 195 AS dur
  UNION ALL SELECT 'Noche de Faro',      'Los Marinos',  'Rock',        231
  UNION ALL SELECT 'Calor en la Playa',  'DJ Brisa',     'Electrónica', 204
  UNION ALL SELECT 'Dale Pa Bajo',       'Rafa Beat',    'Reggaetón',   187
  UNION ALL SELECT 'Barrio Alto',        'Rafa Beat',    'Hip Hop',     176
  UNION ALL SELECT 'Tambor Caribe',      'Sol y Tambor', 'Salsa',       248
  UNION ALL SELECT 'Río y Acordeón',     'Sol y Tambor', 'Vallenato',   222
  UNION ALL SELECT 'Luz de Medianoche',  'Luna Costeña', 'Pop',         210
) t
JOIN artistas a ON a.nombre = t.artista
JOIN generos  g ON g.nombre = t.genero;

-- Reproducciones simuladas: 1 a 10 por canción, repartidas en los últimos 14 días
INSERT INTO reproducciones (cancion_id, fecha)
SELECT c.id, NOW() - INTERVAL FLOOR(RAND() * 14 * 24) HOUR
FROM canciones c
JOIN (SELECT 1 AS n UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5
      UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10) x
  ON x.n <= MOD(c.id * 7, 10) + 1;
