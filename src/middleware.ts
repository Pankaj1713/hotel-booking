import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Define protected routes that require authentication
  const protectedRoutes = ["/dashboard", "/dashboard/my-listing"];

  // Define auth routes that authenticated users should not access
  const authRoutes = [
    "/login",
    "/signup",
    "/register",
    "/auth/login",
    "/auth/signup",
    "/auth/register",
  ];

  // Get token from cookies
  const token = request.cookies.get("userToken")?.value;
  const isAuthenticated = token && token.length >= 10;

  // Check if the current path starts with any protected route
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Check if the current path starts with any auth route
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  // If user is trying to access protected route without authentication
  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // If user is authenticated and trying to access auth pages, redirect to home
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}
