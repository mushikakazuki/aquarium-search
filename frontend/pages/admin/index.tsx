import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useMutation, useQuery } from '@apollo/client';
import { useAuth } from '../../lib/auth';
import {
  APPROVE_CORRECTION_REQUEST_MUTATION,
  AQUARIUMS_QUERY,
  CORRECTION_REQUESTS_QUERY,
  CREATE_AQUARIUM_MUTATION,
  DELETE_AQUARIUM_MUTATION,
  UPDATE_AQUARIUM_MUTATION,
} from '../../lib/queries';
import { PREFECTURES, type Aquarium, type CorrectionRequest } from '../../lib/types';

type FormState = {
  name: string;
  prefecture: string;
  city: string;
  address: string;
  description: string;
  opening_hours: string;
  admission_fee_adult: string;
  admission_fee_child: string;
  official_url: string;
  is_jaza_member: boolean;
};

const emptyForm: FormState = {
  name: '',
  prefecture: '東京都',
  city: '',
  address: '',
  description: '',
  opening_hours: '',
  admission_fee_adult: '',
  admission_fee_child: '',
  official_url: '',
  is_jaza_member: false,
};

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [message, setMessage] = useState('');

  const { data, refetch } = useQuery(AQUARIUMS_QUERY, {
    variables: { page: 1 },
    skip: !user?.is_admin,
  });
  const { data: crData, refetch: refetchCr } = useQuery(CORRECTION_REQUESTS_QUERY, {
    variables: { status: 'pending' },
    skip: !user?.is_admin,
  });

  const [createAquarium] = useMutation(CREATE_AQUARIUM_MUTATION);
  const [updateAquarium] = useMutation(UPDATE_AQUARIUM_MUTATION);
  const [deleteAquarium] = useMutation(DELETE_AQUARIUM_MUTATION);
  const [approveCr] = useMutation(APPROVE_CORRECTION_REQUEST_MUTATION);

  if (authLoading) return <p className="text-slate-500">読み込み中...</p>;
  if (!user?.is_admin) {
    return (
      <p className="text-slate-600">
        このページは管理者専用です。
        <Link href="/login">
          <a className="text-sky-600 underline">管理者アカウントでログイン</a>
        </Link>
        してください。
      </p>
    );
  }

  const aquariums: Aquarium[] = data?.aquariums?.data ?? [];
  const requests: CorrectionRequest[] = crData?.correctionRequests?.data ?? [];

  const startEdit = (aquarium: Aquarium) => {
    setEditingId(aquarium.id);
    setForm({
      name: aquarium.name,
      prefecture: aquarium.prefecture,
      city: aquarium.city ?? '',
      address: aquarium.address ?? '',
      description: aquarium.description ?? '',
      opening_hours: aquarium.opening_hours ?? '',
      admission_fee_adult: aquarium.admission_fee_adult?.toString() ?? '',
      admission_fee_child: aquarium.admission_fee_child?.toString() ?? '',
      official_url: aquarium.official_url ?? '',
      is_jaza_member: aquarium.is_jaza_member,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submit = async () => {
    setMessage('');
    const input = {
      name: form.name,
      prefecture: form.prefecture,
      city: form.city || null,
      address: form.address || null,
      description: form.description || null,
      opening_hours: form.opening_hours || null,
      admission_fee_adult: form.admission_fee_adult ? Number(form.admission_fee_adult) : null,
      admission_fee_child: form.admission_fee_child ? Number(form.admission_fee_child) : null,
      official_url: form.official_url || null,
      is_jaza_member: form.is_jaza_member,
    };
    try {
      if (editingId) {
        await updateAquarium({ variables: { id: editingId, input } });
        setMessage('更新しました');
      } else {
        await createAquarium({ variables: { input } });
        setMessage('登録しました');
      }
      setEditingId(null);
      setForm(emptyForm);
      refetch();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : '保存に失敗しました');
    }
  };

  const remove = async (id: string, name: string) => {
    if (!confirm(`「${name}」を削除しますか？（レビュー等も削除されます）`)) return;
    try {
      await deleteAquarium({ variables: { id } });
      refetch();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : '削除に失敗しました');
    }
  };

  const handleCr = async (id: string, status: 'approved' | 'rejected') => {
    try {
      await approveCr({ variables: { id, status } });
      refetchCr();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : '処理に失敗しました');
    }
  };

  const field = (
    label: string,
    key: keyof FormState,
    type: 'text' | 'number' = 'text'
  ) => (
    <div>
      <label className="block text-xs text-slate-500">{label}</label>
      <input
        type={type}
        value={form[key] as string}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className="w-full rounded border px-2 py-1.5 text-sm"
      />
    </div>
  );

  return (
    <>
      <Head>
        <title>管理画面 | 水族館サーチ</title>
      </Head>
      <h1 className="mb-4 text-xl font-bold">管理画面</h1>
      {message && <p className="mb-3 text-sm text-emerald-700">{message}</p>}

      <section className="mb-8 rounded-lg border bg-white p-4">
        <h2 className="mb-3 font-bold text-slate-800">
          {editingId ? '水族館を編集' : '水族館を新規登録'}
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {field('名前 *', 'name')}
          <div>
            <label className="block text-xs text-slate-500">都道府県 *</label>
            <select
              value={form.prefecture}
              onChange={(e) => setForm({ ...form, prefecture: e.target.value })}
              className="w-full rounded border px-2 py-1.5 text-sm"
            >
              {PREFECTURES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          {field('市区町村', 'city')}
          {field('住所', 'address')}
          {field('営業時間', 'opening_hours')}
          {field('公式URL', 'official_url')}
          {field('大人料金（円）', 'admission_fee_adult', 'number')}
          {field('子ども料金（円）', 'admission_fee_child', 'number')}
          <label className="flex items-end gap-2 pb-1.5 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={form.is_jaza_member}
              onChange={(e) => setForm({ ...form, is_jaza_member: e.target.checked })}
            />
            JAZA加盟
          </label>
        </div>
        <div className="mt-3">
          <label className="block text-xs text-slate-500">説明</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={2}
            className="w-full rounded border px-2 py-1.5 text-sm"
          />
        </div>
        <div className="mt-3 flex gap-2">
          <button
            onClick={submit}
            disabled={!form.name}
            className="rounded bg-sky-600 px-4 py-1.5 text-sm text-white hover:bg-sky-700 disabled:opacity-50"
          >
            {editingId ? '更新する' : '登録する'}
          </button>
          {editingId && (
            <button
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="rounded border px-4 py-1.5 text-sm"
            >
              キャンセル
            </button>
          )}
        </div>
      </section>

      <section className="mb-8 rounded-lg border bg-white p-4">
        <h2 className="mb-3 font-bold text-slate-800">水族館一覧</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-slate-500">
              <th className="py-2">名前</th>
              <th>都道府県</th>
              <th>JAZA</th>
              <th>評価</th>
              <th className="text-right">操作</th>
            </tr>
          </thead>
          <tbody>
            {aquariums.map((aquarium) => (
              <tr key={aquarium.id} className="border-b">
                <td className="py-2">
                  <Link href={`/aquariums/${aquarium.id}`}>
                    <a className="text-sky-600 hover:underline">{aquarium.name}</a>
                  </Link>
                </td>
                <td>{aquarium.prefecture}</td>
                <td>{aquarium.is_jaza_member ? '加盟' : '-'}</td>
                <td>★ {aquarium.average_rating ?? '-'}</td>
                <td className="text-right">
                  <button
                    onClick={() => startEdit(aquarium)}
                    className="mr-2 text-sky-600 hover:underline"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => remove(aquarium.id, aquarium.name)}
                    className="text-red-600 hover:underline"
                  >
                    削除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-lg border bg-white p-4">
        <h2 className="mb-3 font-bold text-slate-800">
          未対応の修正依頼（{requests.length}件）
        </h2>
        {requests.length === 0 ? (
          <p className="text-sm text-slate-500">未対応の修正依頼はありません。</p>
        ) : (
          <ul className="space-y-3">
            {requests.map((request) => (
              <li key={request.id} className="rounded border p-3 text-sm">
                <p>
                  <span className="font-semibold">{request.aquarium.name}</span>
                  <span className="mx-2 rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                    {request.field_name}
                  </span>
                  <span className="text-xs text-slate-400">
                    by {request.user.name} / {request.created_at?.slice(0, 10)}
                  </span>
                </p>
                <p className="mt-1 text-slate-700">{request.content}</p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => handleCr(request.id, 'approved')}
                    className="rounded bg-emerald-600 px-3 py-1 text-xs text-white hover:bg-emerald-700"
                  >
                    承認（内容を確認して反映済み）
                  </button>
                  <button
                    onClick={() => handleCr(request.id, 'rejected')}
                    className="rounded bg-slate-400 px-3 py-1 text-xs text-white hover:bg-slate-500"
                  >
                    却下
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
