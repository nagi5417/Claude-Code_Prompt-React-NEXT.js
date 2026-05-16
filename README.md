# Claude Code / Codex プロンプト集 — Next.js 15 テンプレート

Next.js 15 App Router + TypeScript strict + Prisma ORM + Tailwind CSS プロジェクト用の AI コーディング設定テンプレートです。

Claude Code 互換の `.claude/*` は維持しつつ、Codex の能力を最大限使うために `AGENTS.md`, `.agents/skills`, `.codex/*` を追加しています。

## セットアップ

```bash
# リポジトリをクローン
git clone https://github.com/nagi5417/Claude-Code_Prompt-React-NEXT.js.git
cd Claude-Code_Prompt-React-NEXT.js

# 依存関係インストール
pnpm install

# Claude Code を起動
claude

# Codex を起動
codex
```

## ディレクトリ構成

```
AGENTS.md                       # Codex 専用の一次プロンプト
CLAUDE.md                       # Claude Code 専用の一次プロンプト
.agents/
└── skills/                     # Codex 用スキル（$requirements など）
.codex/
├── agents/                     # Codex custom agents（4件）
│   ├── code-reviewer.toml
│   ├── test-engineer.toml
│   ├── auditor.toml
│   └── design-to-code.toml
├── hooks/                      # Codex hooks 用スクリプト
├── hooks.json                  # Codex hooks 設定
└── rules/
    └── default.rules           # Codex rules
.claude/
├── skills/                    # スラッシュコマンド＆自動スキル（14件）
│   ├── requirements/
│   ├── commit/
│   ├── generate-component/
│   ├── generate-api-route/
│   ├── generate-test/
│   ├── generate-e2e/
│   ├── generate-story/
│   ├── generate-types/
│   ├── generate-migration/
│   ├── code-review/
│   ├── investigate/
│   ├── plan/
│   ├── refactor/
│   └── create-pr/
├── agents/                    # 専門エージェント（4件）
│   ├── code-reviewer.md
│   ├── test-engineer.md
│   ├── auditor.md
│   └── design-to-code.md
├── rules/                     # パスベース自動ルール（4件）
│   ├── shared.md
│   ├── frontend.md
│   ├── backend.md
│   └── testing.md
├── hooks/                     # フック用スクリプト
│   └── format-and-lint.sh
└── settings.json              # 権限・フック設定
docs/ai/
├── common-rules.md             # Claude Code / Codex 共通ルール
└── codex-guide.md              # Codex 運用ガイド
```

## Codex の使い方

Codex では `AGENTS.md` が一次プロンプトです。Claude Code 用の `.claude/*` とは分けて、探索優先、差分保護、検証ループ、サブエージェント利用方針を Codex 向けに最適化しています。

| 用途 | Codex | Claude Code |
| --- | --- | --- |
| 一次プロンプト | `AGENTS.md` | `CLAUDE.md` |
| スキル | `.agents/skills/*` | `.claude/skills/*` |
| 呼び出し例 | `$plan ユーザー認証` | `/plan ユーザー認証` |
| エージェント | `.codex/agents/*.toml` | `.claude/agents/*.md` |
| hooks / rules | `.codex/hooks.json`, `.codex/rules/default.rules` | `.claude/settings.json` |

Codex の詳細な運用方法は [docs/ai/codex-guide.md](docs/ai/codex-guide.md) を参照してください。

## デザイン連携

このテンプレートは **Claude Design 主軸・Figma 併存** の構成です。`design-to-code` エージェントが下記3パターンに対応します。

- **Claude Design 起点（推奨）**: `claude.ai/design` で生成 → Export メニューの「Send to Claude Code」で handoff bundle を Claude Code に送信 → 実装。Claude Code → Claude Design の逆方向自動連携は 2026-05 時点で未対応。Claude Design は Pro / Max / Team / Enterprise プラン必須
- **Figma URL 起点**: Figma の URL を貼り付け → `mcp__claude_ai_Figma__*` ツール群でデザインコンテキスト・トークン・スクリーンショットを取得 → 実装
- **デザインなし起点**: UI 要件から `claude.ai/design` に貼り付け可能なプロンプトを作成。`/requirements` でも同等のプロンプトを `docs/design-prompts/` に出力可能

Codex では Figma URL、スクリーンショット、handoff 仕様をチャットに渡し、`design-to-code` custom agent で Next.js / Tailwind / shadcn/ui の実装へ変換します。

## スキル一覧

Claude Code ではスラッシュコマンド、Codex では `$skill-name` 形式で呼び出します。

### コード生成

| Claude Code | Codex | 説明 | 例 |
| --- | --- | --- | --- |
| `/generate-component` | `$generate-component` | React コンポーネント一式を生成 | `$generate-component Button` |
| `/generate-api-route` | `$generate-api-route` | REST API ルートハンドラを生成 | `$generate-api-route users` |
| `/generate-types` | `$generate-types` | ドメインの型定義を生成 | `$generate-types user` |
| `/generate-migration` | `$generate-migration` | Prisma マイグレーションを生成 | `$generate-migration add-user-avatar` |
| `/generate-story` | `$generate-story` | Storybook ストーリーを生成 | `$generate-story src/components/Button/index.tsx` |

### テスト生成

| Claude Code | Codex | 説明 | 例 |
| --- | --- | --- | --- |
| `/generate-test` | `$generate-test` | ユニットテストを生成 | `$generate-test src/components/Button/index.tsx` |
| `/generate-e2e` | `$generate-e2e` | Playwright E2E テストを生成 | `$generate-e2e auth-flow` |

### 分析

| Claude Code | Codex | 説明 | 例 |
| --- | --- | --- | --- |
| `/requirements` | `$requirements` | 要件定義書とデザイン生成用プロンプトを生成 | `$requirements ユーザープロフィール編集` |
| `/code-review` | `$code-review` | ブランチ差分のコードレビュー | `$code-review` |
| `/investigate` | `$investigate` | 要件調査と方針策定 | `$investigate ユーザー認証の実装` |
| `/plan` | `$plan` | 実装計画の策定（`tasks/<date>_<slug>.md` も自動生成） | `$plan ユーザー認証の実装` |
| `/refactor` | `$refactor` | リファクタリング | `$refactor src/lib/api-client.ts` |

### Git 操作

| Claude Code | Codex | 説明 | 例 |
| --- | --- | --- | --- |
| `/commit` | `$commit` | Conventional Commits でコミット | `$commit` |
| `/create-pr` | `$create-pr` | GitHub PR を作成 | `$create-pr` |

## エージェント一覧

Claude Code と Codex のどちらでも、必要に応じて専門エージェントへ委任できます。Codex では `.codex/agents/*.toml` を使います。

| エージェント   | 役割                                       | モデル | 呼び出し例                                                                   |
| -------------- | ------------------------------------------ | ------ | ---------------------------------------------------------------------------- |
| test-engineer  | テスト作成・修正                           | sonnet | 「テストを書いて」                                                           |
| auditor        | セキュリティ/パフォーマンス/a11y 監査      | sonnet | 「セキュリティチェックして」                                                 |
| design-to-code | Claude Design / Figma → コンポーネント変換 | sonnet | 「Claude Design の handoff bundle / Figma URL からコンポーネントを生成して」 |
| code-reviewer  | コードレビュー（読み取り専用）             | opus   | 「レビューして」                                                             |

## ルール（自動適用）

編集するファイルのパスに応じて、対応するルールが自動で読み込まれます。

| ルール        | 適用対象                                                      |
| ------------- | ------------------------------------------------------------- |
| `shared.md`   | 全ファイル共通（TypeScript strict、インポート順序、Git 規約） |
| `frontend.md` | `src/components/**`, `app/**/*.tsx`, `hooks/**`               |
| `backend.md`  | `app/api/**`, `lib/db/**`, `middleware.ts`                    |
| `testing.md`  | `**/*.test.ts(x)`, `**/*.spec.ts`, `tests/**`                 |

## 自動化（Hooks）

Claude Code は `.claude/settings.json`、Codex は `.codex/hooks.json` と `.codex/rules/default.rules` で自動化と安全制御を行います。

| タイミング         | 処理                                             |
| ------------------ | ------------------------------------------------ |
| ファイル編集後     | Prettier + ESLint 自動実行                       |
| ファイル書き込み前 | `.env`, `package-lock.json` への書き込みブロック |
| Git push 前        | main/master への直接 push ブロック               |
| セッション終了時   | `npx tsc --noEmit` 型チェック                    |

Codex 側は `package.json` が存在する場合に、編集後の Prettier / ESLint と Stop 時の `npx tsc --noEmit` を実行します。テンプレートだけの状態で `package.json` が無い場合は、これらのコード系検証をスキップします。

## タスク管理

`/plan <slug>` または `$plan <slug>` 実行時に、設計判断・リスク・見積を `docs/plan/<slug>.md` に出力するのと併せて、**変更対象ファイルをチェックボックス列挙したタスクファイル** `tasks/<YYYYMMDD>_<feature-slug>.md` を自動生成します。

- `tasks/TEMPLATE.md` がコピペ用テンプレート（実運用ファイルではない）
- `/generate-*` / `$generate-*` / `/refactor` / `$refactor` 各スキルは、生成完了時に該当 tasks ファイルの対象ファイル行を `[x]` に更新
- 詳細仕様は [.claude/skills/plan/references/task-file-template.md](.claude/skills/plan/references/task-file-template.md) を参照
- コミット前にタスクファイルの全項目が `[x]` か確認する運用（将来的に hook 化検討）

これにより、複数機能を並行開発しているときも、`tasks/` ディレクトリを見るだけでどこまで進んでいるかが分かります。

## カスタマイズ

### 個人設定

`.claude/settings.local.json` に個人固有の設定を追加できます（Git 管理外）。

```jsonc
{
  "permissions": {
    "allow": ["Bash(docker compose:*)"],
  },
}
```

### ローカルスキル

`.claude/skills/` にスキルフォルダを追加すると、自分だけのスラッシュコマンドを作れます。

## 開発ワークフロー

```
0. 要件       /requirements または $requirements ユーザープロフィール編集機能
              → docs/requirements/ と docs/design-prompts/ を生成
1. 調査       /investigate または $investigate ユーザープロフィール編集機能
2. 計画       /plan または $plan ユーザープロフィール編集機能
              → docs/plan/ と tasks/<date>_<slug>.md を自動生成
3. 実装       AI に直接依頼、または /generate-component / $generate-component
              → generate-* が完了時にタスクファイルのチェックを更新
4. テスト     /generate-test または $generate-test
5. レビュー   /code-review または $code-review
6. コミット   /commit または $commit
7. PR 作成    /create-pr または $create-pr
```

## スキル連携フロー

要件定義からリリースまでのスキルは下記の順で連携します。Claude Code は `/skill`、Codex は `$skill` で同じ流れを使います。

```
/requirements または $requirements
   │ → docs/requirements/<date>_<slug>.md
   │ → docs/design-prompts/<date>_<slug>.md（claude.ai/design に貼り付け）
   ▼
claude.ai/design or Figma（デザイン生成）
   │ → handoff 仕様 or Figma URL
   ▼
/investigate または $investigate
   │ → docs/investigate/<slug>.md（技術調査・方針）
   ▼
/plan または $plan
   │ → docs/plan/<slug>.md（設計判断・リスク・見積）
   │ → tasks/<date>_<slug>.md（変更ファイルのチェックリスト）
   ▼
/generate-* または $generate-* （component, api-route, test, e2e, story, types, migration, refactor）
   │ → 実装 + tasks の該当行を [x] に更新
   ▼
/code-review → /commit → /create-pr
$code-review → $commit → $create-pr
```

詳細は [docs/dev-workflow.md](docs/dev-workflow.md) を参照してください。
