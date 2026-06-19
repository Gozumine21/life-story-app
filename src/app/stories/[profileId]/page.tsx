import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import Timeline from "@/components/Timeline";
import EmotionChart from "@/components/EmotionChart";
import { generateLifeSummary } from "@/lib/insights";

export default async function StoryPage({
  params,
}: {
  params: Promise<{ profileId: string }>;
}) {
  const { profileId } = await params;
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const profile = await prisma.profile.findUnique({
    where: { id: profileId },
    include: { lifeEvents: true },
  });

  const isOwner = profile?.userId === user.id;
  if (!profile || (!profile.isPublic && !isOwner)) {
    notFound();
  }

  const events = [...profile.lifeEvents].sort(
    (a, b) => a.startDate.getTime() - b.startDate.getTime()
  );

  const emotionPoints = events.map((event) => ({
    date: new Intl.DateTimeFormat("ja-JP", {
      year: "numeric",
      month: "short",
    }).format(event.startDate),
    title: event.title,
    emotionScore: event.emotionScore,
    emotionLabel: event.emotionLabel,
  }));

  const displayName = profile.isAnonymous && !isOwner ? "匿名ユーザー" : profile.displayName;
  const summary = generateLifeSummary({ ...profile, displayName }, events);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div>
        <Link href="/explore" className="text-sm text-zinc-500 hover:underline">
          ← 一覧へ戻る
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-zinc-900">{displayName} さんの人生ストーリー</h1>
        <div className="mt-1 flex flex-wrap gap-2 text-sm text-zinc-500">
          {profile.occupation && <span>{profile.occupation}</span>}
          {profile.interests && <span>・興味: {profile.interests}</span>}
        </div>
        {profile.bio && <p className="mt-3 text-sm text-zinc-700">{profile.bio}</p>}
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
        <Timeline events={events} isOwner={isOwner} />
      </section>
    </div>
  );
}
