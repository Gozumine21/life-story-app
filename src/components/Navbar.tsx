import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import { logout } from "@/lib/actions";

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href={user ? "/dashboard" : "/login"} className="font-semibold text-zinc-900">
          人生トレース
        </Link>
        {user?.profile && (
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/dashboard" className="text-zinc-600 hover:text-zinc-900">
              ダッシュボード
            </Link>
            <Link href="/explore" className="text-zinc-600 hover:text-zinc-900">
              他者のストーリー
            </Link>
            <Link href="/profile" className="text-zinc-600 hover:text-zinc-900">
              プロフィール
            </Link>
            <span className="text-zinc-400">|</span>
            <span className="text-zinc-700">{user.profile.displayName} としてログイン中</span>
            <form action={logout}>
              <button type="submit" className="text-zinc-500 hover:text-zinc-800 hover:underline">
                切替
              </button>
            </form>
          </nav>
        )}
      </div>
    </header>
  );
}
