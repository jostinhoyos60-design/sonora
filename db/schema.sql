CREATE DATABASE IF NOT EXISTS sonora
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sonora;

-- ===== Usuarios (Justin) =====
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(255),
  bio VARCHAR(255),
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===== Catálogo (Samuel y Mateo) =====
CREATE TABLE generos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE artistas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL
);

CREATE TABLE canciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  artista_id INT NOT NULL,
  genero_id INT NULL,
  url_audio VARCHAR(255),
  portada VARCHAR(255),
  duracion_seg INT,
  FOREIGN KEY (artista_id) REFERENCES artistas(id) ON DELETE CASCADE,
  FOREIGN KEY (genero_id) REFERENCES generos(id) ON DELETE SET NULL
);

-- ===== Biblioteca personal (Justin) =====
CREATE TABLE playlists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255),
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE playlist_canciones (
  playlist_id INT NOT NULL,
  cancion_id INT NOT NULL,
  posicion INT NOT NULL DEFAULT 0,
  agregado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (playlist_id, cancion_id),
  FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
  FOREIGN KEY (cancion_id) REFERENCES canciones(id) ON DELETE CASCADE
);

CREATE TABLE favoritos (
  usuario_id INT NOT NULL,
  cancion_id INT NOT NULL,
  agregado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (usuario_id, cancion_id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (cancion_id) REFERENCES canciones(id) ON DELETE CASCADE
);

-- ===== Hits y reproducciones (Mateo) =====
CREATE TABLE reproducciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cancion_id INT NOT NULL,
  usuario_id INT NULL,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cancion_id) REFERENCES canciones(id) ON DELETE CASCADE,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

-- ===== Datos de prueba =====
INSERT INTO generos (nombre) VALUES
  ('Pop'), ('Rock'), ('Reggaetón'), ('Hip Hop'), ('Electrónica'), ('Salsa'), ('Vallenato');

INSERT INTO artistas (nombre) VALUES ('Artista de prueba');

INSERT INTO canciones (titulo, artista_id, genero_id) VALUES
  ('Canción de prueba 1', 1, 1),
  ('Canción de prueba 2', 1, 2);