import { pool } from "@/lib/db";
import { usuarioActual } from "@/lib/auth";

export async function GET() {
  const user = await usuarioActual();
  if (!user) return Response.json({ error: "No autorizado" }, { status: 401 });
  const [rows] = await pool.query(
    `SELECT c.id, c.titulo, a.nombre AS artista
     FROM favoritos f
     JOIN canciones c ON c.id = f.cancion_id
     JOIN artistas a ON a.id = c.artista_id
     WHERE f.usuario_id = ?`,
    [user.id]
  );
  return Response.json(rows);
}

export async function POST(request) {
  const user = await usuarioActual();
  if (!user) return Response.json({ error: "No autorizado" }, { status: 401 });
  const { cancion_id } = await request.json();
  try {
    await pool.query("INSERT INTO favoritos (usuario_id, cancion_id) VALUES (?, ?)", [user.id, cancion_id]);
  } catch {
    // ya era favorito: no pasa nada
  }
  return Response.json({ ok: true }, { status: 201 });
}

export async function DELETE(request) {
  const user = await usuarioActual();
  if (!user) return Response.json({ error: "No autorizado" }, { status: 401 });
  const { cancion_id } = await request.json();
  await pool.query("DELETE FROM favoritos WHERE usuario_id = ? AND cancion_id = ?", [user.id, cancion_id]);
  return Response.json({ ok: true });
}