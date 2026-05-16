# 学びの記録

<!-- ユーザーからの修正指示に基づき、ミスのパターンと対策を蓄積する -->
<!-- セッション開始時に必ず確認すること -->

## ルール

- Server Component で fetch を使って自分の API Route を呼ばないこと（Prisma を直接使う）
- App Router の params は Promise なので await が必要
- [Codex hooks] apply_patch 本文内の危険コマンド例を実行コマンドとして誤検知しないよう、shell コマンド欄だけを検査する
- [PR 作成] main/master では PR 作成前に作業ブランチへ切り替え、push コマンド内でコマンド置換を使わない
- [テンプレート] 複数 route で使う Zod スキーマは共有ファイルに切り出し、生成コードが未定義参照にならないようにする
- [コンポーネント] `index.ts` は barrel export 専用にし、同名 `index.tsx` への自己参照を避ける

## よくあるエラーと対処

### "Module not found" エラー

原因: パスエイリアス `@/` の解決失敗
対処: `tsconfig.json` の `paths` 設定を確認

### Prisma Client が見つからない

原因: `prisma generate` が未実行
対処: `npx prisma generate` を実行

### Hydration mismatch エラー

原因: Server Component と Client Component の境界で不整合
対処: `'use client'` の配置を確認。`Date` や `Math.random()` を Server Component で使っていないか確認

### "params is not iterable" エラー

原因: App Router の params を await せずに使用
対処: `const { id } = await params;` のように await する
