import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "development-only-change-me");
export async function createSession(email: string) {
  const token = await new SignJWT({ email }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("8h").sign(secret);
  (await cookies()).set("admin_session", token, { httpOnly:true, secure:process.env.NODE_ENV==="production", sameSite:"lax", path:"/", maxAge:8*60*60 });
}
export async function isAdmin() {
  const token = (await cookies()).get("admin_session")?.value;
  if (!token) return false;
  try { await jwtVerify(token, secret); return true; } catch { return false; }
}
export async function clearSession() { (await cookies()).delete("admin_session"); }