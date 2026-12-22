import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth-token";

export { SESSION_COOKIE, createSessionToken, verifySessionToken, sessionCookieOptions } from "@/lib/auth-token";

export async function getSession() {
  const store = await cookies();
  const session = verifySessionToken(store.get(SESSION_COOKIE)?.value);
  if (!session) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true, name: true },
  });

  if (!user || user.email !== session.email) return null;
  return user;
}
