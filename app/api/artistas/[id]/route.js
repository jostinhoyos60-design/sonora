import { NextResponse } from "next/server";
import { pool } from "../../../../lib/db";

export async function GET(_req, { params }) {
  const { id } = await params;

  const [artistas] = await pool.query("SELECT * FROM artistas WHERE id = ?", [id]);
  if (artistas.length === 0) {
    return NextResponse.json({ error: "Artista no encontrado" }, { status: 404 });
  }

  const [canciones] = await pool.query(
    `SELECT c.id, c.titulo, c.url_audio, c.portada, c.duracion_seg, g.nombre AS genero
     FROM canciones c
     LEFT JOIN generos g ON g.id = c.genero_id
     WHERE c.artista_id = ?
     ORDER BY c.titulo`,
    [id]
  );

  return NextResponse.json({ ...artistas[0], canciones });
}