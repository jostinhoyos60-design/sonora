import { pool } from "@/lib/db";
import { usuarioActual } from "@/lib/auth";

async function esDelUsuario(playlistId, usuarioId) {
  const [rows] = await pool.query(
    "SELECT id FROM playlists WHERE id = ? AND usuario_id = ?",
    [playlistId, usuarioId]
  );
  return rows.length > 0;
}

export async function POST(request, { params }) {
  const user = await usuarioActual();
  if (!user) return Response.json({ error: "No autorizado" }, { status: 401 });
  const { id } = await params;
  if (!(await esDelUsuario(id, user.id))) return Response.json({ error: "No encontrada" }, { status: 404 });
  const { cancion_id } = await request.json();
  try {
    await pool.query(
      "INSERT INTO playlist_canciones (playlist_id, cancion_id) VALUES (?, ?)",
      [id, cancion_id]
    );
    return Response.json({ ok: true }, { status: 201 });
  } catch (e) {
    const status = e.code === "ER_DUP_ENTRY" ? 409 : 500;
    return Response.json({ error: "No se pudo agregar" }, { status });
  }
}

export async function DELETE(request, { params }) {
  const user = await usuarioActual();
  if (!user) return Response.json({ error: "No autorizado" }, { status: 401 });
  const { id } = await params;
  if (!(await esDelUsuario(id, user.id))) return Response.json({ error: "No encontrada" }, { status: 404 });
  const { cancion_id } = await request.json();
  await pool.query(
    "DELETE FROM playlist_canciones WHERE playlist_id = ? AND cancion_id = ?",
    [id, cancion_id]
  );
  return Response.json({ ok: true });
}