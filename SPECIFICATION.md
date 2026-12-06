# The Hunt プロジェクト仕様書

> 本仕様書は、リポジトリ内のソースコード・設定ファイル・静的データ・CI/CD 定義を直接参照して記述した実装仕様です。

---

## 1. プロジェクト概要

**The Hunt** は、『FINAL FANTASY XIV』Ifrit サーバーにおけるモブハント（S ランク・A ランク・F.A.T.E.）の出現予測・討伐報告・出現候補地（座標埋め）・共有メモをリアルタイムに管理・共有するための Web アプリケーション（SPA / PWA）です。

### 1.1 技術スタック

| 領域                      | 採用技術                                             | 備考                                                                 |
| ------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------- |
| フロントエンド            | TypeScript (`^5.4.0`), Vite (`^5.2.0`), Vanilla CSS  | `tsconfig.json` (`ES2022`, `strict: true`)                           |
| BaaS / リアルタイムDB     | Firebase (`^12.4.0`)                                 | Cloud Firestore, Anonymous Auth, App Check (reCAPTCHA Enterprise)    |
| エッジプロキシ / 時刻同期 | Cloudflare Workers                                   | Lodestone キャラクター認証、カスタムクレーム付与、サーバー時刻配信   |
| マークダウン描画          | `marked.min.js`, `purify.min.js`                     | `public/js/lib/` より読み込み、`docs/USER_GUIDE.md` をサニタイズ描画 |
| PWA / キャッシュ          | Service Worker (`public/sw.js`)                      | `hunt-cache-v7`                                                      |
| 自動取得 / バッチ同期     | Playwright (`^1.65.1`), `firebase-admin` (`^14.5.1`) | GitHub Actions による定期データ同期                                  |
| ホスティング / CI/CD      | GitHub Actions → GitHub Pages                        | `.github/workflows/deploy.yml`                                       |

### 1.2 ディレクトリ構成

```text
The-Hunt/
├── index.html                   # SPA エントリポイント・各種 <template> 定義
├── package.json                 # 依存関係・npm scripts (dev / build / preview / check)
├── tsconfig.json                # TypeScript コンパイラ設定
├── vite.config.js               # Vite 設定 (root: './', outDir: 'dist', port: 3000)
├── SPECIFICATION.md             # 本仕様書
├── README.md                    # リポジトリ概要
├── docs/
│   └── USER_GUIDE.md            # アプリ内「説明 (USER GUIDE)」モーダル用マニュアル
├── css/
│   ├── root.css                 # カラー・レイアウト・z-index 等の CSS 変数、汎用ユーティリティ
│   ├── layout.css               # 全体レイアウト・モバイルトップバー・リスト/詳細ペイン配置
│   ├── loading.css              # ローディングオーバーレイ・接続通知バナー
│   ├── appnav.css               # 下部ナビゲーションバー・フローティング/ドックパネル・音量ポップアップ
│   ├── moblist.css              # モブ一覧・グループ帯・進捗リング・FLiP/残像アニメーション
│   ├── mobcard.css              # モブ詳細カード・マップ・スポーンポイント・拡大鏡・メモ欄
│   ├── manual.css               # ユーザーガイドモーダル・Markdown スタイル
│   └── modal.css                # 討伐報告モーダル・Lodestone 認証モーダル
├── src/
│   ├── app.ts                   # アプリ初期化、UIイベント委譲、描画ループ、スクロール/最適化制御
│   ├── cal.ts                   # リポップ計算、メンテ補正、ET/月齢/天候シード計算
│   ├── dataManager.ts           # アプリ状態管理、JSON読込、Firestore購読統合、タイマー管理、座標消去判定
│   ├── mobCard.ts               # モブリスト行・詳細カードDOM生成/差分更新、拡大鏡、マッププリロード
│   ├── mobSorter.ts             # グループ分類、ソート比較関数、フィルタ/ソートキャッシュ、変更検知
│   ├── modal.ts                 # 討伐報告モーダル・Lodestone認証モーダルの制御と入力サニタイズ
│   ├── readme.ts                # USER GUIDE モーダル制御
│   ├── server.ts                # Firebase初期化、Auth/AppCheck、Firestore購読・書き込み、Worker通信
│   ├── servertime.ts            # Cloudflare Worker `/time` を用いたサーバー時刻同期 (RTT補正)
│   ├── sidebar.ts               # ナビパネル制御、ランク/エリア/検索フィルタ、通知音/システム通知、エラーログ
│   ├── signals.ts               # 外部依存ゼロの軽量 Signal / Channel リアクティブ通知基盤
│   └── types/
│       ├── mob.ts               # Mob / RepopInfo / SpawnPoint / CullStatus 等の型定義とランク判定
│       ├── state.ts             # AppState / FilterState 型定義
│       └── vite-env.d.ts        # `*?raw` モジュール型宣言
├── public/
│   ├── sw.js                    # Service Worker
│   ├── icon/The_Hunt.png        # アプリアイコン・通知アイコン
│   ├── sound/                   # リンクシェル通知音 MP3
│   ├── js/lib/                  # marked.min.js, purify.min.js
│   ├── maps/                    # エリアマップ画像 (.webp)
│   └── json/                    # 静的マスタJSON群
├── server/
│   ├── cloudflare-worker.js     # Cloudflare Worker 本体 (/time, /code, /verify)
│   └── firestore.rules          # Firestore セキュリティルール
├── scripts/
│   ├── fetch-faloop.js          # Playwright による Faloop API レスポンス取得
│   ├── extract-ifrit.js         # Gaia レスポンスから Ifrit S/F ランク討伐データ抽出
│   ├── sync-firestore.js        # ifrit-kills.json と Firestore (s_latest / f_latest) の差分同期
│   └── faloop.py                # Faloop Socket.IO WebSocket リスナー（補助スクリプト）
└── .github/workflows/
    ├── deploy.yml               # GitHub Pages ビルド＆デプロイ
    └── fal-fetch.yml            # 定期 Faloop 取得＆Firestore 同期ワークフロー
```

---

## 2. データモデルと静的マスタ

### 2.1 モブ番号体系 (`MobNo`)

`MobNo` は **5桁の数値 (`E AA S I`)** で構成されます（例: `10111`）。

- **1桁目 (`E`)**: 拡張パッケージ ID (`Math.floor(no / 10000)`)
  - `EXPANSION_MAP`: `1: "新生"`, `2: "蒼天"`, `3: "紅蓮"`, `4: "漆黒"`, `5: "暁月"`, `6: "黄金"`
- **2〜3桁目 (`AA`)**: エリア番号
- **4桁目 (`S`)**: ランク枠 (`Math.floor(no / 10) % 10`)
  - `getRankFromNo(no)` により判定:
    - `1, 2` → `"S"`
    - `3, 4, 5` → `"A"`
    - `6, 7, 8, 9` → `"F"`
- **5桁目 (`I`)**: インスタンス番号 (`no % 10`)。モブ名先頭が `"1_〜"` のように数字＋アンダースコアで始まる場合、`renderNameWithInstance()` によりインスタンスバッジとして分離表示されます。

### 2.2 静的 JSON スキーマ (`public/json/`)

| ファイル                  | 役割                                 | 主な構造                                                                                                                                                             |
| ------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mob_data.json`           | 全モブのマスタ定義                   | `{ "mobs": { "<mobNo>": { r, n, a, min, max, cond?, moonPhase?, timeRange?, timeRanges?, weatherSeedRange?, weatherSeedRanges?, weatherDuration?, conditions? } } }` |
| `mob_locations.json`      | エリア別マップ画像と出現座標         | `{ "<エリア名>": { "mapImage": "<ファイル名>.webp", "locations": [{ "id", "x", "y", "mob_ranks": string[] }] } }`                                                    |
| `mob_aliases.json`        | モブ名検索用の略称・別名辞書         | `{ "<モブ名>": ["略称1", ... ] }` (`_` 始まりキーはコメント扱いとして除外)                                                                                           |
| `maintenance.json`        | メンテ情報フォールバック             | `{ "maintenance": { "start", "end", "serverUp", "message"? } }`                                                                                                      |
| `faloop-mob-map.json`     | Faloop ID → The Hunt 管理番号変換    | `{ "<faloopMobId>": { "mobNo", "name", "rank", "area" } }`                                                                                                           |
| `faloop-reverse-map.json` | The Hunt 管理番号 → Faloop ID 逆引き | `{ "<mobNo>": "<faloopMobId>" }`                                                                                                                                     |

`dataManager.ts` の `processMobData()` にて、`mob_data.json` の短縮キーは `Mob` 型フィールド（`rank`, `name`, `area`, `repopSeconds`, `maxRepopSeconds`, `condition`, `Expansion`, `ExpansionId`, `mapImage`, `locations`）に正規化されます。

### 2.3 アプリケーション状態 (`AppState`) と永続化 (`localStorage`)

`src/dataManager.ts` がシングルトン `state: AppState` を保持します。セキュリティ上、認証情報（`userId`, `lodestoneId`, `characterName`, `isVerified`）は `localStorage` に保存せず、起動時に Firebase ID トークンのカスタムクレームから復元します（旧キー `user_uuid`, `lodestone_id`, `character_name`, `is_verified` は起動時に削除）。

`localStorage` に保存される設定・キャッシュキーは以下の通りです。

| キー                                                                                 | 用途                                                                                                                      |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `huntFilterState`                                                                    | 選択中のランクタブ (`rank`)、拡張展開状態 (`clickStep`)、ランク別エリア集合 (`areaSets`)、Favo用ランク集合 (`allRankSet`) |
| `huntNotificationEnabled`                                                            | 通知 ON/OFF (`"true"` / `"false"`)                                                                                        |
| `huntNotificationVolume`                                                             | 通知音量 (`0`〜`100`、初期値 `80`)                                                                                        |
| `huntLastSeenTelopMessage`                                                           | 既読済みの告知メッセージ文字列                                                                                            |
| `sidebarState`                                                                       | PC フローティング窓の位置 (`rankWindowPos`, `searchWindowPos`)、開閉状態 (`rankOpen`, `searchOpen`, `panel`)              |
| `mapRatioCache_v1`                                                                   | マップ画像ごとのアスペクト比 (`"${w} / ${h}"`) キャッシュ                                                                 |
| `has_visited`                                                                        | 初回訪問フラグ（未設定時は初期ロード完了後に USER GUIDE を自動表示）                                                      |
| `huntWarmMs`, `huntWheelEase`, `huntWheelFirst`, `huntWheelRelease`, `huntListWheel` | 試験・調整用のスクロール／ウォームアップ設定オーバーライド                                                                |

### 2.4 リアクティブ状態連携 (`src/signals.ts`)

モジュール間の状態通知は `window.dispatchEvent(new CustomEvent(...))` を介さず、外部依存ゼロの軽量 Signal / Channel 機構で型安全に直接ディスパッチします。

- **`Signal<T>` (`createSignal`)**: `Object.is` による同値スキップ付きの値保持・購読通知（`maintenanceSignal`, `characterNameSignal`, `notificationEnabledSignal`, `filterSignal`, `locationsSignal`）。
- **`Channel<T>` (`createChannel`)**: 単発イベント用の型安全リスナー呼び出し（`initialDataLoadedChannel`, `criticalDataErrorChannel`, `mobUpdatedChannel`, `mobsBatchUpdatedChannel`, `mobsTickChannel`, `appNotifyChannel`）。

---

## 3. 時刻同期・リポップ計算・出現条件エンジン

### 3.1 サーバー時刻同期 (`src/servertime.ts`)

端末時計のずれを補正するため、Cloudflare Worker の `GET /time` からサーバー時刻を取得します。

- **RTT 補正**: リクエスト送信時刻 `t0` と受信時刻 `t1` から `rtt = t1 - t0` を算出し、`rtt <= 3000ms` のサンプルのうち最小 RTT のものを用いて `offset = data.t + rtt / 2 - t1` を採用します。
- **サンプリングと更新周期**:
  - 初回同期: 3 サンプル計測（すべて失敗した場合は 2 秒から最大 60 秒まで指数バックオフで再試行、`online` イベントでも再試行）
  - 定期同期: 60 分間隔（2 サンプル計測）
  - バックグラウンド復帰: 非表示時間が 10 分以上経過して復帰した場合に再同期

### 3.2 エオルゼア時間 (ET)・月齢・天候シード (`src/cal.ts`)

| 項目           | 計算仕様                                                                                                                                                                                                                                                                   |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ET 時間**    | ET 1 時間 = `175` 秒、ET 1 日 = `4200` 秒 (`175 * 24`)、ET 1 分 = `175000 / 60` ms (`EORZEA_MINUTE_MS = 2917`)                                                                                                                                                             |
| **月齢**       | 1 周期 = 32 ET 日 (`134400` 秒)、`EORZEA_SPEED_RATIO = 20.57142857142857`。`phase` (`1.0 <= phase < 33.0`) を算出し、4 ET 日ごとに 8 相（新月: `>=32.5                                                                                                                     |  | <4.5`, 満月: `16.5 <= phase < 20.5` 等）を判定 |
| **天候シード** | `WEATHER_CYCLE_SEC = 1400` 秒（ET 8 時間）ごとに更新。`seed = eorzeanDays * 100 + timeChunk` に対し `step1 = (seed << 11) ^ seed`, `step2 = ((step1 >>> 8) ^ step1) >>> 0` を行い `step2 % 100` (`0`〜`99`) を算出。`weatherSeedCache` に最大 `10000` サイクル分キャッシュ |

### 3.3 メンテナンス補正 (`getMaintenanceRepop`)

- 定数: `MAINT_FACTOR = 0.6`（F ランクは係数 `1`）。
- メンテ開始後 30 分間（`1800` 秒）は猶予期間（`inGrace`）とし、サーバー停止前の状態として計算します（ただし既に新しい `serverUp > maintenanceStart` が設定されている場合を除く）。
- メンテ開始から 30 分経過し、まだ `serverUp` を迎えていない間は `serverUp = maintenanceStart` と見なします。
- `lastKill === 0 || lastKill <= serverUp` の場合、`minRepop = serverUp + repopSeconds * factor`、`maxRepop = serverUp + maxRepopSeconds * factor` となります。それ以外は通常の `lastKill + repopSeconds` / `lastKill + maxRepopSeconds` を使用します。

### 3.4 出現条件探索とステータス判定 (`calculateRepop`, `findNextSpawn`)

1. **条件区間探索 (`findNextSpawn`)**:
   - `getMoonPhaseIntervals`（月齢：1 周期ずつ遅延生成）→ `getValidWeatherIntervals`（`weatherSeedRange` / `weatherSeedRanges` および継続時間 `weatherDuration.minutes`）→ `getValidEtIntervals`（`timeRange` / `timeRanges` / `conditions.firstNight`・`otherNights`）の順に区間を交差させます。
   - **計算経路の最適化**:
     - **未来探索上限と過去遡及の分離**: 未来方向は `LIMIT_DAYS = 20` 日先まで探索（長周期の複合条件モブ対応）しつつ、過去方向の天候遡及は `weatherDuration` に基づく `requiredSec` 分のみに限定（継続時間条件なしの場合は過去遡及ゼロ）。
     - **ET ブロック枝刈り (`doesWeatherCycleIntersectEt`)**: 継続時間条件がないモブでは、天候サイクル（ET 8 時間＝1400 秒）が `timeRange` / `timeRanges` と交差しない場合に天候シード計算をスキップします。
     - **ET 区間の O(1) 生成**: `timeRange` / `timeRanges` は 175 秒刻みで走査せず、ET 1 日（`4200` 秒）周期の算術計算で直接区間を生成します（複合月齢条件 `conditions` のみ従来走査）。
     - **探索開始余白 (`searchAnchor`)**: `baseSec - Math.max(ET_DAY_SEC, requiredWeatherSec + WEATHER_CYCLE_SEC)` とし、過剰な遡及を防止します。
   - ループ安全上限は `MAX_SEARCH_ITERATIONS = 5000` 回です。
   - 結果は `mob._spawnCache` に保持され、`appliedFactor`・`minRepop` が変わらず、かつ `now < _spawnCache.end` の間は `forceRecalc` 指定時も含めて再利用されます。
2. **ステータス判定 (`RepopStatus`)**:
   - `now >= maxRepop` → `"MaxOver"` (`elapsedPercent = 100`)
   - `now < minRepop` → `"Next"` (`elapsedPercent = 0`)
   - `minRepop <= now < maxRepop`:
     - 条件付きモブかつ次回条件区間が未来 → `"NextCondition"`
     - それ以外 → `"PopWindow"`
   - 条件区間内かつ `now >= minRepop` かつ `"MaxOver"` でない場合 → `"ConditionActive"`
   - メンテナンス停止中（`now >= maintenanceStart + 1800` かつ `serverUp` 未到達）、または猶予中に `minRepop >= maintenanceStart` もしくは `nextConditionSpawnDate >= maintenanceStart` の場合 → `"Maintenance"`
3. **残り時間算出と境界キャッシュ (`getRemainingSec`, `nextBoundarySec`)**:
   - `getRemainingSec` を `cal.ts` と `app.ts`（`updateMobState`）で共通化し、状態ごとの残り時間計算式を統一しています。
   - `minRepop`, `maxRepop`, `nextConditionSpawnDate`, `conditionWindowEnd`, `maintenanceStart`, `maintenanceStart + 1800`, `serverUp` のうち現在時刻より先の最小値を `nextBoundarySec` とし、`now < nextBoundarySec` の間は完全再計算をスキップして進捗率と残り時間のみ更新します。また `dataManager.ts` 側で `nextBoundarySec` に合わせた `setTimeout` タイマーを予約します。

---

## 4. リアルタイム同期・認証・バックエンド

### 4.1 Firestore データ構造と購読 (`src/server.ts`, `src/dataManager.ts`)

| パス                                          | 用途                                                                                                 | 書き込み主体                                                 |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `mob_status/s_latest`, `a_latest`, `f_latest` | ランク別討伐時刻 (`{ [mobNo]: { last_kill_time, prev_kill_time, reporter_id } }`)                    | 認証済みユーザー / `fal-fetch` (`s_latest`, `f_latest` のみ) |
| `mob_locations/{area}_{instance}`             | S モブ座標消去状態 (`points.{locId}.{culled_at, uncull_at, reporter_id}`)                            | 認証済みユーザー                                             |
| `shared_data/memo`                            | モブ別共有メモ (`{ [mobNo]: [{ memo_text, created_at, reporter_id }] }` または `[]`)                 | 認証済みユーザー                                             |
| `shared_data/maintenance`                     | メンテナンス日時・告知メッセージ (`{ start, end, serverUp, message }` または `{ maintenance: ... }`) | 管理者のみ（クライアント書き込み不可）                       |
| `users/{userId}`                              | 旧仕様の遺物                                                                                         | 読み書き全面禁止 (`allow read, write: if false`)             |

- **リトライ制御 (`listenWithRetry`)**: 各 `onSnapshot` はエラー時に指数バックオフ（通常ベース `1000ms`、`resource-exhausted` 時は `60000ms`、上限 `300000ms`、ランダムジッター `0.5〜1.5` 倍）で最大 8 回再接続を試みます。
- **キャッシュ除外**: `snap.metadata.fromCache === false` のデータを受信して初めて `realtimeOk` の各フラグが `true` となり、ヘッダー／エラーパネルの同期表示が「サーバー同期済み」になります。
- **初期ロードタイムアウト**: `FIRESTORE_LOAD_TIMEOUT = 8000ms` 経過しても `status` と `maintenance` が揃わない場合は強制完了させ、`maintenance` 未取得時は `./json/maintenance.json` へフォールバックします。
- **バックグラウンド省電力**: 通知が OFF の状態でタブが非表示になってから `5分` (`BACKGROUND_SUSPEND_MS`) 経過すると Firestore 購読を停止し、再表示時に再開します。また `10分` (`RESUME_REFRESH_THRESHOLD_MS`) 以上非表示だった場合も復帰時に再購読します。

### 4.2 Lodestone キャラクター認証 (`server/cloudflare-worker.js`, `src/modal.ts`)

1. **匿名ログイン & App Check**: 起動時に Firebase Anonymous Auth で `uid` を取得し、`ReCaptchaEnterpriseProvider` による App Check トークンを有効化します（`localhost` / `127.0.0.1` ではデバッグトークンを使用）。
2. **認証コード取得 (`GET /code`)**:
   - クライアントが Firebase ID トークン (`Authorization: Bearer`) と App Check トークン (`X-Firebase-AppCheck`) を付与して Worker に要求。
   - Worker は `HMAC-SHA256(HUNT_SECRET, "hunt-verify:" + uid)` の先頭 5 バイトを大文字 16 進数化した `HUNT-XXXXXXXXXX` を返却します。
3. **検証とクレーム付与 (`POST /verify`)**:
   - クライアントが Lodestone キャラクター URL または数字 ID（20 桁以内）を送信。
   - Worker は Origin チェック、Bot UA 拒否、Cloudflare `request.cf.country === 'JP'` 制限、レート制限（1 時間あたり `uid` ごとに最大 10 回）を実施。
   - `https://jp.finalfantasyxiv.com/lodestone/character/{lodestoneId}/` を取得し、`frame__chara__name` からキャラクター名、`character__selfintroduction` から認証コードの存在を検証。
   - 一致した場合、サービスアカウント JWT を用いて Google Identity Toolkit API (`accounts:update`) を呼び出し、対象 `uid` にカスタムクレーム `{ verified: true, lid: lodestoneId, cname: name }` を付与します。
   - クライアントは `user.getIdToken(true)` でトークンを強制更新し、クレームを取り込みます。

### 4.3 Firestore セキュリティルール (`server/firestore.rules`)

- `verified()` 関数（`request.auth != null && request.auth.token.verified == true`）を満たすユーザーのみ書き込み可能。
- `mob_status/{s_latest,a_latest,f_latest}`: 1 回の更新で変更できるキーは 1 つまで、ドキュメント内キー数上限 500、削除不可。
- `mob_locations/{docId}`: 新規作成時は `docId` が `.+_[0-9]` かつ 60 文字未満・2 キー以下、更新時は変更キー数 2 以下・上限 1000、削除不可。
- `shared_data/memo`: 1 回の更新で変更できるキーは 1 つまで、上限 500、削除不可。
- `shared_data/maintenance`: 読み取り専用。

---

## 5. UI・インタラクション・最適化仕様

### 5.1 画面レイアウトとレスポンシブ設計

- **ブレークポイント**:
  - `900px` (`desktopMq`): モバイルレイアウト（下部ナビ＋全画面/オーバーレイ詳細）と PC 2 カラムレイアウトの切り替え。ランク／検索パネルのドック表示 vs フローティング窓表示もこの基準で切り替わります。
  - `1024px` (`CONFIG.BREAKPOINT_PC`): 詳細ペインの `body-lock` 制御、通知方法の分岐（PC: システム通知 / モバイル: Web Audio 音声再生）に使用。
- **スクロールバー幅補正**: 起動時およびリサイズ時に `--sbw` CSS 変数を計測し、レイアウトズレを防止します。

### 5.2 グループ分け・ソート・リストアニメーション (`src/mobSorter.ts`, `src/app.ts`)

1. **グループ分類 (`getGroupKey`)**:
   - `MAINTENANCE` (`Maintenance`): `isMaintenanceStop || isBlockedByMaintenance`
   - `MAX_OVER` (`Over`): `status === "MaxOver"`
   - `WINDOW` (`Open`): `status === "PopWindow" || "ConditionActive" || "NextCondition"`
   - `NEXT` (`Cooldown`): その他（`Next`, `Unknown` 等）
   - 各グループのヘッダーをクリック／Enter・Space キーで折りたたみ可能（`collapsedGroups`）。`MAINTENANCE` は該当モブが 0 体のときは非表示。
2. **ソート順 (`allTabComparator`)**:
   - メンテ停止中を最下位、`"MaxOver"` を最上位に配置。
   - `"MaxOver"` 同士（A ランク以外）は条件区間中を優先し、`maxRepop` 昇順 → ランク優先度（`S > F > A`）→ `ExpansionId` 降順 → インスタンス番号昇順 → モブ番号昇順。
   - 条件区間中（`isInConditionWindow`）のモブを優先。
   - `NEXT` / `MAINTENANCE` 内は `minRepop` 昇順。
   - `WINDOW` 内およびその他は `elapsedPercent`（整数切り捨て）降順 → ランク優先度（`S > A > F`）→ `ExpansionId` 降順 → インスタンス番号昇順 → モブ番号昇順。
3. **描画・アニメーション**:
   - `syncDomOrder()` は既存 DOM ノードを再利用し、FLIP 法で位置変化をスライドアニメーションさせます。
   - 削除・折りたたみされる行は `ghostLayer` (`#moblist-ghosts`) に残像を生成してフェードアウト／スライドアウトさせます。
   - `WINDOW` または `MAX_OVER` に新しく入った行は `is-flash` クラスで 1 回発光させます。

### 5.3 パフォーマンス最適化 (`src/app.ts`, `src/mobCard.ts`, `src/dataManager.ts`)

- **初期・メンテ更新時の優先計算 (`calculateMobsPrioritized`)**: 現在のフィルタ条件に一致するモブを優先して同期計算し、非一致モブは `requestIdleCallback`（フォールバック `setTimeout`）でバックグラウンド計算します。フィルタ切替時は `ensureAllMobsCalculated()` で未計算分を即時補完します。
- **可視範囲監視**: `IntersectionObserver` (`rootMargin: '800px 0px'`) により、画面付近のモブ行だけを `visibleCards` として更新対象にします。
- **差分ハッシュ**: `updateCardFull()` は `status`, `timeRemaining`, `Math.floor(elapsedPercent)`（整数％）, `isInConditionWindow`, `spawn_cull_status`, `memo`, `lodestoneId` から `stateHash` を生成し、変化がない場合は DOM 更新をスキップします。
- **2 段階更新タイマーと折りたたみスキップ**: `EORZEA_MINUTE_MS` (約 2.917 秒) ごとのループ内で、全件更新する **Tier B (`60000ms`)** と、次の境界まで `125` 秒 (`URGENT_WINDOW_SEC`) 以内のモブのみ更新する **Tier C (`EORZEA_MINUTE_MS`)** を使い分けます。通知 OFF かつ折りたたみグループ内（詳細ペイン未表示）のモブは更新をスキップし、グループ展開時に `recalcIfStale()` で最新化します。
- **バックグラウンド描画抑制**: `document.visibilityState === 'hidden'` の間は DOM 更新を見送り、`needsCatchUp = true` を立てて復帰時に一括反映します。
- **カスタムホイールスクロール**: PC 環境でリスト上・余白上のホイール操作を線形補間し、操作中は透明シールド (`#moblist-shield`) を被せて不要なホバー再計算を防ぎます（`localStorage.huntListWheel === "native"` で標準スクロールへ切替可）。
- **GPU ウォームアップ**: マウス移動後 2 秒間、`#warm-dot` を 1px 振動させて GPU スリープによるフレーム落ちを抑制します（`prefers-reduced-motion: reduce` 時は無効）。

### 5.4 モブカード・座標埋め・拡大鏡 (`src/mobCard.ts`, `src/dataManager.ts`, `src/app.ts`)

- **共有メモ**: 最大 30 文字（改行除去）。入力確定 (`change`) 時に楽観的 UI 更新を行い、`shared_data/memo` へ保存します。メモ更新時刻が最終討伐時刻以降（または未討伐）の場合、リスト行にメモアイコン (`📝`) とツールチップを表示します。
- **座標消去判定 (`isCulled`)**:
  - 同一エリア・同一インスタンスの **S ランクモブの `last_kill_time`**（存在しない場合は対象モブ自身の `last_kill_time`）および **メンテ明け時刻 (`serverUp`)** より後の `culled_at` / `uncull_at` タイムスタンプのみを有効と見なし、最新の操作に応じて消去済み (`true`) / 未消去 (`false`) を判定します。
  - S/A ランク共有ポイントのみ操作可能（B ランク専用ポイントは表示のみ）。未確認地点が残り 1 か所になると `(確)` 強調表示（緑）となり、リスト行には `📍番号` が表示されます。複数残っている場合は残数バッジが表示されます。
  - 操作方法: PC は左クリック、タッチデバイス (`hover: none`) は `1000ms` (`CLICK_THRESHOLD`) 以内のダブルタップで切り替え（楽観的更新＋失敗時ロールバック）。
  - 詳細カードのマップ描画（`updateMapOverlay`）では `getSpawnCountInfo` で判定済みの `validSpawnPoints` を再利用し、`isCulled` の二重計算を排除しています。
- **マップ拡大鏡 (`#global-magnifier`)**: `.map-container` 上で右クリック長押し（`button === 2`）すると、2.0 倍 (`MAP_ZOOM_SCALE`) に拡大したクローンをカーソル追従表示します。
- **画像プリロードと比率キャッシュ**: 初期データ読込後に `requestIdleCallback` で F ランク以外のマップ画像を順次デコードし、縦横比を `mapRatioCache_v1` に保存してレイアウトシフトを防止します。

### 5.5 ナビゲーション・検索・通知・報告モーダル (`src/sidebar.ts`, `src/modal.ts`, `src/readme.ts`)

- **RANK フィルター**: `ALL` (UI表記 `Favo`), `S rank`, `A rank`, `FATE` の 4 タブ。同じタブを再クリックすると `clickStep` が `1 ↔ 2` で切り替わり、拡張／ランク別サブフィルタ（カルーセル）を開閉します。PC ではドラッグ移動・ダブルクリック位置リセット可能なフローティング窓になります。
- **検索**: ひらがな・カタカナ・大文字小文字を正規化し、`mob_aliases.json` の略称も含めて部分一致検索します（120ms デバウンス）。モブカードを開くと `dismissSearch()` によりクエリがクリアされ、モバイルでは検索パネルも閉じます。
- **告知・メンテ・エラー**:
  - メンテナンス情報は開始 7 日前 (`MAINTENANCE_SHOW_BEFORE_MS`) 〜 終了 4 日後 (`MAINTENANCE_SHOW_AFTER_MS`) の間に表示・アラートバッジ点灯。
  - 告知メッセージは未読時にバッジ点灯し、パネルを開くと `setTelopRead()` で既読化。キャラクター名（未認証時は「名無しさん」）を表示します。
  - エラーパネルは `console.error`, `window.error`, `unhandledrejection` をフックして最新 50 件 (`MAX_ERROR_LOG`) を保持し、同期状態（`サーバー接続中…` / `サーバー同期済み` / `オフライン`）を表示します。
- **通知機能 (`checkAndNotify`)**:
  - 条件付き出現モブ（`nextConditionSpawnDate` と `conditionWindowEnd` を持つモブ）を対象に、開始 **2 分前 (`120000ms`)** と **開始直後** に通知します。通知時刻の 10 分以内に入ると精密な `setTimeout` (`scheduleRecheck`) を仕掛けます。
  - Web Audio API (`AudioContext` + `GainNode`) で `./sound/01 FFXIV_Linkshell_Transmission.mp3` を再生（モバイル）または `Notification` / Service Worker `showNotification`（PC `>= 1024px`）を発火します。
  - ベルボタン長押し（500ms）で音量スライダーポップアップを開閉できます。
- **討伐報告 (`submitReport`)**:
  - A ランクはボタン押下で現在サーバー時刻を即時送信（`instant`）。S・F ランクは日時入力モーダル（`modal`）を開きます。
  - 検証ルール: 現在時刻より 10 分 (`600000ms`) 以上未来の時刻は常に拒否。前回討伐がある場合の最短 POP 時刻より 5 分 (`300000ms`) 以上早い時刻は通常拒否されますが、「修正する (`#report-force-submit`)」チェックでバイパス可能です。
  - モーダルの日時入力欄は `keydown` / `beforeinput` / `paste` で全角文字や不正入力をサニタイズします。

---

## 6. PWA / Service Worker (`public/sw.js`)

キャッシュ名 `hunt-cache-v7` を使用し、インストール時に `maintenance.json`, `mob_data.json`, `mob_locations.json`, 全マップ `.webp`, アイコン, 通知音 MP3 をプリキャッシュします。

- **除外対象**: `firestore.googleapis.com`, `identitytoolkit.googleapis.com`, `securetoken.googleapis.com`, `firebasestorage.googleapis.com`, `firebaseinstallations.googleapis.com`, および `firebaseio.com`, `firebaseapp.com`, `workers.dev`（サブドメイン含む）と GET 以外のリクエストは素通りさせます。
- **キャッシュ戦略**:
  1. **不変アセット** (`/maps/`, `/icon/`, `/sound/`, 画像・音声・フォント拡張子): **Cache-First**
  2. **HTML ナビゲーション**: **Network-First**（オフライン時はキャッシュまたは `./index.html` フォールバック）
  3. **JSON / CSS / JS 等**: **Stale-While-Revalidate**

---

## 7. 自動化スクリプト & CI/CD

### 7.1 GitHub Pages デプロイ (`.github/workflows/deploy.yml`)

- **トリガー**: `main` ブランチへの push、または手動実行 (`workflow_dispatch`)。
- **処理**: Node.js 22 上で `npm ci` → `BASE_PATH=/<repo>/ npm run build` (`tsc && vite build`) → `./dist` を GitHub Pages へデプロイ。

### 7.2 Faloop データ取得・Firestore 同期 (`.github/workflows/fal-fetch.yml`)

- **トリガー**: 毎日 UTC `23:50`（JST `08:50`）および UTC `07:50`（JST `16:50`）、または手動実行。
- **処理パイプライン**:
  1. `scripts/fetch-faloop.js`: Playwright (Chromium) で `https://faloop.app/` を開き、JP / `ifrit` ワールドを選択して `/api/` の JSON レスポンスを `faloop-output/` に保存、`/data-center/gaia` レスポンスを `gaia-response.json` に保存。
  2. `scripts/extract-ifrit.js`: `gaia-response.json` から `worldId2 === "ifrit"` かつ `S` / `F` ランクのみを抽出（SS モブ `ker`, `forgiven_rebellion`, `arch_aethereater` は除外）し、`faloop-mob-map.json` / `faloop-reverse-map.json` と照合して `ifrit-kills.json` を出力。
  3. `scripts/sync-firestore.js`: `FIREBASE_SERVICE_ACCOUNT_JSON` を用いて Firestore の `mob_status/s_latest` と `mob_status/f_latest` を取得し、`ifrit-kills.json` の `last_kill_time` が既存より新しい場合（または新規）のみ `last_kill_time` と `prev_kill_time` を更新（A ランクおよび `reporter_id` は更新しない）。`--dry-run` オプション対応。
- **補助スクリプト (`scripts/faloop.py`)**: `wss://faloop.app/comms/socket.io/?EIO=4&transport=websocket` へ接続し、Ifrit のリアルタイム討伐イベントを Firestore へ書き込む Python スクリプト。
