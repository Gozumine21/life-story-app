import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export default async function ExplorePage() {
  const user = await getCurrentUser();
  if (!user || !user.profile) {
    redirect("/login");
  }

  const profiles = await prisma.profile.findMany({
    where: { isPublic: true, userId: { not: user.id } },
    include: { _count: { select: { lifeEvents: true } } },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-1 text-2xl font-bold text-zinc-900">他者のストーリーを探す</h1>
      <p className="mb-6 text-sm text-zinc-500">
        公開されている人生ストーリーを閲覧し、他者の経験を追体験できます。
      </p>

      {profiles.length === 0 ? (
        <p className="text-sm text-zinc-500">公開されているストーリーがまだありません。</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {profiles.map((profile) => (
            <li key={profile.id}>
              <Link
                href={`/stories/${profile.id}`}
                className="block h-full rounded-xl border border-zinc-200 bg-white p-5 hover:border-zinc-400"
              >
                <h2 className="font-semibold text-zinc-900">
                  {profile.isAnonymous ? "匿名ユーザー" : profile.displayName}
                </h2>
                {profile.occupation && (
                  <p className="text-sm text-zinc-500">{profile.occupation}</p>
                )}
                {profile.bio && (
                  <p className="mt-2 line-clamp-2 text-sm text-zinc-700">{profile.bio}</p>
                )}
                <p className="mt-3 text-xs text-zinc-400">
                  {profile._count.lifeEvents} 件の人生イベント
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
