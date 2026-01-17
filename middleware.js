import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protect Dashboard routes
  if (pathname.startsWith("/admin/dashboard")) {
    const adminSession = request.cookies.get("admin_session");
    if (!adminSession) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
  }

  // Redirect to Dashboard if already logged in and visiting Login page
  if (pathname === "/admin") {
    const adminSession = request.cookies.get("admin_session");
    if (adminSession) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
