import Link from 'next/link';
import { ReactNode } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../lib/auth';

export default function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-sky-700 text-white shadow">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/">
            <a className="text-xl font-bold">🐬 水族館サーチ</a>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/">
              <a className="hover:underline">一覧</a>
            </Link>
            {user && (
              <Link href="/mypage">
                <a className="hover:underline">マイページ</a>
              </Link>
            )}
            {user?.is_admin && (
              <Link href="/admin">
                <a className="rounded bg-amber-500 px-2 py-1 font-semibold hover:bg-amber-600">
                  管理画面
                </a>
              </Link>
            )}
            {user ? (
              <button onClick={handleLogout} className="hover:underline">
                ログアウト（{user.name}）
              </button>
            ) : (
              <>
                <Link href="/login">
                  <a className="hover:underline">ログイン</a>
                </Link>
                <Link href="/register">
                  <a className="rounded bg-white px-2 py-1 text-sky-700 hover:bg-sky-100">
                    新規登録
                  </a>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      <footer className="mt-8 border-t bg-white py-4 text-center text-xs text-slate-500">
        aquarium-search（開発用サンプルアプリ）
      </footer>
    </div>
  );
}
