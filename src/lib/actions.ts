"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "./prisma";
import { requireCurrentUser } from "./session";
import { CURRENT_USER_COOKIE } from "./constants";
import { eventSchema, profileSchema } from "./validation";

export async function switchUser(userId: string) {
  const store = await cookies();
  store.set(CURRENT_USER_COOKIE, userId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  redirect("/dashboard");
}

export async function logout() {
  const store = await cookies();
  store.delete(CURRENT_USER_COOKIE);
  redirect("/login");
}

export async function createUser(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const displayName = String(formData.get("displayName") ?? "").trim() || name;

  if (!name || !email) {
    throw new Error("名前とメールアドレスは必須です");
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new Error("このメールアドレスは既に使用されています");
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      profile: {
        create: {
          displayName,
          isPublic: true,
          isAnonymous: false,
        },
      },
    },
  });

  const store = await cookies();
  store.set(CURRENT_USER_COOKIE, user.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  redirect("/dashboard");
}

export async function updateProfile(formData: FormData) {
  const user = await requireCurrentUser();

  const parsed = profileSchema.parse({
    displayName: formData.get("displayName"),
    birthdate: formData.get("birthdate"),
    gender: formData.get("gender"),
    occupation: formData.get("occupation"),
    interests: formData.get("interests"),
    bio: formData.get("bio"),
    isPublic: formData.get("isPublic") === "on",
    isAnonymous: formData.get("isAnonymous") === "on",
  });

  await prisma.profile.update({
    where: { id: user.profile.id },
    data: {
      displayName: parsed.displayName,
      birthdate: parsed.birthdate ? new Date(parsed.birthdate) : null,
      gender: parsed.gender || null,
      occupation: parsed.occupation || null,
      interests: parsed.interests || null,
      bio: parsed.bio || null,
      isPublic: parsed.isPublic,
      isAnonymous: parsed.isAnonymous,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/profile");
  redirect("/dashboard");
}

function parseEventForm(formData: FormData) {
  return eventSchema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate"),
    emotionScore: formData.get("emotionScore"),
    emotionLabel: formData.get("emotionLabel"),
    location: formData.get("location"),
  });
}

export async function createEvent(formData: FormData) {
  const user = await requireCurrentUser();
  const parsed = parseEventForm(formData);

  await prisma.lifeEvent.create({
    data: {
      profileId: user.profile.id,
      title: parsed.title,
      description: parsed.description || null,
      category: parsed.category,
      startDate: new Date(parsed.startDate),
      endDate: parsed.endDate ? new Date(parsed.endDate) : null,
      emotionScore: parsed.emotionScore,
      emotionLabel: parsed.emotionLabel || null,
      location: parsed.location || null,
    },
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function updateEvent(eventId: string, formData: FormData) {
  const user = await requireCurrentUser();
  const event = await prisma.lifeEvent.findUnique({ where: { id: eventId } });
  if (!event || event.profileId !== user.profile.id) {
    throw new Error("このイベントを編集する権限がありません");
  }

  const parsed = parseEventForm(formData);

  await prisma.lifeEvent.update({
    where: { id: eventId },
    data: {
      title: parsed.title,
      description: parsed.description || null,
      category: parsed.category,
      startDate: new Date(parsed.startDate),
      endDate: parsed.endDate ? new Date(parsed.endDate) : null,
      emotionScore: parsed.emotionScore,
      emotionLabel: parsed.emotionLabel || null,
      location: parsed.location || null,
    },
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function deleteEvent(eventId: string) {
  const user = await requireCurrentUser();
  const event = await prisma.lifeEvent.findUnique({ where: { id: eventId } });
  if (!event || event.profileId !== user.profile.id) {
    throw new Error("このイベントを削除する権限がありません");
  }

  await prisma.lifeEvent.delete({ where: { id: eventId } });
  revalidatePath("/dashboard");
}
