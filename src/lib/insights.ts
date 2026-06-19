import type { LifeEvent, Profile } from "@/generated/prisma/client";

function formatYearMonth(date: Date) {
  return new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "long" }).format(date);
}

function topCategories(events: LifeEvent[], limit = 2) {
  const counts = new Map<string, number>();
  for (const event of events) {
    counts.set(event.category, (counts.get(event.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([category]) => category);
}

function overallTone(avgScore: number) {
  if (avgScore >= 2.5) return "総じて喜びや達成感に満ちた";
  if (avgScore >= 0.5) return "前向きな出来事が多い";
  if (avgScore > -0.5) return "喜びと困難が入り混じった";
  if (avgScore > -2.5) return "困難や試練が多く見られる";
  return "大きな苦難を乗り越えてきた";
}

export function generateLifeSummary(profile: Profile, events: LifeEvent[]): string {
  if (events.length === 0) {
    return `${profile.displayName}さんの人生イベントはまだ記録されていません。最初の出来事を追加すると、ここにAIによる要約が表示されます。`;
  }

  const sorted = [...events].sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const avgScore =
    events.reduce((sum, event) => sum + event.emotionScore, 0) / events.length;

  const best = [...events].sort((a, b) => b.emotionScore - a.emotionScore)[0];
  const worst = [...events].sort((a, b) => a.emotionScore - b.emotionScore)[0];

  const categories = topCategories(events);
  const categoryPhrase =
    categories.length > 0 ? `特に「${categories.join("」「")}」に関する出来事が中心` : "";

  const periodPhrase =
    first.startDate.getTime() === last.startDate.getTime()
      ? formatYearMonth(first.startDate)
      : `${formatYearMonth(first.startDate)}から${formatYearMonth(last.startDate)}`;

  const sentences = [
    `${profile.displayName}さんの人生は、${periodPhrase}にかけて記録された${events.length}件の出来事から構成されています。${categoryPhrase}で、${overallTone(avgScore)}人生として描かれています。`,
  ];

  if (best.emotionScore > 0) {
    sentences.push(
      `特に大きな喜びとなったのは「${best.title}」(${formatYearMonth(best.startDate)})でした。`
    );
  }
  if (worst.emotionScore < 0 && worst.id !== best.id) {
    sentences.push(
      `一方で「${worst.title}」(${formatYearMonth(worst.startDate)})のような困難も乗り越えてきました。`
    );
  }

  return sentences.join("");
}

export type RecommendedProfile = {
  profile: Profile & { _count?: { lifeEvents: number } };
  score: number;
  sharedCategories: string[];
  sharedInterests: string[];
};

function splitInterests(interests: string | null) {
  if (!interests) return [];
  return interests
    .split(/[,、,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function recommendProfiles(
  currentProfile: Profile,
  currentEvents: LifeEvent[],
  candidates: { profile: Profile; events: LifeEvent[] }[],
  limit = 3
): RecommendedProfile[] {
  const myCategories = new Set(currentEvents.map((e) => e.category));
  const myInterests = new Set(splitInterests(currentProfile.interests).map((s) => s.toLowerCase()));

  const scored = candidates.map(({ profile, events }) => {
    const theirCategories = new Set(events.map((e) => e.category));
    const sharedCategories = [...myCategories].filter((c) => theirCategories.has(c));

    const theirInterests = splitInterests(profile.interests).map((s) => s.toLowerCase());
    const sharedInterests = theirInterests.filter((i) => myInterests.has(i));

    const score = sharedCategories.length * 2 + sharedInterests.length;

    return {
      profile,
      score,
      sharedCategories,
      sharedInterests,
    };
  });

  return scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
