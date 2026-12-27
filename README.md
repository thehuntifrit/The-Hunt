# The Hunt

『FINAL FANTASY XIV』Ifrit サーバーのモブハント（S / A / F ランク）における出現管理・討伐報告・座標調査をリアルタイムに共有するための Web アプリケーション（SPA / PWA）です。

> サイト利用者向けの操作説明はアプリ内の「説明（USER GUIDE）」モーダル、または [docs/USER_GUIDE.md](./docs/USER_GUIDE.md) をご覧ください。

---

## 主な機能

- **リアルタイム共有**: 討伐時刻・出現候補地（座標埋め）・共有メモの即時反映
- **出現予測・条件判定**: エオルゼア時間（ET）・天候・月齢・メンテナンス期間を考慮したリポップ計算と通知
- **討伐報告 & 座標埋め**: Aランク即時報告、S/Fランク時刻入力（PC 向け数字入力対応）、マップ上の出現候補地チェックと拡大鏡（PC）
- **キャラクター認証**: Lodestone キャラクター認証に対応

## 使用技術

- **フロントエンド**: TypeScript / Vite / Vanilla CSS
- **計算コア**: Rust (WebAssembly)

## ディレクトリ構成

```text
The-Hunt/
├── index.html          # SPA エントリポイント
├── css_v.FF7/          # スタイルシート
├── src/                # TypeScript ソースコード
├── hunt-core/          # 出現計算用 Rust / WebAssembly クレート
├── docs/
│   └── USER_GUIDE.md   # アプリ内「説明」モーダル用マニュアル
├── public/             # 静的アセット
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
