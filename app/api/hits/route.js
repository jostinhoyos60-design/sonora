import { pool } from "@/lib/db";

// GET /api/hits?genero=3&q=bad&limit=20
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const genero = parseInt(searchParams.get("genero"));
  const q = (searchParams.get("q") || "").trim();
  const limit = Math.min(parseInt(searchParams.get("limit")) || 20, 50);

  const where = [];
  const params = [];
  if (genero) { where.push("c.genero_id = ?"); params.push(genero); }
  if (q) {
    where.push("(c.titulo LIKE ? OR a.nombre LIKE ?)");
    params.push(`%${q}%`, `%${q}%`);
  }

  const sql = `
    SELECT c.id, c.titulo, a.nombre AS artista, g.nombre AS genero,
           c.portada, c.url_audio, COUNT(r.id) AS reproducciones
    FROM canciones c
    JOIN artistas a ON a.id = c.artista_id
    LEFT JOIN generos g ON g.id = c.genero_id
    LEFT JOIN reproducciones r ON r.cancion_id = c.id
    ${where.length ? "WHERE " + where.join(" AND ") : ""}
    GROUP BY c.id, a.nombre, g.nombre
    ORDER BY reproducciones DESC, c.titulo ASC
    LIMIT ?`;

  try {
    const [rows] = await pool.query(sql, [...params, limit]);
    return Response.json(rows);
  } catch (e) {
    return Response.json({ error: "Error al obtener hits" }, { status: 500 });
  }
}
