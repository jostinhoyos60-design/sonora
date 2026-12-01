import { NextResponse } from "next/server";
import { pool } from "../../../lib/db";

export async function GET() {
  const [rows] = await pool.query(
    `SELECT a.id, a.nombre, a.imagen, a.descripcion, COUNT(c.id) AS total_canciones
     FROM artistas a
     LEFT JOIN canciones c ON c.artista_id = a.id
     GROUP BY a.id
     ORDER BY a.nombre`
  );
  return NextResponse.json(rows);
}