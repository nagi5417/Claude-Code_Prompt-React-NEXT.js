# 要件定義書テンプレート

`$requirements` スキルが `docs/requirements/<YYYYMMDD>_<slug>.md` を生成するときに使う雛形。コピペして空欄を埋める。

---

```markdown
# <機能名> 要件定義

- 作成日: YYYY-MM-DD
- slug: <feature-slug>
- 関連: [investigate](../investigate/<YYYYMMDD>_<slug>.md) / [plan](../plan/<YYYYMMDD>_<slug>.md) / [design prompt](../design-prompts/<YYYYMMDD>_<slug>.md)

## 背景・目的

<なぜこの機能が必要か。解決する課題、ビジネス上の理由、ユーザー価値を 3-5 行で>

## 想定ユーザー

- **主要ユーザー**: <ペルソナと利用シナリオ>
- **副次ユーザー**: <あれば>

## 機能要件

ユーザーストーリー形式で記載。優先度は Must / Should / Could を付与。

- **Must**: <ユーザー> として <目的> のために <機能> したい
- **Must**: ...
- **Should**: ...
- **Could**: ...

## 非機能要件

| 観点 | 要件 |
|------|------|
| パフォーマンス | <例: 初期表示 1.5s 以内、API レスポンス 300ms 以内> |
| セキュリティ | <例: 認証必須、CSRF 対策、入力サニタイズ> |
| アクセシビリティ | <例: WCAG 2.1 AA 準拠、キーボード操作対応> |
| i18n | <対応言語、なければ「単一言語」> |
| ブラウザ対応 | <例: Chrome / Safari / Firefox 最新2バージョン> |

## 受け入れ基準

具体的かつ検証可能な条件をチェックボックス形式で。

- [ ] <例: 未ログイン状態でアクセスするとログイン画面にリダイレクトされる>
- [ ] <例: 必須項目を空欄で送信するとフォームバリデーションエラーが表示される>
- [ ] <例: 保存成功時にトースト通知が表示される>

## スコープ外

- <今回含めないこと、別タスクで対応する事項>

## 関連する既存実装

`$requirements` 実行時に Glob/Grep で抽出した再利用候補:

- `src/components/<...>` — <用途>
- `src/lib/<...>` — <用途>

## 次のステップ

1. `$investigate <slug>` — 技術調査
2. `$plan <slug>` — 実装計画とタスクファイル生成
3. （任意）`docs/design-prompts/<...>.md` を [claude.ai/design](https://claude.ai/design) に貼り付けてデザイン生成
```
