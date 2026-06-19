import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import Timeline from "@/components/Timeline";
import EmotionChart from "@/components/EmotionChart";
import RecommendedStories from "@/components/RecommendedStories";
import { generateLifeSummary, recommendProfiles } from "@/lib/insights";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user || !user.profile) {
    redirect("/login");
  }

  const events = await prisma.lifeEvent.findMany({
    where: { profileId: user.profile.id },
    orderBy: { startDate: "asc" },
  });

  const emotionPoints = events.map((event) => ({
    date: new Intl.DateTimeFormat("ja-JP", {
      year: "numeric",
      month: "short",
    }).format(event.startDate),
    title: event.title,
    emotionScore: event.emotionScore,
    emotionLabel: event.emotionLabel,
  }));

  const summary = generateLifeSummary(user.profile, events);

  const otherPublicProfiles = await prisma.profile.findMany({
    where: { isPublic: true, userId: { not: user.id } },
    include: { lifeEvents: true },
  });
  const recommendations = recommendProfiles(
    user.profile,
    events,
    otherPublicProfiles.map((p) => ({ profile: p, events: p.lifeEvents }))
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">
            {user.profile.displayName} さんの人生タイムライン
          </h1>
          <p className="text-sm text-zinc-500">
            これまでの人生イベントを記録し、振り返ることができます。
          </p>
        </div>
        <Link
          href="/events/new"
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
        >
          + イベントを追加
        </Link>
      </div>

      <section className="rounded-xl border border-violet-200 bg-violet-50 p-5">
        <h2 className="mb-2 text-sm font-semibold text-violet-800">AIによる人生要約</h2>
        <p className="text-sm leading-relaxed text-violet-900">{summary}</p>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <h2 className="mb-3 text-sm font-semibold text-zinc-700">感情の推移</h2>
        <EmotionChart points={emotionPoints} />
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <h2 className="mb-4 text-sm font-semibold text-zinc-700">人生イベント</h2>
        <Timeline events={events} isOwner />
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <h2 className="mb-1 text-sm font-semibold text-zinc-700">あなたへのおすすめストーリー</h2>
        <p className="mb-3 text-xs text-zinc-500">
          カテゴリや興味が共通する他者の人生ストーリーをおすすめしています。
        </p>
        <RecommendedStories recommendations={recommendations} />
      </section>
    </div>
  );
}
