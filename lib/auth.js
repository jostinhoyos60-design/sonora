import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "dev_secret");

export async function crearToken(usuario) {
  return new SignJWT({ id: usuario.id, nombre: usuario.nombre })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret);
}

export async function usuarioActual() {
  const token = (await cookies()).get("sonora_token")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return { id: payload.id, nombre: payload.nombre };
  } catch {
    return null;
  }
}