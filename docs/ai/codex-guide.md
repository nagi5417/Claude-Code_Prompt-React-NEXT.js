# Codex 専用プロンプト運用ガイド

このリポジトリでは、Codex の能力を最大限使うために Claude Code 用プロンプトとは別の Codex 専用レイヤーを用意します。

## 構成

| パス | 役割 |
| --- | --- |
| `AGENTS.md` | Codex が最初に読む一次プロンプト |
| `.agents/skills/*/SKILL.md` | Codex 用スキル。`$plan` などで呼び出す |
| `.codex/agents/*.toml` | Codex custom agents。調査、レビュー、テストなどを分担する |
| `.codex/hooks.json` | Codex hooks の登録 |
| `.codex/hooks/*.py` | 危険操作検知や軽い検証の実装 |
| `.codex/rules/default.rules` | Codex rules。危険なコマンドや編集対象を制御する |
| `docs/ai/common-rules.md` | Claude Code / Codex 共通の最低限ルール |

## 推奨フロー

1. リポジトリルートで `codex` を起動する。
2. Codex は `AGENTS.md` を一次プロンプトとして読む。
3. 要件整理は `$requirements <機能名>`、調査は `$investigate <機能名>`、計画は `$plan <機能名>` を使う。
4. 実装が大きい場合は `.codex/agents/*.toml` の custom agent に調査・テスト・レビューを分担させる。
5. 実装後は `pnpm lint`、`npx tsc --noEmit`、`pnpm test`、`pnpm build` のうち必要な検証を通す。

## Claude Code との違い

- Claude Code は `CLAUDE.md` と `.claude/*` を主に使う。
- Codex は `AGENTS.md`、`.agents/skills`、`.codex/*` を主に使う。
- 共通ルールは `docs/ai/common-rules.md` に置くが、実行時の最適化は各ツール専用ファイルに書く。
- `AGENTS.md` は Codex 専用なので、Claude Code 固有の tool 名や `.claude/settings.json` 前提の説明を書かない。

## スキル呼び出し

Codex ではスキルを `$skill-name` 形式で呼び出します。

```text
$requirements ユーザープロフィール編集
$investigate ユーザープロフィール編集
$plan ユーザープロフィール編集
$generate-component UserProfileForm
$generate-test src/components/UserProfileForm/index.tsx
$code-review
```

Claude Code のスラッシュコマンド資産は `.claude/skills` に残しているため、Claude Code では従来どおり `/plan` などを使います。

## サブエージェント

Codex では custom agent を用途別に使います。

- `code-reviewer`: 差分レビュー専用。実装はしない。
- `test-engineer`: テスト作成・失敗修正。
- `auditor`: セキュリティ、パフォーマンス、アクセシビリティ監査。
- `design-to-code`: Figma や handoff 仕様から UI 実装を行う。

実装を分担する場合は、各エージェントの書き込み範囲を明確に分けます。同じファイルを複数エージェントに編集させると競合しやすいため避けます。

## hooks / rules

`.codex/hooks.json` は次の目的で使います。

- 危険な shell コマンドを検知する。
- `.env*` や `.git/**` などの編集を止める。
- ユーザープロンプト投入時に、`AGENTS.md` とタスク管理の確認を促す。
- ファイル編集後に Prettier / ESLint を実行する。
- Stop 時に `npx tsc --noEmit` を実行する。

`package.json` が無いテンプレート状態では、Prettier / ESLint / tsc はスキップされます。Next.js プロジェクトとして初期化した後に自動実行されます。

`.codex/rules/default.rules` は、hooks と同じ安全方針をプロンプトレベルでも明文化します。
