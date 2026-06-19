import { cookies } from "next/headers";
import { CURRENT_USER_COOKIE } from "./constants";
import { prisma } from "./prisma";

export async function getCurrentUserId() {
  const store = await cookies();
  return store.get(CURRENT_USER_COOKIE)?.value ?? null;
}

export async function getCurrentUser() {
  const userId = await getCurrentUserId();
  if (!userId) return null;
  return prisma.user.findUnique({
    where: { id: userId },
    include: { profile: true },
  });
}

export async function requireCurrentUser() {
  const user = await getCurrentUser();
  if (!user || !user.profile) {
    throw new Error("ログインが必要です");
  }
  return user as typeof user & { profile: NonNullable<typeof user.profile> };
}
