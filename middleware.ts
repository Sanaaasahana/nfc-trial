import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect admin routes
  if (pathname.startsWith("/admin") && pathname !== "/admin") {
    const token = request.cookies.get("admin-token")?.value

    if (!token) {
      return NextResponse.redirect(new URL("/admin", request.url))
    }

    // In a real app, validate the token here
    // For demo, we'll allow any token
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}
