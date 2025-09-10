import type { NextRequest } from "next/server"

export interface AuthUser {
  id: string
  storeId: string
  storeName: string
  role: string
}

export class AuthService {
  private static instance: AuthService

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  generateToken(storeId: string): string {
    // In production, use proper JWT with secret key
    const payload = {
      storeId,
      timestamp: Date.now(),
      random: Math.random().toString(36).substr(2, 9),
    }

    return Buffer.from(JSON.stringify(payload)).toString("base64")
  }

  validateToken(token: string): { valid: boolean; storeId?: string; error?: string } {
    try {
      const payload = JSON.parse(Buffer.from(token, "base64").toString())

      // Check if token is expired (24 hours)
      const tokenAge = Date.now() - payload.timestamp
      const maxAge = 24 * 60 * 60 * 1000 // 24 hours

      if (tokenAge > maxAge) {
        return { valid: false, error: "Token expired" }
      }

      return { valid: true, storeId: payload.storeId }
    } catch (error) {
      return { valid: false, error: "Invalid token" }
    }
  }

  extractTokenFromRequest(request: NextRequest): string | null {
    const authHeader = request.headers.get("authorization")
    if (authHeader && authHeader.startsWith("Bearer ")) {
      return authHeader.substring(7)
    }
    return null
  }

  async authenticateRequest(
    request: NextRequest,
  ): Promise<{ authenticated: boolean; user?: AuthUser; error?: string }> {
    const token = this.extractTokenFromRequest(request)

    if (!token) {
      return { authenticated: false, error: "No token provided" }
    }

    const validation = this.validateToken(token)

    if (!validation.valid) {
      return { authenticated: false, error: validation.error }
    }

    // In production, fetch user details from database
    const user: AuthUser = {
      id: `user_${validation.storeId}`,
      storeId: validation.storeId!,
      storeName: this.getStoreName(validation.storeId!),
      role: "admin",
    }

    return { authenticated: true, user }
  }

  private getStoreName(storeId: string): string {
    const storeNames: Record<string, string> = {
      "tech-store": "TechHub Electronics",
      "fashion-boutique": "Style & Grace Boutique",
      "home-decor": "Cozy Home Decor",
    }
    return storeNames[storeId] || "Unknown Store"
  }
}

export const authService = AuthService.getInstance()
