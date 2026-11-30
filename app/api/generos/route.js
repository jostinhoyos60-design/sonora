import { pool } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT id, nombre FROM generos ORDER BY nombre");
    return Response.json(rows);
  } catch (e) {
    return Response.json({ error: "Error al obtener géneros" }, { status: 500 });
  }
}
