# タスクファイル仕様

`$plan` スキルが `tasks/<YYYYMMDD>_<feature-slug>.md` を生成するときの仕様。本体 SKILL.md から切り出した詳細仕様書。

## ファイル名

```
tasks/<YYYYMMDD>_<feature-slug>.md
```

- `YYYYMMDD`: 作成日（例 `20260515`）
- `feature-slug`: `$requirements` `$investigate` で使った slug と一致させる（例 `user-profile`）
- 例: `tasks/20260515_user-profile.md`

## 必須セクション

```markdown
# <機能名> タスク

- 作成日: YYYY-MM-DD
- slug: <feature-slug>
- 関連: [requirements](../docs/requirements/<...>.md) / [plan](../docs/plan/<...>.md)

## 変更ファイル
### コンポーネント
- [ ] <ファイルパス>
### API ルート
- [ ] <ファイルパス>
### 型定義
- [ ] <ファイルパス>
### データベース
- [ ] <ファイルパス>
### E2E テスト
- [ ] <ファイルパス>

## 検証
- [ ] pnpm lint
- [ ] npx tsc --noEmit
- [ ] pnpm test
- [ ] pnpm test:e2e
- [ ] pnpm build

## メモ
```

## 変更ファイル列挙の粒度

`$generate-*` スキルが生成・編集するファイルを**個別の行**として列挙する。例:

| $generate-* | 列挙すべきファイル |
|-------------|--------------------|
| generate-component | `${ComponentName}.tsx` / `${ComponentName}.test.tsx` / `${ComponentName}.stories.tsx`（Storybook 導入時） / `index.ts` |
| generate-api-route | `lib/validations/<resource>.ts` / `route.ts` / 動的セグメント時は `[id]/route.ts` |
| generate-test | 対象コンポーネントの `*.test.tsx` |
| generate-e2e | `tests/e2e/<feature>.spec.ts` |
| generate-types | `src/types/<Domain>.ts` |
| generate-migration | `prisma/schema.prisma` / `prisma/migrations/<timestamp>_<name>/migration.sql` |
| generate-story | `index.stories.tsx` |
| refactor | リファクタ対象ファイル |

粗くまとめず、テスト・型・バレルエクスポートも個別行で書き出す。これにより `$generate-*` 完了時のチェック更新が機械的に行える。

## generate-* との連携

各 `generate-*` スキルの完了条件に以下が含まれている:

```
- [ ] 該当する `tasks/*.md` の対象ファイル行を `- [x]` に更新済み（タスクファイル無しの場合はスキップ）
```

これにより:

1. `$plan` がタスクファイルを生成（全 `- [ ]`）
2. ユーザーが `$generate-component <Name>` などを実行
3. スキルが実装完了後、`tasks/<...>.md` の該当行を Edit で `- [x]` に更新
4. すべて `- [x]` になったら `$code-review` → `$commit` → `$create-pr` へ

## ライフサイクル

- 生成: `$plan` 実行時
- 更新: `$generate-*` スキル実行時に該当行を `[x]` 化
- 完了確認: `$code-review` がコミット前に全行 `[x]` を確認
- 保管: マージ後もリポジトリに残し、機能ごとの実装履歴として保持
