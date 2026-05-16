---
name: investigate
description: "要件を調査し、実装方針を文書化する。ユーザーが「調査して」「調べて」「検討して」「実装方針を考えて」「技術選定して」と言ったときに使用する。実装やコーディングには使わない。"
argument-hint: <task-description>
allowed-tools: Read, Glob, Grep, Bash(find:*), Bash(wc:*)
model: sonnet
context: fork
---

# 調査: $ARGUMENTS

## ワークフロー

1. **要件定義書**（`docs/requirements/<slug>.md`）があれば読み込んで前提に取り込む
2. 要件・スコープを明確化する
3. 関連ファイル・ドキュメントを体系的に収集・分析する
4. 技術的制約と選択肢を調査する
5. 既存システムとの整合性を確認する
6. 実装方針を策定する

## 出力

以下を `docs/investigate/<YYYYMMDD>_<slug>.md` に記録する:

- 背景と要件
- 関連ファイル一覧
- 技術的選択肢の比較
- 推奨方針と理由
- リスクと対策
- 次フェーズ（Plan/Implement）への推奨事項

slug は $ARGUMENTS を lowercase + スペースを `-` に変換して生成する。`/requirements` で生成済みの slug があれば再利用する。

## 完了条件

- 調査ドキュメントが `docs/investigate/` に保存されている
- 技術的選択肢が比較・評価されている
- 推奨方針とリスクが明記されている

## 次のステップ

調査が完了したら `/plan <slug>` で実装計画とタスクファイルを生成する。

```
/requirements   要件定義
   ↓
/investigate    ← いまここ
   ↓ docs/investigate/<...>.md
/plan           実装計画 + tasks/<...>.md 生成
   ↓
/generate-*     実装
```
