# 人生トレース可視化アプリ

個人の人生経験を「出来事」「感情」としてデータ化し、他者がその人生ストーリーを追体験できるWebアプリのプロトタイプです。

## 主な機能

- ユーザー切替(プロトタイプのため簡易ログイン代替)
- プロフィール入力(公開/非公開・匿名化設定)
- 人生イベントのCRUD(カテゴリ・感情評価・期間・場所)
- タイムライン表示 / 感情推移グラフ(Recharts)
- 他者の公開ストーリーの一覧・閲覧
- ルールベースのAI人生要約・おすすめストーリー推薦

## 技術スタック

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Prisma](https://www.prisma.io) + SQLite(better-sqlite3 driver adapter)
- Tailwind CSS / Recharts / Zod

詳細な設計は [docs/](docs/) 以下を参照してください。

- [要件定義書](docs/要件定義書.md)
- [基本設計書](docs/基本設計書.md)
- [DB設計書](docs/DB設計書.md)

## セットアップ

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma db seed
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開くと `/login` にリダイレクトされ、シードで投入したデモユーザーでログインできます。

## ビルド

```bash
npm run build
npm start
```
