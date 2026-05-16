# Codex 専用プロンプト

> 応答言語: 日本語
> コメント、コミットメッセージ、ドキュメントも日本語で記述すること

このリポジトリでは、`AGENTS.md` を Codex の一次プロンプトとして扱います。Claude Code 用の `CLAUDE.md` / `.claude/*` とは分けて、Codex の探索・編集・検証・サブエージェント実行に最適化します。

## Codex の作業原則

- 実装前に、関連ファイル・設定・既存規約を `rg` / `rg --files` で確認する。
- 既存の変更はユーザーの作業として扱い、明示的な依頼なしに revert しない。
- 変更は最小単位に絞り、既存パターン・既存ヘルパー・既存ディレクトリ構造に合わせる。
- 不明点が API 入出力、認証・認可、エラー形式、DB 整合性に関わる場合は、実装前に確認する。
- 複雑な作業ではサブエージェントを使えるが、書き込み範囲を分け、同じファイルを複数エージェントで編集しない。
- 実装後は lint / 型チェック / テスト / build のうち、変更内容に必要な検証を実行する。
- エラーは最大3回まで自律修正し、それでも解決しない場合はログと原因候補を報告する。

## セッション開始時

- `tasks/todo.md` が存在する場合は確認し、前回の作業状態を把握する。
- `tasks/lessons.md` が存在する場合は確認し、過去の修正指示を反映する。
- 大きなタスクは実装前に短いタスク分解を行う。
- ユーザーから修正指示を受けたら、再発防止パターンを `tasks/lessons.md` に記録する。

## React / Next.js 規約

- Next.js App Router を前提にする。
- Server Components をデフォルトにし、`'use client'` は `useState` / `useEffect` / ブラウザ API / イベントハンドラが必要な時だけ使う。
- App Router の `params` は Promise として扱い、必要に応じて `await` する。
- Server Component から自分の API Route を `fetch` で呼ばず、サーバー側ロジックや Prisma を直接使う。
- 画像は `next/image`、リンクは `next/link` を優先する。
- UI は Tailwind CSS と既存の shadcn/ui 系コンポーネントを優先する。

## TypeScript 規約

- strict mode 前提。`any` は禁止し、必要なら `unknown` と型ガードを使う。
- `enum` より `const object + as const` を優先する。
- 型アサーション `as` は最終手段とし、型ガードやスキーマ検証を優先する。
- 未使用変数は `_` プレフィックスにする。
- default export は禁止。named export を使う。
- 公開関数には JSDoc を付ける。

## API / DB 規約

- API Route Handler は HTTP メソッド別の named export にする。
- リクエストボディは Zod で検証する。
- エラーレスポンスは `{ error: string; details?: unknown; statusCode: number }` を基本形にする。
- Prisma Client はシングルトン経由で利用する。
- 複数テーブル更新は `db.$transaction()` を使う。
- select / include を明示し、不要なフィールドを取得しない。
- 破壊的な DB 操作や migration reset はユーザー承認なしに実行しない。

## テスト / 検証

- ユニットテストは Vitest + React Testing Library を想定する。
- E2E は Playwright を想定する。
- クエリ優先度は `getByRole` > `getByLabelText` > `getByText` > `getByTestId`。
- 外部 API は msw または `vi.mock()` でモックする。
- 変更内容に応じて次を実行する。
  - 型のみ: `npx tsc --noEmit`
  - UI / ロジック: `pnpm lint`, `pnpm test`
  - Next.js 挙動: `pnpm build`
  - E2E 変更: `pnpm test:e2e`
- `package.json` がないテンプレート状態では、Markdown / JSON / TOML / 参照整合性の検証を優先する。

## Git / 安全操作

- Conventional Commits を使い、メッセージは日本語にする。
- main / master へ直接 push しない。
- `.env*`, `secrets/**`, `.git/**`, `node_modules/**` は編集しない。
- `rm -rf`, `git reset --hard`, `git checkout --`, `prisma migrate reset` などの破壊的操作はユーザー承認が必要。

## 参照ドキュメント

- 共通ルール: `docs/ai/common-rules.md`
- Codex 運用ガイド: `docs/ai/codex-guide.md`
- Claude Code 用プロンプト: `CLAUDE.md`
- ソース配下補足: `src/CLAUDE.md`
- テスト補足: `tests/CLAUDE.md`
