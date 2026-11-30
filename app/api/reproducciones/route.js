import { pool } from "@/lib/db";

// POST { cancion_id, usuario_id? }  -> registra una reproducción
export async function POST(request) {
  try {
    const { cancion_id, usuario_id = null } = await request.json();
    if (!cancion_id) {
      return Response.json({ error: "cancion_id requerido" }, { status: 400 });
    }
    await pool.query(
      "INSERT INTO reproducciones (cancion_id, usuario_id) VALUES (?, ?)",
      [cancion_id, usuario_id]
    );
    const [[{ total }]] = await pool.query(
      "SELECT COUNT(*) AS total FROM reproducciones WHERE cancion_id = ?",
      [cancion_id]
    );
    return Response.json({ ok: true, total });
  } catch (e) {
    return Response.json({ error: "Error al registrar" }, { status: 500 });
  }
}
