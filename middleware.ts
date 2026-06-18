import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secretKey = process.env.AUTH_SECRET!;

export async function middleware(request: NextRequest) {
  const sessionCookie = request.cookies.get("session");
  const path = request.nextUrl.pathname;

  // 1. Handle protected routes (e.g., /dashboard)
  if (path.startsWith("/dashboard")) {
    if (!sessionCookie?.value) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      const encodedKey = new TextEncoder().encode(secretKey);
      await jwtVerify(sessionCookie.value, encodedKey);
    } catch {
      // Session token is invalid or expired
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("session");
      return response;
    }
  }

  // 2. Handle guest-only routes (e.g., /login)
  if (path === "/login") {
    if (sessionCookie?.value) {
      try {
        const encodedKey = new TextEncoder().encode(secretKey);
        await jwtVerify(sessionCookie.value, encodedKey);
        // Valid session exists, redirect to dashboard
        return NextResponse.redirect(new URL("/dashboard", request.url));
      } catch {
        // Invalid session cookie, allow normal navigation but delete invalid cookie
        const response = NextResponse.next();
        response.cookies.delete("session");
        return response;
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
