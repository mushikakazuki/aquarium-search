import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useMutation } from '@apollo/client';
import { LOGIN_MUTATION } from '../lib/queries';
import { useAuth } from '../lib/auth';

export default function Login() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [login, { loading }] = useMutation(LOGIN_MUTATION);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await login({ variables: { email, password } });
      setAuth(data.login.token, data.login.user);
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ログインに失敗しました');
    }
  };

  return (
    <>
      <Head>
        <title>ログイン | 水族館サーチ</title>
      </Head>
      <form
        onSubmit={submit}
        className="mx-auto mt-8 max-w-sm rounded-lg border bg-white p-6"
      >
        <h1 className="mb-4 text-lg font-bold">ログイン</h1>
        <label className="mb-1 block text-sm text-slate-600">メールアドレス</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mb-3 w-full rounded border px-3 py-2 text-sm"
        />
        <label className="mb-1 block text-sm text-slate-600">パスワード</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="mb-4 w-full rounded border px-3 py-2 text-sm"
        />
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-sky-600 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
        >
          ログイン
        </button>
        <p className="mt-3 text-xs text-slate-500">
          開発用: admin@example.com / password（管理者）
        </p>
      </form>
    </>
  );
}
