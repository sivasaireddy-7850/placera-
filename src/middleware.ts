import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Decodes a JWT token payload statelessly without database verification for Edge runtime compatibility
function decodeJwt(token: string) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload;
  } catch (error) {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const token = request.cookies.get("placera_session")?.value;
  const { pathname } = request.nextUrl;

  const session = token ? decodeJwt(token) : null;

  // 1. Admin routes protection
  if (pathname.startsWith("/admin")) {
    // Avoid redirect loop for admin-login
    if (pathname === "/admin/login") {
      if (session && session.role === "ADMIN") {
        return NextResponse.redirect(new URL("/admin/dashboard", request.url));
      }
      return NextResponse.next();
    }

    if (!session || session.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return NextResponse.next();
  }

  // 2. Student protected routes
  const protectedStudentRoutes = [
    "/dashboard",
    "/learning",
    "/practice",
    "/profile",
    "/certificates",
    "/aptitude",
    "/ats-checker",
    "/mock-interviews",
    "/billing",
    "/progress",
    "/notebook",
  ];

  const isProtectedRoute = protectedStudentRoutes.some(
    (route) => pathname.startsWith(route) && !pathname.startsWith("/verify") && !pathname.startsWith("/certificates/")
  );

  if (isProtectedRoute) {
    if (!session) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next();
  }

  // 3. Auth routes redirect if already logged in
  if (pathname === "/login" || pathname === "/register") {
    if (session) {
      if (session.role === "ADMIN") {
        return NextResponse.redirect(new URL("/admin/dashboard", request.url));
      }
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/dashboard/:path*",
    "/learning/:path*",
    "/practice/:path*",
    "/profile/:path*",
    "/certificates",
    "/aptitude/:path*",
    "/ats-checker/:path*",
    "/mock-interviews/:path*",
    "/billing/:path*",
    "/progress/:path*",
    "/notebook/:path*",
    "/login",
    "/register",
  ],
};
