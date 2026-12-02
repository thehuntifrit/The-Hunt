# The Hunt

『FINAL FANTASY XIV』Ifrit サーバーのモブハント（S / A / F ランク）における出現管理・討伐報告・座標調査をリアルタイムに共有するための Web アプリケーションです。

> サイト利用者向けの操作説明はアプリ内の「説明（USER GUIDE）」モーダル、または [docs/USER_GUIDE.md](./docs/USER_GUIDE.md) をご覧ください。

---

## 主な機能

- **リアルタイム同期**: Firestore による討伐時刻・出現候補地（座標埋め）・共有メモの即時反映
- **出現予測・条件判定**: エオルゼア時間（ET）・天候・月齢・メンテナンス期間を考慮したリポップ計算と通知
- **討伐報告 & 座標埋め**: Aランク即時報告、S/Fランク時刻入力、マップ上の出現候補地チェックと拡大鏡（PC）
- **Lodestone 認証**: Firebase Anonymous Auth と Cloudflare Worker 経由の Lodestone キャラクター認証

## 技術スタック

| 領域 | 技術 |
| --- | --- |
| フロントエンド | TypeScript / Vite / Vanilla CSS |
| バックエンド | Firebase (Firestore / Auth / App Check) |
| プロキシ・時刻同期 | Cloudflare Workers (`servertime.ts` / Lodestone 検証) |
| デプロイ | GitHub Actions → GitHub Pages |

## ディレクトリ構成

```text
The-Hunt/
├── index.html          # SPA エントリポイント
├── css/                # スタイルシート（テーマ変数・レイアウト・各UI）
├── src/                # TypeScript ソースコード
├── docs/
│   └── USER_GUIDE.md   # アプリ内「説明」モーダル用ユーザーマニュアル
├── public/             # 静的アセット・JSONデータ・Service Worker
├── server/             # バックエンド関連スクリプト
├── scripts/            # メンテナンス・同期用スクリプト
├── SPECIFICATION.md    # プロジェクト仕様書
└── SECURITY.md         # セキュリティポリシー
```

## ローカル開発

```bash
npm ci
npm run dev      # 開発サーバー起動 (Vite)
npm run check    # TypeScript 型チェック (tsc --noEmit)
npm run build    # 本番ビルド (dist/ 出力)
```

---

© SQUARE ENIX
