import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
const send = (status, data) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const hash = value => createHash("sha256").update(value).digest();
export async function POST(request) {
  const url = process.env.SUPABASE_URL;
  const secret = process.env.SUPABASE_SERVER_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) return send(503, { error: "Registration is unavailable right now." });
  let body;
  try {
    const text = await request.text();
    if (text.length > 1000) return send(400, { error: "Invalid registration." });
    body = JSON.parse(text);
  } catch { return send(400, { error: "Invalid registration." }); }
  const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
  const password = body?.password;
  const role = body?.role;
  if (!/^[a-z0-9_]{3,24}$/.test(username) || typeof password !== "string" ||
      password.length < 12 || Buffer.byteLength(password) > 72 || !["student","teacher"].includes(role)) {
    return send(400, { error: "Use a username with 3–24 letters, numbers or underscores and a password of at least 12 characters." });
  }
  const client = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const address = request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() || "unknown";
  const bucket = createHmac("sha256", secret).update(address).digest("hex");
  const limit = await client.rpc("mr_registration_attempt", { p_bucket: bucket, p_teacher: role === "teacher" });
  if (limit.error) return send(503, { error: "Registration is unavailable right now." });
  if (!limit.data) return send(429, { error: "Too many attempts. Try again in an hour." });
  if (role === "teacher") {
    const expected = process.env.MUSICRECALL_TEACHER_PHRASE;
    if (!expected || expected.length < 13) return send(503, { error: "Teacher registration has not been turned on yet." });
    if (typeof body.phrase !== "string" || body.phrase.length > 200 || !timingSafeEqual(hash(expected.trim()), hash(body.phrase.trim()))) {
      return send(403, { error: "That teacher invite phrase did not match." });
    }
  }
  const { data, error } = await client.auth.admin.createUser({ email: username + "@id.musicrecall.invalid", password, email_confirm: true });
  if (error) {
    if (["email_exists","user_already_exists"].includes(error.code)) return send(409, { error: "That username is taken. Choose another one." });
    return send(503, { error: "Could not create the account. Try again." });
  }
  if (role === "teacher") {
    const result = await client.rpc("mr_grant_registered_teacher", { p_user: data.user.id });
    if (result.error) {
      await client.auth.admin.deleteUser(data.user.id);
      return send(503, { error: "Could not set up teacher access. Try again." });
    }
  }
  return send(201, { created: true });
}
