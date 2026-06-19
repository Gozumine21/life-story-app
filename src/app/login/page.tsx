import { prisma } from "@/lib/prisma";
import { createUser, switchUser } from "@/lib/actions";

export default async function LoginPage() {
  const users = await prisma.user.findMany({
    include: { profile: true },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="mx-auto max-w-md px-4 py-10 space-y-8">
      <div>
        <h1 className="text-xl font-bold text-zinc-900">ユーザーを選択</h1>
        <p className="mt-1 text-sm text-zinc-600">
          このアプリはプロトタイプのため、本格的な認証の代わりにユーザーを切り替えて利用します。
        </p>
      </div>

      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id}>
            <form action={switchUser.bind(null, user.id)}>
              <button
                type="submit"
                className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-left hover:border-zinc-400"
              >
                <span className="font-medium text-zinc-900">
                  {user.profile?.displayName ?? user.name}
                </span>
                <span className="ml-2 text-xs text-zinc-500">{user.email}</span>
              </button>
            </form>
          </li>
        ))}
      </ul>

      <div className="border-t border-zinc-200 pt-6">
        <h2 className="text-sm font-semibold text-zinc-900">新しいユーザーを作成</h2>
        <form action={createUser} className="mt-3 space-y-3">
          <div>
            <label className="block text-xs font-medium text-zinc-600">名前</label>
            <input
              name="name"
              required
              className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600">表示名(任意)</label>
            <input
              name="displayName"
              className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
              placeholder="未入力の場合は名前を使用"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600">メールアドレス</label>
            <input
              type="email"
              name="email"
              required
              className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
          >
            作成してログイン
          </button>
        </form>
      </div>
    </div>
  );
}
