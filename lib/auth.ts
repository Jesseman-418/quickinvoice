import jwt from "jsonwebtoken"
import { cookies } from "next/headers"

function getSecret(): string {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error("JWT_SECRET environment variable not set")
  return secret
}

export interface TokenPayload {
  userId: string
  email: string
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, getSecret(), { expiresIn: "7d" })
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, getSecret()) as TokenPayload
  } catch {
    return null
  }
}

export async function getAuthUser(): Promise<TokenPayload | null> {
  const cookieStore = cookies()
  const token = cookieStore.get("token")?.value
  if (!token) return null
  return verifyToken(token)
}
