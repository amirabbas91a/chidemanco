import { SignJWT, jwtVerify } from "jose";

export type SessionPayload = {
  sub: string;
  jti: string;
  role: string;
  name: string;
};

export const SESSION_COOKIE = "chd_session";
export const CART_COOKIE = "chd_cart";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // ۳۰ روز

function secret(): Uint8Array {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 16) {
    throw new Error("AUTH_SECRET تعریف نشده است. مقدار امن حداقل ۳۲ کاراکتری تنظیم کنید.");
  }
  return new TextEncoder().encode(value);
}

export async function signSession(payload: SessionPayload): Promise<string> {
  return new SignJWT({ role: payload.role, name: payload.name })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(payload.sub)
    .setJti(payload.jti)
    .setIssuedAt()
    .setIssuer("chidemanco")
    .setExpirationTime(`${MAX_AGE_SECONDS}s`)
    .sign(secret());
}

export async function verifySession(token?: string | null): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), {
      issuer: "chidemanco",
      algorithms: ["HS256"],
    });
    if (!payload.sub || !payload.jti) return null;
    return {
      sub: payload.sub,
      jti: payload.jti,
      role: String(payload.role ?? "USER"),
      name: String(payload.name ?? ""),
    };
  } catch {
    return null;
  }
}

export const SESSION_MAX_AGE = MAX_AGE_SECONDS;

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE_SECONDS,
};

export function isAdminRole(role?: string | null): boolean {
  return role === "ADMIN" || role === "SUPER_ADMIN" || role === "EDITOR";
}
