import { createClient } from "@supabase/supabase-js";
const send = (status, data) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const options = { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } };
export async function POST(request) {
  const url = process.env.SUPABASE_URL;
  const publishable = process.env.SUPABASE_PUBLISHABLE_KEY;
  const secret = process.env.SUPABASE_SERVER_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !publishable || !secret) return send(503, { error: "Account deletion is unavailable right now." });
  const auth = request.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return send(401, { error: "Sign in again before deleting your account." });
  let body;
  try {
    const text = await request.text();
    if (text.length > 2000) return send(400, { error: "Invalid confirmation." });
    body = JSON.parse(text);
  } catch { return send(400, { error: "Invalid confirmation." }); }
  if (body?.confirmation !== "DELETE" || typeof body.password !== "string" || !body.password) {
    return send(400, { error: "Enter your current password and type DELETE." });
  }
  const client = createClient(url, publishable, options);
  const { data: identity, error: identityError } = await client.auth.getUser(auth.slice(7));
  if (identityError || !identity.user?.email) return send(401, { error: "Sign in again before deleting your account." });
  const { data: proof, error: proofError } = await client.auth.signInWithPassword({ email: identity.user.email, password: body.password });
  if (proofError || proof.user?.id !== identity.user.id) return send(403, { error: "The current password did not match." });
  const admin = createClient(url, secret, options).auth.admin;
  const { error } = await admin.deleteUser(identity.user.id);
  if (error) {
    if (proof.session?.access_token) await admin.signOut(proof.session.access_token, "local");
    return send(503, { error: "Could not delete your account. Try again." });
  }
  return send(200, { deleted: true });
}
