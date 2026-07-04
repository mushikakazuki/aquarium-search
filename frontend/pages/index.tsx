import { useState } from 'react';
import Head from 'next/head';
import { useQuery } from '@apollo/client';
import AquariumCard from '../components/AquariumCard';
import { AQUARIUMS_QUERY, TAGS_QUERY } from '../lib/queries';
import { PREFECTURES, type Aquarium, type Tag } from '../lib/types';

export default function Home() {
  const [search, setSearch] = useState('');
  const [keyword, setKeyword] = useState('');
  const [prefecture, setPrefecture] = useState('');
  const [tagId, setTagId] = useState('');
  const [jazaOnly, setJazaOnly] = useState(false);
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);

  const { data: tagData } = useQuery<{ tags: Tag[] }>(TAGS_QUERY);
  const { data, loading, error } = useQuery(AQUARIUMS_QUERY, {
    variables: {
      search: keyword || undefined,
      prefecture: prefecture || undefined,
      tagId: tagId || undefined,
      isJazaMember: jazaOnly || undefined,
      sort: sort || undefined,
      page,
    },
  });

  const aquariums: Aquarium[] = data?.aquariums?.data ?? [];
  const paginator = data?.aquariums?.paginatorInfo;

  const applySearch = () => {
    setKeyword(search);
    setPage(1);
  };

  return (
    <>
      <Head>
        <title>水族館サーチ | 一覧</title>
      </Head>

      <div className="mb-6 rounded-lg border bg-white p-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs text-slate-500">キーワード</label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && applySearch()}
              placeholder="名前・説明で検索"
              className="w-full rounded border px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500">都道府県</label>
            <select
              value={prefecture}
              onChange={(e) => {
                setPrefecture(e.target.value);
                setPage(1);
              }}
              className="rounded border px-2 py-1.5 text-sm"
            >
              <option value="">すべて</option>
              {PREFECTURES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-500">タグ</label>
            <select
              value={tagId}
              onChange={(e) => {
                setTagId(e.target.value);
                setPage(1);
              }}
              className="rounded border px-2 py-1.5 text-sm"
            >
              <option value="">すべて</option>
              {tagData?.tags.map((tag) => (
                <option key={tag.id} value={tag.id}>
                  {tag.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-500">並び替え</label>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="rounded border px-2 py-1.5 text-sm"
            >
              <option value="">標準</option>
              <option value="POPULAR">人気順</option>
              <option value="RATING">レビュー順</option>
              <option value="NEWEST">新着順</option>
            </select>
          </div>
          <label className="flex items-center gap-1 pb-1.5 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={jazaOnly}
              onChange={(e) => {
                setJazaOnly(e.target.checked);
                setPage(1);
              }}
            />
            JAZA加盟のみ
          </label>
          <button
            onClick={applySearch}
            className="rounded bg-sky-600 px-4 py-1.5 text-sm text-white hover:bg-sky-700"
          >
            検索
          </button>
        </div>
      </div>

      {loading && <p className="text-slate-500">読み込み中...</p>}
      {error && <p className="text-red-600">エラー: {error.message}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {aquariums.map((aquarium) => (
          <AquariumCard key={aquarium.id} aquarium={aquarium} />
        ))}
      </div>

      {!loading && aquariums.length === 0 && (
        <p className="text-slate-500">条件に合う水族館が見つかりませんでした。</p>
      )}

      {paginator && paginator.lastPage > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3 text-sm">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="rounded border bg-white px-3 py-1 disabled:opacity-40"
          >
            前へ
          </button>
          <span>
            {paginator.currentPage} / {paginator.lastPage}（全{paginator.total}件）
          </span>
          <button
            disabled={page >= paginator.lastPage}
            onClick={() => setPage(page + 1)}
            className="rounded border bg-white px-3 py-1 disabled:opacity-40"
          >
            次へ
          </button>
        </div>
      )}
    </>
  );
}
