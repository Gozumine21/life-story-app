import Link from "next/link";
import type { RecommendedProfile } from "@/lib/insights";

export default function RecommendedStories({
  recommendations,
}: {
  recommendations: RecommendedProfile[];
}) {
  if (recommendations.length === 0) {
    return (
      <p className="text-sm text-zinc-500">
        まだおすすめできるストーリーがありません。イベントを増やすとマッチしやすくなります。
      </p>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {recommendations.map(({ profile, sharedCategories, sharedInterests }) => (
        <li key={profile.id}>
          <Link
            href={`/stories/${profile.id}`}
            className="block h-full rounded-lg border border-zinc-200 bg-white p-4 hover:border-zinc-400"
          >
            <p className="font-medium text-zinc-900">
              {profile.isAnonymous ? "匿名ユーザー" : profile.displayName}
            </p>
            {profile.occupation && (
              <p className="text-xs text-zinc-500">{profile.occupation}</p>
            )}
            <div className="mt-2 flex flex-wrap gap-1">
              {sharedCategories.map((category) => (
                <span
                  key={category}
                  className="rounded bg-blue-50 px-1.5 py-0.5 text-[11px] text-blue-700"
                >
                  共通: {category}
                </span>
              ))}
              {sharedInterests.map((interest) => (
                <span
                  key={interest}
                  className="rounded bg-purple-50 px-1.5 py-0.5 text-[11px] text-purple-700"
                >
                  興味: {interest}
                </span>
              ))}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
