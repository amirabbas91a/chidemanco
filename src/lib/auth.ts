import "server-only";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { prisma } from "./prisma";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  cookieOptions,
  isAdminRole,
  signSession,
  verifySession,
} from "./jwt";

export type CurrentUser = {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  role: string;
  avatar: string | null;
};

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function comparePassword(plain: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(plain, hashed);
}

/** ساخت نشست جدید: رکورد در DB + کوکی امن httpOnly */
export async function createSession(
  userId: string,
  role: string,
  name: string,
  meta?: { userAgent?: string | null; ip?: string | null }
) {
  const jti = randomUUID();
  await prisma.session.create({
    data: {
      userId,
      jti,
      userAgent: meta?.userAgent?.slice(0, 250) ?? null,
      ip: meta?.ip ?? null,
      expiresAt: new Date(Date.now() + SESSION_MAX_AGE * 1000),
    },
  });
  const token = await signSession({ sub: userId, jti, role, name });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, cookieOptions);
  return token;
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const payload = await verifySession(token);
  if (payload) {
    await prisma.session
      .updateMany({ where: { jti: payload.jti }, data: { revokedAt: new Date() } })
      .catch(() => null);
  }
  store.set(SESSION_COOKIE, "", { ...cookieOptions, maxAge: 0 });
}

/** کاربر جاری با اعتبارسنجی توکن + بررسی ابطال نشست در پایگاه داده */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const store = await cookies();
  const payload = await verifySession(store.get(SESSION_COOKIE)?.value);
  if (!payload) return null;

  const session = await prisma.session
    .findUnique({
      where: { jti: payload.jti },
      include: { user: true },
    })
    .catch(() => null);

  if (!session || session.revokedAt || session.expiresAt < new Date()) return null;
  const user = session.user;
  if (!user || user.blocked) return null;

  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    fullName: `${user.firstName} ${user.lastName}`.trim(),
    email: user.email,
    phone: user.phone,
    role: user.role,
    avatar: user.avatar,
  };
}

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}

export async function requireAdmin(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user || !isAdminRole(user.role)) throw new Error("FORBIDDEN");
  return user;
}

export async function isSuperAdmin(): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === "SUPER_ADMIN";
}

export { isAdminRole };
