# AI 共通ルール

Claude Code と Codex の両方で守る最低限の共通ルールです。ツール固有の最適化は `CLAUDE.md` と `AGENTS.md` に分けます。

## 言語と説明

- 応答、コメント、コミットメッセージ、ドキュメントは日本語で書く。
- ユーザーは React / Next.js 学習中のため、複雑な実装では理由を簡潔に説明する。
- 初心者向けに説明するが、ベストプラクティスは落とさない。

## TypeScript

- strict mode 前提。
- `any` は禁止し、必要なら `unknown` と型ガードを使う。
- default export は禁止し、named export を使う。
- `enum` より `const object + as const` を優先する。
- 型アサーション `as` は最終手段にする。
- 未使用変数は `_` プレフィックスにする。

## Next.js / React

- App Router を前提にする。
- Server Components をデフォルトにする。
- `useState` / `useEffect` / ブラウザ API / イベントハンドラが必要な場合のみ `'use client'` を使う。
- Server Component から自分の API Route を `fetch` で呼ばない。
- App Router の `params` は Promise として扱う。

## タスク管理

- `tasks/todo.md` が存在する場合は、作業開始時に確認する。
- `tasks/lessons.md` が存在する場合は、過去の修正指示を確認する。
- 大きなタスクはチェックリストに分解する。
- ユーザーから修正指示を受けた場合は、再発防止として `tasks/lessons.md` に記録する。

## 検証

- 完了前に、変更内容に必要な検証を実行する。
- 型変更: `npx tsc --noEmit`
- 実装変更: `pnpm lint` / `pnpm test`
- Next.js 全体影響: `pnpm build`
- E2E 影響: `pnpm test:e2e`
- `package.json` がない場合は、実行できない検証を明記し、Markdown / JSON / TOML などの構文検証を行う。

## Git

- Conventional Commits を使う。
- コミットメッセージは日本語で書く。
- main / master ブランチへ直接 push しない。
- 1コミット1論理変更を基本にする。
