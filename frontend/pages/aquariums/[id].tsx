import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useMutation, useQuery } from '@apollo/client';
import ReviewSection from '../../components/ReviewSection';
import { useAuth } from '../../lib/auth';
import {
  AQUARIUM_QUERY,
  CREATE_CORRECTION_REQUEST_MUTATION,
  TOGGLE_FAVORITE_MUTATION,
} from '../../lib/queries';
import type { Aquarium, Show } from '../../lib/types';

// "HH:MM(:SS)" 形式の開始時刻から、今から次のショーまでの分数を返す（本日分のみ）
function minutesUntil(show: Show): number | null {
  const [h, m] = show.start_time.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  const now = new Date();
  const start = new Date(now);
  start.setHours(h, m, 0, 0);
  const diff = Math.floor((start.getTime() - now.getTime()) / 60000);
  return diff >= 0 ? diff : null;
}

export default function AquariumDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();

  const { data, loading, error, refetch } = useQuery<{ aquarium: Aquarium }>(
    AQUARIUM_QUERY,
    { variables: { id }, skip: !id }
  );

  const [toggleFavorite] = useMutation(TOGGLE_FAVORITE_MUTATION);
  const [createCorrection, { loading: sendingCorrection }] = useMutation(
    CREATE_CORRECTION_REQUEST_MUTATION
  );

  const [fieldName, setFieldName] = useState('営業時間');
  const [content, setContent] = useState('');
  const [correctionMessage, setCorrectionMessage] = useState('');
  const [favoriteMessage, setFavoriteMessage] = useState('');

  if (loading || !id) return <p className="text-slate-500">読み込み中...</p>;
  if (error) return <p className="text-red-600">エラー: {error.message}</p>;
  const aquarium = data?.aquarium;
  if (!aquarium) return <p className="text-slate-500">水族館が見つかりません。</p>;

  const nextShows = aquarium.shows
    .map((show) => ({ show, minutes: minutesUntil(show) }))
    .filter((s) => s.minutes !== null)
    .sort((a, b) => (a.minutes ?? 0) - (b.minutes ?? 0));

  const handleFavorite = async (type: 'WISHLIST' | 'VISITED') => {
    try {
      const { data: result } = await toggleFavorite({
        variables: { aquarium_id: aquarium.id, type },
      });
      const label = type === 'WISHLIST' ? '行きたい' : '行った';
      setFavoriteMessage(
        result.toggleFavorite ? `「${label}」に登録しました` : `「${label}」を解除しました`
      );
    } catch (e) {
      setFavoriteMessage(e instanceof Error ? e.message : '操作に失敗しました');
    }
  };

  const submitCorrection = async () => {
    setCorrectionMessage('');
    try {
      await createCorrection({
        variables: { aquarium_id: aquarium.id, field_name: fieldName, content },
      });
      setContent('');
      setCorrectionMessage('修正依頼を送信しました。管理者の承認をお待ちください。');
    } catch (e) {
      setCorrectionMessage(e instanceof Error ? e.message : '送信に失敗しました');
    }
  };

  const stats: [string, string][] = [];
  if (aquarium.annual_visitors != null)
    stats.push(['年間来場者数', `約${(aquarium.annual_visitors / 10000).toFixed(0)}万人`]);
  stats.push(['JAZA', aquarium.is_jaza_member ? '加盟' : '非加盟']);
  if (aquarium.water_volume != null) stats.push(['総水量', `約${aquarium.water_volume.toLocaleString()}t`]);
  if (aquarium.stay_minutes != null) stats.push(['所要時間目安', `約${aquarium.stay_minutes}分`]);
  if (aquarium.indoor_rate != null) stats.push(['屋内率', `${aquarium.indoor_rate}%`]);

  return (
    <>
      <Head>
        <title>{aquarium.name} | 水族館サーチ</title>
      </Head>

      <div className="rounded-lg border bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{aquarium.name}</h1>
            <p className="mt-1 text-sm text-slate-500">
              {aquarium.prefecture} {aquarium.city ?? ''} ／ ★{' '}
              {aquarium.average_rating ?? '-'}（{aquarium.review_count ?? 0}件）
            </p>
          </div>
          {user && (
            <div className="flex gap-2">
              <button
                onClick={() => handleFavorite('WISHLIST')}
                className="rounded border border-sky-600 px-3 py-1.5 text-sm text-sky-600 hover:bg-sky-50"
              >
                🌊 行きたい
              </button>
              <button
                onClick={() => handleFavorite('VISITED')}
                className="rounded border border-emerald-600 px-3 py-1.5 text-sm text-emerald-600 hover:bg-emerald-50"
              >
                ✅ 行った
              </button>
            </div>
          )}
        </div>
        {favoriteMessage && (
          <p className="mt-2 text-sm text-emerald-700">{favoriteMessage}</p>
        )}

        <div className="mt-3 flex flex-wrap gap-1">
          {aquarium.tags.map((tag) => (
            <span
              key={tag.id}
              className="rounded-full bg-sky-50 px-2 py-0.5 text-xs text-sky-700"
            >
              {tag.name}
            </span>
          ))}
        </div>

        {aquarium.description && (
          <p className="mt-4 text-slate-700">{aquarium.description}</p>
        )}

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded bg-slate-50 p-3 text-center">
              <p className="text-xs text-slate-500">{label}</p>
              <p className="font-semibold text-slate-800">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="mb-2 font-bold text-slate-800">🎫 料金</h2>
            <table className="w-full text-sm">
              <tbody>
                {aquarium.admission_fee_adult != null && (
                  <tr className="border-b">
                    <td className="py-1.5 text-slate-500">大人</td>
                    <td className="text-right">¥{aquarium.admission_fee_adult.toLocaleString()}</td>
                  </tr>
                )}
                {aquarium.admission_fee_child != null && (
                  <tr className="border-b">
                    <td className="py-1.5 text-slate-500">子ども</td>
                    <td className="text-right">¥{aquarium.admission_fee_child.toLocaleString()}</td>
                  </tr>
                )}
                {aquarium.annual_pass_fee != null && (
                  <tr className="border-b">
                    <td className="py-1.5 text-slate-500">年間パス</td>
                    <td className="text-right">¥{aquarium.annual_pass_fee.toLocaleString()}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <h2 className="mb-2 mt-4 font-bold text-slate-800">🚉 アクセス</h2>
            <p className="text-sm text-slate-600">{aquarium.address}</p>
            <p className="mt-1 text-sm text-slate-600">{aquarium.access_info}</p>
            <p className="mt-1 text-sm text-slate-600">
              営業時間: {aquarium.opening_hours ?? '不明'}
            </p>
            {aquarium.official_url && (
              <a
                href={aquarium.official_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-sky-600 underline"
              >
                公式サイトへ →
              </a>
            )}
          </div>

          <div>
            <h2 className="mb-2 font-bold text-slate-800">🐬 本日のショー時刻表</h2>
            {aquarium.shows.length === 0 ? (
              <p className="text-sm text-slate-500">登録されたショーはありません。</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {aquarium.shows.map((show) => {
                  const minutes = minutesUntil(show);
                  return (
                    <li
                      key={show.id}
                      className="flex items-center justify-between rounded border p-2"
                    >
                      <div>
                        <p className="font-semibold text-slate-700">{show.name}</p>
                        <p className="text-xs text-slate-500">
                          {show.start_time.slice(0, 5)}〜
                          {show.duration_minutes ? `（${show.duration_minutes}分）` : ''}
                          {show.location ? ` @ ${show.location}` : ''}
                        </p>
                      </div>
                      {minutes !== null && (
                        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                          あと{minutes}分
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
            {nextShows.length > 0 && (
              <p className="mt-2 text-sm font-semibold text-amber-700">
                ⏰ 次のショー「{nextShows[0].show.name}」まであと{nextShows[0].minutes}分
              </p>
            )}
          </div>
        </div>
      </div>

      {user && (
        <div className="mt-6 rounded-lg border bg-white p-4">
          <h2 className="mb-2 font-bold text-slate-800">📝 情報の修正依頼</h2>
          <p className="mb-2 text-xs text-slate-500">
            営業時間やショー情報が古い場合は修正依頼を送れます（反映は管理者の承認後）。
          </p>
          <div className="flex flex-wrap gap-2">
            <select
              value={fieldName}
              onChange={(e) => setFieldName(e.target.value)}
              className="rounded border px-2 py-1.5 text-sm"
            >
              {['営業時間', 'ショー時刻', '料金', 'アクセス', 'その他'].map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
            <input
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="修正内容（例: 営業時間が9:00〜に変更されています）"
              className="min-w-[240px] flex-1 rounded border px-3 py-1.5 text-sm"
            />
            <button
              onClick={submitCorrection}
              disabled={sendingCorrection || !content}
              className="rounded bg-sky-600 px-4 py-1.5 text-sm text-white hover:bg-sky-700 disabled:opacity-50"
            >
              送信
            </button>
          </div>
          {correctionMessage && (
            <p className="mt-2 text-sm text-emerald-700">{correctionMessage}</p>
          )}
        </div>
      )}

      <ReviewSection
        aquariumId={aquarium.id}
        reviews={aquarium.reviews}
        onChanged={() => refetch()}
      />
    </>
  );
}
