import { pool } from "@/lib/db";
import { usuarioActual } from "@/lib/auth";

// POST { cancion_id } -> registra una reproducción.
// Si hay sesión iniciada guarda el usuario; si no, queda como anónima (NULL).
export async function POST(request) {
  try {
    const { cancion_id } = await request.json();
    if (!cancion_id) {
      return Response.json({ error: "cancion_id requerido" }, { status: 400 });
    }

    // El usuario se toma de la sesión (cookie), no del cuerpo de la petición,
    // para que nadie pueda registrar reproducciones a nombre de otro.
    const usuario = await usuarioActual();
    const usuario_id = usuario ? usuario.id : null;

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
