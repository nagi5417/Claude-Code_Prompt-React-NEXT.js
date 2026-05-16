---
name: requirements
description: "機能の要望から要件定義書と Claude Design 用プロンプトを同時に生成する。ユーザーが「要件定義して」「要件をまとめて」「要件を整理して」「要件をください」と言ったときに使用する。実装やコーディングには使わない。"
argument-hint: <feature-description>
allowed-tools: Read, Glob, Grep, Write
model: sonnet
context: fork
---

# 要件定義: $ARGUMENTS

## ワークフロー

1. ユーザーから受け取った要望を整理する（背景・想定ユーザー・解決したい課題）
2. 既存実装（`src/`, `prisma/schema.prisma`）を Glob/Grep で確認し、関連箇所と再利用候補を抽出する
3. 不明点があればここで質問する（受け入れ基準、データ構造、認証要件など）
4. 要件定義書を `docs/requirements/<YYYYMMDD>_<slug>.md` に出力する
5. Claude Design 用プロンプトを `docs/design-prompts/<YYYYMMDD>_<slug>.md` に出力する

slug は $ARGUMENTS を lowercase + スペースを `-` に変換して生成する。後続スキル（`/investigate` `/plan`）でも同一 slug を使う前提で、短く意味の通る名前を採用する。

## 出力1: 要件定義書

`docs/requirements/<YYYYMMDD>_<slug>.md` に以下のセクションを含めて出力する。

### セクション構成

- **背景・目的** — なぜこの機能が必要か、解決する課題
- **想定ユーザー** — 利用者像と利用シナリオ
- **機能要件** — ユーザーストーリー形式（`<ユーザー> として <目的> のために <機能> したい`）。優先度（Must / Should / Could）を付与
- **非機能要件** — パフォーマンス・セキュリティ・アクセシビリティ・i18n
- **受け入れ基準** — 具体的かつ検証可能な条件（チェックボックス形式）
- **スコープ外** — 今回含めないこと

テンプレートは `references/requirements-template.md` を参照する。

## 出力2: Claude Design 用プロンプト

`docs/design-prompts/<YYYYMMDD>_<slug>.md` に以下を含めて出力する。

### セクション構成

- **画面構成と必要なコンポーネント** — 画面一覧と各画面の主要要素
- **配色方針** — `src/app/globals.css` の CSS 変数を引用し、ブランドトーンと合わせる
- **レスポンシブ要件** — モバイル / タブレット / デスクトップのブレークポイント
- **インタラクション仕様** — 主要なユーザー操作とフィードバック
- **Claude Design 貼り付け用プロンプト本文** — claude.ai/design にそのまま貼り付け可能な完成プロンプトをコードブロックで提示

テンプレートは `references/design-prompt-template.md` を参照する。

### Claude Design への渡し方（注記）

Claude Code から Claude Design への自動連携は現状未対応のため、生成したプロンプトはユーザーが手動で [claude.ai/design](https://claude.ai/design) に貼り付ける必要がある。Claude Design で生成したデザインは Export メニューの「Send to Claude Code」で Claude Code に handoff される（Pro / Max / Team / Enterprise プラン必須）。

## 完了条件

- [ ] `docs/requirements/<YYYYMMDD>_<slug>.md` が生成され、6セクション全て埋まっている
- [ ] `docs/design-prompts/<YYYYMMDD>_<slug>.md` が生成され、claude.ai/design に貼り付け可能なプロンプトを含む
- [ ] 既存実装の再利用候補と整合している（重複機能の指摘を含む）
- [ ] 次のステップが明記されている: `/investigate <slug>` で技術調査、その後 `/plan <slug>` で実装計画

## 次のステップ

要件定義が完成したら以下のフローで進める:

```
/requirements   ← いまここ
   ↓ docs/requirements/<...>.md + docs/design-prompts/<...>.md
/investigate    技術調査と実装方針
   ↓ docs/investigate/<...>.md
/plan           実装計画とタスクファイル生成
   ↓ docs/plan/<...>.md + tasks/<...>.md
/generate-*     実装（完了時にタスクファイルを [x] 化）
```

並行して、ユーザーは `docs/design-prompts/<...>.md` を claude.ai/design に貼り付けてデザインを生成し、handoff bundle を Claude Code に渡すことで `design-to-code` エージェントによる実装と組み合わせられる。
