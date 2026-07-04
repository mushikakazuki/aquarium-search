import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { useAuth } from '../lib/auth';
import {
  CREATE_REVIEW_MUTATION,
  DELETE_REVIEW_MUTATION,
  UPDATE_REVIEW_MUTATION,
} from '../lib/queries';
import type { Review } from '../lib/types';

type Props = {
  aquariumId: string;
  reviews: Review[];
  onChanged: () => void;
};

export default function ReviewSection({ aquariumId, reviews, onChanged }: Props) {
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const [createReview, { loading: creating }] = useMutation(CREATE_REVIEW_MUTATION);
  const [updateReview] = useMutation(UPDATE_REVIEW_MUTATION);
  const [deleteReview] = useMutation(DELETE_REVIEW_MUTATION);

  const submit = async () => {
    setError('');
    try {
      if (editingId) {
        await updateReview({ variables: { id: editingId, rating, comment } });
      } else {
        await createReview({
          variables: { aquarium_id: aquariumId, rating, comment },
        });
      }
      setComment('');
      setRating(5);
      setEditingId(null);
      onChanged();
    } catch (e) {
      setError(e instanceof Error ? e.message : '投稿に失敗しました');
    }
  };

  const remove = async (id: string) => {
    if (!confirm('このレビューを削除しますか？')) return;
    try {
      await deleteReview({ variables: { id } });
      onChanged();
    } catch (e) {
      setError(e instanceof Error ? e.message : '削除に失敗しました');
    }
  };

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-lg font-bold text-slate-800">
        口コミ・レビュー（{reviews.length}件）
      </h2>

      {user ? (
        <div className="mb-4 rounded border bg-white p-4">
          <div className="mb-2 flex items-center gap-2">
            <label className="text-sm text-slate-600">評価:</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="rounded border px-2 py-1"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {'★'.repeat(n)}
                </option>
              ))}
            </select>
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="感想を書いてください（1000文字まで）"
            className="w-full rounded border p-2 text-sm"
            rows={3}
          />
          {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
          <div className="mt-2 flex gap-2">
            <button
              onClick={submit}
              disabled={creating}
              className="rounded bg-sky-600 px-4 py-1.5 text-sm text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {editingId ? '更新する' : '投稿する'}
            </button>
            {editingId && (
              <button
                onClick={() => {
                  setEditingId(null);
                  setComment('');
                  setRating(5);
                }}
                className="rounded border px-4 py-1.5 text-sm"
              >
                キャンセル
              </button>
            )}
          </div>
        </div>
      ) : (
        <p className="mb-4 text-sm text-slate-500">
          レビューを投稿するにはログインしてください。
        </p>
      )}

      <ul className="space-y-3">
        {reviews.map((review) => (
          <li key={review.id} className="rounded border bg-white p-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-amber-500">{'★'.repeat(review.rating)}</span>
                <span className="ml-2 text-sm font-semibold text-slate-700">
                  {review.user.name}
                </span>
                <span className="ml-2 text-xs text-slate-400">
                  {review.created_at?.slice(0, 10)}
                </span>
              </div>
              {user && (user.id === review.user.id || user.is_admin) && (
                <div className="flex gap-2 text-xs">
                  {user.id === review.user.id && (
                    <button
                      onClick={() => {
                        setEditingId(review.id);
                        setRating(review.rating);
                        setComment(review.comment ?? '');
                      }}
                      className="text-sky-600 hover:underline"
                    >
                      編集
                    </button>
                  )}
                  <button
                    onClick={() => remove(review.id)}
                    className="text-red-600 hover:underline"
                  >
                    削除
                  </button>
                </div>
              )}
            </div>
            {review.comment && (
              <p className="mt-1 text-sm text-slate-600">{review.comment}</p>
            )}
          </li>
        ))}
        {reviews.length === 0 && (
          <li className="text-sm text-slate-500">まだレビューはありません。</li>
        )}
      </ul>
    </section>
  );
}
