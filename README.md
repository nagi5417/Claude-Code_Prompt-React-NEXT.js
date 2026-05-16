# Claude Code プロンプト集 — Next.js 15 テンプレート

Next.js 15 App Router + TypeScript strict + Prisma ORM + Tailwind CSS プロジェクト用の Claude Code 設定テンプレート。

## セットアップ

```bash
# リポジトリをクローン
git clone https://github.com/nagi5417/Claude-Code_Prompt-React-NEXT.js.git
cd Claude-Code_Prompt-React-NEXT.js

# 依存関係インストール
pnpm install

# Claude Code を起動
claude
```

## ディレクトリ構成

```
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
```

## デザイン連携

このテンプレートは **Claude Design 主軸・Figma 併存** の構成です。`design-to-code` エージェントが下記3パターンに対応します。

- **Claude Design 起点（推奨）**: `claude.ai/design` で生成 → Export メニューの「Send to Claude Code」で handoff bundle を Claude Code に送信 → 実装。Claude Code → Claude Design の逆方向自動連携は 2026-05 時点で未対応。Claude Design は Pro / Max / Team / Enterprise プラン必須
- **Figma URL 起点**: Figma の URL を貼り付け → `mcp__claude_ai_Figma__*` ツール群でデザインコンテキスト・トークン・スクリーンショットを取得 → 実装
- **デザインなし起点**: UI 要件から `claude.ai/design` に貼り付け可能なプロンプトを作成。`/requirements` でも同等のプロンプトを `docs/design-prompts/` に出力可能

## スキル一覧

スラッシュコマンドで呼び出せます。Claude が状況を判断して自動で使うこともあります。

### コード生成

| コマンド              | 説明                           | 例                                                |
| --------------------- | ------------------------------ | ------------------------------------------------- |
| `/generate-component` | React コンポーネント一式を生成 | `/generate-component Button`                      |
| `/generate-api-route` | REST API ルートハンドラを生成  | `/generate-api-route users`                       |
| `/generate-types`     | ドメインの型定義を生成         | `/generate-types user`                            |
| `/generate-migration` | Prisma マイグレーションを生成  | `/generate-migration add-user-avatar`             |
| `/generate-story`     | Storybook ストーリーを生成     | `/generate-story src/components/Button/index.tsx` |

### テスト生成

| コマンド         | 説明                        | 例                                               |
| ---------------- | --------------------------- | ------------------------------------------------ |
| `/generate-test` | ユニットテストを生成        | `/generate-test src/components/Button/index.tsx` |
| `/generate-e2e`  | Playwright E2E テストを生成 | `/generate-e2e auth-flow`                        |

### 分析

| コマンド        | 説明                                                  | 例                                       |
| --------------- | ----------------------------------------------------- | ---------------------------------------- |
| `/requirements` | 要件定義書と Claude Design 用プロンプトを生成         | `/requirements ユーザープロフィール編集` |
| `/code-review`  | ブランチ差分のコードレビュー                          | `/code-review`                           |
| `/investigate`  | 要件調査と方針策定                                    | `/investigate ユーザー認証の実装`        |
| `/plan`         | 実装計画の策定（`tasks/<date>_<slug>.md` も自動生成） | `/plan ユーザー認証の実装`               |
| `/refactor`     | リファクタリング                                      | `/refactor src/lib/api-client.ts`        |

### Git 操作

| コマンド     | 説明                            | 例           |
| ------------ | ------------------------------- | ------------ |
| `/commit`    | Conventional Commits でコミット | `/commit`    |
| `/create-pr` | GitHub PR を作成                | `/create-pr` |

## エージェント一覧

Claude が必要に応じて自動委任します。手動で指示することもできます。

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

`settings.json` で以下が自動実行されます。

| タイミング         | 処理                                             |
| ------------------ | ------------------------------------------------ |
| ファイル編集後     | Prettier + ESLint 自動実行                       |
| ファイル書き込み前 | `.env`, `package-lock.json` への書き込みブロック |
| Git push 前        | main/master への直接 push ブロック               |
| セッション終了時   | `npx tsc --noEmit` 型チェック                    |

## タスク管理

`/plan <slug>` 実行時に、設計判断・リスク・見積を `docs/plan/<slug>.md` に出力するのと併せて、**変更対象ファイルをチェックボックス列挙したタスクファイル** `tasks/<YYYYMMDD>_<feature-slug>.md` を自動生成します。

- `tasks/TEMPLATE.md` がコピペ用テンプレート（実運用ファイルではない）
- `/generate-*` / `/refactor` 各スキルは、生成完了時に該当 tasks ファイルの対象ファイル行を `[x]` に更新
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
0. 要件       /requirements ユーザープロフィール編集機能
              → docs/requirements/ と docs/design-prompts/ を生成
1. 調査       /investigate ユーザープロフィール編集機能
2. 計画       /plan ユーザープロフィール編集機能
              → docs/plan/ と tasks/<date>_<slug>.md を自動生成
3. 実装       Claude に直接依頼、または /generate-component / /generate-api-route
              → generate-* が完了時にタスクファイルのチェックを更新
4. テスト     /generate-test と /generate-e2e
5. レビュー   /code-review
6. コミット   /commit
7. PR 作成    /create-pr
```

## スキル連携フロー

要件定義からリリースまでのスキルは下記の順で連携します。各ステップの成果物は次のステップの入力になります。

```
/requirements
   │ → docs/requirements/<date>_<slug>.md
   │ → docs/design-prompts/<date>_<slug>.md（claude.ai/design に貼り付け）
   ▼
claude.ai/design or Figma（デザイン生成）
   │ → Send to Claude Code or Figma URL
   ▼
/investigate
   │ → docs/investigate/<slug>.md（技術調査・方針）
   ▼
/plan
   │ → docs/plan/<slug>.md（設計判断・リスク・見積）
   │ → tasks/<date>_<slug>.md（変更ファイルのチェックリスト）
   ▼
/generate-* （component, api-route, test, e2e, story, types, migration, refactor）
   │ → 実装 + tasks の該当行を [x] に更新
   ▼
/code-review → /commit → /create-pr
```

詳細は [docs/dev-workflow.md](docs/dev-workflow.md) を参照してください。
