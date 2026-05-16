# タスクファイル テンプレート

このファイルは機能別タスクファイルの**書式テンプレート**です。実運用では `/plan` スキルが `tasks/<YYYYMMDD>_<feature-slug>.md` を自動生成します。本ファイルを直接編集して進捗管理することはありません。

---

```markdown
# <機能名> タスク

- 作成日: YYYY-MM-DD
- slug: <feature-slug>
- 関連: [requirements](../docs/requirements/<YYYYMMDD>_<slug>.md) / [plan](../docs/plan/<YYYYMMDD>_<slug>.md)

## 変更ファイル

実装対象のファイルをチェックボックス形式で列挙。`/generate-*` スキルが対応ファイル生成完了時に `- [x]` に更新する。

### コンポーネント

- [ ] `src/components/<Feature>/index.tsx`
- [ ] `src/components/<Feature>/index.test.tsx`
- [ ] `src/components/<Feature>/index.stories.tsx`
- [ ] `src/components/<Feature>/index.ts`

### API ルート

- [ ] `src/app/api/v1/<resource>/route.ts`
- [ ] `src/app/api/v1/<resource>/[id]/route.ts`

### 型定義

- [ ] `src/types/<Domain>.ts`

### データベース

- [ ] `prisma/schema.prisma`
- [ ] `prisma/migrations/<timestamp>_<name>/migration.sql`

### E2E テスト

- [ ] `tests/e2e/<feature-name>.spec.ts`

## 検証

実装完了後に通すコマンドのチェックリスト。

- [ ] `pnpm lint` エラーなし
- [ ] `npx tsc --noEmit` エラーなし
- [ ] `pnpm test` 全パス
- [ ] `pnpm test:e2e` 全パス
- [ ] `pnpm build` 成功

## メモ

実装中に気づいた事項、追加対応が必要な点、レビュー指摘事項などを記録。
```

## 命名規則

- ファイル名: `tasks/<YYYYMMDD>_<feature-slug>.md`
- slug は `/requirements` `/investigate` `/plan` で生成した slug と一致させる
- 例: `tasks/20260515_user-profile.md`

## ライフサイクル

1. `/plan` 実行時に自動生成される
2. `/generate-*` スキルが実装完了時に該当行を `- [x]` に更新する
3. `/code-review` でコミット前に全行が `- [x]` になっているか確認する
4. マージ後はそのままリポジトリに残し、機能ごとの実装履歴として活用する（削除しない）
