import { randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
const usernamePattern = /^[a-z0-9_]{3,24}$/;
const clientOptions = { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } };
const send = (status, data) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request) {
  const url = process.env.SUPABASE_URL;
  const publicKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  const secret = process.env.SUPABASE_SERVER_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !publicKey || !secret) return send(503, { error: "Username accounts have not been set up on this site." });
  const auth = request.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return send(401, { error: "Sign in before managing usernames." });
  let body;
  try {
    const text = await request.text();
    if (text.length > 500) return send(400, { error: "Invalid request." });
    body = JSON.parse(text);
  } catch { return send(400, { error: "Invalid request." }); }
  const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
  if (!usernamePattern.test(username) || !["create", "reset"].includes(body?.action)) {
    return send(400, { error: "Use 3–24 letters, numbers or underscores." });
  }
  const client = createClient(url, publicKey, { ...clientOptions, global: { headers: { Authorization: auth } } });
  const { data: userData, error: authError } = await client.auth.getUser(auth.slice(7));
  if (authError || !userData.user) return send(401, { error: "Sign in again and retry." });
  const { data: access, error: accessError } = await client.rpc("mr_username_access", { p_username: username });
  if (accessError) return send(503, { error: "Username access could not be checked. Try again." });
  if (!access?.teacher) return send(403, { error: "Only an approved teacher can manage usernames." });
  if (body.action === "reset" && !access.managed_id) {
    return send(404, { error: "You can only reset a username that you issued." });
  }
  const admin = createClient(url, secret, clientOptions).auth.admin;
  const password = randomBytes(18).toString("base64url");
  if (body.action === "reset") {
    const { error } = await admin.updateUserById(access.managed_id, { password });
    if (error) return send(503, { error: "Could not reset that password." });
  } else {
    const { error } = await admin.createUser({
      email: username + "@id.musicrecall.invalid",
      password,
      email_confirm: true,
      app_metadata: { musicrecall_issued_by: userData.user.id }
    });
    if (error) {
      if (["email_exists", "user_already_exists"].includes(error.code)) {
        return send(409, { error: "That username is taken. Choose another one." });
      }
      return send(503, { error: "Could not create that username. Try again." });
    }
  }
  return send(200, { username, password });
}
