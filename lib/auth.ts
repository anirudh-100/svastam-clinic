import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const JWT_SECRET = process.env.JWT_SECRET;

export interface AdminTokenPayload {
  sub: string;
  email: string;
  role: "admin";
}

export function signAdminToken(payload: Omit<AdminTokenPayload, "role">) {
  if (!JWT_SECRET) throw new Error("JWT_SECRET is not set");
  return jwt.sign({ ...payload, role: "admin" }, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyAdminToken(token: string): AdminTokenPayload | null {
  if (!JWT_SECRET) return null;
  try {
    return jwt.verify(token, JWT_SECRET) as AdminTokenPayload;
  } catch {
    return null;
  }
}

export async function hashPassword(plain: string) {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}
