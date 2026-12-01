USE sonora;

INSERT INTO artistas (nombre) VALUES
  ('Shakira'), ('Karol G'), ('Bad Bunny'), ('J Balvin'), ('Carlos Vives'),
  ('Joe Arroyo'), ('Marc Anthony'), ('Maná'), ('Soda Stereo'),
  ('Calle 13'), ('Daddy Yankee'), ('Feid');

INSERT INTO canciones (titulo, artista_id, genero_id, duracion_seg)
SELECT t.titulo, a.id, g.id, t.dur
FROM (
  SELECT 'Hips Don''t Lie' AS titulo, 'Shakira' AS artista, 'Pop' AS genero, 218 AS dur
  UNION ALL SELECT 'Waka Waka',               'Shakira',      'Pop',         202
  UNION ALL SELECT 'Tusa',                    'Karol G',      'Reggaetón',   200
  UNION ALL SELECT 'Provenza',                'Karol G',      'Reggaetón',   210
  UNION ALL SELECT 'Dákiti',                  'Bad Bunny',    'Reggaetón',   205
  UNION ALL SELECT 'Me Porto Bonito',         'Bad Bunny',    'Reggaetón',   178
  UNION ALL SELECT 'Mi Gente',                'J Balvin',     'Reggaetón',   189
  UNION ALL SELECT 'Ginza',                   'J Balvin',     'Reggaetón',   196
  UNION ALL SELECT 'La Bicicleta',            'Carlos Vives', 'Vallenato',   225
  UNION ALL SELECT 'Fruta Fresca',            'Carlos Vives', 'Vallenato',   232
  UNION ALL SELECT 'La Rebelión',             'Joe Arroyo',   'Salsa',       235
  UNION ALL SELECT 'En Barranquilla Me Quedo','Joe Arroyo',   'Salsa',       275
  UNION ALL SELECT 'Vivir Mi Vida',           'Marc Anthony', 'Salsa',       252
  UNION ALL SELECT 'Valió la Pena',           'Marc Anthony', 'Salsa',       285
  UNION ALL SELECT 'Rayando el Sol',          'Maná',         'Rock',        249
  UNION ALL SELECT 'Clavado en un Bar',       'Maná',         'Rock',        255
  UNION ALL SELECT 'De Música Ligera',        'Soda Stereo',  'Rock',        213
  UNION ALL SELECT 'Persiana Americana',      'Soda Stereo',  'Rock',        270
  UNION ALL SELECT 'Latinoamérica',           'Calle 13',     'Hip Hop',     289
  UNION ALL SELECT 'Atrévete-te-te',          'Calle 13',     'Hip Hop',     228
  UNION ALL SELECT 'Gasolina',                'Daddy Yankee', 'Reggaetón',   192
  UNION ALL SELECT 'Dura',                    'Daddy Yankee', 'Reggaetón',   200
  UNION ALL SELECT 'Normal',                  'Feid',         'Reggaetón',   220
  UNION ALL SELECT 'Chorrito Pa Las Ánimas',  'Feid',         'Reggaetón',   230
) t
JOIN artistas a ON a.nombre = t.artista
JOIN generos  g ON g.nombre = t.genero;

-- Asignar audio: reparte cancion1.mp3 ... cancion8.mp3 entre todas las canciones
UPDATE canciones
SET url_audio = CONCAT('/audio/cancion', (id MOD 8) + 1, '.mp3')
WHERE url_audio IS NULL;