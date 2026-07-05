import { cookies } from "next/headers";
import type { Role, User } from "@/lib/repositories/types";

const sessions = new Map<string, { userId: string; role: Role; createdAt: number }>();
const SESSION_COOKIE = "pcreservation_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24;

export function createSession(user: User) {
  const sessionId = crypto.randomUUID();
  sessions.set(sessionId, { userId: user.id, role: user.role, createdAt: Date.now() });
  void cookies().then((store) => store.set(SESSION_COOKIE, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  }));
  return sessionId;
}

export async function getSession() {
  const store = await cookies();
  const sessionId = store.get(SESSION_COOKIE)?.value;
  if (!sessionId) {
    return null;
  }
  const session = sessions.get(sessionId);
  if (!session) {
    return null;
  }
  if (Date.now() - session.createdAt > SESSION_TTL_MS) {
    sessions.delete(sessionId);
    return null;
  }
  return session;
}

export async function clearSession() {
  const store = await cookies();
  const sessionId = store.get(SESSION_COOKIE)?.value;
  if (sessionId) {
    sessions.delete(sessionId);
  }
  store.delete(SESSION_COOKIE);
}
