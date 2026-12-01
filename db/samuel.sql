USE sonora;

ALTER TABLE artistas
  ADD COLUMN imagen VARCHAR(255) NULL,
  ADD COLUMN descripcion TEXT NULL;