import { NextResponse } from "next/server";
import { pool } from "../../../lib/db";

export async function GET() {
  const [rows] = await pool.query(
    `SELECT c.id, c.titulo, c.url_audio, c.portada, c.duracion_seg,
            a.id AS artista_id, a.nombre AS artista, g.nombre AS genero
     FROM canciones c
     JOIN artistas a ON a.id = c.artista_id
     LEFT JOIN generos g ON g.id = c.genero_id
     ORDER BY c.titulo`
  );
  return NextResponse.json(rows);
}