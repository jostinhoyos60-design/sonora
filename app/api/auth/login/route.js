import bcrypt from "bcryptjs";
import { pool } from "@/lib/db";
import { crearToken } from "@/lib/auth";

export async function POST(request) {
  const { email, password } = await request.json();
  const [rows] = await pool.query("SELECT id, nombre, password_hash FROM usuarios WHERE email = ?", [email]);
  const u = rows[0];
  if (!u || !(await bcrypt.compare(password, u.password_hash))) {
    return Response.json({ error: "Correo o contraseña incorrectos" }, { status: 401 });
  }
  const response = Response.json({ ok: true });
  response.headers.set(
    "Set-Cookie",
    `sonora_token=${await crearToken(u)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800`
  );
  return response;
}