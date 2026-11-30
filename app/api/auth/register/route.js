import bcrypt from "bcryptjs";
import { pool } from "@/lib/db";
import { crearToken } from "@/lib/auth";

export async function POST(request) {
  const { nombre, email, password } = await request.json();
  if (!nombre || !email || !password || password.length < 6) {
    return Response.json({ error: "Datos inválidos (contraseña mínimo 6 caracteres)" }, { status: 400 });
  }
  try {
    const hash = await bcrypt.hash(password, 10);
    const [res] = await pool.query(
      "INSERT INTO usuarios (nombre, email, password_hash) VALUES (?, ?, ?)",
      [nombre, email, hash]
    );
    const usuario = { id: res.insertId, nombre };
    const response = Response.json({ ok: true });
    response.headers.set(
      "Set-Cookie",
      `sonora_token=${await crearToken(usuario)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800`
    );
    return response;
  } catch (e) {
    const status = e.code === "ER_DUP_ENTRY" ? 409 : 500;
    return Response.json({ error: status === 409 ? "El correo ya existe" : "Error al registrar" }, { status });
  }
}