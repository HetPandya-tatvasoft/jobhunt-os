import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { SessionPayload } from "../types/auth";
const secretKey = process.env.AUTH_SECRET!;

const encodedKey = new TextEncoder().encode(secretKey);

export async function createSessionToken(userId: string) {
  return await new SignJWT({
    sub: userId,
  })
    .setProtectedHeader({
      alg: "HS256",
    })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(encodedKey);
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, encodedKey);

    return payload as SessionPayload;
  } catch {
    return null;
  }
}

export async function getSession() {
  const cookieStore = await cookies();

  const token = cookieStore.get("session")?.value;

  if (!token) {
    return null;
  }

  return verifySessionToken(token);
}

export async function destroySession() {
    const cookieStore = await cookies()

    cookieStore.delete("session")
}
