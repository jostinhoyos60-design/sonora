import { usuarioActual } from "@/lib/auth";

// GET -> { usuario: { id, nombre } } o { usuario: null }
export async function GET() {
  const usuario = await usuarioActual();
  return Response.json({ usuario });
}
