import Link from 'next/link';
import type { Aquarium } from '../lib/types';

export default function AquariumCard({ aquarium }: { aquarium: Aquarium }) {
  return (
    <Link href={`/aquariums/${aquarium.id}`}>
      <a className="block overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-md">
        <div className="flex h-32 items-center justify-center bg-sky-100 text-5xl">
          {aquarium.image_url ? (
            // 外部画像はモック段階のため img タグで簡易表示
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={aquarium.image_url}
              alt={aquarium.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <span>🐠</span>
          )}
        </div>
        <div className="p-4">
          <div className="mb-1 flex items-center justify-between">
            <h2 className="font-bold text-slate-800">{aquarium.name}</h2>
            {aquarium.is_jaza_member && (
              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-xs text-emerald-700">
                JAZA
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">{aquarium.prefecture}</p>
          <p className="mt-1 line-clamp-2 text-sm text-slate-600">
            {aquarium.description}
          </p>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-amber-500">
              ★ {aquarium.average_rating ?? '-'}{' '}
              <span className="text-xs text-slate-400">
                ({aquarium.review_count ?? 0}件)
              </span>
            </span>
            {aquarium.admission_fee_adult != null && (
              <span className="text-slate-600">
                大人 ¥{aquarium.admission_fee_adult.toLocaleString()}
              </span>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {aquarium.tags?.map((tag) => (
              <span
                key={tag.id}
                className="rounded-full bg-sky-50 px-2 py-0.5 text-xs text-sky-700"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      </a>
    </Link>
  );
}
