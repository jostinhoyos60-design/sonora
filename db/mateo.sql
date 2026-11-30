-- =====================================================
-- Módulo Descubrimiento y hits (Mateo)
-- Ejecutar DESPUÉS de schema.sql. Requiere MySQL 8+ / MariaDB 10.2+
-- =====================================================
USE sonora;

-- Índices para ranking y tendencias (reproducciones crece rápido)
CREATE INDEX idx_repro_cancion_fecha ON reproducciones (cancion_id, fecha);
CREATE INDEX idx_repro_fecha ON reproducciones (fecha);

-- Ranking histórico: posición según reproducciones totales
CREATE OR REPLACE VIEW v_ranking AS
SELECT
  RANK() OVER (ORDER BY COUNT(r.id) DESC) AS posicion,
  c.id AS cancion_id,
  c.titulo,
  a.nombre AS artista,
  g.nombre AS genero,
  COUNT(r.id) AS reproducciones
FROM canciones c
JOIN artistas a ON a.id = c.artista_id
LEFT JOIN generos g ON g.id = c.genero_id
LEFT JOIN reproducciones r ON r.cancion_id = c.id
GROUP BY c.id, c.titulo, a.nombre, g.nombre;

-- Tendencias: lo más escuchado en los últimos 7 días
CREATE OR REPLACE VIEW v_tendencias AS
SELECT
  RANK() OVER (ORDER BY COUNT(r.id) DESC) AS posicion,
  c.id AS cancion_id,
  c.titulo,
  a.nombre AS artista,
  g.nombre AS genero,
  COUNT(r.id) AS reproducciones_7d
FROM canciones c
JOIN artistas a ON a.id = c.artista_id
LEFT JOIN generos g ON g.id = c.genero_id
JOIN reproducciones r ON r.cancion_id = c.id
 AND r.fecha >= NOW() - INTERVAL 7 DAY
GROUP BY c.id, c.titulo, a.nombre, g.nombre;

-- Consultas de ejemplo
-- Top 10 histórico:        SELECT * FROM v_ranking ORDER BY posicion LIMIT 10;
-- Tendencias de la semana: SELECT * FROM v_tendencias ORDER BY posicion LIMIT 10;
-- Filtrar por género:      SELECT * FROM v_ranking WHERE genero = 'Salsa';
-- Buscar:                  SELECT * FROM v_ranking WHERE titulo LIKE '%luna%' OR artista LIKE '%luna%';
