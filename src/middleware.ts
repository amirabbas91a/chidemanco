import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, isAdminRole, verifySession } from "@/lib/jwt";

/** محافظت از مسیرهای مدیریت و حساب کاربری در لبه (Edge) */
export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const payload = await verifySession(token).catch(() => null);

  const isAdminPath = pathname.startsWith("/admin");
  const isAccountPath = pathname.startsWith("/account");
  const isAuthPath = pathname === "/login" || pathname === "/register";

  if (isAuthPath && payload) {
    return NextResponse.redirect(new URL(isAdminRole(payload.role) ? "/admin" : "/account", req.url));
  }

  if ((isAdminPath || isAccountPath) && !payload) {
    const url = new URL("/login", req.url);
    url.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }

  if (isAdminPath && payload && !isAdminRole(payload.role)) {
    return NextResponse.redirect(new URL("/account", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*", "/login", "/register"],
};
