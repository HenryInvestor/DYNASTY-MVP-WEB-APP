import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const needsUserAuth = pathname.startsWith("/dashboard") || pathname.startsWith("/report");
  const isAdminPath = pathname.startsWith("/admin");
  const isAdminLoginPath = pathname === "/admin/login";

  if (isAdminPath) {
    if (isAdminLoginPath) {
      const adminCookie = req.cookies.get("traderos_admin")?.value;
      const sessionEmail = req.cookies.get("traderos_session_email")?.value;
      if (adminCookie === "1" && sessionEmail) {
        return NextResponse.redirect(new URL("/admin", req.url));
      }
      return NextResponse.next();
    }

    const adminCookie = req.cookies.get("traderos_admin")?.value;
    const sessionEmail = req.cookies.get("traderos_session_email")?.value;
    if (adminCookie !== "1" || !sessionEmail) {
      const loginUrl = new URL("/admin/login", req.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (!needsUserAuth) {
    return NextResponse.next();
  }

  const sessionEmail = req.cookies.get("traderos_session_email")?.value;
  if (!sessionEmail) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/report/:path*", "/admin/:path*"]
};

