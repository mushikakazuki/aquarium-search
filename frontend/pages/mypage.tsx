import Head from 'next/head';
import Link from 'next/link';
import { useQuery } from '@apollo/client';
import { ME_QUERY } from '../lib/queries';
import { useAuth } from '../lib/auth';
import type { User } from '../lib/types';

export default function MyPage() {
  const { user, loading: authLoading } = useAuth();
  const { data, loading } = useQuery<{ me: User }>(ME_QUERY, {
    skip: !user,
    fetchPolicy: 'cache-and-network',
  });

  if (authLoading || loading) return <p className="text-slate-500">読み込み中...</p>;
  if (!user) {
    return (
      <p className="text-slate-600">
        マイページを見るには
        <Link href="/login">
          <a className="text-sky-600 underline">ログイン</a>
        </Link>
        してください。
      </p>
    );
  }

  const favorites = data?.me?.favorites ?? [];
  const wishlist = favorites.filter((f) => f.type === 'wishlist');
  const visited = favorites.filter((f) => f.type === 'visited');

  const FavoriteList = ({
    title,
    items,
  }: {
    title: string;
    items: typeof favorites;
  }) => (
    <section className="mb-8">
      <h2 className="mb-3 text-lg font-bold text-slate-800">{title}</h2>
      {items.length === 0 ? (
        <p className="text-sm text-slate-500">まだ登録がありません。</p>
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f) => (
            <li key={f.id}>
              <Link href={`/aquariums/${f.aquarium.id}`}>
                <a className="block rounded border bg-white p-4 hover:shadow">
                  <p className="font-semibold text-slate-800">{f.aquarium.name}</p>
                  <p className="text-xs text-slate-500">{f.aquarium.prefecture}</p>
                  <p className="mt-1 text-sm text-amber-500">
                    ★ {f.aquarium.average_rating ?? '-'}
                  </p>
                </a>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  return (
    <>
      <Head>
        <title>マイページ | 水族館サーチ</title>
      </Head>
      <h1 className="mb-6 text-xl font-bold">{user.name} さんのマイページ</h1>
      <FavoriteList title="🌊 行きたい（Wishlist）" items={wishlist} />
      <FavoriteList title="✅ 行った（Visited）" items={visited} />
    </>
  );
}
