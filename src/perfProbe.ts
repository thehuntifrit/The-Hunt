// 一時的な計測用。原因が分かったら、このファイルと app.ts の import を削除する
// URL の末尾に ?perf を付けて開いたときだけ動く
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getToken } from "firebase/app-check";
import { getFirestore, collection, doc, onSnapshot } from "firebase/firestore";
import { appCheck, firebaseReady, isPrimaryRealtimeConnected } from "./server";
import { getState } from "./dataManager";

if (new URLSearchParams(location.search).has("perf")) {
  const marks = new Map<string, number>();
  const mark = (label: string) => {
    if (!marks.has(label)) marks.set(label, performance.now());
  };
  const sec = (ms: number) => (ms / 1000).toFixed(2);

  mark("プログラム開始");

  void firebaseReady.then(() => {
    getToken(appCheck, false)
      .then(() => mark("App Check 完了"))
      .catch(() => mark("App Check 失敗"));

    const unsubscribe = onAuthStateChanged(getAuth(), user => {
      if (!user) return;
      unsubscribe();
      mark("ログイン復元");
      user.getIdToken()
        .then(() => mark("IDトークン完了"))
        .catch(() => mark("IDトークン失敗"));
    });

    const db = getFirestore();
    const watch = (label: string, ref: any) => {
      const stop = onSnapshot(ref, { includeMetadataChanges: true }, (snap: any) => {
        if (snap.metadata.fromCache) {
          mark(`${label} キャッシュ`);
          return;
        }
        mark(`${label} サーバー`);
        stop();
      });
    };
    watch("status S", doc(db, "mob_status", "s_latest"));
    watch("status A", doc(db, "mob_status", "a_latest"));
    watch("status F", doc(db, "mob_status", "f_latest"));
    watch("maintenance", doc(db, "shared_data", "maintenance"));
    watch("memo", doc(db, "shared_data", "memo"));
    watch("locations", collection(db, "mob_locations"));
  });

  const panel = document.createElement("pre");
  panel.style.cssText = "position:fixed;left:8px;top:8px;z-index:2147483647;margin:0;padding:8px;background:#000;color:#fff;font:12px/1.5 monospace;white-space:pre-wrap;max-width:calc(100vw - 16px);";
  panel.addEventListener("click", () => panel.remove());
  document.body.appendChild(panel);

  const targets: Array<[string, string]> = [
    ["mob_data.json", "mob_data.json"],
    ["recaptcha", "reCAPTCHA"],
    ["exchangeRecaptchaEnterpriseToken", "App Check交換"],
    ["securetoken.googleapis.com", "IDトークン更新"]
  ];

  const startedAt = performance.now();
  const timer = window.setInterval(() => {
    if (getState().mobs.length > 0) mark("基礎データ完了");
    if (isPrimaryRealtimeConnected()) mark("サーバー受信");
    if (getState().initialLoadComplete && isPrimaryRealtimeConnected()) mark("最新データ(チェック)");

    const lines = ["■ 完了した時点(ページを開いてからの秒)"];
    Array.from(marks)
      .sort((a, b) => a[1] - b[1])
      .forEach(([label, ms]) => lines.push(`${sec(ms)}  ${label}`));

    lines.push("", "■ 通信(開始 → 所要秒)");
    for (const entry of performance.getEntriesByType("resource")) {
      const hit = targets.find(([key]) => entry.name.includes(key));
      if (hit) lines.push(`${sec(entry.startTime)} → ${sec(entry.duration)}  ${hit[1]}`);
    }

    lines.push("", "(タップで閉じる)");
    panel.textContent = lines.join("\n");

    if (performance.now() - startedAt > 20000) window.clearInterval(timer);
  }, 100);
}