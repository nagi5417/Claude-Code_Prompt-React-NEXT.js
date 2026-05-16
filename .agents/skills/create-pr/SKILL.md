---
name: create-pr
description: "GitHub PR を作成する。ユーザーが「PRを作って」「プルリクエスト」「PRを出して」「マージリクエスト」と言ったときに使用する。コードの実装やレビューには使わない。"
---

# PR 作成

## コンテキスト取得

作業開始時に以下を確認する:

- `git branch --show-current`
- `git log main..HEAD --oneline`
- `git diff main --name-only`
- `git diff main --stat`

## ワークフロー

1. 現在ブランチを確認する
2. 現在ブランチが `main` または `master` の場合は中断し、作業ブランチを作成してから再実行する
3. 変更内容を分析し PR タイトルと本文を生成する
4. `git push -u origin <作業ブランチ名>` でプッシュする
5. `gh pr create` で PR を作成する

## 安全ルール

- `main` / `master` から直接 PR 作成や push をしない
- `$(git branch --show-current)` のようなコマンド置換を push コマンド内で使わない
- push 前に `git branch --show-current` の結果を確認し、作業ブランチ名を明示する

## PR テンプレート

```markdown
## 概要
<!-- 変更の目的と背景 -->

## 変更内容
<!-- 主な変更点を箇条書き -->

## テスト
- [ ] ユニットテスト通過
- [ ] E2Eテスト通過
- [ ] 型チェック通過
- [ ] リント通過

## スクリーンショット
<!-- UI変更がある場合 -->
```

## 完了条件

- ブランチがリモートにプッシュされている
- PR が作成され、タイトルと本文が適切に記載されている
- main/master への直接 push をしていない
