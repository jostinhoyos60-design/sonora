import { pool } from "@/lib/db";
import { usuarioActual } from "@/lib/auth";

export async function DELETE(request, { params }) {
  const user = await usuarioActual();
  if (!user) return Response.json({ error: "No autorizado" }, { status: 401 });
  const { id } = await params;
  const [res] = await pool.query(
    "DELETE FROM playlists WHERE id = ? AND usuario_id = ?",
    [id, user.id]
  );
  if (res.affectedRows === 0) return Response.json({ error: "No encontrada" }, { status: 404 });
  return Response.json({ ok: true });
}