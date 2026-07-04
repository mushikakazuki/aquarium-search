# aquarium-search

水族館検索アプリ。ゲストでも水族館一覧・詳細・レビューを閲覧でき、管理者のみ登録・更新・削除が可能。

## 技術スタック

| レイヤー | 技術 |
|---|---|
| フロントエンド | Next.js 12 (Pages Router) / TypeScript / TailwindCSS |
| バックエンド | Laravel 11 / PHP 8.3 |
| API | GraphQL (Lighthouse) |
| DB | MySQL 8.0 |
| インフラ | Docker / Nginx / Cloudflare Pages (フロント) |

## ディレクトリ構成

```
aquarium-search/
├── frontend/          # Next.js 12 アプリ（初回 make up で自動生成）
├── backend/           # Laravel 11 アプリ（初回 make up で自動生成）
├── docker/
│   ├── mysql/my.cnf
│   └── nginx/default.conf
├── docker-compose.yml
├── Makefile
└── .env.example
```

## 開発環境セットアップ

```bash
cp .env.example .env
make up        # 初回は Next.js / Laravel の自動インストールが走るため数分かかる
make logs      # 起動ログ確認
```

初回起動時に `frontend/` と `backend/` 以下にプロジェクトが自動展開される。

## アクセス先

| URL | 説明 |
|---|---|
| http://localhost | Next.js フロントエンド |
| http://localhost/graphql | GraphQL エンドポイント (Lighthouse) |
| http://localhost:3000 | Next.js 直接アクセス |
| http://localhost:3306 | MySQL |

## よく使うコマンド

すべてのコマンドは `make` 経由で実行する。コンテナに直接 `docker compose exec` しない。

```bash
make up                # コンテナ起動
make down              # コンテナ停止
make logs              # ログ監視
make ps                # コンテナ状態確認
make build             # イメージ再ビルド（--no-cache）

make shell-frontend    # フロントコンテナに入る
make shell-backend     # バックエンドコンテナに入る
make shell-mysql       # MySQL CLI

make migrate           # マイグレーション実行
make fresh             # DB リセット＋シード
make tinker            # Laravel tinker

make test-backend      # php artisan test
make test-frontend     # npm test
make lint              # ESLint
make cache-clear       # Laravel キャッシュクリア
```

## コーディング規約

### フロントエンド (Next.js 12)
- Pages Router を使用（App Router は使わない）
- コンポーネントは `components/` 以下に配置
- ページは `pages/` 以下
- GraphQL クライアントは Apollo Client (`@apollo/client`)
- `NEXT_PUBLIC_GRAPHQL_URL` 環境変数でバックエンド GraphQL URL を参照
- スタイルは TailwindCSS のみ（CSS Modules / styled-components は使わない）

### バックエンド (Laravel 11)
- GraphQL スキーマは `backend/graphql/schema.graphql` で管理
- Lighthouse のディレクティブ (`@guard`, `@paginate`, `@create` 等) を積極的に活用する
- モデルは `app/Models/`、GraphQL Mutation ロジックは Mutation クラスに分離
- 認証は Laravel Sanctum (API トークン)
- DB マイグレーションは必ず Seeder とセットで作成する

### GraphQL
- クエリ/ミューテーション追加時は `backend/graphql/schema.graphql` を先に更新する
- N+1 問題を防ぐため `@with` / `@load` ディレクティブを使用する
- ページネーションは `@paginate` を使用（デフォルト 20 件）

## 環境変数

`.env.example` をコピーして `.env` を作成する。`.env` は Git 管理外。

主要変数：
- `DB_DATABASE` / `DB_USERNAME` / `DB_PASSWORD` — MySQL 接続情報
- `NEXT_PUBLIC_GRAPHQL_URL` — フロントから見た GraphQL URL（デフォルト: `http://localhost/graphql`）
- `NGINX_PORT` / `FRONTEND_PORT` / `DB_PORT` — ポート変更が必要な場合

## Git / ブランチ運用

### ブランチ戦略

| ブランチ | 用途 |
|---|---|
| `main` | 本番リリース済みコード。直接コミット・プッシュ禁止 |
| `develop` | 開発統合ブランチ。各機能はここにマージ |
| `feature/*` | 新機能開発（例: `feature/aquarium-list`） |
| `fix/*` | 通常のバグ修正（例: `fix/pagination-count`） |
| `hotfix/*` | 緊急修正。`main` から分岐し、`main` と `develop` 両方にマージ |

### コミットメッセージ規約

```
<type>: <概要（日本語可）>
```

| type | 用途 |
|---|---|
| `feat` | 新機能追加 |
| `fix` | バグ修正 |
| `chore` | ビルド設定・依存関係更新 |
| `refactor` | 動作を変えないコード整理 |
| `test` | テストの追加・修正 |
| `docs` | ドキュメント変更 |

例: `feat: 水族館一覧のページネーション実装`

### プッシュルール

- `main` / `develop` へのプッシュは必ずユーザーに確認してから行う
- PR なしで `main` へ直接マージしない
- コミット前に `.env` 等の機密ファイルが含まれていないか確認する

## 権限・認可モデル

| 操作 | ゲスト | 一般ユーザー | 管理者 |
|---|:---:|:---:|:---:|
| 水族館一覧・詳細閲覧 | ✓ | ✓ | ✓ |
| レビュー閲覧 | ✓ | ✓ | ✓ |
| レビュー投稿・編集・削除 | — | ✓（自分のみ） | ✓（全件） |
| 情報修正依頼の送信 | — | ✓ | ✓ |
| お気に入り / Visited 登録 | — | ✓ | ✓ |
| 水族館の登録・更新・削除 | — | — | ✓ |
| 修正依頼の承認・反映 | — | — | ✓ |
| 問題のあるレビューの削除 | — | — | ✓ |

### 実装方針
- 認証は Laravel Sanctum（API トークン）
- 管理者判定は `users.is_admin = true`（GraphQL では `@can` / `@guard` ディレクティブで保護）
- ゲストアクセスは認証不要だが、書き込み系ミューテーションはすべて `@guard` を付与する
- フロント側でも権限に応じた UI 表示切り替えを行うが、**認可の最終判断は必ずバックエンドで行う**

## デプロイ

- フロントエンド → Cloudflare Pages (`@cloudflare/next-on-pages`)
- バックエンド → 別途サーバー or Cloudflare Workers（未設定）

## 注意事項

- `backend/vendor/` は Docker の名前付きボリューム管理。ホスト側には表示されない
- `frontend/node_modules/` も同様に名前付きボリューム管理
- コンテナを削除してボリュームも消したい場合は `docker compose down -v`
- MySQL の文字コードは `utf8mb4`、タイムゾーンは JST (`+09:00`)
- APIキー・トークン・シークレット等の機密情報は.envで管理するようにする。もしenv以外に記載されている場合は、コミットをせず修正を促す
- ユーザーからの指示がない限り、勝手にコミット・プッシュを行わない
- 個人情報等につながる情報も記載を絶対にしない
- main / develop へのプッシュ前に必ず確認を求める    