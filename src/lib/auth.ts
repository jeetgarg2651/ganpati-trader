
import { SignJWT, jwtVerify } from "jose";
import { scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";

const scryptAsync = promisify(scrypt);

export const SESSION_COOKIE = "ganpati_admin_session";
export const SESSION_DURATION = 60 * 60 * 8;

function getSecret() {
  const secret = process.env.ADMIN_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Invalid ADMIN_SECRET");
  }

  return new TextEncoder().encode(secret);
}

export async function verifyCredentials(
  email: string,
  password: string
) {
  const adminEmail = process.env.ADMIN_EMAIL;
  const storedHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !storedHash) {
    throw new Error("Admin credentials not configured");
  }

  const [salt, hash] = storedHash.split(":");

  if (!salt || !hash) {
    throw new Error("Invalid password hash");
  }

  const expected = Buffer.from(hash, "hex");

  const supplied = (await scryptAsync(
    password,
    salt,
    64
  )) as Buffer;

  const passwordMatches =
    expected.length === supplied.length &&
    timingSafeEqual(expected, supplied);

  return (
    email.trim().toLowerCase() ===
      adminEmail.trim().toLowerCase() &&
    passwordMatches
  );
}

export async function createSession(email: string) {
  return new SignJWT({
    email,
    role: "admin",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer("ganpati-trader")
    .setAudience("ganpati-admin")
    .setExpirationTime("8h")
    .sign(getSecret());
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(
      token,
      getSecret(),
      {
        algorithms: ["HS256"],
        issuer: "ganpati-trader",
        audience: "ganpati-admin",
      }
    );

    if (
      payload.role !== "admin" ||
      typeof payload.email !== "string" ||
      payload.email.toLowerCase() !==
        process.env.ADMIN_EMAIL?.trim().toLowerCase()
    ) {
      return null;
    }

return {
  email: payload.email,
  role: "admin" as const,
};  } catch {
    return null;
  }
}
