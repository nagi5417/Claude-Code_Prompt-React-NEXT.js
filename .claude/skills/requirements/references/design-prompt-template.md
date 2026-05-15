# Claude Design 用プロンプトテンプレート

`/requirements` スキルが `docs/design-prompts/<YYYYMMDD>_<slug>.md` を生成するときに使う雛形。最後のコードブロックがそのまま claude.ai/design に貼り付けられるように整える。

---

```markdown
# <機能名> デザインプロンプト

- 作成日: YYYY-MM-DD
- slug: <feature-slug>
- 関連要件: [requirements](../requirements/<YYYYMMDD>_<slug>.md)

## 画面構成と必要なコンポーネント

| 画面 | 役割 | 主要コンポーネント |
|------|------|--------------------|
| <画面名1> | <ユーザーが何をする画面か> | <Button, Card, Form など> |
| <画面名2> | ... | ... |

## 配色方針

既存の `src/app/globals.css` の CSS 変数を流用する。

- Primary: `--color-primary`（例: `#7B6FB5`）
- Background: `--background`
- Foreground: `--foreground`
- アクセント: <必要に応じて新規追加>
- ブランドトーン: <例: 落ち着いた紫系、信頼感重視>

## レスポンシブ要件

| 端末 | ブレークポイント | 想定 |
|------|------------------|------|
| モバイル | `< 640px` | 縦1カラム、ボトムナビ |
| タブレット | `640px - 1024px` | 2カラム |
| デスクトップ | `> 1024px` | サイドバー + メインカラム |

## インタラクション仕様

- <例: フォーム送信時にローディング状態を表示>
- <例: 削除ボタンは確認ダイアログを挟む>
- <例: 一覧表示はスケルトンローダーで初期描画>

## Claude Design 貼り付け用プロンプト

以下のテキストを丸ごとコピーし、[claude.ai/design](https://claude.ai/design) に貼り付けてデザイン生成を依頼する。

````
<機能名> の UI デザインを作成してください。

【画面構成】
- <画面1>: <役割と主要要素>
- <画面2>: ...

【ブランドトーン】
<例: 信頼感のある落ち着いた紫系。プロフェッショナルで親しみやすい印象>

【配色】
- メインカラー: <Hex 値 or 説明>
- アクセントカラー: <Hex 値 or 説明>
- 背景は明るめのオフホワイト、ダークモード対応も想定

【コンポーネントスタイル】
- shadcn/ui ベース（角丸 12px、控えめな影）
- ボタンは塗りつぶし + アウトラインの2系統
- タイポグラフィは sans-serif、見出しは bold

【レスポンシブ】
モバイル / タブレット / デスクトップ 3 サイズに対応。モバイルではボトムナビを採用。

【主要インタラクション】
- <例: フォーム送信時のローディング表示>
- <例: トースト通知での操作完了フィードバック>

【参考実装】
既存の Next.js 15 App Router プロジェクト用。shadcn/ui コンポーネントと Tailwind CSS v4 を使用。
````

## Claude Code への handoff

Claude Design でデザインが完成したら:

1. Claude Design の右上 Export メニューを開く
2. 「Send to Claude Code」（ターミナル使用時）または「Send to Claude Code Web」を選択
3. 生成された貼り付けコマンドを Claude Code のチャットに貼る
4. `design-to-code` エージェントが handoff bundle を読み取り、`/plan` で生成したタスクファイルに沿って実装を進める

> ⚠️ 現状 Claude Code → Claude Design の自動連携は未対応。プロンプトの貼り付けは手動で行う必要がある。
```
