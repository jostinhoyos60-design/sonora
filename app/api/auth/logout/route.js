export async function POST() {
  const response = Response.json({ ok: true });
  response.headers.set("Set-Cookie", "sonora_token=; HttpOnly; Path=/; Max-Age=0");
  return response;
}