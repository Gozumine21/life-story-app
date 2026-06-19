import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { updateProfile } from "@/lib/actions";

function toDateInputValue(date: Date | null | undefined) {
  if (!date) return "";
  return date.toISOString().slice(0, 10);
}

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user || !user.profile) {
    redirect("/login");
  }
  const profile = user.profile;

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-6 text-xl font-bold text-zinc-900">プロフィール編集</h1>
      <form action={updateProfile} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-zinc-600">表示名</label>
          <input
            name="displayName"
            required
            defaultValue={profile.displayName}
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-600">生年月日(任意)</label>
            <input
              type="date"
              name="birthdate"
              defaultValue={toDateInputValue(profile.birthdate)}
              className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600">性別(任意)</label>
            <input
              name="gender"
              defaultValue={profile.gender ?? ""}
              className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-600">職業・肩書き(任意)</label>
          <input
            name="occupation"
            defaultValue={profile.occupation ?? ""}
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-600">興味・価値観(任意)</label>
          <input
            name="interests"
            defaultValue={profile.interests ?? ""}
            placeholder="カンマで区切って入力"
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-600">自己紹介(任意)</label>
          <textarea
            name="bio"
            rows={4}
            defaultValue={profile.bio ?? ""}
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="space-y-2 rounded border border-zinc-200 p-3">
          <label className="flex items-center gap-2 text-sm text-zinc-700">
            <input
              type="checkbox"
              name="isPublic"
              defaultChecked={profile.isPublic}
              className="h-4 w-4"
            />
            このプロフィールを公開し、他のユーザーが閲覧できるようにする
          </label>
          <label className="flex items-center gap-2 text-sm text-zinc-700">
            <input
              type="checkbox"
              name="isAnonymous"
              defaultChecked={profile.isAnonymous}
              className="h-4 w-4"
            />
            表示名を匿名化して公開する
          </label>
        </div>

        <button
          type="submit"
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
        >
          保存する
        </button>
      </form>
    </div>
  );
}
