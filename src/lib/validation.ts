import { z } from "zod";
import { EMOTION_MAX, EMOTION_MIN, EVENT_CATEGORIES } from "./constants";

export const profileSchema = z.object({
  displayName: z.string().trim().min(1, "表示名は必須です").max(50),
  birthdate: z.string().trim().optional().or(z.literal("")),
  gender: z.string().trim().max(30).optional().or(z.literal("")),
  occupation: z.string().trim().max(100).optional().or(z.literal("")),
  interests: z.string().trim().max(300).optional().or(z.literal("")),
  bio: z.string().trim().max(2000).optional().or(z.literal("")),
  isPublic: z.boolean(),
  isAnonymous: z.boolean(),
});

export type ProfileInput = z.infer<typeof profileSchema>;

export const eventSchema = z.object({
  title: z.string().trim().min(1, "タイトルは必須です").max(100),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  category: z.enum(EVENT_CATEGORIES, "カテゴリを選択してください"),
  startDate: z.string().trim().min(1, "開始日は必須です"),
  endDate: z.string().trim().optional().or(z.literal("")),
  emotionScore: z.coerce
    .number()
    .int()
    .min(EMOTION_MIN)
    .max(EMOTION_MAX),
  emotionLabel: z.string().trim().max(50).optional().or(z.literal("")),
  location: z.string().trim().max(100).optional().or(z.literal("")),
});

export type EventInput = z.infer<typeof eventSchema>;
