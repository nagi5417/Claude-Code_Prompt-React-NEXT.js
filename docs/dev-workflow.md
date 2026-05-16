# React + Next.js アプリ開発ワークフロー

要件定義からデザイン生成、フロントエンド実装、バックエンド開発、テスト、リリースまでの全体フローを解説します。Claude Code と Codex の両対応構成です。

---

## 目次

1. [開発フロー全体像](#1-開発フロー全体像)
2. [全体スキル連携フロー](#全体スキル連携フロー)
3. [Codex 推奨フロー](#codex-推奨フロー)
4. [フェーズ0: 環境セットアップ](#フェーズ0-環境セットアップ)
5. [フェーズ1: リポジトリ準備](#フェーズ1-リポジトリ準備)
6. [フェーズ1.5: 要件定義とデザインプロンプト生成（/requirements）](#フェーズ15-要件定義とデザインプロンプト生成requirements)
7. [フェーズ2: Claude Design or Figma からデザインを読み取る](#フェーズ2-claude-design-or-figma-からデザインを読み取る)
8. [フェーズ2.5: タスクファイル生成（/plan の出力）](#フェーズ25-タスクファイル生成plan-の出力)
9. [フェーズ3: フロントエンド実装](#フェーズ3-フロントエンド実装)
10. [フェーズ4: バックエンド実装](#フェーズ4-バックエンド実装)
11. [フェーズ5: テスト](#フェーズ5-テスト)
12. [フェーズ6: コミット・PR・リリース](#フェーズ6-コミットprリリース)
13. [よくあるエラーと解決策](#よくあるエラーと解決策)
14. [実行コマンド早見表](#実行コマンド早見表)

---

## 1. 開発フロー全体像

```
[要件定義 (/requirements or $requirements)]
      │
      │ docs/requirements/<date>_<slug>.md + docs/design-prompts/<date>_<slug>.md
      ▼
[Claude Design / Figma デザイン]
      │
      │ Claude Design handoff bundle (Send to Claude Code)
      │   or Figma MCP (mcp__claude_ai_Figma__*) でデザイン読み取り
      ▼
[技術調査 (/investigate or $investigate) → 実装計画 (/plan or $plan)]
      │
      │ docs/plan/<slug>.md + tasks/<date>_<slug>.md（変更ファイルのチェックリスト）
      ▼
[フロントエンド実装]
  ├── プロジェクト設定ファイル作成
  ├── 型定義 / ユーティリティ / モックデータ
  ├── UI コンポーネント (shadcn/ui ベース)
  ├── 機能コンポーネント
  ├── ページ (App Router)
  └── pnpm build で動作確認
      │（generate-* が完了時に tasks の該当行を [x] に更新）
      ▼
[バックエンド実装]
  ├── Prisma スキーマ設計
  ├── DB マイグレーション
  ├── API ルートハンドラ (app/api/v1/)
  └── フロントエンドと結合
      │
      ▼
[テスト]
  ├── Vitest ユニットテスト
  └── Playwright E2E テスト
      │
      ▼
[コミット / PR / デプロイ]
```

---

## 全体スキル連携フロー

要件定義からリリースまで、Claude Code / Codex のスキルは下記の順に連携します。Claude Code は `/skill`、Codex は `$skill` で呼び出します。

```
/requirements <feature> または $requirements <feature>
   │  → docs/requirements/<date>_<slug>.md
   │  → docs/design-prompts/<date>_<slug>.md（claude.ai/design に貼り付け）
   ▼
（claude.ai/design or Figma でデザイン生成 → handoff 仕様 or URL 貼り付け）
   │
   ▼
/investigate <slug> または $investigate <slug>
   │  → docs/investigate/<slug>.md（技術調査・方針）
   ▼
/plan <slug> または $plan <slug>
   │  → docs/plan/<slug>.md（設計判断・リスク・見積）
   │  → tasks/<date>_<slug>.md（変更ファイルのチェックリスト）
   ▼
/generate-component, /generate-api-route, /generate-test, ...
$generate-component, $generate-api-route, $generate-test, ...
   │  → 実装＋ tasks/<date>_<slug>.md の該当行を [x] に更新
   ▼
/code-review または $code-review
   │  → 差分レビュー
   ▼
/commit → /create-pr
$commit → $create-pr
   → コミット → PR 作成
```

| ステップ      | Claude Code / Codex                          | 成果物                                          |
| ------------- | -------------------------------------------- | ----------------------------------------------- |
| 要件定義      | `/requirements` / `$requirements`            | `docs/requirements/`, `docs/design-prompts/`    |
| デザイン      | claude.ai/design or Figma                    | handoff bundle / Figma URL                      |
| 技術調査      | `/investigate` / `$investigate`              | `docs/investigate/<slug>.md`                    |
| 実装計画      | `/plan` / `$plan`                            | `docs/plan/<slug>.md`, `tasks/<date>_<slug>.md` |
| 実装          | `/generate-*` / `$generate-*`                | 実装ファイル群 + tasks の該当行 `[x]` 化        |
| レビュー      | `/code-review` / `$code-review`              | 差分指摘                                        |
| コミット / PR | `/commit` / `$commit`, `/create-pr` / `$create-pr` | Conventional Commits / GitHub PR       |

---

## Codex 推奨フロー

Codex では `AGENTS.md` を一次プロンプトとして読み、`.agents/skills` と `.codex/agents` を使います。Claude Code 用の `.claude/*` は互換維持のため残します。

```bash
# プロジェクトルートで Codex を起動
codex
```

1. Codex が `AGENTS.md` を読み、`docs/ai/common-rules.md` と `tasks/lessons.md` を必要に応じて参照する。
2. 要件整理は `$requirements <機能名>`、技術調査は `$investigate <機能名>`、実装計画は `$plan <機能名>` を使う。
3. 実装が大きい場合は `.codex/agents/*.toml` の custom agent に、レビュー・テスト・監査・デザイン変換を分担させる。
4. `.codex/hooks.json` と `.codex/rules/default.rules` で、危険操作や main/master への直接 push を抑止する。
5. 実装後は変更内容に応じて `pnpm lint`、`npx tsc --noEmit`、`pnpm test`、`pnpm build` を実行する。

Codex 固有の詳しい運用は [docs/ai/codex-guide.md](ai/codex-guide.md) を参照してください。

---

## フェーズ0: 環境セットアップ

### 前提条件の確認

```bash
# Node.js バージョン確認（18 以上推奨）
node -v

# pnpm インストール（未インストールの場合）
npm install -g pnpm

# pnpm バージョン確認
pnpm -v

# Git 確認
git -v
```

### エディタ / ツール

| ツール                           | 用途                        |
| -------------------------------- | --------------------------- |
| VS Code / Cursor                 | コードエディタ              |
| Claude Code (`claude` コマンド)  | AI コーディングアシスタント |
| Codex (`codex` コマンド)         | AI コーディングアシスタント |
| Figma (ブラウザ or デスクトップ) | デザイン確認                |

---

## フェーズ1: リポジトリ準備

### 1-1. テンプレートリポジトリのクローン

今回は Claude Code / Codex 両対応の Next.js テンプレートを使用します。

```bash
# テンプレートをクローン
git clone https://github.com/nagi5417/Claude-Code_Prompt-React-NEXT.js

# プロジェクトディレクトリへ移動
cd Claude-Code_Prompt-React-NEXT.js
```

クローン直後のファイル構成:

```
.claude/
├── agents/          # Claude Code 専門サブエージェント定義
├── commands/        # スラッシュコマンド定義
├── hooks/           # ツール実行前後の自動化スクリプト
├── rules/           # パスベースコーディングルール
└── settings.json    # チーム共通設定
CLAUDE.md            # プロジェクト全体の指示
AGENTS.md            # Codex 専用の一次プロンプト
.agents/             # Codex 用スキル
.codex/              # Codex custom agents / hooks / rules
docs/                # ドキュメント
src/                 # ソースコード（空）
tests/               # テスト（空）
```

> **ポイント:** Claude Code は `CLAUDE.md` と `.claude/`、Codex は `AGENTS.md` と `.agents/` / `.codex/` を参照します。共通ルールは `docs/ai/common-rules.md` に分離しています。

### 1-2. Claude Code の起動

```bash
# プロジェクトルートで Claude Code を起動
claude
```

---

## フェーズ1.5: 要件定義とデザインプロンプト生成（/requirements）

実装に入る前に、機能のざっくりした要望から「要件定義書」と「Claude Design 用プロンプト」を同時に生成しておくと、後段の `/investigate` / `/plan` / デザイン生成がぶれません。

```
/requirements ユーザープロフィール編集機能
```

出力は2本立てです:

- `docs/requirements/<YYYYMMDD>_<slug>.md` — 背景・目的、想定ユーザー、機能要件（ユーザーストーリー形式）、非機能要件、受け入れ基準、スコープ外
- `docs/design-prompts/<YYYYMMDD>_<slug>.md` — claude.ai/design に貼り付け可能な完成プロンプト（画面構成、配色方針、レスポンシブ要件、インタラクション仕様）

> **連携の前提:** Claude Code → Claude Design の自動連携は未対応（2026-05 時点）。`docs/design-prompts/...` の内容は **ユーザー自身が claude.ai/design に手動で貼り付ける** 運用です。Claude Design は Pro / Max / Team / Enterprise プラン必須。

次のステップ:

- 技術調査が必要なら `/investigate <slug>` → そのあと `/plan <slug>`
- デザインのドラフトを作るなら `docs/design-prompts/<...>.md` を claude.ai/design に貼り付け → 出来上がりを Send to Claude Code でフェーズ2へ

---

## フェーズ2: Claude Design or Figma からデザインを読み取る

このプロジェクトは Claude Design を主軸に、Figma との併存を前提にしています。下記2系統のどちらでも `design-to-code` エージェントが対応します。

### 2-0. Claude Design からのフロー（推奨）

1. ブラウザで `claude.ai/design` を開き、`docs/design-prompts/<...>.md` のプロンプトを貼り付けてデザインを生成
2. 生成されたデザインの Export メニューから **「Send to Claude Code」** （または Web 版なら「Send to Claude Code Web」）を選択
3. claude.ai/design が貼り付け用コマンドを生成するので、それを Claude Code のチャットに貼る
4. Claude Code は handoff bundle（機械可読仕様 + デザイントークン + レイアウト階層 + アセット参照）を読み取り、プロジェクト規約に変換して実装

プロンプト例:

```
[claude.ai/design が発行した Send to Claude Code コマンド]
この handoff bundle を基に、components/ui のトークンと shadcn/ui を活用して実装してください。
デザインの構造は維持し、生の hex やマジックナンバーはプロジェクトの CSS 変数経由に置き換えてください。
```

> **注意:** Claude Code → Claude Design の逆方向（コードからデザインを生成）の MCP は 2026-05 時点で未提供です。デザイン更新が必要な場合は claude.ai/design 側で再生成し、再度「Send to Claude Code」で送り直してください。Claude Design は Pro / Max / Team / Enterprise プラン必須。

### 2-1. Figma URL からのフロー

Figma Make（AI 生成デザイン）や通常の Figma ファイルから URL を取得します。

```
# Figma Make URL の例
https://www.figma.com/make/kbg4AMu3N4BojuRlDaEmEN/AI日記アプリのUIデザイン

# 通常の Figma URL の例
https://www.figma.com/design/XXXXXX/ファイル名?node-id=1:2
```

Claude Code のチャットに Figma URL を貼り付けて依頼します:

```
[Figma URL]
フロント部分を作成してください。クローンしてきたプロンプトの要件に合わせて修正してください。
デザインの変更は基本的にはしないでください。
```

Claude Code は内部で Figma MCP ツール（`mcp__claude_ai_Figma__*`）を使用してデザインを読み取ります:

- `mcp__claude_ai_Figma__get_design_context` — コンポーネント構造・スタイル・参照コードを取得
- `mcp__claude_ai_Figma__get_variable_defs` — デザイントークンを取得
- `mcp__claude_ai_Figma__get_screenshot` — ビジュアル確認用スクリーンショット取得
- `mcp__claude_ai_Figma__get_metadata` — ファイル情報取得
- `mcp__claude_ai_Figma__get_code_connect_map` — Code Connect マッピング確認

### 2-2. Figma Make → Next.js App Router への変換ポイント

Figma Make は React + Vite + React Router で生成されるため、Next.js App Router への変換が必要です。

| Figma Make (React Router) | Next.js App Router                               |
| ------------------------- | ------------------------------------------------ |
| `useNavigate()`           | `useRouter().push()` from `next/navigation`      |
| `useLocation().pathname`  | `usePathname()` from `next/navigation`           |
| `useParams()`             | `useParams()` from `next/navigation`             |
| `<Outlet />`              | `{children}` props                               |
| `createMemoryRouter`      | ファイルベースルーティング (`app/` ディレクトリ) |
| `<Link to="/path">`       | `<Link href="/path">` from `next/link`           |

**SSR 安全対策（localStorage・DOM 操作時）:**

```typescript
// NG: SSR時にエラーになる
const value = localStorage.getItem('key');

// OK: SSR ガードを追加
const value = typeof window !== 'undefined' ? localStorage.getItem('key') : null;
```

---

## フェーズ2.5: タスクファイル生成（/plan の出力）

`/plan <slug>` 実行時に、設計判断・リスク・見積をまとめた `docs/plan/<slug>.md` に加え、**変更対象ファイルをチェックボックス列挙したタスクファイル** `tasks/<YYYYMMDD>_<feature-slug>.md` が自動生成されます。

### 責務分離

| ファイル                     | 役割                                            |
| ---------------------------- | ----------------------------------------------- |
| `docs/plan/<slug>.md`        | 設計判断・採用したアプローチ・リスク・見積      |
| `tasks/<YYYYMMDD>_<slug>.md` | 変更/作成するファイル一覧と検証コマンドの実行表 |

タスクファイルのテンプレートは `tasks/TEMPLATE.md` を、命名規則・粒度の詳細は `.claude/skills/plan/references/task-file-template.md` を参照してください。

### 例

```markdown
# ユーザープロフィール編集機能

## 変更ファイル

- [ ] src/app/profile/edit/page.tsx
- [ ] src/components/ProfileEditForm/index.tsx
- [ ] src/components/ProfileEditForm/index.test.tsx
- [ ] src/app/api/v1/users/me/route.ts
- [ ] src/types/user.ts
- [ ] prisma/schema.prisma

## 検証

- [ ] pnpm lint
- [ ] npx tsc --noEmit
- [ ] pnpm test

## メモ

- 認可: 本人のみ編集可能（middleware で session.userId と一致確認）
```

### generate-\* との自動連携

`/generate-component`, `/generate-api-route`, `/generate-test`, `/generate-e2e`, `/generate-story`, `/generate-types`, `/generate-migration`, `/refactor` の各スキルは、生成完了時に **該当 tasks ファイルの対象ファイル行を `[x]` に更新** します（対応する tasks ファイルが無い場合はスキップ）。

これにより、複数機能を並行開発しているときも、どこまで進んでいるかが tasks ディレクトリを見るだけで把握できます。

---

## フェーズ3: フロントエンド実装

### 3-1. 作成するファイルの順序

効率よく実装するための推奨順序:

```
1. 設定ファイル群
   ├── package.json         (依存パッケージ定義)
   ├── tsconfig.json        (TypeScript 設定)
   ├── next.config.ts       (Next.js 設定)
   ├── postcss.config.mjs   (Tailwind CSS v4 用)
   ├── vitest.config.ts     (テスト設定)
   └── .prettierrc          (フォーマット設定)

2. スタイル
   └── src/app/globals.css  (Tailwind v4 + CSS 変数テーマ)

3. ユーティリティ・型定義
   ├── src/lib/utils.ts     (cn() 関数)
   ├── src/types/diary.ts   (型定義)
   └── src/data/mockData.ts (モックデータ)

4. クライアント状態管理
   └── src/hooks/useSettingsStore.ts  (zustand)

5. UI コンポーネント (src/components/ui/)
   ├── button.tsx
   ├── card.tsx
   ├── badge.tsx
   ├── skeleton.tsx
   ├── switch.tsx
   ├── separator.tsx
   ├── sonner.tsx           (トースト通知)
   ├── bottom-nav.tsx       (モバイルナビ)
   ├── confirm-dialog.tsx   (確認ダイアログ)
   └── empty-state.tsx      (空状態表示)

6. 機能コンポーネント (src/components/)
   ├── EmotionBadge.tsx
   ├── Sidebar.tsx
   ├── MobileNav.tsx
   └── PageTransition.tsx

7. レイアウト
   └── src/app/layout.tsx

8. ページ (src/app/)
   ├── page.tsx             (ホーム)
   ├── write/page.tsx       (日記を書く)
   ├── analytics/page.tsx   (分析)
   ├── history/page.tsx     (履歴)
   ├── detail/[id]/page.tsx (詳細)
   ├── profile/page.tsx     (プロフィール)
   └── profile/settings/page.tsx 他

9. データベース
   └── prisma/schema.prisma
```

### 3-2. パッケージインストール

`package.json` を作成後:

```bash
# 依存パッケージをインストール
pnpm install
```

> **注意:** `@prisma/client`、`prisma`、`esbuild`、`msw`、`sharp` はネイティブビルドが必要なため、`package.json` の `pnpm.onlyBuiltDependencies` と `.npmrc` への記述が必要です。

```json
// package.json
"pnpm": {
  "onlyBuiltDependencies": [
    "@prisma/client",
    "@prisma/engines",
    "esbuild",
    "msw",
    "prisma",
    "sharp"
  ]
}
```

```
# .npmrc
onlyBuiltDependencies[]=@prisma/client
onlyBuiltDependencies[]=@prisma/engines
onlyBuiltDependencies[]=esbuild
onlyBuiltDependencies[]=msw
onlyBuiltDependencies[]=prisma
onlyBuiltDependencies[]=sharp
```

### 3-3. 開発サーバーの起動

```bash
# Turbopack 使用（高速 HMR）
pnpm dev
```

ブラウザで `http://localhost:3000` を開いて確認。

### 3-4. プロダクションビルドの確認

実装が完了したら必ずビルドを通す:

```bash
pnpm build
```

成功例:

```
Route (app)                              Size     First Load JS
┌ ○ /                                    9.31 kB         160 kB
├ ○ /analytics                            111 kB         261 kB
├ ƒ /detail/[id]                         10.4 kB         170 kB
├ ○ /history                             8.85 kB         168 kB
...
○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

### 3-5. TypeScript 型チェック

```bash
# 型エラーがないか確認（ファイルを生成しない）
npx tsc --noEmit
```

### 3-6. リント・フォーマット

```bash
# ESLint 実行
pnpm lint

# Prettier フォーマット
pnpm format
```

### 3-7. コンポーネント設計の原則

```typescript
// Server Component（デフォルト）: 'use client' なし
// - データフェッチ、静的 UI に使用
export function MyComponent() {
  return <div>...</div>;
}

// Client Component: ファイル先頭に 'use client' を記載
// - useState / useEffect / イベントハンドラ / ブラウザ API を使用する場合のみ
'use client';
import { useState } from 'react';

export function MyInteractiveComponent() {
  const [value, setValue] = useState('');
  return <input value={value} onChange={(e) => setValue(e.target.value)} />;
}
```

**named export を使用（default export 禁止）:**

```typescript
// NG
export default function MyComponent() {}

// OK
export function MyComponent() {}
```

### 3-8. useSearchParams() の Suspense 対応

Next.js 15 では `useSearchParams()` を使うコンポーネントを `<Suspense>` で包む必要があります:

```typescript
'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

// 実際の実装は内部コンポーネントに
function PageInner() {
  const searchParams = useSearchParams();
  // ...
}

// エクスポートは外側のコンポーネント
export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PageInner />
    </Suspense>
  );
}
```

### 3-9. Tailwind CSS v4 のテーマ設定

Tailwind v4 では CSS ファイル内で直接テーマを定義します（`tailwind.config.js` は不要）:

```css
/* src/app/globals.css */
@import 'tailwindcss';

@custom-variant dark (&:where(.dark, .dark *));

@theme inline {
  --color-primary: #7b6fb5;
  --radius: 12px;
  /* ... */
}

:root {
  --background: oklch(0.98 0 0);
  --foreground: oklch(0.15 0 0);
}

.dark {
  --background: oklch(0.12 0.02 260);
  --foreground: oklch(0.95 0 0);
}
```

---

## フェーズ4: バックエンド実装

### 4-1. Prisma スキーマ設計

`prisma/schema.prisma` でデータモデルを定義:

```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        String       @id @default(cuid())
  email     String       @unique
  name      String?
  createdAt DateTime     @default(now())
  updatedAt DateTime     @updatedAt
  entries   DiaryEntry[]
}

model DiaryEntry {
  id           String   @id @default(cuid())
  date         DateTime
  content      String
  emotion      String
  emotionScore Int?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  user         User     @relation(fields: [userId], references: [id])
  userId       String
}
```

### 4-2. 環境変数の設定

```bash
# .env.local を作成（.gitignore 済み）
cp .env.example .env.local
```

```env
# .env.local
DATABASE_URL="file:./dev.db"
```

### 4-3. DB マイグレーション実行

```bash
# マイグレーションを実行（初回はテーブルが作成される）
pnpm db:migrate
# → マイグレーション名を入力（例: "init"）

# テストデータを投入
pnpm db:seed

# Prisma Studio でデータを確認
pnpm db:studio
```

### 4-4. Prisma クライアントのシングルトン

```typescript
// src/lib/db/index.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
```

### 4-5. API ルートハンドラの作成

`src/app/api/v1/` 以下に配置します:

```typescript
// src/app/api/v1/entries/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { z } from 'zod';

const CreateEntrySchema = z.object({
  date: z.string().datetime(),
  content: z.string().min(1),
  emotion: z.enum(['happy', 'sad', 'anxious', 'calm', 'excited', 'tired']),
});

export async function GET(request: NextRequest) {
  const entries = await prisma.diaryEntry.findMany({
    orderBy: { date: 'desc' },
  });
  return NextResponse.json({ entries });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = CreateEntrySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error },
      { status: 400 }
    );
  }

  const entry = await prisma.diaryEntry.create({ data: parsed.data });
  return NextResponse.json({ entry }, { status: 201 });
}
```

> **重要:** Server Component からデータを取得する場合は `fetch` で自分の API を呼ばず、Prisma を直接使用します（ポート番号の問題が発生するため）。

### 4-6. クライアントからの API 呼び出し

```typescript
// src/lib/api/entries.ts
export async function fetchEntries() {
  const response = await fetch('/api/v1/entries');
  if (!response.ok) throw new Error('Failed to fetch entries');
  return response.json();
}

export async function createEntry(data: DiaryEntryCreateInput) {
  const response = await fetch('/api/v1/entries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create entry');
  return response.json();
}
```

---

## フェーズ5: テスト

### 5-1. ユニットテスト（Vitest）

```bash
# テストを実行
pnpm test

# ウォッチモードで実行
pnpm test --watch

# カバレッジ付きで実行
pnpm test --coverage
```

テストファイルの基本構造（AAA パターン）:

```typescript
// src/components/EmotionBadge.test.tsx
import { render, screen } from '@testing-library/react';
import { EmotionBadge } from '@/components/EmotionBadge';

describe('EmotionBadge', () => {
  it('感情ラベルを表示する', () => {
    // Arrange
    const emotion = 'happy';

    // Act
    render(<EmotionBadge emotion={emotion} showLabel />);

    // Assert
    expect(screen.getByText('幸せ')).toBeInTheDocument();
  });
});
```

スラッシュコマンドでテスト自動生成:

```
/generate-test src/components/EmotionBadge.tsx
```

### 5-2. E2E テスト（Playwright）

```bash
# E2E テストを実行
pnpm test:e2e

# 特定のテストファイルだけ実行
pnpm test:e2e tests/e2e/diary.spec.ts

# UI モードで実行（デバッグに便利）
pnpm test:e2e --ui
```

スラッシュコマンドで E2E テスト自動生成:

```
/generate-e2e diary-creation
```

---

## フェーズ6: コミット・PR・リリース

### 6-0. タスクファイルの進捗確認

コミット前に `tasks/<YYYYMMDD>_<slug>.md` の変更ファイル行が **すべて `[x]`** になっているか確認してください。未完の項目があればコミットせず実装を継続します。

### 6-1. コードレビュー

```
# 変更差分の自動レビュー
/review
```

### 6-2. コミット

```bash
# ステージングに追加
git add src/app/write/page.tsx src/components/EmotionBadge.tsx

# スラッシュコマンドで Conventional Commits 形式のメッセージ生成
/commit
```

手動でコミットする場合:

```bash
git commit -m "feat(diary): add emotion picker to write page"
```

Conventional Commits の type:

| type       | 用途                             |
| ---------- | -------------------------------- |
| `feat`     | 新機能追加                       |
| `fix`      | バグ修正                         |
| `refactor` | リファクタリング（機能変更なし） |
| `test`     | テスト追加・修正                 |
| `docs`     | ドキュメント変更                 |
| `chore`    | ビルド・設定変更                 |

### 6-3. プルリクエスト作成

```bash
# フィーチャーブランチを作成してプッシュ
git checkout -b feat/emotion-picker
git push origin feat/emotion-picker

# スラッシュコマンドで PR 自動作成
/create-pr
```

> **注意:** `main` ブランチへの直接 push は `.claude/settings.json` でブロックされています。

### 6-4. Vercel へのデプロイ（例）

```bash
# Vercel CLI のインストール
pnpm add -g vercel

# デプロイ（初回はプロジェクト設定が必要）
vercel

# 本番デプロイ
vercel --prod
```

環境変数は Vercel ダッシュボードで設定します（`.env.local` をコミットしないこと）。

---

## よくあるエラーと解決策

### エラー1: `useSearchParams() should be wrapped in a suspense boundary`

**原因:** Next.js 15 では `useSearchParams()` を使うコンポーネントは `<Suspense>` が必要。

**解決策:**

```typescript
export default function Page() {
  return (
    <Suspense fallback={<Skeleton />}>
      <PageInner />  {/* useSearchParams() はここに移動 */}
    </Suspense>
  );
}
```

### エラー2: `router.push()` で型エラー（typedRoutes）

**原因:** `next.config.ts` で `typedRoutes: true` を設定すると動的パスで型エラーが発生。

**解決策:** `typedRoutes` を使わない場合はオプション自体を削除。

```typescript
// next.config.ts
const nextConfig: NextConfig = {}; // experimental: { typedRoutes: true } を削除
export default nextConfig;
```

### エラー3: pnpm install でビルドスクリプトがブロックされる

**原因:** セキュリティポリシーでネイティブビルドがデフォルトでブロックされる。

**解決策:** `package.json` と `.npmrc` に `onlyBuiltDependencies` を追加（詳細は [3-2](#3-2-パッケージインストール) 参照）。

### エラー4: SSR 時に `localStorage is not defined`

**原因:** Next.js はサーバー側でレンダリングするため、ブラウザ専用 API が使えない。

**解決策:**

```typescript
// typeof window チェックを追加
const savedValue = typeof window !== 'undefined' ? localStorage.getItem('key') : null;
```

### エラー5: App Router の動的パラメータで型エラー

**原因:** Next.js 15 では `params` が `Promise` 型になった。

**解決策:**

```typescript
// NG（古い書き方）
export default function Page({ params }: { params: { id: string } }) {
  const { id } = params;
}

// OK（Promise を await）
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
}

// Client Component の場合は useParams() を使用
('use client');
import { useParams } from 'next/navigation';

export function Page() {
  const params = useParams();
  const id = params.id as string;
}
```

### エラー6: Tailwind v4 でスタイルが適用されない

**原因:** Tailwind v4 は設定方法が v3 と異なる。

**確認ポイント:**

- `postcss.config.mjs` に `@tailwindcss/postcss` を使用しているか
- `globals.css` に `@import "tailwindcss"` があるか（`@tailwind base` 等の古い記法は NG）
- `tailwind.config.js` は不要（v4 は CSS ファイル内で設定）

---

## 実行コマンド早見表

### 開発

```bash
pnpm dev              # 開発サーバー起動（Turbopack + ポート3000）
pnpm build            # プロダクションビルド
pnpm start            # プロダクションサーバー起動
pnpm lint             # ESLint 実行
pnpm format           # Prettier フォーマット
npx tsc --noEmit      # TypeScript 型チェックのみ
```

### データベース

```bash
pnpm db:migrate       # Prisma マイグレーション実行
pnpm db:seed          # テストデータ投入
pnpm db:studio        # Prisma Studio（GUI）起動
npx prisma generate   # Prisma Client 再生成
npx prisma format     # schema.prisma フォーマット
```

### テスト

```bash
pnpm test             # Vitest ユニットテスト実行
pnpm test --watch     # ウォッチモード
pnpm test --coverage  # カバレッジ計測
pnpm test:e2e         # Playwright E2E テスト実行
pnpm test:e2e --ui    # Playwright UI モード
```

### Claude Code スラッシュコマンド

```
/requirements <機能の要望>      # 要件定義書 + Claude Design 用プロンプトを生成
/investigate <機能名>           # 実装前の調査・分析
/plan <機能名>                  # 実装計画の策定 + tasks/<date>_<slug>.md 生成
/generate-component <名前>      # コンポーネント生成（tasks のチェックを更新）
/generate-api-route <リソース名> # API ルート生成（tasks のチェックを更新）
/generate-test <ファイルパス>   # ユニットテスト生成（tasks のチェックを更新）
/generate-e2e <機能名>          # E2E テスト生成（tasks のチェックを更新）
/generate-story <ファイルパス>  # Storybook ストーリー生成（tasks のチェックを更新）
/generate-migration <説明>      # DB マイグレーション生成（tasks のチェックを更新）
/generate-types <ドメイン名>    # 型定義生成（tasks のチェックを更新）
/review                         # コードレビュー
/refactor <ファイルパス>        # リファクタリング（tasks のチェックを更新）
/commit                         # コミットメッセージ生成 + コミット
/create-pr                      # GitHub PR 作成
```

---

## ディレクトリ構成リファレンス

```
src/
├── app/                        # App Router（ページ・レイアウト・API）
│   ├── layout.tsx              # ルートレイアウト（Server Component）
│   ├── page.tsx                # ホームページ
│   ├── globals.css             # グローバルスタイル（Tailwind v4）
│   ├── api/                    # API ルートハンドラ
│   │   └── v1/
│   │       └── entries/
│   │           ├── route.ts    # GET + POST
│   │           └── [id]/
│   │               └── route.ts # GET + PUT + DELETE
│   └── [feature]/
│       └── page.tsx            # 機能ページ
├── components/
│   ├── ui/                     # 汎用 UI コンポーネント（shadcn/ui ベース）
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── ...
│   └── [Feature].tsx           # 機能別コンポーネント
├── hooks/
│   └── useXxx.ts               # カスタム React hooks
├── lib/
│   ├── utils.ts                # cn() などユーティリティ
│   ├── db/
│   │   └── index.ts            # Prisma クライアント シングルトン
│   └── api/
│       └── [resource].ts       # API クライアント関数
├── types/
│   └── [domain].ts             # 型定義
└── data/
    └── mockData.ts             # 開発用モックデータ

prisma/
├── schema.prisma               # データベーススキーマ
├── migrations/                 # マイグレーション履歴
└── seed.ts                     # テストデータ投入スクリプト

tests/
├── setup.ts                    # テスト共通セットアップ
├── unit/                       # ユニットテスト
└── e2e/                        # E2E テスト（Playwright）
```
