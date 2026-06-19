export const EVENT_CATEGORIES = [
  "学び",
  "キャリア",
  "家族",
  "挑戦",
  "健康",
  "旅",
  "その他",
] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export const CATEGORY_COLORS: Record<string, string> = {
  学び: "#3b82f6",
  キャリア: "#8b5cf6",
  家族: "#ec4899",
  挑戦: "#f97316",
  健康: "#22c55e",
  旅: "#06b6d4",
  その他: "#6b7280",
};

export const EMOTION_MIN = -5;
export const EMOTION_MAX = 5;

export const CURRENT_USER_COOKIE = "current_user_id";
