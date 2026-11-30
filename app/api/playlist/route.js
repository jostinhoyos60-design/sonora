import { pool } from "@/lib/db";
import { usuarioActual } from "@/lib/auth";

export async function GET() {
  const user = await usuarioActual();
  if (!user) return Response.json({ error: "No autorizado" }, { status: 401 });
  const [rows] = await pool.query(
    "SELECT id, nombre, descripcion FROM playlists WHERE usuario_id = ? ORDER BY creado_en DESC",
    [user.id]
  );
  return Response.json(rows);
}

export async function POST(request) {
  const user = await usuarioActual();
  if (!user) return Response.json({ error: "No autorizado" }, { status: 401 });
  const { nombre, descripcion = null } = await request.json();
  if (!nombre) return Response.json({ error: "El nombre es obligatorio" }, { status: 400 });
  const [res] = await pool.query(
    "INSERT INTO playlists (usuario_id, nombre, descripcion) VALUES (?, ?, ?)",
    [user.id, nombre, descripcion]
  );
  return Response.json({ id: res.insertId, nombre, descripcion }, { status: 201 });
}