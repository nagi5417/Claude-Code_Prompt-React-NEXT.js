---
name: plan
description: "調査結果に基づく実装計画を策定し、ファイル単位のタスクファイルを生成する。ユーザーが「計画を立てて」「実装計画」「タスク分解して」「見積もりして」と言ったときに使用する。実装やコーディングには使わない。"
argument-hint: <task-description>
allowed-tools: Read, Glob, Grep, Write
model: sonnet
context: fork
---

# 実装計画: $ARGUMENTS

## ワークフロー

1. 関連する**要件定義書**（`docs/requirements/<slug>.md`）があれば読み込む
2. 関連する**調査ドキュメント**（`docs/investigate/<slug>.md`）があれば読み込む
3. 実装スコープを定義する（何を含み、何を含まないか）
4. タスクを分解し、依存関係を整理する
5. 各タスクの実装順序を決定する
6. リスクと対策を明記する
7. **計画ドキュメント** を `docs/plan/<YYYYMMDD>_<slug>.md` に出力
8. **タスクファイル** を `tasks/<YYYYMMDD>_<slug>.md` に出力（チェックボックス付きファイル一覧）

slug は $ARGUMENTS を lowercase + スペースを `-` に変換して生成する。`/requirements` `/investigate` で使った slug があればそれを優先して再利用する。

## 出力1: 実装計画ドキュメント

`docs/plan/<YYYYMMDD>_<slug>.md` に以下を記録する。

### セクション構成

#### 実装計画

- 目的と背景
- スコープ（In Scope / Out of Scope）
- **変更対象ファイル一覧** — チェックリストの本体は `tasks/<YYYYMMDD>_<slug>.md` に分離。本セクションには相対リンクのみ記載

#### タスク分解

| # | タスク | 対象ファイル | 依存 | 見積 |
|---|--------|------------|------|------|
| 1 | ...    | ...        | -    | ...  |

#### 技術的決定事項

- 選択したアプローチと理由
- 代替案と却下理由

#### リスクと対策

- 既知のリスクと緩和策

#### 検証計画

- テスト方針
- 動作確認手順

## 出力2: タスクファイル

`tasks/<YYYYMMDD>_<slug>.md` を新規作成する。詳細フォーマットは `references/task-file-template.md` を参照。

### 重要ポイント

- 変更対象ファイルを**個別の行**として列挙する（テスト・型・バレルエクスポートも別行）
- 各行はチェックボックス `- [ ]` で始める
- `/generate-*` スキルが実装完了時にこの行を `- [x]` に更新する
- 検証コマンド（`pnpm lint` / `npx tsc --noEmit` / `pnpm test`）もチェックリスト化する

## 完了条件

- 計画ドキュメントが `docs/plan/` に保存されている
- タスクが分解され、依存関係と見積もりが記載されている
- リスクと検証計画が明記されている
- `tasks/<YYYYMMDD>_<slug>.md` が生成され、変更ファイルがチェックボックス列挙されている
- 計画ドキュメント本文にタスクファイルへの相対リンクが含まれている

## 次のステップ

計画が完成したら以下のフローで進める:

```
/plan           ← いまここ
   ↓ docs/plan/<...>.md + tasks/<...>.md
/generate-component / /generate-api-route / /generate-test / ...
   ↓ 各スキルが tasks/<...>.md の該当行を [x] に更新
/code-review    全行 [x] を確認
   ↓
/commit → /create-pr
```
