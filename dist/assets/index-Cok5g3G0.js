(function () { const e = document.createElement("link").relList; if (e && e.supports && e.supports("modulepreload")) return; for (const s of document.querySelectorAll('link[rel="modulepreload"]')) r(s); new MutationObserver(s => { for (const i of s) if (i.type === "childList") for (const o of i.addedNodes) o.tagName === "LINK" && o.rel === "modulepreload" && r(o) }).observe(document, { childList: !0, subtree: !0 }); function t(s) { const i = {}; return s.integrity && (i.integrity = s.integrity), s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy), s.crossOrigin === "use-credentials" ? i.credentials = "include" : s.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin", i } function r(s) { if (s.ep) return; s.ep = !0; const i = t(s); fetch(s.href, i) } })(); const wg = "https://icy-resonance-2526.the-hunt-ifrit.workers.dev/", kT = 3, NT = 2, Af = 3e3, MT = 60 * 60 * 1e3, DT = 10 * 60 * 1e3; let vg = 0; function Ve() { return Date.now() + vg } const Sg = []; function xT(n) { Sg.push(n) } let hl = !1, Lo = !1, mo = 2e3, dl = null; async function Ws() { if (!hl) { hl = !0; try { let n = null; const e = Lo ? NT : kT; for (let t = 0; t < e; t++) { const r = new AbortController, s = setTimeout(() => r.abort(), Af + 1e3); try { const i = Date.now(), o = await fetch(`${wg}time?_=${i}`, { cache: "no-store", signal: r.signal }); if (!o.ok) continue; const c = await o.json(), l = Date.now(), u = l - i; if (typeof c.t != "number" || u > Af) continue; const d = c.t + u / 2 - l; (!n || u < n.rtt) && (n = { rtt: u, offset: d }) } catch { } finally { clearTimeout(s) } } n ? (vg = n.offset, Lo = !0, mo = 2e3, Sg.forEach(t => { try { t() } catch { } })) : Lo || (dl && clearTimeout(dl), dl = setTimeout(() => void Ws(), mo), mo = Math.min(mo * 2, 6e4)) } finally { hl = !1 } } } let bf = !1; function LT() { if (bf) return; bf = !0, Ws(), setInterval(() => void Ws(), MT), window.addEventListener("online", () => { Lo || Ws() }); let n = 0; document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") { n = Date.now(); return } if (!n) return; const e = Date.now() - n; n = 0, e >= DT && Ws() }) } const Ze = 175, Nt = 1400, Mt = Ze * 24, Hl = Mt * 32, Rf = Mt * 4, VT = 20.57142857142857, Zs = 5e3, Ag = 20, bg = 2917, OT = .6; function ei(n) { if (!n) return null; if (n instanceof Date) return n; if (typeof n == "object" && typeof n.toDate == "function") return n.toDate(); if (typeof n == "object" && n.seconds !== void 0) return new Date(n.seconds * 1e3); const e = new Date(n); return isNaN(e.getTime()) ? null : e } function FT(n) { n < 0 && (n = 0); const e = Math.floor(n / 3600), t = Math.floor(n % 3600 / 60), r = s => s.toString(); return { d: "0", h: r(e), m: r(t), rawH: e, rawM: t } } function ra(n) { n < 0 && (n = 0); const e = Math.floor(n / 3600), t = Math.floor(n % 3600 / 60); return `${String(e).padStart(3, " ")}:${String(t).padStart(2, "0")}` } function Za(n, e) { let t; return function (...s) { clearTimeout(t), t = setTimeout(() => n(...s), e) } } function BT(n = new Date) { const e = n.getTime(), t = Ze * 1e3, i = Math.floor(e / t) % 24, o = e % t, c = t / 60, l = Math.floor(o / c); return { hours: i.toString().padStart(2, "0"), minutes: l.toString().padStart(2, "0") } } function Rg(n) { return Math.floor(n / Ze) % 24 } function UT(n) { return Math.floor(n / Ze) * Ze } function Cf(n) { return Math.floor(n / Nt) * Nt } function Cg(n) { return n * VT / 86400 % 32 + 1 } function Zu(n = new Date) { const e = n.getTime() / 1e3, t = Cg(e); let r = null, s = "🌑", i = "新月"; return t >= 32.5 || t < 4.5 ? (r = "新月", s = "🌑", i = "新月") : t < 8.5 ? (s = "🌒", i = "三日月") : t < 12.5 ? (s = "🌓", i = "上弦の月") : t < 16.5 ? (s = "🌔", i = "十三夜") : t < 20.5 ? (r = "満月", s = "🌕", i = "満月") : t < 24.5 ? (s = "🌖", i = "十六夜") : t < 28.5 ? (s = "🌗", i = "下弦の月") : (s = "🌘", i = "二十六夜"), { phase: t, label: r, icon: s, fullName: i } } function $T(n = new Date) { const e = Math.floor(n.getTime() / 1e3), t = Math.floor(e / Ze), r = Math.floor(t / 24); let s = t % 24 - t % 8; s = (s + 8) % 24; const i = r * 100 + s, o = i << 11 ^ i; return ((o >>> 8 ^ o) >>> 0) % 100 } const qT = 1e4, po = new Map; function HT(n) { const e = Math.floor(n / Nt); let t = po.get(e); return t === void 0 && (po.size >= qT && po.clear(), t = $T(new Date(e * Nt * 1e3)), po.set(e, t)), t } function jT(n, e) { if (n.weatherSeedRange) { const [t, r] = n.weatherSeedRange; return e >= t && e <= r } return n.weatherSeedRanges ? n.weatherSeedRanges.some(([t, r]) => e >= t && e <= r) : !1 } function WT(n, e) { if (n.conditions || !n.timeRange && !n.timeRanges) return !0; const t = Rg(e); for (let r = 0; r < 8; r++) { const s = (t + r) % 24; if (n.timeRange && jl(n.timeRange, s) || n.timeRanges && n.timeRanges.some(i => jl(i, s))) return !0 } return !1 } function jl(n, e) { const { start: t, end: r } = n; return t < r ? e >= t && e < r : e >= t || e < r } function go(n, e) { return jl(n, Rg(e)) } function Pf(n, e) { if (n.conditions) { const t = Cg(e), { firstNight: r, otherNights: s } = n.conditions; return r != null && r.timeRange && zT(t) ? go(r.timeRange, e) : s != null && s.timeRange && KT(t) ? go(s.timeRange, e) : !1 } return n.timeRange ? go(n.timeRange, e) : n.timeRanges ? n.timeRanges.some(t => go(t, e)) : !0 } function zT(n) { return n >= 32.5 || n < 1.5 } function KT(n) { return n >= 1.5 && n < 4.5 } function GT(n, e) { const t = Zu(new Date(n * 1e3)).phase; let r = e - t; r < 0 && (r += 32); let s = n + r * Mt; return s < n && (s += Hl), s } function* QT(n, e, t) { var l; const r = (((l = n.weatherDuration) == null ? void 0 : l.minutes) || 0) * 60; if (!n.weatherSeedRange && !n.weatherSeedRanges) { yield [e, t]; return } const s = Ag * 24 * 3600, i = u => jT(n, HT(u)); let o = 0, c = Cf(e); if (r > 0 && i(c)) { const u = Math.max(e - s, Cf(e - r)); for (; ;) { const d = c - Nt; if (d < u || !i(d)) break; c = d } } for (; c < t && !(o++ > Zs);) { let u = null; for (; c < t && !(o++ > Zs);) { if ((r > 0 || WT(n, c)) && i(c)) { u = c; break } if (c += Nt, c - e > s) break } if (u === null) break; let d = u + Nt; for (; i(d) && !(o++ > Zs);)d += Nt; if (d - u >= r) { const f = Math.max(u + r, e), p = Math.min(d, t); f < p && (yield [f, p]) } c = d } } function* XT(n, e, t) { if (!n.timeRange && !n.timeRanges && !n.conditions) { yield [e, t]; return } if (n.conditions) { let o = UT(e), c = 0; for (; o < t && !(c++ > Zs);)if (Pf(n, o)) { const l = o; let u = o + Ze, d = u; for (; d < t + Ze && Pf(n, d);)u += Ze, d += Ze; const f = Math.max(l, e), p = Math.min(u, t); f < p && (yield [f, p]), o = u } else o += Ze; return } const r = n.timeRanges ? n.timeRanges.slice().sort((o, c) => o.start - c.start) : [n.timeRange]; let s = Math.floor(e / Mt) * Mt - Mt, i = 0; for (; s < t && !(i++ > Zs);) { for (const o of r) { const c = o.start < o.end ? o.end : o.end + 24, l = s + o.start * Ze, u = s + c * Ze, d = Math.max(l, e), f = Math.min(u, t); d < f && (yield [d, f]) } s += Mt } } function* YT(n, e, t) { if (!n.moonPhase) { yield [e, t]; return } const r = n.moonPhase === "新月" ? 32.5 : 16.5, s = Zu(new Date(e * 1e3)).phase; if (n.moonPhase === "新月" && (s >= 32.5 || s < 4.5) || n.moonPhase === "満月" && s >= 16.5 && s < 20.5) { let o = e - (s - r) * Mt; for (; o > e;)o -= Hl; const c = o + Rf; c > e && (yield [e, c]) } let i = GT(e, r); for (; i < t;)yield [i, i + Rf], i += Hl } function JT(n, e, t, r = 0) { for (const [s, i] of YT(n, e, t)) { const o = QT(n, s, i); for (const [c, l] of o) { const u = XT(n, c, l); for (const [d, f] of u) { const p = Math.max(d, e), y = f; if (p < y) { if (r > 0 && y <= r) continue; return { start: p, end: y } } } } } return null } function Wl(n) { if (n.isInWindow && n.windowEndSec !== null && n.status !== "Maintenance") return n.windowEndSec - n.now; switch (n.status) { case "MaxOver": return n.now - n.maxRepop; case "Next": return (n.hasCondition && n.nextConditionSec !== null && n.nextConditionSec > n.minRepop ? n.nextConditionSec : n.minRepop) - n.now; case "PopWindow": return n.maxRepop - n.now; case "NextCondition": return (n.nextConditionSec ?? n.maxRepop) - n.now; default: return n.fallbackSec - n.now } } function ec(n, e, t = {}) { var w, S; const { forceRecalc: r = !1 } = t, s = Ve() / 1e3, i = n.last_kill_time || 0, o = e && e.maintenance ? e.maintenance : e; if (!o || !o.start) return kf("Unknown"); const c = ei(o.start); if (!c) return kf("Unknown"); const { minRepop: l, maxRepop: u, appliedFactor: d } = Ng(n, i, o, s), f = ei(o.serverUp || o.end), p = f ? f.getTime() / 1e3 : 0, y = c.getTime() / 1e3, R = new Date(l * 1e3); let k = "Unknown", N = ""; const V = null; let C = null, M = null, O = !1; const H = !!(n.moonPhase || n.timeRange || n.timeRanges || n.weatherSeedRange || n.weatherSeedRanges || n.conditions); if (!r && n.repopInfo && n.repopInfo.nextBoundarySec && Number.isFinite(n.repopInfo.nextBoundarySec) && n.repopInfo.minRepop === l && n.repopInfo.maxRepop === u && s < n.repopInfo.nextBoundarySec) { const _ = n.repopInfo; s >= u ? _.elapsedPercent = 100 : s >= l && u > l ? _.elapsedPercent = Math.min(100, Math.floor((s - l) / (u - l) * 100)) : _.elapsedPercent = 0; const Q = _.nextConditionSpawnDate ? _.nextConditionSpawnDate.getTime() / 1e3 : null, we = _.conditionWindowEnd ? _.conditionWindowEnd.getTime() / 1e3 : null; return _.timeRemaining = ra(Wl({ status: String(_.status), now: s, minRepop: l, maxRepop: u, hasCondition: H, nextConditionSec: Q, windowEndSec: we, isInWindow: !!_.isInConditionWindow, fallbackSec: _.nextBoundarySec ?? s })), _ } if (H) { let _ = !1; if (n._spawnCache ? (n._spawnCache.appliedFactor !== d || n._spawnCache.minRepop !== l || s >= n._spawnCache.end) && (_ = !0) : _ = !0, _) { const Q = Math.max(l, s), we = (((w = n.weatherDuration) == null ? void 0 : w.minutes) || 0) * 60, ws = Math.max(Mt, we + Nt), Uc = Q - ws, ur = Q + Ag * 24 * 3600, jt = JT(n, Uc, ur, Q); jt ? n._spawnCache = { appliedFactor: d, minRepop: l, start: jt.start, end: jt.end } : n._spawnCache = null } if (n._spawnCache) { const Q = Math.max(n._spawnCache.start, l), we = n._spawnCache.end; Q < we && (C = new Date(Q * 1e3), M = new Date(we * 1e3), O = s >= Q && s < we && s >= l) } } let B = 0; s >= u ? (k = "MaxOver", B = 100) : s < l ? k = "Next" : (k = "PopWindow", B = u <= l ? 0 : Math.min(100, Math.floor((s - l) / (u - l) * 100)), H && C && C.getTime() / 1e3 > s && (k = "NextCondition")), O && s >= l && k !== "MaxOver" && (k = "ConditionActive"), N = ra(Wl({ status: k, now: s, minRepop: l, maxRepop: u, hasCondition: H, nextConditionSec: C ? C.getTime() / 1e3 : null, windowEndSec: M ? M.getTime() / 1e3 : null, isInWindow: O, fallbackSec: u })); const T = !!(c && s >= y + 1800 && !(p > y && s >= p)); let E = !1; y && s < y + 1800 && (l >= y || C && C.getTime() / 1e3 >= y) && (E = !0), (T || E) && (k = "Maintenance"); const v = [l, u, C ? C.getTime() / 1e3 : null, M ? M.getTime() / 1e3 : null, y, y + 1800, p > y ? p : null].filter(_ => _ !== null && _ > s).reduce((_, Q) => Math.min(_, Q), 1 / 0); return { minRepop: l, maxRepop: u, elapsedPercent: B, timeRemaining: N, conditionRemaining: V, status: k, nextMinRepopDate: R, nextConditionSpawnDate: C, conditionWindowEnd: M, isInConditionWindow: O, isMaintenanceStop: T, isBlockedByMaintenance: E, maintStart: y, maintEnd: p || (((S = ei(o == null ? void 0 : o.end)) == null ? void 0 : S.getTime()) ?? 0) / 1e3, nextBoundarySec: v } } const ZT = Array.from({ length: 60 }, (n, e) => e < 10 ? `0${e}` : String(e)), kt = n => ZT[n] ?? String(n).padStart(2, "0"); function Pg(n) { return n instanceof Date ? n : typeof n == "string" ? new Date(n) : new Date(n * 1e3) } function zl(n) { if (!n) return "--/-- --:--"; const e = Pg(n); return `${kt(e.getMonth() + 1)}/${kt(e.getDate())} ${kt(e.getHours())}:${kt(e.getMinutes())}` } function kg(n) { if (!n) return "--/-- --:--:--"; const e = Pg(n); return `${kt(e.getMonth() + 1)}/${kt(e.getDate())} ${kt(e.getHours())}:${kt(e.getMinutes())}:${kt(e.getSeconds())}` } function kf(n) { return { minRepop: null, maxRepop: null, elapsedPercent: 0, timeRemaining: "", status: n || "Unknown", nextMinRepopDate: null, nextConditionSpawnDate: null, conditionWindowEnd: null, conditionRemaining: null, isInConditionWindow: !1, isMaintenanceStop: !1, isBlockedByMaintenance: !1, nextBoundarySec: null } } function Ng(n, e, t, r) { var f, p; const s = t && t.maintenance ? t.maintenance : t, i = n.repopSeconds, o = n.maxRepopSeconds; if (!s || !s.start) return { minRepop: e + i, maxRepop: e + o, appliedFactor: 1 }; const c = (((f = ei(s == null ? void 0 : s.start)) == null ? void 0 : f.getTime()) ?? 0) / 1e3, l = n.rank === "F"; let u = (((p = ei((s == null ? void 0 : s.serverUp) || (s == null ? void 0 : s.end))) == null ? void 0 : p.getTime()) ?? 0) / 1e3; const d = r >= c && r < c + 1800; if (d && u > c) return { minRepop: e + i, maxRepop: e + o, appliedFactor: 1 }; if (r >= c && !d && u <= c && (u = c), e === 0 || e <= u) { const y = l ? 1 : OT; return { minRepop: u + i * y, maxRepop: u + o * y, appliedFactor: y } } return { minRepop: e + i, maxRepop: e + o, appliedFactor: 1 } } const ew = () => { }; var Nf = {};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mg = function (n) { const e = []; let t = 0; for (let r = 0; r < n.length; r++) { let s = n.charCodeAt(r); s < 128 ? e[t++] = s : s < 2048 ? (e[t++] = s >> 6 | 192, e[t++] = s & 63 | 128) : (s & 64512) === 55296 && r + 1 < n.length && (n.charCodeAt(r + 1) & 64512) === 56320 ? (s = 65536 + ((s & 1023) << 10) + (n.charCodeAt(++r) & 1023), e[t++] = s >> 18 | 240, e[t++] = s >> 12 & 63 | 128, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128) : (e[t++] = s >> 12 | 224, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128) } return e }, tw = function (n) { const e = []; let t = 0, r = 0; for (; t < n.length;) { const s = n[t++]; if (s < 128) e[r++] = String.fromCharCode(s); else if (s > 191 && s < 224) { const i = n[t++]; e[r++] = String.fromCharCode((s & 31) << 6 | i & 63) } else if (s > 239 && s < 365) { const i = n[t++], o = n[t++], c = n[t++], l = ((s & 7) << 18 | (i & 63) << 12 | (o & 63) << 6 | c & 63) - 65536; e[r++] = String.fromCharCode(55296 + (l >> 10)), e[r++] = String.fromCharCode(56320 + (l & 1023)) } else { const i = n[t++], o = n[t++]; e[r++] = String.fromCharCode((s & 15) << 12 | (i & 63) << 6 | o & 63) } } return e.join("") }, Dg = { byteToCharMap_: null, charToByteMap_: null, byteToCharMapWebSafe_: null, charToByteMapWebSafe_: null, ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", get ENCODED_VALS() { return this.ENCODED_VALS_BASE + "+/=" }, get ENCODED_VALS_WEBSAFE() { return this.ENCODED_VALS_BASE + "-_." }, HAS_NATIVE_SUPPORT: typeof atob == "function", encodeByteArray(n, e) { if (!Array.isArray(n)) throw Error("encodeByteArray takes an array as a parameter"); this.init_(); const t = e ? this.byteToCharMapWebSafe_ : this.byteToCharMap_, r = []; for (let s = 0; s < n.length; s += 3) { const i = n[s], o = s + 1 < n.length, c = o ? n[s + 1] : 0, l = s + 2 < n.length, u = l ? n[s + 2] : 0, d = i >> 2, f = (i & 3) << 4 | c >> 4; let p = (c & 15) << 2 | u >> 6, y = u & 63; l || (y = 64, o || (p = 64)), r.push(t[d], t[f], t[p], t[y]) } return r.join("") }, encodeString(n, e) { return this.HAS_NATIVE_SUPPORT && !e ? btoa(n) : this.encodeByteArray(Mg(n), e) }, decodeString(n, e) { return this.HAS_NATIVE_SUPPORT && !e ? atob(n) : tw(this.decodeStringToByteArray(n, e)) }, decodeStringToByteArray(n, e) { this.init_(); const t = e ? this.charToByteMapWebSafe_ : this.charToByteMap_, r = []; for (let s = 0; s < n.length;) { const i = t[n.charAt(s++)], c = s < n.length ? t[n.charAt(s)] : 0; ++s; const u = s < n.length ? t[n.charAt(s)] : 64; ++s; const f = s < n.length ? t[n.charAt(s)] : 64; if (++s, i == null || c == null || u == null || f == null) throw new nw; const p = i << 2 | c >> 4; if (r.push(p), u !== 64) { const y = c << 4 & 240 | u >> 2; if (r.push(y), f !== 64) { const R = u << 6 & 192 | f; r.push(R) } } } return r }, init_() { if (!this.byteToCharMap_) { this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {}; for (let n = 0; n < this.ENCODED_VALS.length; n++)this.byteToCharMap_[n] = this.ENCODED_VALS.charAt(n), this.charToByteMap_[this.byteToCharMap_[n]] = n, this.byteToCharMapWebSafe_[n] = this.ENCODED_VALS_WEBSAFE.charAt(n), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]] = n, n >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)] = n, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)] = n) } } }; let nw = class extends Error { constructor() { super(...arguments), this.name = "DecodeBase64StringError" } }; const rw = function (n) { const e = Mg(n); return Dg.encodeByteArray(e, !0) }, xg = function (n) { return rw(n).replace(/\./g, "") }, sw = function (n) { try { return Dg.decodeString(n, !0) } catch (e) { console.error("base64Decode failed: ", e) } return null };/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iw() { if (typeof self < "u") return self; if (typeof window < "u") return window; if (typeof global < "u") return global; throw new Error("Unable to locate global object.") }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ow = () => iw().__FIREBASE_DEFAULTS__, aw = () => { if (typeof process > "u" || typeof Nf > "u") return; const n = Nf.__FIREBASE_DEFAULTS__; if (n) return JSON.parse(n) }, cw = () => { if (typeof document > "u") return; let n; try { n = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/) } catch { return } const e = n && sw(n[1]); return e && JSON.parse(e) }, lw = () => { try { return ew() || ow() || aw() || cw() } catch (n) { console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`); return } }, Lg = () => { var n; return (n = lw()) == null ? void 0 : n.config };/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let uw = class { constructor() { this.reject = () => { }, this.resolve = () => { }, this.promise = new Promise((e, t) => { this.resolve = e, this.reject = t }) } wrapCallback(e) { return (t, r) => { t ? this.reject(t) : this.resolve(r), typeof e == "function" && (this.promise.catch(() => { }), e.length === 1 ? e(t) : e(t, r)) } } }; function hw() { try { return typeof indexedDB == "object" } catch { return !1 } } function dw() { return new Promise((n, e) => { try { let t = !0; const r = "validate-browser-context-for-indexeddb-analytics-module", s = self.indexedDB.open(r); s.onsuccess = () => { s.result.close(), t || self.indexedDB.deleteDatabase(r), n(!0) }, s.onupgradeneeded = () => { t = !1 }, s.onerror = () => { var i; e(((i = s.error) == null ? void 0 : i.message) || "") } } catch (t) { e(t) } }) }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fw = "FirebaseError"; let eh = class Vg extends Error { constructor(e, t, r) { super(t), this.code = e, this.customData = r, this.name = fw, Object.setPrototypeOf(this, Vg.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Og.prototype.create) } }, Og = class { constructor(e, t, r) { this.service = e, this.serviceName = t, this.errors = r } create(e, ...t) { const r = t[0] || {}, s = `${this.service}/${e}`, i = this.errors[e], o = i ? mw(i, r) : "Error", c = `${this.serviceName}: ${o} (${s}).`; return new eh(s, c, r) } }; function mw(n, e) { return n.replace(pw, (t, r) => { const s = e[r]; return s != null ? String(s) : `<${r}?>` }) } const pw = /\{\$([^}]+)}/g; function Kl(n, e) { if (n === e) return !0; const t = Object.keys(n), r = Object.keys(e); for (const s of t) { if (!r.includes(s)) return !1; const i = n[s], o = e[s]; if (Mf(i) && Mf(o)) { if (!Kl(i, o)) return !1 } else if (i !== o) return !1 } for (const s of r) if (!t.includes(s)) return !1; return !0 } function Mf(n) { return n !== null && typeof n == "object" } let sa = class { constructor(e, t, r) { this.name = e, this.instanceFactory = t, this.type = r, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null } setInstantiationMode(e) { return this.instantiationMode = e, this } setMultipleInstances(e) { return this.multipleInstances = e, this } setServiceProps(e) { return this.serviceProps = e, this } setInstanceCreatedCallback(e) { return this.onInstanceCreated = e, this } };/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ln = "[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gw { constructor(e, t) { this.name = e, this.container = t, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map } get(e) { const t = this.normalizeInstanceIdentifier(e); if (!this.instancesDeferred.has(t)) { const r = new uw; if (this.instancesDeferred.set(t, r), this.isInitialized(t) || this.shouldAutoInitialize()) try { const s = this.getOrInitializeService({ instanceIdentifier: t }); s && r.resolve(s) } catch { } } return this.instancesDeferred.get(t).promise } getImmediate(e) { const t = this.normalizeInstanceIdentifier(e == null ? void 0 : e.identifier), r = (e == null ? void 0 : e.optional) ?? !1; if (this.isInitialized(t) || this.shouldAutoInitialize()) try { return this.getOrInitializeService({ instanceIdentifier: t }) } catch (s) { if (r) return null; throw s } else { if (r) return null; throw Error(`Service ${this.name} is not available`) } } getComponent() { return this.component } setComponent(e) { if (e.name !== this.name) throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`); if (this.component) throw Error(`Component for ${this.name} has already been provided`); if (this.component = e, !!this.shouldAutoInitialize()) { if (yw(e)) try { this.getOrInitializeService({ instanceIdentifier: Ln }) } catch { } for (const [t, r] of this.instancesDeferred.entries()) { const s = this.normalizeInstanceIdentifier(t); try { const i = this.getOrInitializeService({ instanceIdentifier: s }); r.resolve(i) } catch { } } } } clearInstance(e = Ln) { this.instancesDeferred.delete(e), this.instancesOptions.delete(e), this.instances.delete(e) } async delete() { const e = Array.from(this.instances.values()); await Promise.all([...e.filter(t => "INTERNAL" in t).map(t => t.INTERNAL.delete()), ...e.filter(t => "_delete" in t).map(t => t._delete())]) } isComponentSet() { return this.component != null } isInitialized(e = Ln) { return this.instances.has(e) } getOptions(e = Ln) { return this.instancesOptions.get(e) || {} } initialize(e = {}) { const { options: t = {} } = e, r = this.normalizeInstanceIdentifier(e.instanceIdentifier); if (this.isInitialized(r)) throw Error(`${this.name}(${r}) has already been initialized`); if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`); const s = this.getOrInitializeService({ instanceIdentifier: r, options: t }); for (const [i, o] of this.instancesDeferred.entries()) { const c = this.normalizeInstanceIdentifier(i); r === c && o.resolve(s) } return s } onInit(e, t) { const r = this.normalizeInstanceIdentifier(t), s = this.onInitCallbacks.get(r) ?? new Set; s.add(e), this.onInitCallbacks.set(r, s); const i = this.instances.get(r); return i && e(i, r), () => { s.delete(e) } } invokeOnInitCallbacks(e, t) { const r = this.onInitCallbacks.get(t); if (r) for (const s of r) try { s(e, t) } catch { } } getOrInitializeService({ instanceIdentifier: e, options: t = {} }) { let r = this.instances.get(e); if (!r && this.component && (r = this.component.instanceFactory(this.container, { instanceIdentifier: _w(e), options: t }), this.instances.set(e, r), this.instancesOptions.set(e, t), this.invokeOnInitCallbacks(r, e), this.component.onInstanceCreated)) try { this.component.onInstanceCreated(this.container, e, r) } catch { } return r || null } normalizeInstanceIdentifier(e = Ln) { return this.component ? this.component.multipleInstances ? e : Ln : e } shouldAutoInitialize() { return !!this.component && this.component.instantiationMode !== "EXPLICIT" } } function _w(n) { return n === Ln ? void 0 : n } function yw(n) { return n.instantiationMode === "EAGER" }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ew { constructor(e) { this.name = e, this.providers = new Map } addComponent(e) { const t = this.getProvider(e.name); if (t.isComponentSet()) throw new Error(`Component ${e.name} has already been registered with ${this.name}`); t.setComponent(e) } addOrOverwriteComponent(e) { this.getProvider(e.name).isComponentSet() && this.providers.delete(e.name), this.addComponent(e) } getProvider(e) { if (this.providers.has(e)) return this.providers.get(e); const t = new gw(e, this); return this.providers.set(e, t), t } getProviders() { return Array.from(this.providers.values()) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var de; (function (n) { n[n.DEBUG = 0] = "DEBUG", n[n.VERBOSE = 1] = "VERBOSE", n[n.INFO = 2] = "INFO", n[n.WARN = 3] = "WARN", n[n.ERROR = 4] = "ERROR", n[n.SILENT = 5] = "SILENT" })(de || (de = {})); const Iw = { debug: de.DEBUG, verbose: de.VERBOSE, info: de.INFO, warn: de.WARN, error: de.ERROR, silent: de.SILENT }, Tw = de.INFO, ww = { [de.DEBUG]: "log", [de.VERBOSE]: "log", [de.INFO]: "info", [de.WARN]: "warn", [de.ERROR]: "error" }, vw = (n, e, ...t) => { if (e < n.logLevel) return; const r = new Date().toISOString(), s = ww[e]; if (s) console[s](`[${r}]  ${n.name}:`, ...t); else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`) }; let Sw = class { constructor(e) { this.name = e, this._logLevel = Tw, this._logHandler = vw, this._userLogHandler = null } get logLevel() { return this._logLevel } set logLevel(e) { if (!(e in de)) throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``); this._logLevel = e } setLogLevel(e) { this._logLevel = typeof e == "string" ? Iw[e] : e } get logHandler() { return this._logHandler } set logHandler(e) { if (typeof e != "function") throw new TypeError("Value assigned to `logHandler` must be a function"); this._logHandler = e } get userLogHandler() { return this._userLogHandler } set userLogHandler(e) { this._userLogHandler = e } debug(...e) { this._userLogHandler && this._userLogHandler(this, de.DEBUG, ...e), this._logHandler(this, de.DEBUG, ...e) } log(...e) { this._userLogHandler && this._userLogHandler(this, de.VERBOSE, ...e), this._logHandler(this, de.VERBOSE, ...e) } info(...e) { this._userLogHandler && this._userLogHandler(this, de.INFO, ...e), this._logHandler(this, de.INFO, ...e) } warn(...e) { this._userLogHandler && this._userLogHandler(this, de.WARN, ...e), this._logHandler(this, de.WARN, ...e) } error(...e) { this._userLogHandler && this._userLogHandler(this, de.ERROR, ...e), this._logHandler(this, de.ERROR, ...e) } }; const Aw = (n, e) => e.some(t => n instanceof t); let Df, xf; function bw() { return Df || (Df = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction]) } function Rw() { return xf || (xf = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey]) } const Fg = new WeakMap, Gl = new WeakMap, Bg = new WeakMap, fl = new WeakMap, th = new WeakMap; function Cw(n) { const e = new Promise((t, r) => { const s = () => { n.removeEventListener("success", i), n.removeEventListener("error", o) }, i = () => { t(hn(n.result)), s() }, o = () => { r(n.error), s() }; n.addEventListener("success", i), n.addEventListener("error", o) }); return e.then(t => { t instanceof IDBCursor && Fg.set(t, n) }).catch(() => { }), th.set(e, n), e } function Pw(n) { if (Gl.has(n)) return; const e = new Promise((t, r) => { const s = () => { n.removeEventListener("complete", i), n.removeEventListener("error", o), n.removeEventListener("abort", o) }, i = () => { t(), s() }, o = () => { r(n.error || new DOMException("AbortError", "AbortError")), s() }; n.addEventListener("complete", i), n.addEventListener("error", o), n.addEventListener("abort", o) }); Gl.set(n, e) } let Ql = { get(n, e, t) { if (n instanceof IDBTransaction) { if (e === "done") return Gl.get(n); if (e === "objectStoreNames") return n.objectStoreNames || Bg.get(n); if (e === "store") return t.objectStoreNames[1] ? void 0 : t.objectStore(t.objectStoreNames[0]) } return hn(n[e]) }, set(n, e, t) { return n[e] = t, !0 }, has(n, e) { return n instanceof IDBTransaction && (e === "done" || e === "store") ? !0 : e in n } }; function kw(n) { Ql = n(Ql) } function Nw(n) { return n === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype) ? function (e, ...t) { const r = n.call(ml(this), e, ...t); return Bg.set(r, e.sort ? e.sort() : [e]), hn(r) } : Rw().includes(n) ? function (...e) { return n.apply(ml(this), e), hn(Fg.get(this)) } : function (...e) { return hn(n.apply(ml(this), e)) } } function Mw(n) { return typeof n == "function" ? Nw(n) : (n instanceof IDBTransaction && Pw(n), Aw(n, bw()) ? new Proxy(n, Ql) : n) } function hn(n) { if (n instanceof IDBRequest) return Cw(n); if (fl.has(n)) return fl.get(n); const e = Mw(n); return e !== n && (fl.set(n, e), th.set(e, n)), e } const ml = n => th.get(n); function Dw(n, e, { blocked: t, upgrade: r, blocking: s, terminated: i } = {}) { const o = indexedDB.open(n, e), c = hn(o); return r && o.addEventListener("upgradeneeded", l => { r(hn(o.result), l.oldVersion, l.newVersion, hn(o.transaction), l) }), t && o.addEventListener("blocked", l => t(l.oldVersion, l.newVersion, l)), c.then(l => { i && l.addEventListener("close", () => i()), s && l.addEventListener("versionchange", u => s(u.oldVersion, u.newVersion, u)) }).catch(() => { }), c } const xw = ["get", "getKey", "getAll", "getAllKeys", "count"], Lw = ["put", "add", "delete", "clear"], pl = new Map; function Lf(n, e) { if (!(n instanceof IDBDatabase && !(e in n) && typeof e == "string")) return; if (pl.get(e)) return pl.get(e); const t = e.replace(/FromIndex$/, ""), r = e !== t, s = Lw.includes(t); if (!(t in (r ? IDBIndex : IDBObjectStore).prototype) || !(s || xw.includes(t))) return; const i = async function (o, ...c) { const l = this.transaction(o, s ? "readwrite" : "readonly"); let u = l.store; return r && (u = u.index(c.shift())), (await Promise.all([u[t](...c), s && l.done]))[0] }; return pl.set(e, i), i } kw(n => ({ ...n, get: (e, t, r) => Lf(e, t) || n.get(e, t, r), has: (e, t) => !!Lf(e, t) || n.has(e, t) }));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vw { constructor(e) { this.container = e } getPlatformInfoString() { return this.container.getProviders().map(t => { if (Ow(t)) { const r = t.getImmediate(); return `${r.library}/${r.version}` } else return null }).filter(t => t).join(" ") } } function Ow(n) { const e = n.getComponent(); return (e == null ? void 0 : e.type) === "VERSION" } const Xl = "@firebase/app", Vf = "0.14.4";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ot = new Sw("@firebase/app"), Fw = "@firebase/app-compat", Bw = "@firebase/analytics-compat", Uw = "@firebase/analytics", $w = "@firebase/app-check-compat", qw = "@firebase/app-check", Hw = "@firebase/auth", jw = "@firebase/auth-compat", Ww = "@firebase/database", zw = "@firebase/data-connect", Kw = "@firebase/database-compat", Gw = "@firebase/functions", Qw = "@firebase/functions-compat", Xw = "@firebase/installations", Yw = "@firebase/installations-compat", Jw = "@firebase/messaging", Zw = "@firebase/messaging-compat", ev = "@firebase/performance", tv = "@firebase/performance-compat", nv = "@firebase/remote-config", rv = "@firebase/remote-config-compat", sv = "@firebase/storage", iv = "@firebase/storage-compat", ov = "@firebase/firestore", av = "@firebase/ai", cv = "@firebase/firestore-compat", lv = "firebase", uv = "12.4.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yl = "[DEFAULT]", hv = { [Xl]: "fire-core", [Fw]: "fire-core-compat", [Uw]: "fire-analytics", [Bw]: "fire-analytics-compat", [qw]: "fire-app-check", [$w]: "fire-app-check-compat", [Hw]: "fire-auth", [jw]: "fire-auth-compat", [Ww]: "fire-rtdb", [zw]: "fire-data-connect", [Kw]: "fire-rtdb-compat", [Gw]: "fire-fn", [Qw]: "fire-fn-compat", [Xw]: "fire-iid", [Yw]: "fire-iid-compat", [Jw]: "fire-fcm", [Zw]: "fire-fcm-compat", [ev]: "fire-perf", [tv]: "fire-perf-compat", [nv]: "fire-rc", [rv]: "fire-rc-compat", [sv]: "fire-gcs", [iv]: "fire-gcs-compat", [ov]: "fire-fst", [cv]: "fire-fst-compat", [av]: "fire-vertex", "fire-js": "fire-js", [lv]: "fire-js-all" };/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ia = new Map, dv = new Map, Jl = new Map; function Of(n, e) { try { n.container.addComponent(e) } catch (t) { Ot.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`, t) } } function yn(n) { const e = n.name; if (Jl.has(e)) return Ot.debug(`There were multiple attempts to register component ${e}.`), !1; Jl.set(e, n); for (const t of ia.values()) Of(t, n); for (const t of dv.values()) Of(t, n); return !0 } function Ui(n, e) { const t = n.container.getProvider("heartbeat").getImmediate({ optional: !0 }); return t && t.triggerHeartbeat(), n.container.getProvider(e) } function ut(n) { return n == null ? !1 : n.settings !== void 0 }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fv = { "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first", "bad-app-name": "Illegal App name: '{$appName}'", "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config", "app-deleted": "Firebase App named '{$appName}' already deleted", "server-app-deleted": "Firebase Server App has been deleted", "no-options": "Need to provide options, when not being deployed to hosting via source.", "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.", "invalid-log-argument": "First argument to `onLog` must be null or a function.", "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.", "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.", "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.", "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.", "finalization-registry-not-supported": "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.", "invalid-server-app-environment": "FirebaseServerApp is not for use in browser environments." }, dn = new Og("app", "Firebase", fv);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mv { constructor(e, t, r) { this._isDeleted = !1, this._options = { ...e }, this._config = { ...t }, this._name = t.name, this._automaticDataCollectionEnabled = t.automaticDataCollectionEnabled, this._container = r, this.container.addComponent(new sa("app", () => this, "PUBLIC")) } get automaticDataCollectionEnabled() { return this.checkDestroyed(), this._automaticDataCollectionEnabled } set automaticDataCollectionEnabled(e) { this.checkDestroyed(), this._automaticDataCollectionEnabled = e } get name() { return this.checkDestroyed(), this._name } get options() { return this.checkDestroyed(), this._options } get config() { return this.checkDestroyed(), this._config } get container() { return this._container } get isDeleted() { return this._isDeleted } set isDeleted(e) { this._isDeleted = e } checkDestroyed() { if (this.isDeleted) throw dn.create("app-deleted", { appName: this._name }) } }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ds = uv; function Ug(n, e = {}) { let t = n; typeof e != "object" && (e = { name: e }); const r = { name: Yl, automaticDataCollectionEnabled: !0, ...e }, s = r.name; if (typeof s != "string" || !s) throw dn.create("bad-app-name", { appName: String(s) }); if (t || (t = Lg()), !t) throw dn.create("no-options"); const i = ia.get(s); if (i) { if (Kl(t, i.options) && Kl(r, i.config)) return i; throw dn.create("duplicate-app", { appName: s }) } const o = new Ew(s); for (const l of Jl.values()) o.addComponent(l); const c = new mv(t, r, o); return ia.set(s, c), c } function $g(n = Yl) { const e = ia.get(n); if (!e && n === Yl && Lg()) return Ug(); if (!e) throw dn.create("no-app", { appName: n }); return e } function Vt(n, e, t) { let r = hv[n] ?? n; t && (r += `-${t}`); const s = r.match(/\s|\//), i = e.match(/\s|\//); if (s || i) { const o = [`Unable to register library "${r}" with version "${e}":`]; s && o.push(`library name "${r}" contains illegal characters (whitespace or "/")`), s && i && o.push("and"), i && o.push(`version name "${e}" contains illegal characters (whitespace or "/")`), Ot.warn(o.join(" ")); return } yn(new sa(`${r}-version`, () => ({ library: r, version: e }), "VERSION")) }/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pv = "firebase-heartbeat-database", gv = 1, Ii = "firebase-heartbeat-store"; let gl = null; function qg() { return gl || (gl = Dw(pv, gv, { upgrade: (n, e) => { switch (e) { case 0: try { n.createObjectStore(Ii) } catch (t) { console.warn(t) } } } }).catch(n => { throw dn.create("idb-open", { originalErrorMessage: n.message }) })), gl } async function _v(n) { try { const t = (await qg()).transaction(Ii), r = await t.objectStore(Ii).get(Hg(n)); return await t.done, r } catch (e) { if (e instanceof eh) Ot.warn(e.message); else { const t = dn.create("idb-get", { originalErrorMessage: e == null ? void 0 : e.message }); Ot.warn(t.message) } } } async function Ff(n, e) { try { const r = (await qg()).transaction(Ii, "readwrite"); await r.objectStore(Ii).put(e, Hg(n)), await r.done } catch (t) { if (t instanceof eh) Ot.warn(t.message); else { const r = dn.create("idb-set", { originalErrorMessage: t == null ? void 0 : t.message }); Ot.warn(r.message) } } } function Hg(n) { return `${n.name}!${n.options.appId}` }/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yv = 1024, Ev = 30; class Iv { constructor(e) { this.container = e, this._heartbeatsCache = null; const t = this.container.getProvider("app").getImmediate(); this._storage = new wv(t), this._heartbeatsCachePromise = this._storage.read().then(r => (this._heartbeatsCache = r, r)) } async triggerHeartbeat() { var e, t; try { const s = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(), i = Bf(); if (((e = this._heartbeatsCache) == null ? void 0 : e.heartbeats) == null && (this._heartbeatsCache = await this._heartbeatsCachePromise, ((t = this._heartbeatsCache) == null ? void 0 : t.heartbeats) == null) || this._heartbeatsCache.lastSentHeartbeatDate === i || this._heartbeatsCache.heartbeats.some(o => o.date === i)) return; if (this._heartbeatsCache.heartbeats.push({ date: i, agent: s }), this._heartbeatsCache.heartbeats.length > Ev) { const o = vv(this._heartbeatsCache.heartbeats); this._heartbeatsCache.heartbeats.splice(o, 1) } return this._storage.overwrite(this._heartbeatsCache) } catch (r) { Ot.warn(r) } } async getHeartbeatsHeader() { var e; try { if (this._heartbeatsCache === null && await this._heartbeatsCachePromise, ((e = this._heartbeatsCache) == null ? void 0 : e.heartbeats) == null || this._heartbeatsCache.heartbeats.length === 0) return ""; const t = Bf(), { heartbeatsToSend: r, unsentEntries: s } = Tv(this._heartbeatsCache.heartbeats), i = xg(JSON.stringify({ version: 2, heartbeats: r })); return this._heartbeatsCache.lastSentHeartbeatDate = t, s.length > 0 ? (this._heartbeatsCache.heartbeats = s, await this._storage.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this._storage.overwrite(this._heartbeatsCache)), i } catch (t) { return Ot.warn(t), "" } } } function Bf() { return new Date().toISOString().substring(0, 10) } function Tv(n, e = yv) { const t = []; let r = n.slice(); for (const s of n) { const i = t.find(o => o.agent === s.agent); if (i) { if (i.dates.push(s.date), Uf(t) > e) { i.dates.pop(); break } } else if (t.push({ agent: s.agent, dates: [s.date] }), Uf(t) > e) { t.pop(); break } r = r.slice(1) } return { heartbeatsToSend: t, unsentEntries: r } } class wv { constructor(e) { this.app = e, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck() } async runIndexedDBEnvironmentCheck() { return hw() ? dw().then(() => !0).catch(() => !1) : !1 } async read() { if (await this._canUseIndexedDBPromise) { const t = await _v(this.app); return t != null && t.heartbeats ? t : { heartbeats: [] } } else return { heartbeats: [] } } async overwrite(e) { if (await this._canUseIndexedDBPromise) { const r = await this.read(); return Ff(this.app, { lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? r.lastSentHeartbeatDate, heartbeats: e.heartbeats }) } else return } async add(e) { if (await this._canUseIndexedDBPromise) { const r = await this.read(); return Ff(this.app, { lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? r.lastSentHeartbeatDate, heartbeats: [...r.heartbeats, ...e.heartbeats] }) } else return } } function Uf(n) { return xg(JSON.stringify({ version: 2, heartbeats: n })).length } function vv(n) { if (n.length === 0) return -1; let e = 0, t = n[0].date; for (let r = 1; r < n.length; r++)n[r].date < t && (t = n[r].date, e = r); return e }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sv(n) { yn(new sa("platform-logger", e => new Vw(e), "PRIVATE")), yn(new sa("heartbeat", e => new Iv(e), "PRIVATE")), Vt(Xl, Vf, n), Vt(Xl, Vf, "esm2020"), Vt("fire-js", "") } Sv(""); var Av = "firebase", bv = "12.4.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Vt(Av, bv, "app"); const Rv = () => { }; var $f = {};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cv = function (n) { const e = []; let t = 0; for (let r = 0; r < n.length; r++) { let s = n.charCodeAt(r); s < 128 ? e[t++] = s : s < 2048 ? (e[t++] = s >> 6 | 192, e[t++] = s & 63 | 128) : (s & 64512) === 55296 && r + 1 < n.length && (n.charCodeAt(r + 1) & 64512) === 56320 ? (s = 65536 + ((s & 1023) << 10) + (n.charCodeAt(++r) & 1023), e[t++] = s >> 18 | 240, e[t++] = s >> 12 & 63 | 128, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128) : (e[t++] = s >> 12 | 224, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128) } return e }, Pv = function (n) { const e = []; let t = 0, r = 0; for (; t < n.length;) { const s = n[t++]; if (s < 128) e[r++] = String.fromCharCode(s); else if (s > 191 && s < 224) { const i = n[t++]; e[r++] = String.fromCharCode((s & 31) << 6 | i & 63) } else if (s > 239 && s < 365) { const i = n[t++], o = n[t++], c = n[t++], l = ((s & 7) << 18 | (i & 63) << 12 | (o & 63) << 6 | c & 63) - 65536; e[r++] = String.fromCharCode(55296 + (l >> 10)), e[r++] = String.fromCharCode(56320 + (l & 1023)) } else { const i = n[t++], o = n[t++]; e[r++] = String.fromCharCode((s & 15) << 12 | (i & 63) << 6 | o & 63) } } return e.join("") }, kv = { byteToCharMap_: null, charToByteMap_: null, byteToCharMapWebSafe_: null, charToByteMapWebSafe_: null, ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", get ENCODED_VALS() { return this.ENCODED_VALS_BASE + "+/=" }, get ENCODED_VALS_WEBSAFE() { return this.ENCODED_VALS_BASE + "-_." }, HAS_NATIVE_SUPPORT: typeof atob == "function", encodeByteArray(n, e) { if (!Array.isArray(n)) throw Error("encodeByteArray takes an array as a parameter"); this.init_(); const t = e ? this.byteToCharMapWebSafe_ : this.byteToCharMap_, r = []; for (let s = 0; s < n.length; s += 3) { const i = n[s], o = s + 1 < n.length, c = o ? n[s + 1] : 0, l = s + 2 < n.length, u = l ? n[s + 2] : 0, d = i >> 2, f = (i & 3) << 4 | c >> 4; let p = (c & 15) << 2 | u >> 6, y = u & 63; l || (y = 64, o || (p = 64)), r.push(t[d], t[f], t[p], t[y]) } return r.join("") }, encodeString(n, e) { return this.HAS_NATIVE_SUPPORT && !e ? btoa(n) : this.encodeByteArray(Cv(n), e) }, decodeString(n, e) { return this.HAS_NATIVE_SUPPORT && !e ? atob(n) : Pv(this.decodeStringToByteArray(n, e)) }, decodeStringToByteArray(n, e) { this.init_(); const t = e ? this.charToByteMapWebSafe_ : this.charToByteMap_, r = []; for (let s = 0; s < n.length;) { const i = t[n.charAt(s++)], c = s < n.length ? t[n.charAt(s)] : 0; ++s; const u = s < n.length ? t[n.charAt(s)] : 64; ++s; const f = s < n.length ? t[n.charAt(s)] : 64; if (++s, i == null || c == null || u == null || f == null) throw new Nv; const p = i << 2 | c >> 4; if (r.push(p), u !== 64) { const y = c << 4 & 240 | u >> 2; if (r.push(y), f !== 64) { const R = u << 6 & 192 | f; r.push(R) } } } return r }, init_() { if (!this.byteToCharMap_) { this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {}; for (let n = 0; n < this.ENCODED_VALS.length; n++)this.byteToCharMap_[n] = this.ENCODED_VALS.charAt(n), this.charToByteMap_[this.byteToCharMap_[n]] = n, this.byteToCharMapWebSafe_[n] = this.ENCODED_VALS_WEBSAFE.charAt(n), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]] = n, n >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)] = n, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)] = n) } } }; let Nv = class extends Error { constructor() { super(...arguments), this.name = "DecodeBase64StringError" } }; const Mv = function (n) { try { return kv.decodeString(n, !0) } catch (e) { console.error("base64Decode failed: ", e) } return null };/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jg() { if (typeof self < "u") return self; if (typeof window < "u") return window; if (typeof global < "u") return global; throw new Error("Unable to locate global object.") }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dv = () => jg().__FIREBASE_DEFAULTS__, xv = () => { if (typeof process > "u" || typeof $f > "u") return; const n = $f.__FIREBASE_DEFAULTS__; if (n) return JSON.parse(n) }, Lv = () => { if (typeof document > "u") return; let n; try { n = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/) } catch { return } const e = n && Mv(n[1]); return e && JSON.parse(e) }, Vv = () => { try { return Rv() || Dv() || xv() || Lv() } catch (n) { console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`); return } };/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wg(n) { try { return (n.startsWith("http://") || n.startsWith("https://") ? new URL(n).hostname : n).endsWith(".cloudworkstations.dev") } catch { return !1 } } async function Ov(n) { return (await fetch(n, { credentials: "include" })).ok }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oa() { return typeof navigator < "u" && typeof navigator.userAgent == "string" ? navigator.userAgent : "" } function zg() { var e; const n = (e = Vv()) == null ? void 0 : e.forceEnvironment; if (n === "node") return !0; if (n === "browser") return !1; try { return Object.prototype.toString.call(global.process) === "[object process]" } catch { return !1 } } function Kg() { return !zg() && !!navigator.userAgent && navigator.userAgent.includes("Safari") && !navigator.userAgent.includes("Chrome") } function Gg() { return !zg() && !!navigator.userAgent && (navigator.userAgent.includes("Safari") || navigator.userAgent.includes("WebKit")) && !navigator.userAgent.includes("Chrome") } function Fv() { try { return typeof indexedDB == "object" } catch { return !1 } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bv = "FirebaseError"; let Qg = class Xg extends Error { constructor(e, t, r) { super(t), this.code = e, this.customData = r, this.name = Bv, Object.setPrototypeOf(this, Xg.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Uv.prototype.create) } }, Uv = class { constructor(e, t, r) { this.service = e, this.serviceName = t, this.errors = r } create(e, ...t) { const r = t[0] || {}, s = `${this.service}/${e}`, i = this.errors[e], o = i ? $v(i, r) : "Error", c = `${this.serviceName}: ${o} (${s}).`; return new Qg(s, c, r) } }; function $v(n, e) { return n.replace(qv, (t, r) => { const s = e[r]; return s != null ? String(s) : `<${r}?>` }) } const qv = /\{\$([^}]+)}/g; function Yg(n, e) { if (n === e) return !0; const t = Object.keys(n), r = Object.keys(e); for (const s of t) { if (!r.includes(s)) return !1; const i = n[s], o = e[s]; if (qf(i) && qf(o)) { if (!Yg(i, o)) return !1 } else if (i !== o) return !1 } for (const s of r) if (!t.includes(s)) return !1; return !0 } function qf(n) { return n !== null && typeof n == "object" }/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jr(n) { return n && n._delegate ? n._delegate : n } let Hv = class { constructor(e, t, r) { this.name = e, this.instanceFactory = t, this.type = r, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null } setInstantiationMode(e) { return this.instantiationMode = e, this } setMultipleInstances(e) { return this.multipleInstances = e, this } setServiceProps(e) { return this.serviceProps = e, this } setInstanceCreatedCallback(e) { return this.onInstanceCreated = e, this } };/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var re; (function (n) { n[n.DEBUG = 0] = "DEBUG", n[n.VERBOSE = 1] = "VERBOSE", n[n.INFO = 2] = "INFO", n[n.WARN = 3] = "WARN", n[n.ERROR = 4] = "ERROR", n[n.SILENT = 5] = "SILENT" })(re || (re = {})); const jv = { debug: re.DEBUG, verbose: re.VERBOSE, info: re.INFO, warn: re.WARN, error: re.ERROR, silent: re.SILENT }, Wv = re.INFO, zv = { [re.DEBUG]: "log", [re.VERBOSE]: "log", [re.INFO]: "info", [re.WARN]: "warn", [re.ERROR]: "error" }, Kv = (n, e, ...t) => { if (e < n.logLevel) return; const r = new Date().toISOString(), s = zv[e]; if (s) console[s](`[${r}]  ${n.name}:`, ...t); else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`) }; let Gv = class { constructor(e) { this.name = e, this._logLevel = Wv, this._logHandler = Kv, this._userLogHandler = null } get logLevel() { return this._logLevel } set logLevel(e) { if (!(e in re)) throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``); this._logLevel = e } setLogLevel(e) { this._logLevel = typeof e == "string" ? jv[e] : e } get logHandler() { return this._logHandler } set logHandler(e) { if (typeof e != "function") throw new TypeError("Value assigned to `logHandler` must be a function"); this._logHandler = e } get userLogHandler() { return this._userLogHandler } set userLogHandler(e) { this._userLogHandler = e } debug(...e) { this._userLogHandler && this._userLogHandler(this, re.DEBUG, ...e), this._logHandler(this, re.DEBUG, ...e) } log(...e) { this._userLogHandler && this._userLogHandler(this, re.VERBOSE, ...e), this._logHandler(this, re.VERBOSE, ...e) } info(...e) { this._userLogHandler && this._userLogHandler(this, re.INFO, ...e), this._logHandler(this, re.INFO, ...e) } warn(...e) { this._userLogHandler && this._userLogHandler(this, re.WARN, ...e), this._logHandler(this, re.WARN, ...e) } error(...e) { this._userLogHandler && this._userLogHandler(this, re.ERROR, ...e), this._logHandler(this, re.ERROR, ...e) } }; var Hf = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var fn, Jg; (function () {
  var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T, E) { function I() { } I.prototype = E.prototype, T.F = E.prototype, T.prototype = new I, T.prototype.constructor = T, T.D = function (v, w, S) { for (var _ = Array(arguments.length - 2), Q = 2; Q < arguments.length; Q++)_[Q - 2] = arguments[Q]; return E.prototype[w].apply(v, _) } } function t() { this.blockSize = -1 } function r() { this.blockSize = -1, this.blockSize = 64, this.g = Array(4), this.C = Array(this.blockSize), this.o = this.h = 0, this.u() } e(r, t), r.prototype.u = function () { this.g[0] = 1732584193, this.g[1] = 4023233417, this.g[2] = 2562383102, this.g[3] = 271733878, this.o = this.h = 0 }; function s(T, E, I) { I || (I = 0); const v = Array(16); if (typeof E == "string") for (var w = 0; w < 16; ++w)v[w] = E.charCodeAt(I++) | E.charCodeAt(I++) << 8 | E.charCodeAt(I++) << 16 | E.charCodeAt(I++) << 24; else for (w = 0; w < 16; ++w)v[w] = E[I++] | E[I++] << 8 | E[I++] << 16 | E[I++] << 24; E = T.g[0], I = T.g[1], w = T.g[2]; let S = T.g[3], _; _ = E + (S ^ I & (w ^ S)) + v[0] + 3614090360 & 4294967295, E = I + (_ << 7 & 4294967295 | _ >>> 25), _ = S + (w ^ E & (I ^ w)) + v[1] + 3905402710 & 4294967295, S = E + (_ << 12 & 4294967295 | _ >>> 20), _ = w + (I ^ S & (E ^ I)) + v[2] + 606105819 & 4294967295, w = S + (_ << 17 & 4294967295 | _ >>> 15), _ = I + (E ^ w & (S ^ E)) + v[3] + 3250441966 & 4294967295, I = w + (_ << 22 & 4294967295 | _ >>> 10), _ = E + (S ^ I & (w ^ S)) + v[4] + 4118548399 & 4294967295, E = I + (_ << 7 & 4294967295 | _ >>> 25), _ = S + (w ^ E & (I ^ w)) + v[5] + 1200080426 & 4294967295, S = E + (_ << 12 & 4294967295 | _ >>> 20), _ = w + (I ^ S & (E ^ I)) + v[6] + 2821735955 & 4294967295, w = S + (_ << 17 & 4294967295 | _ >>> 15), _ = I + (E ^ w & (S ^ E)) + v[7] + 4249261313 & 4294967295, I = w + (_ << 22 & 4294967295 | _ >>> 10), _ = E + (S ^ I & (w ^ S)) + v[8] + 1770035416 & 4294967295, E = I + (_ << 7 & 4294967295 | _ >>> 25), _ = S + (w ^ E & (I ^ w)) + v[9] + 2336552879 & 4294967295, S = E + (_ << 12 & 4294967295 | _ >>> 20), _ = w + (I ^ S & (E ^ I)) + v[10] + 4294925233 & 4294967295, w = S + (_ << 17 & 4294967295 | _ >>> 15), _ = I + (E ^ w & (S ^ E)) + v[11] + 2304563134 & 4294967295, I = w + (_ << 22 & 4294967295 | _ >>> 10), _ = E + (S ^ I & (w ^ S)) + v[12] + 1804603682 & 4294967295, E = I + (_ << 7 & 4294967295 | _ >>> 25), _ = S + (w ^ E & (I ^ w)) + v[13] + 4254626195 & 4294967295, S = E + (_ << 12 & 4294967295 | _ >>> 20), _ = w + (I ^ S & (E ^ I)) + v[14] + 2792965006 & 4294967295, w = S + (_ << 17 & 4294967295 | _ >>> 15), _ = I + (E ^ w & (S ^ E)) + v[15] + 1236535329 & 4294967295, I = w + (_ << 22 & 4294967295 | _ >>> 10), _ = E + (w ^ S & (I ^ w)) + v[1] + 4129170786 & 4294967295, E = I + (_ << 5 & 4294967295 | _ >>> 27), _ = S + (I ^ w & (E ^ I)) + v[6] + 3225465664 & 4294967295, S = E + (_ << 9 & 4294967295 | _ >>> 23), _ = w + (E ^ I & (S ^ E)) + v[11] + 643717713 & 4294967295, w = S + (_ << 14 & 4294967295 | _ >>> 18), _ = I + (S ^ E & (w ^ S)) + v[0] + 3921069994 & 4294967295, I = w + (_ << 20 & 4294967295 | _ >>> 12), _ = E + (w ^ S & (I ^ w)) + v[5] + 3593408605 & 4294967295, E = I + (_ << 5 & 4294967295 | _ >>> 27), _ = S + (I ^ w & (E ^ I)) + v[10] + 38016083 & 4294967295, S = E + (_ << 9 & 4294967295 | _ >>> 23), _ = w + (E ^ I & (S ^ E)) + v[15] + 3634488961 & 4294967295, w = S + (_ << 14 & 4294967295 | _ >>> 18), _ = I + (S ^ E & (w ^ S)) + v[4] + 3889429448 & 4294967295, I = w + (_ << 20 & 4294967295 | _ >>> 12), _ = E + (w ^ S & (I ^ w)) + v[9] + 568446438 & 4294967295, E = I + (_ << 5 & 4294967295 | _ >>> 27), _ = S + (I ^ w & (E ^ I)) + v[14] + 3275163606 & 4294967295, S = E + (_ << 9 & 4294967295 | _ >>> 23), _ = w + (E ^ I & (S ^ E)) + v[3] + 4107603335 & 4294967295, w = S + (_ << 14 & 4294967295 | _ >>> 18), _ = I + (S ^ E & (w ^ S)) + v[8] + 1163531501 & 4294967295, I = w + (_ << 20 & 4294967295 | _ >>> 12), _ = E + (w ^ S & (I ^ w)) + v[13] + 2850285829 & 4294967295, E = I + (_ << 5 & 4294967295 | _ >>> 27), _ = S + (I ^ w & (E ^ I)) + v[2] + 4243563512 & 4294967295, S = E + (_ << 9 & 4294967295 | _ >>> 23), _ = w + (E ^ I & (S ^ E)) + v[7] + 1735328473 & 4294967295, w = S + (_ << 14 & 4294967295 | _ >>> 18), _ = I + (S ^ E & (w ^ S)) + v[12] + 2368359562 & 4294967295, I = w + (_ << 20 & 4294967295 | _ >>> 12), _ = E + (I ^ w ^ S) + v[5] + 4294588738 & 4294967295, E = I + (_ << 4 & 4294967295 | _ >>> 28), _ = S + (E ^ I ^ w) + v[8] + 2272392833 & 4294967295, S = E + (_ << 11 & 4294967295 | _ >>> 21), _ = w + (S ^ E ^ I) + v[11] + 1839030562 & 4294967295, w = S + (_ << 16 & 4294967295 | _ >>> 16), _ = I + (w ^ S ^ E) + v[14] + 4259657740 & 4294967295, I = w + (_ << 23 & 4294967295 | _ >>> 9), _ = E + (I ^ w ^ S) + v[1] + 2763975236 & 4294967295, E = I + (_ << 4 & 4294967295 | _ >>> 28), _ = S + (E ^ I ^ w) + v[4] + 1272893353 & 4294967295, S = E + (_ << 11 & 4294967295 | _ >>> 21), _ = w + (S ^ E ^ I) + v[7] + 4139469664 & 4294967295, w = S + (_ << 16 & 4294967295 | _ >>> 16), _ = I + (w ^ S ^ E) + v[10] + 3200236656 & 4294967295, I = w + (_ << 23 & 4294967295 | _ >>> 9), _ = E + (I ^ w ^ S) + v[13] + 681279174 & 4294967295, E = I + (_ << 4 & 4294967295 | _ >>> 28), _ = S + (E ^ I ^ w) + v[0] + 3936430074 & 4294967295, S = E + (_ << 11 & 4294967295 | _ >>> 21), _ = w + (S ^ E ^ I) + v[3] + 3572445317 & 4294967295, w = S + (_ << 16 & 4294967295 | _ >>> 16), _ = I + (w ^ S ^ E) + v[6] + 76029189 & 4294967295, I = w + (_ << 23 & 4294967295 | _ >>> 9), _ = E + (I ^ w ^ S) + v[9] + 3654602809 & 4294967295, E = I + (_ << 4 & 4294967295 | _ >>> 28), _ = S + (E ^ I ^ w) + v[12] + 3873151461 & 4294967295, S = E + (_ << 11 & 4294967295 | _ >>> 21), _ = w + (S ^ E ^ I) + v[15] + 530742520 & 4294967295, w = S + (_ << 16 & 4294967295 | _ >>> 16), _ = I + (w ^ S ^ E) + v[2] + 3299628645 & 4294967295, I = w + (_ << 23 & 4294967295 | _ >>> 9), _ = E + (w ^ (I | ~S)) + v[0] + 4096336452 & 4294967295, E = I + (_ << 6 & 4294967295 | _ >>> 26), _ = S + (I ^ (E | ~w)) + v[7] + 1126891415 & 4294967295, S = E + (_ << 10 & 4294967295 | _ >>> 22), _ = w + (E ^ (S | ~I)) + v[14] + 2878612391 & 4294967295, w = S + (_ << 15 & 4294967295 | _ >>> 17), _ = I + (S ^ (w | ~E)) + v[5] + 4237533241 & 4294967295, I = w + (_ << 21 & 4294967295 | _ >>> 11), _ = E + (w ^ (I | ~S)) + v[12] + 1700485571 & 4294967295, E = I + (_ << 6 & 4294967295 | _ >>> 26), _ = S + (I ^ (E | ~w)) + v[3] + 2399980690 & 4294967295, S = E + (_ << 10 & 4294967295 | _ >>> 22), _ = w + (E ^ (S | ~I)) + v[10] + 4293915773 & 4294967295, w = S + (_ << 15 & 4294967295 | _ >>> 17), _ = I + (S ^ (w | ~E)) + v[1] + 2240044497 & 4294967295, I = w + (_ << 21 & 4294967295 | _ >>> 11), _ = E + (w ^ (I | ~S)) + v[8] + 1873313359 & 4294967295, E = I + (_ << 6 & 4294967295 | _ >>> 26), _ = S + (I ^ (E | ~w)) + v[15] + 4264355552 & 4294967295, S = E + (_ << 10 & 4294967295 | _ >>> 22), _ = w + (E ^ (S | ~I)) + v[6] + 2734768916 & 4294967295, w = S + (_ << 15 & 4294967295 | _ >>> 17), _ = I + (S ^ (w | ~E)) + v[13] + 1309151649 & 4294967295, I = w + (_ << 21 & 4294967295 | _ >>> 11), _ = E + (w ^ (I | ~S)) + v[4] + 4149444226 & 4294967295, E = I + (_ << 6 & 4294967295 | _ >>> 26), _ = S + (I ^ (E | ~w)) + v[11] + 3174756917 & 4294967295, S = E + (_ << 10 & 4294967295 | _ >>> 22), _ = w + (E ^ (S | ~I)) + v[2] + 718787259 & 4294967295, w = S + (_ << 15 & 4294967295 | _ >>> 17), _ = I + (S ^ (w | ~E)) + v[9] + 3951481745 & 4294967295, T.g[0] = T.g[0] + E & 4294967295, T.g[1] = T.g[1] + (w + (_ << 21 & 4294967295 | _ >>> 11)) & 4294967295, T.g[2] = T.g[2] + w & 4294967295, T.g[3] = T.g[3] + S & 4294967295 } r.prototype.v = function (T, E) { E === void 0 && (E = T.length); const I = E - this.blockSize, v = this.C; let w = this.h, S = 0; for (; S < E;) { if (w == 0) for (; S <= I;)s(this, T, S), S += this.blockSize; if (typeof T == "string") { for (; S < E;)if (v[w++] = T.charCodeAt(S++), w == this.blockSize) { s(this, v), w = 0; break } } else for (; S < E;)if (v[w++] = T[S++], w == this.blockSize) { s(this, v), w = 0; break } } this.h = w, this.o += E }, r.prototype.A = function () { var T = Array((this.h < 56 ? this.blockSize : this.blockSize * 2) - this.h); T[0] = 128; for (var E = 1; E < T.length - 8; ++E)T[E] = 0; E = this.o * 8; for (var I = T.length - 8; I < T.length; ++I)T[I] = E & 255, E /= 256; for (this.v(T), T = Array(16), E = 0, I = 0; I < 4; ++I)for (let v = 0; v < 32; v += 8)T[E++] = this.g[I] >>> v & 255; return T }; function i(T, E) { var I = c; return Object.prototype.hasOwnProperty.call(I, T) ? I[T] : I[T] = E(T) } function o(T, E) { this.h = E; const I = []; let v = !0; for (let w = T.length - 1; w >= 0; w--) { const S = T[w] | 0; v && S == E || (I[w] = S, v = !1) } this.g = I } var c = {}; function l(T) { return -128 <= T && T < 128 ? i(T, function (E) { return new o([E | 0], E < 0 ? -1 : 0) }) : new o([T | 0], T < 0 ? -1 : 0) } function u(T) { if (isNaN(T) || !isFinite(T)) return f; if (T < 0) return N(u(-T)); const E = []; let I = 1; for (let v = 0; T >= I; v++)E[v] = T / I | 0, I *= 4294967296; return new o(E, 0) } function d(T, E) { if (T.length == 0) throw Error("number format error: empty string"); if (E = E || 10, E < 2 || 36 < E) throw Error("radix out of range: " + E); if (T.charAt(0) == "-") return N(d(T.substring(1), E)); if (T.indexOf("-") >= 0) throw Error('number format error: interior "-" character'); const I = u(Math.pow(E, 8)); let v = f; for (let S = 0; S < T.length; S += 8) { var w = Math.min(8, T.length - S); const _ = parseInt(T.substring(S, S + w), E); w < 8 ? (w = u(Math.pow(E, w)), v = v.j(w).add(u(_))) : (v = v.j(I), v = v.add(u(_))) } return v } var f = l(0), p = l(1), y = l(16777216); n = o.prototype, n.m = function () { if (k(this)) return -N(this).m(); let T = 0, E = 1; for (let I = 0; I < this.g.length; I++) { const v = this.i(I); T += (v >= 0 ? v : 4294967296 + v) * E, E *= 4294967296 } return T }, n.toString = function (T) { if (T = T || 10, T < 2 || 36 < T) throw Error("radix out of range: " + T); if (R(this)) return "0"; if (k(this)) return "-" + N(this).toString(T); const E = u(Math.pow(T, 6)); var I = this; let v = ""; for (; ;) { const w = O(I, E).g; I = V(I, w.j(E)); let S = ((I.g.length > 0 ? I.g[0] : I.h) >>> 0).toString(T); if (I = w, R(I)) return S + v; for (; S.length < 6;)S = "0" + S; v = S + v } }, n.i = function (T) { return T < 0 ? 0 : T < this.g.length ? this.g[T] : this.h }; function R(T) { if (T.h != 0) return !1; for (let E = 0; E < T.g.length; E++)if (T.g[E] != 0) return !1; return !0 } function k(T) { return T.h == -1 } n.l = function (T) { return T = V(this, T), k(T) ? -1 : R(T) ? 0 : 1 }; function N(T) { const E = T.g.length, I = []; for (let v = 0; v < E; v++)I[v] = ~T.g[v]; return new o(I, ~T.h).add(p) } n.abs = function () { return k(this) ? N(this) : this }, n.add = function (T) { const E = Math.max(this.g.length, T.g.length), I = []; let v = 0; for (let w = 0; w <= E; w++) { let S = v + (this.i(w) & 65535) + (T.i(w) & 65535), _ = (S >>> 16) + (this.i(w) >>> 16) + (T.i(w) >>> 16); v = _ >>> 16, S &= 65535, _ &= 65535, I[w] = _ << 16 | S } return new o(I, I[I.length - 1] & -2147483648 ? -1 : 0) }; function V(T, E) { return T.add(N(E)) } n.j = function (T) { if (R(this) || R(T)) return f; if (k(this)) return k(T) ? N(this).j(N(T)) : N(N(this).j(T)); if (k(T)) return N(this.j(N(T))); if (this.l(y) < 0 && T.l(y) < 0) return u(this.m() * T.m()); const E = this.g.length + T.g.length, I = []; for (var v = 0; v < 2 * E; v++)I[v] = 0; for (v = 0; v < this.g.length; v++)for (let w = 0; w < T.g.length; w++) { const S = this.i(v) >>> 16, _ = this.i(v) & 65535, Q = T.i(w) >>> 16, we = T.i(w) & 65535; I[2 * v + 2 * w] += _ * we, C(I, 2 * v + 2 * w), I[2 * v + 2 * w + 1] += S * we, C(I, 2 * v + 2 * w + 1), I[2 * v + 2 * w + 1] += _ * Q, C(I, 2 * v + 2 * w + 1), I[2 * v + 2 * w + 2] += S * Q, C(I, 2 * v + 2 * w + 2) } for (T = 0; T < E; T++)I[T] = I[2 * T + 1] << 16 | I[2 * T]; for (T = E; T < 2 * E; T++)I[T] = 0; return new o(I, 0) }; function C(T, E) { for (; (T[E] & 65535) != T[E];)T[E + 1] += T[E] >>> 16, T[E] &= 65535, E++ } function M(T, E) { this.g = T, this.h = E } function O(T, E) { if (R(E)) throw Error("division by zero"); if (R(T)) return new M(f, f); if (k(T)) return E = O(N(T), E), new M(N(E.g), N(E.h)); if (k(E)) return E = O(T, N(E)), new M(N(E.g), E.h); if (T.g.length > 30) { if (k(T) || k(E)) throw Error("slowDivide_ only works with positive integers."); for (var I = p, v = E; v.l(T) <= 0;)I = H(I), v = H(v); var w = B(I, 1), S = B(v, 1); for (v = B(v, 2), I = B(I, 2); !R(v);) { var _ = S.add(v); _.l(T) <= 0 && (w = w.add(I), S = _), v = B(v, 1), I = B(I, 1) } return E = V(T, w.j(E)), new M(w, E) } for (w = f; T.l(E) >= 0;) { for (I = Math.max(1, Math.floor(T.m() / E.m())), v = Math.ceil(Math.log(I) / Math.LN2), v = v <= 48 ? 1 : Math.pow(2, v - 48), S = u(I), _ = S.j(E); k(_) || _.l(T) > 0;)I -= v, S = u(I), _ = S.j(E); R(S) && (S = p), w = w.add(S), T = V(T, _) } return new M(w, T) } n.B = function (T) { return O(this, T).h }, n.and = function (T) { const E = Math.max(this.g.length, T.g.length), I = []; for (let v = 0; v < E; v++)I[v] = this.i(v) & T.i(v); return new o(I, this.h & T.h) }, n.or = function (T) { const E = Math.max(this.g.length, T.g.length), I = []; for (let v = 0; v < E; v++)I[v] = this.i(v) | T.i(v); return new o(I, this.h | T.h) }, n.xor = function (T) { const E = Math.max(this.g.length, T.g.length), I = []; for (let v = 0; v < E; v++)I[v] = this.i(v) ^ T.i(v); return new o(I, this.h ^ T.h) }; function H(T) { const E = T.g.length + 1, I = []; for (let v = 0; v < E; v++)I[v] = T.i(v) << 1 | T.i(v - 1) >>> 31; return new o(I, T.h) } function B(T, E) { const I = E >> 5; E %= 32; const v = T.g.length - I, w = []; for (let S = 0; S < v; S++)w[S] = E > 0 ? T.i(S + I) >>> E | T.i(S + I + 1) << 32 - E : T.i(S + I); return new o(w, T.h) } r.prototype.digest = r.prototype.A, r.prototype.reset = r.prototype.u, r.prototype.update = r.prototype.v, Jg = r, o.prototype.add = o.prototype.add, o.prototype.multiply = o.prototype.j, o.prototype.modulo = o.prototype.B, o.prototype.compare = o.prototype.l, o.prototype.toNumber = o.prototype.m, o.prototype.toString = o.prototype.toString, o.prototype.getBits = o.prototype.i, o.fromNumber = u, o.fromString = d, fn = o
}).apply(typeof Hf < "u" ? Hf : typeof self < "u" ? self : typeof window < "u" ? window : {}); var _o = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Zg, zs, e_, Vo, Zl, t_, n_, r_; (function () {
  var n, e = Object.defineProperty; function t(a) { a = [typeof globalThis == "object" && globalThis, a, typeof window == "object" && window, typeof self == "object" && self, typeof _o == "object" && _o]; for (var h = 0; h < a.length; ++h) { var m = a[h]; if (m && m.Math == Math) return m } throw Error("Cannot find global object") } var r = t(this); function s(a, h) { if (h) e: { var m = r; a = a.split("."); for (var g = 0; g < a.length - 1; g++) { var b = a[g]; if (!(b in m)) break e; m = m[b] } a = a[a.length - 1], g = m[a], h = h(g), h != g && h != null && e(m, a, { configurable: !0, writable: !0, value: h }) } } s("Symbol.dispose", function (a) { return a || Symbol("Symbol.dispose") }), s("Array.prototype.values", function (a) { return a || function () { return this[Symbol.iterator]() } }), s("Object.entries", function (a) { return a || function (h) { var m = [], g; for (g in h) Object.prototype.hasOwnProperty.call(h, g) && m.push([g, h[g]]); return m } });/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i = i || {}, o = this || self; function c(a) { var h = typeof a; return h == "object" && a != null || h == "function" } function l(a, h, m) { return a.call.apply(a.bind, arguments) } function u(a, h, m) { return u = l, u.apply(null, arguments) } function d(a, h) { var m = Array.prototype.slice.call(arguments, 1); return function () { var g = m.slice(); return g.push.apply(g, arguments), a.apply(this, g) } } function f(a, h) { function m() { } m.prototype = h.prototype, a.Z = h.prototype, a.prototype = new m, a.prototype.constructor = a, a.Ob = function (g, b, P) { for (var U = Array(arguments.length - 2), Z = 2; Z < arguments.length; Z++)U[Z - 2] = arguments[Z]; return h.prototype[b].apply(g, U) } } var p = typeof AsyncContext < "u" && typeof AsyncContext.Snapshot == "function" ? a => a && AsyncContext.Snapshot.wrap(a) : a => a; function y(a) { const h = a.length; if (h > 0) { const m = Array(h); for (let g = 0; g < h; g++)m[g] = a[g]; return m } return [] } function R(a, h) { for (let g = 1; g < arguments.length; g++) { const b = arguments[g]; var m = typeof b; if (m = m != "object" ? m : b ? Array.isArray(b) ? "array" : m : "null", m == "array" || m == "object" && typeof b.length == "number") { m = a.length || 0; const P = b.length || 0; a.length = m + P; for (let U = 0; U < P; U++)a[m + U] = b[U] } else a.push(b) } } class k { constructor(h, m) { this.i = h, this.j = m, this.h = 0, this.g = null } get() { let h; return this.h > 0 ? (this.h--, h = this.g, this.g = h.next, h.next = null) : h = this.i(), h } } function N(a) { o.setTimeout(() => { throw a }, 0) } function V() { var a = T; let h = null; return a.g && (h = a.g, a.g = a.g.next, a.g || (a.h = null), h.next = null), h } class C { constructor() { this.h = this.g = null } add(h, m) { const g = M.get(); g.set(h, m), this.h ? this.h.next = g : this.g = g, this.h = g } } var M = new k(() => new O, a => a.reset()); class O { constructor() { this.next = this.g = this.h = null } set(h, m) { this.h = h, this.g = m, this.next = null } reset() { this.next = this.g = this.h = null } } let H, B = !1, T = new C, E = () => { const a = Promise.resolve(void 0); H = () => { a.then(I) } }; function I() { for (var a; a = V();) { try { a.h.call(a.g) } catch (m) { N(m) } var h = M; h.j(a), h.h < 100 && (h.h++, a.next = h.g, h.g = a) } B = !1 } function v() { this.u = this.u, this.C = this.C } v.prototype.u = !1, v.prototype.dispose = function () { this.u || (this.u = !0, this.N()) }, v.prototype[Symbol.dispose] = function () { this.dispose() }, v.prototype.N = function () { if (this.C) for (; this.C.length;)this.C.shift()() }; function w(a, h) { this.type = a, this.g = this.target = h, this.defaultPrevented = !1 } w.prototype.h = function () { this.defaultPrevented = !0 }; var S = function () { if (!o.addEventListener || !Object.defineProperty) return !1; var a = !1, h = Object.defineProperty({}, "passive", { get: function () { a = !0 } }); try { const m = () => { }; o.addEventListener("test", m, h), o.removeEventListener("test", m, h) } catch { } return a }(); function _(a) { return /^[\s\xa0]*$/.test(a) } function Q(a, h) { w.call(this, a ? a.type : ""), this.relatedTarget = this.g = this.target = null, this.button = this.screenY = this.screenX = this.clientY = this.clientX = 0, this.key = "", this.metaKey = this.shiftKey = this.altKey = this.ctrlKey = !1, this.state = null, this.pointerId = 0, this.pointerType = "", this.i = null, a && this.init(a, h) } f(Q, w), Q.prototype.init = function (a, h) { const m = this.type = a.type, g = a.changedTouches && a.changedTouches.length ? a.changedTouches[0] : null; this.target = a.target || a.srcElement, this.g = h, h = a.relatedTarget, h || (m == "mouseover" ? h = a.fromElement : m == "mouseout" && (h = a.toElement)), this.relatedTarget = h, g ? (this.clientX = g.clientX !== void 0 ? g.clientX : g.pageX, this.clientY = g.clientY !== void 0 ? g.clientY : g.pageY, this.screenX = g.screenX || 0, this.screenY = g.screenY || 0) : (this.clientX = a.clientX !== void 0 ? a.clientX : a.pageX, this.clientY = a.clientY !== void 0 ? a.clientY : a.pageY, this.screenX = a.screenX || 0, this.screenY = a.screenY || 0), this.button = a.button, this.key = a.key || "", this.ctrlKey = a.ctrlKey, this.altKey = a.altKey, this.shiftKey = a.shiftKey, this.metaKey = a.metaKey, this.pointerId = a.pointerId || 0, this.pointerType = a.pointerType, this.state = a.state, this.i = a, a.defaultPrevented && Q.Z.h.call(this) }, Q.prototype.h = function () { Q.Z.h.call(this); const a = this.i; a.preventDefault ? a.preventDefault() : a.returnValue = !1 }; var we = "closure_listenable_" + (Math.random() * 1e6 | 0), ws = 0; function Uc(a, h, m, g, b) { this.listener = a, this.proxy = null, this.src = h, this.type = m, this.capture = !!g, this.ha = b, this.key = ++ws, this.da = this.fa = !1 } function ur(a) { a.da = !0, a.listener = null, a.proxy = null, a.src = null, a.ha = null } function jt(a, h, m) { for (const g in a) h.call(m, a[g], g, a) } function eT(a, h) { for (const m in a) h.call(void 0, a[m], m, a) } function vd(a) { const h = {}; for (const m in a) h[m] = a[m]; return h } const Sd = "constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" "); function Ad(a, h) { let m, g; for (let b = 1; b < arguments.length; b++) { g = arguments[b]; for (m in g) a[m] = g[m]; for (let P = 0; P < Sd.length; P++)m = Sd[P], Object.prototype.hasOwnProperty.call(g, m) && (a[m] = g[m]) } } function eo(a) { this.src = a, this.g = {}, this.h = 0 } eo.prototype.add = function (a, h, m, g, b) { const P = a.toString(); a = this.g[P], a || (a = this.g[P] = [], this.h++); const U = qc(a, h, g, b); return U > -1 ? (h = a[U], m || (h.fa = !1)) : (h = new Uc(h, this.src, P, !!g, b), h.fa = m, a.push(h)), h }; function $c(a, h) { const m = h.type; if (m in a.g) { var g = a.g[m], b = Array.prototype.indexOf.call(g, h, void 0), P; (P = b >= 0) && Array.prototype.splice.call(g, b, 1), P && (ur(h), a.g[m].length == 0 && (delete a.g[m], a.h--)) } } function qc(a, h, m, g) { for (let b = 0; b < a.length; ++b) { const P = a[b]; if (!P.da && P.listener == h && P.capture == !!m && P.ha == g) return b } return -1 } var Hc = "closure_lm_" + (Math.random() * 1e6 | 0), jc = {}; function bd(a, h, m, g, b) { if (Array.isArray(h)) { for (let P = 0; P < h.length; P++)bd(a, h[P], m, g, b); return null } return m = Pd(m), a && a[we] ? a.J(h, m, c(g) ? !!g.capture : !1, b) : tT(a, h, m, !1, g, b) } function tT(a, h, m, g, b, P) { if (!h) throw Error("Invalid event type"); const U = c(b) ? !!b.capture : !!b; let Z = zc(a); if (Z || (a[Hc] = Z = new eo(a)), m = Z.add(h, m, g, U, P), m.proxy) return m; if (g = nT(), m.proxy = g, g.src = a, g.listener = m, a.addEventListener) S || (b = U), b === void 0 && (b = !1), a.addEventListener(h.toString(), g, b); else if (a.attachEvent) a.attachEvent(Cd(h.toString()), g); else if (a.addListener && a.removeListener) a.addListener(g); else throw Error("addEventListener and attachEvent are unavailable."); return m } function nT() { function a(m) { return h.call(a.src, a.listener, m) } const h = rT; return a } function Rd(a, h, m, g, b) { if (Array.isArray(h)) for (var P = 0; P < h.length; P++)Rd(a, h[P], m, g, b); else g = c(g) ? !!g.capture : !!g, m = Pd(m), a && a[we] ? (a = a.i, P = String(h).toString(), P in a.g && (h = a.g[P], m = qc(h, m, g, b), m > -1 && (ur(h[m]), Array.prototype.splice.call(h, m, 1), h.length == 0 && (delete a.g[P], a.h--)))) : a && (a = zc(a)) && (h = a.g[h.toString()], a = -1, h && (a = qc(h, m, g, b)), (m = a > -1 ? h[a] : null) && Wc(m)) } function Wc(a) { if (typeof a != "number" && a && !a.da) { var h = a.src; if (h && h[we]) $c(h.i, a); else { var m = a.type, g = a.proxy; h.removeEventListener ? h.removeEventListener(m, g, a.capture) : h.detachEvent ? h.detachEvent(Cd(m), g) : h.addListener && h.removeListener && h.removeListener(g), (m = zc(h)) ? ($c(m, a), m.h == 0 && (m.src = null, h[Hc] = null)) : ur(a) } } } function Cd(a) { return a in jc ? jc[a] : jc[a] = "on" + a } function rT(a, h) { if (a.da) a = !0; else { h = new Q(h, this); const m = a.listener, g = a.ha || a.src; a.fa && Wc(a), a = m.call(g, h) } return a } function zc(a) { return a = a[Hc], a instanceof eo ? a : null } var Kc = "__closure_events_fn_" + (Math.random() * 1e9 >>> 0); function Pd(a) { return typeof a == "function" ? a : (a[Kc] || (a[Kc] = function (h) { return a.handleEvent(h) }), a[Kc]) } function Oe() { v.call(this), this.i = new eo(this), this.M = this, this.G = null } f(Oe, v), Oe.prototype[we] = !0, Oe.prototype.removeEventListener = function (a, h, m, g) { Rd(this, a, h, m, g) }; function qe(a, h) { var m, g = a.G; if (g) for (m = []; g; g = g.G)m.push(g); if (a = a.M, g = h.type || h, typeof h == "string") h = new w(h, a); else if (h instanceof w) h.target = h.target || a; else { var b = h; h = new w(g, a), Ad(h, b) } b = !0; let P, U; if (m) for (U = m.length - 1; U >= 0; U--)P = h.g = m[U], b = to(P, g, !0, h) && b; if (P = h.g = a, b = to(P, g, !0, h) && b, b = to(P, g, !1, h) && b, m) for (U = 0; U < m.length; U++)P = h.g = m[U], b = to(P, g, !1, h) && b } Oe.prototype.N = function () { if (Oe.Z.N.call(this), this.i) { var a = this.i; for (const h in a.g) { const m = a.g[h]; for (let g = 0; g < m.length; g++)ur(m[g]); delete a.g[h], a.h-- } } this.G = null }, Oe.prototype.J = function (a, h, m, g) { return this.i.add(String(a), h, !1, m, g) }, Oe.prototype.K = function (a, h, m, g) { return this.i.add(String(a), h, !0, m, g) }; function to(a, h, m, g) { if (h = a.i.g[String(h)], !h) return !0; h = h.concat(); let b = !0; for (let P = 0; P < h.length; ++P) { const U = h[P]; if (U && !U.da && U.capture == m) { const Z = U.listener, be = U.ha || U.src; U.fa && $c(a.i, U), b = Z.call(be, g) !== !1 && b } } return b && !g.defaultPrevented } function sT(a, h) { if (typeof a != "function") if (a && typeof a.handleEvent == "function") a = u(a.handleEvent, a); else throw Error("Invalid listener argument"); return Number(h) > 2147483647 ? -1 : o.setTimeout(a, h || 0) } function kd(a) { a.g = sT(() => { a.g = null, a.i && (a.i = !1, kd(a)) }, a.l); const h = a.h; a.h = null, a.m.apply(null, h) } class iT extends v { constructor(h, m) { super(), this.m = h, this.l = m, this.h = null, this.i = !1, this.g = null } j(h) { this.h = arguments, this.g ? this.i = !0 : kd(this) } N() { super.N(), this.g && (o.clearTimeout(this.g), this.g = null, this.i = !1, this.h = null) } } function vs(a) { v.call(this), this.h = a, this.g = {} } f(vs, v); var Nd = []; function Md(a) { jt(a.g, function (h, m) { this.g.hasOwnProperty(m) && Wc(h) }, a), a.g = {} } vs.prototype.N = function () { vs.Z.N.call(this), Md(this) }, vs.prototype.handleEvent = function () { throw Error("EventHandler.handleEvent not implemented") }; var Gc = o.JSON.stringify, oT = o.JSON.parse, aT = class { stringify(a) { return o.JSON.stringify(a, void 0) } parse(a) { return o.JSON.parse(a, void 0) } }; function Dd() { } function xd() { } var Ss = { OPEN: "a", hb: "b", ERROR: "c", tb: "d" }; function Qc() { w.call(this, "d") } f(Qc, w); function Xc() { w.call(this, "c") } f(Xc, w); var Pn = {}, Ld = null; function no() { return Ld = Ld || new Oe } Pn.Ia = "serverreachability"; function Vd(a) { w.call(this, Pn.Ia, a) } f(Vd, w); function As(a) { const h = no(); qe(h, new Vd(h)) } Pn.STAT_EVENT = "statevent"; function Od(a, h) { w.call(this, Pn.STAT_EVENT, a), this.stat = h } f(Od, w); function He(a) { const h = no(); qe(h, new Od(h, a)) } Pn.Ja = "timingevent"; function Fd(a, h) { w.call(this, Pn.Ja, a), this.size = h } f(Fd, w); function bs(a, h) { if (typeof a != "function") throw Error("Fn must not be null and must be a function"); return o.setTimeout(function () { a() }, h) } function Rs() { this.g = !0 } Rs.prototype.ua = function () { this.g = !1 }; function cT(a, h, m, g, b, P) {
    a.info(function () {
      if (a.g) if (P) { var U = "", Z = P.split("&"); for (let ce = 0; ce < Z.length; ce++) { var be = Z[ce].split("="); if (be.length > 1) { const Ne = be[0]; be = be[1]; const mt = Ne.split("_"); U = mt.length >= 2 && mt[1] == "type" ? U + (Ne + "=" + be + "&") : U + (Ne + "=redacted&") } } } else U = null; else U = P; return "XMLHTTP REQ (" + g + ") [attempt " + b + "]: " + h + `
`+ m + `
`+ U
    })
  } function lT(a, h, m, g, b, P, U) {
    a.info(function () {
      return "XMLHTTP RESP (" + g + ") [ attempt " + b + "]: " + h + `
`+ m + `
`+ P + " " + U
    })
  } function hr(a, h, m, g) { a.info(function () { return "XMLHTTP TEXT (" + h + "): " + hT(a, m) + (g ? " " + g : "") }) } function uT(a, h) { a.info(function () { return "TIMEOUT: " + h }) } Rs.prototype.info = function () { }; function hT(a, h) { if (!a.g) return h; if (!h) return null; try { const P = JSON.parse(h); if (P) { for (a = 0; a < P.length; a++)if (Array.isArray(P[a])) { var m = P[a]; if (!(m.length < 2)) { var g = m[1]; if (Array.isArray(g) && !(g.length < 1)) { var b = g[0]; if (b != "noop" && b != "stop" && b != "close") for (let U = 1; U < g.length; U++)g[U] = "" } } } } return Gc(P) } catch { return h } } var ro = { NO_ERROR: 0, cb: 1, qb: 2, pb: 3, kb: 4, ob: 5, rb: 6, Ga: 7, TIMEOUT: 8, ub: 9 }, Bd = { ib: "complete", Fb: "success", ERROR: "error", Ga: "abort", xb: "ready", yb: "readystatechange", TIMEOUT: "timeout", sb: "incrementaldata", wb: "progress", lb: "downloadprogress", Nb: "uploadprogress" }, Ud; function Yc() { } f(Yc, Dd), Yc.prototype.g = function () { return new XMLHttpRequest }, Ud = new Yc; function Cs(a) { return encodeURIComponent(String(a)) } function dT(a) { var h = 1; a = a.split(":"); const m = []; for (; h > 0 && a.length;)m.push(a.shift()), h--; return a.length && m.push(a.join(":")), m } function Wt(a, h, m, g) { this.j = a, this.i = h, this.l = m, this.S = g || 1, this.V = new vs(this), this.H = 45e3, this.J = null, this.o = !1, this.u = this.B = this.A = this.M = this.F = this.T = this.D = null, this.G = [], this.g = null, this.C = 0, this.m = this.v = null, this.X = -1, this.K = !1, this.P = 0, this.O = null, this.W = this.L = this.U = this.R = !1, this.h = new $d } function $d() { this.i = null, this.g = "", this.h = !1 } var qd = {}, Jc = {}; function Zc(a, h, m) { a.M = 1, a.A = io(ft(h)), a.u = m, a.R = !0, Hd(a, null) } function Hd(a, h) { a.F = Date.now(), so(a), a.B = ft(a.A); var m = a.B, g = a.S; Array.isArray(g) || (g = [String(g)]), nf(m.i, "t", g), a.C = 0, m = a.j.L, a.h = new $d, a.g = Tf(a.j, m ? h : null, !a.u), a.P > 0 && (a.O = new iT(u(a.Y, a, a.g), a.P)), h = a.V, m = a.g, g = a.ba; var b = "readystatechange"; Array.isArray(b) || (b && (Nd[0] = b.toString()), b = Nd); for (let P = 0; P < b.length; P++) { const U = bd(m, b[P], g || h.handleEvent, !1, h.h || h); if (!U) break; h.g[U.key] = U } h = a.J ? vd(a.J) : {}, a.u ? (a.v || (a.v = "POST"), h["Content-Type"] = "application/x-www-form-urlencoded", a.g.ea(a.B, a.v, a.u, h)) : (a.v = "GET", a.g.ea(a.B, a.v, null, h)), As(), cT(a.i, a.v, a.B, a.l, a.S, a.u) } Wt.prototype.ba = function (a) { a = a.target; const h = this.O; h && Gt(a) == 3 ? h.j() : this.Y(a) }, Wt.prototype.Y = function (a) { try { if (a == this.g) e: { const Z = Gt(this.g), be = this.g.ya(), ce = this.g.ca(); if (!(Z < 3) && (Z != 3 || this.g && (this.h.h || this.g.la() || uf(this.g)))) { this.K || Z != 4 || be == 7 || (be == 8 || ce <= 0 ? As(3) : As(2)), el(this); var h = this.g.ca(); this.X = h; var m = fT(this); if (this.o = h == 200, lT(this.i, this.v, this.B, this.l, this.S, Z, h), this.o) { if (this.U && !this.L) { t: { if (this.g) { var g, b = this.g; if ((g = b.g ? b.g.getResponseHeader("X-HTTP-Initial-Response") : null) && !_(g)) { var P = g; break t } } P = null } if (a = P) hr(this.i, this.l, a, "Initial handshake response via X-HTTP-Initial-Response"), this.L = !0, tl(this, a); else { this.o = !1, this.m = 3, He(12), kn(this), Ps(this); break e } } if (this.R) { a = !0; let Ne; for (; !this.K && this.C < m.length;)if (Ne = mT(this, m), Ne == Jc) { Z == 4 && (this.m = 4, He(14), a = !1), hr(this.i, this.l, null, "[Incomplete Response]"); break } else if (Ne == qd) { this.m = 4, He(15), hr(this.i, this.l, m, "[Invalid Chunk]"), a = !1; break } else hr(this.i, this.l, Ne, null), tl(this, Ne); if (jd(this) && this.C != 0 && (this.h.g = this.h.g.slice(this.C), this.C = 0), Z != 4 || m.length != 0 || this.h.h || (this.m = 1, He(16), a = !1), this.o = this.o && a, !a) hr(this.i, this.l, m, "[Invalid Chunked Response]"), kn(this), Ps(this); else if (m.length > 0 && !this.W) { this.W = !0; var U = this.j; U.g == this && U.aa && !U.P && (U.j.info("Great, no buffering proxy detected. Bytes received: " + m.length), ll(U), U.P = !0, He(11)) } } else hr(this.i, this.l, m, null), tl(this, m); Z == 4 && kn(this), this.o && !this.K && (Z == 4 ? _f(this.j, this) : (this.o = !1, so(this))) } else CT(this.g), h == 400 && m.indexOf("Unknown SID") > 0 ? (this.m = 3, He(12)) : (this.m = 0, He(13)), kn(this), Ps(this) } } } catch { } finally { } }; function fT(a) { if (!jd(a)) return a.g.la(); const h = uf(a.g); if (h === "") return ""; let m = ""; const g = h.length, b = Gt(a.g) == 4; if (!a.h.i) { if (typeof TextDecoder > "u") return kn(a), Ps(a), ""; a.h.i = new o.TextDecoder } for (let P = 0; P < g; P++)a.h.h = !0, m += a.h.i.decode(h[P], { stream: !(b && P == g - 1) }); return h.length = 0, a.h.g += m, a.C = 0, a.h.g } function jd(a) { return a.g ? a.v == "GET" && a.M != 2 && a.j.Aa : !1 } function mT(a, h) {
    var m = a.C, g = h.indexOf(`
`, m); return g == -1 ? Jc : (m = Number(h.substring(m, g)), isNaN(m) ? qd : (g += 1, g + m > h.length ? Jc : (h = h.slice(g, g + m), a.C = g + m, h)))
  } Wt.prototype.cancel = function () { this.K = !0, kn(this) }; function so(a) { a.T = Date.now() + a.H, Wd(a, a.H) } function Wd(a, h) { if (a.D != null) throw Error("WatchDog timer not null"); a.D = bs(u(a.aa, a), h) } function el(a) { a.D && (o.clearTimeout(a.D), a.D = null) } Wt.prototype.aa = function () { this.D = null; const a = Date.now(); a - this.T >= 0 ? (uT(this.i, this.B), this.M != 2 && (As(), He(17)), kn(this), this.m = 2, Ps(this)) : Wd(this, this.T - a) }; function Ps(a) { a.j.I == 0 || a.K || _f(a.j, a) } function kn(a) { el(a); var h = a.O; h && typeof h.dispose == "function" && h.dispose(), a.O = null, Md(a.V), a.g && (h = a.g, a.g = null, h.abort(), h.dispose()) } function tl(a, h) { try { var m = a.j; if (m.I != 0 && (m.g == a || nl(m.h, a))) { if (!a.L && nl(m.h, a) && m.I == 3) { try { var g = m.Ba.g.parse(h) } catch { g = null } if (Array.isArray(g) && g.length == 3) { var b = g; if (b[0] == 0) { e: if (!m.v) { if (m.g) if (m.g.F + 3e3 < a.F) uo(m), co(m); else break e; cl(m), He(18) } } else m.xa = b[1], 0 < m.xa - m.K && b[2] < 37500 && m.F && m.A == 0 && !m.C && (m.C = bs(u(m.Va, m), 6e3)); Gd(m.h) <= 1 && m.ta && (m.ta = void 0) } else Mn(m, 11) } else if ((a.L || m.g == a) && uo(m), !_(h)) for (b = m.Ba.g.parse(h), h = 0; h < b.length; h++) { let ce = b[h]; const Ne = ce[0]; if (!(Ne <= m.K)) if (m.K = Ne, ce = ce[1], m.I == 2) if (ce[0] == "c") { m.M = ce[1], m.ba = ce[2]; const mt = ce[3]; mt != null && (m.ka = mt, m.j.info("VER=" + m.ka)); const Dn = ce[4]; Dn != null && (m.za = Dn, m.j.info("SVER=" + m.za)); const Qt = ce[5]; Qt != null && typeof Qt == "number" && Qt > 0 && (g = 1.5 * Qt, m.O = g, m.j.info("backChannelRequestTimeoutMs_=" + g)), g = m; const Xt = a.g; if (Xt) { const fo = Xt.g ? Xt.g.getResponseHeader("X-Client-Wire-Protocol") : null; if (fo) { var P = g.h; P.g || fo.indexOf("spdy") == -1 && fo.indexOf("quic") == -1 && fo.indexOf("h2") == -1 || (P.j = P.l, P.g = new Set, P.h && (rl(P, P.h), P.h = null)) } if (g.G) { const ul = Xt.g ? Xt.g.getResponseHeader("X-HTTP-Session-Id") : null; ul && (g.wa = ul, he(g.J, g.G, ul)) } } m.I = 3, m.l && m.l.ra(), m.aa && (m.T = Date.now() - a.F, m.j.info("Handshake RTT: " + m.T + "ms")), g = m; var U = a; if (g.na = If(g, g.L ? g.ba : null, g.W), U.L) { Qd(g.h, U); var Z = U, be = g.O; be && (Z.H = be), Z.D && (el(Z), so(Z)), g.g = U } else pf(g); m.i.length > 0 && lo(m) } else ce[0] != "stop" && ce[0] != "close" || Mn(m, 7); else m.I == 3 && (ce[0] == "stop" || ce[0] == "close" ? ce[0] == "stop" ? Mn(m, 7) : al(m) : ce[0] != "noop" && m.l && m.l.qa(ce), m.A = 0) } } As(4) } catch { } } var pT = class { constructor(a, h) { this.g = a, this.map = h } }; function zd(a) { this.l = a || 10, o.PerformanceNavigationTiming ? (a = o.performance.getEntriesByType("navigation"), a = a.length > 0 && (a[0].nextHopProtocol == "hq" || a[0].nextHopProtocol == "h2")) : a = !!(o.chrome && o.chrome.loadTimes && o.chrome.loadTimes() && o.chrome.loadTimes().wasFetchedViaSpdy), this.j = a ? this.l : 1, this.g = null, this.j > 1 && (this.g = new Set), this.h = null, this.i = [] } function Kd(a) { return a.h ? !0 : a.g ? a.g.size >= a.j : !1 } function Gd(a) { return a.h ? 1 : a.g ? a.g.size : 0 } function nl(a, h) { return a.h ? a.h == h : a.g ? a.g.has(h) : !1 } function rl(a, h) { a.g ? a.g.add(h) : a.h = h } function Qd(a, h) { a.h && a.h == h ? a.h = null : a.g && a.g.has(h) && a.g.delete(h) } zd.prototype.cancel = function () { if (this.i = Xd(this), this.h) this.h.cancel(), this.h = null; else if (this.g && this.g.size !== 0) { for (const a of this.g.values()) a.cancel(); this.g.clear() } }; function Xd(a) { if (a.h != null) return a.i.concat(a.h.G); if (a.g != null && a.g.size !== 0) { let h = a.i; for (const m of a.g.values()) h = h.concat(m.G); return h } return y(a.i) } var Yd = RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$"); function gT(a, h) { if (a) { a = a.split("&"); for (let m = 0; m < a.length; m++) { const g = a[m].indexOf("="); let b, P = null; g >= 0 ? (b = a[m].substring(0, g), P = a[m].substring(g + 1)) : b = a[m], h(b, P ? decodeURIComponent(P.replace(/\+/g, " ")) : "") } } } function zt(a) { this.g = this.o = this.j = "", this.u = null, this.m = this.h = "", this.l = !1; let h; a instanceof zt ? (this.l = a.l, ks(this, a.j), this.o = a.o, this.g = a.g, Ns(this, a.u), this.h = a.h, sl(this, rf(a.i)), this.m = a.m) : a && (h = String(a).match(Yd)) ? (this.l = !1, ks(this, h[1] || "", !0), this.o = Ms(h[2] || ""), this.g = Ms(h[3] || "", !0), Ns(this, h[4]), this.h = Ms(h[5] || "", !0), sl(this, h[6] || "", !0), this.m = Ms(h[7] || "")) : (this.l = !1, this.i = new xs(null, this.l)) } zt.prototype.toString = function () { const a = []; var h = this.j; h && a.push(Ds(h, Jd, !0), ":"); var m = this.g; return (m || h == "file") && (a.push("//"), (h = this.o) && a.push(Ds(h, Jd, !0), "@"), a.push(Cs(m).replace(/%25([0-9a-fA-F]{2})/g, "%$1")), m = this.u, m != null && a.push(":", String(m))), (m = this.h) && (this.g && m.charAt(0) != "/" && a.push("/"), a.push(Ds(m, m.charAt(0) == "/" ? ET : yT, !0))), (m = this.i.toString()) && a.push("?", m), (m = this.m) && a.push("#", Ds(m, TT)), a.join("") }, zt.prototype.resolve = function (a) { const h = ft(this); let m = !!a.j; m ? ks(h, a.j) : m = !!a.o, m ? h.o = a.o : m = !!a.g, m ? h.g = a.g : m = a.u != null; var g = a.h; if (m) Ns(h, a.u); else if (m = !!a.h) { if (g.charAt(0) != "/") if (this.g && !this.h) g = "/" + g; else { var b = h.h.lastIndexOf("/"); b != -1 && (g = h.h.slice(0, b + 1) + g) } if (b = g, b == ".." || b == ".") g = ""; else if (b.indexOf("./") != -1 || b.indexOf("/.") != -1) { g = b.lastIndexOf("/", 0) == 0, b = b.split("/"); const P = []; for (let U = 0; U < b.length;) { const Z = b[U++]; Z == "." ? g && U == b.length && P.push("") : Z == ".." ? ((P.length > 1 || P.length == 1 && P[0] != "") && P.pop(), g && U == b.length && P.push("")) : (P.push(Z), g = !0) } g = P.join("/") } else g = b } return m ? h.h = g : m = a.i.toString() !== "", m ? sl(h, rf(a.i)) : m = !!a.m, m && (h.m = a.m), h }; function ft(a) { return new zt(a) } function ks(a, h, m) { a.j = m ? Ms(h, !0) : h, a.j && (a.j = a.j.replace(/:$/, "")) } function Ns(a, h) { if (h) { if (h = Number(h), isNaN(h) || h < 0) throw Error("Bad port number " + h); a.u = h } else a.u = null } function sl(a, h, m) { h instanceof xs ? (a.i = h, wT(a.i, a.l)) : (m || (h = Ds(h, IT)), a.i = new xs(h, a.l)) } function he(a, h, m) { a.i.set(h, m) } function io(a) { return he(a, "zx", Math.floor(Math.random() * 2147483648).toString(36) + Math.abs(Math.floor(Math.random() * 2147483648) ^ Date.now()).toString(36)), a } function Ms(a, h) { return a ? h ? decodeURI(a.replace(/%25/g, "%2525")) : decodeURIComponent(a) : "" } function Ds(a, h, m) { return typeof a == "string" ? (a = encodeURI(a).replace(h, _T), m && (a = a.replace(/%25([0-9a-fA-F]{2})/g, "%$1")), a) : null } function _T(a) { return a = a.charCodeAt(0), "%" + (a >> 4 & 15).toString(16) + (a & 15).toString(16) } var Jd = /[#\/\?@]/g, yT = /[#\?:]/g, ET = /[#\?]/g, IT = /[#\?@]/g, TT = /#/g; function xs(a, h) { this.h = this.g = null, this.i = a || null, this.j = !!h } function Nn(a) { a.g || (a.g = new Map, a.h = 0, a.i && gT(a.i, function (h, m) { a.add(decodeURIComponent(h.replace(/\+/g, " ")), m) })) } n = xs.prototype, n.add = function (a, h) { Nn(this), this.i = null, a = dr(this, a); let m = this.g.get(a); return m || this.g.set(a, m = []), m.push(h), this.h += 1, this }; function Zd(a, h) { Nn(a), h = dr(a, h), a.g.has(h) && (a.i = null, a.h -= a.g.get(h).length, a.g.delete(h)) } function ef(a, h) { return Nn(a), h = dr(a, h), a.g.has(h) } n.forEach = function (a, h) { Nn(this), this.g.forEach(function (m, g) { m.forEach(function (b) { a.call(h, b, g, this) }, this) }, this) }; function tf(a, h) { Nn(a); let m = []; if (typeof h == "string") ef(a, h) && (m = m.concat(a.g.get(dr(a, h)))); else for (a = Array.from(a.g.values()), h = 0; h < a.length; h++)m = m.concat(a[h]); return m } n.set = function (a, h) { return Nn(this), this.i = null, a = dr(this, a), ef(this, a) && (this.h -= this.g.get(a).length), this.g.set(a, [h]), this.h += 1, this }, n.get = function (a, h) { return a ? (a = tf(this, a), a.length > 0 ? String(a[0]) : h) : h }; function nf(a, h, m) { Zd(a, h), m.length > 0 && (a.i = null, a.g.set(dr(a, h), y(m)), a.h += m.length) } n.toString = function () { if (this.i) return this.i; if (!this.g) return ""; const a = [], h = Array.from(this.g.keys()); for (let g = 0; g < h.length; g++) { var m = h[g]; const b = Cs(m); m = tf(this, m); for (let P = 0; P < m.length; P++) { let U = b; m[P] !== "" && (U += "=" + Cs(m[P])), a.push(U) } } return this.i = a.join("&") }; function rf(a) { const h = new xs; return h.i = a.i, a.g && (h.g = new Map(a.g), h.h = a.h), h } function dr(a, h) { return h = String(h), a.j && (h = h.toLowerCase()), h } function wT(a, h) { h && !a.j && (Nn(a), a.i = null, a.g.forEach(function (m, g) { const b = g.toLowerCase(); g != b && (Zd(this, g), nf(this, b, m)) }, a)), a.j = h } function vT(a, h) { const m = new Rs; if (o.Image) { const g = new Image; g.onload = d(Kt, m, "TestLoadImage: loaded", !0, h, g), g.onerror = d(Kt, m, "TestLoadImage: error", !1, h, g), g.onabort = d(Kt, m, "TestLoadImage: abort", !1, h, g), g.ontimeout = d(Kt, m, "TestLoadImage: timeout", !1, h, g), o.setTimeout(function () { g.ontimeout && g.ontimeout() }, 1e4), g.src = a } else h(!1) } function ST(a, h) { const m = new Rs, g = new AbortController, b = setTimeout(() => { g.abort(), Kt(m, "TestPingServer: timeout", !1, h) }, 1e4); fetch(a, { signal: g.signal }).then(P => { clearTimeout(b), P.ok ? Kt(m, "TestPingServer: ok", !0, h) : Kt(m, "TestPingServer: server error", !1, h) }).catch(() => { clearTimeout(b), Kt(m, "TestPingServer: error", !1, h) }) } function Kt(a, h, m, g, b) { try { b && (b.onload = null, b.onerror = null, b.onabort = null, b.ontimeout = null), g(m) } catch { } } function AT() { this.g = new aT } function il(a) { this.i = a.Sb || null, this.h = a.ab || !1 } f(il, Dd), il.prototype.g = function () { return new oo(this.i, this.h) }; function oo(a, h) { Oe.call(this), this.H = a, this.o = h, this.m = void 0, this.status = this.readyState = 0, this.responseType = this.responseText = this.response = this.statusText = "", this.onreadystatechange = null, this.A = new Headers, this.h = null, this.F = "GET", this.D = "", this.g = !1, this.B = this.j = this.l = null, this.v = new AbortController } f(oo, Oe), n = oo.prototype, n.open = function (a, h) { if (this.readyState != 0) throw this.abort(), Error("Error reopening a connection"); this.F = a, this.D = h, this.readyState = 1, Vs(this) }, n.send = function (a) { if (this.readyState != 1) throw this.abort(), Error("need to call open() first. "); if (this.v.signal.aborted) throw this.abort(), Error("Request was aborted."); this.g = !0; const h = { headers: this.A, method: this.F, credentials: this.m, cache: void 0, signal: this.v.signal }; a && (h.body = a), (this.H || o).fetch(new Request(this.D, h)).then(this.Pa.bind(this), this.ga.bind(this)) }, n.abort = function () { this.response = this.responseText = "", this.A = new Headers, this.status = 0, this.v.abort(), this.j && this.j.cancel("Request was aborted.").catch(() => { }), this.readyState >= 1 && this.g && this.readyState != 4 && (this.g = !1, Ls(this)), this.readyState = 0 }, n.Pa = function (a) { if (this.g && (this.l = a, this.h || (this.status = this.l.status, this.statusText = this.l.statusText, this.h = a.headers, this.readyState = 2, Vs(this)), this.g && (this.readyState = 3, Vs(this), this.g))) if (this.responseType === "arraybuffer") a.arrayBuffer().then(this.Na.bind(this), this.ga.bind(this)); else if (typeof o.ReadableStream < "u" && "body" in a) { if (this.j = a.body.getReader(), this.o) { if (this.responseType) throw Error('responseType must be empty for "streamBinaryChunks" mode responses.'); this.response = [] } else this.response = this.responseText = "", this.B = new TextDecoder; sf(this) } else a.text().then(this.Oa.bind(this), this.ga.bind(this)) }; function sf(a) { a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a)) } n.Ma = function (a) { if (this.g) { if (this.o && a.value) this.response.push(a.value); else if (!this.o) { var h = a.value ? a.value : new Uint8Array(0); (h = this.B.decode(h, { stream: !a.done })) && (this.response = this.responseText += h) } a.done ? Ls(this) : Vs(this), this.readyState == 3 && sf(this) } }, n.Oa = function (a) { this.g && (this.response = this.responseText = a, Ls(this)) }, n.Na = function (a) { this.g && (this.response = a, Ls(this)) }, n.ga = function () { this.g && Ls(this) }; function Ls(a) { a.readyState = 4, a.l = null, a.j = null, a.B = null, Vs(a) } n.setRequestHeader = function (a, h) { this.A.append(a, h) }, n.getResponseHeader = function (a) { return this.h && this.h.get(a.toLowerCase()) || "" }, n.getAllResponseHeaders = function () {
    if (!this.h) return ""; const a = [], h = this.h.entries(); for (var m = h.next(); !m.done;)m = m.value, a.push(m[0] + ": " + m[1]), m = h.next(); return a.join(`\r
`)
  }; function Vs(a) { a.onreadystatechange && a.onreadystatechange.call(a) } Object.defineProperty(oo.prototype, "withCredentials", { get: function () { return this.m === "include" }, set: function (a) { this.m = a ? "include" : "same-origin" } }); function of(a) {
    let h = ""; return jt(a, function (m, g) {
      h += g, h += ":", h += m, h += `\r
`}), h
  } function ol(a, h, m) { e: { for (g in m) { var g = !1; break e } g = !0 } g || (m = of(m), typeof a == "string" ? m != null && Cs(m) : he(a, h, m)) } function ge(a) { Oe.call(this), this.headers = new Map, this.L = a || null, this.h = !1, this.g = null, this.D = "", this.o = 0, this.l = "", this.j = this.B = this.v = this.A = !1, this.m = null, this.F = "", this.H = !1 } f(ge, Oe); var bT = /^https?$/i, RT = ["POST", "PUT"]; n = ge.prototype, n.Fa = function (a) { this.H = a }, n.ea = function (a, h, m, g) { if (this.g) throw Error("[goog.net.XhrIo] Object is active with another request=" + this.D + "; newUri=" + a); h = h ? h.toUpperCase() : "GET", this.D = a, this.l = "", this.o = 0, this.A = !1, this.h = !0, this.g = this.L ? this.L.g() : Ud.g(), this.g.onreadystatechange = p(u(this.Ca, this)); try { this.B = !0, this.g.open(h, String(a), !0), this.B = !1 } catch (P) { af(this, P); return } if (a = m || "", m = new Map(this.headers), g) if (Object.getPrototypeOf(g) === Object.prototype) for (var b in g) m.set(b, g[b]); else if (typeof g.keys == "function" && typeof g.get == "function") for (const P of g.keys()) m.set(P, g.get(P)); else throw Error("Unknown input type for opt_headers: " + String(g)); g = Array.from(m.keys()).find(P => P.toLowerCase() == "content-type"), b = o.FormData && a instanceof o.FormData, !(Array.prototype.indexOf.call(RT, h, void 0) >= 0) || g || b || m.set("Content-Type", "application/x-www-form-urlencoded;charset=utf-8"); for (const [P, U] of m) this.g.setRequestHeader(P, U); this.F && (this.g.responseType = this.F), "withCredentials" in this.g && this.g.withCredentials !== this.H && (this.g.withCredentials = this.H); try { this.m && (clearTimeout(this.m), this.m = null), this.v = !0, this.g.send(a), this.v = !1 } catch (P) { af(this, P) } }; function af(a, h) { a.h = !1, a.g && (a.j = !0, a.g.abort(), a.j = !1), a.l = h, a.o = 5, cf(a), ao(a) } function cf(a) { a.A || (a.A = !0, qe(a, "complete"), qe(a, "error")) } n.abort = function (a) { this.g && this.h && (this.h = !1, this.j = !0, this.g.abort(), this.j = !1, this.o = a || 7, qe(this, "complete"), qe(this, "abort"), ao(this)) }, n.N = function () { this.g && (this.h && (this.h = !1, this.j = !0, this.g.abort(), this.j = !1), ao(this, !0)), ge.Z.N.call(this) }, n.Ca = function () { this.u || (this.B || this.v || this.j ? lf(this) : this.Xa()) }, n.Xa = function () { lf(this) }; function lf(a) { if (a.h && typeof i < "u") { if (a.v && Gt(a) == 4) setTimeout(a.Ca.bind(a), 0); else if (qe(a, "readystatechange"), Gt(a) == 4) { a.h = !1; try { const P = a.ca(); e: switch (P) { case 200: case 201: case 202: case 204: case 206: case 304: case 1223: var h = !0; break e; default: h = !1 }var m; if (!(m = h)) { var g; if (g = P === 0) { let U = String(a.D).match(Yd)[1] || null; !U && o.self && o.self.location && (U = o.self.location.protocol.slice(0, -1)), g = !bT.test(U ? U.toLowerCase() : "") } m = g } if (m) qe(a, "complete"), qe(a, "success"); else { a.o = 6; try { var b = Gt(a) > 2 ? a.g.statusText : "" } catch { b = "" } a.l = b + " [" + a.ca() + "]", cf(a) } } finally { ao(a) } } } } function ao(a, h) { if (a.g) { a.m && (clearTimeout(a.m), a.m = null); const m = a.g; a.g = null, h || qe(a, "ready"); try { m.onreadystatechange = null } catch { } } } n.isActive = function () { return !!this.g }; function Gt(a) { return a.g ? a.g.readyState : 0 } n.ca = function () { try { return Gt(this) > 2 ? this.g.status : -1 } catch { return -1 } }, n.la = function () { try { return this.g ? this.g.responseText : "" } catch { return "" } }, n.La = function (a) { if (this.g) { var h = this.g.responseText; return a && h.indexOf(a) == 0 && (h = h.substring(a.length)), oT(h) } }; function uf(a) { try { if (!a.g) return null; if ("response" in a.g) return a.g.response; switch (a.F) { case "": case "text": return a.g.responseText; case "arraybuffer": if ("mozResponseArrayBuffer" in a.g) return a.g.mozResponseArrayBuffer }return null } catch { return null } } function CT(a) {
    const h = {}; a = (a.g && Gt(a) >= 2 && a.g.getAllResponseHeaders() || "").split(`\r
`); for (let g = 0; g < a.length; g++) { if (_(a[g])) continue; var m = dT(a[g]); const b = m[0]; if (m = m[1], typeof m != "string") continue; m = m.trim(); const P = h[b] || []; h[b] = P, P.push(m) } eT(h, function (g) { return g.join(", ") })
  } n.ya = function () { return this.o }, n.Ha = function () { return typeof this.l == "string" ? this.l : String(this.l) }; function Os(a, h, m) { return m && m.internalChannelParams && m.internalChannelParams[a] || h } function hf(a) { this.za = 0, this.i = [], this.j = new Rs, this.ba = this.na = this.J = this.W = this.g = this.wa = this.G = this.H = this.u = this.U = this.o = null, this.Ya = this.V = 0, this.Sa = Os("failFast", !1, a), this.F = this.C = this.v = this.m = this.l = null, this.X = !0, this.xa = this.K = -1, this.Y = this.A = this.D = 0, this.Qa = Os("baseRetryDelayMs", 5e3, a), this.Za = Os("retryDelaySeedMs", 1e4, a), this.Ta = Os("forwardChannelMaxRetries", 2, a), this.va = Os("forwardChannelRequestTimeoutMs", 2e4, a), this.ma = a && a.xmlHttpFactory || void 0, this.Ua = a && a.Rb || void 0, this.Aa = a && a.useFetchStreams || !1, this.O = void 0, this.L = a && a.supportsCrossDomainXhr || !1, this.M = "", this.h = new zd(a && a.concurrentRequestLimit), this.Ba = new AT, this.S = a && a.fastHandshake || !1, this.R = a && a.encodeInitMessageHeaders || !1, this.S && this.R && (this.R = !1), this.Ra = a && a.Pb || !1, a && a.ua && this.j.ua(), a && a.forceLongPolling && (this.X = !1), this.aa = !this.S && this.X && a && a.detectBufferingProxy || !1, this.ia = void 0, a && a.longPollingTimeout && a.longPollingTimeout > 0 && (this.ia = a.longPollingTimeout), this.ta = void 0, this.T = 0, this.P = !1, this.ja = this.B = null } n = hf.prototype, n.ka = 8, n.I = 1, n.connect = function (a, h, m, g) { He(0), this.W = a, this.H = h || {}, m && g !== void 0 && (this.H.OSID = m, this.H.OAID = g), this.F = this.X, this.J = If(this, null, this.W), lo(this) }; function al(a) { if (df(a), a.I == 3) { var h = a.V++, m = ft(a.J); if (he(m, "SID", a.M), he(m, "RID", h), he(m, "TYPE", "terminate"), Fs(a, m), h = new Wt(a, a.j, h), h.M = 2, h.A = io(ft(m)), m = !1, o.navigator && o.navigator.sendBeacon) try { m = o.navigator.sendBeacon(h.A.toString(), "") } catch { } !m && o.Image && (new Image().src = h.A, m = !0), m || (h.g = Tf(h.j, null), h.g.ea(h.A)), h.F = Date.now(), so(h) } Ef(a) } function co(a) { a.g && (ll(a), a.g.cancel(), a.g = null) } function df(a) { co(a), a.v && (o.clearTimeout(a.v), a.v = null), uo(a), a.h.cancel(), a.m && (typeof a.m == "number" && o.clearTimeout(a.m), a.m = null) } function lo(a) { if (!Kd(a.h) && !a.m) { a.m = !0; var h = a.Ea; H || E(), B || (H(), B = !0), T.add(h, a), a.D = 0 } } function PT(a, h) { return Gd(a.h) >= a.h.j - (a.m ? 1 : 0) ? !1 : a.m ? (a.i = h.G.concat(a.i), !0) : a.I == 1 || a.I == 2 || a.D >= (a.Sa ? 0 : a.Ta) ? !1 : (a.m = bs(u(a.Ea, a, h), yf(a, a.D)), a.D++, !0) } n.Ea = function (a) { if (this.m) if (this.m = null, this.I == 1) { if (!a) { this.V = Math.floor(Math.random() * 1e5), a = this.V++; const b = new Wt(this, this.j, a); let P = this.o; if (this.U && (P ? (P = vd(P), Ad(P, this.U)) : P = this.U), this.u !== null || this.R || (b.J = P, P = null), this.S) e: { for (var h = 0, m = 0; m < this.i.length; m++) { t: { var g = this.i[m]; if ("__data__" in g.map && (g = g.map.__data__, typeof g == "string")) { g = g.length; break t } g = void 0 } if (g === void 0) break; if (h += g, h > 4096) { h = m; break e } if (h === 4096 || m === this.i.length - 1) { h = m + 1; break e } } h = 1e3 } else h = 1e3; h = mf(this, b, h), m = ft(this.J), he(m, "RID", a), he(m, "CVER", 22), this.G && he(m, "X-HTTP-Session-Id", this.G), Fs(this, m), P && (this.R ? h = "headers=" + Cs(of(P)) + "&" + h : this.u && ol(m, this.u, P)), rl(this.h, b), this.Ra && he(m, "TYPE", "init"), this.S ? (he(m, "$req", h), he(m, "SID", "null"), b.U = !0, Zc(b, m, null)) : Zc(b, m, h), this.I = 2 } } else this.I == 3 && (a ? ff(this, a) : this.i.length == 0 || Kd(this.h) || ff(this)) }; function ff(a, h) { var m; h ? m = h.l : m = a.V++; const g = ft(a.J); he(g, "SID", a.M), he(g, "RID", m), he(g, "AID", a.K), Fs(a, g), a.u && a.o && ol(g, a.u, a.o), m = new Wt(a, a.j, m, a.D + 1), a.u === null && (m.J = a.o), h && (a.i = h.G.concat(a.i)), h = mf(a, m, 1e3), m.H = Math.round(a.va * .5) + Math.round(a.va * .5 * Math.random()), rl(a.h, m), Zc(m, g, h) } function Fs(a, h) { a.H && jt(a.H, function (m, g) { he(h, g, m) }), a.l && jt({}, function (m, g) { he(h, g, m) }) } function mf(a, h, m) { m = Math.min(a.i.length, m); const g = a.l ? u(a.l.Ka, a.l, a) : null; e: { var b = a.i; let Z = -1; for (; ;) { const be = ["count=" + m]; Z == -1 ? m > 0 ? (Z = b[0].g, be.push("ofs=" + Z)) : Z = 0 : be.push("ofs=" + Z); let ce = !0; for (let Ne = 0; Ne < m; Ne++) { var P = b[Ne].g; const mt = b[Ne].map; if (P -= Z, P < 0) Z = Math.max(0, b[Ne].g - 100), ce = !1; else try { P = "req" + P + "_" || ""; try { var U = mt instanceof Map ? mt : Object.entries(mt); for (const [Dn, Qt] of U) { let Xt = Qt; c(Qt) && (Xt = Gc(Qt)), be.push(P + Dn + "=" + encodeURIComponent(Xt)) } } catch (Dn) { throw be.push(P + "type=" + encodeURIComponent("_badmap")), Dn } } catch { g && g(mt) } } if (ce) { U = be.join("&"); break e } } U = void 0 } return a = a.i.splice(0, m), h.G = a, U } function pf(a) { if (!a.g && !a.v) { a.Y = 1; var h = a.Da; H || E(), B || (H(), B = !0), T.add(h, a), a.A = 0 } } function cl(a) { return a.g || a.v || a.A >= 3 ? !1 : (a.Y++, a.v = bs(u(a.Da, a), yf(a, a.A)), a.A++, !0) } n.Da = function () { if (this.v = null, gf(this), this.aa && !(this.P || this.g == null || this.T <= 0)) { var a = 4 * this.T; this.j.info("BP detection timer enabled: " + a), this.B = bs(u(this.Wa, this), a) } }, n.Wa = function () { this.B && (this.B = null, this.j.info("BP detection timeout reached."), this.j.info("Buffering proxy detected and switch to long-polling!"), this.F = !1, this.P = !0, He(10), co(this), gf(this)) }; function ll(a) { a.B != null && (o.clearTimeout(a.B), a.B = null) } function gf(a) { a.g = new Wt(a, a.j, "rpc", a.Y), a.u === null && (a.g.J = a.o), a.g.P = 0; var h = ft(a.na); he(h, "RID", "rpc"), he(h, "SID", a.M), he(h, "AID", a.K), he(h, "CI", a.F ? "0" : "1"), !a.F && a.ia && he(h, "TO", a.ia), he(h, "TYPE", "xmlhttp"), Fs(a, h), a.u && a.o && ol(h, a.u, a.o), a.O && (a.g.H = a.O); var m = a.g; a = a.ba, m.M = 1, m.A = io(ft(h)), m.u = null, m.R = !0, Hd(m, a) } n.Va = function () { this.C != null && (this.C = null, co(this), cl(this), He(19)) }; function uo(a) { a.C != null && (o.clearTimeout(a.C), a.C = null) } function _f(a, h) { var m = null; if (a.g == h) { uo(a), ll(a), a.g = null; var g = 2 } else if (nl(a.h, h)) m = h.G, Qd(a.h, h), g = 1; else return; if (a.I != 0) { if (h.o) if (g == 1) { m = h.u ? h.u.length : 0, h = Date.now() - h.F; var b = a.D; g = no(), qe(g, new Fd(g, m)), lo(a) } else pf(a); else if (b = h.m, b == 3 || b == 0 && h.X > 0 || !(g == 1 && PT(a, h) || g == 2 && cl(a))) switch (m && m.length > 0 && (h = a.h, h.i = h.i.concat(m)), b) { case 1: Mn(a, 5); break; case 4: Mn(a, 10); break; case 3: Mn(a, 6); break; default: Mn(a, 2) } } } function yf(a, h) { let m = a.Qa + Math.floor(Math.random() * a.Za); return a.isActive() || (m *= 2), m * h } function Mn(a, h) { if (a.j.info("Error code " + h), h == 2) { var m = u(a.bb, a), g = a.Ua; const b = !g; g = new zt(g || "//www.google.com/images/cleardot.gif"), o.location && o.location.protocol == "http" || ks(g, "https"), io(g), b ? vT(g.toString(), m) : ST(g.toString(), m) } else He(2); a.I = 0, a.l && a.l.pa(h), Ef(a), df(a) } n.bb = function (a) { a ? (this.j.info("Successfully pinged google.com"), He(2)) : (this.j.info("Failed to ping google.com"), He(1)) }; function Ef(a) { if (a.I = 0, a.ja = [], a.l) { const h = Xd(a.h); (h.length != 0 || a.i.length != 0) && (R(a.ja, h), R(a.ja, a.i), a.h.i.length = 0, y(a.i), a.i.length = 0), a.l.oa() } } function If(a, h, m) { var g = m instanceof zt ? ft(m) : new zt(m); if (g.g != "") h && (g.g = h + "." + g.g), Ns(g, g.u); else { var b = o.location; g = b.protocol, h = h ? h + "." + b.hostname : b.hostname, b = +b.port; const P = new zt(null); g && ks(P, g), h && (P.g = h), b && Ns(P, b), m && (P.h = m), g = P } return m = a.G, h = a.wa, m && h && he(g, m, h), he(g, "VER", a.ka), Fs(a, g), g } function Tf(a, h, m) { if (h && !a.L) throw Error("Can't create secondary domain capable XhrIo object."); return h = a.Aa && !a.ma ? new ge(new il({ ab: m })) : new ge(a.ma), h.Fa(a.L), h } n.isActive = function () { return !!this.l && this.l.isActive(this) }; function wf() { } n = wf.prototype, n.ra = function () { }, n.qa = function () { }, n.pa = function () { }, n.oa = function () { }, n.isActive = function () { return !0 }, n.Ka = function () { }; function ho() { } ho.prototype.g = function (a, h) { return new Je(a, h) }; function Je(a, h) { Oe.call(this), this.g = new hf(h), this.l = a, this.h = h && h.messageUrlParams || null, a = h && h.messageHeaders || null, h && h.clientProtocolHeaderRequired && (a ? a["X-Client-Protocol"] = "webchannel" : a = { "X-Client-Protocol": "webchannel" }), this.g.o = a, a = h && h.initMessageHeaders || null, h && h.messageContentType && (a ? a["X-WebChannel-Content-Type"] = h.messageContentType : a = { "X-WebChannel-Content-Type": h.messageContentType }), h && h.sa && (a ? a["X-WebChannel-Client-Profile"] = h.sa : a = { "X-WebChannel-Client-Profile": h.sa }), this.g.U = a, (a = h && h.Qb) && !_(a) && (this.g.u = a), this.A = h && h.supportsCrossDomainXhr || !1, this.v = h && h.sendRawJson || !1, (h = h && h.httpSessionIdParam) && !_(h) && (this.g.G = h, a = this.h, a !== null && h in a && (a = this.h, h in a && delete a[h])), this.j = new fr(this) } f(Je, Oe), Je.prototype.m = function () { this.g.l = this.j, this.A && (this.g.L = !0), this.g.connect(this.l, this.h || void 0) }, Je.prototype.close = function () { al(this.g) }, Je.prototype.o = function (a) { var h = this.g; if (typeof a == "string") { var m = {}; m.__data__ = a, a = m } else this.v && (m = {}, m.__data__ = Gc(a), a = m); h.i.push(new pT(h.Ya++, a)), h.I == 3 && lo(h) }, Je.prototype.N = function () { this.g.l = null, delete this.j, al(this.g), delete this.g, Je.Z.N.call(this) }; function vf(a) { Qc.call(this), a.__headers__ && (this.headers = a.__headers__, this.statusCode = a.__status__, delete a.__headers__, delete a.__status__); var h = a.__sm__; if (h) { e: { for (const m in h) { a = m; break e } a = void 0 } (this.i = a) && (a = this.i, h = h !== null && a in h ? h[a] : void 0), this.data = h } else this.data = a } f(vf, Qc); function Sf() { Xc.call(this), this.status = 1 } f(Sf, Xc); function fr(a) { this.g = a } f(fr, wf), fr.prototype.ra = function () { qe(this.g, "a") }, fr.prototype.qa = function (a) { qe(this.g, new vf(a)) }, fr.prototype.pa = function (a) { qe(this.g, new Sf) }, fr.prototype.oa = function () { qe(this.g, "b") }, ho.prototype.createWebChannel = ho.prototype.g, Je.prototype.send = Je.prototype.o, Je.prototype.open = Je.prototype.m, Je.prototype.close = Je.prototype.close, r_ = function () { return new ho }, n_ = function () { return no() }, t_ = Pn, Zl = { jb: 0, mb: 1, nb: 2, Hb: 3, Mb: 4, Jb: 5, Kb: 6, Ib: 7, Gb: 8, Lb: 9, PROXY: 10, NOPROXY: 11, Eb: 12, Ab: 13, Bb: 14, zb: 15, Cb: 16, Db: 17, fb: 18, eb: 19, gb: 20 }, ro.NO_ERROR = 0, ro.TIMEOUT = 8, ro.HTTP_ERROR = 6, Vo = ro, Bd.COMPLETE = "complete", e_ = Bd, xd.EventType = Ss, Ss.OPEN = "a", Ss.CLOSE = "b", Ss.ERROR = "c", Ss.MESSAGE = "d", Oe.prototype.listen = Oe.prototype.J, zs = xd, ge.prototype.listenOnce = ge.prototype.K, ge.prototype.getLastError = ge.prototype.Ha, ge.prototype.getLastErrorCode = ge.prototype.ya, ge.prototype.getStatus = ge.prototype.ca, ge.prototype.getResponseJson = ge.prototype.La, ge.prototype.getResponseText = ge.prototype.la, ge.prototype.send = ge.prototype.ea, ge.prototype.setWithCredentials = ge.prototype.Fa, Zg = ge
}).apply(typeof _o < "u" ? _o : typeof self < "u" ? self : typeof window < "u" ? window : {}); const jf = "@firebase/firestore", Wf = "4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Be { constructor(e) { this.uid = e } isAuthenticated() { return this.uid != null } toKey() { return this.isAuthenticated() ? "uid:" + this.uid : "anonymous-user" } isEqual(e) { return e.uid === this.uid } } Be.UNAUTHENTICATED = new Be(null), Be.GOOGLE_CREDENTIALS = new Be("google-credentials-uid"), Be.FIRST_PARTY = new Be("first-party-uid"), Be.MOCK_USER = new Be("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let fs = "12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yn = new Gv("@firebase/firestore"); function Sr() { return Yn.logLevel } function L(n, ...e) { if (Yn.logLevel <= re.DEBUG) { const t = e.map(nh); Yn.debug(`Firestore (${fs}): ${n}`, ...t) } } function Ee(n, ...e) { if (Yn.logLevel <= re.ERROR) { const t = e.map(nh); Yn.error(`Firestore (${fs}): ${n}`, ...t) } } function Ti(n, ...e) { if (Yn.logLevel <= re.WARN) { const t = e.map(nh); Yn.warn(`Firestore (${fs}): ${n}`, ...t) } } function nh(n) {
  if (typeof n == "string") return n; try {/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function (t) { return JSON.stringify(t) }(n)
  } catch { return n }
}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j(n, e, t) { let r = "Unexpected state"; typeof e == "string" ? r = e : t = e, s_(n, r, t) } function s_(n, e, t) { let r = `FIRESTORE (${fs}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`; if (t !== void 0) try { r += " CONTEXT: " + JSON.stringify(t) } catch { r += " CONTEXT: " + t } throw Ee(r), new Error(r) } function K(n, e, t, r) { let s = "Unexpected state"; typeof t == "string" ? s = t : r = t, n || s_(e, s, r) } function W(n, e) { return n }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const x = { OK: "ok", CANCELLED: "cancelled", UNKNOWN: "unknown", INVALID_ARGUMENT: "invalid-argument", DEADLINE_EXCEEDED: "deadline-exceeded", NOT_FOUND: "not-found", ALREADY_EXISTS: "already-exists", PERMISSION_DENIED: "permission-denied", UNAUTHENTICATED: "unauthenticated", RESOURCE_EXHAUSTED: "resource-exhausted", FAILED_PRECONDITION: "failed-precondition", ABORTED: "aborted", OUT_OF_RANGE: "out-of-range", UNIMPLEMENTED: "unimplemented", INTERNAL: "internal", UNAVAILABLE: "unavailable", DATA_LOSS: "data-loss" }; class q extends Qg { constructor(e, t) { super(e, t), this.code = e, this.message = t, this.toString = () => `${this.name}: [code=${this.code}]: ${this.message}` } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mn { constructor() { this.promise = new Promise((e, t) => { this.resolve = e, this.reject = t }) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qv { constructor(e, t) { this.user = t, this.type = "OAuth", this.headers = new Map, this.headers.set("Authorization", `Bearer ${e}`) } } class Xv { getToken() { return Promise.resolve(null) } invalidateToken() { } start(e, t) { e.enqueueRetryable(() => t(Be.UNAUTHENTICATED)) } shutdown() { } } class Yv { constructor(e) { this.t = e, this.currentUser = Be.UNAUTHENTICATED, this.i = 0, this.forceRefresh = !1, this.auth = null } start(e, t) { K(this.o === void 0, 42304); let r = this.i; const s = l => this.i !== r ? (r = this.i, t(l)) : Promise.resolve(); let i = new mn; this.o = () => { this.i++, this.currentUser = this.u(), i.resolve(), i = new mn, e.enqueueRetryable(() => s(this.currentUser)) }; const o = () => { const l = i; e.enqueueRetryable(async () => { await l.promise, await s(this.currentUser) }) }, c = l => { L("FirebaseAuthCredentialsProvider", "Auth detected"), this.auth = l, this.o && (this.auth.addAuthTokenListener(this.o), o()) }; this.t.onInit(l => c(l)), setTimeout(() => { if (!this.auth) { const l = this.t.getImmediate({ optional: !0 }); l ? c(l) : (L("FirebaseAuthCredentialsProvider", "Auth not yet detected"), i.resolve(), i = new mn) } }, 0), o() } getToken() { const e = this.i, t = this.forceRefresh; return this.forceRefresh = !1, this.auth ? this.auth.getToken(t).then(r => this.i !== e ? (L("FirebaseAuthCredentialsProvider", "getToken aborted due to token change."), this.getToken()) : r ? (K(typeof r.accessToken == "string", 31837, { l: r }), new Qv(r.accessToken, this.currentUser)) : null) : Promise.resolve(null) } invalidateToken() { this.forceRefresh = !0 } shutdown() { this.auth && this.o && this.auth.removeAuthTokenListener(this.o), this.o = void 0 } u() { const e = this.auth && this.auth.getUid(); return K(e === null || typeof e == "string", 2055, { h: e }), new Be(e) } } class Jv { constructor(e, t, r) { this.P = e, this.T = t, this.I = r, this.type = "FirstParty", this.user = Be.FIRST_PARTY, this.A = new Map } R() { return this.I ? this.I() : null } get headers() { this.A.set("X-Goog-AuthUser", this.P); const e = this.R(); return e && this.A.set("Authorization", e), this.T && this.A.set("X-Goog-Iam-Authorization-Token", this.T), this.A } } class Zv { constructor(e, t, r) { this.P = e, this.T = t, this.I = r } getToken() { return Promise.resolve(new Jv(this.P, this.T, this.I)) } start(e, t) { e.enqueueRetryable(() => t(Be.FIRST_PARTY)) } shutdown() { } invalidateToken() { } } class zf { constructor(e) { this.value = e, this.type = "AppCheck", this.headers = new Map, e && e.length > 0 && this.headers.set("x-firebase-appcheck", this.value) } } class eS { constructor(e, t) { this.V = t, this.forceRefresh = !1, this.appCheck = null, this.m = null, this.p = null, ut(e) && e.settings.appCheckToken && (this.p = e.settings.appCheckToken) } start(e, t) { K(this.o === void 0, 3512); const r = i => { i.error != null && L("FirebaseAppCheckTokenProvider", `Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`); const o = i.token !== this.m; return this.m = i.token, L("FirebaseAppCheckTokenProvider", `Received ${o ? "new" : "existing"} token.`), o ? t(i.token) : Promise.resolve() }; this.o = i => { e.enqueueRetryable(() => r(i)) }; const s = i => { L("FirebaseAppCheckTokenProvider", "AppCheck detected"), this.appCheck = i, this.o && this.appCheck.addTokenListener(this.o) }; this.V.onInit(i => s(i)), setTimeout(() => { if (!this.appCheck) { const i = this.V.getImmediate({ optional: !0 }); i ? s(i) : L("FirebaseAppCheckTokenProvider", "AppCheck not yet detected") } }, 0) } getToken() { if (this.p) return Promise.resolve(new zf(this.p)); const e = this.forceRefresh; return this.forceRefresh = !1, this.appCheck ? this.appCheck.getToken(e).then(t => t ? (K(typeof t.token == "string", 44558, { tokenResult: t }), this.m = t.token, new zf(t.token)) : null) : Promise.resolve(null) } invalidateToken() { this.forceRefresh = !0 } shutdown() { this.appCheck && this.o && this.appCheck.removeTokenListener(this.o), this.o = void 0 } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tS(n) { const e = typeof self < "u" && (self.crypto || self.msCrypto), t = new Uint8Array(n); if (e && typeof e.getRandomValues == "function") e.getRandomValues(t); else for (let r = 0; r < n; r++)t[r] = Math.floor(256 * Math.random()); return t }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rh { static newId() { const e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", t = 62 * Math.floor(4.129032258064516); let r = ""; for (; r.length < 20;) { const s = tS(40); for (let i = 0; i < s.length; ++i)r.length < 20 && s[i] < t && (r += e.charAt(s[i] % 62)) } return r } } function Y(n, e) { return n < e ? -1 : n > e ? 1 : 0 } function eu(n, e) { const t = Math.min(n.length, e.length); for (let r = 0; r < t; r++) { const s = n.charAt(r), i = e.charAt(r); if (s !== i) return _l(s) === _l(i) ? Y(s, i) : _l(s) ? 1 : -1 } return Y(n.length, e.length) } const nS = 55296, rS = 57343; function _l(n) { const e = n.charCodeAt(0); return e >= nS && e <= rS } function Wr(n, e, t) { return n.length === e.length && n.every((r, s) => t(r, e[s])) } function i_(n) { return n + "\0" }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kf = "__name__"; class pt { constructor(e, t, r) { t === void 0 ? t = 0 : t > e.length && j(637, { offset: t, range: e.length }), r === void 0 ? r = e.length - t : r > e.length - t && j(1746, { length: r, range: e.length - t }), this.segments = e, this.offset = t, this.len = r } get length() { return this.len } isEqual(e) { return pt.comparator(this, e) === 0 } child(e) { const t = this.segments.slice(this.offset, this.limit()); return e instanceof pt ? e.forEach(r => { t.push(r) }) : t.push(e), this.construct(t) } limit() { return this.offset + this.length } popFirst(e) { return e = e === void 0 ? 1 : e, this.construct(this.segments, this.offset + e, this.length - e) } popLast() { return this.construct(this.segments, this.offset, this.length - 1) } firstSegment() { return this.segments[this.offset] } lastSegment() { return this.get(this.length - 1) } get(e) { return this.segments[this.offset + e] } isEmpty() { return this.length === 0 } isPrefixOf(e) { if (e.length < this.length) return !1; for (let t = 0; t < this.length; t++)if (this.get(t) !== e.get(t)) return !1; return !0 } isImmediateParentOf(e) { if (this.length + 1 !== e.length) return !1; for (let t = 0; t < this.length; t++)if (this.get(t) !== e.get(t)) return !1; return !0 } forEach(e) { for (let t = this.offset, r = this.limit(); t < r; t++)e(this.segments[t]) } toArray() { return this.segments.slice(this.offset, this.limit()) } static comparator(e, t) { const r = Math.min(e.length, t.length); for (let s = 0; s < r; s++) { const i = pt.compareSegments(e.get(s), t.get(s)); if (i !== 0) return i } return Y(e.length, t.length) } static compareSegments(e, t) { const r = pt.isNumericId(e), s = pt.isNumericId(t); return r && !s ? -1 : !r && s ? 1 : r && s ? pt.extractNumericId(e).compare(pt.extractNumericId(t)) : eu(e, t) } static isNumericId(e) { return e.startsWith("__id") && e.endsWith("__") } static extractNumericId(e) { return fn.fromString(e.substring(4, e.length - 2)) } } class ie extends pt { construct(e, t, r) { return new ie(e, t, r) } canonicalString() { return this.toArray().join("/") } toString() { return this.canonicalString() } toUriEncodedString() { return this.toArray().map(encodeURIComponent).join("/") } static fromString(...e) { const t = []; for (const r of e) { if (r.indexOf("//") >= 0) throw new q(x.INVALID_ARGUMENT, `Invalid segment (${r}). Paths must not contain // in them.`); t.push(...r.split("/").filter(s => s.length > 0)) } return new ie(t) } static emptyPath() { return new ie([]) } } const sS = /^[_a-zA-Z][_a-zA-Z0-9]*$/; class pe extends pt { construct(e, t, r) { return new pe(e, t, r) } static isValidIdentifier(e) { return sS.test(e) } canonicalString() { return this.toArray().map(e => (e = e.replace(/\\/g, "\\\\").replace(/`/g, "\\`"), pe.isValidIdentifier(e) || (e = "`" + e + "`"), e)).join(".") } toString() { return this.canonicalString() } isKeyField() { return this.length === 1 && this.get(0) === Kf } static keyField() { return new pe([Kf]) } static fromServerFormat(e) { const t = []; let r = "", s = 0; const i = () => { if (r.length === 0) throw new q(x.INVALID_ARGUMENT, `Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`); t.push(r), r = "" }; let o = !1; for (; s < e.length;) { const c = e[s]; if (c === "\\") { if (s + 1 === e.length) throw new q(x.INVALID_ARGUMENT, "Path has trailing escape character: " + e); const l = e[s + 1]; if (l !== "\\" && l !== "." && l !== "`") throw new q(x.INVALID_ARGUMENT, "Path has invalid escape sequence: " + e); r += l, s += 2 } else c === "`" ? (o = !o, s++) : c !== "." || o ? (r += c, s++) : (i(), s++) } if (i(), o) throw new q(x.INVALID_ARGUMENT, "Unterminated ` in path: " + e); return new pe(t) } static emptyPath() { return new pe([]) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $ { constructor(e) { this.path = e } static fromPath(e) { return new $(ie.fromString(e)) } static fromName(e) { return new $(ie.fromString(e).popFirst(5)) } static empty() { return new $(ie.emptyPath()) } get collectionGroup() { return this.path.popLast().lastSegment() } hasCollectionId(e) { return this.path.length >= 2 && this.path.get(this.path.length - 2) === e } getCollectionGroup() { return this.path.get(this.path.length - 2) } getCollectionPath() { return this.path.popLast() } isEqual(e) { return e !== null && ie.comparator(this.path, e.path) === 0 } toString() { return this.path.toString() } static comparator(e, t) { return ie.comparator(e.path, t.path) } static isDocumentKey(e) { return e.length % 2 == 0 } static fromSegments(e) { return new $(new ie(e.slice())) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function o_(n, e, t) { if (!t) throw new q(x.INVALID_ARGUMENT, `Function ${n}() cannot be called with an empty ${e}.`) } function iS(n, e, t, r) { if (e === !0 && r === !0) throw new q(x.INVALID_ARGUMENT, `${n} and ${t} cannot be used together.`) } function Gf(n) { if (!$.isDocumentKey(n)) throw new q(x.INVALID_ARGUMENT, `Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`) } function Qf(n) { if ($.isDocumentKey(n)) throw new q(x.INVALID_ARGUMENT, `Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`) } function a_(n) { return typeof n == "object" && n !== null && (Object.getPrototypeOf(n) === Object.prototype || Object.getPrototypeOf(n) === null) } function sh(n) { if (n === void 0) return "undefined"; if (n === null) return "null"; if (typeof n == "string") return n.length > 20 && (n = `${n.substring(0, 20)}...`), JSON.stringify(n); if (typeof n == "number" || typeof n == "boolean") return "" + n; if (typeof n == "object") { if (n instanceof Array) return "an array"; { const e = function (r) { return r.constructor ? r.constructor.name : null }(n); return e ? `a custom ${e} object` : "an object" } } return typeof n == "function" ? "a function" : j(12329, { type: typeof n }) } function ti(n, e) { if ("_delegate" in n && (n = n._delegate), !(n instanceof e)) { if (e.name === n.constructor.name) throw new q(x.INVALID_ARGUMENT, "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?"); { const t = sh(n); throw new q(x.INVALID_ARGUMENT, `Expected type '${e.name}', but it was: ${t}`) } } return n }/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Se(n, e) { const t = { typeString: n }; return e && (t.value = e), t } function $i(n, e) { if (!a_(n)) throw new q(x.INVALID_ARGUMENT, "JSON must be an object"); let t; for (const r in e) if (e[r]) { const s = e[r].typeString, i = "value" in e[r] ? { value: e[r].value } : void 0; if (!(r in n)) { t = `JSON missing required field: '${r}'`; break } const o = n[r]; if (s && typeof o !== s) { t = `JSON field '${r}' must be a ${s}.`; break } if (i !== void 0 && o !== i.value) { t = `Expected '${r}' field to equal '${i.value}'`; break } } if (t) throw new q(x.INVALID_ARGUMENT, t); return !0 }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xf = -62135596800, Yf = 1e6; class se { static now() { return se.fromMillis(Date.now()) } static fromDate(e) { return se.fromMillis(e.getTime()) } static fromMillis(e) { const t = Math.floor(e / 1e3), r = Math.floor((e - 1e3 * t) * Yf); return new se(t, r) } constructor(e, t) { if (this.seconds = e, this.nanoseconds = t, t < 0) throw new q(x.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + t); if (t >= 1e9) throw new q(x.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + t); if (e < Xf) throw new q(x.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e); if (e >= 253402300800) throw new q(x.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e) } toDate() { return new Date(this.toMillis()) } toMillis() { return 1e3 * this.seconds + this.nanoseconds / Yf } _compareTo(e) { return this.seconds === e.seconds ? Y(this.nanoseconds, e.nanoseconds) : Y(this.seconds, e.seconds) } isEqual(e) { return e.seconds === this.seconds && e.nanoseconds === this.nanoseconds } toString() { return "Timestamp(seconds=" + this.seconds + ", nanoseconds=" + this.nanoseconds + ")" } toJSON() { return { type: se._jsonSchemaVersion, seconds: this.seconds, nanoseconds: this.nanoseconds } } static fromJSON(e) { if ($i(e, se._jsonSchema)) return new se(e.seconds, e.nanoseconds) } valueOf() { const e = this.seconds - Xf; return String(e).padStart(12, "0") + "." + String(this.nanoseconds).padStart(9, "0") } } se._jsonSchemaVersion = "firestore/timestamp/1.0", se._jsonSchema = { type: Se("string", se._jsonSchemaVersion), seconds: Se("number"), nanoseconds: Se("number") };/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class G { static fromTimestamp(e) { return new G(e) } static min() { return new G(new se(0, 0)) } static max() { return new G(new se(253402300799, 999999999)) } constructor(e) { this.timestamp = e } compareTo(e) { return this.timestamp._compareTo(e.timestamp) } isEqual(e) { return this.timestamp.isEqual(e.timestamp) } toMicroseconds() { return 1e6 * this.timestamp.seconds + this.timestamp.nanoseconds / 1e3 } toString() { return "SnapshotVersion(" + this.timestamp.toString() + ")" } toTimestamp() { return this.timestamp } }/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zr = -1; class aa { constructor(e, t, r, s) { this.indexId = e, this.collectionGroup = t, this.fields = r, this.indexState = s } } function tu(n) { return n.fields.find(e => e.kind === 2) } function Vn(n) { return n.fields.filter(e => e.kind !== 2) } aa.UNKNOWN_ID = -1; class Oo { constructor(e, t) { this.fieldPath = e, this.kind = t } } class wi { constructor(e, t) { this.sequenceNumber = e, this.offset = t } static empty() { return new wi(0, ot.min()) } } function c_(n, e) { const t = n.toTimestamp().seconds, r = n.toTimestamp().nanoseconds + 1, s = G.fromTimestamp(r === 1e9 ? new se(t + 1, 0) : new se(t, r)); return new ot(s, $.empty(), e) } function l_(n) { return new ot(n.readTime, n.key, zr) } class ot { constructor(e, t, r) { this.readTime = e, this.documentKey = t, this.largestBatchId = r } static min() { return new ot(G.min(), $.empty(), zr) } static max() { return new ot(G.max(), $.empty(), zr) } } function ih(n, e) { let t = n.readTime.compareTo(e.readTime); return t !== 0 ? t : (t = $.comparator(n.documentKey, e.documentKey), t !== 0 ? t : Y(n.largestBatchId, e.largestBatchId)) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const u_ = "The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab."; class h_ { constructor() { this.onCommittedListeners = [] } addOnCommittedListener(e) { this.onCommittedListeners.push(e) } raiseOnCommittedEvent() { this.onCommittedListeners.forEach(e => e()) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sn(n) { if (n.code !== x.FAILED_PRECONDITION || n.message !== u_) throw n; L("LocalStore", "Unexpectedly lost primary lease") }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A { constructor(e) { this.nextCallback = null, this.catchCallback = null, this.result = void 0, this.error = void 0, this.isDone = !1, this.callbackAttached = !1, e(t => { this.isDone = !0, this.result = t, this.nextCallback && this.nextCallback(t) }, t => { this.isDone = !0, this.error = t, this.catchCallback && this.catchCallback(t) }) } catch(e) { return this.next(void 0, e) } next(e, t) { return this.callbackAttached && j(59440), this.callbackAttached = !0, this.isDone ? this.error ? this.wrapFailure(t, this.error) : this.wrapSuccess(e, this.result) : new A((r, s) => { this.nextCallback = i => { this.wrapSuccess(e, i).next(r, s) }, this.catchCallback = i => { this.wrapFailure(t, i).next(r, s) } }) } toPromise() { return new Promise((e, t) => { this.next(e, t) }) } wrapUserFunction(e) { try { const t = e(); return t instanceof A ? t : A.resolve(t) } catch (t) { return A.reject(t) } } wrapSuccess(e, t) { return e ? this.wrapUserFunction(() => e(t)) : A.resolve(t) } wrapFailure(e, t) { return e ? this.wrapUserFunction(() => e(t)) : A.reject(t) } static resolve(e) { return new A((t, r) => { t(e) }) } static reject(e) { return new A((t, r) => { r(e) }) } static waitFor(e) { return new A((t, r) => { let s = 0, i = 0, o = !1; e.forEach(c => { ++s, c.next(() => { ++i, o && i === s && t() }, l => r(l)) }), o = !0, i === s && t() }) } static or(e) { let t = A.resolve(!1); for (const r of e) t = t.next(s => s ? A.resolve(s) : r()); return t } static forEach(e, t) { const r = []; return e.forEach((s, i) => { r.push(t.call(this, s, i)) }), this.waitFor(r) } static mapArray(e, t) { return new A((r, s) => { const i = e.length, o = new Array(i); let c = 0; for (let l = 0; l < i; l++) { const u = l; t(e[u]).next(d => { o[u] = d, ++c, c === i && r(o) }, d => s(d)) } }) } static doWhile(e, t) { return new A((r, s) => { const i = () => { e() === !0 ? t().next(() => { i() }, s) : r() }; i() }) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const et = "SimpleDb"; class tc { static open(e, t, r, s) { try { return new tc(t, e.transaction(s, r)) } catch (i) { throw new ni(t, i) } } constructor(e, t) { this.action = e, this.transaction = t, this.aborted = !1, this.S = new mn, this.transaction.oncomplete = () => { this.S.resolve() }, this.transaction.onabort = () => { t.error ? this.S.reject(new ni(e, t.error)) : this.S.resolve() }, this.transaction.onerror = r => { const s = oh(r.target.error); this.S.reject(new ni(e, s)) } } get D() { return this.S.promise } abort(e) { e && this.S.reject(e), this.aborted || (L(et, "Aborting transaction:", e ? e.message : "Client-initiated abort"), this.aborted = !0, this.transaction.abort()) } C() { const e = this.transaction; this.aborted || typeof e.commit != "function" || e.commit() } store(e) { const t = this.transaction.objectStore(e); return new aS(t) } } class pn { static delete(e) { return L(et, "Removing database:", e), Fn(jg().indexedDB.deleteDatabase(e)).toPromise() } static v() { if (!Fv()) return !1; if (pn.F()) return !0; const e = oa(), t = pn.M(e), r = 0 < t && t < 10, s = d_(e), i = 0 < s && s < 4.5; return !(e.indexOf("MSIE ") > 0 || e.indexOf("Trident/") > 0 || e.indexOf("Edge/") > 0 || r || i) } static F() { var e; return typeof process < "u" && ((e = process.__PRIVATE_env) == null ? void 0 : e.__PRIVATE_USE_MOCK_PERSISTENCE) === "YES" } static O(e, t) { return e.store(t) } static M(e) { const t = e.match(/i(?:phone|pad|pod) os ([\d_]+)/i), r = t ? t[1].split("_").slice(0, 2).join(".") : "-1"; return Number(r) } constructor(e, t, r) { this.name = e, this.version = t, this.N = r, this.B = null, pn.M(oa()) === 12.2 && Ee("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.") } async L(e) { return this.db || (L(et, "Opening database:", this.name), this.db = await new Promise((t, r) => { const s = indexedDB.open(this.name, this.version); s.onsuccess = i => { const o = i.target.result; t(o) }, s.onblocked = () => { r(new ni(e, "Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed.")) }, s.onerror = i => { const o = i.target.error; o.name === "VersionError" ? r(new q(x.FAILED_PRECONDITION, "A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")) : o.name === "InvalidStateError" ? r(new q(x.FAILED_PRECONDITION, "Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: " + o)) : r(new ni(e, o)) }, s.onupgradeneeded = i => { L(et, 'Database "' + this.name + '" requires upgrade from version:', i.oldVersion); const o = i.target.result; this.N.k(o, s.transaction, i.oldVersion, this.version).next(() => { L(et, "Database upgrade to version " + this.version + " complete") }) } })), this.q && (this.db.onversionchange = t => this.q(t)), this.db } $(e) { this.q = e, this.db && (this.db.onversionchange = t => e(t)) } async runTransaction(e, t, r, s) { const i = t === "readonly"; let o = 0; for (; ;) { ++o; try { this.db = await this.L(e); const c = tc.open(this.db, e, i ? "readonly" : "readwrite", r), l = s(c).next(u => (c.C(), u)).catch(u => (c.abort(u), A.reject(u))).toPromise(); return l.catch(() => { }), await c.D, l } catch (c) { const l = c, u = l.name !== "FirebaseError" && o < 3; if (L(et, "Transaction failed with error:", l.message, "Retrying:", u), this.close(), !u) return Promise.reject(l) } } } close() { this.db && this.db.close(), this.db = void 0 } } function d_(n) { const e = n.match(/Android ([\d.]+)/i), t = e ? e[1].split(".").slice(0, 2).join(".") : "-1"; return Number(t) } class oS { constructor(e) { this.U = e, this.K = !1, this.W = null } get isDone() { return this.K } get G() { return this.W } set cursor(e) { this.U = e } done() { this.K = !0 } j(e) { this.W = e } delete() { return Fn(this.U.delete()) } } class ni extends q { constructor(e, t) { super(x.UNAVAILABLE, `IndexedDB transaction '${e}' failed: ${t}`), this.name = "IndexedDbTransactionError" } } function An(n) { return n.name === "IndexedDbTransactionError" } class aS { constructor(e) { this.store = e } put(e, t) { let r; return t !== void 0 ? (L(et, "PUT", this.store.name, e, t), r = this.store.put(t, e)) : (L(et, "PUT", this.store.name, "<auto-key>", e), r = this.store.put(e)), Fn(r) } add(e) { return L(et, "ADD", this.store.name, e, e), Fn(this.store.add(e)) } get(e) { return Fn(this.store.get(e)).next(t => (t === void 0 && (t = null), L(et, "GET", this.store.name, e, t), t)) } delete(e) { return L(et, "DELETE", this.store.name, e), Fn(this.store.delete(e)) } count() { return L(et, "COUNT", this.store.name), Fn(this.store.count()) } J(e, t) { const r = this.options(e, t), s = r.index ? this.store.index(r.index) : this.store; if (typeof s.getAll == "function") { const i = s.getAll(r.range); return new A((o, c) => { i.onerror = l => { c(l.target.error) }, i.onsuccess = l => { o(l.target.result) } }) } { const i = this.cursor(r), o = []; return this.H(i, (c, l) => { o.push(l) }).next(() => o) } } Y(e, t) { const r = this.store.getAll(e, t === null ? void 0 : t); return new A((s, i) => { r.onerror = o => { i(o.target.error) }, r.onsuccess = o => { s(o.target.result) } }) } Z(e, t) { L(et, "DELETE ALL", this.store.name); const r = this.options(e, t); r.X = !1; const s = this.cursor(r); return this.H(s, (i, o, c) => c.delete()) } ee(e, t) { let r; t ? r = e : (r = {}, t = e); const s = this.cursor(r); return this.H(s, t) } te(e) { const t = this.cursor({}); return new A((r, s) => { t.onerror = i => { const o = oh(i.target.error); s(o) }, t.onsuccess = i => { const o = i.target.result; o ? e(o.primaryKey, o.value).next(c => { c ? o.continue() : r() }) : r() } }) } H(e, t) { const r = []; return new A((s, i) => { e.onerror = o => { i(o.target.error) }, e.onsuccess = o => { const c = o.target.result; if (!c) return void s(); const l = new oS(c), u = t(c.primaryKey, c.value, l); if (u instanceof A) { const d = u.catch(f => (l.done(), A.reject(f))); r.push(d) } l.isDone ? s() : l.G === null ? c.continue() : c.continue(l.G) } }).next(() => A.waitFor(r)) } options(e, t) { let r; return e !== void 0 && (typeof e == "string" ? r = e : t = e), { index: r, range: t } } cursor(e) { let t = "next"; if (e.reverse && (t = "prev"), e.index) { const r = this.store.index(e.index); return e.X ? r.openKeyCursor(e.range, t) : r.openCursor(e.range, t) } return this.store.openCursor(e.range, t) } } function Fn(n) { return new A((e, t) => { n.onsuccess = r => { const s = r.target.result; e(s) }, n.onerror = r => { const s = oh(r.target.error); t(s) } }) } let Jf = !1; function oh(n) { const e = pn.M(oa()); if (e >= 12.2 && e < 13) { const t = "An internal error was encountered in the Indexed Database server"; if (n.message.indexOf(t) >= 0) { const r = new q("internal", `IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`); return Jf || (Jf = !0, setTimeout(() => { throw r }, 0)), r } } return n } const ri = "IndexBackfiller"; class cS { constructor(e, t) { this.asyncQueue = e, this.ne = t, this.task = null } start() { this.re(15e3) } stop() { this.task && (this.task.cancel(), this.task = null) } get started() { return this.task !== null } re(e) { L(ri, `Scheduled in ${e}ms`), this.task = this.asyncQueue.enqueueAfterDelay("index_backfill", e, async () => { this.task = null; try { const t = await this.ne.ie(); L(ri, `Documents written: ${t}`) } catch (t) { An(t) ? L(ri, "Ignoring IndexedDB error during index backfill: ", t) : await Sn(t) } await this.re(6e4) }) } } class lS { constructor(e, t) { this.localStore = e, this.persistence = t } async ie(e = 50) { return this.persistence.runTransaction("Backfill Indexes", "readwrite-primary", t => this.se(t, e)) } se(e, t) { const r = new Set; let s = t, i = !0; return A.doWhile(() => i === !0 && s > 0, () => this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o => { if (o !== null && !r.has(o)) return L(ri, `Processing collection: ${o}`), this.oe(e, o, s).next(c => { s -= c, r.add(o) }); i = !1 })).next(() => t - s) } oe(e, t, r) { return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e, t).next(s => this.localStore.localDocuments.getNextDocuments(e, t, s, r).next(i => { const o = i.changes; return this.localStore.indexManager.updateIndexEntries(e, o).next(() => this._e(s, i)).next(c => (L(ri, `Updating offset: ${c}`), this.localStore.indexManager.updateCollectionGroup(e, t, c))).next(() => o.size) })) } _e(e, t) { let r = e; return t.changes.forEach((s, i) => { const o = l_(i); ih(o, r) > 0 && (r = o) }), new ot(r.readTime, r.documentKey, Math.max(t.batchId, e.largestBatchId)) } }/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qe { constructor(e, t) { this.previousValue = e, t && (t.sequenceNumberHandler = r => this.ae(r), this.ue = r => t.writeSequenceNumber(r)) } ae(e) { return this.previousValue = Math.max(e, this.previousValue), this.previousValue } next() { const e = ++this.previousValue; return this.ue && this.ue(e), e } } Qe.ce = -1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zn = -1; function nc(n) { return n == null } function vi(n) { return n === 0 && 1 / n == -1 / 0 } function f_(n) { return typeof n == "number" && Number.isInteger(n) && !vi(n) && n <= Number.MAX_SAFE_INTEGER && n >= Number.MIN_SAFE_INTEGER }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ca = ""; function $e(n) { let e = ""; for (let t = 0; t < n.length; t++)e.length > 0 && (e = Zf(e)), e = uS(n.get(t), e); return Zf(e) } function uS(n, e) { let t = e; const r = n.length; for (let s = 0; s < r; s++) { const i = n.charAt(s); switch (i) { case "\0": t += ""; break; case ca: t += ""; break; default: t += i } } return t } function Zf(n) { return n + ca + "" } function yt(n) { const e = n.length; if (K(e >= 2, 64408, { path: n }), e === 2) return K(n.charAt(0) === ca && n.charAt(1) === "", 56145, { path: n }), ie.emptyPath(); const t = e - 2, r = []; let s = ""; for (let i = 0; i < e;) { const o = n.indexOf(ca, i); switch ((o < 0 || o > t) && j(50515, { path: n }), n.charAt(o + 1)) { case "": const c = n.substring(i, o); let l; s.length === 0 ? l = c : (s += c, l = s, s = ""), r.push(l); break; case "": s += n.substring(i, o), s += "\0"; break; case "": s += n.substring(i, o + 1); break; default: j(61167, { path: n }) }i = o + 2 } return new ie(r) }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const On = "remoteDocuments", qi = "owner", mr = "owner", Si = "mutationQueues", hS = "userId", lt = "mutations", em = "batchId", Hn = "userMutationsIndex", tm = ["userId", "batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fo(n, e) { return [n, $e(e)] } function m_(n, e, t) { return [n, $e(e), t] } const dS = {}, Kr = "documentMutations", la = "remoteDocumentsV14", fS = ["prefixPath", "collectionGroup", "readTime", "documentId"], Bo = "documentKeyIndex", mS = ["prefixPath", "collectionGroup", "documentId"], p_ = "collectionGroupIndex", pS = ["collectionGroup", "readTime", "prefixPath", "documentId"], Ai = "remoteDocumentGlobal", nu = "remoteDocumentGlobalKey", Gr = "targets", g_ = "queryTargetsIndex", gS = ["canonicalId", "targetId"], Qr = "targetDocuments", _S = ["targetId", "path"], ah = "documentTargetsIndex", yS = ["path", "targetId"], ua = "targetGlobalKey", Kn = "targetGlobal", bi = "collectionParents", ES = ["collectionId", "parent"], Xr = "clientMetadata", IS = "clientId", rc = "bundles", TS = "bundleId", sc = "namedQueries", wS = "name", ch = "indexConfiguration", vS = "indexId", ru = "collectionGroupIndex", SS = "collectionGroup", si = "indexState", AS = ["indexId", "uid"], __ = "sequenceNumberIndex", bS = ["uid", "sequenceNumber"], ii = "indexEntries", RS = ["indexId", "uid", "arrayValue", "directionalValue", "orderedDocumentKey", "documentKey"], y_ = "documentKeyIndex", CS = ["indexId", "uid", "orderedDocumentKey"], ic = "documentOverlays", PS = ["userId", "collectionPath", "documentId"], su = "collectionPathOverlayIndex", kS = ["userId", "collectionPath", "largestBatchId"], E_ = "collectionGroupOverlayIndex", NS = ["userId", "collectionGroup", "largestBatchId"], lh = "globals", MS = "name", I_ = [Si, lt, Kr, On, Gr, qi, Kn, Qr, Xr, Ai, bi, rc, sc], DS = [...I_, ic], T_ = [Si, lt, Kr, la, Gr, qi, Kn, Qr, Xr, Ai, bi, rc, sc, ic], w_ = T_, uh = [...w_, ch, si, ii], xS = uh, v_ = [...uh, lh], LS = v_;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iu extends h_ { constructor(e, t) { super(), this.le = e, this.currentSequenceNumber = t } } function ke(n, e) { const t = W(n); return pn.O(t.le, e) }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nm(n) { let e = 0; for (const t in n) Object.prototype.hasOwnProperty.call(n, t) && e++; return e } function or(n, e) { for (const t in n) Object.prototype.hasOwnProperty.call(n, t) && e(t, n[t]) } function S_(n) { for (const e in n) if (Object.prototype.hasOwnProperty.call(n, e)) return !1; return !0 }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ue { constructor(e, t) { this.comparator = e, this.root = t || Le.EMPTY } insert(e, t) { return new ue(this.comparator, this.root.insert(e, t, this.comparator).copy(null, null, Le.BLACK, null, null)) } remove(e) { return new ue(this.comparator, this.root.remove(e, this.comparator).copy(null, null, Le.BLACK, null, null)) } get(e) { let t = this.root; for (; !t.isEmpty();) { const r = this.comparator(e, t.key); if (r === 0) return t.value; r < 0 ? t = t.left : r > 0 && (t = t.right) } return null } indexOf(e) { let t = 0, r = this.root; for (; !r.isEmpty();) { const s = this.comparator(e, r.key); if (s === 0) return t + r.left.size; s < 0 ? r = r.left : (t += r.left.size + 1, r = r.right) } return -1 } isEmpty() { return this.root.isEmpty() } get size() { return this.root.size } minKey() { return this.root.minKey() } maxKey() { return this.root.maxKey() } inorderTraversal(e) { return this.root.inorderTraversal(e) } forEach(e) { this.inorderTraversal((t, r) => (e(t, r), !1)) } toString() { const e = []; return this.inorderTraversal((t, r) => (e.push(`${t}:${r}`), !1)), `{${e.join(", ")}}` } reverseTraversal(e) { return this.root.reverseTraversal(e) } getIterator() { return new yo(this.root, null, this.comparator, !1) } getIteratorFrom(e) { return new yo(this.root, e, this.comparator, !1) } getReverseIterator() { return new yo(this.root, null, this.comparator, !0) } getReverseIteratorFrom(e) { return new yo(this.root, e, this.comparator, !0) } } class yo { constructor(e, t, r, s) { this.isReverse = s, this.nodeStack = []; let i = 1; for (; !e.isEmpty();)if (i = t ? r(e.key, t) : 1, t && s && (i *= -1), i < 0) e = this.isReverse ? e.left : e.right; else { if (i === 0) { this.nodeStack.push(e); break } this.nodeStack.push(e), e = this.isReverse ? e.right : e.left } } getNext() { let e = this.nodeStack.pop(); const t = { key: e.key, value: e.value }; if (this.isReverse) for (e = e.left; !e.isEmpty();)this.nodeStack.push(e), e = e.right; else for (e = e.right; !e.isEmpty();)this.nodeStack.push(e), e = e.left; return t } hasNext() { return this.nodeStack.length > 0 } peek() { if (this.nodeStack.length === 0) return null; const e = this.nodeStack[this.nodeStack.length - 1]; return { key: e.key, value: e.value } } } class Le { constructor(e, t, r, s, i) { this.key = e, this.value = t, this.color = r ?? Le.RED, this.left = s ?? Le.EMPTY, this.right = i ?? Le.EMPTY, this.size = this.left.size + 1 + this.right.size } copy(e, t, r, s, i) { return new Le(e ?? this.key, t ?? this.value, r ?? this.color, s ?? this.left, i ?? this.right) } isEmpty() { return !1 } inorderTraversal(e) { return this.left.inorderTraversal(e) || e(this.key, this.value) || this.right.inorderTraversal(e) } reverseTraversal(e) { return this.right.reverseTraversal(e) || e(this.key, this.value) || this.left.reverseTraversal(e) } min() { return this.left.isEmpty() ? this : this.left.min() } minKey() { return this.min().key } maxKey() { return this.right.isEmpty() ? this.key : this.right.maxKey() } insert(e, t, r) { let s = this; const i = r(e, s.key); return s = i < 0 ? s.copy(null, null, null, s.left.insert(e, t, r), null) : i === 0 ? s.copy(null, t, null, null, null) : s.copy(null, null, null, null, s.right.insert(e, t, r)), s.fixUp() } removeMin() { if (this.left.isEmpty()) return Le.EMPTY; let e = this; return e.left.isRed() || e.left.left.isRed() || (e = e.moveRedLeft()), e = e.copy(null, null, null, e.left.removeMin(), null), e.fixUp() } remove(e, t) { let r, s = this; if (t(e, s.key) < 0) s.left.isEmpty() || s.left.isRed() || s.left.left.isRed() || (s = s.moveRedLeft()), s = s.copy(null, null, null, s.left.remove(e, t), null); else { if (s.left.isRed() && (s = s.rotateRight()), s.right.isEmpty() || s.right.isRed() || s.right.left.isRed() || (s = s.moveRedRight()), t(e, s.key) === 0) { if (s.right.isEmpty()) return Le.EMPTY; r = s.right.min(), s = s.copy(r.key, r.value, null, null, s.right.removeMin()) } s = s.copy(null, null, null, null, s.right.remove(e, t)) } return s.fixUp() } isRed() { return this.color } fixUp() { let e = this; return e.right.isRed() && !e.left.isRed() && (e = e.rotateLeft()), e.left.isRed() && e.left.left.isRed() && (e = e.rotateRight()), e.left.isRed() && e.right.isRed() && (e = e.colorFlip()), e } moveRedLeft() { let e = this.colorFlip(); return e.right.left.isRed() && (e = e.copy(null, null, null, null, e.right.rotateRight()), e = e.rotateLeft(), e = e.colorFlip()), e } moveRedRight() { let e = this.colorFlip(); return e.left.left.isRed() && (e = e.rotateRight(), e = e.colorFlip()), e } rotateLeft() { const e = this.copy(null, null, Le.RED, null, this.right.left); return this.right.copy(null, null, this.color, e, null) } rotateRight() { const e = this.copy(null, null, Le.RED, this.left.right, null); return this.left.copy(null, null, this.color, null, e) } colorFlip() { const e = this.left.copy(null, null, !this.left.color, null, null), t = this.right.copy(null, null, !this.right.color, null, null); return this.copy(null, null, !this.color, e, t) } checkMaxDepth() { const e = this.check(); return Math.pow(2, e) <= this.size + 1 } check() { if (this.isRed() && this.left.isRed()) throw j(43730, { key: this.key, value: this.value }); if (this.right.isRed()) throw j(14113, { key: this.key, value: this.value }); const e = this.left.check(); if (e !== this.right.check()) throw j(27949); return e + (this.isRed() ? 0 : 1) } } Le.EMPTY = null, Le.RED = !0, Le.BLACK = !1; Le.EMPTY = new class { constructor() { this.size = 0 } get key() { throw j(57766) } get value() { throw j(16141) } get color() { throw j(16727) } get left() { throw j(29726) } get right() { throw j(36894) } copy(e, t, r, s, i) { return this } insert(e, t, r) { return new Le(e, t) } remove(e, t) { return this } isEmpty() { return !0 } inorderTraversal(e) { return !1 } reverseTraversal(e) { return !1 } minKey() { return null } maxKey() { return null } isRed() { return !1 } checkMaxDepth() { return !0 } check() { return 0 } };/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oe { constructor(e) { this.comparator = e, this.data = new ue(this.comparator) } has(e) { return this.data.get(e) !== null } first() { return this.data.minKey() } last() { return this.data.maxKey() } get size() { return this.data.size } indexOf(e) { return this.data.indexOf(e) } forEach(e) { this.data.inorderTraversal((t, r) => (e(t), !1)) } forEachInRange(e, t) { const r = this.data.getIteratorFrom(e[0]); for (; r.hasNext();) { const s = r.getNext(); if (this.comparator(s.key, e[1]) >= 0) return; t(s.key) } } forEachWhile(e, t) { let r; for (r = t !== void 0 ? this.data.getIteratorFrom(t) : this.data.getIterator(); r.hasNext();)if (!e(r.getNext().key)) return } firstAfterOrEqual(e) { const t = this.data.getIteratorFrom(e); return t.hasNext() ? t.getNext().key : null } getIterator() { return new rm(this.data.getIterator()) } getIteratorFrom(e) { return new rm(this.data.getIteratorFrom(e)) } add(e) { return this.copy(this.data.remove(e).insert(e, !0)) } delete(e) { return this.has(e) ? this.copy(this.data.remove(e)) : this } isEmpty() { return this.data.isEmpty() } unionWith(e) { let t = this; return t.size < e.size && (t = e, e = this), e.forEach(r => { t = t.add(r) }), t } isEqual(e) { if (!(e instanceof oe) || this.size !== e.size) return !1; const t = this.data.getIterator(), r = e.data.getIterator(); for (; t.hasNext();) { const s = t.getNext().key, i = r.getNext().key; if (this.comparator(s, i) !== 0) return !1 } return !0 } toArray() { const e = []; return this.forEach(t => { e.push(t) }), e } toString() { const e = []; return this.forEach(t => e.push(t)), "SortedSet(" + e.toString() + ")" } copy(e) { const t = new oe(this.comparator); return t.data = e, t } } class rm { constructor(e) { this.iter = e } getNext() { return this.iter.getNext().key } hasNext() { return this.iter.hasNext() } } function pr(n) { return n.hasNext() ? n.getNext() : void 0 }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ct { constructor(e) { this.fields = e, e.sort(pe.comparator) } static empty() { return new ct([]) } unionWith(e) { let t = new oe(pe.comparator); for (const r of this.fields) t = t.add(r); for (const r of e) t = t.add(r); return new ct(t.toArray()) } covers(e) { for (const t of this.fields) if (t.isPrefixOf(e)) return !0; return !1 } isEqual(e) { return Wr(this.fields, e.fields, (t, r) => t.isEqual(r)) } }/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A_ extends Error { constructor() { super(...arguments), this.name = "Base64DecodeError" } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Te { constructor(e) { this.binaryString = e } static fromBase64String(e) { const t = function (s) { try { return atob(s) } catch (i) { throw typeof DOMException < "u" && i instanceof DOMException ? new A_("Invalid base64 string: " + i) : i } }(e); return new Te(t) } static fromUint8Array(e) { const t = function (s) { let i = ""; for (let o = 0; o < s.length; ++o)i += String.fromCharCode(s[o]); return i }(e); return new Te(t) } [Symbol.iterator]() { let e = 0; return { next: () => e < this.binaryString.length ? { value: this.binaryString.charCodeAt(e++), done: !1 } : { value: void 0, done: !0 } } } toBase64() { return function (t) { return btoa(t) }(this.binaryString) } toUint8Array() { return function (t) { const r = new Uint8Array(t.length); for (let s = 0; s < t.length; s++)r[s] = t.charCodeAt(s); return r }(this.binaryString) } approximateByteSize() { return 2 * this.binaryString.length } compareTo(e) { return Y(this.binaryString, e.binaryString) } isEqual(e) { return this.binaryString === e.binaryString } } Te.EMPTY_BYTE_STRING = new Te(""); const VS = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/); function Ft(n) { if (K(!!n, 39018), typeof n == "string") { let e = 0; const t = VS.exec(n); if (K(!!t, 46558, { timestamp: n }), t[1]) { let s = t[1]; s = (s + "000000000").substr(0, 9), e = Number(s) } const r = new Date(n); return { seconds: Math.floor(r.getTime() / 1e3), nanos: e } } return { seconds: me(n.seconds), nanos: me(n.nanos) } } function me(n) { return typeof n == "number" ? n : typeof n == "string" ? Number(n) : 0 } function Bt(n) { return typeof n == "string" ? Te.fromBase64String(n) : Te.fromUint8Array(n) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const b_ = "server_timestamp", R_ = "__type__", C_ = "__previous_value__", P_ = "__local_write_time__"; function hh(n) { var t, r; return ((r = (((t = n == null ? void 0 : n.mapValue) == null ? void 0 : t.fields) || {})[R_]) == null ? void 0 : r.stringValue) === b_ } function oc(n) { const e = n.mapValue.fields[C_]; return hh(e) ? oc(e) : e } function Ri(n) { const e = Ft(n.mapValue.fields[P_].timestampValue); return new se(e.seconds, e.nanos) }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OS { constructor(e, t, r, s, i, o, c, l, u, d) { this.databaseId = e, this.appId = t, this.persistenceKey = r, this.host = s, this.ssl = i, this.forceLongPolling = o, this.autoDetectLongPolling = c, this.longPollingOptions = l, this.useFetchStreams = u, this.isUsingEmulator = d } } const ha = "(default)"; class Jn { constructor(e, t) { this.projectId = e, this.database = t || ha } static empty() { return new Jn("", "") } get isDefaultDatabase() { return this.database === ha } isEqual(e) { return e instanceof Jn && e.projectId === this.projectId && e.database === this.database } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dh = "__type__", k_ = "__max__", cn = { mapValue: { fields: { __type__: { stringValue: k_ } } } }, fh = "__vector__", Yr = "value", Uo = { nullValue: "NULL_VALUE" }; function En(n) { return "nullValue" in n ? 0 : "booleanValue" in n ? 1 : "integerValue" in n || "doubleValue" in n ? 2 : "timestampValue" in n ? 3 : "stringValue" in n ? 5 : "bytesValue" in n ? 6 : "referenceValue" in n ? 7 : "geoPointValue" in n ? 8 : "arrayValue" in n ? 9 : "mapValue" in n ? hh(n) ? 4 : N_(n) ? 9007199254740991 : ac(n) ? 10 : 11 : j(28295, { value: n }) } function At(n, e) { if (n === e) return !0; const t = En(n); if (t !== En(e)) return !1; switch (t) { case 0: case 9007199254740991: return !0; case 1: return n.booleanValue === e.booleanValue; case 4: return Ri(n).isEqual(Ri(e)); case 3: return function (s, i) { if (typeof s.timestampValue == "string" && typeof i.timestampValue == "string" && s.timestampValue.length === i.timestampValue.length) return s.timestampValue === i.timestampValue; const o = Ft(s.timestampValue), c = Ft(i.timestampValue); return o.seconds === c.seconds && o.nanos === c.nanos }(n, e); case 5: return n.stringValue === e.stringValue; case 6: return function (s, i) { return Bt(s.bytesValue).isEqual(Bt(i.bytesValue)) }(n, e); case 7: return n.referenceValue === e.referenceValue; case 8: return function (s, i) { return me(s.geoPointValue.latitude) === me(i.geoPointValue.latitude) && me(s.geoPointValue.longitude) === me(i.geoPointValue.longitude) }(n, e); case 2: return function (s, i) { if ("integerValue" in s && "integerValue" in i) return me(s.integerValue) === me(i.integerValue); if ("doubleValue" in s && "doubleValue" in i) { const o = me(s.doubleValue), c = me(i.doubleValue); return o === c ? vi(o) === vi(c) : isNaN(o) && isNaN(c) } return !1 }(n, e); case 9: return Wr(n.arrayValue.values || [], e.arrayValue.values || [], At); case 10: case 11: return function (s, i) { const o = s.mapValue.fields || {}, c = i.mapValue.fields || {}; if (nm(o) !== nm(c)) return !1; for (const l in o) if (o.hasOwnProperty(l) && (c[l] === void 0 || !At(o[l], c[l]))) return !1; return !0 }(n, e); default: return j(52216, { left: n }) } } function Ci(n, e) { return (n.values || []).find(t => At(t, e)) !== void 0 } function In(n, e) { if (n === e) return 0; const t = En(n), r = En(e); if (t !== r) return Y(t, r); switch (t) { case 0: case 9007199254740991: return 0; case 1: return Y(n.booleanValue, e.booleanValue); case 2: return function (i, o) { const c = me(i.integerValue || i.doubleValue), l = me(o.integerValue || o.doubleValue); return c < l ? -1 : c > l ? 1 : c === l ? 0 : isNaN(c) ? isNaN(l) ? 0 : -1 : 1 }(n, e); case 3: return sm(n.timestampValue, e.timestampValue); case 4: return sm(Ri(n), Ri(e)); case 5: return eu(n.stringValue, e.stringValue); case 6: return function (i, o) { const c = Bt(i), l = Bt(o); return c.compareTo(l) }(n.bytesValue, e.bytesValue); case 7: return function (i, o) { const c = i.split("/"), l = o.split("/"); for (let u = 0; u < c.length && u < l.length; u++) { const d = Y(c[u], l[u]); if (d !== 0) return d } return Y(c.length, l.length) }(n.referenceValue, e.referenceValue); case 8: return function (i, o) { const c = Y(me(i.latitude), me(o.latitude)); return c !== 0 ? c : Y(me(i.longitude), me(o.longitude)) }(n.geoPointValue, e.geoPointValue); case 9: return im(n.arrayValue, e.arrayValue); case 10: return function (i, o) { var p, y, R, k; const c = i.fields || {}, l = o.fields || {}, u = (p = c[Yr]) == null ? void 0 : p.arrayValue, d = (y = l[Yr]) == null ? void 0 : y.arrayValue, f = Y(((R = u == null ? void 0 : u.values) == null ? void 0 : R.length) || 0, ((k = d == null ? void 0 : d.values) == null ? void 0 : k.length) || 0); return f !== 0 ? f : im(u, d) }(n.mapValue, e.mapValue); case 11: return function (i, o) { if (i === cn.mapValue && o === cn.mapValue) return 0; if (i === cn.mapValue) return 1; if (o === cn.mapValue) return -1; const c = i.fields || {}, l = Object.keys(c), u = o.fields || {}, d = Object.keys(u); l.sort(), d.sort(); for (let f = 0; f < l.length && f < d.length; ++f) { const p = eu(l[f], d[f]); if (p !== 0) return p; const y = In(c[l[f]], u[d[f]]); if (y !== 0) return y } return Y(l.length, d.length) }(n.mapValue, e.mapValue); default: throw j(23264, { he: t }) } } function sm(n, e) { if (typeof n == "string" && typeof e == "string" && n.length === e.length) return Y(n, e); const t = Ft(n), r = Ft(e), s = Y(t.seconds, r.seconds); return s !== 0 ? s : Y(t.nanos, r.nanos) } function im(n, e) { const t = n.values || [], r = e.values || []; for (let s = 0; s < t.length && s < r.length; ++s) { const i = In(t[s], r[s]); if (i) return i } return Y(t.length, r.length) } function Jr(n) { return ou(n) } function ou(n) { return "nullValue" in n ? "null" : "booleanValue" in n ? "" + n.booleanValue : "integerValue" in n ? "" + n.integerValue : "doubleValue" in n ? "" + n.doubleValue : "timestampValue" in n ? function (t) { const r = Ft(t); return `time(${r.seconds},${r.nanos})` }(n.timestampValue) : "stringValue" in n ? n.stringValue : "bytesValue" in n ? function (t) { return Bt(t).toBase64() }(n.bytesValue) : "referenceValue" in n ? function (t) { return $.fromName(t).toString() }(n.referenceValue) : "geoPointValue" in n ? function (t) { return `geo(${t.latitude},${t.longitude})` }(n.geoPointValue) : "arrayValue" in n ? function (t) { let r = "[", s = !0; for (const i of t.values || []) s ? s = !1 : r += ",", r += ou(i); return r + "]" }(n.arrayValue) : "mapValue" in n ? function (t) { const r = Object.keys(t.fields || {}).sort(); let s = "{", i = !0; for (const o of r) i ? i = !1 : s += ",", s += `${o}:${ou(t.fields[o])}`; return s + "}" }(n.mapValue) : j(61005, { value: n }) } function $o(n) { switch (En(n)) { case 0: case 1: return 4; case 2: return 8; case 3: case 8: return 16; case 4: const e = oc(n); return e ? 16 + $o(e) : 16; case 5: return 2 * n.stringValue.length; case 6: return Bt(n.bytesValue).approximateByteSize(); case 7: return n.referenceValue.length; case 9: return function (r) { return (r.values || []).reduce((s, i) => s + $o(i), 0) }(n.arrayValue); case 10: case 11: return function (r) { let s = 0; return or(r.fields, (i, o) => { s += i.length + $o(o) }), s }(n.mapValue); default: throw j(13486, { value: n }) } } function mh(n, e) { return { referenceValue: `projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}` } } function au(n) { return !!n && "integerValue" in n } function Pi(n) { return !!n && "arrayValue" in n } function om(n) { return !!n && "nullValue" in n } function am(n) { return !!n && "doubleValue" in n && isNaN(Number(n.doubleValue)) } function qo(n) { return !!n && "mapValue" in n } function ac(n) { var t, r; return ((r = (((t = n == null ? void 0 : n.mapValue) == null ? void 0 : t.fields) || {})[dh]) == null ? void 0 : r.stringValue) === fh } function oi(n) { if (n.geoPointValue) return { geoPointValue: { ...n.geoPointValue } }; if (n.timestampValue && typeof n.timestampValue == "object") return { timestampValue: { ...n.timestampValue } }; if (n.mapValue) { const e = { mapValue: { fields: {} } }; return or(n.mapValue.fields, (t, r) => e.mapValue.fields[t] = oi(r)), e } if (n.arrayValue) { const e = { arrayValue: { values: [] } }; for (let t = 0; t < (n.arrayValue.values || []).length; ++t)e.arrayValue.values[t] = oi(n.arrayValue.values[t]); return e } return { ...n } } function N_(n) { return (((n.mapValue || {}).fields || {}).__type__ || {}).stringValue === k_ } const M_ = { mapValue: { fields: { [dh]: { stringValue: fh }, [Yr]: { arrayValue: {} } } } }; function FS(n) { return "nullValue" in n ? Uo : "booleanValue" in n ? { booleanValue: !1 } : "integerValue" in n || "doubleValue" in n ? { doubleValue: NaN } : "timestampValue" in n ? { timestampValue: { seconds: Number.MIN_SAFE_INTEGER } } : "stringValue" in n ? { stringValue: "" } : "bytesValue" in n ? { bytesValue: "" } : "referenceValue" in n ? mh(Jn.empty(), $.empty()) : "geoPointValue" in n ? { geoPointValue: { latitude: -90, longitude: -180 } } : "arrayValue" in n ? { arrayValue: {} } : "mapValue" in n ? ac(n) ? M_ : { mapValue: {} } : j(35942, { value: n }) } function BS(n) { return "nullValue" in n ? { booleanValue: !1 } : "booleanValue" in n ? { doubleValue: NaN } : "integerValue" in n || "doubleValue" in n ? { timestampValue: { seconds: Number.MIN_SAFE_INTEGER } } : "timestampValue" in n ? { stringValue: "" } : "stringValue" in n ? { bytesValue: "" } : "bytesValue" in n ? mh(Jn.empty(), $.empty()) : "referenceValue" in n ? { geoPointValue: { latitude: -90, longitude: -180 } } : "geoPointValue" in n ? { arrayValue: {} } : "arrayValue" in n ? M_ : "mapValue" in n ? ac(n) ? { mapValue: {} } : cn : j(61959, { value: n }) } function cm(n, e) { const t = In(n.value, e.value); return t !== 0 ? t : n.inclusive && !e.inclusive ? -1 : !n.inclusive && e.inclusive ? 1 : 0 } function lm(n, e) { const t = In(n.value, e.value); return t !== 0 ? t : n.inclusive && !e.inclusive ? 1 : !n.inclusive && e.inclusive ? -1 : 0 }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ke { constructor(e) { this.value = e } static empty() { return new Ke({ mapValue: {} }) } field(e) { if (e.isEmpty()) return this.value; { let t = this.value; for (let r = 0; r < e.length - 1; ++r)if (t = (t.mapValue.fields || {})[e.get(r)], !qo(t)) return null; return t = (t.mapValue.fields || {})[e.lastSegment()], t || null } } set(e, t) { this.getFieldsMap(e.popLast())[e.lastSegment()] = oi(t) } setAll(e) { let t = pe.emptyPath(), r = {}, s = []; e.forEach((o, c) => { if (!t.isImmediateParentOf(c)) { const l = this.getFieldsMap(t); this.applyChanges(l, r, s), r = {}, s = [], t = c.popLast() } o ? r[c.lastSegment()] = oi(o) : s.push(c.lastSegment()) }); const i = this.getFieldsMap(t); this.applyChanges(i, r, s) } delete(e) { const t = this.field(e.popLast()); qo(t) && t.mapValue.fields && delete t.mapValue.fields[e.lastSegment()] } isEqual(e) { return At(this.value, e.value) } getFieldsMap(e) { let t = this.value; t.mapValue.fields || (t.mapValue = { fields: {} }); for (let r = 0; r < e.length; ++r) { let s = t.mapValue.fields[e.get(r)]; qo(s) && s.mapValue.fields || (s = { mapValue: { fields: {} } }, t.mapValue.fields[e.get(r)] = s), t = s } return t.mapValue.fields } applyChanges(e, t, r) { or(t, (s, i) => e[s] = i); for (const s of r) delete e[s] } clone() { return new Ke(oi(this.value)) } } function D_(n) { const e = []; return or(n.fields, (t, r) => { const s = new pe([t]); if (qo(r)) { const i = D_(r.mapValue).fields; if (i.length === 0) e.push(s); else for (const o of i) e.push(s.child(o)) } else e.push(s) }), new ct(e) }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ye { constructor(e, t, r, s, i, o, c) { this.key = e, this.documentType = t, this.version = r, this.readTime = s, this.createTime = i, this.data = o, this.documentState = c } static newInvalidDocument(e) { return new ye(e, 0, G.min(), G.min(), G.min(), Ke.empty(), 0) } static newFoundDocument(e, t, r, s) { return new ye(e, 1, t, G.min(), r, s, 0) } static newNoDocument(e, t) { return new ye(e, 2, t, G.min(), G.min(), Ke.empty(), 0) } static newUnknownDocument(e, t) { return new ye(e, 3, t, G.min(), G.min(), Ke.empty(), 2) } convertToFoundDocument(e, t) { return !this.createTime.isEqual(G.min()) || this.documentType !== 2 && this.documentType !== 0 || (this.createTime = e), this.version = e, this.documentType = 1, this.data = t, this.documentState = 0, this } convertToNoDocument(e) { return this.version = e, this.documentType = 2, this.data = Ke.empty(), this.documentState = 0, this } convertToUnknownDocument(e) { return this.version = e, this.documentType = 3, this.data = Ke.empty(), this.documentState = 2, this } setHasCommittedMutations() { return this.documentState = 2, this } setHasLocalMutations() { return this.documentState = 1, this.version = G.min(), this } setReadTime(e) { return this.readTime = e, this } get hasLocalMutations() { return this.documentState === 1 } get hasCommittedMutations() { return this.documentState === 2 } get hasPendingWrites() { return this.hasLocalMutations || this.hasCommittedMutations } isValidDocument() { return this.documentType !== 0 } isFoundDocument() { return this.documentType === 1 } isNoDocument() { return this.documentType === 2 } isUnknownDocument() { return this.documentType === 3 } isEqual(e) { return e instanceof ye && this.key.isEqual(e.key) && this.version.isEqual(e.version) && this.documentType === e.documentType && this.documentState === e.documentState && this.data.isEqual(e.data) } mutableCopy() { return new ye(this.key, this.documentType, this.version, this.readTime, this.createTime, this.data.clone(), this.documentState) } toString() { return `Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})` } }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zr { constructor(e, t) { this.position = e, this.inclusive = t } } function um(n, e, t) { let r = 0; for (let s = 0; s < n.position.length; s++) { const i = e[s], o = n.position[s]; if (i.field.isKeyField() ? r = $.comparator($.fromName(o.referenceValue), t.key) : r = In(o, t.data.field(i.field)), i.dir === "desc" && (r *= -1), r !== 0) break } return r } function hm(n, e) { if (n === null) return e === null; if (e === null || n.inclusive !== e.inclusive || n.position.length !== e.position.length) return !1; for (let t = 0; t < n.position.length; t++)if (!At(n.position[t], e.position[t])) return !1; return !0 }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class da { constructor(e, t = "asc") { this.field = e, this.dir = t } } function US(n, e) { return n.dir === e.dir && n.field.isEqual(e.field) }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x_ { } class te extends x_ { constructor(e, t, r) { super(), this.field = e, this.op = t, this.value = r } static create(e, t, r) { return e.isKeyField() ? t === "in" || t === "not-in" ? this.createKeyFieldInFilter(e, t, r) : new $S(e, t, r) : t === "array-contains" ? new jS(e, r) : t === "in" ? new U_(e, r) : t === "not-in" ? new WS(e, r) : t === "array-contains-any" ? new zS(e, r) : new te(e, t, r) } static createKeyFieldInFilter(e, t, r) { return t === "in" ? new qS(e, r) : new HS(e, r) } matches(e) { const t = e.data.field(this.field); return this.op === "!=" ? t !== null && t.nullValue === void 0 && this.matchesComparison(In(t, this.value)) : t !== null && En(this.value) === En(t) && this.matchesComparison(In(t, this.value)) } matchesComparison(e) { switch (this.op) { case "<": return e < 0; case "<=": return e <= 0; case "==": return e === 0; case "!=": return e !== 0; case ">": return e > 0; case ">=": return e >= 0; default: return j(47266, { operator: this.op }) } } isInequality() { return ["<", "<=", ">", ">=", "!=", "not-in"].indexOf(this.op) >= 0 } getFlattenedFilters() { return [this] } getFilters() { return [this] } } class ae extends x_ { constructor(e, t) { super(), this.filters = e, this.op = t, this.Pe = null } static create(e, t) { return new ae(e, t) } matches(e) { return es(this) ? this.filters.find(t => !t.matches(e)) === void 0 : this.filters.find(t => t.matches(e)) !== void 0 } getFlattenedFilters() { return this.Pe !== null || (this.Pe = this.filters.reduce((e, t) => e.concat(t.getFlattenedFilters()), [])), this.Pe } getFilters() { return Object.assign([], this.filters) } } function es(n) { return n.op === "and" } function cu(n) { return n.op === "or" } function ph(n) { return L_(n) && es(n) } function L_(n) { for (const e of n.filters) if (e instanceof ae) return !1; return !0 } function lu(n) { if (n instanceof te) return n.field.canonicalString() + n.op.toString() + Jr(n.value); if (ph(n)) return n.filters.map(e => lu(e)).join(","); { const e = n.filters.map(t => lu(t)).join(","); return `${n.op}(${e})` } } function V_(n, e) { return n instanceof te ? function (r, s) { return s instanceof te && r.op === s.op && r.field.isEqual(s.field) && At(r.value, s.value) }(n, e) : n instanceof ae ? function (r, s) { return s instanceof ae && r.op === s.op && r.filters.length === s.filters.length ? r.filters.reduce((i, o, c) => i && V_(o, s.filters[c]), !0) : !1 }(n, e) : void j(19439) } function O_(n, e) { const t = n.filters.concat(e); return ae.create(t, n.op) } function F_(n) { return n instanceof te ? function (t) { return `${t.field.canonicalString()} ${t.op} ${Jr(t.value)}` }(n) : n instanceof ae ? function (t) { return t.op.toString() + " {" + t.getFilters().map(F_).join(" ,") + "}" }(n) : "Filter" } class $S extends te { constructor(e, t, r) { super(e, t, r), this.key = $.fromName(r.referenceValue) } matches(e) { const t = $.comparator(e.key, this.key); return this.matchesComparison(t) } } class qS extends te { constructor(e, t) { super(e, "in", t), this.keys = B_("in", t) } matches(e) { return this.keys.some(t => t.isEqual(e.key)) } } class HS extends te { constructor(e, t) { super(e, "not-in", t), this.keys = B_("not-in", t) } matches(e) { return !this.keys.some(t => t.isEqual(e.key)) } } function B_(n, e) { var t; return (((t = e.arrayValue) == null ? void 0 : t.values) || []).map(r => $.fromName(r.referenceValue)) } class jS extends te { constructor(e, t) { super(e, "array-contains", t) } matches(e) { const t = e.data.field(this.field); return Pi(t) && Ci(t.arrayValue, this.value) } } class U_ extends te { constructor(e, t) { super(e, "in", t) } matches(e) { const t = e.data.field(this.field); return t !== null && Ci(this.value.arrayValue, t) } } class WS extends te { constructor(e, t) { super(e, "not-in", t) } matches(e) { if (Ci(this.value.arrayValue, { nullValue: "NULL_VALUE" })) return !1; const t = e.data.field(this.field); return t !== null && t.nullValue === void 0 && !Ci(this.value.arrayValue, t) } } class zS extends te { constructor(e, t) { super(e, "array-contains-any", t) } matches(e) { const t = e.data.field(this.field); return !(!Pi(t) || !t.arrayValue.values) && t.arrayValue.values.some(r => Ci(this.value.arrayValue, r)) } }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KS { constructor(e, t = null, r = [], s = [], i = null, o = null, c = null) { this.path = e, this.collectionGroup = t, this.orderBy = r, this.filters = s, this.limit = i, this.startAt = o, this.endAt = c, this.Te = null } } function uu(n, e = null, t = [], r = [], s = null, i = null, o = null) { return new KS(n, e, t, r, s, i, o) } function Zn(n) { const e = W(n); if (e.Te === null) { let t = e.path.canonicalString(); e.collectionGroup !== null && (t += "|cg:" + e.collectionGroup), t += "|f:", t += e.filters.map(r => lu(r)).join(","), t += "|ob:", t += e.orderBy.map(r => function (i) { return i.field.canonicalString() + i.dir }(r)).join(","), nc(e.limit) || (t += "|l:", t += e.limit), e.startAt && (t += "|lb:", t += e.startAt.inclusive ? "b:" : "a:", t += e.startAt.position.map(r => Jr(r)).join(",")), e.endAt && (t += "|ub:", t += e.endAt.inclusive ? "a:" : "b:", t += e.endAt.position.map(r => Jr(r)).join(",")), e.Te = t } return e.Te } function Hi(n, e) { if (n.limit !== e.limit || n.orderBy.length !== e.orderBy.length) return !1; for (let t = 0; t < n.orderBy.length; t++)if (!US(n.orderBy[t], e.orderBy[t])) return !1; if (n.filters.length !== e.filters.length) return !1; for (let t = 0; t < n.filters.length; t++)if (!V_(n.filters[t], e.filters[t])) return !1; return n.collectionGroup === e.collectionGroup && !!n.path.isEqual(e.path) && !!hm(n.startAt, e.startAt) && hm(n.endAt, e.endAt) } function fa(n) { return $.isDocumentKey(n.path) && n.collectionGroup === null && n.filters.length === 0 } function ma(n, e) { return n.filters.filter(t => t instanceof te && t.field.isEqual(e)) } function dm(n, e, t) { let r = Uo, s = !0; for (const i of ma(n, e)) { let o = Uo, c = !0; switch (i.op) { case "<": case "<=": o = FS(i.value); break; case "==": case "in": case ">=": o = i.value; break; case ">": o = i.value, c = !1; break; case "!=": case "not-in": o = Uo }cm({ value: r, inclusive: s }, { value: o, inclusive: c }) < 0 && (r = o, s = c) } if (t !== null) { for (let i = 0; i < n.orderBy.length; ++i)if (n.orderBy[i].field.isEqual(e)) { const o = t.position[i]; cm({ value: r, inclusive: s }, { value: o, inclusive: t.inclusive }) < 0 && (r = o, s = t.inclusive); break } } return { value: r, inclusive: s } } function fm(n, e, t) { let r = cn, s = !0; for (const i of ma(n, e)) { let o = cn, c = !0; switch (i.op) { case ">=": case ">": o = BS(i.value), c = !1; break; case "==": case "in": case "<=": o = i.value; break; case "<": o = i.value, c = !1; break; case "!=": case "not-in": o = cn }lm({ value: r, inclusive: s }, { value: o, inclusive: c }) > 0 && (r = o, s = c) } if (t !== null) { for (let i = 0; i < n.orderBy.length; ++i)if (n.orderBy[i].field.isEqual(e)) { const o = t.position[i]; lm({ value: r, inclusive: s }, { value: o, inclusive: t.inclusive }) > 0 && (r = o, s = t.inclusive); break } } return { value: r, inclusive: s } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cc { constructor(e, t = null, r = [], s = [], i = null, o = "F", c = null, l = null) { this.path = e, this.collectionGroup = t, this.explicitOrderBy = r, this.filters = s, this.limit = i, this.limitType = o, this.startAt = c, this.endAt = l, this.Ie = null, this.Ee = null, this.de = null, this.startAt, this.endAt } } function $_(n, e, t, r, s, i, o, c) { return new cc(n, e, t, r, s, i, o, c) } function lc(n) { return new cc(n) } function mm(n) { return n.filters.length === 0 && n.limit === null && n.startAt == null && n.endAt == null && (n.explicitOrderBy.length === 0 || n.explicitOrderBy.length === 1 && n.explicitOrderBy[0].field.isKeyField()) } function GS(n) { return n.collectionGroup !== null } function ai(n) { const e = W(n); if (e.Ie === null) { e.Ie = []; const t = new Set; for (const i of e.explicitOrderBy) e.Ie.push(i), t.add(i.field.canonicalString()); const r = e.explicitOrderBy.length > 0 ? e.explicitOrderBy[e.explicitOrderBy.length - 1].dir : "asc"; (function (o) { let c = new oe(pe.comparator); return o.filters.forEach(l => { l.getFlattenedFilters().forEach(u => { u.isInequality() && (c = c.add(u.field)) }) }), c })(e).forEach(i => { t.has(i.canonicalString()) || i.isKeyField() || e.Ie.push(new da(i, r)) }), t.has(pe.keyField().canonicalString()) || e.Ie.push(new da(pe.keyField(), r)) } return e.Ie } function it(n) { const e = W(n); return e.Ee || (e.Ee = QS(e, ai(n))), e.Ee } function QS(n, e) { if (n.limitType === "F") return uu(n.path, n.collectionGroup, e, n.filters, n.limit, n.startAt, n.endAt); { e = e.map(s => { const i = s.dir === "desc" ? "asc" : "desc"; return new da(s.field, i) }); const t = n.endAt ? new Zr(n.endAt.position, n.endAt.inclusive) : null, r = n.startAt ? new Zr(n.startAt.position, n.startAt.inclusive) : null; return uu(n.path, n.collectionGroup, e, n.filters, n.limit, t, r) } } function hu(n, e, t) { return new cc(n.path, n.collectionGroup, n.explicitOrderBy.slice(), n.filters.slice(), e, t, n.startAt, n.endAt) } function uc(n, e) { return Hi(it(n), it(e)) && n.limitType === e.limitType } function q_(n) { return `${Zn(it(n))}|lt:${n.limitType}` } function Ar(n) { return `Query(target=${function (t) { let r = t.path.canonicalString(); return t.collectionGroup !== null && (r += " collectionGroup=" + t.collectionGroup), t.filters.length > 0 && (r += `, filters: [${t.filters.map(s => F_(s)).join(", ")}]`), nc(t.limit) || (r += ", limit: " + t.limit), t.orderBy.length > 0 && (r += `, orderBy: [${t.orderBy.map(s => function (o) { return `${o.field.canonicalString()} (${o.dir})` }(s)).join(", ")}]`), t.startAt && (r += ", startAt: ", r += t.startAt.inclusive ? "b:" : "a:", r += t.startAt.position.map(s => Jr(s)).join(",")), t.endAt && (r += ", endAt: ", r += t.endAt.inclusive ? "a:" : "b:", r += t.endAt.position.map(s => Jr(s)).join(",")), `Target(${r})` }(it(n))}; limitType=${n.limitType})` } function ji(n, e) { return e.isFoundDocument() && function (r, s) { const i = s.key.path; return r.collectionGroup !== null ? s.key.hasCollectionId(r.collectionGroup) && r.path.isPrefixOf(i) : $.isDocumentKey(r.path) ? r.path.isEqual(i) : r.path.isImmediateParentOf(i) }(n, e) && function (r, s) { for (const i of ai(r)) if (!i.field.isKeyField() && s.data.field(i.field) === null) return !1; return !0 }(n, e) && function (r, s) { for (const i of r.filters) if (!i.matches(s)) return !1; return !0 }(n, e) && function (r, s) { return !(r.startAt && !function (o, c, l) { const u = um(o, c, l); return o.inclusive ? u <= 0 : u < 0 }(r.startAt, ai(r), s) || r.endAt && !function (o, c, l) { const u = um(o, c, l); return o.inclusive ? u >= 0 : u > 0 }(r.endAt, ai(r), s)) }(n, e) } function H_(n) { return n.collectionGroup || (n.path.length % 2 == 1 ? n.path.lastSegment() : n.path.get(n.path.length - 2)) } function j_(n) { return (e, t) => { let r = !1; for (const s of ai(n)) { const i = XS(s, e, t); if (i !== 0) return i; r = r || s.field.isKeyField() } return 0 } } function XS(n, e, t) { const r = n.field.isKeyField() ? $.comparator(e.key, t.key) : function (i, o, c) { const l = o.data.field(i), u = c.data.field(i); return l !== null && u !== null ? In(l, u) : j(42886) }(n.field, e, t); switch (n.dir) { case "asc": return r; case "desc": return -1 * r; default: return j(19790, { direction: n.dir }) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ht { constructor(e, t) { this.mapKeyFn = e, this.equalsFn = t, this.inner = {}, this.innerSize = 0 } get(e) { const t = this.mapKeyFn(e), r = this.inner[t]; if (r !== void 0) { for (const [s, i] of r) if (this.equalsFn(s, e)) return i } } has(e) { return this.get(e) !== void 0 } set(e, t) { const r = this.mapKeyFn(e), s = this.inner[r]; if (s === void 0) return this.inner[r] = [[e, t]], void this.innerSize++; for (let i = 0; i < s.length; i++)if (this.equalsFn(s[i][0], e)) return void (s[i] = [e, t]); s.push([e, t]), this.innerSize++ } delete(e) { const t = this.mapKeyFn(e), r = this.inner[t]; if (r === void 0) return !1; for (let s = 0; s < r.length; s++)if (this.equalsFn(r[s][0], e)) return r.length === 1 ? delete this.inner[t] : r.splice(s, 1), this.innerSize--, !0; return !1 } forEach(e) { or(this.inner, (t, r) => { for (const [s, i] of r) e(s, i) }) } isEmpty() { return S_(this.inner) } size() { return this.innerSize } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YS = new ue($.comparator); function tt() { return YS } const W_ = new ue($.comparator); function Ks(...n) { let e = W_; for (const t of n) e = e.insert(t.key, t); return e } function z_(n) { let e = W_; return n.forEach((t, r) => e = e.insert(t, r.overlayedDocument)), e } function Et() { return ci() } function K_() { return ci() } function ci() { return new Ht(n => n.toString(), (n, e) => n.isEqual(e)) } const JS = new ue($.comparator), ZS = new oe($.comparator); function ee(...n) { let e = ZS; for (const t of n) e = e.add(t); return e } const eA = new oe(Y); function gh() { return eA }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _h(n, e) { if (n.useProto3Json) { if (isNaN(e)) return { doubleValue: "NaN" }; if (e === 1 / 0) return { doubleValue: "Infinity" }; if (e === -1 / 0) return { doubleValue: "-Infinity" } } return { doubleValue: vi(e) ? "-0" : e } } function G_(n) { return { integerValue: "" + n } } function tA(n, e) { return f_(e) ? G_(e) : _h(n, e) }/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hc { constructor() { this._ = void 0 } } function nA(n, e, t) { return n instanceof ki ? function (s, i) { const o = { fields: { [R_]: { stringValue: b_ }, [P_]: { timestampValue: { seconds: s.seconds, nanos: s.nanoseconds } } } }; return i && hh(i) && (i = oc(i)), i && (o.fields[C_] = i), { mapValue: o } }(t, e) : n instanceof ts ? X_(n, e) : n instanceof ns ? Y_(n, e) : function (s, i) { const o = Q_(s, i), c = pm(o) + pm(s.Ae); return au(o) && au(s.Ae) ? G_(c) : _h(s.serializer, c) }(n, e) } function rA(n, e, t) { return n instanceof ts ? X_(n, e) : n instanceof ns ? Y_(n, e) : t } function Q_(n, e) { return n instanceof Ni ? function (r) { return au(r) || function (i) { return !!i && "doubleValue" in i }(r) }(e) ? e : { integerValue: 0 } : null } class ki extends hc { } class ts extends hc { constructor(e) { super(), this.elements = e } } function X_(n, e) { const t = J_(e); for (const r of n.elements) t.some(s => At(s, r)) || t.push(r); return { arrayValue: { values: t } } } class ns extends hc { constructor(e) { super(), this.elements = e } } function Y_(n, e) { let t = J_(e); for (const r of n.elements) t = t.filter(s => !At(s, r)); return { arrayValue: { values: t } } } class Ni extends hc { constructor(e, t) { super(), this.serializer = e, this.Ae = t } } function pm(n) { return me(n.integerValue || n.doubleValue) } function J_(n) { return Pi(n) && n.arrayValue.values ? n.arrayValue.values.slice() : [] }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sA { constructor(e, t) { this.field = e, this.transform = t } } function iA(n, e) { return n.field.isEqual(e.field) && function (r, s) { return r instanceof ts && s instanceof ts || r instanceof ns && s instanceof ns ? Wr(r.elements, s.elements, At) : r instanceof Ni && s instanceof Ni ? At(r.Ae, s.Ae) : r instanceof ki && s instanceof ki }(n.transform, e.transform) } class oA { constructor(e, t) { this.version = e, this.transformResults = t } } class nt { constructor(e, t) { this.updateTime = e, this.exists = t } static none() { return new nt } static exists(e) { return new nt(void 0, e) } static updateTime(e) { return new nt(e) } get isNone() { return this.updateTime === void 0 && this.exists === void 0 } isEqual(e) { return this.exists === e.exists && (this.updateTime ? !!e.updateTime && this.updateTime.isEqual(e.updateTime) : !e.updateTime) } } function Ho(n, e) { return n.updateTime !== void 0 ? e.isFoundDocument() && e.version.isEqual(n.updateTime) : n.exists === void 0 || n.exists === e.isFoundDocument() } class dc { } function Z_(n, e) { if (!n.hasLocalMutations || e && e.fields.length === 0) return null; if (e === null) return n.isNoDocument() ? new yh(n.key, nt.none()) : new ms(n.key, n.data, nt.none()); { const t = n.data, r = Ke.empty(); let s = new oe(pe.comparator); for (let i of e.fields) if (!s.has(i)) { let o = t.field(i); o === null && i.length > 1 && (i = i.popLast(), o = t.field(i)), o === null ? r.delete(i) : r.set(i, o), s = s.add(i) } return new bn(n.key, r, new ct(s.toArray()), nt.none()) } } function aA(n, e, t) { n instanceof ms ? function (s, i, o) { const c = s.value.clone(), l = _m(s.fieldTransforms, i, o.transformResults); c.setAll(l), i.convertToFoundDocument(o.version, c).setHasCommittedMutations() }(n, e, t) : n instanceof bn ? function (s, i, o) { if (!Ho(s.precondition, i)) return void i.convertToUnknownDocument(o.version); const c = _m(s.fieldTransforms, i, o.transformResults), l = i.data; l.setAll(ey(s)), l.setAll(c), i.convertToFoundDocument(o.version, l).setHasCommittedMutations() }(n, e, t) : function (s, i, o) { i.convertToNoDocument(o.version).setHasCommittedMutations() }(0, e, t) } function li(n, e, t, r) { return n instanceof ms ? function (i, o, c, l) { if (!Ho(i.precondition, o)) return c; const u = i.value.clone(), d = ym(i.fieldTransforms, l, o); return u.setAll(d), o.convertToFoundDocument(o.version, u).setHasLocalMutations(), null }(n, e, t, r) : n instanceof bn ? function (i, o, c, l) { if (!Ho(i.precondition, o)) return c; const u = ym(i.fieldTransforms, l, o), d = o.data; return d.setAll(ey(i)), d.setAll(u), o.convertToFoundDocument(o.version, d).setHasLocalMutations(), c === null ? null : c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f => f.field)) }(n, e, t, r) : function (i, o, c) { return Ho(i.precondition, o) ? (o.convertToNoDocument(o.version).setHasLocalMutations(), null) : c }(n, e, t) } function cA(n, e) { let t = null; for (const r of n.fieldTransforms) { const s = e.data.field(r.field), i = Q_(r.transform, s || null); i != null && (t === null && (t = Ke.empty()), t.set(r.field, i)) } return t || null } function gm(n, e) { return n.type === e.type && !!n.key.isEqual(e.key) && !!n.precondition.isEqual(e.precondition) && !!function (r, s) { return r === void 0 && s === void 0 || !(!r || !s) && Wr(r, s, (i, o) => iA(i, o)) }(n.fieldTransforms, e.fieldTransforms) && (n.type === 0 ? n.value.isEqual(e.value) : n.type !== 1 || n.data.isEqual(e.data) && n.fieldMask.isEqual(e.fieldMask)) } class ms extends dc { constructor(e, t, r, s = []) { super(), this.key = e, this.value = t, this.precondition = r, this.fieldTransforms = s, this.type = 0 } getFieldMask() { return null } } class bn extends dc { constructor(e, t, r, s, i = []) { super(), this.key = e, this.data = t, this.fieldMask = r, this.precondition = s, this.fieldTransforms = i, this.type = 1 } getFieldMask() { return this.fieldMask } } function ey(n) { const e = new Map; return n.fieldMask.fields.forEach(t => { if (!t.isEmpty()) { const r = n.data.field(t); e.set(t, r) } }), e } function _m(n, e, t) { const r = new Map; K(n.length === t.length, 32656, { Re: t.length, Ve: n.length }); for (let s = 0; s < t.length; s++) { const i = n[s], o = i.transform, c = e.data.field(i.field); r.set(i.field, rA(o, c, t[s])) } return r } function ym(n, e, t) { const r = new Map; for (const s of n) { const i = s.transform, o = t.data.field(s.field); r.set(s.field, nA(i, o, e)) } return r } class yh extends dc { constructor(e, t) { super(), this.key = e, this.precondition = t, this.type = 2, this.fieldTransforms = [] } getFieldMask() { return null } } class ty extends dc { constructor(e, t) { super(), this.key = e, this.precondition = t, this.type = 3, this.fieldTransforms = [] } getFieldMask() { return null } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eh { constructor(e, t, r, s) { this.batchId = e, this.localWriteTime = t, this.baseMutations = r, this.mutations = s } applyToRemoteDocument(e, t) { const r = t.mutationResults; for (let s = 0; s < this.mutations.length; s++) { const i = this.mutations[s]; i.key.isEqual(e.key) && aA(i, e, r[s]) } } applyToLocalView(e, t) { for (const r of this.baseMutations) r.key.isEqual(e.key) && (t = li(r, e, t, this.localWriteTime)); for (const r of this.mutations) r.key.isEqual(e.key) && (t = li(r, e, t, this.localWriteTime)); return t } applyToLocalDocumentSet(e, t) { const r = K_(); return this.mutations.forEach(s => { const i = e.get(s.key), o = i.overlayedDocument; let c = this.applyToLocalView(o, i.mutatedFields); c = t.has(s.key) ? null : c; const l = Z_(o, c); l !== null && r.set(s.key, l), o.isValidDocument() || o.convertToNoDocument(G.min()) }), r } keys() { return this.mutations.reduce((e, t) => e.add(t.key), ee()) } isEqual(e) { return this.batchId === e.batchId && Wr(this.mutations, e.mutations, (t, r) => gm(t, r)) && Wr(this.baseMutations, e.baseMutations, (t, r) => gm(t, r)) } } class Ih { constructor(e, t, r, s) { this.batch = e, this.commitVersion = t, this.mutationResults = r, this.docVersions = s } static from(e, t, r) { K(e.mutations.length === r.length, 58842, { me: e.mutations.length, fe: r.length }); let s = function () { return JS }(); const i = e.mutations; for (let o = 0; o < i.length; o++)s = s.insert(i[o].key, r[o].version); return new Ih(e, t, r, s) } }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Th {
  constructor(e, t) { this.largestBatchId = e, this.mutation = t } getKey() { return this.mutation.key } isEqual(e) { return e !== null && this.mutation === e.mutation } toString() {
    return `Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}
}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lA { constructor(e, t) { this.count = e, this.unchangedNames = t } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ve, ne; function uA(n) { switch (n) { case x.OK: return j(64938); case x.CANCELLED: case x.UNKNOWN: case x.DEADLINE_EXCEEDED: case x.RESOURCE_EXHAUSTED: case x.INTERNAL: case x.UNAVAILABLE: case x.UNAUTHENTICATED: return !1; case x.INVALID_ARGUMENT: case x.NOT_FOUND: case x.ALREADY_EXISTS: case x.PERMISSION_DENIED: case x.FAILED_PRECONDITION: case x.ABORTED: case x.OUT_OF_RANGE: case x.UNIMPLEMENTED: case x.DATA_LOSS: return !0; default: return j(15467, { code: n }) } } function ny(n) { if (n === void 0) return Ee("GRPC error has no .code"), x.UNKNOWN; switch (n) { case ve.OK: return x.OK; case ve.CANCELLED: return x.CANCELLED; case ve.UNKNOWN: return x.UNKNOWN; case ve.DEADLINE_EXCEEDED: return x.DEADLINE_EXCEEDED; case ve.RESOURCE_EXHAUSTED: return x.RESOURCE_EXHAUSTED; case ve.INTERNAL: return x.INTERNAL; case ve.UNAVAILABLE: return x.UNAVAILABLE; case ve.UNAUTHENTICATED: return x.UNAUTHENTICATED; case ve.INVALID_ARGUMENT: return x.INVALID_ARGUMENT; case ve.NOT_FOUND: return x.NOT_FOUND; case ve.ALREADY_EXISTS: return x.ALREADY_EXISTS; case ve.PERMISSION_DENIED: return x.PERMISSION_DENIED; case ve.FAILED_PRECONDITION: return x.FAILED_PRECONDITION; case ve.ABORTED: return x.ABORTED; case ve.OUT_OF_RANGE: return x.OUT_OF_RANGE; case ve.UNIMPLEMENTED: return x.UNIMPLEMENTED; case ve.DATA_LOSS: return x.DATA_LOSS; default: return j(39323, { code: n }) } } (ne = ve || (ve = {}))[ne.OK = 0] = "OK", ne[ne.CANCELLED = 1] = "CANCELLED", ne[ne.UNKNOWN = 2] = "UNKNOWN", ne[ne.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", ne[ne.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", ne[ne.NOT_FOUND = 5] = "NOT_FOUND", ne[ne.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", ne[ne.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", ne[ne.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", ne[ne.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", ne[ne.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", ne[ne.ABORTED = 10] = "ABORTED", ne[ne.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", ne[ne.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", ne[ne.INTERNAL = 13] = "INTERNAL", ne[ne.UNAVAILABLE = 14] = "UNAVAILABLE", ne[ne.DATA_LOSS = 15] = "DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hA() { return new TextEncoder }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dA = new fn([4294967295, 4294967295], 0); function Em(n) { const e = hA().encode(n), t = new Jg; return t.update(e), new Uint8Array(t.digest()) } function Im(n) { const e = new DataView(n.buffer), t = e.getUint32(0, !0), r = e.getUint32(4, !0), s = e.getUint32(8, !0), i = e.getUint32(12, !0); return [new fn([t, r], 0), new fn([s, i], 0)] } class wh { constructor(e, t, r) { if (this.bitmap = e, this.padding = t, this.hashCount = r, t < 0 || t >= 8) throw new Gs(`Invalid padding: ${t}`); if (r < 0) throw new Gs(`Invalid hash count: ${r}`); if (e.length > 0 && this.hashCount === 0) throw new Gs(`Invalid hash count: ${r}`); if (e.length === 0 && t !== 0) throw new Gs(`Invalid padding when bitmap length is 0: ${t}`); this.ge = 8 * e.length - t, this.pe = fn.fromNumber(this.ge) } ye(e, t, r) { let s = e.add(t.multiply(fn.fromNumber(r))); return s.compare(dA) === 1 && (s = new fn([s.getBits(0), s.getBits(1)], 0)), s.modulo(this.pe).toNumber() } we(e) { return !!(this.bitmap[Math.floor(e / 8)] & 1 << e % 8) } mightContain(e) { if (this.ge === 0) return !1; const t = Em(e), [r, s] = Im(t); for (let i = 0; i < this.hashCount; i++) { const o = this.ye(r, s, i); if (!this.we(o)) return !1 } return !0 } static create(e, t, r) { const s = e % 8 == 0 ? 0 : 8 - e % 8, i = new Uint8Array(Math.ceil(e / 8)), o = new wh(i, s, t); return r.forEach(c => o.insert(c)), o } insert(e) { if (this.ge === 0) return; const t = Em(e), [r, s] = Im(t); for (let i = 0; i < this.hashCount; i++) { const o = this.ye(r, s, i); this.Se(o) } } Se(e) { const t = Math.floor(e / 8), r = e % 8; this.bitmap[t] |= 1 << r } } class Gs extends Error { constructor() { super(...arguments), this.name = "BloomFilterError" } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wi { constructor(e, t, r, s, i) { this.snapshotVersion = e, this.targetChanges = t, this.targetMismatches = r, this.documentUpdates = s, this.resolvedLimboDocuments = i } static createSynthesizedRemoteEventForCurrentChange(e, t, r) { const s = new Map; return s.set(e, zi.createSynthesizedTargetChangeForCurrentChange(e, t, r)), new Wi(G.min(), s, new ue(Y), tt(), ee()) } } class zi { constructor(e, t, r, s, i) { this.resumeToken = e, this.current = t, this.addedDocuments = r, this.modifiedDocuments = s, this.removedDocuments = i } static createSynthesizedTargetChangeForCurrentChange(e, t, r) { return new zi(r, t, ee(), ee(), ee()) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jo { constructor(e, t, r, s) { this.be = e, this.removedTargetIds = t, this.key = r, this.De = s } } class ry { constructor(e, t) { this.targetId = e, this.Ce = t } } class sy { constructor(e, t, r = Te.EMPTY_BYTE_STRING, s = null) { this.state = e, this.targetIds = t, this.resumeToken = r, this.cause = s } } class Tm { constructor() { this.ve = 0, this.Fe = wm(), this.Me = Te.EMPTY_BYTE_STRING, this.xe = !1, this.Oe = !0 } get current() { return this.xe } get resumeToken() { return this.Me } get Ne() { return this.ve !== 0 } get Be() { return this.Oe } Le(e) { e.approximateByteSize() > 0 && (this.Oe = !0, this.Me = e) } ke() { let e = ee(), t = ee(), r = ee(); return this.Fe.forEach((s, i) => { switch (i) { case 0: e = e.add(s); break; case 2: t = t.add(s); break; case 1: r = r.add(s); break; default: j(38017, { changeType: i }) } }), new zi(this.Me, this.xe, e, t, r) } qe() { this.Oe = !1, this.Fe = wm() } Qe(e, t) { this.Oe = !0, this.Fe = this.Fe.insert(e, t) } $e(e) { this.Oe = !0, this.Fe = this.Fe.remove(e) } Ue() { this.ve += 1 } Ke() { this.ve -= 1, K(this.ve >= 0, 3241, { ve: this.ve }) } We() { this.Oe = !0, this.xe = !0 } } class fA { constructor(e) { this.Ge = e, this.ze = new Map, this.je = tt(), this.Je = Eo(), this.He = Eo(), this.Ye = new ue(Y) } Ze(e) { for (const t of e.be) e.De && e.De.isFoundDocument() ? this.Xe(t, e.De) : this.et(t, e.key, e.De); for (const t of e.removedTargetIds) this.et(t, e.key, e.De) } tt(e) { this.forEachTarget(e, t => { const r = this.nt(t); switch (e.state) { case 0: this.rt(t) && r.Le(e.resumeToken); break; case 1: r.Ke(), r.Ne || r.qe(), r.Le(e.resumeToken); break; case 2: r.Ke(), r.Ne || this.removeTarget(t); break; case 3: this.rt(t) && (r.We(), r.Le(e.resumeToken)); break; case 4: this.rt(t) && (this.it(t), r.Le(e.resumeToken)); break; default: j(56790, { state: e.state }) } }) } forEachTarget(e, t) { e.targetIds.length > 0 ? e.targetIds.forEach(t) : this.ze.forEach((r, s) => { this.rt(s) && t(s) }) } st(e) { const t = e.targetId, r = e.Ce.count, s = this.ot(t); if (s) { const i = s.target; if (fa(i)) if (r === 0) { const o = new $(i.path); this.et(t, o, ye.newNoDocument(o, G.min())) } else K(r === 1, 20013, { expectedCount: r }); else { const o = this._t(t); if (o !== r) { const c = this.ut(e), l = c ? this.ct(c, e, o) : 1; if (l !== 0) { this.it(t); const u = l === 2 ? "TargetPurposeExistenceFilterMismatchBloom" : "TargetPurposeExistenceFilterMismatch"; this.Ye = this.Ye.insert(t, u) } } } } } ut(e) { const t = e.Ce.unchangedNames; if (!t || !t.bits) return null; const { bits: { bitmap: r = "", padding: s = 0 }, hashCount: i = 0 } = t; let o, c; try { o = Bt(r).toUint8Array() } catch (l) { if (l instanceof A_) return Ti("Decoding the base64 bloom filter in existence filter failed (" + l.message + "); ignoring the bloom filter and falling back to full re-query."), null; throw l } try { c = new wh(o, s, i) } catch (l) { return Ti(l instanceof Gs ? "BloomFilter error: " : "Applying bloom filter failed: ", l), null } return c.ge === 0 ? null : c } ct(e, t, r) { return t.Ce.count === r - this.Pt(e, t.targetId) ? 0 : 2 } Pt(e, t) { const r = this.Ge.getRemoteKeysForTarget(t); let s = 0; return r.forEach(i => { const o = this.Ge.ht(), c = `projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`; e.mightContain(c) || (this.et(t, i, null), s++) }), s } Tt(e) { const t = new Map; this.ze.forEach((i, o) => { const c = this.ot(o); if (c) { if (i.current && fa(c.target)) { const l = new $(c.target.path); this.It(l).has(o) || this.Et(o, l) || this.et(o, l, ye.newNoDocument(l, e)) } i.Be && (t.set(o, i.ke()), i.qe()) } }); let r = ee(); this.He.forEach((i, o) => { let c = !0; o.forEachWhile(l => { const u = this.ot(l); return !u || u.purpose === "TargetPurposeLimboResolution" || (c = !1, !1) }), c && (r = r.add(i)) }), this.je.forEach((i, o) => o.setReadTime(e)); const s = new Wi(e, t, this.Ye, this.je, r); return this.je = tt(), this.Je = Eo(), this.He = Eo(), this.Ye = new ue(Y), s } Xe(e, t) { if (!this.rt(e)) return; const r = this.Et(e, t.key) ? 2 : 0; this.nt(e).Qe(t.key, r), this.je = this.je.insert(t.key, t), this.Je = this.Je.insert(t.key, this.It(t.key).add(e)), this.He = this.He.insert(t.key, this.dt(t.key).add(e)) } et(e, t, r) { if (!this.rt(e)) return; const s = this.nt(e); this.Et(e, t) ? s.Qe(t, 1) : s.$e(t), this.He = this.He.insert(t, this.dt(t).delete(e)), this.He = this.He.insert(t, this.dt(t).add(e)), r && (this.je = this.je.insert(t, r)) } removeTarget(e) { this.ze.delete(e) } _t(e) { const t = this.nt(e).ke(); return this.Ge.getRemoteKeysForTarget(e).size + t.addedDocuments.size - t.removedDocuments.size } Ue(e) { this.nt(e).Ue() } nt(e) { let t = this.ze.get(e); return t || (t = new Tm, this.ze.set(e, t)), t } dt(e) { let t = this.He.get(e); return t || (t = new oe(Y), this.He = this.He.insert(e, t)), t } It(e) { let t = this.Je.get(e); return t || (t = new oe(Y), this.Je = this.Je.insert(e, t)), t } rt(e) { const t = this.ot(e) !== null; return t || L("WatchChangeAggregator", "Detected inactive target", e), t } ot(e) { const t = this.ze.get(e); return t && t.Ne ? null : this.Ge.At(e) } it(e) { this.ze.set(e, new Tm), this.Ge.getRemoteKeysForTarget(e).forEach(t => { this.et(e, t, null) }) } Et(e, t) { return this.Ge.getRemoteKeysForTarget(e).has(t) } } function Eo() { return new ue($.comparator) } function wm() { return new ue($.comparator) } const mA = { asc: "ASCENDING", desc: "DESCENDING" }, pA = { "<": "LESS_THAN", "<=": "LESS_THAN_OR_EQUAL", ">": "GREATER_THAN", ">=": "GREATER_THAN_OR_EQUAL", "==": "EQUAL", "!=": "NOT_EQUAL", "array-contains": "ARRAY_CONTAINS", in: "IN", "not-in": "NOT_IN", "array-contains-any": "ARRAY_CONTAINS_ANY" }, gA = { and: "AND", or: "OR" }; class _A { constructor(e, t) { this.databaseId = e, this.useProto3Json = t } } function du(n, e) { return n.useProto3Json || nc(e) ? e : { value: e } } function rs(n, e) { return n.useProto3Json ? `${new Date(1e3 * e.seconds).toISOString().replace(/\.\d*/, "").replace("Z", "")}.${("000000000" + e.nanoseconds).slice(-9)}Z` : { seconds: "" + e.seconds, nanos: e.nanoseconds } } function iy(n, e) { return n.useProto3Json ? e.toBase64() : e.toUint8Array() } function yA(n, e) { return rs(n, e.toTimestamp()) } function We(n) { return K(!!n, 49232), G.fromTimestamp(function (t) { const r = Ft(t); return new se(r.seconds, r.nanos) }(n)) } function vh(n, e) { return fu(n, e).canonicalString() } function fu(n, e) { const t = function (s) { return new ie(["projects", s.projectId, "databases", s.database]) }(n).child("documents"); return e === void 0 ? t : t.child(e) } function oy(n) { const e = ie.fromString(n); return K(py(e), 10190, { key: e.toString() }), e } function pa(n, e) { return vh(n.databaseId, e.path) } function Gn(n, e) { const t = oy(e); if (t.get(1) !== n.databaseId.projectId) throw new q(x.INVALID_ARGUMENT, "Tried to deserialize key from different project: " + t.get(1) + " vs " + n.databaseId.projectId); if (t.get(3) !== n.databaseId.database) throw new q(x.INVALID_ARGUMENT, "Tried to deserialize key from different database: " + t.get(3) + " vs " + n.databaseId.database); return new $(ly(t)) } function ay(n, e) { return vh(n.databaseId, e) } function cy(n) { const e = oy(n); return e.length === 4 ? ie.emptyPath() : ly(e) } function mu(n) { return new ie(["projects", n.databaseId.projectId, "databases", n.databaseId.database]).canonicalString() } function ly(n) { return K(n.length > 4 && n.get(4) === "documents", 29091, { key: n.toString() }), n.popFirst(5) } function vm(n, e, t) { return { name: pa(n, e), fields: t.value.mapValue.fields } } function EA(n, e, t) { const r = Gn(n, e.name), s = We(e.updateTime), i = e.createTime ? We(e.createTime) : G.min(), o = new Ke({ mapValue: { fields: e.fields } }), c = ye.newFoundDocument(r, s, i, o); return t && c.setHasCommittedMutations(), t ? c.setHasCommittedMutations() : c } function IA(n, e) { let t; if ("targetChange" in e) { e.targetChange; const r = function (u) { return u === "NO_CHANGE" ? 0 : u === "ADD" ? 1 : u === "REMOVE" ? 2 : u === "CURRENT" ? 3 : u === "RESET" ? 4 : j(39313, { state: u }) }(e.targetChange.targetChangeType || "NO_CHANGE"), s = e.targetChange.targetIds || [], i = function (u, d) { return u.useProto3Json ? (K(d === void 0 || typeof d == "string", 58123), Te.fromBase64String(d || "")) : (K(d === void 0 || d instanceof Buffer || d instanceof Uint8Array, 16193), Te.fromUint8Array(d || new Uint8Array)) }(n, e.targetChange.resumeToken), o = e.targetChange.cause, c = o && function (u) { const d = u.code === void 0 ? x.UNKNOWN : ny(u.code); return new q(d, u.message || "") }(o); t = new sy(r, s, i, c || null) } else if ("documentChange" in e) { e.documentChange; const r = e.documentChange; r.document, r.document.name, r.document.updateTime; const s = Gn(n, r.document.name), i = We(r.document.updateTime), o = r.document.createTime ? We(r.document.createTime) : G.min(), c = new Ke({ mapValue: { fields: r.document.fields } }), l = ye.newFoundDocument(s, i, o, c), u = r.targetIds || [], d = r.removedTargetIds || []; t = new jo(u, d, l.key, l) } else if ("documentDelete" in e) { e.documentDelete; const r = e.documentDelete; r.document; const s = Gn(n, r.document), i = r.readTime ? We(r.readTime) : G.min(), o = ye.newNoDocument(s, i), c = r.removedTargetIds || []; t = new jo([], c, o.key, o) } else if ("documentRemove" in e) { e.documentRemove; const r = e.documentRemove; r.document; const s = Gn(n, r.document), i = r.removedTargetIds || []; t = new jo([], i, s, null) } else { if (!("filter" in e)) return j(11601, { Rt: e }); { e.filter; const r = e.filter; r.targetId; const { count: s = 0, unchangedNames: i } = r, o = new lA(s, i), c = r.targetId; t = new ry(c, o) } } return t } function ga(n, e) { let t; if (e instanceof ms) t = { update: vm(n, e.key, e.value) }; else if (e instanceof yh) t = { delete: pa(n, e.key) }; else if (e instanceof bn) t = { update: vm(n, e.key, e.data), updateMask: bA(e.fieldMask) }; else { if (!(e instanceof ty)) return j(16599, { Vt: e.type }); t = { verify: pa(n, e.key) } } return e.fieldTransforms.length > 0 && (t.updateTransforms = e.fieldTransforms.map(r => function (i, o) { const c = o.transform; if (c instanceof ki) return { fieldPath: o.field.canonicalString(), setToServerValue: "REQUEST_TIME" }; if (c instanceof ts) return { fieldPath: o.field.canonicalString(), appendMissingElements: { values: c.elements } }; if (c instanceof ns) return { fieldPath: o.field.canonicalString(), removeAllFromArray: { values: c.elements } }; if (c instanceof Ni) return { fieldPath: o.field.canonicalString(), increment: c.Ae }; throw j(20930, { transform: o.transform }) }(0, r))), e.precondition.isNone || (t.currentDocument = function (s, i) { return i.updateTime !== void 0 ? { updateTime: yA(s, i.updateTime) } : i.exists !== void 0 ? { exists: i.exists } : j(27497) }(n, e.precondition)), t } function pu(n, e) { const t = e.currentDocument ? function (i) { return i.updateTime !== void 0 ? nt.updateTime(We(i.updateTime)) : i.exists !== void 0 ? nt.exists(i.exists) : nt.none() }(e.currentDocument) : nt.none(), r = e.updateTransforms ? e.updateTransforms.map(s => function (o, c) { let l = null; if ("setToServerValue" in c) K(c.setToServerValue === "REQUEST_TIME", 16630, { proto: c }), l = new ki; else if ("appendMissingElements" in c) { const d = c.appendMissingElements.values || []; l = new ts(d) } else if ("removeAllFromArray" in c) { const d = c.removeAllFromArray.values || []; l = new ns(d) } else "increment" in c ? l = new Ni(o, c.increment) : j(16584, { proto: c }); const u = pe.fromServerFormat(c.fieldPath); return new sA(u, l) }(n, s)) : []; if (e.update) { e.update.name; const s = Gn(n, e.update.name), i = new Ke({ mapValue: { fields: e.update.fields } }); if (e.updateMask) { const o = function (l) { const u = l.fieldPaths || []; return new ct(u.map(d => pe.fromServerFormat(d))) }(e.updateMask); return new bn(s, i, o, t, r) } return new ms(s, i, t, r) } if (e.delete) { const s = Gn(n, e.delete); return new yh(s, t) } if (e.verify) { const s = Gn(n, e.verify); return new ty(s, t) } return j(1463, { proto: e }) } function TA(n, e) { return n && n.length > 0 ? (K(e !== void 0, 14353), n.map(t => function (s, i) { let o = s.updateTime ? We(s.updateTime) : We(i); return o.isEqual(G.min()) && (o = We(i)), new oA(o, s.transformResults || []) }(t, e))) : [] } function uy(n, e) { return { documents: [ay(n, e.path)] } } function hy(n, e) { const t = { structuredQuery: {} }, r = e.path; let s; e.collectionGroup !== null ? (s = r, t.structuredQuery.from = [{ collectionId: e.collectionGroup, allDescendants: !0 }]) : (s = r.popLast(), t.structuredQuery.from = [{ collectionId: r.lastSegment() }]), t.parent = ay(n, s); const i = function (u) { if (u.length !== 0) return my(ae.create(u, "and")) }(e.filters); i && (t.structuredQuery.where = i); const o = function (u) { if (u.length !== 0) return u.map(d => function (p) { return { field: br(p.field), direction: vA(p.dir) } }(d)) }(e.orderBy); o && (t.structuredQuery.orderBy = o); const c = du(n, e.limit); return c !== null && (t.structuredQuery.limit = c), e.startAt && (t.structuredQuery.startAt = function (u) { return { before: u.inclusive, values: u.position } }(e.startAt)), e.endAt && (t.structuredQuery.endAt = function (u) { return { before: !u.inclusive, values: u.position } }(e.endAt)), { ft: t, parent: s } } function dy(n) { let e = cy(n.parent); const t = n.structuredQuery, r = t.from ? t.from.length : 0; let s = null; if (r > 0) { K(r === 1, 65062); const d = t.from[0]; d.allDescendants ? s = d.collectionId : e = e.child(d.collectionId) } let i = []; t.where && (i = function (f) { const p = fy(f); return p instanceof ae && ph(p) ? p.getFilters() : [p] }(t.where)); let o = []; t.orderBy && (o = function (f) { return f.map(p => function (R) { return new da(Rr(R.field), function (N) { switch (N) { case "ASCENDING": return "asc"; case "DESCENDING": return "desc"; default: return } }(R.direction)) }(p)) }(t.orderBy)); let c = null; t.limit && (c = function (f) { let p; return p = typeof f == "object" ? f.value : f, nc(p) ? null : p }(t.limit)); let l = null; t.startAt && (l = function (f) { const p = !!f.before, y = f.values || []; return new Zr(y, p) }(t.startAt)); let u = null; return t.endAt && (u = function (f) { const p = !f.before, y = f.values || []; return new Zr(y, p) }(t.endAt)), $_(e, s, o, i, c, "F", l, u) } function wA(n, e) { const t = function (s) { switch (s) { case "TargetPurposeListen": return null; case "TargetPurposeExistenceFilterMismatch": return "existence-filter-mismatch"; case "TargetPurposeExistenceFilterMismatchBloom": return "existence-filter-mismatch-bloom"; case "TargetPurposeLimboResolution": return "limbo-document"; default: return j(28987, { purpose: s }) } }(e.purpose); return t == null ? null : { "goog-listen-tags": t } } function fy(n) { return n.unaryFilter !== void 0 ? function (t) { switch (t.unaryFilter.op) { case "IS_NAN": const r = Rr(t.unaryFilter.field); return te.create(r, "==", { doubleValue: NaN }); case "IS_NULL": const s = Rr(t.unaryFilter.field); return te.create(s, "==", { nullValue: "NULL_VALUE" }); case "IS_NOT_NAN": const i = Rr(t.unaryFilter.field); return te.create(i, "!=", { doubleValue: NaN }); case "IS_NOT_NULL": const o = Rr(t.unaryFilter.field); return te.create(o, "!=", { nullValue: "NULL_VALUE" }); case "OPERATOR_UNSPECIFIED": return j(61313); default: return j(60726) } }(n) : n.fieldFilter !== void 0 ? function (t) { return te.create(Rr(t.fieldFilter.field), function (s) { switch (s) { case "EQUAL": return "=="; case "NOT_EQUAL": return "!="; case "GREATER_THAN": return ">"; case "GREATER_THAN_OR_EQUAL": return ">="; case "LESS_THAN": return "<"; case "LESS_THAN_OR_EQUAL": return "<="; case "ARRAY_CONTAINS": return "array-contains"; case "IN": return "in"; case "NOT_IN": return "not-in"; case "ARRAY_CONTAINS_ANY": return "array-contains-any"; case "OPERATOR_UNSPECIFIED": return j(58110); default: return j(50506) } }(t.fieldFilter.op), t.fieldFilter.value) }(n) : n.compositeFilter !== void 0 ? function (t) { return ae.create(t.compositeFilter.filters.map(r => fy(r)), function (s) { switch (s) { case "AND": return "and"; case "OR": return "or"; default: return j(1026) } }(t.compositeFilter.op)) }(n) : j(30097, { filter: n }) } function vA(n) { return mA[n] } function SA(n) { return pA[n] } function AA(n) { return gA[n] } function br(n) { return { fieldPath: n.canonicalString() } } function Rr(n) { return pe.fromServerFormat(n.fieldPath) } function my(n) { return n instanceof te ? function (t) { if (t.op === "==") { if (am(t.value)) return { unaryFilter: { field: br(t.field), op: "IS_NAN" } }; if (om(t.value)) return { unaryFilter: { field: br(t.field), op: "IS_NULL" } } } else if (t.op === "!=") { if (am(t.value)) return { unaryFilter: { field: br(t.field), op: "IS_NOT_NAN" } }; if (om(t.value)) return { unaryFilter: { field: br(t.field), op: "IS_NOT_NULL" } } } return { fieldFilter: { field: br(t.field), op: SA(t.op), value: t.value } } }(n) : n instanceof ae ? function (t) { const r = t.getFilters().map(s => my(s)); return r.length === 1 ? r[0] : { compositeFilter: { op: AA(t.op), filters: r } } }(n) : j(54877, { filter: n }) } function bA(n) { const e = []; return n.fields.forEach(t => e.push(t.canonicalString())), { fieldPaths: e } } function py(n) { return n.length >= 4 && n.get(0) === "projects" && n.get(2) === "databases" }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dt { constructor(e, t, r, s, i = G.min(), o = G.min(), c = Te.EMPTY_BYTE_STRING, l = null) { this.target = e, this.targetId = t, this.purpose = r, this.sequenceNumber = s, this.snapshotVersion = i, this.lastLimboFreeSnapshotVersion = o, this.resumeToken = c, this.expectedCount = l } withSequenceNumber(e) { return new Dt(this.target, this.targetId, this.purpose, e, this.snapshotVersion, this.lastLimboFreeSnapshotVersion, this.resumeToken, this.expectedCount) } withResumeToken(e, t) { return new Dt(this.target, this.targetId, this.purpose, this.sequenceNumber, t, this.lastLimboFreeSnapshotVersion, e, null) } withExpectedCount(e) { return new Dt(this.target, this.targetId, this.purpose, this.sequenceNumber, this.snapshotVersion, this.lastLimboFreeSnapshotVersion, this.resumeToken, e) } withLastLimboFreeSnapshotVersion(e) { return new Dt(this.target, this.targetId, this.purpose, this.sequenceNumber, this.snapshotVersion, e, this.resumeToken, this.expectedCount) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gy { constructor(e) { this.yt = e } } function RA(n, e) { let t; if (e.document) t = EA(n.yt, e.document, !!e.hasCommittedMutations); else if (e.noDocument) { const r = $.fromSegments(e.noDocument.path), s = tr(e.noDocument.readTime); t = ye.newNoDocument(r, s), e.hasCommittedMutations && t.setHasCommittedMutations() } else { if (!e.unknownDocument) return j(56709); { const r = $.fromSegments(e.unknownDocument.path), s = tr(e.unknownDocument.version); t = ye.newUnknownDocument(r, s) } } return e.readTime && t.setReadTime(function (s) { const i = new se(s[0], s[1]); return G.fromTimestamp(i) }(e.readTime)), t } function Sm(n, e) { const t = e.key, r = { prefixPath: t.getCollectionPath().popLast().toArray(), collectionGroup: t.collectionGroup, documentId: t.path.lastSegment(), readTime: _a(e.readTime), hasCommittedMutations: e.hasCommittedMutations }; if (e.isFoundDocument()) r.document = function (i, o) { return { name: pa(i, o.key), fields: o.data.value.mapValue.fields, updateTime: rs(i, o.version.toTimestamp()), createTime: rs(i, o.createTime.toTimestamp()) } }(n.yt, e); else if (e.isNoDocument()) r.noDocument = { path: t.path.toArray(), readTime: er(e.version) }; else { if (!e.isUnknownDocument()) return j(57904, { document: e }); r.unknownDocument = { path: t.path.toArray(), version: er(e.version) } } return r } function _a(n) { const e = n.toTimestamp(); return [e.seconds, e.nanoseconds] } function er(n) { const e = n.toTimestamp(); return { seconds: e.seconds, nanoseconds: e.nanoseconds } } function tr(n) { const e = new se(n.seconds, n.nanoseconds); return G.fromTimestamp(e) } function Bn(n, e) { const t = (e.baseMutations || []).map(i => pu(n.yt, i)); for (let i = 0; i < e.mutations.length - 1; ++i) { const o = e.mutations[i]; if (i + 1 < e.mutations.length && e.mutations[i + 1].transform !== void 0) { const c = e.mutations[i + 1]; o.updateTransforms = c.transform.fieldTransforms, e.mutations.splice(i + 1, 1), ++i } } const r = e.mutations.map(i => pu(n.yt, i)), s = se.fromMillis(e.localWriteTimeMs); return new Eh(e.batchId, s, t, r) } function Qs(n) { const e = tr(n.readTime), t = n.lastLimboFreeSnapshotVersion !== void 0 ? tr(n.lastLimboFreeSnapshotVersion) : G.min(); let r; return r = function (i) { return i.documents !== void 0 }(n.query) ? function (i) { const o = i.documents.length; return K(o === 1, 1966, { count: o }), it(lc(cy(i.documents[0]))) }(n.query) : function (i) { return it(dy(i)) }(n.query), new Dt(r, n.targetId, "TargetPurposeListen", n.lastListenSequenceNumber, e, t, Te.fromBase64String(n.resumeToken)) } function _y(n, e) { const t = er(e.snapshotVersion), r = er(e.lastLimboFreeSnapshotVersion); let s; s = fa(e.target) ? uy(n.yt, e.target) : hy(n.yt, e.target).ft; const i = e.resumeToken.toBase64(); return { targetId: e.targetId, canonicalId: Zn(e.target), readTime: t, resumeToken: i, lastListenSequenceNumber: e.sequenceNumber, lastLimboFreeSnapshotVersion: r, query: s } } function yy(n) { const e = dy({ parent: n.parent, structuredQuery: n.structuredQuery }); return n.limitType === "LAST" ? hu(e, e.limit, "L") : e } function yl(n, e) { return new Th(e.largestBatchId, pu(n.yt, e.overlayMutation)) } function Am(n, e) { const t = e.path.lastSegment(); return [n, $e(e.path.popLast()), t] } function bm(n, e, t, r) { return { indexId: n, uid: e, sequenceNumber: t, readTime: er(r.readTime), documentKey: $e(r.documentKey.path), largestBatchId: r.largestBatchId } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CA { getBundleMetadata(e, t) { return Rm(e).get(t).next(r => { if (r) return function (i) { return { id: i.bundleId, createTime: tr(i.createTime), version: i.version } }(r) }) } saveBundleMetadata(e, t) { return Rm(e).put(function (s) { return { bundleId: s.id, createTime: er(We(s.createTime)), version: s.version } }(t)) } getNamedQuery(e, t) { return Cm(e).get(t).next(r => { if (r) return function (i) { return { name: i.name, query: yy(i.bundledQuery), readTime: tr(i.readTime) } }(r) }) } saveNamedQuery(e, t) { return Cm(e).put(function (s) { return { name: s.name, readTime: er(We(s.readTime)), bundledQuery: s.bundledQuery } }(t)) } } function Rm(n) { return ke(n, rc) } function Cm(n) { return ke(n, sc) }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fc { constructor(e, t) { this.serializer = e, this.userId = t } static wt(e, t) { const r = t.uid || ""; return new fc(e, r) } getOverlay(e, t) { return Bs(e).get(Am(this.userId, t)).next(r => r ? yl(this.serializer, r) : null) } getOverlays(e, t) { const r = Et(); return A.forEach(t, s => this.getOverlay(e, s).next(i => { i !== null && r.set(s, i) })).next(() => r) } saveOverlays(e, t, r) { const s = []; return r.forEach((i, o) => { const c = new Th(t, o); s.push(this.St(e, c)) }), A.waitFor(s) } removeOverlaysForBatchId(e, t, r) { const s = new Set; t.forEach(o => s.add($e(o.getCollectionPath()))); const i = []; return s.forEach(o => { const c = IDBKeyRange.bound([this.userId, o, r], [this.userId, o, r + 1], !1, !0); i.push(Bs(e).Z(su, c)) }), A.waitFor(i) } getOverlaysForCollection(e, t, r) { const s = Et(), i = $e(t), o = IDBKeyRange.bound([this.userId, i, r], [this.userId, i, Number.POSITIVE_INFINITY], !0); return Bs(e).J(su, o).next(c => { for (const l of c) { const u = yl(this.serializer, l); s.set(u.getKey(), u) } return s }) } getOverlaysForCollectionGroup(e, t, r, s) { const i = Et(); let o; const c = IDBKeyRange.bound([this.userId, t, r], [this.userId, t, Number.POSITIVE_INFINITY], !0); return Bs(e).ee({ index: E_, range: c }, (l, u, d) => { const f = yl(this.serializer, u); i.size() < s || f.largestBatchId === o ? (i.set(f.getKey(), f), o = f.largestBatchId) : d.done() }).next(() => i) } St(e, t) { return Bs(e).put(function (s, i, o) { const [c, l, u] = Am(i, o.mutation.key); return { userId: i, collectionPath: l, documentId: u, collectionGroup: o.mutation.key.getCollectionGroup(), largestBatchId: o.largestBatchId, overlayMutation: ga(s.yt, o.mutation) } }(this.serializer, this.userId, t)) } } function Bs(n) { return ke(n, ic) }/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PA { bt(e) { return ke(e, lh) } getSessionToken(e) { return this.bt(e).get("sessionToken").next(t => { const r = t == null ? void 0 : t.value; return r ? Te.fromUint8Array(r) : Te.EMPTY_BYTE_STRING }) } setSessionToken(e, t) { return this.bt(e).put({ name: "sessionToken", value: t.toUint8Array() }) } }/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Un { constructor() { } Dt(e, t) { this.Ct(e, t), t.vt() } Ct(e, t) { if ("nullValue" in e) this.Ft(t, 5); else if ("booleanValue" in e) this.Ft(t, 10), t.Mt(e.booleanValue ? 1 : 0); else if ("integerValue" in e) this.Ft(t, 15), t.Mt(me(e.integerValue)); else if ("doubleValue" in e) { const r = me(e.doubleValue); isNaN(r) ? this.Ft(t, 13) : (this.Ft(t, 15), vi(r) ? t.Mt(0) : t.Mt(r)) } else if ("timestampValue" in e) { let r = e.timestampValue; this.Ft(t, 20), typeof r == "string" && (r = Ft(r)), t.xt(`${r.seconds || ""}`), t.Mt(r.nanos || 0) } else if ("stringValue" in e) this.Ot(e.stringValue, t), this.Nt(t); else if ("bytesValue" in e) this.Ft(t, 30), t.Bt(Bt(e.bytesValue)), this.Nt(t); else if ("referenceValue" in e) this.Lt(e.referenceValue, t); else if ("geoPointValue" in e) { const r = e.geoPointValue; this.Ft(t, 45), t.Mt(r.latitude || 0), t.Mt(r.longitude || 0) } else "mapValue" in e ? N_(e) ? this.Ft(t, Number.MAX_SAFE_INTEGER) : ac(e) ? this.kt(e.mapValue, t) : (this.qt(e.mapValue, t), this.Nt(t)) : "arrayValue" in e ? (this.Qt(e.arrayValue, t), this.Nt(t)) : j(19022, { $t: e }) } Ot(e, t) { this.Ft(t, 25), this.Ut(e, t) } Ut(e, t) { t.xt(e) } qt(e, t) { const r = e.fields || {}; this.Ft(t, 55); for (const s of Object.keys(r)) this.Ot(s, t), this.Ct(r[s], t) } kt(e, t) { var o, c; const r = e.fields || {}; this.Ft(t, 53); const s = Yr, i = ((c = (o = r[s].arrayValue) == null ? void 0 : o.values) == null ? void 0 : c.length) || 0; this.Ft(t, 15), t.Mt(me(i)), this.Ot(s, t), this.Ct(r[s], t) } Qt(e, t) { const r = e.values || []; this.Ft(t, 50); for (const s of r) this.Ct(s, t) } Lt(e, t) { this.Ft(t, 37), $.fromName(e).path.forEach(r => { this.Ft(t, 60), this.Ut(r, t) }) } Ft(e, t) { e.Mt(t) } Nt(e) { e.Mt(2) } } Un.Kt = new Un;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gr = 255; function kA(n) { if (n === 0) return 8; let e = 0; return n >> 4 || (e += 4, n <<= 4), n >> 6 || (e += 2, n <<= 2), n >> 7 || (e += 1), e } function Pm(n) { const e = 64 - function (r) { let s = 0; for (let i = 0; i < 8; ++i) { const o = kA(255 & r[i]); if (s += o, o !== 8) break } return s }(n); return Math.ceil(e / 8) } class NA { constructor() { this.buffer = new Uint8Array(1024), this.position = 0 } Wt(e) { const t = e[Symbol.iterator](); let r = t.next(); for (; !r.done;)this.Gt(r.value), r = t.next(); this.zt() } jt(e) { const t = e[Symbol.iterator](); let r = t.next(); for (; !r.done;)this.Jt(r.value), r = t.next(); this.Ht() } Yt(e) { for (const t of e) { const r = t.charCodeAt(0); if (r < 128) this.Gt(r); else if (r < 2048) this.Gt(960 | r >>> 6), this.Gt(128 | 63 & r); else if (t < "\uD800" || "\uDBFF" < t) this.Gt(480 | r >>> 12), this.Gt(128 | 63 & r >>> 6), this.Gt(128 | 63 & r); else { const s = t.codePointAt(0); this.Gt(240 | s >>> 18), this.Gt(128 | 63 & s >>> 12), this.Gt(128 | 63 & s >>> 6), this.Gt(128 | 63 & s) } } this.zt() } Zt(e) { for (const t of e) { const r = t.charCodeAt(0); if (r < 128) this.Jt(r); else if (r < 2048) this.Jt(960 | r >>> 6), this.Jt(128 | 63 & r); else if (t < "\uD800" || "\uDBFF" < t) this.Jt(480 | r >>> 12), this.Jt(128 | 63 & r >>> 6), this.Jt(128 | 63 & r); else { const s = t.codePointAt(0); this.Jt(240 | s >>> 18), this.Jt(128 | 63 & s >>> 12), this.Jt(128 | 63 & s >>> 6), this.Jt(128 | 63 & s) } } this.Ht() } Xt(e) { const t = this.en(e), r = Pm(t); this.tn(1 + r), this.buffer[this.position++] = 255 & r; for (let s = t.length - r; s < t.length; ++s)this.buffer[this.position++] = 255 & t[s] } nn(e) { const t = this.en(e), r = Pm(t); this.tn(1 + r), this.buffer[this.position++] = ~(255 & r); for (let s = t.length - r; s < t.length; ++s)this.buffer[this.position++] = ~(255 & t[s]) } rn() { this.sn(gr), this.sn(255) } _n() { this.an(gr), this.an(255) } reset() { this.position = 0 } seed(e) { this.tn(e.length), this.buffer.set(e, this.position), this.position += e.length } un() { return this.buffer.slice(0, this.position) } en(e) { const t = function (i) { const o = new DataView(new ArrayBuffer(8)); return o.setFloat64(0, i, !1), new Uint8Array(o.buffer) }(e), r = !!(128 & t[0]); t[0] ^= r ? 255 : 128; for (let s = 1; s < t.length; ++s)t[s] ^= r ? 255 : 0; return t } Gt(e) { const t = 255 & e; t === 0 ? (this.sn(0), this.sn(255)) : t === gr ? (this.sn(gr), this.sn(0)) : this.sn(t) } Jt(e) { const t = 255 & e; t === 0 ? (this.an(0), this.an(255)) : t === gr ? (this.an(gr), this.an(0)) : this.an(e) } zt() { this.sn(0), this.sn(1) } Ht() { this.an(0), this.an(1) } sn(e) { this.tn(1), this.buffer[this.position++] = e } an(e) { this.tn(1), this.buffer[this.position++] = ~e } tn(e) { const t = e + this.position; if (t <= this.buffer.length) return; let r = 2 * this.buffer.length; r < t && (r = t); const s = new Uint8Array(r); s.set(this.buffer), this.buffer = s } } class MA { constructor(e) { this.cn = e } Bt(e) { this.cn.Wt(e) } xt(e) { this.cn.Yt(e) } Mt(e) { this.cn.Xt(e) } vt() { this.cn.rn() } } class DA { constructor(e) { this.cn = e } Bt(e) { this.cn.jt(e) } xt(e) { this.cn.Zt(e) } Mt(e) { this.cn.nn(e) } vt() { this.cn._n() } } class Us { constructor() { this.cn = new NA, this.ln = new MA(this.cn), this.hn = new DA(this.cn) } seed(e) { this.cn.seed(e) } Pn(e) { return e === 0 ? this.ln : this.hn } un() { return this.cn.un() } reset() { this.cn.reset() } }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $n { constructor(e, t, r, s) { this.Tn = e, this.In = t, this.En = r, this.dn = s } An() { const e = this.dn.length, t = e === 0 || this.dn[e - 1] === 255 ? e + 1 : e, r = new Uint8Array(t); return r.set(this.dn, 0), t !== e ? r.set([0], this.dn.length) : ++r[r.length - 1], new $n(this.Tn, this.In, this.En, r) } Rn(e, t, r) { return { indexId: this.Tn, uid: e, arrayValue: Wo(this.En), directionalValue: Wo(this.dn), orderedDocumentKey: Wo(t), documentKey: r.path.toArray() } } Vn(e, t, r) { const s = this.Rn(e, t, r); return [s.indexId, s.uid, s.arrayValue, s.directionalValue, s.orderedDocumentKey, s.documentKey] } } function Yt(n, e) { let t = n.Tn - e.Tn; return t !== 0 ? t : (t = km(n.En, e.En), t !== 0 ? t : (t = km(n.dn, e.dn), t !== 0 ? t : $.comparator(n.In, e.In))) } function km(n, e) { for (let t = 0; t < n.length && t < e.length; ++t) { const r = n[t] - e[t]; if (r !== 0) return r } return n.length - e.length } function Wo(n) { return Gg() ? function (t) { let r = ""; for (let s = 0; s < t.length; s++)r += String.fromCharCode(t[s]); return r }(n) : n } function Nm(n) { return typeof n != "string" ? n : function (t) { const r = new Uint8Array(t.length); for (let s = 0; s < t.length; s++)r[s] = t.charCodeAt(s); return r }(n) } class Mm { constructor(e) { this.mn = new oe((t, r) => pe.comparator(t.field, r.field)), this.collectionId = e.collectionGroup != null ? e.collectionGroup : e.path.lastSegment(), this.fn = e.orderBy, this.gn = []; for (const t of e.filters) { const r = t; r.isInequality() ? this.mn = this.mn.add(r) : this.gn.push(r) } } get pn() { return this.mn.size > 1 } yn(e) { if (K(e.collectionGroup === this.collectionId, 49279), this.pn) return !1; const t = tu(e); if (t !== void 0 && !this.wn(t)) return !1; const r = Vn(e); let s = new Set, i = 0, o = 0; for (; i < r.length && this.wn(r[i]); ++i)s = s.add(r[i].fieldPath.canonicalString()); if (i === r.length) return !0; if (this.mn.size > 0) { const c = this.mn.getIterator().getNext(); if (!s.has(c.field.canonicalString())) { const l = r[i]; if (!this.Sn(c, l) || !this.bn(this.fn[o++], l)) return !1 } ++i } for (; i < r.length; ++i) { const c = r[i]; if (o >= this.fn.length || !this.bn(this.fn[o++], c)) return !1 } return !0 } Dn() { if (this.pn) return null; let e = new oe(pe.comparator); const t = []; for (const r of this.gn) if (!r.field.isKeyField()) if (r.op === "array-contains" || r.op === "array-contains-any") t.push(new Oo(r.field, 2)); else { if (e.has(r.field)) continue; e = e.add(r.field), t.push(new Oo(r.field, 0)) } for (const r of this.fn) r.field.isKeyField() || e.has(r.field) || (e = e.add(r.field), t.push(new Oo(r.field, r.dir === "asc" ? 0 : 1))); return new aa(aa.UNKNOWN_ID, this.collectionId, t, wi.empty()) } wn(e) { for (const t of this.gn) if (this.Sn(t, e)) return !0; return !1 } Sn(e, t) { if (e === void 0 || !e.field.isEqual(t.fieldPath)) return !1; const r = e.op === "array-contains" || e.op === "array-contains-any"; return t.kind === 2 === r } bn(e, t) { return !!e.field.isEqual(t.fieldPath) && (t.kind === 0 && e.dir === "asc" || t.kind === 1 && e.dir === "desc") } }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ey(n) { var t, r; if (K(n instanceof te || n instanceof ae, 20012), n instanceof te) { if (n instanceof U_) { const s = ((r = (t = n.value.arrayValue) == null ? void 0 : t.values) == null ? void 0 : r.map(i => te.create(n.field, "==", i))) || []; return ae.create(s, "or") } return n } const e = n.filters.map(s => Ey(s)); return ae.create(e, n.op) } function xA(n) { if (n.getFilters().length === 0) return []; const e = yu(Ey(n)); return K(Iy(e), 7391), gu(e) || _u(e) ? [e] : e.getFilters() } function gu(n) { return n instanceof te } function _u(n) { return n instanceof ae && ph(n) } function Iy(n) { return gu(n) || _u(n) || function (t) { if (t instanceof ae && cu(t)) { for (const r of t.getFilters()) if (!gu(r) && !_u(r)) return !1; return !0 } return !1 }(n) } function yu(n) { if (K(n instanceof te || n instanceof ae, 34018), n instanceof te) return n; if (n.filters.length === 1) return yu(n.filters[0]); const e = n.filters.map(r => yu(r)); let t = ae.create(e, n.op); return t = ya(t), Iy(t) ? t : (K(t instanceof ae, 64498), K(es(t), 40251), K(t.filters.length > 1, 57927), t.filters.reduce((r, s) => Sh(r, s))) } function Sh(n, e) { let t; return K(n instanceof te || n instanceof ae, 38388), K(e instanceof te || e instanceof ae, 25473), t = n instanceof te ? e instanceof te ? function (s, i) { return ae.create([s, i], "and") }(n, e) : Dm(n, e) : e instanceof te ? Dm(e, n) : function (s, i) { if (K(s.filters.length > 0 && i.filters.length > 0, 48005), es(s) && es(i)) return O_(s, i.getFilters()); const o = cu(s) ? s : i, c = cu(s) ? i : s, l = o.filters.map(u => Sh(u, c)); return ae.create(l, "or") }(n, e), ya(t) } function Dm(n, e) { if (es(e)) return O_(e, n.getFilters()); { const t = e.filters.map(r => Sh(n, r)); return ae.create(t, "or") } } function ya(n) { if (K(n instanceof te || n instanceof ae, 11850), n instanceof te) return n; const e = n.getFilters(); if (e.length === 1) return ya(e[0]); if (L_(n)) return n; const t = e.map(s => ya(s)), r = []; return t.forEach(s => { s instanceof te ? r.push(s) : s instanceof ae && (s.op === n.op ? r.push(...s.filters) : r.push(s)) }), r.length === 1 ? r[0] : ae.create(r, n.op) }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LA { constructor() { this.Cn = new Ah } addToCollectionParentIndex(e, t) { return this.Cn.add(t), A.resolve() } getCollectionParents(e, t) { return A.resolve(this.Cn.getEntries(t)) } addFieldIndex(e, t) { return A.resolve() } deleteFieldIndex(e, t) { return A.resolve() } deleteAllFieldIndexes(e) { return A.resolve() } createTargetIndexes(e, t) { return A.resolve() } getDocumentsMatchingTarget(e, t) { return A.resolve(null) } getIndexType(e, t) { return A.resolve(0) } getFieldIndexes(e, t) { return A.resolve([]) } getNextCollectionGroupToUpdate(e) { return A.resolve(null) } getMinOffset(e, t) { return A.resolve(ot.min()) } getMinOffsetFromCollectionGroup(e, t) { return A.resolve(ot.min()) } updateCollectionGroup(e, t, r) { return A.resolve() } updateIndexEntries(e, t) { return A.resolve() } } class Ah { constructor() { this.index = {} } add(e) { const t = e.lastSegment(), r = e.popLast(), s = this.index[t] || new oe(ie.comparator), i = !s.has(r); return this.index[t] = s.add(r), i } has(e) { const t = e.lastSegment(), r = e.popLast(), s = this.index[t]; return s && s.has(r) } getEntries(e) { return (this.index[e] || new oe(ie.comparator)).toArray() } }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xm = "IndexedDbIndexManager", Io = new Uint8Array(0); class VA { constructor(e, t) { this.databaseId = t, this.vn = new Ah, this.Fn = new Ht(r => Zn(r), (r, s) => Hi(r, s)), this.uid = e.uid || "" } addToCollectionParentIndex(e, t) { if (!this.vn.has(t)) { const r = t.lastSegment(), s = t.popLast(); e.addOnCommittedListener(() => { this.vn.add(t) }); const i = { collectionId: r, parent: $e(s) }; return Lm(e).put(i) } return A.resolve() } getCollectionParents(e, t) { const r = [], s = IDBKeyRange.bound([t, ""], [i_(t), ""], !1, !0); return Lm(e).J(s).next(i => { for (const o of i) { if (o.collectionId !== t) break; r.push(yt(o.parent)) } return r }) } addFieldIndex(e, t) { const r = $s(e), s = function (c) { return { indexId: c.indexId, collectionGroup: c.collectionGroup, fields: c.fields.map(l => [l.fieldPath.canonicalString(), l.kind]) } }(t); delete s.indexId; const i = r.add(s); if (t.indexState) { const o = yr(e); return i.next(c => { o.put(bm(c, this.uid, t.indexState.sequenceNumber, t.indexState.offset)) }) } return i.next() } deleteFieldIndex(e, t) { const r = $s(e), s = yr(e), i = _r(e); return r.delete(t.indexId).next(() => s.delete(IDBKeyRange.bound([t.indexId], [t.indexId + 1], !1, !0))).next(() => i.delete(IDBKeyRange.bound([t.indexId], [t.indexId + 1], !1, !0))) } deleteAllFieldIndexes(e) { const t = $s(e), r = _r(e), s = yr(e); return t.Z().next(() => r.Z()).next(() => s.Z()) } createTargetIndexes(e, t) { return A.forEach(this.Mn(t), r => this.getIndexType(e, r).next(s => { if (s === 0 || s === 1) { const i = new Mm(r).Dn(); if (i != null) return this.addFieldIndex(e, i) } })) } getDocumentsMatchingTarget(e, t) { const r = _r(e); let s = !0; const i = new Map; return A.forEach(this.Mn(t), o => this.xn(e, o).next(c => { s && (s = !!c), i.set(o, c) })).next(() => { if (s) { let o = ee(); const c = []; return A.forEach(i, (l, u) => { L(xm, `Using index ${function (M) { return `id=${M.indexId}|cg=${M.collectionGroup}|f=${M.fields.map(O => `${O.fieldPath}:${O.kind}`).join(",")}` }(l)} to execute ${Zn(t)}`); const d = function (M, O) { const H = tu(O); if (H === void 0) return null; for (const B of ma(M, H.fieldPath)) switch (B.op) { case "array-contains-any": return B.value.arrayValue.values || []; case "array-contains": return [B.value] }return null }(u, l), f = function (M, O) { const H = new Map; for (const B of Vn(O)) for (const T of ma(M, B.fieldPath)) switch (T.op) { case "==": case "in": H.set(B.fieldPath.canonicalString(), T.value); break; case "not-in": case "!=": return H.set(B.fieldPath.canonicalString(), T.value), Array.from(H.values()) }return null }(u, l), p = function (M, O) { const H = []; let B = !0; for (const T of Vn(O)) { const E = T.kind === 0 ? dm(M, T.fieldPath, M.startAt) : fm(M, T.fieldPath, M.startAt); H.push(E.value), B && (B = E.inclusive) } return new Zr(H, B) }(u, l), y = function (M, O) { const H = []; let B = !0; for (const T of Vn(O)) { const E = T.kind === 0 ? fm(M, T.fieldPath, M.endAt) : dm(M, T.fieldPath, M.endAt); H.push(E.value), B && (B = E.inclusive) } return new Zr(H, B) }(u, l), R = this.On(l, u, p), k = this.On(l, u, y), N = this.Nn(l, u, f), V = this.Bn(l.indexId, d, R, p.inclusive, k, y.inclusive, N); return A.forEach(V, C => r.Y(C, t.limit).next(M => { M.forEach(O => { const H = $.fromSegments(O.documentKey); o.has(H) || (o = o.add(H), c.push(H)) }) })) }).next(() => c) } return A.resolve(null) }) } Mn(e) { let t = this.Fn.get(e); return t || (e.filters.length === 0 ? t = [e] : t = xA(ae.create(e.filters, "and")).map(r => uu(e.path, e.collectionGroup, e.orderBy, r.getFilters(), e.limit, e.startAt, e.endAt)), this.Fn.set(e, t), t) } Bn(e, t, r, s, i, o, c) { const l = (t != null ? t.length : 1) * Math.max(r.length, i.length), u = l / (t != null ? t.length : 1), d = []; for (let f = 0; f < l; ++f) { const p = t ? this.Ln(t[f / u]) : Io, y = this.kn(e, p, r[f % u], s), R = this.qn(e, p, i[f % u], o), k = c.map(N => this.kn(e, p, N, !0)); d.push(...this.createRange(y, R, k)) } return d } kn(e, t, r, s) { const i = new $n(e, $.empty(), t, r); return s ? i : i.An() } qn(e, t, r, s) { const i = new $n(e, $.empty(), t, r); return s ? i.An() : i } xn(e, t) { const r = new Mm(t), s = t.collectionGroup != null ? t.collectionGroup : t.path.lastSegment(); return this.getFieldIndexes(e, s).next(i => { let o = null; for (const c of i) r.yn(c) && (!o || c.fields.length > o.fields.length) && (o = c); return o }) } getIndexType(e, t) { let r = 2; const s = this.Mn(t); return A.forEach(s, i => this.xn(e, i).next(o => { o ? r !== 0 && o.fields.length < function (l) { let u = new oe(pe.comparator), d = !1; for (const f of l.filters) for (const p of f.getFlattenedFilters()) p.field.isKeyField() || (p.op === "array-contains" || p.op === "array-contains-any" ? d = !0 : u = u.add(p.field)); for (const f of l.orderBy) f.field.isKeyField() || (u = u.add(f.field)); return u.size + (d ? 1 : 0) }(i) && (r = 1) : r = 0 })).next(() => function (o) { return o.limit !== null }(t) && s.length > 1 && r === 2 ? 1 : r) } Qn(e, t) { const r = new Us; for (const s of Vn(e)) { const i = t.data.field(s.fieldPath); if (i == null) return null; const o = r.Pn(s.kind); Un.Kt.Dt(i, o) } return r.un() } Ln(e) { const t = new Us; return Un.Kt.Dt(e, t.Pn(0)), t.un() } $n(e, t) { const r = new Us; return Un.Kt.Dt(mh(this.databaseId, t), r.Pn(function (i) { const o = Vn(i); return o.length === 0 ? 0 : o[o.length - 1].kind }(e))), r.un() } Nn(e, t, r) { if (r === null) return []; let s = []; s.push(new Us); let i = 0; for (const o of Vn(e)) { const c = r[i++]; for (const l of s) if (this.Un(t, o.fieldPath) && Pi(c)) s = this.Kn(s, o, c); else { const u = l.Pn(o.kind); Un.Kt.Dt(c, u) } } return this.Wn(s) } On(e, t, r) { return this.Nn(e, t, r.position) } Wn(e) { const t = []; for (let r = 0; r < e.length; ++r)t[r] = e[r].un(); return t } Kn(e, t, r) { const s = [...e], i = []; for (const o of r.arrayValue.values || []) for (const c of s) { const l = new Us; l.seed(c.un()), Un.Kt.Dt(o, l.Pn(t.kind)), i.push(l) } return i } Un(e, t) { return !!e.filters.find(r => r instanceof te && r.field.isEqual(t) && (r.op === "in" || r.op === "not-in")) } getFieldIndexes(e, t) { const r = $s(e), s = yr(e); return (t ? r.J(ru, IDBKeyRange.bound(t, t)) : r.J()).next(i => { const o = []; return A.forEach(i, c => s.get([c.indexId, this.uid]).next(l => { o.push(function (d, f) { const p = f ? new wi(f.sequenceNumber, new ot(tr(f.readTime), new $(yt(f.documentKey)), f.largestBatchId)) : wi.empty(), y = d.fields.map(([R, k]) => new Oo(pe.fromServerFormat(R), k)); return new aa(d.indexId, d.collectionGroup, y, p) }(c, l)) })).next(() => o) }) } getNextCollectionGroupToUpdate(e) { return this.getFieldIndexes(e).next(t => t.length === 0 ? null : (t.sort((r, s) => { const i = r.indexState.sequenceNumber - s.indexState.sequenceNumber; return i !== 0 ? i : Y(r.collectionGroup, s.collectionGroup) }), t[0].collectionGroup)) } updateCollectionGroup(e, t, r) { const s = $s(e), i = yr(e); return this.Gn(e).next(o => s.J(ru, IDBKeyRange.bound(t, t)).next(c => A.forEach(c, l => i.put(bm(l.indexId, this.uid, o, r))))) } updateIndexEntries(e, t) { const r = new Map; return A.forEach(t, (s, i) => { const o = r.get(s.collectionGroup); return (o ? A.resolve(o) : this.getFieldIndexes(e, s.collectionGroup)).next(c => (r.set(s.collectionGroup, c), A.forEach(c, l => this.zn(e, s, l).next(u => { const d = this.jn(i, l); return u.isEqual(d) ? A.resolve() : this.Jn(e, i, l, u, d) })))) }) } Hn(e, t, r, s) { return _r(e).put(s.Rn(this.uid, this.$n(r, t.key), t.key)) } Yn(e, t, r, s) { return _r(e).delete(s.Vn(this.uid, this.$n(r, t.key), t.key)) } zn(e, t, r) { const s = _r(e); let i = new oe(Yt); return s.ee({ index: y_, range: IDBKeyRange.only([r.indexId, this.uid, Wo(this.$n(r, t))]) }, (o, c) => { i = i.add(new $n(r.indexId, t, Nm(c.arrayValue), Nm(c.directionalValue))) }).next(() => i) } jn(e, t) { let r = new oe(Yt); const s = this.Qn(t, e); if (s == null) return r; const i = tu(t); if (i != null) { const o = e.data.field(i.fieldPath); if (Pi(o)) for (const c of o.arrayValue.values || []) r = r.add(new $n(t.indexId, e.key, this.Ln(c), s)) } else r = r.add(new $n(t.indexId, e.key, Io, s)); return r } Jn(e, t, r, s, i) { L(xm, "Updating index entries for document '%s'", t.key); const o = []; return function (l, u, d, f, p) { const y = l.getIterator(), R = u.getIterator(); let k = pr(y), N = pr(R); for (; k || N;) { let V = !1, C = !1; if (k && N) { const M = d(k, N); M < 0 ? C = !0 : M > 0 && (V = !0) } else k != null ? C = !0 : V = !0; V ? (f(N), N = pr(R)) : C ? (p(k), k = pr(y)) : (k = pr(y), N = pr(R)) } }(s, i, Yt, c => { o.push(this.Hn(e, t, r, c)) }, c => { o.push(this.Yn(e, t, r, c)) }), A.waitFor(o) } Gn(e) { let t = 1; return yr(e).ee({ index: __, reverse: !0, range: IDBKeyRange.upperBound([this.uid, Number.MAX_SAFE_INTEGER]) }, (r, s, i) => { i.done(), t = s.sequenceNumber + 1 }).next(() => t) } createRange(e, t, r) { r = r.sort((o, c) => Yt(o, c)).filter((o, c, l) => !c || Yt(o, l[c - 1]) !== 0); const s = []; s.push(e); for (const o of r) { const c = Yt(o, e), l = Yt(o, t); if (c === 0) s[0] = e.An(); else if (c > 0 && l < 0) s.push(o), s.push(o.An()); else if (l > 0) break } s.push(t); const i = []; for (let o = 0; o < s.length; o += 2) { if (this.Zn(s[o], s[o + 1])) return []; const c = s[o].Vn(this.uid, Io, $.empty()), l = s[o + 1].Vn(this.uid, Io, $.empty()); i.push(IDBKeyRange.bound(c, l)) } return i } Zn(e, t) { return Yt(e, t) > 0 } getMinOffsetFromCollectionGroup(e, t) { return this.getFieldIndexes(e, t).next(Vm) } getMinOffset(e, t) { return A.mapArray(this.Mn(t), r => this.xn(e, r).next(s => s || j(44426))).next(Vm) } } function Lm(n) { return ke(n, bi) } function _r(n) { return ke(n, ii) } function $s(n) { return ke(n, ch) } function yr(n) { return ke(n, si) } function Vm(n) { K(n.length !== 0, 28825); let e = n[0].indexState.offset, t = e.largestBatchId; for (let r = 1; r < n.length; r++) { const s = n[r].indexState.offset; ih(s, e) < 0 && (e = s), t < s.largestBatchId && (t = s.largestBatchId) } return new ot(e.readTime, e.documentKey, t) }/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Om = { didRun: !1, sequenceNumbersCollected: 0, targetsRemoved: 0, documentsRemoved: 0 }, Ty = 41943040; class Ue { static withCacheSize(e) { return new Ue(e, Ue.DEFAULT_COLLECTION_PERCENTILE, Ue.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT) } constructor(e, t, r) { this.cacheSizeCollectionThreshold = e, this.percentileToCollect = t, this.maximumSequenceNumbersToCollect = r } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wy(n, e, t) { const r = n.store(lt), s = n.store(Kr), i = [], o = IDBKeyRange.only(t.batchId); let c = 0; const l = r.ee({ range: o }, (d, f, p) => (c++, p.delete())); i.push(l.next(() => { K(c === 1, 47070, { batchId: t.batchId }) })); const u = []; for (const d of t.mutations) { const f = m_(e, d.key.path, t.batchId); i.push(s.delete(f)), u.push(d.key) } return A.waitFor(i).next(() => u) } function Ea(n) { if (!n) return 0; let e; if (n.document) e = n.document; else if (n.unknownDocument) e = n.unknownDocument; else { if (!n.noDocument) throw j(14731); e = n.noDocument } return JSON.stringify(e).length }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ue.DEFAULT_COLLECTION_PERCENTILE = 10, Ue.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT = 1e3, Ue.DEFAULT = new Ue(Ty, Ue.DEFAULT_COLLECTION_PERCENTILE, Ue.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT), Ue.DISABLED = new Ue(-1, 0, 0); class mc { constructor(e, t, r, s) { this.userId = e, this.serializer = t, this.indexManager = r, this.referenceDelegate = s, this.Xn = {} } static wt(e, t, r, s) { K(e.uid !== "", 64387); const i = e.isAuthenticated() ? e.uid : ""; return new mc(i, t, r, s) } checkEmpty(e) { let t = !0; const r = IDBKeyRange.bound([this.userId, Number.NEGATIVE_INFINITY], [this.userId, Number.POSITIVE_INFINITY]); return Jt(e).ee({ index: Hn, range: r }, (s, i, o) => { t = !1, o.done() }).next(() => t) } addMutationBatch(e, t, r, s) { const i = Cr(e), o = Jt(e); return o.add({}).next(c => { K(typeof c == "number", 49019); const l = new Eh(c, t, r, s), u = function (y, R, k) { const N = k.baseMutations.map(C => ga(y.yt, C)), V = k.mutations.map(C => ga(y.yt, C)); return { userId: R, batchId: k.batchId, localWriteTimeMs: k.localWriteTime.toMillis(), baseMutations: N, mutations: V } }(this.serializer, this.userId, l), d = []; let f = new oe((p, y) => Y(p.canonicalString(), y.canonicalString())); for (const p of s) { const y = m_(this.userId, p.key.path, c); f = f.add(p.key.path.popLast()), d.push(o.put(u)), d.push(i.put(y, dS)) } return f.forEach(p => { d.push(this.indexManager.addToCollectionParentIndex(e, p)) }), e.addOnCommittedListener(() => { this.Xn[c] = l.keys() }), A.waitFor(d).next(() => l) }) } lookupMutationBatch(e, t) { return Jt(e).get(t).next(r => r ? (K(r.userId === this.userId, 48, "Unexpected user for mutation batch", { userId: r.userId, batchId: t }), Bn(this.serializer, r)) : null) } er(e, t) { return this.Xn[t] ? A.resolve(this.Xn[t]) : this.lookupMutationBatch(e, t).next(r => { if (r) { const s = r.keys(); return this.Xn[t] = s, s } return null }) } getNextMutationBatchAfterBatchId(e, t) { const r = t + 1, s = IDBKeyRange.lowerBound([this.userId, r]); let i = null; return Jt(e).ee({ index: Hn, range: s }, (o, c, l) => { c.userId === this.userId && (K(c.batchId >= r, 47524, { tr: r }), i = Bn(this.serializer, c)), l.done() }).next(() => i) } getHighestUnacknowledgedBatchId(e) { const t = IDBKeyRange.upperBound([this.userId, Number.POSITIVE_INFINITY]); let r = zn; return Jt(e).ee({ index: Hn, range: t, reverse: !0 }, (s, i, o) => { r = i.batchId, o.done() }).next(() => r) } getAllMutationBatches(e) { const t = IDBKeyRange.bound([this.userId, zn], [this.userId, Number.POSITIVE_INFINITY]); return Jt(e).J(Hn, t).next(r => r.map(s => Bn(this.serializer, s))) } getAllMutationBatchesAffectingDocumentKey(e, t) { const r = Fo(this.userId, t.path), s = IDBKeyRange.lowerBound(r), i = []; return Cr(e).ee({ range: s }, (o, c, l) => { const [u, d, f] = o, p = yt(d); if (u === this.userId && t.path.isEqual(p)) return Jt(e).get(f).next(y => { if (!y) throw j(61480, { nr: o, batchId: f }); K(y.userId === this.userId, 10503, "Unexpected user for mutation batch", { userId: y.userId, batchId: f }), i.push(Bn(this.serializer, y)) }); l.done() }).next(() => i) } getAllMutationBatchesAffectingDocumentKeys(e, t) { let r = new oe(Y); const s = []; return t.forEach(i => { const o = Fo(this.userId, i.path), c = IDBKeyRange.lowerBound(o), l = Cr(e).ee({ range: c }, (u, d, f) => { const [p, y, R] = u, k = yt(y); p === this.userId && i.path.isEqual(k) ? r = r.add(R) : f.done() }); s.push(l) }), A.waitFor(s).next(() => this.rr(e, r)) } getAllMutationBatchesAffectingQuery(e, t) { const r = t.path, s = r.length + 1, i = Fo(this.userId, r), o = IDBKeyRange.lowerBound(i); let c = new oe(Y); return Cr(e).ee({ range: o }, (l, u, d) => { const [f, p, y] = l, R = yt(p); f === this.userId && r.isPrefixOf(R) ? R.length === s && (c = c.add(y)) : d.done() }).next(() => this.rr(e, c)) } rr(e, t) { const r = [], s = []; return t.forEach(i => { s.push(Jt(e).get(i).next(o => { if (o === null) throw j(35274, { batchId: i }); K(o.userId === this.userId, 9748, "Unexpected user for mutation batch", { userId: o.userId, batchId: i }), r.push(Bn(this.serializer, o)) })) }), A.waitFor(s).next(() => r) } removeMutationBatch(e, t) { return wy(e.le, this.userId, t).next(r => (e.addOnCommittedListener(() => { this.ir(t.batchId) }), A.forEach(r, s => this.referenceDelegate.markPotentiallyOrphaned(e, s)))) } ir(e) { delete this.Xn[e] } performConsistencyCheck(e) { return this.checkEmpty(e).next(t => { if (!t) return A.resolve(); const r = IDBKeyRange.lowerBound(function (o) { return [o] }(this.userId)), s = []; return Cr(e).ee({ range: r }, (i, o, c) => { if (i[0] === this.userId) { const l = yt(i[1]); s.push(l) } else c.done() }).next(() => { K(s.length === 0, 56720, { sr: s.map(i => i.canonicalString()) }) }) }) } containsKey(e, t) { return vy(e, this.userId, t) } _r(e) { return Sy(e).get(this.userId).next(t => t || { userId: this.userId, lastAcknowledgedBatchId: zn, lastStreamToken: "" }) } } function vy(n, e, t) { const r = Fo(e, t.path), s = r[1], i = IDBKeyRange.lowerBound(r); let o = !1; return Cr(n).ee({ range: i, X: !0 }, (c, l, u) => { const [d, f, p] = c; d === e && f === s && (o = !0), u.done() }).next(() => o) } function Jt(n) { return ke(n, lt) } function Cr(n) { return ke(n, Kr) } function Sy(n) { return ke(n, Si) }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nr { constructor(e) { this.ar = e } next() { return this.ar += 2, this.ar } static ur() { return new nr(0) } static cr() { return new nr(-1) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OA { constructor(e, t) { this.referenceDelegate = e, this.serializer = t } allocateTargetId(e) { return this.lr(e).next(t => { const r = new nr(t.highestTargetId); return t.highestTargetId = r.next(), this.hr(e, t).next(() => t.highestTargetId) }) } getLastRemoteSnapshotVersion(e) { return this.lr(e).next(t => G.fromTimestamp(new se(t.lastRemoteSnapshotVersion.seconds, t.lastRemoteSnapshotVersion.nanoseconds))) } getHighestSequenceNumber(e) { return this.lr(e).next(t => t.highestListenSequenceNumber) } setTargetsMetadata(e, t, r) { return this.lr(e).next(s => (s.highestListenSequenceNumber = t, r && (s.lastRemoteSnapshotVersion = r.toTimestamp()), t > s.highestListenSequenceNumber && (s.highestListenSequenceNumber = t), this.hr(e, s))) } addTargetData(e, t) { return this.Pr(e, t).next(() => this.lr(e).next(r => (r.targetCount += 1, this.Tr(t, r), this.hr(e, r)))) } updateTargetData(e, t) { return this.Pr(e, t) } removeTargetData(e, t) { return this.removeMatchingKeysForTargetId(e, t.targetId).next(() => Er(e).delete(t.targetId)).next(() => this.lr(e)).next(r => (K(r.targetCount > 0, 8065), r.targetCount -= 1, this.hr(e, r))) } removeTargets(e, t, r) { let s = 0; const i = []; return Er(e).ee((o, c) => { const l = Qs(c); l.sequenceNumber <= t && r.get(l.targetId) === null && (s++, i.push(this.removeTargetData(e, l))) }).next(() => A.waitFor(i)).next(() => s) } forEachTarget(e, t) { return Er(e).ee((r, s) => { const i = Qs(s); t(i) }) } lr(e) { return Fm(e).get(ua).next(t => (K(t !== null, 2888), t)) } hr(e, t) { return Fm(e).put(ua, t) } Pr(e, t) { return Er(e).put(_y(this.serializer, t)) } Tr(e, t) { let r = !1; return e.targetId > t.highestTargetId && (t.highestTargetId = e.targetId, r = !0), e.sequenceNumber > t.highestListenSequenceNumber && (t.highestListenSequenceNumber = e.sequenceNumber, r = !0), r } getTargetCount(e) { return this.lr(e).next(t => t.targetCount) } getTargetData(e, t) { const r = Zn(t), s = IDBKeyRange.bound([r, Number.NEGATIVE_INFINITY], [r, Number.POSITIVE_INFINITY]); let i = null; return Er(e).ee({ range: s, index: g_ }, (o, c, l) => { const u = Qs(c); Hi(t, u.target) && (i = u, l.done()) }).next(() => i) } addMatchingKeys(e, t, r) { const s = [], i = nn(e); return t.forEach(o => { const c = $e(o.path); s.push(i.put({ targetId: r, path: c })), s.push(this.referenceDelegate.addReference(e, r, o)) }), A.waitFor(s) } removeMatchingKeys(e, t, r) { const s = nn(e); return A.forEach(t, i => { const o = $e(i.path); return A.waitFor([s.delete([r, o]), this.referenceDelegate.removeReference(e, r, i)]) }) } removeMatchingKeysForTargetId(e, t) { const r = nn(e), s = IDBKeyRange.bound([t], [t + 1], !1, !0); return r.delete(s) } getMatchingKeysForTargetId(e, t) { const r = IDBKeyRange.bound([t], [t + 1], !1, !0), s = nn(e); let i = ee(); return s.ee({ range: r, X: !0 }, (o, c, l) => { const u = yt(o[1]), d = new $(u); i = i.add(d) }).next(() => i) } containsKey(e, t) { const r = $e(t.path), s = IDBKeyRange.bound([r], [i_(r)], !1, !0); let i = 0; return nn(e).ee({ index: ah, X: !0, range: s }, ([o, c], l, u) => { o !== 0 && (i++, u.done()) }).next(() => i > 0) } At(e, t) { return Er(e).get(t).next(r => r ? Qs(r) : null) } } function Er(n) { return ke(n, Gr) } function Fm(n) { return ke(n, Kn) } function nn(n) { return ke(n, Qr) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bm = "LruGarbageCollector", Ay = 1048576; function Um([n, e], [t, r]) { const s = Y(n, t); return s === 0 ? Y(e, r) : s } class FA { constructor(e) { this.Ir = e, this.buffer = new oe(Um), this.Er = 0 } dr() { return ++this.Er } Ar(e) { const t = [e, this.dr()]; if (this.buffer.size < this.Ir) this.buffer = this.buffer.add(t); else { const r = this.buffer.last(); Um(t, r) < 0 && (this.buffer = this.buffer.delete(r).add(t)) } } get maxValue() { return this.buffer.last()[0] } } class by { constructor(e, t, r) { this.garbageCollector = e, this.asyncQueue = t, this.localStore = r, this.Rr = null } start() { this.garbageCollector.params.cacheSizeCollectionThreshold !== -1 && this.Vr(6e4) } stop() { this.Rr && (this.Rr.cancel(), this.Rr = null) } get started() { return this.Rr !== null } Vr(e) { L(Bm, `Garbage collection scheduled in ${e}ms`), this.Rr = this.asyncQueue.enqueueAfterDelay("lru_garbage_collection", e, async () => { this.Rr = null; try { await this.localStore.collectGarbage(this.garbageCollector) } catch (t) { An(t) ? L(Bm, "Ignoring IndexedDB error during garbage collection: ", t) : await Sn(t) } await this.Vr(3e5) }) } } class BA {
  constructor(e, t) { this.mr = e, this.params = t } calculateTargetCount(e, t) { return this.mr.gr(e).next(r => Math.floor(t / 100 * r)) } nthSequenceNumber(e, t) { if (t === 0) return A.resolve(Qe.ce); const r = new FA(t); return this.mr.forEachTarget(e, s => r.Ar(s.sequenceNumber)).next(() => this.mr.pr(e, s => r.Ar(s))).next(() => r.maxValue) } removeTargets(e, t, r) { return this.mr.removeTargets(e, t, r) } removeOrphanedDocuments(e, t) { return this.mr.removeOrphanedDocuments(e, t) } collect(e, t) { return this.params.cacheSizeCollectionThreshold === -1 ? (L("LruGarbageCollector", "Garbage collection skipped; disabled"), A.resolve(Om)) : this.getCacheSize(e).next(r => r < this.params.cacheSizeCollectionThreshold ? (L("LruGarbageCollector", `Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`), Om) : this.yr(e, t)) } getCacheSize(e) { return this.mr.getCacheSize(e) } yr(e, t) {
    let r, s, i, o, c, l, u; const d = Date.now(); return this.calculateTargetCount(e, this.params.percentileToCollect).next(f => (f > this.params.maximumSequenceNumbersToCollect ? (L("LruGarbageCollector", `Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`), s = this.params.maximumSequenceNumbersToCollect) : s = f, o = Date.now(), this.nthSequenceNumber(e, s))).next(f => (r = f, c = Date.now(), this.removeTargets(e, r, t))).next(f => (i = f, l = Date.now(), this.removeOrphanedDocuments(e, r))).next(f => (u = Date.now(), Sr() <= re.DEBUG && L("LruGarbageCollector", `LRU Garbage Collection
	Counted targets in ${o - d}ms
	Determined least recently used ${s} in ` + (c - o) + `ms
	Removed ${i} targets in ` + (l - c) + `ms
	Removed ${f} documents in ` + (u - l) + `ms
Total Duration: ${u - d}ms`), A.resolve({ didRun: !0, sequenceNumbersCollected: s, targetsRemoved: i, documentsRemoved: f })))
  }
} function Ry(n, e) { return new BA(n, e) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UA { constructor(e, t) { this.db = e, this.garbageCollector = Ry(this, t) } gr(e) { const t = this.wr(e); return this.db.getTargetCache().getTargetCount(e).next(r => t.next(s => r + s)) } wr(e) { let t = 0; return this.pr(e, r => { t++ }).next(() => t) } forEachTarget(e, t) { return this.db.getTargetCache().forEachTarget(e, t) } pr(e, t) { return this.Sr(e, (r, s) => t(s)) } addReference(e, t, r) { return To(e, r) } removeReference(e, t, r) { return To(e, r) } removeTargets(e, t, r) { return this.db.getTargetCache().removeTargets(e, t, r) } markPotentiallyOrphaned(e, t) { return To(e, t) } br(e, t) { return function (s, i) { let o = !1; return Sy(s).te(c => vy(s, c, i).next(l => (l && (o = !0), A.resolve(!l)))).next(() => o) }(e, t) } removeOrphanedDocuments(e, t) { const r = this.db.getRemoteDocumentCache().newChangeBuffer(), s = []; let i = 0; return this.Sr(e, (o, c) => { if (c <= t) { const l = this.br(e, o).next(u => { if (!u) return i++, r.getEntry(e, o).next(() => (r.removeEntry(o, G.min()), nn(e).delete(function (f) { return [0, $e(f.path)] }(o)))) }); s.push(l) } }).next(() => A.waitFor(s)).next(() => r.apply(e)).next(() => i) } removeTarget(e, t) { const r = t.withSequenceNumber(e.currentSequenceNumber); return this.db.getTargetCache().updateTargetData(e, r) } updateLimboDocument(e, t) { return To(e, t) } Sr(e, t) { const r = nn(e); let s, i = Qe.ce; return r.ee({ index: ah }, ([o, c], { path: l, sequenceNumber: u }) => { o === 0 ? (i !== Qe.ce && t(new $(yt(s)), i), i = u, s = l) : i = Qe.ce }).next(() => { i !== Qe.ce && t(new $(yt(s)), i) }) } getCacheSize(e) { return this.db.getRemoteDocumentCache().getSize(e) } } function To(n, e) { return nn(n).put(function (r, s) { return { targetId: 0, path: $e(r.path), sequenceNumber: s } }(e, n.currentSequenceNumber)) }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cy { constructor() { this.changes = new Ht(e => e.toString(), (e, t) => e.isEqual(t)), this.changesApplied = !1 } addEntry(e) { this.assertNotApplied(), this.changes.set(e.key, e) } removeEntry(e, t) { this.assertNotApplied(), this.changes.set(e, ye.newInvalidDocument(e).setReadTime(t)) } getEntry(e, t) { this.assertNotApplied(); const r = this.changes.get(t); return r !== void 0 ? A.resolve(r) : this.getFromCache(e, t) } getEntries(e, t) { return this.getAllFromCache(e, t) } apply(e) { return this.assertNotApplied(), this.changesApplied = !0, this.applyChanges(e) } assertNotApplied() { } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $A { constructor(e) { this.serializer = e } setIndexManager(e) { this.indexManager = e } addEntry(e, t, r) { return xn(e).put(r) } removeEntry(e, t, r) { return xn(e).delete(function (i, o) { const c = i.path.toArray(); return [c.slice(0, c.length - 2), c[c.length - 2], _a(o), c[c.length - 1]] }(t, r)) } updateMetadata(e, t) { return this.getMetadata(e).next(r => (r.byteSize += t, this.Dr(e, r))) } getEntry(e, t) { let r = ye.newInvalidDocument(t); return xn(e).ee({ index: Bo, range: IDBKeyRange.only(qs(t)) }, (s, i) => { r = this.Cr(t, i) }).next(() => r) } vr(e, t) { let r = { size: 0, document: ye.newInvalidDocument(t) }; return xn(e).ee({ index: Bo, range: IDBKeyRange.only(qs(t)) }, (s, i) => { r = { document: this.Cr(t, i), size: Ea(i) } }).next(() => r) } getEntries(e, t) { let r = tt(); return this.Fr(e, t, (s, i) => { const o = this.Cr(s, i); r = r.insert(s, o) }).next(() => r) } Mr(e, t) { let r = tt(), s = new ue($.comparator); return this.Fr(e, t, (i, o) => { const c = this.Cr(i, o); r = r.insert(i, c), s = s.insert(i, Ea(o)) }).next(() => ({ documents: r, Or: s })) } Fr(e, t, r) { if (t.isEmpty()) return A.resolve(); let s = new oe(Hm); t.forEach(l => s = s.add(l)); const i = IDBKeyRange.bound(qs(s.first()), qs(s.last())), o = s.getIterator(); let c = o.getNext(); return xn(e).ee({ index: Bo, range: i }, (l, u, d) => { const f = $.fromSegments([...u.prefixPath, u.collectionGroup, u.documentId]); for (; c && Hm(c, f) < 0;)r(c, null), c = o.getNext(); c && c.isEqual(f) && (r(c, u), c = o.hasNext() ? o.getNext() : null), c ? d.j(qs(c)) : d.done() }).next(() => { for (; c;)r(c, null), c = o.hasNext() ? o.getNext() : null }) } getDocumentsMatchingQuery(e, t, r, s, i) { const o = t.path, c = [o.popLast().toArray(), o.lastSegment(), _a(r.readTime), r.documentKey.path.isEmpty() ? "" : r.documentKey.path.lastSegment()], l = [o.popLast().toArray(), o.lastSegment(), [Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER], ""]; return xn(e).J(IDBKeyRange.bound(c, l, !0)).next(u => { i == null || i.incrementDocumentReadCount(u.length); let d = tt(); for (const f of u) { const p = this.Cr($.fromSegments(f.prefixPath.concat(f.collectionGroup, f.documentId)), f); p.isFoundDocument() && (ji(t, p) || s.has(p.key)) && (d = d.insert(p.key, p)) } return d }) } getAllFromCollectionGroup(e, t, r, s) { let i = tt(); const o = qm(t, r), c = qm(t, ot.max()); return xn(e).ee({ index: p_, range: IDBKeyRange.bound(o, c, !0) }, (l, u, d) => { const f = this.Cr($.fromSegments(u.prefixPath.concat(u.collectionGroup, u.documentId)), u); i = i.insert(f.key, f), i.size === s && d.done() }).next(() => i) } newChangeBuffer(e) { return new qA(this, !!e && e.trackRemovals) } getSize(e) { return this.getMetadata(e).next(t => t.byteSize) } getMetadata(e) { return $m(e).get(nu).next(t => (K(!!t, 20021), t)) } Dr(e, t) { return $m(e).put(nu, t) } Cr(e, t) { if (t) { const r = RA(this.serializer, t); if (!(r.isNoDocument() && r.version.isEqual(G.min()))) return r } return ye.newInvalidDocument(e) } } function Py(n) { return new $A(n) } class qA extends Cy { constructor(e, t) { super(), this.Nr = e, this.trackRemovals = t, this.Br = new Ht(r => r.toString(), (r, s) => r.isEqual(s)) } applyChanges(e) { const t = []; let r = 0, s = new oe((i, o) => Y(i.canonicalString(), o.canonicalString())); return this.changes.forEach((i, o) => { const c = this.Br.get(i); if (t.push(this.Nr.removeEntry(e, i, c.readTime)), o.isValidDocument()) { const l = Sm(this.Nr.serializer, o); s = s.add(i.path.popLast()); const u = Ea(l); r += u - c.size, t.push(this.Nr.addEntry(e, i, l)) } else if (r -= c.size, this.trackRemovals) { const l = Sm(this.Nr.serializer, o.convertToNoDocument(G.min())); t.push(this.Nr.addEntry(e, i, l)) } }), s.forEach(i => { t.push(this.Nr.indexManager.addToCollectionParentIndex(e, i)) }), t.push(this.Nr.updateMetadata(e, r)), A.waitFor(t) } getFromCache(e, t) { return this.Nr.vr(e, t).next(r => (this.Br.set(t, { size: r.size, readTime: r.document.readTime }), r.document)) } getAllFromCache(e, t) { return this.Nr.Mr(e, t).next(({ documents: r, Or: s }) => (s.forEach((i, o) => { this.Br.set(i, { size: o, readTime: r.get(i).readTime }) }), r)) } } function $m(n) { return ke(n, Ai) } function xn(n) { return ke(n, la) } function qs(n) { const e = n.path.toArray(); return [e.slice(0, e.length - 2), e[e.length - 2], e[e.length - 1]] } function qm(n, e) { const t = e.documentKey.path.toArray(); return [n, _a(e.readTime), t.slice(0, t.length - 2), t.length > 0 ? t[t.length - 1] : ""] } function Hm(n, e) { const t = n.path.toArray(), r = e.path.toArray(); let s = 0; for (let i = 0; i < t.length - 2 && i < r.length - 2; ++i)if (s = Y(t[i], r[i]), s) return s; return s = Y(t.length, r.length), s || (s = Y(t[t.length - 2], r[r.length - 2]), s || Y(t[t.length - 1], r[r.length - 1])) }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HA { constructor(e, t) { this.overlayedDocument = e, this.mutatedFields = t } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ky { constructor(e, t, r, s) { this.remoteDocumentCache = e, this.mutationQueue = t, this.documentOverlayCache = r, this.indexManager = s } getDocument(e, t) { let r = null; return this.documentOverlayCache.getOverlay(e, t).next(s => (r = s, this.remoteDocumentCache.getEntry(e, t))).next(s => (r !== null && li(r.mutation, s, ct.empty(), se.now()), s)) } getDocuments(e, t) { return this.remoteDocumentCache.getEntries(e, t).next(r => this.getLocalViewOfDocuments(e, r, ee()).next(() => r)) } getLocalViewOfDocuments(e, t, r = ee()) { const s = Et(); return this.populateOverlays(e, s, t).next(() => this.computeViews(e, t, s, r).next(i => { let o = Ks(); return i.forEach((c, l) => { o = o.insert(c, l.overlayedDocument) }), o })) } getOverlayedDocuments(e, t) { const r = Et(); return this.populateOverlays(e, r, t).next(() => this.computeViews(e, t, r, ee())) } populateOverlays(e, t, r) { const s = []; return r.forEach(i => { t.has(i) || s.push(i) }), this.documentOverlayCache.getOverlays(e, s).next(i => { i.forEach((o, c) => { t.set(o, c) }) }) } computeViews(e, t, r, s) { let i = tt(); const o = ci(), c = function () { return ci() }(); return t.forEach((l, u) => { const d = r.get(u.key); s.has(u.key) && (d === void 0 || d.mutation instanceof bn) ? i = i.insert(u.key, u) : d !== void 0 ? (o.set(u.key, d.mutation.getFieldMask()), li(d.mutation, u, d.mutation.getFieldMask(), se.now())) : o.set(u.key, ct.empty()) }), this.recalculateAndSaveOverlays(e, i).next(l => (l.forEach((u, d) => o.set(u, d)), t.forEach((u, d) => c.set(u, new HA(d, o.get(u) ?? null))), c)) } recalculateAndSaveOverlays(e, t) { const r = ci(); let s = new ue((o, c) => o - c), i = ee(); return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e, t).next(o => { for (const c of o) c.keys().forEach(l => { const u = t.get(l); if (u === null) return; let d = r.get(l) || ct.empty(); d = c.applyToLocalView(u, d), r.set(l, d); const f = (s.get(c.batchId) || ee()).add(l); s = s.insert(c.batchId, f) }) }).next(() => { const o = [], c = s.getReverseIterator(); for (; c.hasNext();) { const l = c.getNext(), u = l.key, d = l.value, f = K_(); d.forEach(p => { if (!i.has(p)) { const y = Z_(t.get(p), r.get(p)); y !== null && f.set(p, y), i = i.add(p) } }), o.push(this.documentOverlayCache.saveOverlays(e, u, f)) } return A.waitFor(o) }).next(() => r) } recalculateAndSaveOverlaysForDocumentKeys(e, t) { return this.remoteDocumentCache.getEntries(e, t).next(r => this.recalculateAndSaveOverlays(e, r)) } getDocumentsMatchingQuery(e, t, r, s) { return function (o) { return $.isDocumentKey(o.path) && o.collectionGroup === null && o.filters.length === 0 }(t) ? this.getDocumentsMatchingDocumentQuery(e, t.path) : GS(t) ? this.getDocumentsMatchingCollectionGroupQuery(e, t, r, s) : this.getDocumentsMatchingCollectionQuery(e, t, r, s) } getNextDocuments(e, t, r, s) { return this.remoteDocumentCache.getAllFromCollectionGroup(e, t, r, s).next(i => { const o = s - i.size > 0 ? this.documentOverlayCache.getOverlaysForCollectionGroup(e, t, r.largestBatchId, s - i.size) : A.resolve(Et()); let c = zr, l = i; return o.next(u => A.forEach(u, (d, f) => (c < f.largestBatchId && (c = f.largestBatchId), i.get(d) ? A.resolve() : this.remoteDocumentCache.getEntry(e, d).next(p => { l = l.insert(d, p) }))).next(() => this.populateOverlays(e, u, i)).next(() => this.computeViews(e, l, u, ee())).next(d => ({ batchId: c, changes: z_(d) }))) }) } getDocumentsMatchingDocumentQuery(e, t) { return this.getDocument(e, new $(t)).next(r => { let s = Ks(); return r.isFoundDocument() && (s = s.insert(r.key, r)), s }) } getDocumentsMatchingCollectionGroupQuery(e, t, r, s) { const i = t.collectionGroup; let o = Ks(); return this.indexManager.getCollectionParents(e, i).next(c => A.forEach(c, l => { const u = function (f, p) { return new cc(p, null, f.explicitOrderBy.slice(), f.filters.slice(), f.limit, f.limitType, f.startAt, f.endAt) }(t, l.child(i)); return this.getDocumentsMatchingCollectionQuery(e, u, r, s).next(d => { d.forEach((f, p) => { o = o.insert(f, p) }) }) }).next(() => o)) } getDocumentsMatchingCollectionQuery(e, t, r, s) { let i; return this.documentOverlayCache.getOverlaysForCollection(e, t.path, r.largestBatchId).next(o => (i = o, this.remoteDocumentCache.getDocumentsMatchingQuery(e, t, r, i, s))).next(o => { i.forEach((l, u) => { const d = u.getKey(); o.get(d) === null && (o = o.insert(d, ye.newInvalidDocument(d))) }); let c = Ks(); return o.forEach((l, u) => { const d = i.get(l); d !== void 0 && li(d.mutation, u, ct.empty(), se.now()), ji(t, u) && (c = c.insert(l, u)) }), c }) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jA { constructor(e) { this.serializer = e, this.Lr = new Map, this.kr = new Map } getBundleMetadata(e, t) { return A.resolve(this.Lr.get(t)) } saveBundleMetadata(e, t) { return this.Lr.set(t.id, function (s) { return { id: s.id, version: s.version, createTime: We(s.createTime) } }(t)), A.resolve() } getNamedQuery(e, t) { return A.resolve(this.kr.get(t)) } saveNamedQuery(e, t) { return this.kr.set(t.name, function (s) { return { name: s.name, query: yy(s.bundledQuery), readTime: We(s.readTime) } }(t)), A.resolve() } }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WA { constructor() { this.overlays = new ue($.comparator), this.qr = new Map } getOverlay(e, t) { return A.resolve(this.overlays.get(t)) } getOverlays(e, t) { const r = Et(); return A.forEach(t, s => this.getOverlay(e, s).next(i => { i !== null && r.set(s, i) })).next(() => r) } saveOverlays(e, t, r) { return r.forEach((s, i) => { this.St(e, t, i) }), A.resolve() } removeOverlaysForBatchId(e, t, r) { const s = this.qr.get(r); return s !== void 0 && (s.forEach(i => this.overlays = this.overlays.remove(i)), this.qr.delete(r)), A.resolve() } getOverlaysForCollection(e, t, r) { const s = Et(), i = t.length + 1, o = new $(t.child("")), c = this.overlays.getIteratorFrom(o); for (; c.hasNext();) { const l = c.getNext().value, u = l.getKey(); if (!t.isPrefixOf(u.path)) break; u.path.length === i && l.largestBatchId > r && s.set(l.getKey(), l) } return A.resolve(s) } getOverlaysForCollectionGroup(e, t, r, s) { let i = new ue((u, d) => u - d); const o = this.overlays.getIterator(); for (; o.hasNext();) { const u = o.getNext().value; if (u.getKey().getCollectionGroup() === t && u.largestBatchId > r) { let d = i.get(u.largestBatchId); d === null && (d = Et(), i = i.insert(u.largestBatchId, d)), d.set(u.getKey(), u) } } const c = Et(), l = i.getIterator(); for (; l.hasNext() && (l.getNext().value.forEach((u, d) => c.set(u, d)), !(c.size() >= s));); return A.resolve(c) } St(e, t, r) { const s = this.overlays.get(r.key); if (s !== null) { const o = this.qr.get(s.largestBatchId).delete(r.key); this.qr.set(s.largestBatchId, o) } this.overlays = this.overlays.insert(r.key, new Th(t, r)); let i = this.qr.get(t); i === void 0 && (i = ee(), this.qr.set(t, i)), this.qr.set(t, i.add(r.key)) } }/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zA { constructor() { this.sessionToken = Te.EMPTY_BYTE_STRING } getSessionToken(e) { return A.resolve(this.sessionToken) } setSessionToken(e, t) { return this.sessionToken = t, A.resolve() } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bh { constructor() { this.Qr = new oe(De.$r), this.Ur = new oe(De.Kr) } isEmpty() { return this.Qr.isEmpty() } addReference(e, t) { const r = new De(e, t); this.Qr = this.Qr.add(r), this.Ur = this.Ur.add(r) } Wr(e, t) { e.forEach(r => this.addReference(r, t)) } removeReference(e, t) { this.Gr(new De(e, t)) } zr(e, t) { e.forEach(r => this.removeReference(r, t)) } jr(e) { const t = new $(new ie([])), r = new De(t, e), s = new De(t, e + 1), i = []; return this.Ur.forEachInRange([r, s], o => { this.Gr(o), i.push(o.key) }), i } Jr() { this.Qr.forEach(e => this.Gr(e)) } Gr(e) { this.Qr = this.Qr.delete(e), this.Ur = this.Ur.delete(e) } Hr(e) { const t = new $(new ie([])), r = new De(t, e), s = new De(t, e + 1); let i = ee(); return this.Ur.forEachInRange([r, s], o => { i = i.add(o.key) }), i } containsKey(e) { const t = new De(e, 0), r = this.Qr.firstAfterOrEqual(t); return r !== null && e.isEqual(r.key) } } class De { constructor(e, t) { this.key = e, this.Yr = t } static $r(e, t) { return $.comparator(e.key, t.key) || Y(e.Yr, t.Yr) } static Kr(e, t) { return Y(e.Yr, t.Yr) || $.comparator(e.key, t.key) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KA { constructor(e, t) { this.indexManager = e, this.referenceDelegate = t, this.mutationQueue = [], this.tr = 1, this.Zr = new oe(De.$r) } checkEmpty(e) { return A.resolve(this.mutationQueue.length === 0) } addMutationBatch(e, t, r, s) { const i = this.tr; this.tr++, this.mutationQueue.length > 0 && this.mutationQueue[this.mutationQueue.length - 1]; const o = new Eh(i, t, r, s); this.mutationQueue.push(o); for (const c of s) this.Zr = this.Zr.add(new De(c.key, i)), this.indexManager.addToCollectionParentIndex(e, c.key.path.popLast()); return A.resolve(o) } lookupMutationBatch(e, t) { return A.resolve(this.Xr(t)) } getNextMutationBatchAfterBatchId(e, t) { const r = t + 1, s = this.ei(r), i = s < 0 ? 0 : s; return A.resolve(this.mutationQueue.length > i ? this.mutationQueue[i] : null) } getHighestUnacknowledgedBatchId() { return A.resolve(this.mutationQueue.length === 0 ? zn : this.tr - 1) } getAllMutationBatches(e) { return A.resolve(this.mutationQueue.slice()) } getAllMutationBatchesAffectingDocumentKey(e, t) { const r = new De(t, 0), s = new De(t, Number.POSITIVE_INFINITY), i = []; return this.Zr.forEachInRange([r, s], o => { const c = this.Xr(o.Yr); i.push(c) }), A.resolve(i) } getAllMutationBatchesAffectingDocumentKeys(e, t) { let r = new oe(Y); return t.forEach(s => { const i = new De(s, 0), o = new De(s, Number.POSITIVE_INFINITY); this.Zr.forEachInRange([i, o], c => { r = r.add(c.Yr) }) }), A.resolve(this.ti(r)) } getAllMutationBatchesAffectingQuery(e, t) { const r = t.path, s = r.length + 1; let i = r; $.isDocumentKey(i) || (i = i.child("")); const o = new De(new $(i), 0); let c = new oe(Y); return this.Zr.forEachWhile(l => { const u = l.key.path; return !!r.isPrefixOf(u) && (u.length === s && (c = c.add(l.Yr)), !0) }, o), A.resolve(this.ti(c)) } ti(e) { const t = []; return e.forEach(r => { const s = this.Xr(r); s !== null && t.push(s) }), t } removeMutationBatch(e, t) { K(this.ni(t.batchId, "removed") === 0, 55003), this.mutationQueue.shift(); let r = this.Zr; return A.forEach(t.mutations, s => { const i = new De(s.key, t.batchId); return r = r.delete(i), this.referenceDelegate.markPotentiallyOrphaned(e, s.key) }).next(() => { this.Zr = r }) } ir(e) { } containsKey(e, t) { const r = new De(t, 0), s = this.Zr.firstAfterOrEqual(r); return A.resolve(t.isEqual(s && s.key)) } performConsistencyCheck(e) { return this.mutationQueue.length, A.resolve() } ni(e, t) { return this.ei(e) } ei(e) { return this.mutationQueue.length === 0 ? 0 : e - this.mutationQueue[0].batchId } Xr(e) { const t = this.ei(e); return t < 0 || t >= this.mutationQueue.length ? null : this.mutationQueue[t] } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GA { constructor(e) { this.ri = e, this.docs = function () { return new ue($.comparator) }(), this.size = 0 } setIndexManager(e) { this.indexManager = e } addEntry(e, t) { const r = t.key, s = this.docs.get(r), i = s ? s.size : 0, o = this.ri(t); return this.docs = this.docs.insert(r, { document: t.mutableCopy(), size: o }), this.size += o - i, this.indexManager.addToCollectionParentIndex(e, r.path.popLast()) } removeEntry(e) { const t = this.docs.get(e); t && (this.docs = this.docs.remove(e), this.size -= t.size) } getEntry(e, t) { const r = this.docs.get(t); return A.resolve(r ? r.document.mutableCopy() : ye.newInvalidDocument(t)) } getEntries(e, t) { let r = tt(); return t.forEach(s => { const i = this.docs.get(s); r = r.insert(s, i ? i.document.mutableCopy() : ye.newInvalidDocument(s)) }), A.resolve(r) } getDocumentsMatchingQuery(e, t, r, s) { let i = tt(); const o = t.path, c = new $(o.child("__id-9223372036854775808__")), l = this.docs.getIteratorFrom(c); for (; l.hasNext();) { const { key: u, value: { document: d } } = l.getNext(); if (!o.isPrefixOf(u.path)) break; u.path.length > o.length + 1 || ih(l_(d), r) <= 0 || (s.has(d.key) || ji(t, d)) && (i = i.insert(d.key, d.mutableCopy())) } return A.resolve(i) } getAllFromCollectionGroup(e, t, r, s) { j(9500) } ii(e, t) { return A.forEach(this.docs, r => t(r)) } newChangeBuffer(e) { return new QA(this) } getSize(e) { return A.resolve(this.size) } } class QA extends Cy { constructor(e) { super(), this.Nr = e } applyChanges(e) { const t = []; return this.changes.forEach((r, s) => { s.isValidDocument() ? t.push(this.Nr.addEntry(e, s)) : this.Nr.removeEntry(r) }), A.waitFor(t) } getFromCache(e, t) { return this.Nr.getEntry(e, t) } getAllFromCache(e, t) { return this.Nr.getEntries(e, t) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XA { constructor(e) { this.persistence = e, this.si = new Ht(t => Zn(t), Hi), this.lastRemoteSnapshotVersion = G.min(), this.highestTargetId = 0, this.oi = 0, this._i = new bh, this.targetCount = 0, this.ai = nr.ur() } forEachTarget(e, t) { return this.si.forEach((r, s) => t(s)), A.resolve() } getLastRemoteSnapshotVersion(e) { return A.resolve(this.lastRemoteSnapshotVersion) } getHighestSequenceNumber(e) { return A.resolve(this.oi) } allocateTargetId(e) { return this.highestTargetId = this.ai.next(), A.resolve(this.highestTargetId) } setTargetsMetadata(e, t, r) { return r && (this.lastRemoteSnapshotVersion = r), t > this.oi && (this.oi = t), A.resolve() } Pr(e) { this.si.set(e.target, e); const t = e.targetId; t > this.highestTargetId && (this.ai = new nr(t), this.highestTargetId = t), e.sequenceNumber > this.oi && (this.oi = e.sequenceNumber) } addTargetData(e, t) { return this.Pr(t), this.targetCount += 1, A.resolve() } updateTargetData(e, t) { return this.Pr(t), A.resolve() } removeTargetData(e, t) { return this.si.delete(t.target), this._i.jr(t.targetId), this.targetCount -= 1, A.resolve() } removeTargets(e, t, r) { let s = 0; const i = []; return this.si.forEach((o, c) => { c.sequenceNumber <= t && r.get(c.targetId) === null && (this.si.delete(o), i.push(this.removeMatchingKeysForTargetId(e, c.targetId)), s++) }), A.waitFor(i).next(() => s) } getTargetCount(e) { return A.resolve(this.targetCount) } getTargetData(e, t) { const r = this.si.get(t) || null; return A.resolve(r) } addMatchingKeys(e, t, r) { return this._i.Wr(t, r), A.resolve() } removeMatchingKeys(e, t, r) { this._i.zr(t, r); const s = this.persistence.referenceDelegate, i = []; return s && t.forEach(o => { i.push(s.markPotentiallyOrphaned(e, o)) }), A.waitFor(i) } removeMatchingKeysForTargetId(e, t) { return this._i.jr(t), A.resolve() } getMatchingKeysForTargetId(e, t) { const r = this._i.Hr(t); return A.resolve(r) } containsKey(e, t) { return A.resolve(this._i.containsKey(t)) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rh { constructor(e, t) { this.ui = {}, this.overlays = {}, this.ci = new Qe(0), this.li = !1, this.li = !0, this.hi = new zA, this.referenceDelegate = e(this), this.Pi = new XA(this), this.indexManager = new LA, this.remoteDocumentCache = function (s) { return new GA(s) }(r => this.referenceDelegate.Ti(r)), this.serializer = new gy(t), this.Ii = new jA(this.serializer) } start() { return Promise.resolve() } shutdown() { return this.li = !1, Promise.resolve() } get started() { return this.li } setDatabaseDeletedListener() { } setNetworkEnabled() { } getIndexManager(e) { return this.indexManager } getDocumentOverlayCache(e) { let t = this.overlays[e.toKey()]; return t || (t = new WA, this.overlays[e.toKey()] = t), t } getMutationQueue(e, t) { let r = this.ui[e.toKey()]; return r || (r = new KA(t, this.referenceDelegate), this.ui[e.toKey()] = r), r } getGlobalsCache() { return this.hi } getTargetCache() { return this.Pi } getRemoteDocumentCache() { return this.remoteDocumentCache } getBundleCache() { return this.Ii } runTransaction(e, t, r) { L("MemoryPersistence", "Starting transaction:", e); const s = new YA(this.ci.next()); return this.referenceDelegate.Ei(), r(s).next(i => this.referenceDelegate.di(s).next(() => i)).toPromise().then(i => (s.raiseOnCommittedEvent(), i)) } Ai(e, t) { return A.or(Object.values(this.ui).map(r => () => r.containsKey(e, t))) } } class YA extends h_ { constructor(e) { super(), this.currentSequenceNumber = e } } class pc { constructor(e) { this.persistence = e, this.Ri = new bh, this.Vi = null } static mi(e) { return new pc(e) } get fi() { if (this.Vi) return this.Vi; throw j(60996) } addReference(e, t, r) { return this.Ri.addReference(r, t), this.fi.delete(r.toString()), A.resolve() } removeReference(e, t, r) { return this.Ri.removeReference(r, t), this.fi.add(r.toString()), A.resolve() } markPotentiallyOrphaned(e, t) { return this.fi.add(t.toString()), A.resolve() } removeTarget(e, t) { this.Ri.jr(t.targetId).forEach(s => this.fi.add(s.toString())); const r = this.persistence.getTargetCache(); return r.getMatchingKeysForTargetId(e, t.targetId).next(s => { s.forEach(i => this.fi.add(i.toString())) }).next(() => r.removeTargetData(e, t)) } Ei() { this.Vi = new Set } di(e) { const t = this.persistence.getRemoteDocumentCache().newChangeBuffer(); return A.forEach(this.fi, r => { const s = $.fromPath(r); return this.gi(e, s).next(i => { i || t.removeEntry(s, G.min()) }) }).next(() => (this.Vi = null, t.apply(e))) } updateLimboDocument(e, t) { return this.gi(e, t).next(r => { r ? this.fi.delete(t.toString()) : this.fi.add(t.toString()) }) } Ti(e) { return 0 } gi(e, t) { return A.or([() => A.resolve(this.Ri.containsKey(t)), () => this.persistence.getTargetCache().containsKey(e, t), () => this.persistence.Ai(e, t)]) } } class Ia { constructor(e, t) { this.persistence = e, this.pi = new Ht(r => $e(r.path), (r, s) => r.isEqual(s)), this.garbageCollector = Ry(this, t) } static mi(e, t) { return new Ia(e, t) } Ei() { } di(e) { return A.resolve() } forEachTarget(e, t) { return this.persistence.getTargetCache().forEachTarget(e, t) } gr(e) { const t = this.wr(e); return this.persistence.getTargetCache().getTargetCount(e).next(r => t.next(s => r + s)) } wr(e) { let t = 0; return this.pr(e, r => { t++ }).next(() => t) } pr(e, t) { return A.forEach(this.pi, (r, s) => this.br(e, r, s).next(i => i ? A.resolve() : t(s))) } removeTargets(e, t, r) { return this.persistence.getTargetCache().removeTargets(e, t, r) } removeOrphanedDocuments(e, t) { let r = 0; const s = this.persistence.getRemoteDocumentCache(), i = s.newChangeBuffer(); return s.ii(e, o => this.br(e, o, t).next(c => { c || (r++, i.removeEntry(o, G.min())) })).next(() => i.apply(e)).next(() => r) } markPotentiallyOrphaned(e, t) { return this.pi.set(t, e.currentSequenceNumber), A.resolve() } removeTarget(e, t) { const r = t.withSequenceNumber(e.currentSequenceNumber); return this.persistence.getTargetCache().updateTargetData(e, r) } addReference(e, t, r) { return this.pi.set(r, e.currentSequenceNumber), A.resolve() } removeReference(e, t, r) { return this.pi.set(r, e.currentSequenceNumber), A.resolve() } updateLimboDocument(e, t) { return this.pi.set(t, e.currentSequenceNumber), A.resolve() } Ti(e) { let t = e.key.toString().length; return e.isFoundDocument() && (t += $o(e.data.value)), t } br(e, t, r) { return A.or([() => this.persistence.Ai(e, t), () => this.persistence.getTargetCache().containsKey(e, t), () => { const s = this.pi.get(t); return A.resolve(s !== void 0 && s > r) }]) } getCacheSize(e) { return this.persistence.getRemoteDocumentCache().getSize(e) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JA { constructor(e) { this.serializer = e } k(e, t, r, s) { const i = new tc("createOrUpgrade", t); r < 1 && s >= 1 && (function (l) { l.createObjectStore(qi) }(e), function (l) { l.createObjectStore(Si, { keyPath: hS }), l.createObjectStore(lt, { keyPath: em, autoIncrement: !0 }).createIndex(Hn, tm, { unique: !0 }), l.createObjectStore(Kr) }(e), jm(e), function (l) { l.createObjectStore(On) }(e)); let o = A.resolve(); return r < 3 && s >= 3 && (r !== 0 && (function (l) { l.deleteObjectStore(Qr), l.deleteObjectStore(Gr), l.deleteObjectStore(Kn) }(e), jm(e)), o = o.next(() => function (l) { const u = l.store(Kn), d = { highestTargetId: 0, highestListenSequenceNumber: 0, lastRemoteSnapshotVersion: G.min().toTimestamp(), targetCount: 0 }; return u.put(ua, d) }(i))), r < 4 && s >= 4 && (r !== 0 && (o = o.next(() => function (l, u) { return u.store(lt).J().next(f => { l.deleteObjectStore(lt), l.createObjectStore(lt, { keyPath: em, autoIncrement: !0 }).createIndex(Hn, tm, { unique: !0 }); const p = u.store(lt), y = f.map(R => p.put(R)); return A.waitFor(y) }) }(e, i))), o = o.next(() => { (function (l) { l.createObjectStore(Xr, { keyPath: IS }) })(e) })), r < 5 && s >= 5 && (o = o.next(() => this.yi(i))), r < 6 && s >= 6 && (o = o.next(() => (function (l) { l.createObjectStore(Ai) }(e), this.wi(i)))), r < 7 && s >= 7 && (o = o.next(() => this.Si(i))), r < 8 && s >= 8 && (o = o.next(() => this.bi(e, i))), r < 9 && s >= 9 && (o = o.next(() => { (function (l) { l.objectStoreNames.contains("remoteDocumentChanges") && l.deleteObjectStore("remoteDocumentChanges") })(e) })), r < 10 && s >= 10 && (o = o.next(() => this.Di(i))), r < 11 && s >= 11 && (o = o.next(() => { (function (l) { l.createObjectStore(rc, { keyPath: TS }) })(e), function (l) { l.createObjectStore(sc, { keyPath: wS }) }(e) })), r < 12 && s >= 12 && (o = o.next(() => { (function (l) { const u = l.createObjectStore(ic, { keyPath: PS }); u.createIndex(su, kS, { unique: !1 }), u.createIndex(E_, NS, { unique: !1 }) })(e) })), r < 13 && s >= 13 && (o = o.next(() => function (l) { const u = l.createObjectStore(la, { keyPath: fS }); u.createIndex(Bo, mS), u.createIndex(p_, pS) }(e)).next(() => this.Ci(e, i)).next(() => e.deleteObjectStore(On))), r < 14 && s >= 14 && (o = o.next(() => this.Fi(e, i))), r < 15 && s >= 15 && (o = o.next(() => function (l) { l.createObjectStore(ch, { keyPath: vS, autoIncrement: !0 }).createIndex(ru, SS, { unique: !1 }), l.createObjectStore(si, { keyPath: AS }).createIndex(__, bS, { unique: !1 }), l.createObjectStore(ii, { keyPath: RS }).createIndex(y_, CS, { unique: !1 }) }(e))), r < 16 && s >= 16 && (o = o.next(() => { t.objectStore(si).clear() }).next(() => { t.objectStore(ii).clear() })), r < 17 && s >= 17 && (o = o.next(() => { (function (l) { l.createObjectStore(lh, { keyPath: MS }) })(e) })), r < 18 && s >= 18 && Gg() && (o = o.next(() => { t.objectStore(si).clear() }).next(() => { t.objectStore(ii).clear() })), o } wi(e) { let t = 0; return e.store(On).ee((r, s) => { t += Ea(s) }).next(() => { const r = { byteSize: t }; return e.store(Ai).put(nu, r) }) } yi(e) { const t = e.store(Si), r = e.store(lt); return t.J().next(s => A.forEach(s, i => { const o = IDBKeyRange.bound([i.userId, zn], [i.userId, i.lastAcknowledgedBatchId]); return r.J(Hn, o).next(c => A.forEach(c, l => { K(l.userId === i.userId, 18650, "Cannot process batch from unexpected user", { batchId: l.batchId }); const u = Bn(this.serializer, l); return wy(e, i.userId, u).next(() => { }) })) })) } Si(e) { const t = e.store(Qr), r = e.store(On); return e.store(Kn).get(ua).next(s => { const i = []; return r.ee((o, c) => { const l = new ie(o), u = function (f) { return [0, $e(f)] }(l); i.push(t.get(u).next(d => d ? A.resolve() : (f => t.put({ targetId: 0, path: $e(f), sequenceNumber: s.highestListenSequenceNumber }))(l))) }).next(() => A.waitFor(i)) }) } bi(e, t) { e.createObjectStore(bi, { keyPath: ES }); const r = t.store(bi), s = new Ah, i = o => { if (s.add(o)) { const c = o.lastSegment(), l = o.popLast(); return r.put({ collectionId: c, parent: $e(l) }) } }; return t.store(On).ee({ X: !0 }, (o, c) => { const l = new ie(o); return i(l.popLast()) }).next(() => t.store(Kr).ee({ X: !0 }, ([o, c, l], u) => { const d = yt(c); return i(d.popLast()) })) } Di(e) { const t = e.store(Gr); return t.ee((r, s) => { const i = Qs(s), o = _y(this.serializer, i); return t.put(o) }) } Ci(e, t) { const r = t.store(On), s = []; return r.ee((i, o) => { const c = t.store(la), l = function (f) { return f.document ? new $(ie.fromString(f.document.name).popFirst(5)) : f.noDocument ? $.fromSegments(f.noDocument.path) : f.unknownDocument ? $.fromSegments(f.unknownDocument.path) : j(36783) }(o).path.toArray(), u = { prefixPath: l.slice(0, l.length - 2), collectionGroup: l[l.length - 2], documentId: l[l.length - 1], readTime: o.readTime || [0, 0], unknownDocument: o.unknownDocument, noDocument: o.noDocument, document: o.document, hasCommittedMutations: !!o.hasCommittedMutations }; s.push(c.put(u)) }).next(() => A.waitFor(s)) } Fi(e, t) { const r = t.store(lt), s = Py(this.serializer), i = new Rh(pc.mi, this.serializer.yt); return r.J().next(o => { const c = new Map; return o.forEach(l => { let u = c.get(l.userId) ?? ee(); Bn(this.serializer, l).keys().forEach(d => u = u.add(d)), c.set(l.userId, u) }), A.forEach(c, (l, u) => { const d = new Be(u), f = fc.wt(this.serializer, d), p = i.getIndexManager(d), y = mc.wt(d, this.serializer, p, i.referenceDelegate); return new ky(s, y, f, p).recalculateAndSaveOverlaysForDocumentKeys(new iu(t, Qe.ce), l).next() }) }) } } function jm(n) { n.createObjectStore(Qr, { keyPath: _S }).createIndex(ah, yS, { unique: !0 }), n.createObjectStore(Gr, { keyPath: "targetId" }).createIndex(g_, gS, { unique: !0 }), n.createObjectStore(Kn) } const Zt = "IndexedDbPersistence", El = 18e5, Il = 5e3, Tl = "Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.", ZA = "main"; class Ch { constructor(e, t, r, s, i, o, c, l, u, d, f = 18) { if (this.allowTabSynchronization = e, this.persistenceKey = t, this.clientId = r, this.Mi = i, this.window = o, this.document = c, this.xi = u, this.Oi = d, this.Ni = f, this.ci = null, this.li = !1, this.isPrimary = !1, this.networkEnabled = !0, this.Bi = null, this.inForeground = !1, this.Li = null, this.ki = null, this.qi = Number.NEGATIVE_INFINITY, this.Qi = p => Promise.resolve(), !Ch.v()) throw new q(x.UNIMPLEMENTED, "This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled."); this.referenceDelegate = new UA(this, s), this.$i = t + ZA, this.serializer = new gy(l), this.Ui = new pn(this.$i, this.Ni, new JA(this.serializer)), this.hi = new PA, this.Pi = new OA(this.referenceDelegate, this.serializer), this.remoteDocumentCache = Py(this.serializer), this.Ii = new CA, this.window && this.window.localStorage ? this.Ki = this.window.localStorage : (this.Ki = null, d === !1 && Ee(Zt, "LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page.")) } start() { return this.Wi().then(() => { if (!this.isPrimary && !this.allowTabSynchronization) throw new q(x.FAILED_PRECONDITION, Tl); return this.Gi(), this.zi(), this.ji(), this.runTransaction("getHighestListenSequenceNumber", "readonly", e => this.Pi.getHighestSequenceNumber(e)) }).then(e => { this.ci = new Qe(e, this.xi) }).then(() => { this.li = !0 }).catch(e => (this.Ui && this.Ui.close(), Promise.reject(e))) } Ji(e) { return this.Qi = async t => { if (this.started) return e(t) }, e(this.isPrimary) } setDatabaseDeletedListener(e) { this.Ui.$(async t => { t.newVersion === null && await e() }) } setNetworkEnabled(e) { this.networkEnabled !== e && (this.networkEnabled = e, this.Mi.enqueueAndForget(async () => { this.started && await this.Wi() })) } Wi() { return this.runTransaction("updateClientMetadataAndTryBecomePrimary", "readwrite", e => wo(e).put({ clientId: this.clientId, updateTimeMs: Date.now(), networkEnabled: this.networkEnabled, inForeground: this.inForeground }).next(() => { if (this.isPrimary) return this.Hi(e).next(t => { t || (this.isPrimary = !1, this.Mi.enqueueRetryable(() => this.Qi(!1))) }) }).next(() => this.Yi(e)).next(t => this.isPrimary && !t ? this.Zi(e).next(() => !1) : !!t && this.Xi(e).next(() => !0))).catch(e => { if (An(e)) return L(Zt, "Failed to extend owner lease: ", e), this.isPrimary; if (!this.allowTabSynchronization) throw e; return L(Zt, "Releasing owner lease after error during lease refresh", e), !1 }).then(e => { this.isPrimary !== e && this.Mi.enqueueRetryable(() => this.Qi(e)), this.isPrimary = e }) } Hi(e) { return Hs(e).get(mr).next(t => A.resolve(this.es(t))) } ts(e) { return wo(e).delete(this.clientId) } async ns() { if (this.isPrimary && !this.rs(this.qi, El)) { this.qi = Date.now(); const e = await this.runTransaction("maybeGarbageCollectMultiClientState", "readwrite-primary", t => { const r = ke(t, Xr); return r.J().next(s => { const i = this.ss(s, El), o = s.filter(c => i.indexOf(c) === -1); return A.forEach(o, c => r.delete(c.clientId)).next(() => o) }) }).catch(() => []); if (this.Ki) for (const t of e) this.Ki.removeItem(this._s(t.clientId)) } } ji() { this.ki = this.Mi.enqueueAfterDelay("client_metadata_refresh", 4e3, () => this.Wi().then(() => this.ns()).then(() => this.ji())) } es(e) { return !!e && e.ownerId === this.clientId } Yi(e) { return this.Oi ? A.resolve(!0) : Hs(e).get(mr).next(t => { if (t !== null && this.rs(t.leaseTimestampMs, Il) && !this.us(t.ownerId)) { if (this.es(t) && this.networkEnabled) return !0; if (!this.es(t)) { if (!t.allowTabSynchronization) throw new q(x.FAILED_PRECONDITION, Tl); return !1 } } return !(!this.networkEnabled || !this.inForeground) || wo(e).J().next(r => this.ss(r, Il).find(s => { if (this.clientId !== s.clientId) { const i = !this.networkEnabled && s.networkEnabled, o = !this.inForeground && s.inForeground, c = this.networkEnabled === s.networkEnabled; if (i || o && c) return !0 } return !1 }) === void 0) }).next(t => (this.isPrimary !== t && L(Zt, `Client ${t ? "is" : "is not"} eligible for a primary lease.`), t)) } async shutdown() { this.li = !1, this.cs(), this.ki && (this.ki.cancel(), this.ki = null), this.ls(), this.hs(), await this.Ui.runTransaction("shutdown", "readwrite", [qi, Xr], e => { const t = new iu(e, Qe.ce); return this.Zi(t).next(() => this.ts(t)) }), this.Ui.close(), this.Ps() } ss(e, t) { return e.filter(r => this.rs(r.updateTimeMs, t) && !this.us(r.clientId)) } Ts() { return this.runTransaction("getActiveClients", "readonly", e => wo(e).J().next(t => this.ss(t, El).map(r => r.clientId))) } get started() { return this.li } getGlobalsCache() { return this.hi } getMutationQueue(e, t) { return mc.wt(e, this.serializer, t, this.referenceDelegate) } getTargetCache() { return this.Pi } getRemoteDocumentCache() { return this.remoteDocumentCache } getIndexManager(e) { return new VA(e, this.serializer.yt.databaseId) } getDocumentOverlayCache(e) { return fc.wt(this.serializer, e) } getBundleCache() { return this.Ii } runTransaction(e, t, r) { L(Zt, "Starting transaction:", e); const s = t === "readonly" ? "readonly" : "readwrite", i = function (l) { return l === 18 ? LS : l === 17 ? v_ : l === 16 ? xS : l === 15 ? uh : l === 14 ? w_ : l === 13 ? T_ : l === 12 ? DS : l === 11 ? I_ : void j(60245) }(this.Ni); let o; return this.Ui.runTransaction(e, s, i, c => (o = new iu(c, this.ci ? this.ci.next() : Qe.ce), t === "readwrite-primary" ? this.Hi(o).next(l => !!l || this.Yi(o)).next(l => { if (!l) throw Ee(`Failed to obtain primary lease for action '${e}'.`), this.isPrimary = !1, this.Mi.enqueueRetryable(() => this.Qi(!1)), new q(x.FAILED_PRECONDITION, u_); return r(o) }).next(l => this.Xi(o).next(() => l)) : this.Is(o).next(() => r(o)))).then(c => (o.raiseOnCommittedEvent(), c)) } Is(e) { return Hs(e).get(mr).next(t => { if (t !== null && this.rs(t.leaseTimestampMs, Il) && !this.us(t.ownerId) && !this.es(t) && !(this.Oi || this.allowTabSynchronization && t.allowTabSynchronization)) throw new q(x.FAILED_PRECONDITION, Tl) }) } Xi(e) { const t = { ownerId: this.clientId, allowTabSynchronization: this.allowTabSynchronization, leaseTimestampMs: Date.now() }; return Hs(e).put(mr, t) } static v() { return pn.v() } Zi(e) { const t = Hs(e); return t.get(mr).next(r => this.es(r) ? (L(Zt, "Releasing primary lease."), t.delete(mr)) : A.resolve()) } rs(e, t) { const r = Date.now(); return !(e < r - t) && (!(e > r) || (Ee(`Detected an update time that is in the future: ${e} > ${r}`), !1)) } Gi() { this.document !== null && typeof this.document.addEventListener == "function" && (this.Li = () => { this.Mi.enqueueAndForget(() => (this.inForeground = this.document.visibilityState === "visible", this.Wi())) }, this.document.addEventListener("visibilitychange", this.Li), this.inForeground = this.document.visibilityState === "visible") } ls() { this.Li && (this.document.removeEventListener("visibilitychange", this.Li), this.Li = null) } zi() { var e; typeof ((e = this.window) == null ? void 0 : e.addEventListener) == "function" && (this.Bi = () => { this.cs(); const t = /(?:Version|Mobile)\/1[456]/; Kg() && (navigator.appVersion.match(t) || navigator.userAgent.match(t)) && this.Mi.enterRestrictedMode(!0), this.Mi.enqueueAndForget(() => this.shutdown()) }, this.window.addEventListener("pagehide", this.Bi)) } hs() { this.Bi && (this.window.removeEventListener("pagehide", this.Bi), this.Bi = null) } us(e) { var t; try { const r = ((t = this.Ki) == null ? void 0 : t.getItem(this._s(e))) !== null; return L(Zt, `Client '${e}' ${r ? "is" : "is not"} zombied in LocalStorage`), r } catch (r) { return Ee(Zt, "Failed to get zombied client id.", r), !1 } } cs() { if (this.Ki) try { this.Ki.setItem(this._s(this.clientId), String(Date.now())) } catch (e) { Ee("Failed to set zombie client id.", e) } } Ps() { if (this.Ki) try { this.Ki.removeItem(this._s(this.clientId)) } catch { } } _s(e) { return `firestore_zombie_${this.persistenceKey}_${e}` } } function Hs(n) { return ke(n, qi) } function wo(n) { return ke(n, Xr) } function Ny(n, e) { let t = n.projectId; return n.isDefaultDatabase || (t += "." + n.database), "firestore/" + e + "/" + t + "/" }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ph { constructor(e, t, r, s) { this.targetId = e, this.fromCache = t, this.Es = r, this.ds = s } static As(e, t) { let r = ee(), s = ee(); for (const i of t.docChanges) switch (i.type) { case 0: r = r.add(i.doc.key); break; case 1: s = s.add(i.doc.key) }return new Ph(e, t.fromCache, r, s) } }/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eb { constructor() { this._documentReadCount = 0 } get documentReadCount() { return this._documentReadCount } incrementDocumentReadCount(e) { this._documentReadCount += e } }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class My { constructor() { this.Rs = !1, this.Vs = !1, this.fs = 100, this.gs = function () { return Kg() ? 8 : d_(oa()) > 0 ? 6 : 4 }() } initialize(e, t) { this.ps = e, this.indexManager = t, this.Rs = !0 } getDocumentsMatchingQuery(e, t, r, s) { const i = { result: null }; return this.ys(e, t).next(o => { i.result = o }).next(() => { if (!i.result) return this.ws(e, t, s, r).next(o => { i.result = o }) }).next(() => { if (i.result) return; const o = new eb; return this.Ss(e, t, o).next(c => { if (i.result = c, this.Vs) return this.bs(e, t, o, c.size) }) }).next(() => i.result) } bs(e, t, r, s) { return r.documentReadCount < this.fs ? (Sr() <= re.DEBUG && L("QueryEngine", "SDK will not create cache indexes for query:", Ar(t), "since it only creates cache indexes for collection contains", "more than or equal to", this.fs, "documents"), A.resolve()) : (Sr() <= re.DEBUG && L("QueryEngine", "Query:", Ar(t), "scans", r.documentReadCount, "local documents and returns", s, "documents as results."), r.documentReadCount > this.gs * s ? (Sr() <= re.DEBUG && L("QueryEngine", "The SDK decides to create cache indexes for query:", Ar(t), "as using cache indexes may help improve performance."), this.indexManager.createTargetIndexes(e, it(t))) : A.resolve()) } ys(e, t) { if (mm(t)) return A.resolve(null); let r = it(t); return this.indexManager.getIndexType(e, r).next(s => s === 0 ? null : (t.limit !== null && s === 1 && (t = hu(t, null, "F"), r = it(t)), this.indexManager.getDocumentsMatchingTarget(e, r).next(i => { const o = ee(...i); return this.ps.getDocuments(e, o).next(c => this.indexManager.getMinOffset(e, r).next(l => { const u = this.Ds(t, c); return this.Cs(t, u, o, l.readTime) ? this.ys(e, hu(t, null, "F")) : this.vs(e, u, t, l) })) }))) } ws(e, t, r, s) { return mm(t) || s.isEqual(G.min()) ? A.resolve(null) : this.ps.getDocuments(e, r).next(i => { const o = this.Ds(t, i); return this.Cs(t, o, r, s) ? A.resolve(null) : (Sr() <= re.DEBUG && L("QueryEngine", "Re-using previous result from %s to execute query: %s", s.toString(), Ar(t)), this.vs(e, o, t, c_(s, zr)).next(c => c)) }) } Ds(e, t) { let r = new oe(j_(e)); return t.forEach((s, i) => { ji(e, i) && (r = r.add(i)) }), r } Cs(e, t, r, s) { if (e.limit === null) return !1; if (r.size !== t.size) return !0; const i = e.limitType === "F" ? t.last() : t.first(); return !!i && (i.hasPendingWrites || i.version.compareTo(s) > 0) } Ss(e, t, r) { return Sr() <= re.DEBUG && L("QueryEngine", "Using full collection scan to execute query:", Ar(t)), this.ps.getDocumentsMatchingQuery(e, t, ot.min(), r) } vs(e, t, r, s) { return this.ps.getDocumentsMatchingQuery(e, r, s).next(i => (t.forEach(o => { i = i.insert(o.key, o) }), i)) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kh = "LocalStore", tb = 3e8; class nb { constructor(e, t, r, s) { this.persistence = e, this.Fs = t, this.serializer = s, this.Ms = new ue(Y), this.xs = new Ht(i => Zn(i), Hi), this.Os = new Map, this.Ns = e.getRemoteDocumentCache(), this.Pi = e.getTargetCache(), this.Ii = e.getBundleCache(), this.Bs(r) } Bs(e) { this.documentOverlayCache = this.persistence.getDocumentOverlayCache(e), this.indexManager = this.persistence.getIndexManager(e), this.mutationQueue = this.persistence.getMutationQueue(e, this.indexManager), this.localDocuments = new ky(this.Ns, this.mutationQueue, this.documentOverlayCache, this.indexManager), this.Ns.setIndexManager(this.indexManager), this.Fs.initialize(this.localDocuments, this.indexManager) } collectGarbage(e) { return this.persistence.runTransaction("Collect garbage", "readwrite-primary", t => e.collect(t, this.Ms)) } } function Dy(n, e, t, r) { return new nb(n, e, t, r) } async function xy(n, e) { const t = W(n); return await t.persistence.runTransaction("Handle user change", "readonly", r => { let s; return t.mutationQueue.getAllMutationBatches(r).next(i => (s = i, t.Bs(e), t.mutationQueue.getAllMutationBatches(r))).next(i => { const o = [], c = []; let l = ee(); for (const u of s) { o.push(u.batchId); for (const d of u.mutations) l = l.add(d.key) } for (const u of i) { c.push(u.batchId); for (const d of u.mutations) l = l.add(d.key) } return t.localDocuments.getDocuments(r, l).next(u => ({ Ls: u, removedBatchIds: o, addedBatchIds: c })) }) }) } function rb(n, e) { const t = W(n); return t.persistence.runTransaction("Acknowledge batch", "readwrite-primary", r => { const s = e.batch.keys(), i = t.Ns.newChangeBuffer({ trackRemovals: !0 }); return function (c, l, u, d) { const f = u.batch, p = f.keys(); let y = A.resolve(); return p.forEach(R => { y = y.next(() => d.getEntry(l, R)).next(k => { const N = u.docVersions.get(R); K(N !== null, 48541), k.version.compareTo(N) < 0 && (f.applyToRemoteDocument(k, u), k.isValidDocument() && (k.setReadTime(u.commitVersion), d.addEntry(k))) }) }), y.next(() => c.mutationQueue.removeMutationBatch(l, f)) }(t, r, e, i).next(() => i.apply(r)).next(() => t.mutationQueue.performConsistencyCheck(r)).next(() => t.documentOverlayCache.removeOverlaysForBatchId(r, s, e.batch.batchId)).next(() => t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r, function (c) { let l = ee(); for (let u = 0; u < c.mutationResults.length; ++u)c.mutationResults[u].transformResults.length > 0 && (l = l.add(c.batch.mutations[u].key)); return l }(e))).next(() => t.localDocuments.getDocuments(r, s)) }) } function Ly(n) { const e = W(n); return e.persistence.runTransaction("Get last remote snapshot version", "readonly", t => e.Pi.getLastRemoteSnapshotVersion(t)) } function sb(n, e) { const t = W(n), r = e.snapshotVersion; let s = t.Ms; return t.persistence.runTransaction("Apply remote event", "readwrite-primary", i => { const o = t.Ns.newChangeBuffer({ trackRemovals: !0 }); s = t.Ms; const c = []; e.targetChanges.forEach((d, f) => { const p = s.get(f); if (!p) return; c.push(t.Pi.removeMatchingKeys(i, d.removedDocuments, f).next(() => t.Pi.addMatchingKeys(i, d.addedDocuments, f))); let y = p.withSequenceNumber(i.currentSequenceNumber); e.targetMismatches.get(f) !== null ? y = y.withResumeToken(Te.EMPTY_BYTE_STRING, G.min()).withLastLimboFreeSnapshotVersion(G.min()) : d.resumeToken.approximateByteSize() > 0 && (y = y.withResumeToken(d.resumeToken, r)), s = s.insert(f, y), function (k, N, V) { return k.resumeToken.approximateByteSize() === 0 || N.snapshotVersion.toMicroseconds() - k.snapshotVersion.toMicroseconds() >= tb ? !0 : V.addedDocuments.size + V.modifiedDocuments.size + V.removedDocuments.size > 0 }(p, y, d) && c.push(t.Pi.updateTargetData(i, y)) }); let l = tt(), u = ee(); if (e.documentUpdates.forEach(d => { e.resolvedLimboDocuments.has(d) && c.push(t.persistence.referenceDelegate.updateLimboDocument(i, d)) }), c.push(ib(i, o, e.documentUpdates).next(d => { l = d.ks, u = d.qs })), !r.isEqual(G.min())) { const d = t.Pi.getLastRemoteSnapshotVersion(i).next(f => t.Pi.setTargetsMetadata(i, i.currentSequenceNumber, r)); c.push(d) } return A.waitFor(c).next(() => o.apply(i)).next(() => t.localDocuments.getLocalViewOfDocuments(i, l, u)).next(() => l) }).then(i => (t.Ms = s, i)) } function ib(n, e, t) { let r = ee(), s = ee(); return t.forEach(i => r = r.add(i)), e.getEntries(n, r).next(i => { let o = tt(); return t.forEach((c, l) => { const u = i.get(c); l.isFoundDocument() !== u.isFoundDocument() && (s = s.add(c)), l.isNoDocument() && l.version.isEqual(G.min()) ? (e.removeEntry(c, l.readTime), o = o.insert(c, l)) : !u.isValidDocument() || l.version.compareTo(u.version) > 0 || l.version.compareTo(u.version) === 0 && u.hasPendingWrites ? (e.addEntry(l), o = o.insert(c, l)) : L(kh, "Ignoring outdated watch update for ", c, ". Current version:", u.version, " Watch version:", l.version) }), { ks: o, qs: s } }) } function ob(n, e) { const t = W(n); return t.persistence.runTransaction("Get next mutation batch", "readonly", r => (e === void 0 && (e = zn), t.mutationQueue.getNextMutationBatchAfterBatchId(r, e))) } function Ta(n, e) { const t = W(n); return t.persistence.runTransaction("Allocate target", "readwrite", r => { let s; return t.Pi.getTargetData(r, e).next(i => i ? (s = i, A.resolve(s)) : t.Pi.allocateTargetId(r).next(o => (s = new Dt(e, o, "TargetPurposeListen", r.currentSequenceNumber), t.Pi.addTargetData(r, s).next(() => s)))) }).then(r => { const s = t.Ms.get(r.targetId); return (s === null || r.snapshotVersion.compareTo(s.snapshotVersion) > 0) && (t.Ms = t.Ms.insert(r.targetId, r), t.xs.set(e, r.targetId)), r }) } async function ss(n, e, t) { const r = W(n), s = r.Ms.get(e), i = t ? "readwrite" : "readwrite-primary"; try { t || await r.persistence.runTransaction("Release target", i, o => r.persistence.referenceDelegate.removeTarget(o, s)) } catch (o) { if (!An(o)) throw o; L(kh, `Failed to update sequence numbers for target ${e}: ${o}`) } r.Ms = r.Ms.remove(e), r.xs.delete(s.target) } function Eu(n, e, t) { const r = W(n); let s = G.min(), i = ee(); return r.persistence.runTransaction("Execute query", "readwrite", o => function (l, u, d) { const f = W(l), p = f.xs.get(d); return p !== void 0 ? A.resolve(f.Ms.get(p)) : f.Pi.getTargetData(u, d) }(r, o, it(e)).next(c => { if (c) return s = c.lastLimboFreeSnapshotVersion, r.Pi.getMatchingKeysForTargetId(o, c.targetId).next(l => { i = l }) }).next(() => r.Fs.getDocumentsMatchingQuery(o, e, t ? s : G.min(), t ? i : ee())).next(c => (Fy(r, H_(e), c), { documents: c, Qs: i }))) } function Vy(n, e) { const t = W(n), r = W(t.Pi), s = t.Ms.get(e); return s ? Promise.resolve(s.target) : t.persistence.runTransaction("Get target data", "readonly", i => r.At(i, e).next(o => o ? o.target : null)) } function Oy(n, e) { const t = W(n), r = t.Os.get(e) || G.min(); return t.persistence.runTransaction("Get new document changes", "readonly", s => t.Ns.getAllFromCollectionGroup(s, e, c_(r, zr), Number.MAX_SAFE_INTEGER)).then(s => (Fy(t, e, s), s)) } function Fy(n, e, t) { let r = n.Os.get(e) || G.min(); t.forEach((s, i) => { i.readTime.compareTo(r) > 0 && (r = i.readTime) }), n.Os.set(e, r) }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const By = "firestore_clients"; function Wm(n, e) { return `${By}_${n}_${e}` } const Uy = "firestore_mutations"; function zm(n, e, t) { let r = `${Uy}_${n}_${t}`; return e.isAuthenticated() && (r += `_${e.uid}`), r } const $y = "firestore_targets"; function wl(n, e) { return `${$y}_${n}_${e}` }/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gt = "SharedClientState"; class wa { constructor(e, t, r, s) { this.user = e, this.batchId = t, this.state = r, this.error = s } static Ws(e, t, r) { const s = JSON.parse(r); let i, o = typeof s == "object" && ["pending", "acknowledged", "rejected"].indexOf(s.state) !== -1 && (s.error === void 0 || typeof s.error == "object"); return o && s.error && (o = typeof s.error.message == "string" && typeof s.error.code == "string", o && (i = new q(s.error.code, s.error.message))), o ? new wa(e, t, s.state, i) : (Ee(gt, `Failed to parse mutation state for ID '${t}': ${r}`), null) } Gs() { const e = { state: this.state, updateTimeMs: Date.now() }; return this.error && (e.error = { code: this.error.code, message: this.error.message }), JSON.stringify(e) } } class ui { constructor(e, t, r) { this.targetId = e, this.state = t, this.error = r } static Ws(e, t) { const r = JSON.parse(t); let s, i = typeof r == "object" && ["not-current", "current", "rejected"].indexOf(r.state) !== -1 && (r.error === void 0 || typeof r.error == "object"); return i && r.error && (i = typeof r.error.message == "string" && typeof r.error.code == "string", i && (s = new q(r.error.code, r.error.message))), i ? new ui(e, r.state, s) : (Ee(gt, `Failed to parse target state for ID '${e}': ${t}`), null) } Gs() { const e = { state: this.state, updateTimeMs: Date.now() }; return this.error && (e.error = { code: this.error.code, message: this.error.message }), JSON.stringify(e) } } class va { constructor(e, t) { this.clientId = e, this.activeTargetIds = t } static Ws(e, t) { const r = JSON.parse(t); let s = typeof r == "object" && r.activeTargetIds instanceof Array, i = gh(); for (let o = 0; s && o < r.activeTargetIds.length; ++o)s = f_(r.activeTargetIds[o]), i = i.add(r.activeTargetIds[o]); return s ? new va(e, i) : (Ee(gt, `Failed to parse client data for instance '${e}': ${t}`), null) } } class Nh { constructor(e, t) { this.clientId = e, this.onlineState = t } static Ws(e) { const t = JSON.parse(e); return typeof t == "object" && ["Unknown", "Online", "Offline"].indexOf(t.onlineState) !== -1 && typeof t.clientId == "string" ? new Nh(t.clientId, t.onlineState) : (Ee(gt, `Failed to parse online state: ${e}`), null) } } class Iu { constructor() { this.activeTargetIds = gh() } zs(e) { this.activeTargetIds = this.activeTargetIds.add(e) } js(e) { this.activeTargetIds = this.activeTargetIds.delete(e) } Gs() { const e = { activeTargetIds: this.activeTargetIds.toArray(), updateTimeMs: Date.now() }; return JSON.stringify(e) } } class vl { constructor(e, t, r, s, i) { this.window = e, this.Mi = t, this.persistenceKey = r, this.Js = s, this.syncEngine = null, this.onlineStateHandler = null, this.sequenceNumberHandler = null, this.Hs = this.Ys.bind(this), this.Zs = new ue(Y), this.started = !1, this.Xs = []; const o = r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); this.storage = this.window.localStorage, this.currentUser = i, this.eo = Wm(this.persistenceKey, this.Js), this.no = function (l) { return `firestore_sequence_number_${l}` }(this.persistenceKey), this.Zs = this.Zs.insert(this.Js, new Iu), this.ro = new RegExp(`^${By}_${o}_([^_]*)$`), this.io = new RegExp(`^${Uy}_${o}_(\\d+)(?:_(.*))?$`), this.so = new RegExp(`^${$y}_${o}_(\\d+)$`), this.oo = function (l) { return `firestore_online_state_${l}` }(this.persistenceKey), this._o = function (l) { return `firestore_bundle_loaded_v2_${l}` }(this.persistenceKey), this.window.addEventListener("storage", this.Hs) } static v(e) { return !(!e || !e.localStorage) } async start() { const e = await this.syncEngine.Ts(); for (const r of e) { if (r === this.Js) continue; const s = this.getItem(Wm(this.persistenceKey, r)); if (s) { const i = va.Ws(r, s); i && (this.Zs = this.Zs.insert(i.clientId, i)) } } this.ao(); const t = this.storage.getItem(this.oo); if (t) { const r = this.uo(t); r && this.co(r) } for (const r of this.Xs) this.Ys(r); this.Xs = [], this.window.addEventListener("pagehide", () => this.shutdown()), this.started = !0 } writeSequenceNumber(e) { this.setItem(this.no, JSON.stringify(e)) } getAllActiveQueryTargets() { return this.lo(this.Zs) } isActiveQueryTarget(e) { let t = !1; return this.Zs.forEach((r, s) => { s.activeTargetIds.has(e) && (t = !0) }), t } addPendingMutation(e) { this.ho(e, "pending") } updateMutationState(e, t, r) { this.ho(e, t, r), this.Po(e) } addLocalQueryTarget(e, t = !0) { let r = "not-current"; if (this.isActiveQueryTarget(e)) { const s = this.storage.getItem(wl(this.persistenceKey, e)); if (s) { const i = ui.Ws(e, s); i && (r = i.state) } } return t && this.To.zs(e), this.ao(), r } removeLocalQueryTarget(e) { this.To.js(e), this.ao() } isLocalQueryTarget(e) { return this.To.activeTargetIds.has(e) } clearQueryState(e) { this.removeItem(wl(this.persistenceKey, e)) } updateQueryState(e, t, r) { this.Io(e, t, r) } handleUserChange(e, t, r) { t.forEach(s => { this.Po(s) }), this.currentUser = e, r.forEach(s => { this.addPendingMutation(s) }) } setOnlineState(e) { this.Eo(e) } notifyBundleLoaded(e) { this.Ao(e) } shutdown() { this.started && (this.window.removeEventListener("storage", this.Hs), this.removeItem(this.eo), this.started = !1) } getItem(e) { const t = this.storage.getItem(e); return L(gt, "READ", e, t), t } setItem(e, t) { L(gt, "SET", e, t), this.storage.setItem(e, t) } removeItem(e) { L(gt, "REMOVE", e), this.storage.removeItem(e) } Ys(e) { const t = e; if (t.storageArea === this.storage) { if (L(gt, "EVENT", t.key, t.newValue), t.key === this.eo) return void Ee("Received WebStorage notification for local change. Another client might have garbage-collected our state"); this.Mi.enqueueRetryable(async () => { if (this.started) { if (t.key !== null) { if (this.ro.test(t.key)) { if (t.newValue == null) { const r = this.Ro(t.key); return this.Vo(r, null) } { const r = this.mo(t.key, t.newValue); if (r) return this.Vo(r.clientId, r) } } else if (this.io.test(t.key)) { if (t.newValue !== null) { const r = this.fo(t.key, t.newValue); if (r) return this.po(r) } } else if (this.so.test(t.key)) { if (t.newValue !== null) { const r = this.yo(t.key, t.newValue); if (r) return this.wo(r) } } else if (t.key === this.oo) { if (t.newValue !== null) { const r = this.uo(t.newValue); if (r) return this.co(r) } } else if (t.key === this.no) { const r = function (i) { let o = Qe.ce; if (i != null) try { const c = JSON.parse(i); K(typeof c == "number", 30636, { So: i }), o = c } catch (c) { Ee(gt, "Failed to read sequence number from WebStorage", c) } return o }(t.newValue); r !== Qe.ce && this.sequenceNumberHandler(r) } else if (t.key === this._o) { const r = this.bo(t.newValue); await Promise.all(r.map(s => this.syncEngine.Do(s))) } } } else this.Xs.push(t) }) } } get To() { return this.Zs.get(this.Js) } ao() { this.setItem(this.eo, this.To.Gs()) } ho(e, t, r) { const s = new wa(this.currentUser, e, t, r), i = zm(this.persistenceKey, this.currentUser, e); this.setItem(i, s.Gs()) } Po(e) { const t = zm(this.persistenceKey, this.currentUser, e); this.removeItem(t) } Eo(e) { const t = { clientId: this.Js, onlineState: e }; this.storage.setItem(this.oo, JSON.stringify(t)) } Io(e, t, r) { const s = wl(this.persistenceKey, e), i = new ui(e, t, r); this.setItem(s, i.Gs()) } Ao(e) { const t = JSON.stringify(Array.from(e)); this.setItem(this._o, t) } Ro(e) { const t = this.ro.exec(e); return t ? t[1] : null } mo(e, t) { const r = this.Ro(e); return va.Ws(r, t) } fo(e, t) { const r = this.io.exec(e), s = Number(r[1]), i = r[2] !== void 0 ? r[2] : null; return wa.Ws(new Be(i), s, t) } yo(e, t) { const r = this.so.exec(e), s = Number(r[1]); return ui.Ws(s, t) } uo(e) { return Nh.Ws(e) } bo(e) { return JSON.parse(e) } async po(e) { if (e.user.uid === this.currentUser.uid) return this.syncEngine.Co(e.batchId, e.state, e.error); L(gt, `Ignoring mutation for non-active user ${e.user.uid}`) } wo(e) { return this.syncEngine.vo(e.targetId, e.state, e.error) } Vo(e, t) { const r = t ? this.Zs.insert(e, t) : this.Zs.remove(e), s = this.lo(this.Zs), i = this.lo(r), o = [], c = []; return i.forEach(l => { s.has(l) || o.push(l) }), s.forEach(l => { i.has(l) || c.push(l) }), this.syncEngine.Fo(o, c).then(() => { this.Zs = r }) } co(e) { this.Zs.get(e.clientId) && this.onlineStateHandler(e.onlineState) } lo(e) { let t = gh(); return e.forEach((r, s) => { t = t.unionWith(s.activeTargetIds) }), t } } class qy { constructor() { this.Mo = new Iu, this.xo = {}, this.onlineStateHandler = null, this.sequenceNumberHandler = null } addPendingMutation(e) { } updateMutationState(e, t, r) { } addLocalQueryTarget(e, t = !0) { return t && this.Mo.zs(e), this.xo[e] || "not-current" } updateQueryState(e, t, r) { this.xo[e] = t } removeLocalQueryTarget(e) { this.Mo.js(e) } isLocalQueryTarget(e) { return this.Mo.activeTargetIds.has(e) } clearQueryState(e) { delete this.xo[e] } getAllActiveQueryTargets() { return this.Mo.activeTargetIds } isActiveQueryTarget(e) { return this.Mo.activeTargetIds.has(e) } start() { return this.Mo = new Iu, Promise.resolve() } handleUserChange(e, t, r) { } setOnlineState(e) { } shutdown() { } writeSequenceNumber(e) { } notifyBundleLoaded(e) { } }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ab { Oo(e) { } shutdown() { } }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Km = "ConnectivityMonitor"; class Gm { constructor() { this.No = () => this.Bo(), this.Lo = () => this.ko(), this.qo = [], this.Qo() } Oo(e) { this.qo.push(e) } shutdown() { window.removeEventListener("online", this.No), window.removeEventListener("offline", this.Lo) } Qo() { window.addEventListener("online", this.No), window.addEventListener("offline", this.Lo) } Bo() { L(Km, "Network connectivity changed: AVAILABLE"); for (const e of this.qo) e(0) } ko() { L(Km, "Network connectivity changed: UNAVAILABLE"); for (const e of this.qo) e(1) } static v() { return typeof window < "u" && window.addEventListener !== void 0 && window.removeEventListener !== void 0 } }/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let vo = null; function Tu() { return vo === null ? vo = function () { return 268435456 + Math.round(2147483648 * Math.random()) }() : vo++, "0x" + vo.toString(16) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sl = "RestConnection", cb = { BatchGetDocuments: "batchGet", Commit: "commit", RunQuery: "runQuery", RunAggregationQuery: "runAggregationQuery" }; class lb { get $o() { return !1 } constructor(e) { this.databaseInfo = e, this.databaseId = e.databaseId; const t = e.ssl ? "https" : "http", r = encodeURIComponent(this.databaseId.projectId), s = encodeURIComponent(this.databaseId.database); this.Uo = t + "://" + e.host, this.Ko = `projects/${r}/databases/${s}`, this.Wo = this.databaseId.database === ha ? `project_id=${r}` : `project_id=${r}&database_id=${s}` } Go(e, t, r, s, i) { const o = Tu(), c = this.zo(e, t.toUriEncodedString()); L(Sl, `Sending RPC '${e}' ${o}:`, c, r); const l = { "google-cloud-resource-prefix": this.Ko, "x-goog-request-params": this.Wo }; this.jo(l, s, i); const { host: u } = new URL(c), d = Wg(u); return this.Jo(e, c, l, r, d).then(f => (L(Sl, `Received RPC '${e}' ${o}: `, f), f), f => { throw Ti(Sl, `RPC '${e}' ${o} failed with error: `, f, "url: ", c, "request:", r), f }) } Ho(e, t, r, s, i, o) { return this.Go(e, t, r, s, i) } jo(e, t, r) { e["X-Goog-Api-Client"] = function () { return "gl-js/ fire/" + fs }(), e["Content-Type"] = "text/plain", this.databaseInfo.appId && (e["X-Firebase-GMPID"] = this.databaseInfo.appId), t && t.headers.forEach((s, i) => e[i] = s), r && r.headers.forEach((s, i) => e[i] = s) } zo(e, t) { const r = cb[e]; return `${this.Uo}/v1/${t}:${r}` } terminate() { } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ub { constructor(e) { this.Yo = e.Yo, this.Zo = e.Zo } Xo(e) { this.e_ = e } t_(e) { this.n_ = e } r_(e) { this.i_ = e } onMessage(e) { this.s_ = e } close() { this.Zo() } send(e) { this.Yo(e) } o_() { this.e_() } __() { this.n_() } a_(e) { this.i_(e) } u_(e) { this.s_(e) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fe = "WebChannelConnection"; class hb extends lb { constructor(e) { super(e), this.c_ = [], this.forceLongPolling = e.forceLongPolling, this.autoDetectLongPolling = e.autoDetectLongPolling, this.useFetchStreams = e.useFetchStreams, this.longPollingOptions = e.longPollingOptions } Jo(e, t, r, s, i) { const o = Tu(); return new Promise((c, l) => { const u = new Zg; u.setWithCredentials(!0), u.listenOnce(e_.COMPLETE, () => { try { switch (u.getLastErrorCode()) { case Vo.NO_ERROR: const f = u.getResponseJson(); L(Fe, `XHR for RPC '${e}' ${o} received:`, JSON.stringify(f)), c(f); break; case Vo.TIMEOUT: L(Fe, `RPC '${e}' ${o} timed out`), l(new q(x.DEADLINE_EXCEEDED, "Request time out")); break; case Vo.HTTP_ERROR: const p = u.getStatus(); if (L(Fe, `RPC '${e}' ${o} failed with status:`, p, "response text:", u.getResponseText()), p > 0) { let y = u.getResponseJson(); Array.isArray(y) && (y = y[0]); const R = y == null ? void 0 : y.error; if (R && R.status && R.message) { const k = function (V) { const C = V.toLowerCase().replace(/_/g, "-"); return Object.values(x).indexOf(C) >= 0 ? C : x.UNKNOWN }(R.status); l(new q(k, R.message)) } else l(new q(x.UNKNOWN, "Server responded with status " + u.getStatus())) } else l(new q(x.UNAVAILABLE, "Connection failed.")); break; default: j(9055, { l_: e, streamId: o, h_: u.getLastErrorCode(), P_: u.getLastError() }) } } finally { L(Fe, `RPC '${e}' ${o} completed.`) } }); const d = JSON.stringify(s); L(Fe, `RPC '${e}' ${o} sending request:`, s), u.send(t, "POST", d, r, 15) }) } T_(e, t, r) { const s = Tu(), i = [this.Uo, "/", "google.firestore.v1.Firestore", "/", e, "/channel"], o = r_(), c = n_(), l = { httpSessionIdParam: "gsessionid", initMessageHeaders: {}, messageUrlParams: { database: `projects/${this.databaseId.projectId}/databases/${this.databaseId.database}` }, sendRawJson: !0, supportsCrossDomainXhr: !0, internalChannelParams: { forwardChannelRequestTimeoutMs: 6e5 }, forceLongPolling: this.forceLongPolling, detectBufferingProxy: this.autoDetectLongPolling }, u = this.longPollingOptions.timeoutSeconds; u !== void 0 && (l.longPollingTimeout = Math.round(1e3 * u)), this.useFetchStreams && (l.useFetchStreams = !0), this.jo(l.initMessageHeaders, t, r), l.encodeInitMessageHeaders = !0; const d = i.join(""); L(Fe, `Creating RPC '${e}' stream ${s}: ${d}`, l); const f = o.createWebChannel(d, l); this.I_(f); let p = !1, y = !1; const R = new ub({ Yo: N => { y ? L(Fe, `Not sending because RPC '${e}' stream ${s} is closed:`, N) : (p || (L(Fe, `Opening RPC '${e}' stream ${s} transport.`), f.open(), p = !0), L(Fe, `RPC '${e}' stream ${s} sending:`, N), f.send(N)) }, Zo: () => f.close() }), k = (N, V, C) => { N.listen(V, M => { try { C(M) } catch (O) { setTimeout(() => { throw O }, 0) } }) }; return k(f, zs.EventType.OPEN, () => { y || (L(Fe, `RPC '${e}' stream ${s} transport opened.`), R.o_()) }), k(f, zs.EventType.CLOSE, () => { y || (y = !0, L(Fe, `RPC '${e}' stream ${s} transport closed`), R.a_(), this.E_(f)) }), k(f, zs.EventType.ERROR, N => { y || (y = !0, Ti(Fe, `RPC '${e}' stream ${s} transport errored. Name:`, N.name, "Message:", N.message), R.a_(new q(x.UNAVAILABLE, "The operation could not be completed"))) }), k(f, zs.EventType.MESSAGE, N => { var V; if (!y) { const C = N.data[0]; K(!!C, 16349); const M = C, O = (M == null ? void 0 : M.error) || ((V = M[0]) == null ? void 0 : V.error); if (O) { L(Fe, `RPC '${e}' stream ${s} received error:`, O); const H = O.status; let B = function (I) { const v = ve[I]; if (v !== void 0) return ny(v) }(H), T = O.message; B === void 0 && (B = x.INTERNAL, T = "Unknown error status: " + H + " with message " + O.message), y = !0, R.a_(new q(B, T)), f.close() } else L(Fe, `RPC '${e}' stream ${s} received:`, C), R.u_(C) } }), k(c, t_.STAT_EVENT, N => { N.stat === Zl.PROXY ? L(Fe, `RPC '${e}' stream ${s} detected buffering proxy`) : N.stat === Zl.NOPROXY && L(Fe, `RPC '${e}' stream ${s} detected no buffering proxy`) }), setTimeout(() => { R.__() }, 0), R } terminate() { this.c_.forEach(e => e.close()), this.c_ = [] } I_(e) { this.c_.push(e) } E_(e) { this.c_ = this.c_.filter(t => t === e) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hy() { return typeof window < "u" ? window : null } function zo() { return typeof document < "u" ? document : null }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gc(n) { return new _A(n, !0) }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jy { constructor(e, t, r = 1e3, s = 1.5, i = 6e4) { this.Mi = e, this.timerId = t, this.d_ = r, this.A_ = s, this.R_ = i, this.V_ = 0, this.m_ = null, this.f_ = Date.now(), this.reset() } reset() { this.V_ = 0 } g_() { this.V_ = this.R_ } p_(e) { this.cancel(); const t = Math.floor(this.V_ + this.y_()), r = Math.max(0, Date.now() - this.f_), s = Math.max(0, t - r); s > 0 && L("ExponentialBackoff", `Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`), this.m_ = this.Mi.enqueueAfterDelay(this.timerId, s, () => (this.f_ = Date.now(), e())), this.V_ *= this.A_, this.V_ < this.d_ && (this.V_ = this.d_), this.V_ > this.R_ && (this.V_ = this.R_) } w_() { this.m_ !== null && (this.m_.skipDelay(), this.m_ = null) } cancel() { this.m_ !== null && (this.m_.cancel(), this.m_ = null) } y_() { return (Math.random() - .5) * this.V_ } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qm = "PersistentStream"; class Wy { constructor(e, t, r, s, i, o, c, l) { this.Mi = e, this.S_ = r, this.b_ = s, this.connection = i, this.authCredentialsProvider = o, this.appCheckCredentialsProvider = c, this.listener = l, this.state = 0, this.D_ = 0, this.C_ = null, this.v_ = null, this.stream = null, this.F_ = 0, this.M_ = new jy(e, t) } x_() { return this.state === 1 || this.state === 5 || this.O_() } O_() { return this.state === 2 || this.state === 3 } start() { this.F_ = 0, this.state !== 4 ? this.auth() : this.N_() } async stop() { this.x_() && await this.close(0) } B_() { this.state = 0, this.M_.reset() } L_() { this.O_() && this.C_ === null && (this.C_ = this.Mi.enqueueAfterDelay(this.S_, 6e4, () => this.k_())) } q_(e) { this.Q_(), this.stream.send(e) } async k_() { if (this.O_()) return this.close(0) } Q_() { this.C_ && (this.C_.cancel(), this.C_ = null) } U_() { this.v_ && (this.v_.cancel(), this.v_ = null) } async close(e, t) { this.Q_(), this.U_(), this.M_.cancel(), this.D_++, e !== 4 ? this.M_.reset() : t && t.code === x.RESOURCE_EXHAUSTED ? (Ee(t.toString()), Ee("Using maximum backoff delay to prevent overloading the backend."), this.M_.g_()) : t && t.code === x.UNAUTHENTICATED && this.state !== 3 && (this.authCredentialsProvider.invalidateToken(), this.appCheckCredentialsProvider.invalidateToken()), this.stream !== null && (this.K_(), this.stream.close(), this.stream = null), this.state = e, await this.listener.r_(t) } K_() { } auth() { this.state = 1; const e = this.W_(this.D_), t = this.D_; Promise.all([this.authCredentialsProvider.getToken(), this.appCheckCredentialsProvider.getToken()]).then(([r, s]) => { this.D_ === t && this.G_(r, s) }, r => { e(() => { const s = new q(x.UNKNOWN, "Fetching auth token failed: " + r.message); return this.z_(s) }) }) } G_(e, t) { const r = this.W_(this.D_); this.stream = this.j_(e, t), this.stream.Xo(() => { r(() => this.listener.Xo()) }), this.stream.t_(() => { r(() => (this.state = 2, this.v_ = this.Mi.enqueueAfterDelay(this.b_, 1e4, () => (this.O_() && (this.state = 3), Promise.resolve())), this.listener.t_())) }), this.stream.r_(s => { r(() => this.z_(s)) }), this.stream.onMessage(s => { r(() => ++this.F_ == 1 ? this.J_(s) : this.onNext(s)) }) } N_() { this.state = 5, this.M_.p_(async () => { this.state = 0, this.start() }) } z_(e) { return L(Qm, `close with error: ${e}`), this.stream = null, this.close(4, e) } W_(e) { return t => { this.Mi.enqueueAndForget(() => this.D_ === e ? t() : (L(Qm, "stream callback skipped by getCloseGuardedDispatcher."), Promise.resolve())) } } } class db extends Wy { constructor(e, t, r, s, i, o) { super(e, "listen_stream_connection_backoff", "listen_stream_idle", "health_check_timeout", t, r, s, o), this.serializer = i } j_(e, t) { return this.connection.T_("Listen", e, t) } J_(e) { return this.onNext(e) } onNext(e) { this.M_.reset(); const t = IA(this.serializer, e), r = function (i) { if (!("targetChange" in i)) return G.min(); const o = i.targetChange; return o.targetIds && o.targetIds.length ? G.min() : o.readTime ? We(o.readTime) : G.min() }(e); return this.listener.H_(t, r) } Y_(e) { const t = {}; t.database = mu(this.serializer), t.addTarget = function (i, o) { let c; const l = o.target; if (c = fa(l) ? { documents: uy(i, l) } : { query: hy(i, l).ft }, c.targetId = o.targetId, o.resumeToken.approximateByteSize() > 0) { c.resumeToken = iy(i, o.resumeToken); const u = du(i, o.expectedCount); u !== null && (c.expectedCount = u) } else if (o.snapshotVersion.compareTo(G.min()) > 0) { c.readTime = rs(i, o.snapshotVersion.toTimestamp()); const u = du(i, o.expectedCount); u !== null && (c.expectedCount = u) } return c }(this.serializer, e); const r = wA(this.serializer, e); r && (t.labels = r), this.q_(t) } Z_(e) { const t = {}; t.database = mu(this.serializer), t.removeTarget = e, this.q_(t) } } class fb extends Wy { constructor(e, t, r, s, i, o) { super(e, "write_stream_connection_backoff", "write_stream_idle", "health_check_timeout", t, r, s, o), this.serializer = i } get X_() { return this.F_ > 0 } start() { this.lastStreamToken = void 0, super.start() } K_() { this.X_ && this.ea([]) } j_(e, t) { return this.connection.T_("Write", e, t) } J_(e) { return K(!!e.streamToken, 31322), this.lastStreamToken = e.streamToken, K(!e.writeResults || e.writeResults.length === 0, 55816), this.listener.ta() } onNext(e) { K(!!e.streamToken, 12678), this.lastStreamToken = e.streamToken, this.M_.reset(); const t = TA(e.writeResults, e.commitTime), r = We(e.commitTime); return this.listener.na(r, t) } ra() { const e = {}; e.database = mu(this.serializer), this.q_(e) } ea(e) { const t = { streamToken: this.lastStreamToken, writes: e.map(r => ga(this.serializer, r)) }; this.q_(t) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mb { } class pb extends mb { constructor(e, t, r, s) { super(), this.authCredentials = e, this.appCheckCredentials = t, this.connection = r, this.serializer = s, this.ia = !1 } sa() { if (this.ia) throw new q(x.FAILED_PRECONDITION, "The client has already been terminated.") } Go(e, t, r, s) { return this.sa(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([i, o]) => this.connection.Go(e, fu(t, r), s, i, o)).catch(i => { throw i.name === "FirebaseError" ? (i.code === x.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), i) : new q(x.UNKNOWN, i.toString()) }) } Ho(e, t, r, s, i) { return this.sa(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([o, c]) => this.connection.Ho(e, fu(t, r), s, o, c, i)).catch(o => { throw o.name === "FirebaseError" ? (o.code === x.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), o) : new q(x.UNKNOWN, o.toString()) }) } terminate() { this.ia = !0, this.connection.terminate() } } class gb {
  constructor(e, t) { this.asyncQueue = e, this.onlineStateHandler = t, this.state = "Unknown", this.oa = 0, this._a = null, this.aa = !0 } ua() { this.oa === 0 && (this.ca("Unknown"), this._a = this.asyncQueue.enqueueAfterDelay("online_state_timeout", 1e4, () => (this._a = null, this.la("Backend didn't respond within 10 seconds."), this.ca("Offline"), Promise.resolve()))) } ha(e) { this.state === "Online" ? this.ca("Unknown") : (this.oa++, this.oa >= 1 && (this.Pa(), this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`), this.ca("Offline"))) } set(e) { this.Pa(), this.oa = 0, e === "Online" && (this.aa = !1), this.ca(e) } ca(e) { e !== this.state && (this.state = e, this.onlineStateHandler(e)) } la(e) {
    const t = `Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`; this.aa ? (Ee(t), this.aa = !1) : L("OnlineStateTracker", t)
  } Pa() { this._a !== null && (this._a.cancel(), this._a = null) }
}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rr = "RemoteStore"; class _b { constructor(e, t, r, s, i) { this.localStore = e, this.datastore = t, this.asyncQueue = r, this.remoteSyncer = {}, this.Ta = [], this.Ia = new Map, this.Ea = new Set, this.da = [], this.Aa = i, this.Aa.Oo(o => { r.enqueueAndForget(async () => { ar(this) && (L(rr, "Restarting streams for network reachability change."), await async function (l) { const u = W(l); u.Ea.add(4), await Ki(u), u.Ra.set("Unknown"), u.Ea.delete(4), await _c(u) }(this)) }) }), this.Ra = new gb(r, s) } } async function _c(n) { if (ar(n)) for (const e of n.da) await e(!0) } async function Ki(n) { for (const e of n.da) await e(!1) } function yc(n, e) { const t = W(n); t.Ia.has(e.targetId) || (t.Ia.set(e.targetId, e), xh(t) ? Dh(t) : gs(t).O_() && Mh(t, e)) } function is(n, e) { const t = W(n), r = gs(t); t.Ia.delete(e), r.O_() && zy(t, e), t.Ia.size === 0 && (r.O_() ? r.L_() : ar(t) && t.Ra.set("Unknown")) } function Mh(n, e) { if (n.Va.Ue(e.targetId), e.resumeToken.approximateByteSize() > 0 || e.snapshotVersion.compareTo(G.min()) > 0) { const t = n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size; e = e.withExpectedCount(t) } gs(n).Y_(e) } function zy(n, e) { n.Va.Ue(e), gs(n).Z_(e) } function Dh(n) { n.Va = new fA({ getRemoteKeysForTarget: e => n.remoteSyncer.getRemoteKeysForTarget(e), At: e => n.Ia.get(e) || null, ht: () => n.datastore.serializer.databaseId }), gs(n).start(), n.Ra.ua() } function xh(n) { return ar(n) && !gs(n).x_() && n.Ia.size > 0 } function ar(n) { return W(n).Ea.size === 0 } function Ky(n) { n.Va = void 0 } async function yb(n) { n.Ra.set("Online") } async function Eb(n) { n.Ia.forEach((e, t) => { Mh(n, e) }) } async function Ib(n, e) { Ky(n), xh(n) ? (n.Ra.ha(e), Dh(n)) : n.Ra.set("Unknown") } async function Tb(n, e, t) { if (n.Ra.set("Online"), e instanceof sy && e.state === 2 && e.cause) try { await async function (s, i) { const o = i.cause; for (const c of i.targetIds) s.Ia.has(c) && (await s.remoteSyncer.rejectListen(c, o), s.Ia.delete(c), s.Va.removeTarget(c)) }(n, e) } catch (r) { L(rr, "Failed to remove targets %s: %s ", e.targetIds.join(","), r), await Sa(n, r) } else if (e instanceof jo ? n.Va.Ze(e) : e instanceof ry ? n.Va.st(e) : n.Va.tt(e), !t.isEqual(G.min())) try { const r = await Ly(n.localStore); t.compareTo(r) >= 0 && await function (i, o) { const c = i.Va.Tt(o); return c.targetChanges.forEach((l, u) => { if (l.resumeToken.approximateByteSize() > 0) { const d = i.Ia.get(u); d && i.Ia.set(u, d.withResumeToken(l.resumeToken, o)) } }), c.targetMismatches.forEach((l, u) => { const d = i.Ia.get(l); if (!d) return; i.Ia.set(l, d.withResumeToken(Te.EMPTY_BYTE_STRING, d.snapshotVersion)), zy(i, l); const f = new Dt(d.target, l, u, d.sequenceNumber); Mh(i, f) }), i.remoteSyncer.applyRemoteEvent(c) }(n, t) } catch (r) { L(rr, "Failed to raise snapshot:", r), await Sa(n, r) } } async function Sa(n, e, t) { if (!An(e)) throw e; n.Ea.add(1), await Ki(n), n.Ra.set("Offline"), t || (t = () => Ly(n.localStore)), n.asyncQueue.enqueueRetryable(async () => { L(rr, "Retrying IndexedDB access"), await t(), n.Ea.delete(1), await _c(n) }) } function Gy(n, e) { return e().catch(t => Sa(n, t, e)) } async function ps(n) { const e = W(n), t = Tn(e); let r = e.Ta.length > 0 ? e.Ta[e.Ta.length - 1].batchId : zn; for (; wb(e);)try { const s = await ob(e.localStore, r); if (s === null) { e.Ta.length === 0 && t.L_(); break } r = s.batchId, vb(e, s) } catch (s) { await Sa(e, s) } Qy(e) && Xy(e) } function wb(n) { return ar(n) && n.Ta.length < 10 } function vb(n, e) { n.Ta.push(e); const t = Tn(n); t.O_() && t.X_ && t.ea(e.mutations) } function Qy(n) { return ar(n) && !Tn(n).x_() && n.Ta.length > 0 } function Xy(n) { Tn(n).start() } async function Sb(n) { Tn(n).ra() } async function Ab(n) { const e = Tn(n); for (const t of n.Ta) e.ea(t.mutations) } async function bb(n, e, t) { const r = n.Ta.shift(), s = Ih.from(r, e, t); await Gy(n, () => n.remoteSyncer.applySuccessfulWrite(s)), await ps(n) } async function Rb(n, e) { e && Tn(n).X_ && await async function (r, s) { if (function (o) { return uA(o) && o !== x.ABORTED }(s.code)) { const i = r.Ta.shift(); Tn(r).B_(), await Gy(r, () => r.remoteSyncer.rejectFailedWrite(i.batchId, s)), await ps(r) } }(n, e), Qy(n) && Xy(n) } async function Xm(n, e) { const t = W(n); t.asyncQueue.verifyOperationInProgress(), L(rr, "RemoteStore received new credentials"); const r = ar(t); t.Ea.add(3), await Ki(t), r && t.Ra.set("Unknown"), await t.remoteSyncer.handleCredentialChange(e), t.Ea.delete(3), await _c(t) } async function wu(n, e) { const t = W(n); e ? (t.Ea.delete(2), await _c(t)) : e || (t.Ea.add(2), await Ki(t), t.Ra.set("Unknown")) } function gs(n) { return n.ma || (n.ma = function (t, r, s) { const i = W(t); return i.sa(), new db(r, i.connection, i.authCredentials, i.appCheckCredentials, i.serializer, s) }(n.datastore, n.asyncQueue, { Xo: yb.bind(null, n), t_: Eb.bind(null, n), r_: Ib.bind(null, n), H_: Tb.bind(null, n) }), n.da.push(async e => { e ? (n.ma.B_(), xh(n) ? Dh(n) : n.Ra.set("Unknown")) : (await n.ma.stop(), Ky(n)) })), n.ma } function Tn(n) { return n.fa || (n.fa = function (t, r, s) { const i = W(t); return i.sa(), new fb(r, i.connection, i.authCredentials, i.appCheckCredentials, i.serializer, s) }(n.datastore, n.asyncQueue, { Xo: () => Promise.resolve(), t_: Sb.bind(null, n), r_: Rb.bind(null, n), ta: Ab.bind(null, n), na: bb.bind(null, n) }), n.da.push(async e => { e ? (n.fa.B_(), await ps(n)) : (await n.fa.stop(), n.Ta.length > 0 && (L(rr, `Stopping write stream with ${n.Ta.length} pending writes`), n.Ta = [])) })), n.fa }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lh { constructor(e, t, r, s, i) { this.asyncQueue = e, this.timerId = t, this.targetTimeMs = r, this.op = s, this.removalCallback = i, this.deferred = new mn, this.then = this.deferred.promise.then.bind(this.deferred.promise), this.deferred.promise.catch(o => { }) } get promise() { return this.deferred.promise } static createAndSchedule(e, t, r, s, i) { const o = Date.now() + r, c = new Lh(e, t, o, s, i); return c.start(r), c } start(e) { this.timerHandle = setTimeout(() => this.handleDelayElapsed(), e) } skipDelay() { return this.handleDelayElapsed() } cancel(e) { this.timerHandle !== null && (this.clearTimeout(), this.deferred.reject(new q(x.CANCELLED, "Operation cancelled" + (e ? ": " + e : "")))) } handleDelayElapsed() { this.asyncQueue.enqueueAndForget(() => this.timerHandle !== null ? (this.clearTimeout(), this.op().then(e => this.deferred.resolve(e))) : Promise.resolve()) } clearTimeout() { this.timerHandle !== null && (this.removalCallback(this), clearTimeout(this.timerHandle), this.timerHandle = null) } } function Vh(n, e) { if (Ee("AsyncQueue", `${e}: ${n}`), An(n)) return new q(x.UNAVAILABLE, `${e}: ${n}`); throw n }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vr {
  static emptySet(e) { return new Vr(e.comparator) } constructor(e) { this.comparator = e ? (t, r) => e(t, r) || $.comparator(t.key, r.key) : (t, r) => $.comparator(t.key, r.key), this.keyedMap = Ks(), this.sortedSet = new ue(this.comparator) } has(e) { return this.keyedMap.get(e) != null } get(e) { return this.keyedMap.get(e) } first() { return this.sortedSet.minKey() } last() { return this.sortedSet.maxKey() } isEmpty() { return this.sortedSet.isEmpty() } indexOf(e) { const t = this.keyedMap.get(e); return t ? this.sortedSet.indexOf(t) : -1 } get size() { return this.sortedSet.size } forEach(e) { this.sortedSet.inorderTraversal((t, r) => (e(t), !1)) } add(e) { const t = this.delete(e.key); return t.copy(t.keyedMap.insert(e.key, e), t.sortedSet.insert(e, null)) } delete(e) { const t = this.get(e); return t ? this.copy(this.keyedMap.remove(e), this.sortedSet.remove(t)) : this } isEqual(e) { if (!(e instanceof Vr) || this.size !== e.size) return !1; const t = this.sortedSet.getIterator(), r = e.sortedSet.getIterator(); for (; t.hasNext();) { const s = t.getNext().key, i = r.getNext().key; if (!s.isEqual(i)) return !1 } return !0 } toString() {
    const e = []; return this.forEach(t => { e.push(t.toString()) }), e.length === 0 ? "DocumentSet ()" : `DocumentSet (
  `+ e.join(`  
`) + `
)`} copy(e, t) { const r = new Vr; return r.comparator = this.comparator, r.keyedMap = e, r.sortedSet = t, r }
}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ym { constructor() { this.ga = new ue($.comparator) } track(e) { const t = e.doc.key, r = this.ga.get(t); r ? e.type !== 0 && r.type === 3 ? this.ga = this.ga.insert(t, e) : e.type === 3 && r.type !== 1 ? this.ga = this.ga.insert(t, { type: r.type, doc: e.doc }) : e.type === 2 && r.type === 2 ? this.ga = this.ga.insert(t, { type: 2, doc: e.doc }) : e.type === 2 && r.type === 0 ? this.ga = this.ga.insert(t, { type: 0, doc: e.doc }) : e.type === 1 && r.type === 0 ? this.ga = this.ga.remove(t) : e.type === 1 && r.type === 2 ? this.ga = this.ga.insert(t, { type: 1, doc: r.doc }) : e.type === 0 && r.type === 1 ? this.ga = this.ga.insert(t, { type: 2, doc: e.doc }) : j(63341, { Rt: e, pa: r }) : this.ga = this.ga.insert(t, e) } ya() { const e = []; return this.ga.inorderTraversal((t, r) => { e.push(r) }), e } } class os { constructor(e, t, r, s, i, o, c, l, u) { this.query = e, this.docs = t, this.oldDocs = r, this.docChanges = s, this.mutatedKeys = i, this.fromCache = o, this.syncStateChanged = c, this.excludesMetadataChanges = l, this.hasCachedResults = u } static fromInitialDocuments(e, t, r, s, i) { const o = []; return t.forEach(c => { o.push({ type: 0, doc: c }) }), new os(e, t, Vr.emptySet(t), o, r, s, !0, !1, i) } get hasPendingWrites() { return !this.mutatedKeys.isEmpty() } isEqual(e) { if (!(this.fromCache === e.fromCache && this.hasCachedResults === e.hasCachedResults && this.syncStateChanged === e.syncStateChanged && this.mutatedKeys.isEqual(e.mutatedKeys) && uc(this.query, e.query) && this.docs.isEqual(e.docs) && this.oldDocs.isEqual(e.oldDocs))) return !1; const t = this.docChanges, r = e.docChanges; if (t.length !== r.length) return !1; for (let s = 0; s < t.length; s++)if (t[s].type !== r[s].type || !t[s].doc.isEqual(r[s].doc)) return !1; return !0 } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cb { constructor() { this.wa = void 0, this.Sa = [] } ba() { return this.Sa.some(e => e.Da()) } } class Pb { constructor() { this.queries = Jm(), this.onlineState = "Unknown", this.Ca = new Set } terminate() { (function (t, r) { const s = W(t), i = s.queries; s.queries = Jm(), i.forEach((o, c) => { for (const l of c.Sa) l.onError(r) }) })(this, new q(x.ABORTED, "Firestore shutting down")) } } function Jm() { return new Ht(n => q_(n), uc) } async function kb(n, e) { const t = W(n); let r = 3; const s = e.query; let i = t.queries.get(s); i ? !i.ba() && e.Da() && (r = 2) : (i = new Cb, r = e.Da() ? 0 : 1); try { switch (r) { case 0: i.wa = await t.onListen(s, !0); break; case 1: i.wa = await t.onListen(s, !1); break; case 2: await t.onFirstRemoteStoreListen(s) } } catch (o) { const c = Vh(o, `Initialization of query '${Ar(e.query)}' failed`); return void e.onError(c) } t.queries.set(s, i), i.Sa.push(e), e.va(t.onlineState), i.wa && e.Fa(i.wa) && Oh(t) } async function Nb(n, e) { const t = W(n), r = e.query; let s = 3; const i = t.queries.get(r); if (i) { const o = i.Sa.indexOf(e); o >= 0 && (i.Sa.splice(o, 1), i.Sa.length === 0 ? s = e.Da() ? 0 : 1 : !i.ba() && e.Da() && (s = 2)) } switch (s) { case 0: return t.queries.delete(r), t.onUnlisten(r, !0); case 1: return t.queries.delete(r), t.onUnlisten(r, !1); case 2: return t.onLastRemoteStoreUnlisten(r); default: return } } function Mb(n, e) { const t = W(n); let r = !1; for (const s of e) { const i = s.query, o = t.queries.get(i); if (o) { for (const c of o.Sa) c.Fa(s) && (r = !0); o.wa = s } } r && Oh(t) } function Db(n, e, t) { const r = W(n), s = r.queries.get(e); if (s) for (const i of s.Sa) i.onError(t); r.queries.delete(e) } function Oh(n) { n.Ca.forEach(e => { e.next() }) } var vu, Zm; (Zm = vu || (vu = {})).Ma = "default", Zm.Cache = "cache"; class xb { constructor(e, t, r) { this.query = e, this.xa = t, this.Oa = !1, this.Na = null, this.onlineState = "Unknown", this.options = r || {} } Fa(e) { if (!this.options.includeMetadataChanges) { const r = []; for (const s of e.docChanges) s.type !== 3 && r.push(s); e = new os(e.query, e.docs, e.oldDocs, r, e.mutatedKeys, e.fromCache, e.syncStateChanged, !0, e.hasCachedResults) } let t = !1; return this.Oa ? this.Ba(e) && (this.xa.next(e), t = !0) : this.La(e, this.onlineState) && (this.ka(e), t = !0), this.Na = e, t } onError(e) { this.xa.error(e) } va(e) { this.onlineState = e; let t = !1; return this.Na && !this.Oa && this.La(this.Na, e) && (this.ka(this.Na), t = !0), t } La(e, t) { if (!e.fromCache || !this.Da()) return !0; const r = t !== "Offline"; return (!this.options.qa || !r) && (!e.docs.isEmpty() || e.hasCachedResults || t === "Offline") } Ba(e) { if (e.docChanges.length > 0) return !0; const t = this.Na && this.Na.hasPendingWrites !== e.hasPendingWrites; return !(!e.syncStateChanged && !t) && this.options.includeMetadataChanges === !0 } ka(e) { e = os.fromInitialDocuments(e.query, e.docs, e.mutatedKeys, e.fromCache, e.hasCachedResults), this.Oa = !0, this.xa.next(e) } Da() { return this.options.source !== vu.Cache } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yy { constructor(e) { this.key = e } } class Jy { constructor(e) { this.key = e } } class Lb { constructor(e, t) { this.query = e, this.Ya = t, this.Za = null, this.hasCachedResults = !1, this.current = !1, this.Xa = ee(), this.mutatedKeys = ee(), this.eu = j_(e), this.tu = new Vr(this.eu) } get nu() { return this.Ya } ru(e, t) { const r = t ? t.iu : new Ym, s = t ? t.tu : this.tu; let i = t ? t.mutatedKeys : this.mutatedKeys, o = s, c = !1; const l = this.query.limitType === "F" && s.size === this.query.limit ? s.last() : null, u = this.query.limitType === "L" && s.size === this.query.limit ? s.first() : null; if (e.inorderTraversal((d, f) => { const p = s.get(d), y = ji(this.query, f) ? f : null, R = !!p && this.mutatedKeys.has(p.key), k = !!y && (y.hasLocalMutations || this.mutatedKeys.has(y.key) && y.hasCommittedMutations); let N = !1; p && y ? p.data.isEqual(y.data) ? R !== k && (r.track({ type: 3, doc: y }), N = !0) : this.su(p, y) || (r.track({ type: 2, doc: y }), N = !0, (l && this.eu(y, l) > 0 || u && this.eu(y, u) < 0) && (c = !0)) : !p && y ? (r.track({ type: 0, doc: y }), N = !0) : p && !y && (r.track({ type: 1, doc: p }), N = !0, (l || u) && (c = !0)), N && (y ? (o = o.add(y), i = k ? i.add(d) : i.delete(d)) : (o = o.delete(d), i = i.delete(d))) }), this.query.limit !== null) for (; o.size > this.query.limit;) { const d = this.query.limitType === "F" ? o.last() : o.first(); o = o.delete(d.key), i = i.delete(d.key), r.track({ type: 1, doc: d }) } return { tu: o, iu: r, Cs: c, mutatedKeys: i } } su(e, t) { return e.hasLocalMutations && t.hasCommittedMutations && !t.hasLocalMutations } applyChanges(e, t, r, s) { const i = this.tu; this.tu = e.tu, this.mutatedKeys = e.mutatedKeys; const o = e.iu.ya(); o.sort((d, f) => function (y, R) { const k = N => { switch (N) { case 0: return 1; case 2: case 3: return 2; case 1: return 0; default: return j(20277, { Rt: N }) } }; return k(y) - k(R) }(d.type, f.type) || this.eu(d.doc, f.doc)), this.ou(r), s = s ?? !1; const c = t && !s ? this._u() : [], l = this.Xa.size === 0 && this.current && !s ? 1 : 0, u = l !== this.Za; return this.Za = l, o.length !== 0 || u ? { snapshot: new os(this.query, e.tu, i, o, e.mutatedKeys, l === 0, u, !1, !!r && r.resumeToken.approximateByteSize() > 0), au: c } : { au: c } } va(e) { return this.current && e === "Offline" ? (this.current = !1, this.applyChanges({ tu: this.tu, iu: new Ym, mutatedKeys: this.mutatedKeys, Cs: !1 }, !1)) : { au: [] } } uu(e) { return !this.Ya.has(e) && !!this.tu.has(e) && !this.tu.get(e).hasLocalMutations } ou(e) { e && (e.addedDocuments.forEach(t => this.Ya = this.Ya.add(t)), e.modifiedDocuments.forEach(t => { }), e.removedDocuments.forEach(t => this.Ya = this.Ya.delete(t)), this.current = e.current) } _u() { if (!this.current) return []; const e = this.Xa; this.Xa = ee(), this.tu.forEach(r => { this.uu(r.key) && (this.Xa = this.Xa.add(r.key)) }); const t = []; return e.forEach(r => { this.Xa.has(r) || t.push(new Jy(r)) }), this.Xa.forEach(r => { e.has(r) || t.push(new Yy(r)) }), t } cu(e) { this.Ya = e.Qs, this.Xa = ee(); const t = this.ru(e.documents); return this.applyChanges(t, !0) } lu() { return os.fromInitialDocuments(this.query, this.tu, this.mutatedKeys, this.Za === 0, this.hasCachedResults) } } const _s = "SyncEngine"; class Vb { constructor(e, t, r) { this.query = e, this.targetId = t, this.view = r } } class Ob { constructor(e) { this.key = e, this.hu = !1 } } class Fb { constructor(e, t, r, s, i, o) { this.localStore = e, this.remoteStore = t, this.eventManager = r, this.sharedClientState = s, this.currentUser = i, this.maxConcurrentLimboResolutions = o, this.Pu = {}, this.Tu = new Ht(c => q_(c), uc), this.Iu = new Map, this.Eu = new Set, this.du = new ue($.comparator), this.Au = new Map, this.Ru = new bh, this.Vu = {}, this.mu = new Map, this.fu = nr.cr(), this.onlineState = "Unknown", this.gu = void 0 } get isPrimaryClient() { return this.gu === !0 } } async function Bb(n, e, t = !0) { const r = Ec(n); let s; const i = r.Tu.get(e); return i ? (r.sharedClientState.addLocalQueryTarget(i.targetId), s = i.view.lu()) : s = await Zy(r, e, t, !0), s } async function Ub(n, e) { const t = Ec(n); await Zy(t, e, !0, !1) } async function Zy(n, e, t, r) { const s = await Ta(n.localStore, it(e)), i = s.targetId, o = n.sharedClientState.addLocalQueryTarget(i, t); let c; return r && (c = await Fh(n, e, i, o === "current", s.resumeToken)), n.isPrimaryClient && t && yc(n.remoteStore, s), c } async function Fh(n, e, t, r, s) { n.pu = (f, p, y) => async function (k, N, V, C) { let M = N.view.ru(V); M.Cs && (M = await Eu(k.localStore, N.query, !1).then(({ documents: T }) => N.view.ru(T, M))); const O = C && C.targetChanges.get(N.targetId), H = C && C.targetMismatches.get(N.targetId) != null, B = N.view.applyChanges(M, k.isPrimaryClient, O, H); return Su(k, N.targetId, B.au), B.snapshot }(n, f, p, y); const i = await Eu(n.localStore, e, !0), o = new Lb(e, i.Qs), c = o.ru(i.documents), l = zi.createSynthesizedTargetChangeForCurrentChange(t, r && n.onlineState !== "Offline", s), u = o.applyChanges(c, n.isPrimaryClient, l); Su(n, t, u.au); const d = new Vb(e, t, o); return n.Tu.set(e, d), n.Iu.has(t) ? n.Iu.get(t).push(e) : n.Iu.set(t, [e]), u.snapshot } async function $b(n, e, t) { const r = W(n), s = r.Tu.get(e), i = r.Iu.get(s.targetId); if (i.length > 1) return r.Iu.set(s.targetId, i.filter(o => !uc(o, e))), void r.Tu.delete(e); r.isPrimaryClient ? (r.sharedClientState.removeLocalQueryTarget(s.targetId), r.sharedClientState.isActiveQueryTarget(s.targetId) || await ss(r.localStore, s.targetId, !1).then(() => { r.sharedClientState.clearQueryState(s.targetId), t && is(r.remoteStore, s.targetId), as(r, s.targetId) }).catch(Sn)) : (as(r, s.targetId), await ss(r.localStore, s.targetId, !0)) } async function qb(n, e) { const t = W(n), r = t.Tu.get(e), s = t.Iu.get(r.targetId); t.isPrimaryClient && s.length === 1 && (t.sharedClientState.removeLocalQueryTarget(r.targetId), is(t.remoteStore, r.targetId)) } async function Hb(n, e, t) { const r = qh(n); try { const s = await function (o, c) { const l = W(o), u = se.now(), d = c.reduce((y, R) => y.add(R.key), ee()); let f, p; return l.persistence.runTransaction("Locally write mutations", "readwrite", y => { let R = tt(), k = ee(); return l.Ns.getEntries(y, d).next(N => { R = N, R.forEach((V, C) => { C.isValidDocument() || (k = k.add(V)) }) }).next(() => l.localDocuments.getOverlayedDocuments(y, R)).next(N => { f = N; const V = []; for (const C of c) { const M = cA(C, f.get(C.key).overlayedDocument); M != null && V.push(new bn(C.key, M, D_(M.value.mapValue), nt.exists(!0))) } return l.mutationQueue.addMutationBatch(y, u, V, c) }).next(N => { p = N; const V = N.applyToLocalDocumentSet(f, k); return l.documentOverlayCache.saveOverlays(y, N.batchId, V) }) }).then(() => ({ batchId: p.batchId, changes: z_(f) })) }(r.localStore, e); r.sharedClientState.addPendingMutation(s.batchId), function (o, c, l) { let u = o.Vu[o.currentUser.toKey()]; u || (u = new ue(Y)), u = u.insert(c, l), o.Vu[o.currentUser.toKey()] = u }(r, s.batchId, t), await Rn(r, s.changes), await ps(r.remoteStore) } catch (s) { const i = Vh(s, "Failed to persist write"); t.reject(i) } } async function eE(n, e) { const t = W(n); try { const r = await sb(t.localStore, e); e.targetChanges.forEach((s, i) => { const o = t.Au.get(i); o && (K(s.addedDocuments.size + s.modifiedDocuments.size + s.removedDocuments.size <= 1, 22616), s.addedDocuments.size > 0 ? o.hu = !0 : s.modifiedDocuments.size > 0 ? K(o.hu, 14607) : s.removedDocuments.size > 0 && (K(o.hu, 42227), o.hu = !1)) }), await Rn(t, r, e) } catch (r) { await Sn(r) } } function ep(n, e, t) { const r = W(n); if (r.isPrimaryClient && t === 0 || !r.isPrimaryClient && t === 1) { const s = []; r.Tu.forEach((i, o) => { const c = o.view.va(e); c.snapshot && s.push(c.snapshot) }), function (o, c) { const l = W(o); l.onlineState = c; let u = !1; l.queries.forEach((d, f) => { for (const p of f.Sa) p.va(c) && (u = !0) }), u && Oh(l) }(r.eventManager, e), s.length && r.Pu.H_(s), r.onlineState = e, r.isPrimaryClient && r.sharedClientState.setOnlineState(e) } } async function jb(n, e, t) { const r = W(n); r.sharedClientState.updateQueryState(e, "rejected", t); const s = r.Au.get(e), i = s && s.key; if (i) { let o = new ue($.comparator); o = o.insert(i, ye.newNoDocument(i, G.min())); const c = ee().add(i), l = new Wi(G.min(), new Map, new ue(Y), o, c); await eE(r, l), r.du = r.du.remove(i), r.Au.delete(e), $h(r) } else await ss(r.localStore, e, !1).then(() => as(r, e, t)).catch(Sn) } async function Wb(n, e) { const t = W(n), r = e.batch.batchId; try { const s = await rb(t.localStore, e); Uh(t, r, null), Bh(t, r), t.sharedClientState.updateMutationState(r, "acknowledged"), await Rn(t, s) } catch (s) { await Sn(s) } } async function zb(n, e, t) { const r = W(n); try { const s = await function (o, c) { const l = W(o); return l.persistence.runTransaction("Reject batch", "readwrite-primary", u => { let d; return l.mutationQueue.lookupMutationBatch(u, c).next(f => (K(f !== null, 37113), d = f.keys(), l.mutationQueue.removeMutationBatch(u, f))).next(() => l.mutationQueue.performConsistencyCheck(u)).next(() => l.documentOverlayCache.removeOverlaysForBatchId(u, d, c)).next(() => l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u, d)).next(() => l.localDocuments.getDocuments(u, d)) }) }(r.localStore, e); Uh(r, e, t), Bh(r, e), r.sharedClientState.updateMutationState(e, "rejected", t), await Rn(r, s) } catch (s) { await Sn(s) } } function Bh(n, e) { (n.mu.get(e) || []).forEach(t => { t.resolve() }), n.mu.delete(e) } function Uh(n, e, t) { const r = W(n); let s = r.Vu[r.currentUser.toKey()]; if (s) { const i = s.get(e); i && (t ? i.reject(t) : i.resolve(), s = s.remove(e)), r.Vu[r.currentUser.toKey()] = s } } function as(n, e, t = null) { n.sharedClientState.removeLocalQueryTarget(e); for (const r of n.Iu.get(e)) n.Tu.delete(r), t && n.Pu.yu(r, t); n.Iu.delete(e), n.isPrimaryClient && n.Ru.jr(e).forEach(r => { n.Ru.containsKey(r) || tE(n, r) }) } function tE(n, e) { n.Eu.delete(e.path.canonicalString()); const t = n.du.get(e); t !== null && (is(n.remoteStore, t), n.du = n.du.remove(e), n.Au.delete(t), $h(n)) } function Su(n, e, t) { for (const r of t) r instanceof Yy ? (n.Ru.addReference(r.key, e), Kb(n, r)) : r instanceof Jy ? (L(_s, "Document no longer in limbo: " + r.key), n.Ru.removeReference(r.key, e), n.Ru.containsKey(r.key) || tE(n, r.key)) : j(19791, { wu: r }) } function Kb(n, e) { const t = e.key, r = t.path.canonicalString(); n.du.get(t) || n.Eu.has(r) || (L(_s, "New document in limbo: " + t), n.Eu.add(r), $h(n)) } function $h(n) { for (; n.Eu.size > 0 && n.du.size < n.maxConcurrentLimboResolutions;) { const e = n.Eu.values().next().value; n.Eu.delete(e); const t = new $(ie.fromString(e)), r = n.fu.next(); n.Au.set(r, new Ob(t)), n.du = n.du.insert(t, r), yc(n.remoteStore, new Dt(it(lc(t.path)), r, "TargetPurposeLimboResolution", Qe.ce)) } } async function Rn(n, e, t) { const r = W(n), s = [], i = [], o = []; r.Tu.isEmpty() || (r.Tu.forEach((c, l) => { o.push(r.pu(l, e, t).then(u => { var d; if ((u || t) && r.isPrimaryClient) { const f = u ? !u.fromCache : (d = t == null ? void 0 : t.targetChanges.get(l.targetId)) == null ? void 0 : d.current; r.sharedClientState.updateQueryState(l.targetId, f ? "current" : "not-current") } if (u) { s.push(u); const f = Ph.As(l.targetId, u); i.push(f) } })) }), await Promise.all(o), r.Pu.H_(s), await async function (l, u) { const d = W(l); try { await d.persistence.runTransaction("notifyLocalViewChanges", "readwrite", f => A.forEach(u, p => A.forEach(p.Es, y => d.persistence.referenceDelegate.addReference(f, p.targetId, y)).next(() => A.forEach(p.ds, y => d.persistence.referenceDelegate.removeReference(f, p.targetId, y))))) } catch (f) { if (!An(f)) throw f; L(kh, "Failed to update sequence numbers: " + f) } for (const f of u) { const p = f.targetId; if (!f.fromCache) { const y = d.Ms.get(p), R = y.snapshotVersion, k = y.withLastLimboFreeSnapshotVersion(R); d.Ms = d.Ms.insert(p, k) } } }(r.localStore, i)) } async function Gb(n, e) { const t = W(n); if (!t.currentUser.isEqual(e)) { L(_s, "User change. New user:", e.toKey()); const r = await xy(t.localStore, e); t.currentUser = e, function (i, o) { i.mu.forEach(c => { c.forEach(l => { l.reject(new q(x.CANCELLED, o)) }) }), i.mu.clear() }(t, "'waitForPendingWrites' promise is rejected due to a user change."), t.sharedClientState.handleUserChange(e, r.removedBatchIds, r.addedBatchIds), await Rn(t, r.Ls) } } function Qb(n, e) { const t = W(n), r = t.Au.get(e); if (r && r.hu) return ee().add(r.key); { let s = ee(); const i = t.Iu.get(e); if (!i) return s; for (const o of i) { const c = t.Tu.get(o); s = s.unionWith(c.view.nu) } return s } } async function Xb(n, e) { const t = W(n), r = await Eu(t.localStore, e.query, !0), s = e.view.cu(r); return t.isPrimaryClient && Su(t, e.targetId, s.au), s } async function Yb(n, e) { const t = W(n); return Oy(t.localStore, e).then(r => Rn(t, r)) } async function Jb(n, e, t, r) { const s = W(n), i = await function (c, l) { const u = W(c), d = W(u.mutationQueue); return u.persistence.runTransaction("Lookup mutation documents", "readonly", f => d.er(f, l).next(p => p ? u.localDocuments.getDocuments(f, p) : A.resolve(null))) }(s.localStore, e); i !== null ? (t === "pending" ? await ps(s.remoteStore) : t === "acknowledged" || t === "rejected" ? (Uh(s, e, r || null), Bh(s, e), function (c, l) { W(W(c).mutationQueue).ir(l) }(s.localStore, e)) : j(6720, "Unknown batchState", { Su: t }), await Rn(s, i)) : L(_s, "Cannot apply mutation batch with id: " + e) } async function Zb(n, e) { const t = W(n); if (Ec(t), qh(t), e === !0 && t.gu !== !0) { const r = t.sharedClientState.getAllActiveQueryTargets(), s = await tp(t, r.toArray()); t.gu = !0, await wu(t.remoteStore, !0); for (const i of s) yc(t.remoteStore, i) } else if (e === !1 && t.gu !== !1) { const r = []; let s = Promise.resolve(); t.Iu.forEach((i, o) => { t.sharedClientState.isLocalQueryTarget(o) ? r.push(o) : s = s.then(() => (as(t, o), ss(t.localStore, o, !0))), is(t.remoteStore, o) }), await s, await tp(t, r), function (o) { const c = W(o); c.Au.forEach((l, u) => { is(c.remoteStore, u) }), c.Ru.Jr(), c.Au = new Map, c.du = new ue($.comparator) }(t), t.gu = !1, await wu(t.remoteStore, !1) } } async function tp(n, e, t) { const r = W(n), s = [], i = []; for (const o of e) { let c; const l = r.Iu.get(o); if (l && l.length !== 0) { c = await Ta(r.localStore, it(l[0])); for (const u of l) { const d = r.Tu.get(u), f = await Xb(r, d); f.snapshot && i.push(f.snapshot) } } else { const u = await Vy(r.localStore, o); c = await Ta(r.localStore, u), await Fh(r, nE(u), o, !1, c.resumeToken) } s.push(c) } return r.Pu.H_(i), s } function nE(n) { return $_(n.path, n.collectionGroup, n.orderBy, n.filters, n.limit, "F", n.startAt, n.endAt) } function eR(n) { return function (t) { return W(W(t).persistence).Ts() }(W(n).localStore) } async function tR(n, e, t, r) { const s = W(n); if (s.gu) return void L(_s, "Ignoring unexpected query state notification."); const i = s.Iu.get(e); if (i && i.length > 0) switch (t) { case "current": case "not-current": { const o = await Oy(s.localStore, H_(i[0])), c = Wi.createSynthesizedRemoteEventForCurrentChange(e, t === "current", Te.EMPTY_BYTE_STRING); await Rn(s, o, c); break } case "rejected": await ss(s.localStore, e, !0), as(s, e, r); break; default: j(64155, t) } } async function nR(n, e, t) { const r = Ec(n); if (r.gu) { for (const s of e) { if (r.Iu.has(s) && r.sharedClientState.isActiveQueryTarget(s)) { L(_s, "Adding an already active target " + s); continue } const i = await Vy(r.localStore, s), o = await Ta(r.localStore, i); await Fh(r, nE(i), o.targetId, !1, o.resumeToken), yc(r.remoteStore, o) } for (const s of t) r.Iu.has(s) && await ss(r.localStore, s, !1).then(() => { is(r.remoteStore, s), as(r, s) }).catch(Sn) } } function Ec(n) { const e = W(n); return e.remoteStore.remoteSyncer.applyRemoteEvent = eE.bind(null, e), e.remoteStore.remoteSyncer.getRemoteKeysForTarget = Qb.bind(null, e), e.remoteStore.remoteSyncer.rejectListen = jb.bind(null, e), e.Pu.H_ = Mb.bind(null, e.eventManager), e.Pu.yu = Db.bind(null, e.eventManager), e } function qh(n) { const e = W(n); return e.remoteStore.remoteSyncer.applySuccessfulWrite = Wb.bind(null, e), e.remoteStore.remoteSyncer.rejectFailedWrite = zb.bind(null, e), e } class Mi { constructor() { this.kind = "memory", this.synchronizeTabs = !1 } async initialize(e) { this.serializer = gc(e.databaseInfo.databaseId), this.sharedClientState = this.Du(e), this.persistence = this.Cu(e), await this.persistence.start(), this.localStore = this.vu(e), this.gcScheduler = this.Fu(e, this.localStore), this.indexBackfillerScheduler = this.Mu(e, this.localStore) } Fu(e, t) { return null } Mu(e, t) { return null } vu(e) { return Dy(this.persistence, new My, e.initialUser, this.serializer) } Cu(e) { return new Rh(pc.mi, this.serializer) } Du(e) { return new qy } async terminate() { var e, t; (e = this.gcScheduler) == null || e.stop(), (t = this.indexBackfillerScheduler) == null || t.stop(), this.sharedClientState.shutdown(), await this.persistence.shutdown() } } Mi.provider = { build: () => new Mi }; class rR extends Mi { constructor(e) { super(), this.cacheSizeBytes = e } Fu(e, t) { K(this.persistence.referenceDelegate instanceof Ia, 46915); const r = this.persistence.referenceDelegate.garbageCollector; return new by(r, e.asyncQueue, t) } Cu(e) { const t = this.cacheSizeBytes !== void 0 ? Ue.withCacheSize(this.cacheSizeBytes) : Ue.DEFAULT; return new Rh(r => Ia.mi(r, t), this.serializer) } } class rE extends Mi { constructor(e, t, r) { super(), this.xu = e, this.cacheSizeBytes = t, this.forceOwnership = r, this.kind = "persistent", this.synchronizeTabs = !1 } async initialize(e) { await super.initialize(e), await this.xu.initialize(this, e), await qh(this.xu.syncEngine), await ps(this.xu.remoteStore), await this.persistence.Ji(() => (this.gcScheduler && !this.gcScheduler.started && this.gcScheduler.start(), this.indexBackfillerScheduler && !this.indexBackfillerScheduler.started && this.indexBackfillerScheduler.start(), Promise.resolve())) } vu(e) { return Dy(this.persistence, new My, e.initialUser, this.serializer) } Fu(e, t) { const r = this.persistence.referenceDelegate.garbageCollector; return new by(r, e.asyncQueue, t) } Mu(e, t) { const r = new lS(t, this.persistence); return new cS(e.asyncQueue, r) } Cu(e) { const t = Ny(e.databaseInfo.databaseId, e.databaseInfo.persistenceKey), r = this.cacheSizeBytes !== void 0 ? Ue.withCacheSize(this.cacheSizeBytes) : Ue.DEFAULT; return new Ch(this.synchronizeTabs, t, e.clientId, r, e.asyncQueue, Hy(), zo(), this.serializer, this.sharedClientState, !!this.forceOwnership) } Du(e) { return new qy } } class sR extends rE { constructor(e, t) { super(e, t, !1), this.xu = e, this.cacheSizeBytes = t, this.synchronizeTabs = !0 } async initialize(e) { await super.initialize(e); const t = this.xu.syncEngine; this.sharedClientState instanceof vl && (this.sharedClientState.syncEngine = { Co: Jb.bind(null, t), vo: tR.bind(null, t), Fo: nR.bind(null, t), Ts: eR.bind(null, t), Do: Yb.bind(null, t) }, await this.sharedClientState.start()), await this.persistence.Ji(async r => { await Zb(this.xu.syncEngine, r), this.gcScheduler && (r && !this.gcScheduler.started ? this.gcScheduler.start() : r || this.gcScheduler.stop()), this.indexBackfillerScheduler && (r && !this.indexBackfillerScheduler.started ? this.indexBackfillerScheduler.start() : r || this.indexBackfillerScheduler.stop()) }) } Du(e) { const t = Hy(); if (!vl.v(t)) throw new q(x.UNIMPLEMENTED, "IndexedDB persistence is only available on platforms that support LocalStorage."); const r = Ny(e.databaseInfo.databaseId, e.databaseInfo.persistenceKey); return new vl(t, e.asyncQueue, r, e.clientId, e.initialUser) } } class Di { async initialize(e, t) { this.localStore || (this.localStore = e.localStore, this.sharedClientState = e.sharedClientState, this.datastore = this.createDatastore(t), this.remoteStore = this.createRemoteStore(t), this.eventManager = this.createEventManager(t), this.syncEngine = this.createSyncEngine(t, !e.synchronizeTabs), this.sharedClientState.onlineStateHandler = r => ep(this.syncEngine, r, 1), this.remoteStore.remoteSyncer.handleCredentialChange = Gb.bind(null, this.syncEngine), await wu(this.remoteStore, this.syncEngine.isPrimaryClient)) } createEventManager(e) { return function () { return new Pb }() } createDatastore(e) { const t = gc(e.databaseInfo.databaseId), r = function (i) { return new hb(i) }(e.databaseInfo); return function (i, o, c, l) { return new pb(i, o, c, l) }(e.authCredentials, e.appCheckCredentials, r, t) } createRemoteStore(e) { return function (r, s, i, o, c) { return new _b(r, s, i, o, c) }(this.localStore, this.datastore, e.asyncQueue, t => ep(this.syncEngine, t, 0), function () { return Gm.v() ? new Gm : new ab }()) } createSyncEngine(e, t) { return function (s, i, o, c, l, u, d) { const f = new Fb(s, i, o, c, l, u); return d && (f.gu = !0), f }(this.localStore, this.remoteStore, this.eventManager, this.sharedClientState, e.initialUser, e.maxConcurrentLimboResolutions, t) } async terminate() { var e, t; await async function (s) { const i = W(s); L(rr, "RemoteStore shutting down."), i.Ea.add(5), await Ki(i), i.Aa.shutdown(), i.Ra.set("Unknown") }(this.remoteStore), (e = this.datastore) == null || e.terminate(), (t = this.eventManager) == null || t.terminate() } } Di.provider = { build: () => new Di };/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iR { constructor(e) { this.observer = e, this.muted = !1 } next(e) { this.muted || this.observer.next && this.Ou(this.observer.next, e) } error(e) { this.muted || (this.observer.error ? this.Ou(this.observer.error, e) : Ee("Uncaught Error in snapshot listener:", e.toString())) } Nu() { this.muted = !0 } Ou(e, t) { setTimeout(() => { this.muted || e(t) }, 0) } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wn = "FirestoreClient"; class oR { constructor(e, t, r, s, i) { this.authCredentials = e, this.appCheckCredentials = t, this.asyncQueue = r, this.databaseInfo = s, this.user = Be.UNAUTHENTICATED, this.clientId = rh.newId(), this.authCredentialListener = () => Promise.resolve(), this.appCheckCredentialListener = () => Promise.resolve(), this._uninitializedComponentsProvider = i, this.authCredentials.start(r, async o => { L(wn, "Received user=", o.uid), await this.authCredentialListener(o), this.user = o }), this.appCheckCredentials.start(r, o => (L(wn, "Received new app check token=", o), this.appCheckCredentialListener(o, this.user))) } get configuration() { return { asyncQueue: this.asyncQueue, databaseInfo: this.databaseInfo, clientId: this.clientId, authCredentials: this.authCredentials, appCheckCredentials: this.appCheckCredentials, initialUser: this.user, maxConcurrentLimboResolutions: 100 } } setCredentialChangeListener(e) { this.authCredentialListener = e } setAppCheckTokenChangeListener(e) { this.appCheckCredentialListener = e } terminate() { this.asyncQueue.enterRestrictedMode(); const e = new mn; return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async () => { try { this._onlineComponents && await this._onlineComponents.terminate(), this._offlineComponents && await this._offlineComponents.terminate(), this.authCredentials.shutdown(), this.appCheckCredentials.shutdown(), e.resolve() } catch (t) { const r = Vh(t, "Failed to shutdown persistence"); e.reject(r) } }), e.promise } } async function Al(n, e) { n.asyncQueue.verifyOperationInProgress(), L(wn, "Initializing OfflineComponentProvider"); const t = n.configuration; await e.initialize(t); let r = t.initialUser; n.setCredentialChangeListener(async s => { r.isEqual(s) || (await xy(e.localStore, s), r = s) }), e.persistence.setDatabaseDeletedListener(() => n.terminate()), n._offlineComponents = e } async function np(n, e) { n.asyncQueue.verifyOperationInProgress(); const t = await aR(n); L(wn, "Initializing OnlineComponentProvider"), await e.initialize(t, n.configuration), n.setCredentialChangeListener(r => Xm(e.remoteStore, r)), n.setAppCheckTokenChangeListener((r, s) => Xm(e.remoteStore, s)), n._onlineComponents = e } async function aR(n) { if (!n._offlineComponents) if (n._uninitializedComponentsProvider) { L(wn, "Using user provided OfflineComponentProvider"); try { await Al(n, n._uninitializedComponentsProvider._offline) } catch (e) { const t = e; if (!function (s) { return s.name === "FirebaseError" ? s.code === x.FAILED_PRECONDITION || s.code === x.UNIMPLEMENTED : !(typeof DOMException < "u" && s instanceof DOMException) || s.code === 22 || s.code === 20 || s.code === 11 }(t)) throw t; Ti("Error using user provided cache. Falling back to memory cache: " + t), await Al(n, new Mi) } } else L(wn, "Using default OfflineComponentProvider"), await Al(n, new rR(void 0)); return n._offlineComponents } async function sE(n) { return n._onlineComponents || (n._uninitializedComponentsProvider ? (L(wn, "Using user provided OnlineComponentProvider"), await np(n, n._uninitializedComponentsProvider._online)) : (L(wn, "Using default OnlineComponentProvider"), await np(n, new Di))), n._onlineComponents } function cR(n) { return sE(n).then(e => e.syncEngine) } async function rp(n) { const e = await sE(n), t = e.eventManager; return t.onListen = Bb.bind(null, e.syncEngine), t.onUnlisten = $b.bind(null, e.syncEngine), t.onFirstRemoteStoreListen = Ub.bind(null, e.syncEngine), t.onLastRemoteStoreUnlisten = qb.bind(null, e.syncEngine), t }/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iE(n) { const e = {}; return n.timeoutSeconds !== void 0 && (e.timeoutSeconds = n.timeoutSeconds), e }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sp = new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lR = "firestore.googleapis.com", ip = !0; class op { constructor(e) { if (e.host === void 0) { if (e.ssl !== void 0) throw new q(x.INVALID_ARGUMENT, "Can't provide ssl option if host option is not set"); this.host = lR, this.ssl = ip } else this.host = e.host, this.ssl = e.ssl ?? ip; if (this.isUsingEmulator = e.emulatorOptions !== void 0, this.credentials = e.credentials, this.ignoreUndefinedProperties = !!e.ignoreUndefinedProperties, this.localCache = e.localCache, e.cacheSizeBytes === void 0) this.cacheSizeBytes = Ty; else { if (e.cacheSizeBytes !== -1 && e.cacheSizeBytes < Ay) throw new q(x.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576"); this.cacheSizeBytes = e.cacheSizeBytes } iS("experimentalForceLongPolling", e.experimentalForceLongPolling, "experimentalAutoDetectLongPolling", e.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e.experimentalForceLongPolling, this.experimentalForceLongPolling ? this.experimentalAutoDetectLongPolling = !1 : e.experimentalAutoDetectLongPolling === void 0 ? this.experimentalAutoDetectLongPolling = !0 : this.experimentalAutoDetectLongPolling = !!e.experimentalAutoDetectLongPolling, this.experimentalLongPollingOptions = iE(e.experimentalLongPollingOptions ?? {}), function (r) { if (r.timeoutSeconds !== void 0) { if (isNaN(r.timeoutSeconds)) throw new q(x.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`); if (r.timeoutSeconds < 5) throw new q(x.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`); if (r.timeoutSeconds > 30) throw new q(x.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`) } }(this.experimentalLongPollingOptions), this.useFetchStreams = !!e.useFetchStreams } isEqual(e) { return this.host === e.host && this.ssl === e.ssl && this.credentials === e.credentials && this.cacheSizeBytes === e.cacheSizeBytes && this.experimentalForceLongPolling === e.experimentalForceLongPolling && this.experimentalAutoDetectLongPolling === e.experimentalAutoDetectLongPolling && function (r, s) { return r.timeoutSeconds === s.timeoutSeconds }(this.experimentalLongPollingOptions, e.experimentalLongPollingOptions) && this.ignoreUndefinedProperties === e.ignoreUndefinedProperties && this.useFetchStreams === e.useFetchStreams } } class Hh { constructor(e, t, r, s) { this._authCredentials = e, this._appCheckCredentials = t, this._databaseId = r, this._app = s, this.type = "firestore-lite", this._persistenceKey = "(lite)", this._settings = new op({}), this._settingsFrozen = !1, this._emulatorOptions = {}, this._terminateTask = "notTerminated" } get app() { if (!this._app) throw new q(x.FAILED_PRECONDITION, "Firestore was not initialized using the Firebase SDK. 'app' is not available"); return this._app } get _initialized() { return this._settingsFrozen } get _terminated() { return this._terminateTask !== "notTerminated" } _setSettings(e) { if (this._settingsFrozen) throw new q(x.FAILED_PRECONDITION, "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object."); this._settings = new op(e), this._emulatorOptions = e.emulatorOptions || {}, e.credentials !== void 0 && (this._authCredentials = function (r) { if (!r) return new Xv; switch (r.type) { case "firstParty": return new Zv(r.sessionIndex || "0", r.iamToken || null, r.authTokenFactory || null); case "provider": return r.client; default: throw new q(x.INVALID_ARGUMENT, "makeAuthCredentialsProvider failed due to invalid credential type") } }(e.credentials)) } _getSettings() { return this._settings } _getEmulatorOptions() { return this._emulatorOptions } _freezeSettings() { return this._settingsFrozen = !0, this._settings } _delete() { return this._terminateTask === "notTerminated" && (this._terminateTask = this._terminate()), this._terminateTask } async _restart() { this._terminateTask === "notTerminated" ? await this._terminate() : this._terminateTask = "notTerminated" } toJSON() { return { app: this._app, databaseId: this._databaseId, settings: this._settings } } _terminate() { return function (t) { const r = sp.get(t); r && (L("ComponentProvider", "Removing Datastore"), sp.delete(t), r.terminate()) }(this), Promise.resolve() } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ic { constructor(e, t, r) { this.converter = t, this._query = r, this.type = "query", this.firestore = e } withConverter(e) { return new Ic(this.firestore, e, this._query) } } class Re { constructor(e, t, r) { this.converter = t, this._key = r, this.type = "document", this.firestore = e } get _path() { return this._key.path } get id() { return this._key.path.lastSegment() } get path() { return this._key.path.canonicalString() } get parent() { return new gn(this.firestore, this.converter, this._key.path.popLast()) } withConverter(e) { return new Re(this.firestore, e, this._key) } toJSON() { return { type: Re._jsonSchemaVersion, referencePath: this._key.toString() } } static fromJSON(e, t, r) { if ($i(t, Re._jsonSchema)) return new Re(e, r || null, new $(ie.fromString(t.referencePath))) } } Re._jsonSchemaVersion = "firestore/documentReference/1.0", Re._jsonSchema = { type: Se("string", Re._jsonSchemaVersion), referencePath: Se("string") }; class gn extends Ic { constructor(e, t, r) { super(e, t, lc(r)), this._path = r, this.type = "collection" } get id() { return this._query.path.lastSegment() } get path() { return this._query.path.canonicalString() } get parent() { const e = this._path.popLast(); return e.isEmpty() ? null : new Re(this.firestore, null, new $(e)) } withConverter(e) { return new gn(this.firestore, e, this._path) } } function uR(n, e, ...t) { if (n = jr(n), o_("collection", "path", e), n instanceof Hh) { const r = ie.fromString(e, ...t); return Qf(r), new gn(n, null, r) } { if (!(n instanceof Re || n instanceof gn)) throw new q(x.INVALID_ARGUMENT, "Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore"); const r = n._path.child(ie.fromString(e, ...t)); return Qf(r), new gn(n.firestore, null, r) } } function ys(n, e, ...t) { if (n = jr(n), arguments.length === 1 && (e = rh.newId()), o_("doc", "path", e), n instanceof Hh) { const r = ie.fromString(e, ...t); return Gf(r), new Re(n, null, new $(r)) } { if (!(n instanceof Re || n instanceof gn)) throw new q(x.INVALID_ARGUMENT, "Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore"); const r = n._path.child(ie.fromString(e, ...t)); return Gf(r), new Re(n.firestore, n instanceof gn ? n.converter : null, new $(r)) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ap = "AsyncQueue"; class cp { constructor(e = Promise.resolve()) { this.Xu = [], this.ec = !1, this.tc = [], this.nc = null, this.rc = !1, this.sc = !1, this.oc = [], this.M_ = new jy(this, "async_queue_retry"), this._c = () => { const r = zo(); r && L(ap, "Visibility state changed to " + r.visibilityState), this.M_.w_() }, this.ac = e; const t = zo(); t && typeof t.addEventListener == "function" && t.addEventListener("visibilitychange", this._c) } get isShuttingDown() { return this.ec } enqueueAndForget(e) { this.enqueue(e) } enqueueAndForgetEvenWhileRestricted(e) { this.uc(), this.cc(e) } enterRestrictedMode(e) { if (!this.ec) { this.ec = !0, this.sc = e || !1; const t = zo(); t && typeof t.removeEventListener == "function" && t.removeEventListener("visibilitychange", this._c) } } enqueue(e) { if (this.uc(), this.ec) return new Promise(() => { }); const t = new mn; return this.cc(() => this.ec && this.sc ? Promise.resolve() : (e().then(t.resolve, t.reject), t.promise)).then(() => t.promise) } enqueueRetryable(e) { this.enqueueAndForget(() => (this.Xu.push(e), this.lc())) } async lc() { if (this.Xu.length !== 0) { try { await this.Xu[0](), this.Xu.shift(), this.M_.reset() } catch (e) { if (!An(e)) throw e; L(ap, "Operation failed with retryable error: " + e) } this.Xu.length > 0 && this.M_.p_(() => this.lc()) } } cc(e) { const t = this.ac.then(() => (this.rc = !0, e().catch(r => { throw this.nc = r, this.rc = !1, Ee("INTERNAL UNHANDLED ERROR: ", lp(r)), r }).then(r => (this.rc = !1, r)))); return this.ac = t, t } enqueueAfterDelay(e, t, r) { this.uc(), this.oc.indexOf(e) > -1 && (t = 0); const s = Lh.createAndSchedule(this, e, t, r, i => this.hc(i)); return this.tc.push(s), s } uc() { this.nc && j(47125, { Pc: lp(this.nc) }) } verifyOperationInProgress() { } async Tc() { let e; do e = this.ac, await e; while (e !== this.ac) } Ic(e) { for (const t of this.tc) if (t.timerId === e) return !0; return !1 } Ec(e) { return this.Tc().then(() => { this.tc.sort((t, r) => t.targetTimeMs - r.targetTimeMs); for (const t of this.tc) if (t.skipDelay(), e !== "all" && t.timerId === e) break; return this.Tc() }) } dc(e) { this.oc.push(e) } hc(e) { const t = this.tc.indexOf(e); this.tc.splice(t, 1) } } function lp(n) {
  let e = n.message || ""; return n.stack && (e = n.stack.includes(n.message) ? n.stack : n.message + `
`+ n.stack), e
}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function up(n) { return function (t, r) { if (typeof t != "object" || t === null) return !1; const s = t; for (const i of r) if (i in s && typeof s[i] == "function") return !0; return !1 }(n, ["next", "error", "complete"]) } class Aa extends Hh { constructor(e, t, r, s) { super(e, t, r, s), this.type = "firestore", this._queue = new cp, this._persistenceKey = (s == null ? void 0 : s.name) || "[DEFAULT]" } async _terminate() { if (this._firestoreClient) { const e = this._firestoreClient.terminate(); this._queue = new cp(e), this._firestoreClient = void 0, await e } } } function hR(n, e, t) { t || (t = ha); const r = Ui(n, "firestore"); if (r.isInitialized(t)) { const s = r.getImmediate({ identifier: t }), i = r.getOptions(t); if (Yg(i, e)) return s; throw new q(x.FAILED_PRECONDITION, "initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.") } if (e.cacheSizeBytes !== void 0 && e.localCache !== void 0) throw new q(x.INVALID_ARGUMENT, "cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object"); if (e.cacheSizeBytes !== void 0 && e.cacheSizeBytes !== -1 && e.cacheSizeBytes < Ay) throw new q(x.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576"); return e.host && Wg(e.host) && Ov(e.host), r.initialize({ options: e, instanceIdentifier: t }) } function oE(n) { if (n._terminated) throw new q(x.FAILED_PRECONDITION, "The client has already been terminated."); return n._firestoreClient || dR(n), n._firestoreClient } function dR(n) { var r, s, i; const e = n._freezeSettings(), t = function (c, l, u, d) { return new OS(c, l, u, d.host, d.ssl, d.experimentalForceLongPolling, d.experimentalAutoDetectLongPolling, iE(d.experimentalLongPollingOptions), d.useFetchStreams, d.isUsingEmulator) }(n._databaseId, ((r = n._app) == null ? void 0 : r.options.appId) || "", n._persistenceKey, e); n._componentsProvider || (s = e.localCache) != null && s._offlineComponentProvider && ((i = e.localCache) != null && i._onlineComponentProvider) && (n._componentsProvider = { _offline: e.localCache._offlineComponentProvider, _online: e.localCache._onlineComponentProvider }), n._firestoreClient = new oR(n._authCredentials, n._appCheckCredentials, n._queue, t, n._componentsProvider && function (c) { const l = c == null ? void 0 : c._online.build(); return { _offline: c == null ? void 0 : c._offline.build(l), _online: l } }(n._componentsProvider)) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class at { constructor(e) { this._byteString = e } static fromBase64String(e) { try { return new at(Te.fromBase64String(e)) } catch (t) { throw new q(x.INVALID_ARGUMENT, "Failed to construct data from Base64 string: " + t) } } static fromUint8Array(e) { return new at(Te.fromUint8Array(e)) } toBase64() { return this._byteString.toBase64() } toUint8Array() { return this._byteString.toUint8Array() } toString() { return "Bytes(base64: " + this.toBase64() + ")" } isEqual(e) { return this._byteString.isEqual(e._byteString) } toJSON() { return { type: at._jsonSchemaVersion, bytes: this.toBase64() } } static fromJSON(e) { if ($i(e, at._jsonSchema)) return at.fromBase64String(e.bytes) } } at._jsonSchemaVersion = "firestore/bytes/1.0", at._jsonSchema = { type: Se("string", at._jsonSchemaVersion), bytes: Se("string") };/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jh { constructor(...e) { for (let t = 0; t < e.length; ++t)if (e[t].length === 0) throw new q(x.INVALID_ARGUMENT, "Invalid field name at argument $(i + 1). Field names must not be empty."); this._internalPath = new pe(e) } isEqual(e) { return this._internalPath.isEqual(e._internalPath) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aE { constructor(e) { this._methodName = e } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tt { constructor(e, t) { if (!isFinite(e) || e < -90 || e > 90) throw new q(x.INVALID_ARGUMENT, "Latitude must be a number between -90 and 90, but was: " + e); if (!isFinite(t) || t < -180 || t > 180) throw new q(x.INVALID_ARGUMENT, "Longitude must be a number between -180 and 180, but was: " + t); this._lat = e, this._long = t } get latitude() { return this._lat } get longitude() { return this._long } isEqual(e) { return this._lat === e._lat && this._long === e._long } _compareTo(e) { return Y(this._lat, e._lat) || Y(this._long, e._long) } toJSON() { return { latitude: this._lat, longitude: this._long, type: Tt._jsonSchemaVersion } } static fromJSON(e) { if ($i(e, Tt._jsonSchema)) return new Tt(e.latitude, e.longitude) } } Tt._jsonSchemaVersion = "firestore/geoPoint/1.0", Tt._jsonSchema = { type: Se("string", Tt._jsonSchemaVersion), latitude: Se("number"), longitude: Se("number") };/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wt { constructor(e) { this._values = (e || []).map(t => t) } toArray() { return this._values.map(e => e) } isEqual(e) { return function (r, s) { if (r.length !== s.length) return !1; for (let i = 0; i < r.length; ++i)if (r[i] !== s[i]) return !1; return !0 }(this._values, e._values) } toJSON() { return { type: wt._jsonSchemaVersion, vectorValues: this._values } } static fromJSON(e) { if ($i(e, wt._jsonSchema)) { if (Array.isArray(e.vectorValues) && e.vectorValues.every(t => typeof t == "number")) return new wt(e.vectorValues); throw new q(x.INVALID_ARGUMENT, "Expected 'vectorValues' field to be a number array") } } } wt._jsonSchemaVersion = "firestore/vectorValue/1.0", wt._jsonSchema = { type: Se("string", wt._jsonSchemaVersion), vectorValues: Se("object") };/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fR = /^__.*__$/; class mR { constructor(e, t, r) { this.data = e, this.fieldMask = t, this.fieldTransforms = r } toMutation(e, t) { return this.fieldMask !== null ? new bn(e, this.data, this.fieldMask, t, this.fieldTransforms) : new ms(e, this.data, t, this.fieldTransforms) } } function cE(n) { switch (n) { case 0: case 2: case 1: return !0; case 3: case 4: return !1; default: throw j(40011, { Ac: n }) } } class Wh { constructor(e, t, r, s, i, o) { this.settings = e, this.databaseId = t, this.serializer = r, this.ignoreUndefinedProperties = s, i === void 0 && this.Rc(), this.fieldTransforms = i || [], this.fieldMask = o || [] } get path() { return this.settings.path } get Ac() { return this.settings.Ac } Vc(e) { return new Wh({ ...this.settings, ...e }, this.databaseId, this.serializer, this.ignoreUndefinedProperties, this.fieldTransforms, this.fieldMask) } mc(e) { var s; const t = (s = this.path) == null ? void 0 : s.child(e), r = this.Vc({ path: t, fc: !1 }); return r.gc(e), r } yc(e) { var s; const t = (s = this.path) == null ? void 0 : s.child(e), r = this.Vc({ path: t, fc: !1 }); return r.Rc(), r } wc(e) { return this.Vc({ path: void 0, fc: !0 }) } Sc(e) { return ba(e, this.settings.methodName, this.settings.bc || !1, this.path, this.settings.Dc) } contains(e) { return this.fieldMask.find(t => e.isPrefixOf(t)) !== void 0 || this.fieldTransforms.find(t => e.isPrefixOf(t.field)) !== void 0 } Rc() { if (this.path) for (let e = 0; e < this.path.length; e++)this.gc(this.path.get(e)) } gc(e) { if (e.length === 0) throw this.Sc("Document fields must not be empty"); if (cE(this.Ac) && fR.test(e)) throw this.Sc('Document fields cannot begin and end with "__"') } } class pR { constructor(e, t, r) { this.databaseId = e, this.ignoreUndefinedProperties = t, this.serializer = r || gc(e) } Cc(e, t, r, s = !1) { return new Wh({ Ac: e, methodName: t, Dc: r, path: pe.emptyPath(), fc: !1, bc: s }, this.databaseId, this.serializer, this.ignoreUndefinedProperties) } } function gR(n) { const e = n._freezeSettings(), t = gc(n._databaseId); return new pR(n._databaseId, !!e.ignoreUndefinedProperties, t) } function _R(n, e, t, r, s, i = {}) { const o = n.Cc(i.merge || i.mergeFields ? 2 : 0, e, t, s); dE("Data must be an object, but it was:", o, r); const c = uE(r, o); let l, u; if (i.merge) l = new ct(o.fieldMask), u = o.fieldTransforms; else if (i.mergeFields) { const d = []; for (const f of i.mergeFields) { const p = yR(e, f, t); if (!o.contains(p)) throw new q(x.INVALID_ARGUMENT, `Field '${p}' is specified in your field mask but missing from your input data.`); IR(d, p) || d.push(p) } l = new ct(d), u = o.fieldTransforms.filter(f => l.covers(f.field)) } else l = null, u = o.fieldTransforms; return new mR(new Ke(c), l, u) } function lE(n, e) { if (hE(n = jr(n))) return dE("Unsupported field value:", e, n), uE(n, e); if (n instanceof aE) return function (r, s) { if (!cE(s.Ac)) throw s.Sc(`${r._methodName}() can only be used with update() and set()`); if (!s.path) throw s.Sc(`${r._methodName}() is not currently supported inside arrays`); const i = r._toFieldTransform(s); i && s.fieldTransforms.push(i) }(n, e), null; if (n === void 0 && e.ignoreUndefinedProperties) return null; if (e.path && e.fieldMask.push(e.path), n instanceof Array) { if (e.settings.fc && e.Ac !== 4) throw e.Sc("Nested arrays are not supported"); return function (r, s) { const i = []; let o = 0; for (const c of r) { let l = lE(c, s.wc(o)); l == null && (l = { nullValue: "NULL_VALUE" }), i.push(l), o++ } return { arrayValue: { values: i } } }(n, e) } return function (r, s) { if ((r = jr(r)) === null) return { nullValue: "NULL_VALUE" }; if (typeof r == "number") return tA(s.serializer, r); if (typeof r == "boolean") return { booleanValue: r }; if (typeof r == "string") return { stringValue: r }; if (r instanceof Date) { const i = se.fromDate(r); return { timestampValue: rs(s.serializer, i) } } if (r instanceof se) { const i = new se(r.seconds, 1e3 * Math.floor(r.nanoseconds / 1e3)); return { timestampValue: rs(s.serializer, i) } } if (r instanceof Tt) return { geoPointValue: { latitude: r.latitude, longitude: r.longitude } }; if (r instanceof at) return { bytesValue: iy(s.serializer, r._byteString) }; if (r instanceof Re) { const i = s.databaseId, o = r.firestore._databaseId; if (!o.isEqual(i)) throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`); return { referenceValue: vh(r.firestore._databaseId || s.databaseId, r._key.path) } } if (r instanceof wt) return function (o, c) { return { mapValue: { fields: { [dh]: { stringValue: fh }, [Yr]: { arrayValue: { values: o.toArray().map(u => { if (typeof u != "number") throw c.Sc("VectorValues must only contain numeric values."); return _h(c.serializer, u) }) } } } } } }(r, s); throw s.Sc(`Unsupported field value: ${sh(r)}`) }(n, e) } function uE(n, e) { const t = {}; return S_(n) ? e.path && e.path.length > 0 && e.fieldMask.push(e.path) : or(n, (r, s) => { const i = lE(s, e.mc(r)); i != null && (t[r] = i) }), { mapValue: { fields: t } } } function hE(n) { return !(typeof n != "object" || n === null || n instanceof Array || n instanceof Date || n instanceof se || n instanceof Tt || n instanceof at || n instanceof Re || n instanceof aE || n instanceof wt) } function dE(n, e, t) { if (!hE(t) || !a_(t)) { const r = sh(t); throw r === "an object" ? e.Sc(n + " a custom object") : e.Sc(n + " " + r) } } function yR(n, e, t) { if ((e = jr(e)) instanceof jh) return e._internalPath; if (typeof e == "string") return fE(n, e); throw ba("Field path arguments must be of type string or ", n, !1, void 0, t) } const ER = new RegExp("[~\\*/\\[\\]]"); function fE(n, e, t) { if (e.search(ER) >= 0) throw ba(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`, n, !1, void 0, t); try { return new jh(...e.split("."))._internalPath } catch { throw ba(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`, n, !1, void 0, t) } } function ba(n, e, t, r, s) { const i = r && !r.isEmpty(), o = s !== void 0; let c = `Function ${e}() called with invalid data`; t && (c += " (via `toFirestore()`)"), c += ". "; let l = ""; return (i || o) && (l += " (found", i && (l += ` in field ${r}`), o && (l += ` in document ${s}`), l += ")"), new q(x.INVALID_ARGUMENT, c + n + l) } function IR(n, e) { return n.some(t => t.isEqual(e)) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mE { constructor(e, t, r, s, i) { this._firestore = e, this._userDataWriter = t, this._key = r, this._document = s, this._converter = i } get id() { return this._key.path.lastSegment() } get ref() { return new Re(this._firestore, this._converter, this._key) } exists() { return this._document !== null } data() { if (this._document) { if (this._converter) { const e = new TR(this._firestore, this._userDataWriter, this._key, this._document, null); return this._converter.fromFirestore(e) } return this._userDataWriter.convertValue(this._document.data.value) } } get(e) { if (this._document) { const t = this._document.data.field(pE("DocumentSnapshot.get", e)); if (t !== null) return this._userDataWriter.convertValue(t) } } } class TR extends mE { data() { return super.data() } } function pE(n, e) { return typeof e == "string" ? fE(n, e) : e instanceof jh ? e._internalPath : e._delegate._internalPath }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wR(n) { if (n.limitType === "L" && n.explicitOrderBy.length === 0) throw new q(x.UNIMPLEMENTED, "limitToLast() queries require specifying at least one orderBy() clause") } class vR { convertValue(e, t = "none") { switch (En(e)) { case 0: return null; case 1: return e.booleanValue; case 2: return me(e.integerValue || e.doubleValue); case 3: return this.convertTimestamp(e.timestampValue); case 4: return this.convertServerTimestamp(e, t); case 5: return e.stringValue; case 6: return this.convertBytes(Bt(e.bytesValue)); case 7: return this.convertReference(e.referenceValue); case 8: return this.convertGeoPoint(e.geoPointValue); case 9: return this.convertArray(e.arrayValue, t); case 11: return this.convertObject(e.mapValue, t); case 10: return this.convertVectorValue(e.mapValue); default: throw j(62114, { value: e }) } } convertObject(e, t) { return this.convertObjectMap(e.fields, t) } convertObjectMap(e, t = "none") { const r = {}; return or(e, (s, i) => { r[s] = this.convertValue(i, t) }), r } convertVectorValue(e) { var r, s, i; const t = (i = (s = (r = e.fields) == null ? void 0 : r[Yr].arrayValue) == null ? void 0 : s.values) == null ? void 0 : i.map(o => me(o.doubleValue)); return new wt(t) } convertGeoPoint(e) { return new Tt(me(e.latitude), me(e.longitude)) } convertArray(e, t) { return (e.values || []).map(r => this.convertValue(r, t)) } convertServerTimestamp(e, t) { switch (t) { case "previous": const r = oc(e); return r == null ? null : this.convertValue(r, t); case "estimate": return this.convertTimestamp(Ri(e)); default: return null } } convertTimestamp(e) { const t = Ft(e); return new se(t.seconds, t.nanos) } convertDocumentKey(e, t) { const r = ie.fromString(e); K(py(r), 9688, { name: e }); const s = new Jn(r.get(1), r.get(3)), i = new $(r.popFirst(5)); return s.isEqual(t) || Ee(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`), i } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SR(n, e, t) { let r; return r = n ? t && (t.merge || t.mergeFields) ? n.toFirestore(e, t) : n.toFirestore(e) : e, r } class Xs { constructor(e, t) { this.hasPendingWrites = e, this.fromCache = t } isEqual(e) { return this.hasPendingWrites === e.hasPendingWrites && this.fromCache === e.fromCache } } class Qn extends mE { constructor(e, t, r, s, i, o) { super(e, t, r, s, o), this._firestore = e, this._firestoreImpl = e, this.metadata = i } exists() { return super.exists() } data(e = {}) { if (this._document) { if (this._converter) { const t = new Ko(this._firestore, this._userDataWriter, this._key, this._document, this.metadata, null); return this._converter.fromFirestore(t, e) } return this._userDataWriter.convertValue(this._document.data.value, e.serverTimestamps) } } get(e, t = {}) { if (this._document) { const r = this._document.data.field(pE("DocumentSnapshot.get", e)); if (r !== null) return this._userDataWriter.convertValue(r, t.serverTimestamps) } } toJSON() { if (this.metadata.hasPendingWrites) throw new q(x.FAILED_PRECONDITION, "DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON()."); const e = this._document, t = {}; return t.type = Qn._jsonSchemaVersion, t.bundle = "", t.bundleSource = "DocumentSnapshot", t.bundleName = this._key.toString(), !e || !e.isValidDocument() || !e.isFoundDocument() ? t : (this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields, "previous"), t.bundle = (this._firestore, this.ref.path, "NOT SUPPORTED"), t) } } Qn._jsonSchemaVersion = "firestore/documentSnapshot/1.0", Qn._jsonSchema = { type: Se("string", Qn._jsonSchemaVersion), bundleSource: Se("string", "DocumentSnapshot"), bundleName: Se("string"), bundle: Se("string") }; class Ko extends Qn { data(e = {}) { return super.data(e) } } class Or { constructor(e, t, r, s) { this._firestore = e, this._userDataWriter = t, this._snapshot = s, this.metadata = new Xs(s.hasPendingWrites, s.fromCache), this.query = r } get docs() { const e = []; return this.forEach(t => e.push(t)), e } get size() { return this._snapshot.docs.size } get empty() { return this.size === 0 } forEach(e, t) { this._snapshot.docs.forEach(r => { e.call(t, new Ko(this._firestore, this._userDataWriter, r.key, r, new Xs(this._snapshot.mutatedKeys.has(r.key), this._snapshot.fromCache), this.query.converter)) }) } docChanges(e = {}) { const t = !!e.includeMetadataChanges; if (t && this._snapshot.excludesMetadataChanges) throw new q(x.INVALID_ARGUMENT, "To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot()."); return this._cachedChanges && this._cachedChangesIncludeMetadataChanges === t || (this._cachedChanges = function (s, i) { if (s._snapshot.oldDocs.isEmpty()) { let o = 0; return s._snapshot.docChanges.map(c => { const l = new Ko(s._firestore, s._userDataWriter, c.doc.key, c.doc, new Xs(s._snapshot.mutatedKeys.has(c.doc.key), s._snapshot.fromCache), s.query.converter); return c.doc, { type: "added", doc: l, oldIndex: -1, newIndex: o++ } }) } { let o = s._snapshot.oldDocs; return s._snapshot.docChanges.filter(c => i || c.type !== 3).map(c => { const l = new Ko(s._firestore, s._userDataWriter, c.doc.key, c.doc, new Xs(s._snapshot.mutatedKeys.has(c.doc.key), s._snapshot.fromCache), s.query.converter); let u = -1, d = -1; return c.type !== 0 && (u = o.indexOf(c.doc.key), o = o.delete(c.doc.key)), c.type !== 1 && (o = o.add(c.doc), d = o.indexOf(c.doc.key)), { type: AR(c.type), doc: l, oldIndex: u, newIndex: d } }) } }(this, t), this._cachedChangesIncludeMetadataChanges = t), this._cachedChanges } toJSON() { if (this.metadata.hasPendingWrites) throw new q(x.FAILED_PRECONDITION, "QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON()."); const e = {}; e.type = Or._jsonSchemaVersion, e.bundleSource = "QuerySnapshot", e.bundleName = rh.newId(), this._firestore._databaseId.database, this._firestore._databaseId.projectId; const t = [], r = [], s = []; return this.docs.forEach(i => { i._document !== null && (t.push(i._document), r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields, "previous")), s.push(i.ref.path)) }), e.bundle = (this._firestore, this.query._query, e.bundleName, "NOT SUPPORTED"), e } } function AR(n) { switch (n) { case 0: return "added"; case 2: case 3: return "modified"; case 1: return "removed"; default: return j(61501, { type: n }) } } Or._jsonSchemaVersion = "firestore/querySnapshot/1.0", Or._jsonSchema = { type: Se("string", Or._jsonSchemaVersion), bundleSource: Se("string", "QuerySnapshot"), bundleName: Se("string"), bundle: Se("string") }; class gE extends vR { constructor(e) { super(), this.firestore = e } convertBytes(e) { return new at(e) } convertReference(e) { const t = this.convertDocumentKey(e, this.firestore._databaseId); return new Re(this.firestore, null, t) } } function Ra(n, e, t) { n = ti(n, Re); const r = ti(n.firestore, Aa), s = SR(n.converter, e, t); return bR(r, [_R(gR(r), "setDoc", n._key, s, n.converter !== null, t).toMutation(n._key, nt.none())]) } function Tc(n, ...e) { var l, u, d; n = jr(n); let t = { includeMetadataChanges: !1, source: "default" }, r = 0; typeof e[r] != "object" || up(e[r]) || (t = e[r++]); const s = { includeMetadataChanges: t.includeMetadataChanges, source: t.source }; if (up(e[r])) { const f = e[r]; e[r] = (l = f.next) == null ? void 0 : l.bind(f), e[r + 1] = (u = f.error) == null ? void 0 : u.bind(f), e[r + 2] = (d = f.complete) == null ? void 0 : d.bind(f) } let i, o, c; if (n instanceof Re) o = ti(n.firestore, Aa), c = lc(n._key.path), i = { next: f => { e[r] && e[r](RR(o, n, f)) }, error: e[r + 1], complete: e[r + 2] }; else { const f = ti(n, Ic); o = ti(f.firestore, Aa), c = f._query; const p = new gE(o); i = { next: y => { e[r] && e[r](new Or(o, p, f, y)) }, error: e[r + 1], complete: e[r + 2] }, wR(n._query) } return function (p, y, R, k) { const N = new iR(k), V = new xb(y, N, R); return p.asyncQueue.enqueueAndForget(async () => kb(await rp(p), V)), () => { N.Nu(), p.asyncQueue.enqueueAndForget(async () => Nb(await rp(p), V)) } }(oE(o), c, s, i) } function bR(n, e) { return function (r, s) { const i = new mn; return r.asyncQueue.enqueueAndForget(async () => Hb(await cR(r), s, i)), i.promise }(oE(n), e) } function RR(n, e, t) { const r = t.docs.get(e._key), s = new gE(n); return new Qn(n, s, e._key, r, new Xs(t.hasPendingWrites, t.fromCache), e.converter) } class CR { constructor(e) { let t; this.kind = "persistent", e != null && e.tabManager ? (e.tabManager._initialize(e), t = e.tabManager) : (t = MR(void 0), t._initialize(e)), this._onlineComponentProvider = t._onlineComponentProvider, this._offlineComponentProvider = t._offlineComponentProvider } toJSON() { return { kind: this.kind } } } function PR(n) { return new CR(n) } class kR { constructor(e) { this.forceOwnership = e, this.kind = "persistentSingleTab" } toJSON() { return { kind: this.kind } } _initialize(e) { this._onlineComponentProvider = Di.provider, this._offlineComponentProvider = { build: t => new rE(t, e == null ? void 0 : e.cacheSizeBytes, this.forceOwnership) } } } class NR { constructor() { this.kind = "PersistentMultipleTab" } toJSON() { return { kind: this.kind } } _initialize(e) { this._onlineComponentProvider = Di.provider, this._offlineComponentProvider = { build: t => new sR(t, e == null ? void 0 : e.cacheSizeBytes) } } } function MR(n) { return new kR(n == null ? void 0 : n.forceOwnership) } function DR() { return new NR } (function (e, t = !0) { (function (s) { fs = s })(ds), yn(new Hv("firestore", (r, { instanceIdentifier: s, options: i }) => { const o = r.getProvider("app").getImmediate(), c = new Aa(new Yv(r.getProvider("auth-internal")), new eS(o, r.getProvider("app-check-internal")), function (u, d) { if (!Object.prototype.hasOwnProperty.apply(u.options, ["projectId"])) throw new q(x.INVALID_ARGUMENT, '"projectId" not provided in firebase.initializeApp.'); return new Jn(u.options.projectId, d) }(o, s), o); return i = { useFetchStreams: t, ...i }, c._setSettings(i), c }, "PUBLIC").setMultipleInstances(!0)), Vt(jf, Wf, e), Vt(jf, Wf, "esm2020") })(); const xR = () => { }; var hp = {};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LR = function (n) { const e = []; let t = 0; for (let r = 0; r < n.length; r++) { let s = n.charCodeAt(r); s < 128 ? e[t++] = s : s < 2048 ? (e[t++] = s >> 6 | 192, e[t++] = s & 63 | 128) : (s & 64512) === 55296 && r + 1 < n.length && (n.charCodeAt(r + 1) & 64512) === 56320 ? (s = 65536 + ((s & 1023) << 10) + (n.charCodeAt(++r) & 1023), e[t++] = s >> 18 | 240, e[t++] = s >> 12 & 63 | 128, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128) : (e[t++] = s >> 12 | 224, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128) } return e }, VR = function (n) { const e = []; let t = 0, r = 0; for (; t < n.length;) { const s = n[t++]; if (s < 128) e[r++] = String.fromCharCode(s); else if (s > 191 && s < 224) { const i = n[t++]; e[r++] = String.fromCharCode((s & 31) << 6 | i & 63) } else if (s > 239 && s < 365) { const i = n[t++], o = n[t++], c = n[t++], l = ((s & 7) << 18 | (i & 63) << 12 | (o & 63) << 6 | c & 63) - 65536; e[r++] = String.fromCharCode(55296 + (l >> 10)), e[r++] = String.fromCharCode(56320 + (l & 1023)) } else { const i = n[t++], o = n[t++]; e[r++] = String.fromCharCode((s & 15) << 12 | (i & 63) << 6 | o & 63) } } return e.join("") }, OR = { byteToCharMap_: null, charToByteMap_: null, byteToCharMapWebSafe_: null, charToByteMapWebSafe_: null, ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", get ENCODED_VALS() { return this.ENCODED_VALS_BASE + "+/=" }, get ENCODED_VALS_WEBSAFE() { return this.ENCODED_VALS_BASE + "-_." }, HAS_NATIVE_SUPPORT: typeof atob == "function", encodeByteArray(n, e) { if (!Array.isArray(n)) throw Error("encodeByteArray takes an array as a parameter"); this.init_(); const t = e ? this.byteToCharMapWebSafe_ : this.byteToCharMap_, r = []; for (let s = 0; s < n.length; s += 3) { const i = n[s], o = s + 1 < n.length, c = o ? n[s + 1] : 0, l = s + 2 < n.length, u = l ? n[s + 2] : 0, d = i >> 2, f = (i & 3) << 4 | c >> 4; let p = (c & 15) << 2 | u >> 6, y = u & 63; l || (y = 64, o || (p = 64)), r.push(t[d], t[f], t[p], t[y]) } return r.join("") }, encodeString(n, e) { return this.HAS_NATIVE_SUPPORT && !e ? btoa(n) : this.encodeByteArray(LR(n), e) }, decodeString(n, e) { return this.HAS_NATIVE_SUPPORT && !e ? atob(n) : VR(this.decodeStringToByteArray(n, e)) }, decodeStringToByteArray(n, e) { this.init_(); const t = e ? this.charToByteMapWebSafe_ : this.charToByteMap_, r = []; for (let s = 0; s < n.length;) { const i = t[n.charAt(s++)], c = s < n.length ? t[n.charAt(s)] : 0; ++s; const u = s < n.length ? t[n.charAt(s)] : 64; ++s; const f = s < n.length ? t[n.charAt(s)] : 64; if (++s, i == null || c == null || u == null || f == null) throw new FR; const p = i << 2 | c >> 4; if (r.push(p), u !== 64) { const y = c << 4 & 240 | u >> 2; if (r.push(y), f !== 64) { const R = u << 6 & 192 | f; r.push(R) } } } return r }, init_() { if (!this.byteToCharMap_) { this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {}; for (let n = 0; n < this.ENCODED_VALS.length; n++)this.byteToCharMap_[n] = this.ENCODED_VALS.charAt(n), this.charToByteMap_[this.byteToCharMap_[n]] = n, this.byteToCharMapWebSafe_[n] = this.ENCODED_VALS_WEBSAFE.charAt(n), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]] = n, n >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)] = n, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)] = n) } } }; let FR = class extends Error { constructor() { super(...arguments), this.name = "DecodeBase64StringError" } }; const _E = function (n) { try { return OR.decodeString(n, !0) } catch (e) { console.error("base64Decode failed: ", e) } return null };/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BR() { if (typeof self < "u") return self; if (typeof window < "u") return window; if (typeof global < "u") return global; throw new Error("Unable to locate global object.") }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const UR = () => BR().__FIREBASE_DEFAULTS__, $R = () => { if (typeof process > "u" || typeof hp > "u") return; const n = hp.__FIREBASE_DEFAULTS__; if (n) return JSON.parse(n) }, qR = () => { if (typeof document > "u") return; let n; try { n = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/) } catch { return } const e = n && _E(n[1]); return e && JSON.parse(e) }, yE = () => { try { return xR() || UR() || $R() || qR() } catch (n) { console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`); return } }, HR = n => { var e, t; return (t = (e = yE()) == null ? void 0 : e.emulatorHosts) == null ? void 0 : t[n] }, EE = n => { var e; return (e = yE()) == null ? void 0 : e[`_${n}`] };/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wc(n) { try { return (n.startsWith("http://") || n.startsWith("https://") ? new URL(n).hostname : n).endsWith(".cloudworkstations.dev") } catch { return !1 } } async function jR(n) { return (await fetch(n, { credentials: "include" })).ok } const hi = {}; function WR() { const n = { prod: [], emulator: [] }; for (const e of Object.keys(hi)) hi[e] ? n.emulator.push(e) : n.prod.push(e); return n } function zR(n) { let e = document.getElementById(n), t = !1; return e || (e = document.createElement("div"), e.setAttribute("id", n), t = !0), { created: t, element: e } } let dp = !1; function KR(n, e) {
  if (typeof window > "u" || typeof document > "u" || !wc(window.location.host) || hi[n] === e || hi[n] || dp) return; hi[n] = e; function t(p) { return `__firebase__banner__${p}` } const r = "__firebase__banner", i = WR().prod.length > 0; function o() { const p = document.getElementById(r); p && p.remove() } function c(p) { p.style.display = "flex", p.style.background = "#7faaf0", p.style.position = "fixed", p.style.bottom = "5px", p.style.left = "5px", p.style.padding = ".5em", p.style.borderRadius = "5px", p.style.alignItems = "center" } function l(p, y) { p.setAttribute("width", "24"), p.setAttribute("id", y), p.setAttribute("height", "24"), p.setAttribute("viewBox", "0 0 24 24"), p.setAttribute("fill", "none"), p.style.marginLeft = "-6px" } function u() { const p = document.createElement("span"); return p.style.cursor = "pointer", p.style.marginLeft = "16px", p.style.fontSize = "24px", p.innerHTML = " &times;", p.onclick = () => { dp = !0, o() }, p } function d(p, y) { p.setAttribute("id", y), p.innerText = "Learn more", p.href = "https://firebase.google.com/docs/studio/preview-apps#preview-backend", p.setAttribute("target", "__blank"), p.style.paddingLeft = "5px", p.style.textDecoration = "underline" } function f() {
    const p = zR(r), y = t("text"), R = document.getElementById(y) || document.createElement("span"), k = t("learnmore"), N = document.getElementById(k) || document.createElement("a"), V = t("preprendIcon"), C = document.getElementById(V) || document.createElementNS("http://www.w3.org/2000/svg", "svg"); if (p.created) { const M = p.element; c(M), d(N, k); const O = u(); l(C, V), M.append(C, R, N, O), document.body.appendChild(M) } i ? (R.innerText = "Preview backend disconnected.", C.innerHTML = `<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`) : (C.innerHTML = `<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`, R.innerText = "Preview backend running in this workspace."), R.setAttribute("id", y)
  } document.readyState === "loading" ? window.addEventListener("DOMContentLoaded", f) : f()
}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ze() { return typeof navigator < "u" && typeof navigator.userAgent == "string" ? navigator.userAgent : "" } function GR() { return typeof window < "u" && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ze()) } function QR() { return typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers" } function XR() { const n = typeof chrome == "object" ? chrome.runtime : typeof browser == "object" ? browser.runtime : void 0; return typeof n == "object" && n.id !== void 0 } function YR() { return typeof navigator == "object" && navigator.product === "ReactNative" } function JR() { const n = ze(); return n.indexOf("MSIE ") >= 0 || n.indexOf("Trident/") >= 0 }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZR = "FirebaseError"; let vc = class IE extends Error { constructor(e, t, r) { super(t), this.code = e, this.customData = r, this.name = ZR, Object.setPrototypeOf(this, IE.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Sc.prototype.create) } }, Sc = class { constructor(e, t, r) { this.service = e, this.serviceName = t, this.errors = r } create(e, ...t) { const r = t[0] || {}, s = `${this.service}/${e}`, i = this.errors[e], o = i ? eC(i, r) : "Error", c = `${this.serviceName}: ${o} (${s}).`; return new vc(s, c, r) } }; function eC(n, e) { return n.replace(tC, (t, r) => { const s = e[r]; return s != null ? String(s) : `<${r}?>` }) } const tC = /\{\$([^}]+)}/g; function nC(n) { for (const e in n) if (Object.prototype.hasOwnProperty.call(n, e)) return !1; return !0 } function Ca(n, e) { if (n === e) return !0; const t = Object.keys(n), r = Object.keys(e); for (const s of t) { if (!r.includes(s)) return !1; const i = n[s], o = e[s]; if (fp(i) && fp(o)) { if (!Ca(i, o)) return !1 } else if (i !== o) return !1 } for (const s of r) if (!t.includes(s)) return !1; return !0 } function fp(n) { return n !== null && typeof n == "object" }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gi(n) { const e = []; for (const [t, r] of Object.entries(n)) Array.isArray(r) ? r.forEach(s => { e.push(encodeURIComponent(t) + "=" + encodeURIComponent(s)) }) : e.push(encodeURIComponent(t) + "=" + encodeURIComponent(r)); return e.length ? "&" + e.join("&") : "" } function rC(n, e) { const t = new sC(n, e); return t.subscribe.bind(t) } class sC { constructor(e, t) { this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = t, this.task.then(() => { e(this) }).catch(r => { this.error(r) }) } next(e) { this.forEachObserver(t => { t.next(e) }) } error(e) { this.forEachObserver(t => { t.error(e) }), this.close(e) } complete() { this.forEachObserver(e => { e.complete() }), this.close() } subscribe(e, t, r) { let s; if (e === void 0 && t === void 0 && r === void 0) throw new Error("Missing Observer."); iC(e, ["next", "error", "complete"]) ? s = e : s = { next: e, error: t, complete: r }, s.next === void 0 && (s.next = bl), s.error === void 0 && (s.error = bl), s.complete === void 0 && (s.complete = bl); const i = this.unsubscribeOne.bind(this, this.observers.length); return this.finalized && this.task.then(() => { try { this.finalError ? s.error(this.finalError) : s.complete() } catch { } }), this.observers.push(s), i } unsubscribeOne(e) { this.observers === void 0 || this.observers[e] === void 0 || (delete this.observers[e], this.observerCount -= 1, this.observerCount === 0 && this.onNoObservers !== void 0 && this.onNoObservers(this)) } forEachObserver(e) { if (!this.finalized) for (let t = 0; t < this.observers.length; t++)this.sendOne(t, e) } sendOne(e, t) { this.task.then(() => { if (this.observers !== void 0 && this.observers[e] !== void 0) try { t(this.observers[e]) } catch (r) { typeof console < "u" && console.error && console.error(r) } }) } close(e) { this.finalized || (this.finalized = !0, e !== void 0 && (this.finalError = e), this.task.then(() => { this.observers = void 0, this.onNoObservers = void 0 })) } } function iC(n, e) { if (typeof n != "object" || n === null) return !1; for (const t of e) if (t in n && typeof n[t] == "function") return !0; return !1 } function bl() { }/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cr(n) { return n && n._delegate ? n._delegate : n }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var le; (function (n) { n[n.DEBUG = 0] = "DEBUG", n[n.VERBOSE = 1] = "VERBOSE", n[n.INFO = 2] = "INFO", n[n.WARN = 3] = "WARN", n[n.ERROR = 4] = "ERROR", n[n.SILENT = 5] = "SILENT" })(le || (le = {})); const oC = { debug: le.DEBUG, verbose: le.VERBOSE, info: le.INFO, warn: le.WARN, error: le.ERROR, silent: le.SILENT }, aC = le.INFO, cC = { [le.DEBUG]: "log", [le.VERBOSE]: "log", [le.INFO]: "info", [le.WARN]: "warn", [le.ERROR]: "error" }, lC = (n, e, ...t) => { if (e < n.logLevel) return; const r = new Date().toISOString(), s = cC[e]; if (s) console[s](`[${r}]  ${n.name}:`, ...t); else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`) }; let uC = class { constructor(e) { this.name = e, this._logLevel = aC, this._logHandler = lC, this._userLogHandler = null } get logLevel() { return this._logLevel } set logLevel(e) { if (!(e in le)) throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``); this._logLevel = e } setLogLevel(e) { this._logLevel = typeof e == "string" ? oC[e] : e } get logHandler() { return this._logHandler } set logHandler(e) { if (typeof e != "function") throw new TypeError("Value assigned to `logHandler` must be a function"); this._logHandler = e } get userLogHandler() { return this._userLogHandler } set userLogHandler(e) { this._userLogHandler = e } debug(...e) { this._userLogHandler && this._userLogHandler(this, le.DEBUG, ...e), this._logHandler(this, le.DEBUG, ...e) } log(...e) { this._userLogHandler && this._userLogHandler(this, le.VERBOSE, ...e), this._logHandler(this, le.VERBOSE, ...e) } info(...e) { this._userLogHandler && this._userLogHandler(this, le.INFO, ...e), this._logHandler(this, le.INFO, ...e) } warn(...e) { this._userLogHandler && this._userLogHandler(this, le.WARN, ...e), this._logHandler(this, le.WARN, ...e) } error(...e) { this._userLogHandler && this._userLogHandler(this, le.ERROR, ...e), this._logHandler(this, le.ERROR, ...e) } }, mp = class { constructor(e, t, r) { this.name = e, this.instanceFactory = t, this.type = r, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null } setInstantiationMode(e) { return this.instantiationMode = e, this } setMultipleInstances(e) { return this.multipleInstances = e, this } setServiceProps(e) { return this.serviceProps = e, this } setInstanceCreatedCallback(e) { return this.onInstanceCreated = e, this } }; function TE() { return { "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK." } } const hC = TE, wE = new Sc("auth", "Firebase", TE());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pa = new uC("@firebase/auth"); function dC(n, ...e) { Pa.logLevel <= le.WARN && Pa.warn(`Auth (${ds}): ${n}`, ...e) } function Go(n, ...e) { Pa.logLevel <= le.ERROR && Pa.error(`Auth (${ds}): ${n}`, ...e) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ut(n, ...e) { throw zh(n, ...e) } function vt(n, ...e) { return zh(n, ...e) } function vE(n, e, t) { const r = { ...hC(), [e]: t }; return new Sc("auth", "Firebase", r).create(e, { appName: n.name }) } function _n(n) { return vE(n, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp") } function zh(n, ...e) { if (typeof n != "string") { const t = e[0], r = [...e.slice(1)]; return r[0] && (r[0].appName = n.name), n._errorFactory.create(t, ...r) } return wE.create(n, ...e) } function X(n, e, ...t) { if (!n) throw zh(e, ...t) } function xt(n) { const e = "INTERNAL ASSERTION FAILED: " + n; throw Go(e), new Error(e) } function $t(n, e) { n || xt(e) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Au() { var n; return typeof self < "u" && ((n = self.location) == null ? void 0 : n.href) || "" } function fC() { return pp() === "http:" || pp() === "https:" } function pp() { var n; return typeof self < "u" && ((n = self.location) == null ? void 0 : n.protocol) || null }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mC() { return typeof navigator < "u" && navigator && "onLine" in navigator && typeof navigator.onLine == "boolean" && (fC() || XR() || "connection" in navigator) ? navigator.onLine : !0 } function pC() { if (typeof navigator > "u") return null; const n = navigator; return n.languages && n.languages[0] || n.language || null }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qi { constructor(e, t) { this.shortDelay = e, this.longDelay = t, $t(t > e, "Short delay should be less than long delay!"), this.isMobile = GR() || YR() } get() { return mC() ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kh(n, e) { $t(n.emulator, "Emulator should always be set here"); const { url: t } = n.emulator; return e ? `${t}${e.startsWith("/") ? e.slice(1) : e}` : t }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SE { static initialize(e, t, r) { this.fetchImpl = e, t && (this.headersImpl = t), r && (this.responseImpl = r) } static fetch() { if (this.fetchImpl) return this.fetchImpl; if (typeof self < "u" && "fetch" in self) return self.fetch; if (typeof globalThis < "u" && globalThis.fetch) return globalThis.fetch; if (typeof fetch < "u") return fetch; xt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill") } static headers() { if (this.headersImpl) return this.headersImpl; if (typeof self < "u" && "Headers" in self) return self.Headers; if (typeof globalThis < "u" && globalThis.Headers) return globalThis.Headers; if (typeof Headers < "u") return Headers; xt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill") } static response() { if (this.responseImpl) return this.responseImpl; if (typeof self < "u" && "Response" in self) return self.Response; if (typeof globalThis < "u" && globalThis.Response) return globalThis.Response; if (typeof Response < "u") return Response; xt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill") } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gC = { CREDENTIAL_MISMATCH: "custom-token-mismatch", MISSING_CUSTOM_TOKEN: "internal-error", INVALID_IDENTIFIER: "invalid-email", MISSING_CONTINUE_URI: "internal-error", INVALID_PASSWORD: "wrong-password", MISSING_PASSWORD: "missing-password", INVALID_LOGIN_CREDENTIALS: "invalid-credential", EMAIL_EXISTS: "email-already-in-use", PASSWORD_LOGIN_DISABLED: "operation-not-allowed", INVALID_IDP_RESPONSE: "invalid-credential", INVALID_PENDING_TOKEN: "invalid-credential", FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use", MISSING_REQ_TYPE: "internal-error", EMAIL_NOT_FOUND: "user-not-found", RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests", EXPIRED_OOB_CODE: "expired-action-code", INVALID_OOB_CODE: "invalid-action-code", MISSING_OOB_CODE: "internal-error", CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login", INVALID_ID_TOKEN: "invalid-user-token", TOKEN_EXPIRED: "user-token-expired", USER_NOT_FOUND: "user-token-expired", TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests", PASSWORD_DOES_NOT_MEET_REQUIREMENTS: "password-does-not-meet-requirements", INVALID_CODE: "invalid-verification-code", INVALID_SESSION_INFO: "invalid-verification-id", INVALID_TEMPORARY_PROOF: "invalid-credential", MISSING_SESSION_INFO: "missing-verification-id", SESSION_EXPIRED: "code-expired", MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name", UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri", INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id", ADMIN_ONLY_OPERATION: "admin-restricted-operation", INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session", MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found", MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info", MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session", SECOND_FACTOR_EXISTS: "second-factor-already-in-use", SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded", BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error", RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled", MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token", INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token", INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action", MISSING_CLIENT_TYPE: "missing-client-type", MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version", INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version", INVALID_REQ_TYPE: "invalid-req-type" };/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _C = ["/v1/accounts:signInWithCustomToken", "/v1/accounts:signInWithEmailLink", "/v1/accounts:signInWithIdp", "/v1/accounts:signInWithPassword", "/v1/accounts:signInWithPhoneNumber", "/v1/token"], yC = new Qi(3e4, 6e4); function Ac(n, e) { return n.tenantId && !e.tenantId ? { ...e, tenantId: n.tenantId } : e } async function Es(n, e, t, r, s = {}) { return AE(n, s, async () => { let i = {}, o = {}; r && (e === "GET" ? o = r : i = { body: JSON.stringify(r) }); const c = Gi({ key: n.config.apiKey, ...o }).slice(1), l = await n._getAdditionalHeaders(); l["Content-Type"] = "application/json", n.languageCode && (l["X-Firebase-Locale"] = n.languageCode); const u = { method: e, headers: l, ...i }; return QR() || (u.referrerPolicy = "no-referrer"), n.emulatorConfig && wc(n.emulatorConfig.host) && (u.credentials = "include"), SE.fetch()(await RE(n, n.config.apiHost, t, c), u) }) } async function AE(n, e, t) { n._canInitEmulator = !1; const r = { ...gC, ...e }; try { const s = new EC(n), i = await Promise.race([t(), s.promise]); s.clearNetworkTimeout(); const o = await i.json(); if ("needConfirmation" in o) throw So(n, "account-exists-with-different-credential", o); if (i.ok && !("errorMessage" in o)) return o; { const c = i.ok ? o.errorMessage : o.error.message, [l, u] = c.split(" : "); if (l === "FEDERATED_USER_ID_ALREADY_LINKED") throw So(n, "credential-already-in-use", o); if (l === "EMAIL_EXISTS") throw So(n, "email-already-in-use", o); if (l === "USER_DISABLED") throw So(n, "user-disabled", o); const d = r[l] || l.toLowerCase().replace(/[_\s]+/g, "-"); if (u) throw vE(n, d, u); Ut(n, d) } } catch (s) { if (s instanceof vc) throw s; Ut(n, "network-request-failed", { message: String(s) }) } } async function bE(n, e, t, r, s = {}) { const i = await Es(n, e, t, r, s); return "mfaPendingCredential" in i && Ut(n, "multi-factor-auth-required", { _serverResponse: i }), i } async function RE(n, e, t, r) { const s = `${e}${t}?${r}`, i = n, o = i.config.emulator ? Kh(n.config, s) : `${n.config.apiScheme}://${s}`; return _C.includes(t) && (await i._persistenceManagerAvailable, i._getPersistenceType() === "COOKIE") ? i._getPersistence()._getFinalTarget(o).toString() : o } class EC { clearNetworkTimeout() { clearTimeout(this.timer) } constructor(e) { this.auth = e, this.timer = null, this.promise = new Promise((t, r) => { this.timer = setTimeout(() => r(vt(this.auth, "network-request-failed")), yC.get()) }) } } function So(n, e, t) { const r = { appName: n.name }; t.email && (r.email = t.email), t.phoneNumber && (r.phoneNumber = t.phoneNumber); const s = vt(n, e, r); return s.customData._tokenResponse = t, s }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function IC(n, e) { return Es(n, "POST", "/v1/accounts:delete", e) } async function ka(n, e) { return Es(n, "POST", "/v1/accounts:lookup", e) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function di(n) { if (n) try { const e = new Date(Number(n)); if (!isNaN(e.getTime())) return e.toUTCString() } catch { } } async function TC(n, e = !1) { const t = cr(n), r = await t.getIdToken(e), s = Gh(r); X(s && s.exp && s.auth_time && s.iat, t.auth, "internal-error"); const i = typeof s.firebase == "object" ? s.firebase : void 0, o = i == null ? void 0 : i.sign_in_provider; return { claims: s, token: r, authTime: di(Rl(s.auth_time)), issuedAtTime: di(Rl(s.iat)), expirationTime: di(Rl(s.exp)), signInProvider: o || null, signInSecondFactor: (i == null ? void 0 : i.sign_in_second_factor) || null } } function Rl(n) { return Number(n) * 1e3 } function Gh(n) { const [e, t, r] = n.split("."); if (e === void 0 || t === void 0 || r === void 0) return Go("JWT malformed, contained fewer than 3 sections"), null; try { const s = _E(t); return s ? JSON.parse(s) : (Go("Failed to decode base64 JWT payload"), null) } catch (s) { return Go("Caught error parsing JWT payload as JSON", s == null ? void 0 : s.toString()), null } } function gp(n) { const e = Gh(n); return X(e, "internal-error"), X(typeof e.exp < "u", "internal-error"), X(typeof e.iat < "u", "internal-error"), Number(e.exp) - Number(e.iat) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xi(n, e, t = !1) { if (t) return e; try { return await e } catch (r) { throw r instanceof vc && wC(r) && n.auth.currentUser === n && await n.auth.signOut(), r } } function wC({ code: n }) { return n === "auth/user-disabled" || n === "auth/user-token-expired" }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vC { constructor(e) { this.user = e, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4 } _start() { this.isRunning || (this.isRunning = !0, this.schedule()) } _stop() { this.isRunning && (this.isRunning = !1, this.timerId !== null && clearTimeout(this.timerId)) } getInterval(e) { if (e) { const t = this.errorBackoff; return this.errorBackoff = Math.min(this.errorBackoff * 2, 96e4), t } else { this.errorBackoff = 3e4; const r = (this.user.stsTokenManager.expirationTime ?? 0) - Date.now() - 3e5; return Math.max(0, r) } } schedule(e = !1) { if (!this.isRunning) return; const t = this.getInterval(e); this.timerId = setTimeout(async () => { await this.iteration() }, t) } async iteration() { try { await this.user.getIdToken(!0) } catch (e) { (e == null ? void 0 : e.code) === "auth/network-request-failed" && this.schedule(!0); return } this.schedule() } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bu { constructor(e, t) { this.createdAt = e, this.lastLoginAt = t, this._initializeTime() } _initializeTime() { this.lastSignInTime = di(this.lastLoginAt), this.creationTime = di(this.createdAt) } _copy(e) { this.createdAt = e.createdAt, this.lastLoginAt = e.lastLoginAt, this._initializeTime() } toJSON() { return { createdAt: this.createdAt, lastLoginAt: this.lastLoginAt } } }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Na(n) { var f; const e = n.auth, t = await n.getIdToken(), r = await xi(n, ka(e, { idToken: t })); X(r == null ? void 0 : r.users.length, e, "internal-error"); const s = r.users[0]; n._notifyReloadListener(s); const i = (f = s.providerUserInfo) != null && f.length ? CE(s.providerUserInfo) : [], o = AC(n.providerData, i), c = n.isAnonymous, l = !(n.email && s.passwordHash) && !(o != null && o.length), u = c ? l : !1, d = { uid: s.localId, displayName: s.displayName || null, photoURL: s.photoUrl || null, email: s.email || null, emailVerified: s.emailVerified || !1, phoneNumber: s.phoneNumber || null, tenantId: s.tenantId || null, providerData: o, metadata: new bu(s.createdAt, s.lastLoginAt), isAnonymous: u }; Object.assign(n, d) } async function SC(n) { const e = cr(n); await Na(e), await e.auth._persistUserIfCurrent(e), e.auth._notifyListenersIfCurrent(e) } function AC(n, e) { return [...n.filter(r => !e.some(s => s.providerId === r.providerId)), ...e] } function CE(n) { return n.map(({ providerId: e, ...t }) => ({ providerId: e, uid: t.rawId || "", displayName: t.displayName || null, email: t.email || null, phoneNumber: t.phoneNumber || null, photoURL: t.photoUrl || null })) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bC(n, e) { const t = await AE(n, {}, async () => { const r = Gi({ grant_type: "refresh_token", refresh_token: e }).slice(1), { tokenApiHost: s, apiKey: i } = n.config, o = await RE(n, s, "/v1/token", `key=${i}`), c = await n._getAdditionalHeaders(); c["Content-Type"] = "application/x-www-form-urlencoded"; const l = { method: "POST", headers: c, body: r }; return n.emulatorConfig && wc(n.emulatorConfig.host) && (l.credentials = "include"), SE.fetch()(o, l) }); return { accessToken: t.access_token, expiresIn: t.expires_in, refreshToken: t.refresh_token } } async function RC(n, e) { return Es(n, "POST", "/v2/accounts:revokeToken", Ac(n, e)) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fr { constructor() { this.refreshToken = null, this.accessToken = null, this.expirationTime = null } get isExpired() { return !this.expirationTime || Date.now() > this.expirationTime - 3e4 } updateFromServerResponse(e) { X(e.idToken, "internal-error"), X(typeof e.idToken < "u", "internal-error"), X(typeof e.refreshToken < "u", "internal-error"); const t = "expiresIn" in e && typeof e.expiresIn < "u" ? Number(e.expiresIn) : gp(e.idToken); this.updateTokensAndExpiration(e.idToken, e.refreshToken, t) } updateFromIdToken(e) { X(e.length !== 0, "internal-error"); const t = gp(e); this.updateTokensAndExpiration(e, null, t) } async getToken(e, t = !1) { return !t && this.accessToken && !this.isExpired ? this.accessToken : (X(this.refreshToken, e, "user-token-expired"), this.refreshToken ? (await this.refresh(e, this.refreshToken), this.accessToken) : null) } clearRefreshToken() { this.refreshToken = null } async refresh(e, t) { const { accessToken: r, refreshToken: s, expiresIn: i } = await bC(e, t); this.updateTokensAndExpiration(r, s, Number(i)) } updateTokensAndExpiration(e, t, r) { this.refreshToken = t || null, this.accessToken = e || null, this.expirationTime = Date.now() + r * 1e3 } static fromJSON(e, t) { const { refreshToken: r, accessToken: s, expirationTime: i } = t, o = new Fr; return r && (X(typeof r == "string", "internal-error", { appName: e }), o.refreshToken = r), s && (X(typeof s == "string", "internal-error", { appName: e }), o.accessToken = s), i && (X(typeof i == "number", "internal-error", { appName: e }), o.expirationTime = i), o } toJSON() { return { refreshToken: this.refreshToken, accessToken: this.accessToken, expirationTime: this.expirationTime } } _assign(e) { this.accessToken = e.accessToken, this.refreshToken = e.refreshToken, this.expirationTime = e.expirationTime } _clone() { return Object.assign(new Fr, this.toJSON()) } _performRefresh() { return xt("not implemented") } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function en(n, e) { X(typeof n == "string" || typeof n > "u", "internal-error", { appName: e }) } class ht { constructor({ uid: e, auth: t, stsTokenManager: r, ...s }) { this.providerId = "firebase", this.proactiveRefresh = new vC(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = e, this.auth = t, this.stsTokenManager = r, this.accessToken = r.accessToken, this.displayName = s.displayName || null, this.email = s.email || null, this.emailVerified = s.emailVerified || !1, this.phoneNumber = s.phoneNumber || null, this.photoURL = s.photoURL || null, this.isAnonymous = s.isAnonymous || !1, this.tenantId = s.tenantId || null, this.providerData = s.providerData ? [...s.providerData] : [], this.metadata = new bu(s.createdAt || void 0, s.lastLoginAt || void 0) } async getIdToken(e) { const t = await xi(this, this.stsTokenManager.getToken(this.auth, e)); return X(t, this.auth, "internal-error"), this.accessToken !== t && (this.accessToken = t, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), t } getIdTokenResult(e) { return TC(this, e) } reload() { return SC(this) } _assign(e) { this !== e && (X(this.uid === e.uid, this.auth, "internal-error"), this.displayName = e.displayName, this.photoURL = e.photoURL, this.email = e.email, this.emailVerified = e.emailVerified, this.phoneNumber = e.phoneNumber, this.isAnonymous = e.isAnonymous, this.tenantId = e.tenantId, this.providerData = e.providerData.map(t => ({ ...t })), this.metadata._copy(e.metadata), this.stsTokenManager._assign(e.stsTokenManager)) } _clone(e) { const t = new ht({ ...this, auth: e, stsTokenManager: this.stsTokenManager._clone() }); return t.metadata._copy(this.metadata), t } _onReload(e) { X(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = e, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null) } _notifyReloadListener(e) { this.reloadListener ? this.reloadListener(e) : this.reloadUserInfo = e } _startProactiveRefresh() { this.proactiveRefresh._start() } _stopProactiveRefresh() { this.proactiveRefresh._stop() } async _updateTokensIfNecessary(e, t = !1) { let r = !1; e.idToken && e.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e), r = !0), t && await Na(this), await this.auth._persistUserIfCurrent(this), r && this.auth._notifyListenersIfCurrent(this) } async delete() { if (ut(this.auth.app)) return Promise.reject(_n(this.auth)); const e = await this.getIdToken(); return await xi(this, IC(this.auth, { idToken: e })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut() } toJSON() { return { uid: this.uid, email: this.email || void 0, emailVerified: this.emailVerified, displayName: this.displayName || void 0, isAnonymous: this.isAnonymous, photoURL: this.photoURL || void 0, phoneNumber: this.phoneNumber || void 0, tenantId: this.tenantId || void 0, providerData: this.providerData.map(e => ({ ...e })), stsTokenManager: this.stsTokenManager.toJSON(), _redirectEventId: this._redirectEventId, ...this.metadata.toJSON(), apiKey: this.auth.config.apiKey, appName: this.auth.name } } get refreshToken() { return this.stsTokenManager.refreshToken || "" } static _fromJSON(e, t) { const r = t.displayName ?? void 0, s = t.email ?? void 0, i = t.phoneNumber ?? void 0, o = t.photoURL ?? void 0, c = t.tenantId ?? void 0, l = t._redirectEventId ?? void 0, u = t.createdAt ?? void 0, d = t.lastLoginAt ?? void 0, { uid: f, emailVerified: p, isAnonymous: y, providerData: R, stsTokenManager: k } = t; X(f && k, e, "internal-error"); const N = Fr.fromJSON(this.name, k); X(typeof f == "string", e, "internal-error"), en(r, e.name), en(s, e.name), X(typeof p == "boolean", e, "internal-error"), X(typeof y == "boolean", e, "internal-error"), en(i, e.name), en(o, e.name), en(c, e.name), en(l, e.name), en(u, e.name), en(d, e.name); const V = new ht({ uid: f, auth: e, email: s, emailVerified: p, displayName: r, isAnonymous: y, photoURL: o, phoneNumber: i, tenantId: c, stsTokenManager: N, createdAt: u, lastLoginAt: d }); return R && Array.isArray(R) && (V.providerData = R.map(C => ({ ...C }))), l && (V._redirectEventId = l), V } static async _fromIdTokenResponse(e, t, r = !1) { const s = new Fr; s.updateFromServerResponse(t); const i = new ht({ uid: t.localId, auth: e, stsTokenManager: s, isAnonymous: r }); return await Na(i), i } static async _fromGetAccountInfoResponse(e, t, r) { const s = t.users[0]; X(s.localId !== void 0, "internal-error"); const i = s.providerUserInfo !== void 0 ? CE(s.providerUserInfo) : [], o = !(s.email && s.passwordHash) && !(i != null && i.length), c = new Fr; c.updateFromIdToken(r); const l = new ht({ uid: s.localId, auth: e, stsTokenManager: c, isAnonymous: o }), u = { uid: s.localId, displayName: s.displayName || null, photoURL: s.photoUrl || null, email: s.email || null, emailVerified: s.emailVerified || !1, phoneNumber: s.phoneNumber || null, tenantId: s.tenantId || null, providerData: i, metadata: new bu(s.createdAt, s.lastLoginAt), isAnonymous: !(s.email && s.passwordHash) && !(i != null && i.length) }; return Object.assign(l, u), l } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _p = new Map; function Lt(n) { $t(n instanceof Function, "Expected a class definition"); let e = _p.get(n); return e ? ($t(e instanceof n, "Instance stored in cache mismatched with class"), e) : (e = new n, _p.set(n, e), e) }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PE { constructor() { this.type = "NONE", this.storage = {} } async _isAvailable() { return !0 } async _set(e, t) { this.storage[e] = t } async _get(e) { const t = this.storage[e]; return t === void 0 ? null : t } async _remove(e) { delete this.storage[e] } _addListener(e, t) { } _removeListener(e, t) { } } PE.type = "NONE"; const yp = PE;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qo(n, e, t) { return `firebase:${n}:${e}:${t}` } class Br { constructor(e, t, r) { this.persistence = e, this.auth = t, this.userKey = r; const { config: s, name: i } = this.auth; this.fullUserKey = Qo(this.userKey, s.apiKey, i), this.fullPersistenceKey = Qo("persistence", s.apiKey, i), this.boundEventHandler = t._onStorageEvent.bind(t), this.persistence._addListener(this.fullUserKey, this.boundEventHandler) } setCurrentUser(e) { return this.persistence._set(this.fullUserKey, e.toJSON()) } async getCurrentUser() { const e = await this.persistence._get(this.fullUserKey); if (!e) return null; if (typeof e == "string") { const t = await ka(this.auth, { idToken: e }).catch(() => { }); return t ? ht._fromGetAccountInfoResponse(this.auth, t, e) : null } return ht._fromJSON(this.auth, e) } removeCurrentUser() { return this.persistence._remove(this.fullUserKey) } savePersistenceForRedirect() { return this.persistence._set(this.fullPersistenceKey, this.persistence.type) } async setPersistence(e) { if (this.persistence === e) return; const t = await this.getCurrentUser(); if (await this.removeCurrentUser(), this.persistence = e, t) return this.setCurrentUser(t) } delete() { this.persistence._removeListener(this.fullUserKey, this.boundEventHandler) } static async create(e, t, r = "authUser") { if (!t.length) return new Br(Lt(yp), e, r); const s = (await Promise.all(t.map(async u => { if (await u._isAvailable()) return u }))).filter(u => u); let i = s[0] || Lt(yp); const o = Qo(r, e.config.apiKey, e.name); let c = null; for (const u of t) try { const d = await u._get(o); if (d) { let f; if (typeof d == "string") { const p = await ka(e, { idToken: d }).catch(() => { }); if (!p) break; f = await ht._fromGetAccountInfoResponse(e, p, d) } else f = ht._fromJSON(e, d); u !== i && (c = f), i = u; break } } catch { } const l = s.filter(u => u._shouldAllowMigration); return !i._shouldAllowMigration || !l.length ? new Br(i, e, r) : (i = l[0], c && await i._set(o, c.toJSON()), await Promise.all(t.map(async u => { if (u !== i) try { await u._remove(o) } catch { } })), new Br(i, e, r)) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ep(n) { const e = n.toLowerCase(); if (e.includes("opera/") || e.includes("opr/") || e.includes("opios/")) return "Opera"; if (DE(e)) return "IEMobile"; if (e.includes("msie") || e.includes("trident/")) return "IE"; if (e.includes("edge/")) return "Edge"; if (kE(e)) return "Firefox"; if (e.includes("silk/")) return "Silk"; if (LE(e)) return "Blackberry"; if (VE(e)) return "Webos"; if (NE(e)) return "Safari"; if ((e.includes("chrome/") || ME(e)) && !e.includes("edge/")) return "Chrome"; if (xE(e)) return "Android"; { const t = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/, r = n.match(t); if ((r == null ? void 0 : r.length) === 2) return r[1] } return "Other" } function kE(n = ze()) { return /firefox\//i.test(n) } function NE(n = ze()) { const e = n.toLowerCase(); return e.includes("safari/") && !e.includes("chrome/") && !e.includes("crios/") && !e.includes("android") } function ME(n = ze()) { return /crios\//i.test(n) } function DE(n = ze()) { return /iemobile/i.test(n) } function xE(n = ze()) { return /android/i.test(n) } function LE(n = ze()) { return /blackberry/i.test(n) } function VE(n = ze()) { return /webos/i.test(n) } function Qh(n = ze()) { return /iphone|ipad|ipod/i.test(n) || /macintosh/i.test(n) && /mobile/i.test(n) } function CC(n = ze()) { var e; return Qh(n) && !!((e = window.navigator) != null && e.standalone) } function PC() { return JR() && document.documentMode === 10 } function OE(n = ze()) { return Qh(n) || xE(n) || VE(n) || LE(n) || /windows phone/i.test(n) || DE(n) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function FE(n, e = []) { let t; switch (n) { case "Browser": t = Ep(ze()); break; case "Worker": t = `${Ep(ze())}-${n}`; break; default: t = n }const r = e.length ? e.join(",") : "FirebaseCore-web"; return `${t}/JsCore/${ds}/${r}` }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kC { constructor(e) { this.auth = e, this.queue = [] } pushCallback(e, t) { const r = i => new Promise((o, c) => { try { const l = e(i); o(l) } catch (l) { c(l) } }); r.onAbort = t, this.queue.push(r); const s = this.queue.length - 1; return () => { this.queue[s] = () => Promise.resolve() } } async runMiddleware(e) { if (this.auth.currentUser === e) return; const t = []; try { for (const r of this.queue) await r(e), r.onAbort && t.push(r.onAbort) } catch (r) { t.reverse(); for (const s of t) try { s() } catch { } throw this.auth._errorFactory.create("login-blocked", { originalMessage: r == null ? void 0 : r.message }) } } }/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function NC(n, e = {}) { return Es(n, "GET", "/v2/passwordPolicy", Ac(n, e)) }/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MC = 6; class DC { constructor(e) { var r; const t = e.customStrengthOptions; this.customStrengthOptions = {}, this.customStrengthOptions.minPasswordLength = t.minPasswordLength ?? MC, t.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = t.maxPasswordLength), t.containsLowercaseCharacter !== void 0 && (this.customStrengthOptions.containsLowercaseLetter = t.containsLowercaseCharacter), t.containsUppercaseCharacter !== void 0 && (this.customStrengthOptions.containsUppercaseLetter = t.containsUppercaseCharacter), t.containsNumericCharacter !== void 0 && (this.customStrengthOptions.containsNumericCharacter = t.containsNumericCharacter), t.containsNonAlphanumericCharacter !== void 0 && (this.customStrengthOptions.containsNonAlphanumericCharacter = t.containsNonAlphanumericCharacter), this.enforcementState = e.enforcementState, this.enforcementState === "ENFORCEMENT_STATE_UNSPECIFIED" && (this.enforcementState = "OFF"), this.allowedNonAlphanumericCharacters = ((r = e.allowedNonAlphanumericCharacters) == null ? void 0 : r.join("")) ?? "", this.forceUpgradeOnSignin = e.forceUpgradeOnSignin ?? !1, this.schemaVersion = e.schemaVersion } validatePassword(e) { const t = { isValid: !0, passwordPolicy: this }; return this.validatePasswordLengthOptions(e, t), this.validatePasswordCharacterOptions(e, t), t.isValid && (t.isValid = t.meetsMinPasswordLength ?? !0), t.isValid && (t.isValid = t.meetsMaxPasswordLength ?? !0), t.isValid && (t.isValid = t.containsLowercaseLetter ?? !0), t.isValid && (t.isValid = t.containsUppercaseLetter ?? !0), t.isValid && (t.isValid = t.containsNumericCharacter ?? !0), t.isValid && (t.isValid = t.containsNonAlphanumericCharacter ?? !0), t } validatePasswordLengthOptions(e, t) { const r = this.customStrengthOptions.minPasswordLength, s = this.customStrengthOptions.maxPasswordLength; r && (t.meetsMinPasswordLength = e.length >= r), s && (t.meetsMaxPasswordLength = e.length <= s) } validatePasswordCharacterOptions(e, t) { this.updatePasswordCharacterOptionsStatuses(t, !1, !1, !1, !1); let r; for (let s = 0; s < e.length; s++)r = e.charAt(s), this.updatePasswordCharacterOptionsStatuses(t, r >= "a" && r <= "z", r >= "A" && r <= "Z", r >= "0" && r <= "9", this.allowedNonAlphanumericCharacters.includes(r)) } updatePasswordCharacterOptionsStatuses(e, t, r, s, i) { this.customStrengthOptions.containsLowercaseLetter && (e.containsLowercaseLetter || (e.containsLowercaseLetter = t)), this.customStrengthOptions.containsUppercaseLetter && (e.containsUppercaseLetter || (e.containsUppercaseLetter = r)), this.customStrengthOptions.containsNumericCharacter && (e.containsNumericCharacter || (e.containsNumericCharacter = s)), this.customStrengthOptions.containsNonAlphanumericCharacter && (e.containsNonAlphanumericCharacter || (e.containsNonAlphanumericCharacter = i)) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xC { constructor(e, t, r, s) { this.app = e, this.heartbeatServiceProvider = t, this.appCheckServiceProvider = r, this.config = s, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Ip(this), this.idTokenSubscription = new Ip(this), this.beforeStateQueue = new kC(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = wE, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this._resolvePersistenceManagerAvailable = void 0, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = { appVerificationDisabledForTesting: !1 }, this.frameworks = [], this.name = e.name, this.clientVersion = s.sdkClientVersion, this._persistenceManagerAvailable = new Promise(i => this._resolvePersistenceManagerAvailable = i) } _initializeWithPersistence(e, t) { return t && (this._popupRedirectResolver = Lt(t)), this._initializationPromise = this.queue(async () => { var r, s, i; if (!this._deleted && (this.persistenceManager = await Br.create(this, e), (r = this._resolvePersistenceManagerAvailable) == null || r.call(this), !this._deleted)) { if ((s = this._popupRedirectResolver) != null && s._shouldInitProactively) try { await this._popupRedirectResolver._initialize(this) } catch { } await this.initializeCurrentUser(t), this.lastNotifiedUid = ((i = this.currentUser) == null ? void 0 : i.uid) || null, !this._deleted && (this._isInitialized = !0) } }), this._initializationPromise } async _onStorageEvent() { if (this._deleted) return; const e = await this.assertedPersistence.getCurrentUser(); if (!(!this.currentUser && !e)) { if (this.currentUser && e && this.currentUser.uid === e.uid) { this._currentUser._assign(e), await this.currentUser.getIdToken(); return } await this._updateCurrentUser(e, !0) } } async initializeCurrentUserFromIdToken(e) { try { const t = await ka(this, { idToken: e }), r = await ht._fromGetAccountInfoResponse(this, t, e); await this.directlySetCurrentUser(r) } catch (t) { console.warn("FirebaseServerApp could not login user with provided authIdToken: ", t), await this.directlySetCurrentUser(null) } } async initializeCurrentUser(e) { var i; if (ut(this.app)) { const o = this.app.settings.authIdToken; return o ? new Promise(c => { setTimeout(() => this.initializeCurrentUserFromIdToken(o).then(c, c)) }) : this.directlySetCurrentUser(null) } const t = await this.assertedPersistence.getCurrentUser(); let r = t, s = !1; if (e && this.config.authDomain) { await this.getOrInitRedirectPersistenceManager(); const o = (i = this.redirectUser) == null ? void 0 : i._redirectEventId, c = r == null ? void 0 : r._redirectEventId, l = await this.tryRedirectSignIn(e); (!o || o === c) && (l != null && l.user) && (r = l.user, s = !0) } if (!r) return this.directlySetCurrentUser(null); if (!r._redirectEventId) { if (s) try { await this.beforeStateQueue.runMiddleware(r) } catch (o) { r = t, this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(o)) } return r ? this.reloadAndSetCurrentUserOrClear(r) : this.directlySetCurrentUser(null) } return X(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === r._redirectEventId ? this.directlySetCurrentUser(r) : this.reloadAndSetCurrentUserOrClear(r) } async tryRedirectSignIn(e) { let t = null; try { t = await this._popupRedirectResolver._completeRedirectFn(this, e, !0) } catch { await this._setRedirectUser(null) } return t } async reloadAndSetCurrentUserOrClear(e) { try { await Na(e) } catch (t) { if ((t == null ? void 0 : t.code) !== "auth/network-request-failed") return this.directlySetCurrentUser(null) } return this.directlySetCurrentUser(e) } useDeviceLanguage() { this.languageCode = pC() } async _delete() { this._deleted = !0 } async updateCurrentUser(e) { if (ut(this.app)) return Promise.reject(_n(this)); const t = e ? cr(e) : null; return t && X(t.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(t && t._clone(this)) } async _updateCurrentUser(e, t = !1) { if (!this._deleted) return e && X(this.tenantId === e.tenantId, this, "tenant-id-mismatch"), t || await this.beforeStateQueue.runMiddleware(e), this.queue(async () => { await this.directlySetCurrentUser(e), this.notifyAuthListeners() }) } async signOut() { return ut(this.app) ? Promise.reject(_n(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)) } setPersistence(e) { return ut(this.app) ? Promise.reject(_n(this)) : this.queue(async () => { await this.assertedPersistence.setPersistence(Lt(e)) }) } _getRecaptchaConfig() { return this.tenantId == null ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId] } async validatePassword(e) { this._getPasswordPolicyInternal() || await this._updatePasswordPolicy(); const t = this._getPasswordPolicyInternal(); return t.schemaVersion !== this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION ? Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version", {})) : t.validatePassword(e) } _getPasswordPolicyInternal() { return this.tenantId === null ? this._projectPasswordPolicy : this._tenantPasswordPolicies[this.tenantId] } async _updatePasswordPolicy() { const e = await NC(this), t = new DC(e); this.tenantId === null ? this._projectPasswordPolicy = t : this._tenantPasswordPolicies[this.tenantId] = t } _getPersistenceType() { return this.assertedPersistence.persistence.type } _getPersistence() { return this.assertedPersistence.persistence } _updateErrorMap(e) { this._errorFactory = new Sc("auth", "Firebase", e()) } onAuthStateChanged(e, t, r) { return this.registerStateListener(this.authStateSubscription, e, t, r) } beforeAuthStateChanged(e, t) { return this.beforeStateQueue.pushCallback(e, t) } onIdTokenChanged(e, t, r) { return this.registerStateListener(this.idTokenSubscription, e, t, r) } authStateReady() { return new Promise((e, t) => { if (this.currentUser) e(); else { const r = this.onAuthStateChanged(() => { r(), e() }, t) } }) } async revokeAccessToken(e) { if (this.currentUser) { const t = await this.currentUser.getIdToken(), r = { providerId: "apple.com", tokenType: "ACCESS_TOKEN", token: e, idToken: t }; this.tenantId != null && (r.tenantId = this.tenantId), await RC(this, r) } } toJSON() { var e; return { apiKey: this.config.apiKey, authDomain: this.config.authDomain, appName: this.name, currentUser: (e = this._currentUser) == null ? void 0 : e.toJSON() } } async _setRedirectUser(e, t) { const r = await this.getOrInitRedirectPersistenceManager(t); return e === null ? r.removeCurrentUser() : r.setCurrentUser(e) } async getOrInitRedirectPersistenceManager(e) { if (!this.redirectPersistenceManager) { const t = e && Lt(e) || this._popupRedirectResolver; X(t, this, "argument-error"), this.redirectPersistenceManager = await Br.create(this, [Lt(t._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser() } return this.redirectPersistenceManager } async _redirectUserForId(e) { var t, r; return this._isInitialized && await this.queue(async () => { }), ((t = this._currentUser) == null ? void 0 : t._redirectEventId) === e ? this._currentUser : ((r = this.redirectUser) == null ? void 0 : r._redirectEventId) === e ? this.redirectUser : null } async _persistUserIfCurrent(e) { if (e === this.currentUser) return this.queue(async () => this.directlySetCurrentUser(e)) } _notifyListenersIfCurrent(e) { e === this.currentUser && this.notifyAuthListeners() } _key() { return `${this.config.authDomain}:${this.config.apiKey}:${this.name}` } _startProactiveRefresh() { this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh() } _stopProactiveRefresh() { this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh() } get _currentUser() { return this.currentUser } notifyAuthListeners() { var t; if (!this._isInitialized) return; this.idTokenSubscription.next(this.currentUser); const e = ((t = this.currentUser) == null ? void 0 : t.uid) ?? null; this.lastNotifiedUid !== e && (this.lastNotifiedUid = e, this.authStateSubscription.next(this.currentUser)) } registerStateListener(e, t, r, s) { if (this._deleted) return () => { }; const i = typeof t == "function" ? t : t.next.bind(t); let o = !1; const c = this._isInitialized ? Promise.resolve() : this._initializationPromise; if (X(c, this, "internal-error"), c.then(() => { o || i(this.currentUser) }), typeof t == "function") { const l = e.addObserver(t, r, s); return () => { o = !0, l() } } else { const l = e.addObserver(t); return () => { o = !0, l() } } } async directlySetCurrentUser(e) { this.currentUser && this.currentUser !== e && this._currentUser._stopProactiveRefresh(), e && this.isProactiveRefreshEnabled && e._startProactiveRefresh(), this.currentUser = e, e ? await this.assertedPersistence.setCurrentUser(e) : await this.assertedPersistence.removeCurrentUser() } queue(e) { return this.operations = this.operations.then(e, e), this.operations } get assertedPersistence() { return X(this.persistenceManager, this, "internal-error"), this.persistenceManager } _logFramework(e) { !e || this.frameworks.includes(e) || (this.frameworks.push(e), this.frameworks.sort(), this.clientVersion = FE(this.config.clientPlatform, this._getFrameworks())) } _getFrameworks() { return this.frameworks } async _getAdditionalHeaders() { var s; const e = { "X-Client-Version": this.clientVersion }; this.app.options.appId && (e["X-Firebase-gmpid"] = this.app.options.appId); const t = await ((s = this.heartbeatServiceProvider.getImmediate({ optional: !0 })) == null ? void 0 : s.getHeartbeatsHeader()); t && (e["X-Firebase-Client"] = t); const r = await this._getAppCheckToken(); return r && (e["X-Firebase-AppCheck"] = r), e } async _getAppCheckToken() { var t; if (ut(this.app) && this.app.settings.appCheckToken) return this.app.settings.appCheckToken; const e = await ((t = this.appCheckServiceProvider.getImmediate({ optional: !0 })) == null ? void 0 : t.getToken()); return e != null && e.error && dC(`Error while retrieving App Check token: ${e.error}`), e == null ? void 0 : e.token } } function bc(n) { return cr(n) } class Ip { constructor(e) { this.auth = e, this.observer = null, this.addObserver = rC(t => this.observer = t) } get next() { return X(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Xh = { async loadJS() { throw new Error("Unable to load external scripts") }, recaptchaV2Script: "", recaptchaEnterpriseScript: "", gapiScript: "" }; function LC(n) { Xh = n } function VC(n) { return Xh.loadJS(n) } function OC() { return Xh.gapiScript } function FC(n) { return `__${n}${Math.floor(Math.random() * 1e6)}` }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BC(n, e) { const t = Ui(n, "auth"); if (t.isInitialized()) { const s = t.getImmediate(), i = t.getOptions(); if (Ca(i, e ?? {})) return s; Ut(s, "already-initialized") } return t.initialize({ options: e }) } function UC(n, e) { const t = (e == null ? void 0 : e.persistence) || [], r = (Array.isArray(t) ? t : [t]).map(Lt); e != null && e.errorMap && n._updateErrorMap(e.errorMap), n._initializeWithPersistence(r, e == null ? void 0 : e.popupRedirectResolver) } function $C(n, e, t) { const r = bc(n); X(/^https?:\/\//.test(e), r, "invalid-emulator-scheme"); const s = !1, i = BE(e), { host: o, port: c } = qC(e), l = c === null ? "" : `:${c}`, u = { url: `${i}//${o}${l}/` }, d = Object.freeze({ host: o, port: c, protocol: i.replace(":", ""), options: Object.freeze({ disableWarnings: s }) }); if (!r._canInitEmulator) { X(r.config.emulator && r.emulatorConfig, r, "emulator-config-failed"), X(Ca(u, r.config.emulator) && Ca(d, r.emulatorConfig), r, "emulator-config-failed"); return } r.config.emulator = u, r.emulatorConfig = d, r.settings.appVerificationDisabledForTesting = !0, wc(o) ? (jR(`${i}//${o}${l}`), KR("Auth", !0)) : HC() } function BE(n) { const e = n.indexOf(":"); return e < 0 ? "" : n.substr(0, e + 1) } function qC(n) { const e = BE(n), t = /(\/\/)?([^?#/]+)/.exec(n.substr(e.length)); if (!t) return { host: "", port: null }; const r = t[2].split("@").pop() || "", s = /^(\[[^\]]+\])(:|$)/.exec(r); if (s) { const i = s[1]; return { host: i, port: Tp(r.substr(i.length + 1)) } } else { const [i, o] = r.split(":"); return { host: i, port: Tp(o) } } } function Tp(n) { if (!n) return null; const e = Number(n); return isNaN(e) ? null : e } function HC() { function n() { const e = document.createElement("p"), t = e.style; e.innerText = "Running in emulator mode. Do not use with production credentials.", t.position = "fixed", t.width = "100%", t.backgroundColor = "#ffffff", t.border = ".1em solid #000000", t.color = "#b50000", t.bottom = "0px", t.left = "0px", t.margin = "0px", t.zIndex = "10000", t.textAlign = "center", e.classList.add("firebase-emulator-warning"), document.body.appendChild(e) } typeof console < "u" && typeof console.info == "function" && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."), typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? window.addEventListener("DOMContentLoaded", n) : n()) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UE { constructor(e, t) { this.providerId = e, this.signInMethod = t } toJSON() { return xt("not implemented") } _getIdTokenResponse(e) { return xt("not implemented") } _linkToIdToken(e, t) { return xt("not implemented") } _getReauthenticationResolver(e) { return xt("not implemented") } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ur(n, e) { return bE(n, "POST", "/v1/accounts:signInWithIdp", Ac(n, e)) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jC = "http://localhost"; class sr extends UE { constructor() { super(...arguments), this.pendingToken = null } static _fromParams(e) { const t = new sr(e.providerId, e.signInMethod); return e.idToken || e.accessToken ? (e.idToken && (t.idToken = e.idToken), e.accessToken && (t.accessToken = e.accessToken), e.nonce && !e.pendingToken && (t.nonce = e.nonce), e.pendingToken && (t.pendingToken = e.pendingToken)) : e.oauthToken && e.oauthTokenSecret ? (t.accessToken = e.oauthToken, t.secret = e.oauthTokenSecret) : Ut("argument-error"), t } toJSON() { return { idToken: this.idToken, accessToken: this.accessToken, secret: this.secret, nonce: this.nonce, pendingToken: this.pendingToken, providerId: this.providerId, signInMethod: this.signInMethod } } static fromJSON(e) { const t = typeof e == "string" ? JSON.parse(e) : e, { providerId: r, signInMethod: s, ...i } = t; if (!r || !s) return null; const o = new sr(r, s); return o.idToken = i.idToken || void 0, o.accessToken = i.accessToken || void 0, o.secret = i.secret, o.nonce = i.nonce, o.pendingToken = i.pendingToken || null, o } _getIdTokenResponse(e) { const t = this.buildRequest(); return Ur(e, t) } _linkToIdToken(e, t) { const r = this.buildRequest(); return r.idToken = t, Ur(e, r) } _getReauthenticationResolver(e) { const t = this.buildRequest(); return t.autoCreate = !1, Ur(e, t) } buildRequest() { const e = { requestUri: jC, returnSecureToken: !0 }; if (this.pendingToken) e.pendingToken = this.pendingToken; else { const t = {}; this.idToken && (t.id_token = this.idToken), this.accessToken && (t.access_token = this.accessToken), this.secret && (t.oauth_token_secret = this.secret), t.providerId = this.providerId, this.nonce && !this.pendingToken && (t.nonce = this.nonce), e.postBody = Gi(t) } return e } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $E { constructor(e) { this.providerId = e, this.defaultLanguageCode = null, this.customParameters = {} } setDefaultLanguage(e) { this.defaultLanguageCode = e } setCustomParameters(e) { return this.customParameters = e, this } getCustomParameters() { return this.customParameters } }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xi extends $E { constructor() { super(...arguments), this.scopes = [] } addScope(e) { return this.scopes.includes(e) || this.scopes.push(e), this } getScopes() { return [...this.scopes] } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rn extends Xi { constructor() { super("facebook.com") } static credential(e) { return sr._fromParams({ providerId: rn.PROVIDER_ID, signInMethod: rn.FACEBOOK_SIGN_IN_METHOD, accessToken: e }) } static credentialFromResult(e) { return rn.credentialFromTaggedObject(e) } static credentialFromError(e) { return rn.credentialFromTaggedObject(e.customData || {}) } static credentialFromTaggedObject({ _tokenResponse: e }) { if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken) return null; try { return rn.credential(e.oauthAccessToken) } catch { return null } } } rn.FACEBOOK_SIGN_IN_METHOD = "facebook.com"; rn.PROVIDER_ID = "facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sn extends Xi { constructor() { super("google.com"), this.addScope("profile") } static credential(e, t) { return sr._fromParams({ providerId: sn.PROVIDER_ID, signInMethod: sn.GOOGLE_SIGN_IN_METHOD, idToken: e, accessToken: t }) } static credentialFromResult(e) { return sn.credentialFromTaggedObject(e) } static credentialFromError(e) { return sn.credentialFromTaggedObject(e.customData || {}) } static credentialFromTaggedObject({ _tokenResponse: e }) { if (!e) return null; const { oauthIdToken: t, oauthAccessToken: r } = e; if (!t && !r) return null; try { return sn.credential(t, r) } catch { return null } } } sn.GOOGLE_SIGN_IN_METHOD = "google.com"; sn.PROVIDER_ID = "google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class on extends Xi { constructor() { super("github.com") } static credential(e) { return sr._fromParams({ providerId: on.PROVIDER_ID, signInMethod: on.GITHUB_SIGN_IN_METHOD, accessToken: e }) } static credentialFromResult(e) { return on.credentialFromTaggedObject(e) } static credentialFromError(e) { return on.credentialFromTaggedObject(e.customData || {}) } static credentialFromTaggedObject({ _tokenResponse: e }) { if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken) return null; try { return on.credential(e.oauthAccessToken) } catch { return null } } } on.GITHUB_SIGN_IN_METHOD = "github.com"; on.PROVIDER_ID = "github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class an extends Xi { constructor() { super("twitter.com") } static credential(e, t) { return sr._fromParams({ providerId: an.PROVIDER_ID, signInMethod: an.TWITTER_SIGN_IN_METHOD, oauthToken: e, oauthTokenSecret: t }) } static credentialFromResult(e) { return an.credentialFromTaggedObject(e) } static credentialFromError(e) { return an.credentialFromTaggedObject(e.customData || {}) } static credentialFromTaggedObject({ _tokenResponse: e }) { if (!e) return null; const { oauthAccessToken: t, oauthTokenSecret: r } = e; if (!t || !r) return null; try { return an.credential(t, r) } catch { return null } } } an.TWITTER_SIGN_IN_METHOD = "twitter.com"; an.PROVIDER_ID = "twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function WC(n, e) { return bE(n, "POST", "/v1/accounts:signUp", Ac(n, e)) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vn { constructor(e) { this.user = e.user, this.providerId = e.providerId, this._tokenResponse = e._tokenResponse, this.operationType = e.operationType } static async _fromIdTokenResponse(e, t, r, s = !1) { const i = await ht._fromIdTokenResponse(e, r, s), o = wp(r); return new vn({ user: i, providerId: o, _tokenResponse: r, operationType: t }) } static async _forOperation(e, t, r) { await e._updateTokensIfNecessary(r, !0); const s = wp(r); return new vn({ user: e, providerId: s, _tokenResponse: r, operationType: t }) } } function wp(n) { return n.providerId ? n.providerId : "phoneNumber" in n ? "phone" : null }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zC(n) { var s; if (ut(n.app)) return Promise.reject(_n(n)); const e = bc(n); if (await e._initializationPromise, (s = e.currentUser) != null && s.isAnonymous) return new vn({ user: e.currentUser, providerId: null, operationType: "signIn" }); const t = await WC(e, { returnSecureToken: !0 }), r = await vn._fromIdTokenResponse(e, "signIn", t, !0); return await e._updateCurrentUser(r.user), r }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ma extends vc { constructor(e, t, r, s) { super(t.code, t.message), this.operationType = r, this.user = s, Object.setPrototypeOf(this, Ma.prototype), this.customData = { appName: e.name, tenantId: e.tenantId ?? void 0, _serverResponse: t.customData._serverResponse, operationType: r } } static _fromErrorAndOperation(e, t, r, s) { return new Ma(e, t, r, s) } } function qE(n, e, t, r) { return (e === "reauthenticate" ? t._getReauthenticationResolver(n) : t._getIdTokenResponse(n)).catch(i => { throw i.code === "auth/multi-factor-auth-required" ? Ma._fromErrorAndOperation(n, i, e, r) : i }) } async function KC(n, e, t = !1) { const r = await xi(n, e._linkToIdToken(n.auth, await n.getIdToken()), t); return vn._forOperation(n, "link", r) }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function GC(n, e, t = !1) { const { auth: r } = n; if (ut(r.app)) return Promise.reject(_n(r)); const s = "reauthenticate"; try { const i = await xi(n, qE(r, s, e, n), t); X(i.idToken, r, "internal-error"); const o = Gh(i.idToken); X(o, r, "internal-error"); const { sub: c } = o; return X(n.uid === c, r, "user-mismatch"), vn._forOperation(n, s, i) } catch (i) { throw (i == null ? void 0 : i.code) === "auth/user-not-found" && Ut(r, "user-mismatch"), i } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function QC(n, e, t = !1) { if (ut(n.app)) return Promise.reject(_n(n)); const r = "signIn", s = await qE(n, r, e), i = await vn._fromIdTokenResponse(n, r, s); return t || await n._updateCurrentUser(i.user), i } function XC(n, e, t, r) { return cr(n).onIdTokenChanged(e, t, r) } function YC(n, e, t) { return cr(n).beforeAuthStateChanged(e, t) } function JC(n, e, t, r) { return cr(n).onAuthStateChanged(e, t, r) } const Da = "__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HE { constructor(e, t) { this.storageRetriever = e, this.type = t } _isAvailable() { try { return this.storage ? (this.storage.setItem(Da, "1"), this.storage.removeItem(Da), Promise.resolve(!0)) : Promise.resolve(!1) } catch { return Promise.resolve(!1) } } _set(e, t) { return this.storage.setItem(e, JSON.stringify(t)), Promise.resolve() } _get(e) { const t = this.storage.getItem(e); return Promise.resolve(t ? JSON.parse(t) : null) } _remove(e) { return this.storage.removeItem(e), Promise.resolve() } get storage() { return this.storageRetriever() } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZC = 1e3, eP = 10; class jE extends HE { constructor() { super(() => window.localStorage, "LOCAL"), this.boundEventHandler = (e, t) => this.onStorageEvent(e, t), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.fallbackToPolling = OE(), this._shouldAllowMigration = !0 } forAllChangedKeys(e) { for (const t of Object.keys(this.listeners)) { const r = this.storage.getItem(t), s = this.localCache[t]; r !== s && e(t, s, r) } } onStorageEvent(e, t = !1) { if (!e.key) { this.forAllChangedKeys((o, c, l) => { this.notifyListeners(o, l) }); return } const r = e.key; t ? this.detachListener() : this.stopPolling(); const s = () => { const o = this.storage.getItem(r); !t && this.localCache[r] === o || this.notifyListeners(r, o) }, i = this.storage.getItem(r); PC() && i !== e.newValue && e.newValue !== e.oldValue ? setTimeout(s, eP) : s() } notifyListeners(e, t) { this.localCache[e] = t; const r = this.listeners[e]; if (r) for (const s of Array.from(r)) s(t && JSON.parse(t)) } startPolling() { this.stopPolling(), this.pollTimer = setInterval(() => { this.forAllChangedKeys((e, t, r) => { this.onStorageEvent(new StorageEvent("storage", { key: e, oldValue: t, newValue: r }), !0) }) }, ZC) } stopPolling() { this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null) } attachListener() { window.addEventListener("storage", this.boundEventHandler) } detachListener() { window.removeEventListener("storage", this.boundEventHandler) } _addListener(e, t) { Object.keys(this.listeners).length === 0 && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[e] || (this.listeners[e] = new Set, this.localCache[e] = this.storage.getItem(e)), this.listeners[e].add(t) } _removeListener(e, t) { this.listeners[e] && (this.listeners[e].delete(t), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && (this.detachListener(), this.stopPolling()) } async _set(e, t) { await super._set(e, t), this.localCache[e] = JSON.stringify(t) } async _get(e) { const t = await super._get(e); return this.localCache[e] = JSON.stringify(t), t } async _remove(e) { await super._remove(e), delete this.localCache[e] } } jE.type = "LOCAL"; const tP = jE;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WE extends HE { constructor() { super(() => window.sessionStorage, "SESSION") } _addListener(e, t) { } _removeListener(e, t) { } } WE.type = "SESSION"; const zE = WE;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nP(n) { return Promise.all(n.map(async e => { try { return { fulfilled: !0, value: await e } } catch (t) { return { fulfilled: !1, reason: t } } })) }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rc { constructor(e) { this.eventTarget = e, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this) } static _getInstance(e) { const t = this.receivers.find(s => s.isListeningto(e)); if (t) return t; const r = new Rc(e); return this.receivers.push(r), r } isListeningto(e) { return this.eventTarget === e } async handleEvent(e) { const t = e, { eventId: r, eventType: s, data: i } = t.data, o = this.handlersMap[s]; if (!(o != null && o.size)) return; t.ports[0].postMessage({ status: "ack", eventId: r, eventType: s }); const c = Array.from(o).map(async u => u(t.origin, i)), l = await nP(c); t.ports[0].postMessage({ status: "done", eventId: r, eventType: s, response: l }) } _subscribe(e, t) { Object.keys(this.handlersMap).length === 0 && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[e] || (this.handlersMap[e] = new Set), this.handlersMap[e].add(t) } _unsubscribe(e, t) { this.handlersMap[e] && t && this.handlersMap[e].delete(t), (!t || this.handlersMap[e].size === 0) && delete this.handlersMap[e], Object.keys(this.handlersMap).length === 0 && this.eventTarget.removeEventListener("message", this.boundEventHandler) } } Rc.receivers = [];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yh(n = "", e = 10) { let t = ""; for (let r = 0; r < e; r++)t += Math.floor(Math.random() * 10); return n + t }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rP { constructor(e) { this.target = e, this.handlers = new Set } removeMessageHandler(e) { e.messageChannel && (e.messageChannel.port1.removeEventListener("message", e.onMessage), e.messageChannel.port1.close()), this.handlers.delete(e) } async _send(e, t, r = 50) { const s = typeof MessageChannel < "u" ? new MessageChannel : null; if (!s) throw new Error("connection_unavailable"); let i, o; return new Promise((c, l) => { const u = Yh("", 20); s.port1.start(); const d = setTimeout(() => { l(new Error("unsupported_event")) }, r); o = { messageChannel: s, onMessage(f) { const p = f; if (p.data.eventId === u) switch (p.data.status) { case "ack": clearTimeout(d), i = setTimeout(() => { l(new Error("timeout")) }, 3e3); break; case "done": clearTimeout(i), c(p.data.response); break; default: clearTimeout(d), clearTimeout(i), l(new Error("invalid_response")); break } } }, this.handlers.add(o), s.port1.addEventListener("message", o.onMessage), this.target.postMessage({ eventType: e, eventId: u, data: t }, [s.port2]) }).finally(() => { o && this.removeMessageHandler(o) }) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function St() { return window } function sP(n) { St().location.href = n }/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KE() { return typeof St().WorkerGlobalScope < "u" && typeof St().importScripts == "function" } async function iP() { if (!(navigator != null && navigator.serviceWorker)) return null; try { return (await navigator.serviceWorker.ready).active } catch { return null } } function oP() { var n; return ((n = navigator == null ? void 0 : navigator.serviceWorker) == null ? void 0 : n.controller) || null } function aP() { return KE() ? self : null }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const GE = "firebaseLocalStorageDb", cP = 1, xa = "firebaseLocalStorage", QE = "fbase_key"; class Yi { constructor(e) { this.request = e } toPromise() { return new Promise((e, t) => { this.request.addEventListener("success", () => { e(this.request.result) }), this.request.addEventListener("error", () => { t(this.request.error) }) }) } } function Cc(n, e) { return n.transaction([xa], e ? "readwrite" : "readonly").objectStore(xa) } function lP() { const n = indexedDB.deleteDatabase(GE); return new Yi(n).toPromise() } function Ru() { const n = indexedDB.open(GE, cP); return new Promise((e, t) => { n.addEventListener("error", () => { t(n.error) }), n.addEventListener("upgradeneeded", () => { const r = n.result; try { r.createObjectStore(xa, { keyPath: QE }) } catch (s) { t(s) } }), n.addEventListener("success", async () => { const r = n.result; r.objectStoreNames.contains(xa) ? e(r) : (r.close(), await lP(), e(await Ru())) }) }) } async function vp(n, e, t) { const r = Cc(n, !0).put({ [QE]: e, value: t }); return new Yi(r).toPromise() } async function uP(n, e) { const t = Cc(n, !1).get(e), r = await new Yi(t).toPromise(); return r === void 0 ? null : r.value } function Sp(n, e) { const t = Cc(n, !0).delete(e); return new Yi(t).toPromise() } const hP = 800, dP = 3; class XE { constructor() { this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then(() => { }, () => { }) } async _openDb() { return this.db ? this.db : (this.db = await Ru(), this.db) } async _withRetries(e) { let t = 0; for (; ;)try { const r = await this._openDb(); return await e(r) } catch (r) { if (t++ > dP) throw r; this.db && (this.db.close(), this.db = void 0) } } async initializeServiceWorkerMessaging() { return KE() ? this.initializeReceiver() : this.initializeSender() } async initializeReceiver() { this.receiver = Rc._getInstance(aP()), this.receiver._subscribe("keyChanged", async (e, t) => ({ keyProcessed: (await this._poll()).includes(t.key) })), this.receiver._subscribe("ping", async (e, t) => ["keyChanged"]) } async initializeSender() { var t, r; if (this.activeServiceWorker = await iP(), !this.activeServiceWorker) return; this.sender = new rP(this.activeServiceWorker); const e = await this.sender._send("ping", {}, 800); e && (t = e[0]) != null && t.fulfilled && (r = e[0]) != null && r.value.includes("keyChanged") && (this.serviceWorkerReceiverAvailable = !0) } async notifyServiceWorker(e) { if (!(!this.sender || !this.activeServiceWorker || oP() !== this.activeServiceWorker)) try { await this.sender._send("keyChanged", { key: e }, this.serviceWorkerReceiverAvailable ? 800 : 50) } catch { } } async _isAvailable() { try { if (!indexedDB) return !1; const e = await Ru(); return await vp(e, Da, "1"), await Sp(e, Da), !0 } catch { } return !1 } async _withPendingWrite(e) { this.pendingWrites++; try { await e() } finally { this.pendingWrites-- } } async _set(e, t) { return this._withPendingWrite(async () => (await this._withRetries(r => vp(r, e, t)), this.localCache[e] = t, this.notifyServiceWorker(e))) } async _get(e) { const t = await this._withRetries(r => uP(r, e)); return this.localCache[e] = t, t } async _remove(e) { return this._withPendingWrite(async () => (await this._withRetries(t => Sp(t, e)), delete this.localCache[e], this.notifyServiceWorker(e))) } async _poll() { const e = await this._withRetries(s => { const i = Cc(s, !1).getAll(); return new Yi(i).toPromise() }); if (!e) return []; if (this.pendingWrites !== 0) return []; const t = [], r = new Set; if (e.length !== 0) for (const { fbase_key: s, value: i } of e) r.add(s), JSON.stringify(this.localCache[s]) !== JSON.stringify(i) && (this.notifyListeners(s, i), t.push(s)); for (const s of Object.keys(this.localCache)) this.localCache[s] && !r.has(s) && (this.notifyListeners(s, null), t.push(s)); return t } notifyListeners(e, t) { this.localCache[e] = t; const r = this.listeners[e]; if (r) for (const s of Array.from(r)) s(t) } startPolling() { this.stopPolling(), this.pollTimer = setInterval(async () => this._poll(), hP) } stopPolling() { this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null) } _addListener(e, t) { Object.keys(this.listeners).length === 0 && this.startPolling(), this.listeners[e] || (this.listeners[e] = new Set, this._get(e)), this.listeners[e].add(t) } _removeListener(e, t) { this.listeners[e] && (this.listeners[e].delete(t), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && this.stopPolling() } } XE.type = "LOCAL"; const fP = XE; new Qi(3e4, 6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mP(n, e) { return e ? Lt(e) : (X(n._popupRedirectResolver, n, "argument-error"), n._popupRedirectResolver) }/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jh extends UE { constructor(e) { super("custom", "custom"), this.params = e } _getIdTokenResponse(e) { return Ur(e, this._buildIdpRequest()) } _linkToIdToken(e, t) { return Ur(e, this._buildIdpRequest(t)) } _getReauthenticationResolver(e) { return Ur(e, this._buildIdpRequest()) } _buildIdpRequest(e) { const t = { requestUri: this.params.requestUri, sessionId: this.params.sessionId, postBody: this.params.postBody, tenantId: this.params.tenantId, pendingToken: this.params.pendingToken, returnSecureToken: !0, returnIdpCredential: !0 }; return e && (t.idToken = e), t } } function pP(n) { return QC(n.auth, new Jh(n), n.bypassAuthState) } function gP(n) { const { auth: e, user: t } = n; return X(t, e, "internal-error"), GC(t, new Jh(n), n.bypassAuthState) } async function _P(n) { const { auth: e, user: t } = n; return X(t, e, "internal-error"), KC(t, new Jh(n), n.bypassAuthState) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YE { constructor(e, t, r, s, i = !1) { this.auth = e, this.resolver = r, this.user = s, this.bypassAuthState = i, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(t) ? t : [t] } execute() { return new Promise(async (e, t) => { this.pendingPromise = { resolve: e, reject: t }; try { this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this) } catch (r) { this.reject(r) } }) } async onAuthEvent(e) { const { urlResponse: t, sessionId: r, postBody: s, tenantId: i, error: o, type: c } = e; if (o) { this.reject(o); return } const l = { auth: this.auth, requestUri: t, sessionId: r, tenantId: i || void 0, postBody: s || void 0, user: this.user, bypassAuthState: this.bypassAuthState }; try { this.resolve(await this.getIdpTask(c)(l)) } catch (u) { this.reject(u) } } onError(e) { this.reject(e) } getIdpTask(e) { switch (e) { case "signInViaPopup": case "signInViaRedirect": return pP; case "linkViaPopup": case "linkViaRedirect": return _P; case "reauthViaPopup": case "reauthViaRedirect": return gP; default: Ut(this.auth, "internal-error") } } resolve(e) { $t(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(e), this.unregisterAndCleanUp() } reject(e) { $t(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(e), this.unregisterAndCleanUp() } unregisterAndCleanUp() { this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp() } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yP = new Qi(2e3, 1e4); class Nr extends YE { constructor(e, t, r, s, i) { super(e, t, s, i), this.provider = r, this.authWindow = null, this.pollId = null, Nr.currentPopupAction && Nr.currentPopupAction.cancel(), Nr.currentPopupAction = this } async executeNotNull() { const e = await this.execute(); return X(e, this.auth, "internal-error"), e } async onExecution() { $t(this.filter.length === 1, "Popup operations only handle one event"); const e = Yh(); this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], e), this.authWindow.associatedEvent = e, this.resolver._originValidation(this.auth).catch(t => { this.reject(t) }), this.resolver._isIframeWebStorageSupported(this.auth, t => { t || this.reject(vt(this.auth, "web-storage-unsupported")) }), this.pollUserCancellation() } get eventId() { var e; return ((e = this.authWindow) == null ? void 0 : e.associatedEvent) || null } cancel() { this.reject(vt(this.auth, "cancelled-popup-request")) } cleanUp() { this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Nr.currentPopupAction = null } pollUserCancellation() { const e = () => { var t, r; if ((r = (t = this.authWindow) == null ? void 0 : t.window) != null && r.closed) { this.pollId = window.setTimeout(() => { this.pollId = null, this.reject(vt(this.auth, "popup-closed-by-user")) }, 8e3); return } this.pollId = window.setTimeout(e, yP.get()) }; e() } } Nr.currentPopupAction = null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const EP = "pendingRedirect", Xo = new Map; class IP extends YE { constructor(e, t, r = !1) { super(e, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], t, void 0, r), this.eventId = null } async execute() { let e = Xo.get(this.auth._key()); if (!e) { try { const r = await TP(this.resolver, this.auth) ? await super.execute() : null; e = () => Promise.resolve(r) } catch (t) { e = () => Promise.reject(t) } Xo.set(this.auth._key(), e) } return this.bypassAuthState || Xo.set(this.auth._key(), () => Promise.resolve(null)), e() } async onAuthEvent(e) { if (e.type === "signInViaRedirect") return super.onAuthEvent(e); if (e.type === "unknown") { this.resolve(null); return } if (e.eventId) { const t = await this.auth._redirectUserForId(e.eventId); if (t) return this.user = t, super.onAuthEvent(e); this.resolve(null) } } async onExecution() { } cleanUp() { } } async function TP(n, e) { const t = SP(e), r = vP(n); if (!await r._isAvailable()) return !1; const s = await r._get(t) === "true"; return await r._remove(t), s } function wP(n, e) { Xo.set(n._key(), e) } function vP(n) { return Lt(n._redirectPersistence) } function SP(n) { return Qo(EP, n.config.apiKey, n.name) } async function AP(n, e, t = !1) { if (ut(n.app)) return Promise.reject(_n(n)); const r = bc(n), s = mP(r, e), o = await new IP(r, s, t).execute(); return o && !t && (delete o.user._redirectEventId, await r._persistUserIfCurrent(o.user), await r._setRedirectUser(null, e)), o }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bP = 10 * 60 * 1e3; class RP { constructor(e) { this.auth = e, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now() } registerConsumer(e) { this.consumers.add(e), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, e) && (this.sendToConsumer(this.queuedRedirectEvent, e), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null) } unregisterConsumer(e) { this.consumers.delete(e) } onEvent(e) { if (this.hasEventBeenHandled(e)) return !1; let t = !1; return this.consumers.forEach(r => { this.isEventForConsumer(e, r) && (t = !0, this.sendToConsumer(e, r), this.saveEventToCache(e)) }), this.hasHandledPotentialRedirect || !CP(e) || (this.hasHandledPotentialRedirect = !0, t || (this.queuedRedirectEvent = e, t = !0)), t } sendToConsumer(e, t) { var r; if (e.error && !JE(e)) { const s = ((r = e.error.code) == null ? void 0 : r.split("auth/")[1]) || "internal-error"; t.onError(vt(this.auth, s)) } else t.onAuthEvent(e) } isEventForConsumer(e, t) { const r = t.eventId === null || !!e.eventId && e.eventId === t.eventId; return t.filter.includes(e.type) && r } hasEventBeenHandled(e) { return Date.now() - this.lastProcessedEventTime >= bP && this.cachedEventUids.clear(), this.cachedEventUids.has(Ap(e)) } saveEventToCache(e) { this.cachedEventUids.add(Ap(e)), this.lastProcessedEventTime = Date.now() } } function Ap(n) { return [n.type, n.eventId, n.sessionId, n.tenantId].filter(e => e).join("-") } function JE({ type: n, error: e }) { return n === "unknown" && (e == null ? void 0 : e.code) === "auth/no-auth-event" } function CP(n) { switch (n.type) { case "signInViaRedirect": case "linkViaRedirect": case "reauthViaRedirect": return !0; case "unknown": return JE(n); default: return !1 } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function PP(n, e = {}) { return Es(n, "GET", "/v1/projects", e) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kP = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/, NP = /^https?/; async function MP(n) { if (n.config.emulator) return; const { authorizedDomains: e } = await PP(n); for (const t of e) try { if (DP(t)) return } catch { } Ut(n, "unauthorized-domain") } function DP(n) { const e = Au(), { protocol: t, hostname: r } = new URL(e); if (n.startsWith("chrome-extension://")) { const o = new URL(n); return o.hostname === "" && r === "" ? t === "chrome-extension:" && n.replace("chrome-extension://", "") === e.replace("chrome-extension://", "") : t === "chrome-extension:" && o.hostname === r } if (!NP.test(t)) return !1; if (kP.test(n)) return r === n; const s = n.replace(/\./g, "\\."); return new RegExp("^(.+\\." + s + "|" + s + ")$", "i").test(r) }/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xP = new Qi(3e4, 6e4); function bp() { const n = St().___jsl; if (n != null && n.H) { for (const e of Object.keys(n.H)) if (n.H[e].r = n.H[e].r || [], n.H[e].L = n.H[e].L || [], n.H[e].r = [...n.H[e].L], n.CP) for (let t = 0; t < n.CP.length; t++)n.CP[t] = null } } function LP(n) { return new Promise((e, t) => { var s, i, o; function r() { bp(), gapi.load("gapi.iframes", { callback: () => { e(gapi.iframes.getContext()) }, ontimeout: () => { bp(), t(vt(n, "network-request-failed")) }, timeout: xP.get() }) } if ((i = (s = St().gapi) == null ? void 0 : s.iframes) != null && i.Iframe) e(gapi.iframes.getContext()); else if ((o = St().gapi) != null && o.load) r(); else { const c = FC("iframefcb"); return St()[c] = () => { gapi.load ? r() : t(vt(n, "network-request-failed")) }, VC(`${OC()}?onload=${c}`).catch(l => t(l)) } }).catch(e => { throw Yo = null, e }) } let Yo = null; function VP(n) { return Yo = Yo || LP(n), Yo }/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OP = new Qi(5e3, 15e3), FP = "__/auth/iframe", BP = "emulator/auth/iframe", UP = { style: { position: "absolute", top: "-100px", width: "1px", height: "1px" }, "aria-hidden": "true", tabindex: "-1" }, $P = new Map([["identitytoolkit.googleapis.com", "p"], ["staging-identitytoolkit.sandbox.googleapis.com", "s"], ["test-identitytoolkit.sandbox.googleapis.com", "t"]]); function qP(n) { const e = n.config; X(e.authDomain, n, "auth-domain-config-required"); const t = e.emulator ? Kh(e, BP) : `https://${n.config.authDomain}/${FP}`, r = { apiKey: e.apiKey, appName: n.name, v: ds }, s = $P.get(n.config.apiHost); s && (r.eid = s); const i = n._getFrameworks(); return i.length && (r.fw = i.join(",")), `${t}?${Gi(r).slice(1)}` } async function HP(n) { const e = await VP(n), t = St().gapi; return X(t, n, "internal-error"), e.open({ where: document.body, url: qP(n), messageHandlersFilter: t.iframes.CROSS_ORIGIN_IFRAMES_FILTER, attributes: UP, dontclear: !0 }, r => new Promise(async (s, i) => { await r.restyle({ setHideOnLeave: !1 }); const o = vt(n, "network-request-failed"), c = St().setTimeout(() => { i(o) }, OP.get()); function l() { St().clearTimeout(c), s(r) } r.ping(l).then(l, () => { i(o) }) })) }/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jP = { location: "yes", resizable: "yes", statusbar: "yes", toolbar: "no" }, WP = 500, zP = 600, KP = "_blank", GP = "http://localhost"; class Rp { constructor(e) { this.window = e, this.associatedEvent = null } close() { if (this.window) try { this.window.close() } catch { } } } function QP(n, e, t, r = WP, s = zP) { const i = Math.max((window.screen.availHeight - s) / 2, 0).toString(), o = Math.max((window.screen.availWidth - r) / 2, 0).toString(); let c = ""; const l = { ...jP, width: r.toString(), height: s.toString(), top: i, left: o }, u = ze().toLowerCase(); t && (c = ME(u) ? KP : t), kE(u) && (e = e || GP, l.scrollbars = "yes"); const d = Object.entries(l).reduce((p, [y, R]) => `${p}${y}=${R},`, ""); if (CC(u) && c !== "_self") return XP(e || "", c), new Rp(null); const f = window.open(e || "", c, d); X(f, n, "popup-blocked"); try { f.focus() } catch { } return new Rp(f) } function XP(n, e) { const t = document.createElement("a"); t.href = n, t.target = e; const r = document.createEvent("MouseEvent"); r.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), t.dispatchEvent(r) }/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YP = "__/auth/handler", JP = "emulator/auth/handler", ZP = encodeURIComponent("fac"); async function Cp(n, e, t, r, s, i) { X(n.config.authDomain, n, "auth-domain-config-required"), X(n.config.apiKey, n, "invalid-api-key"); const o = { apiKey: n.config.apiKey, appName: n.name, authType: t, redirectUrl: r, v: ds, eventId: s }; if (e instanceof $E) { e.setDefaultLanguage(n.languageCode), o.providerId = e.providerId || "", nC(e.getCustomParameters()) || (o.customParameters = JSON.stringify(e.getCustomParameters())); for (const [d, f] of Object.entries({})) o[d] = f } if (e instanceof Xi) { const d = e.getScopes().filter(f => f !== ""); d.length > 0 && (o.scopes = d.join(",")) } n.tenantId && (o.tid = n.tenantId); const c = o; for (const d of Object.keys(c)) c[d] === void 0 && delete c[d]; const l = await n._getAppCheckToken(), u = l ? `#${ZP}=${encodeURIComponent(l)}` : ""; return `${e0(n)}?${Gi(c).slice(1)}${u}` } function e0({ config: n }) { return n.emulator ? Kh(n, JP) : `https://${n.authDomain}/${YP}` }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cl = "webStorageSupport"; class t0 { constructor() { this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = zE, this._completeRedirectFn = AP, this._overrideRedirectResult = wP } async _openPopup(e, t, r, s) { var o; $t((o = this.eventManagers[e._key()]) == null ? void 0 : o.manager, "_initialize() not called before _openPopup()"); const i = await Cp(e, t, r, Au(), s); return QP(e, i, Yh()) } async _openRedirect(e, t, r, s) { await this._originValidation(e); const i = await Cp(e, t, r, Au(), s); return sP(i), new Promise(() => { }) } _initialize(e) { const t = e._key(); if (this.eventManagers[t]) { const { manager: s, promise: i } = this.eventManagers[t]; return s ? Promise.resolve(s) : ($t(i, "If manager is not set, promise should be"), i) } const r = this.initAndGetManager(e); return this.eventManagers[t] = { promise: r }, r.catch(() => { delete this.eventManagers[t] }), r } async initAndGetManager(e) { const t = await HP(e), r = new RP(e); return t.register("authEvent", s => (X(s == null ? void 0 : s.authEvent, e, "invalid-auth-event"), { status: r.onEvent(s.authEvent) ? "ACK" : "ERROR" }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), this.eventManagers[e._key()] = { manager: r }, this.iframes[e._key()] = t, r } _isIframeWebStorageSupported(e, t) { this.iframes[e._key()].send(Cl, { type: Cl }, s => { var o; const i = (o = s == null ? void 0 : s[0]) == null ? void 0 : o[Cl]; i !== void 0 && t(!!i), Ut(e, "internal-error") }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER) } _originValidation(e) { const t = e._key(); return this.originValidationPromises[t] || (this.originValidationPromises[t] = MP(e)), this.originValidationPromises[t] } get _shouldInitProactively() { return OE() || NE() || Qh() } } const n0 = t0; var Pp = "@firebase/auth", kp = "1.11.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r0 { constructor(e) { this.auth = e, this.internalListeners = new Map } getUid() { var e; return this.assertAuthConfigured(), ((e = this.auth.currentUser) == null ? void 0 : e.uid) || null } async getToken(e) { return this.assertAuthConfigured(), await this.auth._initializationPromise, this.auth.currentUser ? { accessToken: await this.auth.currentUser.getIdToken(e) } : null } addAuthTokenListener(e) { if (this.assertAuthConfigured(), this.internalListeners.has(e)) return; const t = this.auth.onIdTokenChanged(r => { e((r == null ? void 0 : r.stsTokenManager.accessToken) || null) }); this.internalListeners.set(e, t), this.updateProactiveRefresh() } removeAuthTokenListener(e) { this.assertAuthConfigured(); const t = this.internalListeners.get(e); t && (this.internalListeners.delete(e), t(), this.updateProactiveRefresh()) } assertAuthConfigured() { X(this.auth._initializationPromise, "dependent-sdk-initialized-before-auth") } updateProactiveRefresh() { this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh() } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function s0(n) { switch (n) { case "Node": return "node"; case "ReactNative": return "rn"; case "Worker": return "webworker"; case "Cordova": return "cordova"; case "WebExtension": return "web-extension"; default: return } } function i0(n) { yn(new mp("auth", (e, { options: t }) => { const r = e.getProvider("app").getImmediate(), s = e.getProvider("heartbeat"), i = e.getProvider("app-check-internal"), { apiKey: o, authDomain: c } = r.options; X(o && !o.includes(":"), "invalid-api-key", { appName: r.name }); const l = { apiKey: o, authDomain: c, clientPlatform: n, apiHost: "identitytoolkit.googleapis.com", tokenApiHost: "securetoken.googleapis.com", apiScheme: "https", sdkClientVersion: FE(n) }, u = new xC(r, s, i, l); return UC(u, t), u }, "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e, t, r) => { e.getProvider("auth-internal").initialize() })), yn(new mp("auth-internal", e => { const t = bc(e.getProvider("auth").getImmediate()); return (r => new r0(r))(t) }, "PRIVATE").setInstantiationMode("EXPLICIT")), Vt(Pp, kp, s0(n)), Vt(Pp, kp, "esm2020") }/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const o0 = 5 * 60, a0 = EE("authIdTokenMaxAge") || o0; let Np = null; const c0 = n => async e => { const t = e && await e.getIdTokenResult(), r = t && (new Date().getTime() - Date.parse(t.issuedAtTime)) / 1e3; if (r && r > a0) return; const s = t == null ? void 0 : t.token; Np !== s && (Np = s, await fetch(n, { method: s ? "POST" : "DELETE", headers: s ? { Authorization: `Bearer ${s}` } : {} })) }; function l0(n = $g()) { const e = Ui(n, "auth"); if (e.isInitialized()) return e.getImmediate(); const t = BC(n, { popupRedirectResolver: n0, persistence: [fP, tP, zE] }), r = EE("authTokenSyncURL"); if (r && typeof isSecureContext == "boolean" && isSecureContext) { const i = new URL(r, location.origin); if (location.origin === i.origin) { const o = c0(i.toString()); YC(t, o, () => o(t.currentUser)), XC(t, c => o(c)) } } const s = HR("auth"); return s && $C(t, `http://${s}`), t } function u0() { var n; return ((n = document.getElementsByTagName("head")) == null ? void 0 : n[0]) ?? document } LC({ loadJS(n) { return new Promise((e, t) => { const r = document.createElement("script"); r.setAttribute("src", n), r.onload = e, r.onerror = s => { const i = vt("internal-error"); i.customData = s, t(i) }, r.type = "text/javascript", r.charset = "UTF-8", u0().appendChild(r) }) }, gapiScript: "https://apis.google.com/js/api.js", recaptchaV2Script: "https://www.google.com/recaptcha/api.js", recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render=" }); i0("Browser");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const h0 = function (n) { const e = []; let t = 0; for (let r = 0; r < n.length; r++) { let s = n.charCodeAt(r); s < 128 ? e[t++] = s : s < 2048 ? (e[t++] = s >> 6 | 192, e[t++] = s & 63 | 128) : (s & 64512) === 55296 && r + 1 < n.length && (n.charCodeAt(r + 1) & 64512) === 56320 ? (s = 65536 + ((s & 1023) << 10) + (n.charCodeAt(++r) & 1023), e[t++] = s >> 18 | 240, e[t++] = s >> 12 & 63 | 128, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128) : (e[t++] = s >> 12 | 224, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128) } return e }, d0 = function (n) { const e = []; let t = 0, r = 0; for (; t < n.length;) { const s = n[t++]; if (s < 128) e[r++] = String.fromCharCode(s); else if (s > 191 && s < 224) { const i = n[t++]; e[r++] = String.fromCharCode((s & 31) << 6 | i & 63) } else if (s > 239 && s < 365) { const i = n[t++], o = n[t++], c = n[t++], l = ((s & 7) << 18 | (i & 63) << 12 | (o & 63) << 6 | c & 63) - 65536; e[r++] = String.fromCharCode(55296 + (l >> 10)), e[r++] = String.fromCharCode(56320 + (l & 1023)) } else { const i = n[t++], o = n[t++]; e[r++] = String.fromCharCode((s & 15) << 12 | (i & 63) << 6 | o & 63) } } return e.join("") }, f0 = { byteToCharMap_: null, charToByteMap_: null, byteToCharMapWebSafe_: null, charToByteMapWebSafe_: null, ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", get ENCODED_VALS() { return this.ENCODED_VALS_BASE + "+/=" }, get ENCODED_VALS_WEBSAFE() { return this.ENCODED_VALS_BASE + "-_." }, HAS_NATIVE_SUPPORT: typeof atob == "function", encodeByteArray(n, e) { if (!Array.isArray(n)) throw Error("encodeByteArray takes an array as a parameter"); this.init_(); const t = e ? this.byteToCharMapWebSafe_ : this.byteToCharMap_, r = []; for (let s = 0; s < n.length; s += 3) { const i = n[s], o = s + 1 < n.length, c = o ? n[s + 1] : 0, l = s + 2 < n.length, u = l ? n[s + 2] : 0, d = i >> 2, f = (i & 3) << 4 | c >> 4; let p = (c & 15) << 2 | u >> 6, y = u & 63; l || (y = 64, o || (p = 64)), r.push(t[d], t[f], t[p], t[y]) } return r.join("") }, encodeString(n, e) { return this.HAS_NATIVE_SUPPORT && !e ? btoa(n) : this.encodeByteArray(h0(n), e) }, decodeString(n, e) { return this.HAS_NATIVE_SUPPORT && !e ? atob(n) : d0(this.decodeStringToByteArray(n, e)) }, decodeStringToByteArray(n, e) { this.init_(); const t = e ? this.charToByteMapWebSafe_ : this.charToByteMap_, r = []; for (let s = 0; s < n.length;) { const i = t[n.charAt(s++)], c = s < n.length ? t[n.charAt(s)] : 0; ++s; const u = s < n.length ? t[n.charAt(s)] : 64; ++s; const f = s < n.length ? t[n.charAt(s)] : 64; if (++s, i == null || c == null || u == null || f == null) throw new m0; const p = i << 2 | c >> 4; if (r.push(p), u !== 64) { const y = c << 4 & 240 | u >> 2; if (r.push(y), f !== 64) { const R = u << 6 & 192 | f; r.push(R) } } } return r }, init_() { if (!this.byteToCharMap_) { this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {}; for (let n = 0; n < this.ENCODED_VALS.length; n++)this.byteToCharMap_[n] = this.ENCODED_VALS.charAt(n), this.charToByteMap_[this.byteToCharMap_[n]] = n, this.byteToCharMapWebSafe_[n] = this.ENCODED_VALS_WEBSAFE.charAt(n), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]] = n, n >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)] = n, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)] = n) } } }; class m0 extends Error { constructor() { super(...arguments), this.name = "DecodeBase64StringError" } }/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function p0() { if (typeof self < "u") return self; if (typeof window < "u") return window; if (typeof global < "u") return global; throw new Error("Unable to locate global object.") }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class La { constructor() { this.reject = () => { }, this.resolve = () => { }, this.promise = new Promise((e, t) => { this.resolve = e, this.reject = t }) } wrapCallback(e) { return (t, r) => { t ? this.reject(t) : this.resolve(r), typeof e == "function" && (this.promise.catch(() => { }), e.length === 1 ? e(t) : e(t, r)) } } } function ZE() { try { return typeof indexedDB == "object" } catch { return !1 } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g0 = "FirebaseError"; class Zh extends Error { constructor(e, t, r) { super(t), this.code = e, this.customData = r, this.name = g0, Object.setPrototypeOf(this, Zh.prototype), Error.captureStackTrace && Error.captureStackTrace(this, eI.prototype.create) } } class eI { constructor(e, t, r) { this.service = e, this.serviceName = t, this.errors = r } create(e, ...t) { const r = t[0] || {}, s = `${this.service}/${e}`, i = this.errors[e], o = i ? _0(i, r) : "Error", c = `${this.serviceName}: ${o} (${s}).`; return new Zh(s, c, r) } } function _0(n, e) { return n.replace(y0, (t, r) => { const s = e[r]; return s != null ? String(s) : `<${r}?>` }) } const y0 = /\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const E0 = 1e3, I0 = 2, T0 = 4 * 60 * 60 * 1e3, w0 = .5; function v0(n, e = E0, t = I0) { const r = e * Math.pow(t, n), s = Math.round(w0 * r * (Math.random() - .5) * 2); return Math.min(T0, r + s) }/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function S0(n) { return n && n._delegate ? n._delegate : n } class Mp { constructor(e, t, r) { this.name = e, this.instanceFactory = t, this.type = r, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null } setInstantiationMode(e) { return this.instantiationMode = e, this } setMultipleInstances(e) { return this.multipleInstances = e, this } setServiceProps(e) { return this.serviceProps = e, this } setInstanceCreatedCallback(e) { return this.onInstanceCreated = e, this } }/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fe; (function (n) { n[n.DEBUG = 0] = "DEBUG", n[n.VERBOSE = 1] = "VERBOSE", n[n.INFO = 2] = "INFO", n[n.WARN = 3] = "WARN", n[n.ERROR = 4] = "ERROR", n[n.SILENT = 5] = "SILENT" })(fe || (fe = {})); const A0 = { debug: fe.DEBUG, verbose: fe.VERBOSE, info: fe.INFO, warn: fe.WARN, error: fe.ERROR, silent: fe.SILENT }, b0 = fe.INFO, R0 = { [fe.DEBUG]: "log", [fe.VERBOSE]: "log", [fe.INFO]: "info", [fe.WARN]: "warn", [fe.ERROR]: "error" }, C0 = (n, e, ...t) => { if (e < n.logLevel) return; const r = new Date().toISOString(), s = R0[e]; if (s) console[s](`[${r}]  ${n.name}:`, ...t); else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`) }; class P0 { constructor(e) { this.name = e, this._logLevel = b0, this._logHandler = C0, this._userLogHandler = null } get logLevel() { return this._logLevel } set logLevel(e) { if (!(e in fe)) throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``); this._logLevel = e } setLogLevel(e) { this._logLevel = typeof e == "string" ? A0[e] : e } get logHandler() { return this._logHandler } set logHandler(e) { if (typeof e != "function") throw new TypeError("Value assigned to `logHandler` must be a function"); this._logHandler = e } get userLogHandler() { return this._userLogHandler } set userLogHandler(e) { this._userLogHandler = e } debug(...e) { this._userLogHandler && this._userLogHandler(this, fe.DEBUG, ...e), this._logHandler(this, fe.DEBUG, ...e) } log(...e) { this._userLogHandler && this._userLogHandler(this, fe.VERBOSE, ...e), this._logHandler(this, fe.VERBOSE, ...e) } info(...e) { this._userLogHandler && this._userLogHandler(this, fe.INFO, ...e), this._logHandler(this, fe.INFO, ...e) } warn(...e) { this._userLogHandler && this._userLogHandler(this, fe.WARN, ...e), this._logHandler(this, fe.WARN, ...e) } error(...e) { this._userLogHandler && this._userLogHandler(this, fe.ERROR, ...e), this._logHandler(this, fe.ERROR, ...e) } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cu = new Map, tI = { activated: !1, tokenObservers: [] }, k0 = { initialized: !1, enabled: !1 }; function Ce(n) { return Cu.get(n) || { ...tI } } function N0(n, e) { return Cu.set(n, e), Cu.get(n) } function Pc() { return k0 }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nI = "https://content-firebaseappcheck.googleapis.com/v1", M0 = "exchangeRecaptchaEnterpriseToken", D0 = "exchangeDebugToken", Dp = { RETRIAL_MIN_WAIT: 30 * 1e3, RETRIAL_MAX_WAIT: 16 * 60 * 1e3 }, x0 = 24 * 60 * 60 * 1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L0 { constructor(e, t, r, s, i) { if (this.operation = e, this.retryPolicy = t, this.getWaitDuration = r, this.lowerBound = s, this.upperBound = i, this.pending = null, this.nextErrorWaitInterval = s, s > i) throw new Error("Proactive refresh lower bound greater than upper bound!") } start() { this.nextErrorWaitInterval = this.lowerBound, this.process(!0).catch(() => { }) } stop() { this.pending && (this.pending.reject("cancelled"), this.pending = null) } isRunning() { return !!this.pending } async process(e) { this.stop(); try { this.pending = new La, this.pending.promise.catch(t => { }), await V0(this.getNextRun(e)), this.pending.resolve(), await this.pending.promise, this.pending = new La, this.pending.promise.catch(t => { }), await this.operation(), this.pending.resolve(), await this.pending.promise, this.process(!0).catch(() => { }) } catch (t) { this.retryPolicy(t) ? this.process(!1).catch(() => { }) : this.stop() } } getNextRun(e) { if (e) return this.nextErrorWaitInterval = this.lowerBound, this.getWaitDuration(); { const t = this.nextErrorWaitInterval; return this.nextErrorWaitInterval *= 2, this.nextErrorWaitInterval > this.upperBound && (this.nextErrorWaitInterval = this.upperBound), t } } } function V0(n) { return new Promise(e => { setTimeout(e, n) }) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O0 = { "already-initialized": "You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.", "use-before-activation": "App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.", "fetch-network-error": "Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.", "fetch-parse-error": "Fetch client could not parse response. Original error: {$originalErrorMessage}.", "fetch-status-error": "Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.", "storage-open": "Error thrown when opening storage. Original error: {$originalErrorMessage}.", "storage-get": "Error thrown when reading from storage. Original error: {$originalErrorMessage}.", "storage-set": "Error thrown when writing to storage. Original error: {$originalErrorMessage}.", "recaptcha-error": "ReCAPTCHA error.", "initial-throttle": "{$httpStatus} error. Attempts allowed again after {$time}", throttled: "Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}" }, Xe = new eI("appCheck", "AppCheck", O0);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xp(n = !1) { var e; return n ? (e = self.grecaptcha) == null ? void 0 : e.enterprise : self.grecaptcha } function ed(n) { if (!Ce(n).activated) throw Xe.create("use-before-activation", { appName: n.name }) } function rI(n) { const e = Math.round(n / 1e3), t = Math.floor(e / (3600 * 24)), r = Math.floor((e - t * 3600 * 24) / 3600), s = Math.floor((e - t * 3600 * 24 - r * 3600) / 60), i = e - t * 3600 * 24 - r * 3600 - s * 60; let o = ""; return t && (o += Ao(t) + "d:"), r && (o += Ao(r) + "h:"), o += Ao(s) + "m:" + Ao(i) + "s", o } function Ao(n) { return n === 0 ? "00" : n >= 10 ? n.toString() : "0" + n }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function td({ url: n, body: e }, t) { const r = { "Content-Type": "application/json" }, s = t.getImmediate({ optional: !0 }); if (s) { const f = await s.getHeartbeatsHeader(); f && (r["X-Firebase-Client"] = f) } const i = { method: "POST", body: JSON.stringify(e), headers: r }; let o; try { o = await fetch(n, i) } catch (f) { throw Xe.create("fetch-network-error", { originalErrorMessage: f == null ? void 0 : f.message }) } if (o.status !== 200) throw Xe.create("fetch-status-error", { httpStatus: o.status }); let c; try { c = await o.json() } catch (f) { throw Xe.create("fetch-parse-error", { originalErrorMessage: f == null ? void 0 : f.message }) } const l = c.ttl.match(/^([\d.]+)(s)$/); if (!l || !l[2] || isNaN(Number(l[1]))) throw Xe.create("fetch-parse-error", { originalErrorMessage: `ttl field (timeToLive) is not in standard Protobuf Duration format: ${c.ttl}` }); const u = Number(l[1]) * 1e3, d = Date.now(); return { token: c.token, expireTimeMillis: d + u, issuedAtTimeMillis: d } } function F0(n, e) { const { projectId: t, appId: r, apiKey: s } = n.options; return { url: `${nI}/projects/${t}/apps/${r}:${M0}?key=${s}`, body: { recaptcha_enterprise_token: e } } } function sI(n, e) { const { projectId: t, appId: r, apiKey: s } = n.options; return { url: `${nI}/projects/${t}/apps/${r}:${D0}?key=${s}`, body: { debug_token: e } } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B0 = "firebase-app-check-database", U0 = 1, Li = "firebase-app-check-store", iI = "debug-token"; let bo = null; function oI() { return bo || (bo = new Promise((n, e) => { try { const t = indexedDB.open(B0, U0); t.onsuccess = r => { n(r.target.result) }, t.onerror = r => { var s; e(Xe.create("storage-open", { originalErrorMessage: (s = r.target.error) == null ? void 0 : s.message })) }, t.onupgradeneeded = r => { const s = r.target.result; switch (r.oldVersion) { case 0: s.createObjectStore(Li, { keyPath: "compositeKey" }) } } } catch (t) { e(Xe.create("storage-open", { originalErrorMessage: t == null ? void 0 : t.message })) } }), bo) } function $0(n) { return cI(lI(n)) } function q0(n, e) { return aI(lI(n), e) } function H0(n) { return aI(iI, n) } function j0() { return cI(iI) } async function aI(n, e) { const r = (await oI()).transaction(Li, "readwrite"), i = r.objectStore(Li).put({ compositeKey: n, value: e }); return new Promise((o, c) => { i.onsuccess = l => { o() }, r.onerror = l => { var u; c(Xe.create("storage-set", { originalErrorMessage: (u = l.target.error) == null ? void 0 : u.message })) } }) } async function cI(n) { const t = (await oI()).transaction(Li, "readonly"), s = t.objectStore(Li).get(n); return new Promise((i, o) => { s.onsuccess = c => { const l = c.target.result; i(l ? l.value : void 0) }, t.onerror = c => { var l; o(Xe.create("storage-get", { originalErrorMessage: (l = c.target.error) == null ? void 0 : l.message })) } }) } function lI(n) { return `${n.options.appId}-${n.name}` }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ln = new P0("@firebase/app-check");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function W0(n) { if (ZE()) { let e; try { e = await $0(n) } catch (t) { ln.warn(`Failed to read token from IndexedDB. Error: ${t}`) } return e } } function Pl(n, e) { return ZE() ? q0(n, e).catch(t => { ln.warn(`Failed to write token to IndexedDB. Error: ${t}`) }) : Promise.resolve() } async function z0() { let n; try { n = await j0() } catch { } if (n) return n; { const e = crypto.randomUUID(); return H0(e).catch(t => ln.warn(`Failed to persist debug token to IndexedDB. Error: ${t}`)), e } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nd() { return Pc().enabled } async function rd() {
  const n = Pc(); if (n.enabled && n.token) return n.token.promise; throw Error(`
            Can't get debug token in production mode.
        `)
} function K0() { const n = p0(), e = Pc(); if (e.initialized = !0, typeof n.FIREBASE_APPCHECK_DEBUG_TOKEN != "string" && n.FIREBASE_APPCHECK_DEBUG_TOKEN !== !0) return; e.enabled = !0; const t = new La; e.token = t, typeof n.FIREBASE_APPCHECK_DEBUG_TOKEN == "string" ? t.resolve(n.FIREBASE_APPCHECK_DEBUG_TOKEN) : t.resolve(z0()) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G0 = { error: "UNKNOWN_ERROR" }; function Q0(n) { return f0.encodeString(JSON.stringify(n), !1) } async function Va(n, e = !1, t = !1) { const r = n.app; ed(r); const s = Ce(r); let i = s.token, o; if (i && !Mr(i) && (s.token = void 0, i = void 0), !i) { const u = await s.cachedTokenPromise; u && (Mr(u) ? i = u : await Pl(r, void 0)) } if (!e && i && Mr(i)) return { token: i.token }; let c = !1; if (nd()) try { s.exchangeTokenPromise || (s.exchangeTokenPromise = td(sI(r, await rd()), n.heartbeatServiceProvider).finally(() => { s.exchangeTokenPromise = void 0 }), c = !0); const u = await s.exchangeTokenPromise; return await Pl(r, u), s.token = u, { token: u.token } } catch (u) { return u.code === "appCheck/throttled" || u.code === "appCheck/initial-throttle" ? ln.warn(u.message) : t && ln.error(u), kl(u) } try { s.exchangeTokenPromise || (s.exchangeTokenPromise = s.provider.getToken().finally(() => { s.exchangeTokenPromise = void 0 }), c = !0), i = await Ce(r).exchangeTokenPromise } catch (u) { u.code === "appCheck/throttled" || u.code === "appCheck/initial-throttle" ? ln.warn(u.message) : t && ln.error(u), o = u } let l; return i ? o ? Mr(i) ? l = { token: i.token, internalError: o } : l = kl(o) : (l = { token: i.token }, s.token = i, await Pl(r, i)) : l = kl(o), c && dI(r, l), l } async function X0(n) { const e = n.app; ed(e); const { provider: t } = Ce(e); if (nd()) { const r = await rd(), { token: s } = await td(sI(e, r), n.heartbeatServiceProvider); return { token: s } } else { const { token: r } = await t.getToken(); return { token: r } } } function uI(n, e, t, r) { const { app: s } = n, i = Ce(s), o = { next: t, error: r, type: e }; if (i.tokenObservers = [...i.tokenObservers, o], i.token && Mr(i.token)) { const c = i.token; Promise.resolve().then(() => { t({ token: c.token }), Lp(n) }).catch(() => { }) } i.cachedTokenPromise.then(() => Lp(n)) } function hI(n, e) { const t = Ce(n), r = t.tokenObservers.filter(s => s.next !== e); r.length === 0 && t.tokenRefresher && t.tokenRefresher.isRunning() && t.tokenRefresher.stop(), t.tokenObservers = r } function Lp(n) { const { app: e } = n, t = Ce(e); let r = t.tokenRefresher; r || (r = Y0(n), t.tokenRefresher = r), !r.isRunning() && t.isTokenAutoRefreshEnabled && r.start() } function Y0(n) { const { app: e } = n; return new L0(async () => { const t = Ce(e); let r; if (t.token ? r = await Va(n, !0) : r = await Va(n), r.error) throw r.error; if (r.internalError) throw r.internalError }, () => !0, () => { const t = Ce(e); if (t.token) { let r = t.token.issuedAtTimeMillis + (t.token.expireTimeMillis - t.token.issuedAtTimeMillis) * .5 + 3e5; const s = t.token.expireTimeMillis - 5 * 60 * 1e3; return r = Math.min(r, s), Math.max(0, r - Date.now()) } else return 0 }, Dp.RETRIAL_MIN_WAIT, Dp.RETRIAL_MAX_WAIT) } function dI(n, e) { const t = Ce(n).tokenObservers; for (const r of t) try { r.type === "EXTERNAL" && e.error != null ? r.error(e.error) : r.next(e) } catch { } } function Mr(n) { return n.expireTimeMillis - Date.now() > 0 } function kl(n) { return { token: Q0(G0), error: n } }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class J0 { constructor(e, t) { this.app = e, this.heartbeatServiceProvider = t } _delete() { const { tokenObservers: e } = Ce(this.app); for (const t of e) hI(this.app, t.next); return Promise.resolve() } } function Z0(n, e) { return new J0(n, e) } function ek(n) { return { getToken: e => Va(n, e), getLimitedUseToken: () => X0(n), addTokenListener: e => uI(n, "INTERNAL", e), removeTokenListener: e => hI(n.app, e) } } const tk = "@firebase/app-check", nk = "0.11.0", rk = "https://www.google.com/recaptcha/enterprise.js"; function sk(n, e) { const t = new La, r = Ce(n); r.reCAPTCHAState = { initialized: t }; const s = ik(n), i = xp(!0); return i ? Vp(n, e, i, s, t) : ck(() => { const o = xp(!0); if (!o) throw new Error("no recaptcha"); Vp(n, e, o, s, t) }), t.promise } function Vp(n, e, t, r, s) { t.ready(() => { ak(n, e, t, r), s.resolve(t) }) } function ik(n) { const e = `fire_app_check_${n.name}`, t = document.createElement("div"); return t.id = e, t.style.display = "none", document.body.appendChild(t), e } async function ok(n) { ed(n); const t = await Ce(n).reCAPTCHAState.initialized.promise; return new Promise((r, s) => { const i = Ce(n).reCAPTCHAState; t.ready(() => { r(t.execute(i.widgetId, { action: "fire_app_check" })) }) }) } function ak(n, e, t, r) { const s = t.render(r, { sitekey: e, size: "invisible", callback: () => { Ce(n).reCAPTCHAState.succeeded = !0 }, "error-callback": () => { Ce(n).reCAPTCHAState.succeeded = !1 } }), i = Ce(n); i.reCAPTCHAState = { ...i.reCAPTCHAState, widgetId: s } } function ck(n) { const e = document.createElement("script"); e.src = rk, e.onload = n, document.head.appendChild(e) } class sd { constructor(e) { this._siteKey = e, this._throttleData = null } async getToken() { var r, s, i; uk(this._throttleData); const e = await ok(this._app).catch(o => { throw Xe.create("recaptcha-error") }); if (!((r = Ce(this._app).reCAPTCHAState) != null && r.succeeded)) throw Xe.create("recaptcha-error"); let t; try { t = await td(F0(this._app, e), this._heartbeatServiceProvider) } catch (o) { throw (s = o.code) != null && s.includes("fetch-status-error") ? (this._throttleData = lk(Number((i = o.customData) == null ? void 0 : i.httpStatus), this._throttleData), Xe.create("initial-throttle", { time: rI(this._throttleData.allowRequestsAfter - Date.now()), httpStatus: this._throttleData.httpStatus })) : o } return this._throttleData = null, t } initialize(e) { this._app = e, this._heartbeatServiceProvider = Ui(e, "heartbeat"), sk(e, this._siteKey).catch(() => { }) } isEqual(e) { return e instanceof sd ? this._siteKey === e._siteKey : !1 } } function lk(n, e) { if (n === 404 || n === 403) return { backoffCount: 1, allowRequestsAfter: Date.now() + x0, httpStatus: n }; { const t = e ? e.backoffCount : 0, r = v0(t, 1e3, 2); return { backoffCount: t + 1, allowRequestsAfter: Date.now() + r, httpStatus: n } } } function uk(n) { if (n && Date.now() - n.allowRequestsAfter <= 0) throw Xe.create("throttled", { time: rI(n.allowRequestsAfter - Date.now()), httpStatus: n.httpStatus }) }/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hk(n = $g(), e) { n = S0(n); const t = Ui(n, "app-check"); if (Pc().initialized || K0(), nd() && rd().then(s => console.log(`App Check debug token: ${s}. You will need to add it to your app's App Check settings in the Firebase console for it to work.`)), t.isInitialized()) { const s = t.getImmediate(), i = t.getOptions(); if (i.isTokenAutoRefreshEnabled === e.isTokenAutoRefreshEnabled && i.provider.isEqual(e.provider)) return s; throw Xe.create("already-initialized", { appName: n.name }) } const r = t.initialize({ options: e }); return dk(n, e.provider, e.isTokenAutoRefreshEnabled), Ce(n).isTokenAutoRefreshEnabled && uI(r, "INTERNAL", () => { }), r } function dk(n, e, t = !1) { const r = N0(n, { ...tI }); r.activated = !0, r.provider = e, r.cachedTokenPromise = W0(n).then(s => (s && Mr(s) && (r.token = s, dI(n, { token: s.token })), s)), r.isTokenAutoRefreshEnabled = t && n.automaticDataCollectionEnabled, !n.automaticDataCollectionEnabled && t && ln.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."), r.provider.initialize(n) } async function fk(n, e) { const t = await Va(n, e); if (t.error) throw t.error; if (t.internalError) throw t.internalError; return { token: t.token } } const mk = "app-check", Op = "app-check-internal"; function pk() { yn(new Mp(mk, n => { const e = n.getProvider("app").getImmediate(), t = n.getProvider("heartbeat"); return Z0(e, t) }, "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((n, e, t) => { n.getProvider(Op).initialize() })), yn(new Mp(Op, n => { const e = n.getProvider("app-check").getImmediate(); return ek(e) }, "PUBLIC").setInstantiationMode("EXPLICIT")), Vt(tk, nk) } pk(); const Fp = new Map; function Cn(n) { let e = Fp.get(n); if (!e) { const t = document.getElementById(n); if (!t) return null; Fp.set(n, t), e = t } return e.content.cloneNode(!0).firstElementChild } const fI = "--/-- --:--", Nl = n => n ? kg(n).replace(/:\d{2}$/, "") : fI, Oa = n => n.replace(/:/g, '<span class="clock-colon">:</span>'), Ro = n => `<span>${Oa(n)}</span>`, gk = n => `<span>${n.replace(/^(.*):(\d{2})$/, (e, t, r) => `${Oa(t)}<span class="mobcard-sec"><span class="clock-colon">:</span>${r}</span>`)}</span>`, Pr = (n, e) => { n._html !== e && (n._html = e, n.innerHTML = e) }, _k = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }; function yk(n) { return typeof n != "string" ? n : n.replace(/[&<>"']/g, function (e) { return _k[e] }) } function Ek(n) { return yk(n).replace(/\/\//g, "<br>") } function id(n, e) { if (!n) return; const t = e.match(/^([1-9])_(.+)/); n.innerHTML = ""; const r = document.createElement("span"); if (r.className = "name-text", t) { const s = t[1], i = t[2], o = document.createElement("span"); o.className = "instance-badge", o.textContent = s, n.appendChild(o), r.textContent = i } else r.textContent = e; n.appendChild(r) } const mI = "mapRatioCache_v1", fi = (() => { try { return JSON.parse(localStorage.getItem(mI) || "{}") || {} } catch { return {} } })(); function Pu(n, e, t) { const r = `${e} / ${t}`; if (fi[n] !== r) { fi[n] = r; try { localStorage.setItem(mI, JSON.stringify(fi)) } catch { } } return r } function Ik(n) { if (!Array.isArray(n) || n.length === 0) return; const e = new Set; n.forEach(i => { i.mapImage && i.rank !== "F" && i.rank !== z.F && e.add(i.mapImage) }); const t = Array.from(e), r = () => { t.length !== 0 && ("requestIdleCallback" in window ? window.requestIdleCallback(s, { timeout: 2e3 }) : setTimeout(s, 100)) }, s = () => { const i = t.shift(); if (!i) return; const o = new Image, c = () => { o.naturalWidth && o.naturalHeight && Pu(i, o.naturalWidth, o.naturalHeight), r() }; o.src = `./maps/${i}`, typeof o.decode == "function" ? o.decode().then(c, c) : (o.onload = c, o.onerror = r) }; r() } function Tk() { if (window.magnifierInitialized) return; window.magnifierInitialized = !0; const n = D.globalMagnifier, e = n == null ? void 0 : n.querySelector(".magnifier-content-wrapper"); if (!n || !e) return; let t = null, r = null, s = null, i = null; const o = () => { n.classList.add("hidden"), D.body.classList.remove("magnifier-active"), t = null, r = null, s = null, e.innerHTML = "", window.removeEventListener("mousemove", u) }, c = d => { if (!t || !r || !s) return; const f = d.clientX - s.left, p = d.clientY - s.top; if (f < 0 || p < 0 || f > s.width || p > s.height) { o(); return } i || (i = n.getBoundingClientRect()); const y = i.width / 2, R = i.height / 2, k = y - f * Ie.MAP_ZOOM_SCALE, N = R - p * Ie.MAP_ZOOM_SCALE; n.style.transform = `translate3d(${d.clientX}px, ${d.clientY}px, 0) translate(-50%, -50%)`, e.style.transform = `translate3d(${k}px, ${N}px, 0) scale(${Ie.MAP_ZOOM_SCALE})` }; let l = null; const u = d => { l && cancelAnimationFrame(l); const f = d.clientX, p = d.clientY; l = requestAnimationFrame(() => { c({ clientX: f, clientY: p }) }) }; document.addEventListener("mousedown", d => { if (d.button !== 2) return; const p = d.target.closest(".map-container"); if (!p) return; const y = p.querySelector(".mob-map-img"); if (!y) return; d.preventDefault(); const R = p.getBoundingClientRect(), k = p.offsetWidth, N = p.offsetHeight; r = p, t = y, s = R, e.innerHTML = ""; const V = p.cloneNode(!0); V.classList.remove("w-full", "u-w-full", "pc-map-box", "cursor-crosshair", "!cursor-crosshair"), V.classList.add("magnifier-clone"), V.style.setProperty("--map-w", `${k}px`), V.style.setProperty("--map-h", `${N}px`), e.appendChild(V), n.classList.remove("hidden"), D.body.classList.add("magnifier-active"), window.addEventListener("mousemove", u), c(d) }, { capture: !0 }), window.addEventListener("mouseup", d => { d.button === 2 && t && o() }), document.addEventListener("contextmenu", d => { d.target.closest(".map-container") && d.preventDefault() }) } function wk(n) { var r; const e = (r = n.memo_text) == null ? void 0 : r.trim(), t = (n.memo_updated_at || 0) >= (n.last_kill_time || 0); return !!(e && (t || !n.last_kill_time)) } function Ji(n) { const e = n.repopInfo || {}, t = Ve() / 1e3; if (!e.status) return { label: "", isSpecialCondition: !1, isTimeOver: !1, isTimedMob: !1, dhm: null, isInWindow: !1 }; const r = !!e.maxRepop && t >= e.maxRepop, s = !!e.isInConditionWindow, i = !s && !!e.nextConditionSpawnDate && t < e.nextConditionSpawnDate.getTime() / 1e3, o = !!(e.isInConditionWindow || e.nextConditionSpawnDate), c = o && n.rank === z.S && e.status !== "PopWindow"; let l = e.status; o && (s ? l = "ConditionActive" : (i || e.nextConditionSpawnDate) && (l = "NextCondition")); const u = tN(l, n.rank), d = e.nextConditionSpawnDate ? e.nextConditionSpawnDate.getTime() / 1e3 : null, f = e.conditionWindowEnd ? e.conditionWindowEnd.getTime() / 1e3 : null; let p; s && f !== null ? p = f : d !== null && d > t ? p = d : e.minRepop && t < e.minRepop ? p = e.minRepop : p = e.maxRepop || 0; const y = r && !s && !i; y && e.maxRepop && (p = e.maxRepop); const R = Math.max(0, y ? t - p : p - t), k = FT(R); return { label: u, labelStatus: l, isSpecialCondition: c, isTimeOver: y, isTimedMob: o, dhm: k, isInWindow: s } } function vk(n, e, t, r) { if (!e) { n.innerHTML = "--/-- --:--", n.className = "mobcard-timer", n._rich = !1, n._parts = null; return } if (!n._rich) { const u = Cn("timer-rich-template"); u && (n.innerHTML = u.innerHTML, n._rich = !0, n._parts = null) } const s = "mobcard-timer" + (t ? " label-next" : "") + (r ? " time-over" : ""); n.className !== s && (n.className = s); const { h: i, m: o } = e; let c = n._parts; if (!c) { const u = n.querySelector(".h-part"), d = n.querySelector(".m-part"); c = { h: u, hNum: u ? u.querySelector(".mobcard-timer-num") : null, m: d, mNum: d ? d.querySelector(".mobcard-timer-num") : null }, n._parts = c } const l = (u, d, f, p) => { if (!u) return; const y = p === "h" && (Number(f) === 0 || !f); if (u.classList.toggle("hidden", y), !y && d) { const R = String(f || 0).padStart(2, "0").replace(/^0/, "&nbsp;"); d._v !== R && (d._v = R, d.innerHTML = R) } }; l(c.h, c.hNum, i, "h"), l(c.m, c.mNum, o, "m") } function pI(n) { var u, d, f; const e = J(), t = n.No % 10, r = `${n.area}_${t}`, i = ((u = e.mobLocations) == null ? void 0 : u[r]) || n.spawn_cull_status || {}, o = Sk(n, i), c = o.length; let l = null; return c === 1 ? l = { type: "single", value: parseInt(((f = (d = o[0]) == null ? void 0 : d.id) == null ? void 0 : f.slice(-2)) || "0", 10), unit: "番" } : c > 1 && (l = { type: "multiple", value: c, unit: "" }), { countInfo: l, remainingCount: c, spawnCullStatus: i, validSpawnPoints: o } } function Sk(n, e) { return (n.locations ?? []).filter(t => { if (!t.mob_ranks.some(i => i === z.S || i === z.A)) return !1; const s = e == null ? void 0 : e[t.id]; return !VI(s, n.No, n) }) } const Ak = 35, bk = 15; function Rk(n, e, t, r, s, i) { const o = Cn("spawn-point-template"); if (!o) return null; const c = e == null ? void 0 : e[n.id], l = i ?? VI(c, t), u = n.mob_ranks.some(V => V === z.S || V === z.A), d = n.mob_ranks.every(V => V.startsWith("B")); let f = "", p = "false"; if (s) f = "color-lastone", p = "false"; else if (u) { const V = n.mob_ranks.find(C => C.startsWith("B")); l ? f = V === "B1" ? "color-b1-culled" : "color-b2-culled" : f = V === "B1" ? "color-b1" : "color-b2", p = "true" } else d && (f = n.mob_ranks[0] === "B1" ? "color-b1-only" : "color-b2-only", p = "false"); o.className = `spawn-point ${f}`, o.style.setProperty("--point-x", `${n.x}%`), o.style.setProperty("--point-y", `${n.y}%`); const y = parseInt(n.id.slice(-2), 10), R = J().lodestoneId, k = !!R && String((c == null ? void 0 : c.reporter_id) ?? "") === R, N = s ? "(確)" : l ? k ? "(自分済)" : "(済)" : ""; return o.dataset.tooltip = `${y} ${N}`, Number(n.x) < Ak && (o.dataset.tipX = "right"), Number(n.y) < bk && (o.dataset.tipY = "down"), Object.assign(o.dataset, { locationId: n.id, mobNo: String(t), rank: r, isCulled: String(l), isLastone: s ? "true" : "false", isInteractive: p }), o } function Ck(n, e = !1) { return e ? Pk(n) : gI(n) } function Pk(n) { const e = D.cardTemplate; if (!e) return document.createElement("div"); const r = e.content.cloneNode(!0).querySelector(".mobcard-card"), s = n.rank; r.dataset.mobNo = String(n.No), r.dataset.rank = s; const i = r.querySelector(".mobcard-name"); i && (id(i, n.name), i.dataset.rank = s); const o = r.querySelector(".mobcard-memo-input"); o && (document.activeElement !== o && (o.value = n.memo_text || ""), o.dataset.mobNo = String(n.No), setTimeout(() => ld(o), 0)); const c = r.querySelector(".map-section"); return c && (n.rank !== z.F && n.rank !== "F" && n.mapImage ? (c.classList.remove("hidden"), EI(r, n)) : c.classList.add("hidden")), r.querySelectorAll(".moblist-report-btn").forEach(l => { const u = l; u.dataset.reportType = s === z.A ? "instant" : "modal", u.dataset.mobNo = String(n.No) }), Nk(r, n), kk(r, n), r } function gI(n) { const e = Cn("moblist-item-template"); if (!e) return document.createElement("div"); e.classList.add(`rank-${n.rank.toLowerCase()}`), e.dataset.mobNo = String(n.No), e.dataset.rank = n.rank; const t = e.querySelector(".moblist-rank-badge"); t && (t.textContent = n.rank, t.dataset.rank = n.rank); const r = e.querySelector(".moblist-name"); r && (id(r, n.name), r.dataset.rank = n.rank); const s = e.querySelector(".moblist-area"); s && (s.textContent = n.area || ""); const i = e.querySelector(".moblist-report-btn"); return i && (i.dataset.mobNo = String(n.No), i.dataset.reportType = n.rank === "A" ? "instant" : "modal"), II(e, n), e } function kk(n, e) { const t = Ji(e); od(n, e, t), ad(n, e, t), _I(n, e), cd(n, e) } function od(n, e, t = null) { const { labelStatus: r } = t || Ji(e), { elapsedPercent: s, status: i } = e.repopInfo || {}, o = _e(n, ".percent, .moblist-percent", "percent"); if (o) { let c = Math.max(0, Math.min(100, Math.floor(s || 0))); i === "MaxOver" && (c = 100), (r === "Next" || r === "Maintenance") && (c = 0); const l = String(c / 100); o.style.getPropertyValue("--prog-percent") !== l && o.style.setProperty("--prog-percent", l) } if (n.classList.contains("moblist-item") && e.repopInfo) { const c = !!e.repopInfo.isInConditionWindow && !e.repopInfo.isMaintenanceStop && !e.repopInfo.isBlockedByMaintenance; n.classList.contains("moblist-highlight-white") !== c && n.classList.toggle("moblist-highlight-white", c) } } function ad(n, e, t = null) { var R, k, N; const { status: r } = e.repopInfo || {}, s = t || Ji(e), { label: i, labelStatus: o, dhm: c, isSpecialCondition: l, isTimeOver: u, isTimedMob: d } = s, f = !!((R = e.repopInfo) != null && R.isBlockedByMaintenance || (k = e.repopInfo) != null && k.isMaintenanceStop || ((N = e.repopInfo) == null ? void 0 : N.status) === "Maintenance"), p = _e(n, ".moblist-time", "timeContainer"), y = _e(n, ".percent, .moblist-percent", "percent"); if (p && n.classList.contains("moblist-item")) { let V = _e(n, ".timer-inner-grid", "timerInner"); if (!V) { p.innerHTML = "", V = document.createElement("div"), V.className = "timer-inner-grid"; const B = document.createElement("span"); B.className = "timer-label timer-label-base"; const T = document.createElement("span"); T.className = "mobcard-timer", V.appendChild(B), V.appendChild(T), p.appendChild(V) } vk(_e(V, ".mobcard-timer", "timerNode"), c, l, u); const C = d && (o === "ConditionActive" || o === "NextCondition"), M = _e(V, ".timer-label-base", "timerLabel"), O = `timer-label timer-label-base ${C ? "status-" + o.toLowerCase() + " is-timed-badge" : ""} ${l ? "is-special" : ""}`; M.className !== O && (M.className = O); const H = C ? i : ""; M.textContent !== H && (M.textContent = H) } if (y) { const { elapsedPercent: V } = e.repopInfo || {}, C = Math.max(0, Math.min(100, V || 0)), M = r === "MaxOver" ? "100" : String(Math.floor(C)); y.textContent !== M && (y.textContent = M), y.dataset.digits = String(M.length), y.classList.toggle("max-over", r === "MaxOver"), y.classList.toggle("pct-0", (r === "Next" || C === 0) && r !== "MaxOver"); let O = "blue"; C >= 80 ? O = "orange" : C >= 60 ? O = "yellow" : C >= 30 && (O = "green"), y.dataset.pctTier !== O && (y.dataset.pctTier = O) } n.classList.toggle("is-pre-repop", r === "Next" || r === "Maintenance"), n.classList.toggle("maintenance-gray-out", f) } function _e(n, e, t) { if (n._cache || (n._cache = {}), n._cache[t]) return n._cache[t]; const r = n.querySelector(e); return r && (n._cache[t] = r), r } function _I(n, e) { var d; const { minRepop: t, maxRepop: r } = e.repopInfo || {}, s = _e(n, "[data-min-repop]", "minRepop"), i = _e(n, "[data-max-repop]", "maxRepop"), o = _e(n, "[data-next-possible]", "nextPossible"), c = _e(n, "[data-last-kill]", "lastKill"); s && Pr(s, Ro(Nl(t))), i && Pr(i, Ro(Nl(r))), o && e.repopInfo && (e.repopInfo.nextConditionSpawnDate ? (Pr(o, gk(kg(e.repopInfo.nextConditionSpawnDate))), o.classList.add("text-yellow"), o.classList.remove("text-secondary")) : (Pr(o, Ro(fI)), o.classList.remove("text-yellow"), o.classList.add("text-secondary"))), c && Pr(c, Ro(Nl(e.last_kill_time))), s == null || s.classList.toggle("is-empty", !t), i == null || i.classList.toggle("is-empty", !r), o == null || o.classList.toggle("is-empty", !((d = e.repopInfo) != null && d.nextConditionSpawnDate)), c == null || c.classList.toggle("is-empty", !e.last_kill_time); const l = _e(n, ".mobcard-memo-input", "memoInput"); if (l && (l.dataset.mobNo !== String(e.No) && (l.dataset.mobNo = String(e.No)), document.activeElement !== l)) { const f = e.memo_text || ""; l.value !== f && (l.value = f, ld(l)) } const u = _e(n, ".condition-text", "conditionText"); if (u) { const f = e.condition ? Ek(e.condition) : "特別な出現条件はありません。"; u.innerHTML !== f && (u.innerHTML = f); const p = n.classList.contains("mobcard-card");[u.closest(".mobcard-section"), _e(n, ".memo-section", "memoSection"), _e(n, ".map-section", "mapSection")].filter(Boolean).forEach(R => { p && e.condition ? R.classList.add("condition-section-neon") : R.classList.remove("condition-section-neon") }) } } function yI(n, e) { const t = _e(n, ".memo-icon-container", "memoIconContainer"); if (!t) return; const r = wk(e), s = (e.memo_text || "").trim(); if (!(t._lastShow === r && t._lastText === s)) if (t._lastShow = r, t._lastText = s, t.innerHTML = "", r) { t.classList.remove("hidden"); const i = Cn("memo-icon-template"); if (i) { const o = i.querySelector(".memo-tooltip"); o && (o.textContent = s), i.setAttribute("title", s), t.appendChild(i) } } else t.classList.add("hidden") } function cd(n, e) { const t = _e(n, ".moblist-count", "mobCount"); if (!t) return; const { countInfo: r } = pI(e); if (!r || e.rank === "F") { t.firstChild && (t.innerHTML = ""), t._lastCacheKey = ""; return } const s = `${r.type}-${r.value}`; if (t._lastCacheKey === s) return; t._lastCacheKey = s; const i = Cn("spawn-count-template"); if (i) { i.classList.add(r.type === "single" ? "is-single" : "is-multiple"), i.title = r.type === "single" ? `${r.value}番` : `残り${r.value}か所`; const o = i.querySelector(".count-num"); o && (o.textContent = String(r.value)), t.innerHTML = "", t.appendChild(i) } } function Nk(n, e) { const t = e.area || "--", r = e.Expansion || "--", s = e.rank || z.A; n.querySelectorAll(".mob-rank-badge, .mobcard-rank").forEach(i => { i.textContent = s, i.dataset.rank = s }), n.querySelectorAll(".detail-area").forEach(i => i.textContent = t), n.querySelectorAll(".detail-expansion").forEach(i => i.textContent = `| ${r}`) } function ld(n) { if (!n || n.tagName !== "TEXTAREA") return; const e = n; e.style.setProperty("--memo-h", e.scrollHeight + "px") } function EI(n, e) { const t = n.classList.contains("mobcard-card"), r = _e(n, ".map-container", "mapContainer"); if (!r) return; const s = _e(n, ".map-section", "mapSection"); if (e.rank === "F" || e.rank === z.F) { r.classList.add("hidden"), s && s.classList.add("hidden"); const c = _e(r, ".map-overlay", "mapOverlay"); c && (c.innerHTML = "", delete c._lastPointsHash); return } if (!e.mapImage) { r.classList.add("hidden"), s && s.classList.add("hidden"); return } const i = _e(r, ".mob-map-img", "mapImg"), o = _e(r, ".map-overlay", "mapOverlay"); if (o) { if (!t) { o.innerHTML !== "" && (o.innerHTML = "", delete o._lastPointsHash); return } if (i && e.mapImage && i.dataset.mobMap !== e.mapImage) { const c = e.mapImage; i.decoding !== "async" && (i.decoding = "async"), i.loading = "eager", i.classList.remove("is-loaded"), fi[c] ? r.style.setProperty("--map-ratio", fi[c]) : r.style.removeProperty("--map-ratio"), i.onload = () => { i.naturalWidth && i.naturalHeight && r.style.setProperty("--map-ratio", Pu(c, i.naturalWidth, i.naturalHeight)), i.classList.add("is-loaded") }, i.src = `./maps/${c}`, i.complete && i.naturalWidth && (r.style.setProperty("--map-ratio", Pu(c, i.naturalWidth, i.naturalHeight)), i.classList.add("is-loaded")), i.alt = `${e.area} Map`, i.dataset.mobMap = e.mapImage, r.classList.remove("hidden"), delete r.dataset.locationLoading } if (!r.classList.contains("hidden") && e.mapImage && e.locations) { const { spawnCullStatus: c, validSpawnPoints: l } = pI(e), u = ((l == null ? void 0 : l.length) || 0) === 1, d = _e(n, ".map-update-time", "mapUpdateTime"); if (d) { let N = 0; c && Object.values(c).forEach(V => { V.culled_at && V.culled_at.seconds && (N = Math.max(N, V.culled_at.seconds)), V.uncull_at && V.uncull_at.seconds && (N = Math.max(N, V.uncull_at.seconds)) }), Pr(d, N > 0 ? `<span class="map-update-label">更新：</span>${Oa(zl(N))}` : `<span class="map-update-label">更新：</span>${Oa("--/-- --:--")}`) } const f = J().lodestoneId || "", p = e.locations ?? [], y = new Set(l.map(N => N.id)), R = p.map(N => N.mob_ranks.some(C => C === z.S || C === z.A) && !y.has(N.id)), k = p.map((N, V) => { const C = c == null ? void 0 : c[N.id], M = !!f && String((C == null ? void 0 : C.reporter_id) ?? "") === f; return `${N.id}-${R[V]}-${M ? 1 : 0}` }).join("|") + `|${u}`; if (o._lastPointsHash !== k) { o.innerHTML = ""; const N = document.createDocumentFragment(); p.forEach((V, C) => { var H; const M = u && V.id === ((H = l[0]) == null ? void 0 : H.id), O = Rk(V, c, e.No, V.mob_ranks.includes("B2") ? "B2" : V.mob_ranks.includes("B1") ? "B1" : V.mob_ranks[0], M, R[C]); O && N.appendChild(O) }), o.appendChild(N), o._lastPointsHash = k } } } } function II(n, e) { const t = Ji(e); od(n, e, t), ad(n, e, t), cd(n, e), yI(n, e) } function Zi(n) { let e = n; const t = new Set; return { get: () => e, set: r => { Object.is(e, r) || (e = r, t.forEach(s => s(e))) }, notify: () => { t.forEach(r => r(e)) }, subscribe: r => (t.add(r), () => { t.delete(r) }) } } function Is() { const n = new Set; return { emit: e => { n.forEach(t => t(e)) }, on: e => (n.add(e), () => { n.delete(e) }) } } const ud = Zi(null), TI = Zi(null), wI = Zi(typeof localStorage < "u" && localStorage.getItem("huntNotificationEnabled") === "true"), Ts = Zi(0), qt = Zi(0), hd = Is(), vI = Is(), SI = Is(), Jo = Is(), Zo = Is(), kc = Is(); async function AI(n) { const e = J().mobsMap.get(String(n)); if (!e) return; const t = new Date(Ve()), r = new Date(t.getTime() - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); D.reportForm && (D.reportForm.dataset.mobNo = String(n)), D.modalMobName && id(D.modalMobName, e.name), D.modalTimeInput && (D.modalTimeInput.value = r), D.reportModal && D.reportModal.classList.remove("hidden") } function Dr() { D.reportModal && D.reportModal.classList.add("hidden"), D.modalTimeInput && (D.modalTimeInput.value = ""), D.modalStatus && (D.modalStatus.textContent = ""), D.modalForceSubmit && (D.modalForceSubmit.checked = !1) } let dd = ""; function Nc() { if (!sN()) { kc.emit({ message: "認証を確認しています。少し待ってからやり直してください。", type: "info" }); return } dd = "", D.authVCode && (D.authVCode.textContent = "取得中..."), D.authStatus && (D.authStatus.textContent = "", D.authStatus.classList.remove("text-error", "text-success")), D.authModal && D.authModal.classList.remove("hidden"), Mk() } async function Mk() { const n = await Gk(); n ? (dd = n, D.authVCode && (D.authVCode.textContent = n)) : D.authStatus && (D.authStatus.textContent = "認証コードを取得できませんでした。ページを再読み込みしてください。", D.authStatus.classList.add("text-error")) } function Co() { D.authModal && D.authModal.classList.add("hidden") } function Dk() { document.querySelectorAll(".modal-content-base").forEach(t => { t.querySelector(".ff-corner") || ["tl", "tr", "bl", "br"].forEach(r => { const s = document.createElement("i"); s.className = `ff-corner ${r}`, t.appendChild(s) }) }), D.cancelReportBtn && D.cancelReportBtn.addEventListener("click", Dr); const n = document.getElementById("report-close"); if (n && n.addEventListener("click", Dr), D.reportModal && D.reportModal.addEventListener("click", t => { t.target === D.reportModal && Dr() }), D.modalTimeInput) { const t = D.modalTimeInput; t.setAttribute("lang", "en"), t.setAttribute("inputmode", "numeric"), t.setAttribute("autocomplete", "off"), t.addEventListener("keydown", r => { if (!(r.ctrlKey || r.metaKey || r.altKey)) { if (r.isComposing || r.key === "Process") { r.preventDefault(); return } r.key.length === 1 && !/^[0-9]$/.test(r.key) && r.preventDefault() } }), t.addEventListener("beforeinput", r => { (r.inputType === "insertText" || r.inputType === "insertCompositionText") && r.data && /[^0-9]/.test(r.data) && r.preventDefault() }), t.addEventListener("paste", r => { var c; const s = ((c = r.clipboardData) == null ? void 0 : c.getData("text")) || ""; if (!s) return; const o = s.replace(/[０-９]/g, l => String.fromCharCode(l.charCodeAt(0) - 65248)).replace(/[／]/g, "-").replace(/[：]/g, ":").trim().match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})[ T](\d{1,2}):(\d{2})/); if (o) { r.preventDefault(); const [l, u, d, f, p, y] = o, R = `${u}-${d.padStart(2, "0")}-${f.padStart(2, "0")}T${p.padStart(2, "0")}:${y.padStart(2, "0")}`; t.value = R } }) } D.authCancelBtn && D.authCancelBtn.addEventListener("click", Co); const e = document.getElementById("auth-close"); e && e.addEventListener("click", Co), D.authCopyCodeBtn && D.authCopyCodeBtn.addEventListener("click", async () => { try { await navigator.clipboard.writeText(dd) } catch (r) { Pe(r, "コードのコピー失敗", !1); return } const t = D.authCopyCodeBtn.textContent; D.authCopyCodeBtn.textContent = "Done!", setTimeout(() => { D.authCopyCodeBtn && (D.authCopyCodeBtn.textContent = t) }, 2e3) }), D.authVerifyBtn && D.authVerifyBtn.addEventListener("click", async () => { if (!D.authLodestoneId || !D.authStatus || !D.authVerifyBtn) return; const t = D.authLodestoneId.value.trim(), r = nN(t); if (D.authStatus.classList.remove("text-error", "text-success"), !r) { D.authStatus.textContent = "正しいロードストーンのIDまたはURLを入力してください。", D.authStatus.classList.add("text-error"); return } D.authStatus.textContent = "検証中...", D.authStatus.classList.add("text-success"), D.authVerifyBtn.disabled = !0; try { const s = await Xk(r); if (D.authStatus.classList.remove("text-error", "text-success"), s.success && s.characterName) D.authStatus.textContent = `検証成功！ようこそ、${s.characterName}さん。`, D.authStatus.classList.add("text-success"), Nu(r), Du(!0), Mu(s.characterName), setTimeout(() => { Co(), D.authVerifyBtn && (D.authVerifyBtn.disabled = !1) }, 1500); else { const i = s.error || "検証に失敗しました"; D.authStatus.textContent = i, D.authStatus.classList.add("text-error"), console.error("認証失敗:", i), D.authVerifyBtn.disabled = !1 } } catch (s) { Pe(s, "認証プロセス異常"), D.authVerifyBtn.disabled = !1 } }), document.addEventListener("keydown", t => { t.key === "Escape" && (D.reportModal && !D.reportModal.classList.contains("hidden") && Dr(), D.authModal && !D.authModal.classList.contains("hidden") && Co()) }) } function xk(n) { const e = Math.floor(n / 10) % 10; return e <= 2 ? "S" : e <= 5 ? "A" : "F" } const Lk = { apiKey: "AIzaSyBikwjGsjL_PVFhx3Vj-OeJCocKA_hQOgU", authDomain: "the-hunt-ifrit.firebaseapp.com", projectId: "the-hunt-ifrit", storageBucket: "the-hunt-ifrit.firebasestorage.app", messagingSenderId: "285578581189", appId: "1:285578581189:web:4d9826ee3f988a7519ccac" }, fd = Ug(Lk), lr = hR(fd, { localCache: PR({ tabManager: DR() }) }), un = l0(fd); (location.hostname === "localhost" || location.hostname === "127.0.0.1") && (self.FIREBASE_APPCHECK_DEBUG_TOKEN = !0); const Vk = hk(fd, { provider: new sd("6LeFtbYsAAAAAJETFxeUWd2IOe92slrZcYcZFHeT"), isTokenAutoRefreshEnabled: !0 }); let Po = null, ku = null; async function bI() { return ku = null, new Promise(n => { let e = !1, t = null; const r = i => { e || (e = !0, t && clearTimeout(t), s(), n(i)) }, s = JC(un, i => { i ? r(i.uid) : (Po || (Po = zC(un).then(o => { var c; return ((c = o.user) == null ? void 0 : c.uid) ?? null }).catch(o => { const c = String((o == null ? void 0 : o.code) || ""); return c.includes("permission-denied") || c.includes("operation-not-allowed") ? (ku = c, console.warn("Anonymous sign-in rejected:", c)) : console.warn("Anonymous sign-in failed:", o), null }).finally(() => { Po = null })), Po.then(o => { !o && !e && r(null) })) }); t = setTimeout(() => r(un.currentUser ? un.currentUser.uid : null), Ie.AUTH_TIMEOUT) }) } async function Ok(n) { const e = un.currentUser; if (!e || e.uid !== n) throw new Error("ログイン中のユーザーが一致しません"); const r = (await e.getIdTokenResult()).claims; return r.verified === !0 && r.lid ? { lodestone_id: String(r.lid), character_name: r.cname ? String(r.cname) : "" } : null } function Mc(n) { let e = !1, t = 0, r = null, s = null; const i = 8, o = () => { e || (s = n(() => { t = 0 }, c => { if (s) { try { s() } catch { } s = null } if (e) return; if (t++, t > i) { Pe(c, "サーバー接続に失敗しました。ページを再読み込みしてください", !0); return } const l = (c == null ? void 0 : c.code) === "resource-exhausted" ? 6e4 : 1e3, u = Math.min(3e5, l * 2 ** (t - 1)) * (.5 + Math.random()); r = setTimeout(o, u) })) }; return o(), () => { e = !0, clearTimeout(r), s && s() } } const It = { status: !1, memo: !1, maintenance: !1, locations: !1 }; function Fk() { return It.status && It.maintenance } function Bk() { return It.status && It.memo && It.maintenance && It.locations } function Uk(n) { const e = ["s_latest", "a_latest", "f_latest"], t = {}, r = new Set, s = new Set, i = e.map(o => Mc((c, l) => Tc(ys(lr, "mob_status", o), { includeMetadataChanges: !0 }, u => { var f; c(), r.add(o), (f = u.metadata) != null && f.fromCache || s.add(o), s.size === e.length && (It.status = !0); const d = u.data(); d && (t[o] = d), n(t, r.size === e.length) }, l))); return () => i.forEach(o => o()) } function $k(n) { const e = ys(lr, "shared_data", "memo"); return Mc((t, r) => Tc(e, { includeMetadataChanges: !0 }, s => { var i; t(), (i = s.metadata) != null && i.fromCache || (It.memo = !0), n(s.data() || {}) }, r)) } function qk(n) { const e = ys(lr, "shared_data", "maintenance"); return Mc((t, r) => Tc(e, { includeMetadataChanges: !0 }, s => { var i; t(), (i = s.metadata) != null && i.fromCache || (It.maintenance = !0), n(s.data() || null) }, s => { n(null), r(s) })) } function Hk(n) { const e = {}; return Mc((t, r) => { for (const s of Object.keys(e)) delete e[s]; return Tc(uR(lr, "mob_locations"), { includeMetadataChanges: !0 }, s => { var i; t(), (i = s.metadata) != null && i.fromCache || (It.locations = !0), s.docChanges().forEach(o => { o.type === "removed" ? delete e[o.doc.id] : e[o.doc.id] = jk(o.doc.data()) }), n({ ...e }) }, r) }) } function jk(n) { const e = {}; for (const [t, r] of Object.entries(n)) if (t.startsWith("points.")) { const [, s, i] = t.split("."); e[s] || (e[s] = {}), e[s][i] = r } else if (t === "points" && typeof r == "object" && r !== null) for (const [s, i] of Object.entries(r)) e[s] || (e[s] = {}), Object.assign(e[s], i); return e } function md() { const { isVerified: n, lodestoneId: e, userId: t, mobs: r } = J(); return !n || !e || !t ? null : { lodestoneId: e, userId: t, mobs: r } } const RI = async (n, e) => {
  const t = md(); if (!t) return { success: !1, error: "認証エラー" }; const { lodestoneId: r, mobs: s } = t, i = s.find(f => f.No === n); if (!i) return { success: !1, error: "Mobデータが見つかりません" }; let o; e ? (o = new Date(e), isNaN(o.getTime()) && (o = new Date(Ve()))) : o = new Date(Ve()); const c = D.modalStatus, l = D.modalForceSubmit, u = l ? l.checked : !1, d = Ve(); if (o.getTime() > d + Ie.REPORT_FUTURE_THRESHOLD) return c && (c.textContent = "現在時刻より10分以上未来の時刻は報告できません。", c.classList.add("text-error")), { success: !1, error: "現在時刻より10分以上未来の時刻は報告できません。" }; if (!u && i.last_kill_time) {
    let f = J().maintenance; f && f.maintenance && (f = f.maintenance); const { minRepop: p } = Ng(i, i.last_kill_time || 0, f, d / 1e3), R = p * 1e3 - Ie.REPORT_EARLY_THRESHOLD; if (o.getTime() < R) {
      const N = new Date(R).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }); return c && (c.textContent = `まだ湧き時間になっていません。
最短でも ${N} 以降である必要があります。
(強制送信する場合はチェックを入れてください)`, c.classList.add("text-error", "whitespace-pre-wrap")), { success: !1, error: `最短でも ${N} 以降の時刻で報告してください。` }
    }
  } Dr(); try { const f = xk(i.No); let p = "s_latest"; f === "A" ? p = "a_latest" : f === "F" && (p = "f_latest"); const y = ys(lr, "mob_status", p), R = i.last_kill_time || 0, k = R > 0 ? se.fromMillis(R * 1e3) : null, N = { [n]: { last_kill_time: se.fromDate(o), prev_kill_time: k, reporter_id: r } }; return await Ra(y, N, { merge: !0 }), { success: !0 } } catch (f) { return Pe(f, "報告送信失敗"), { success: !1, error: f.message || "通信失敗", code: f.code || (f.message.includes("permission") ? "permission-denied" : "unknown") } }
}, Wk = async (n, e) => { const t = md(); if (!t) return { success: !1, error: "認証エラー" }; const { lodestoneId: r, mobs: s } = t; if (!s.find(c => c.No === n)) return { success: !1, error: "Mobデータエラー" }; const o = e ? e.replace(/[\r\n]/g, "").trim() : ""; if (o && o.length > Ie.MEMO_MAX_LENGTH) return { success: !1, error: "メモは30文字以内で入力してください" }; try { const c = ys(lr, "shared_data", "memo"); if (!o) return await Ra(c, { [n]: [] }, { merge: !0 }), { success: !0 }; const l = { memo_text: o, created_at: se.fromMillis(Ve()), reporter_id: r }; return await Ra(c, { [n]: [l] }, { merge: !0 }), { success: !0 } } catch (c) { return Pe(c, "メモ保存失敗"), { success: !1, error: c.message || "通信または認証に失敗しました。" } } }, zk = async (n, e, t, r) => { const s = md(); if (!s) return { success: !1 }; const { lodestoneId: i } = s; if (!e) return { success: !1 }; try { const o = n % 10, c = ys(lr, "mob_locations", `${e}_${o}`), d = { [`points.${t}.${r ? "culled_at" : "uncull_at"}`]: se.fromMillis(Ve()), [`points.${t}.reporter_id`]: i }; return await Ra(c, d, { merge: !0 }), { success: !0 } } catch (o) { return Pe(o, "スポーン状態更新失敗", !1), { success: !1 } } }, Kk = wg; async function CI(n, e = {}) { let t = un.currentUser; if (t || (await bI(), t = un.currentUser), !t) throw new Error("Firebase Auth user could not be initialized."); const [r, s] = await Promise.all([t.getIdToken(), fk(Vk, !1).catch(o => (console.warn("App Check token unavailable:", o), null))]), i = { ...e.headers, Authorization: `Bearer ${r}` }; return s && (i["X-Firebase-AppCheck"] = s.token), fetch(`${Kk}${n}`, { ...e, headers: i }) } async function Gk() { try { const n = await CI("code"); if (!n.ok) return null; const e = await n.json(); return typeof (e == null ? void 0 : e.code) == "string" ? e.code : null } catch (n) { return Pe(n, "認証コード取得失敗", !1), null } } const Qk = { invalid_id: "ロードストーンのIDが正しくありません。", unauthorized: "認証エラーが発生しました。ページを再読み込みして試してください。", forbidden: "アクセスが拒否されました。", region: "アクセスが拒否されました。日本国外からのアクセス、またはプロキシ利用は制限されています。", appcheck: "アプリの正当性を確認できませんでした。ページを再読み込みして試してください。", not_found: "キャラクターが見つかりませんでした。", code_not_found: "検証コードが自己紹介文に見つかりませんでした。保存から反映まで最大5分程度かかる場合があります。また、言語設定が日本語(JP)であることを確認してください。", rate_limited: "試行回数が多すぎます。しばらく待ってからやり直してください。", upstream: "ロードストーンに接続できませんでした。しばらくしてからやり直してください。", parse_failed: "ロードストーンのページを解析できませんでした。管理者に連絡してください。", claims_failed: "認証情報の登録に失敗しました。しばらくしてからやり直してください。", server_config: "サーバーの設定に問題があります。管理者に連絡してください。" }; async function Xk(n) { try { const e = await CI("verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lodestoneId: n }) }); let t = null; try { t = await e.json() } catch { } if (e.ok && (t != null && t.success)) { const s = un.currentUser; if (!s) throw new Error("Firebase Auth user is missing."); return await s.getIdToken(!0), (await s.getIdTokenResult()).claims.verified !== !0 ? { success: !1, error: "認証情報の反映に失敗しました。ページを再読み込みして試してください。" } : { success: !0, characterName: t.characterName } } return { success: !1, error: Qk[t == null ? void 0 : t.reason] || `認証に失敗しました。(${e.status})` } } catch (e) { return Pe(e, "Lodestone認証失敗"), { success: !1, error: `認証に失敗しました。(${e.message || "Unknown Error"})` } } } const Dc = { 1: "新生", 2: "蒼天", 3: "紅蓮", 4: "漆黒", 5: "暁月", 6: "黄金" }, z = { S: "S", A: "A", F: "F", ALL: "ALL", S_RANK: "S rank", A_RANK: "A rank", FATE: "FATE", FATE_FULL: "F.A.T.E." }, Yk = "./json/mob_data.json", Jk = "./json/mob_locations.json", Zk = "./json/mob_aliases.json", eN = "./json/maintenance.json"; let mi = new Map; const Ie = { CONNECTION_NOTICE_MS: 3e3, LOADING_FORCE_END_MS: 5e3, TIER_B_UPDATE_INTERVAL: 6e4, TOAST_DURATION: 4e3, CLICK_THRESHOLD: 1e3, DEBOUNCE_DELAY: 100, BREAKPOINT_PC: 1024, NOTIFICATION_OFFSET_MS: 12e4, MAINTENANCE_SHOW_BEFORE_MS: 6048e5, MAINTENANCE_SHOW_AFTER_MS: 3456e5, MAP_ZOOM_SCALE: 2, AUTH_TIMEOUT: 5e3, REPORT_FUTURE_THRESHOLD: 6e5, REPORT_EARLY_THRESHOLD: 3e5, MEMO_MAX_LENGTH: 30, FIRESTORE_LOAD_TIMEOUT: 8e3 }, Bp = { Maintenance: "停止", MaxOver: "超過", ConditionActive: "‼️", PopWindow: "残り", Next: { S: "次回", others: "残り" }, NextCondition: "⏳", Unknown: "未定" }, D = { pcLeftList: document.getElementById("moblist-container"), pcRightDetail: document.getElementById("mobcard-detail"), reportModal: document.getElementById("report-modal"), reportForm: document.getElementById("report-form"), modalMobName: document.getElementById("modal-mob-name"), modalStatus: document.getElementById("modal-status"), modalTimeInput: document.getElementById("report-datetime"), modalForceSubmit: document.getElementById("report-force-submit"), authModal: document.getElementById("auth-modal"), authVCode: document.getElementById("auth-v-code"), authStatus: document.getElementById("auth-modal-status"), authLodestoneId: document.getElementById("auth-lodestone-id"), loadingOverlay: document.getElementById("loading-overlay"), appNav: document.getElementById("appnav"), manualModal: document.getElementById("manual-modal"), readmeContainer: document.getElementById("readme-container"), body: document.body, filterAccordion: document.getElementById("sidebar-filter-accordion"), cardTemplate: document.getElementById("mobcard-card-template"), globalMagnifier: document.getElementById("global-magnifier"), authCopyCodeBtn: document.getElementById("auth-copy-code"), authVerifyBtn: document.getElementById("auth-verify"), closeManualModalBtn: document.getElementById("close-manual-modal"), notificationToggle: document.getElementById("appnav-notification-toggle"), notifyPopup: document.querySelector(".js-notify-popup"), volumeSlider: document.getElementById("notify-volume-slider"), cancelReportBtn: document.getElementById("cancel-report"), authCancelBtn: document.getElementById("auth-cancel") }; function tN(n, e) { const t = Bp[n] || Bp.Unknown; return typeof t == "object" ? e === "S" ? t.S : t.others : t } function PI(n, e = null) { if (!n) return e; try { return JSON.parse(n) } catch { return e } } function nN(n) { if (!n) return null; const e = n.trim(), t = e.match(/character\/(\d+)/), r = t ? t[1] : e.match(/^\d+$/) ? e : null; return !r || r.length > 20 ? null : r } function Pe(n, e = "エラーが発生しました", t = !0) { const r = n.message || String(n); console.error(`[${e}]`, n), t && kc.emit({ message: `${e}: ${r}`, type: "error" }) } ["user_uuid", "lodestone_id", "character_name", "is_verified"].forEach(n => localStorage.removeItem(n)); const F = { userId: null, lodestoneId: null, characterName: null, isVerified: !1, mobs: [], maintenance: null, initialLoadComplete: !1, filter: (() => { const n = localStorage.getItem("huntFilterState"), e = PI(n, null), t = Array.from(new Set(Object.values(Dc))), r = [z.S, z.A, z.F]; if (!e) return { rank: z.ALL, clickStep: 2, areaSets: { S: new Set(t), A: new Set(t), F: new Set(t), ALL: new Set(t) }, allRankSet: new Set(r) }; const s = e.clickStep !== void 0 ? e.clickStep : 2, i = e.areaSets, c = !i || (!i.S || i.S.length === 0) && (!i.A || i.A.length === 0) && (!i.F || i.F.length === 0) ? { S: new Set(t), A: new Set(t), F: new Set(t), ALL: new Set(t) } : { S: new Set(Array.isArray(i == null ? void 0 : i.S) ? i.S : t), A: new Set(Array.isArray(i == null ? void 0 : i.A) ? i.A : t), F: new Set(Array.isArray(i == null ? void 0 : i.F) ? i.F : t), ALL: new Set(Array.isArray(i == null ? void 0 : i.ALL) ? i.ALL : t) }, l = new Set(Array.isArray(e.allRankSet) && e.allRankSet.length > 0 ? e.allRankSet : r); return { rank: e.rank || z.ALL, clickStep: s, areaSets: c, allRankSet: l } })(), openMobCardNo: null, notificationEnabled: localStorage.getItem("huntNotificationEnabled") === "true", notificationVolume: parseInt(localStorage.getItem("huntNotificationVolume") ?? "80", 10), pendingStatusMap: null, pendingMaintenanceData: null, pendingLocationsMap: null, pendingMemoData: null, _filterVersion: 0, sMobMap: new Map, mobsMap: new Map, hasUnreadTelop: !1, mobLocations: {} }; function J() { return F } function rN(n) { F.userId = n } function Nu(n) { F.lodestoneId = n } function Mu(n) { F.characterName = n, TI.set(n) } function Du(n) { F.isVerified = n } let kI = !1; function sN() { return kI } function Ml(n) { kI = n } function iN(n) { F.mobs = n, F.mobsMap.clear(), n.forEach(e => F.mobsMap.set(String(e.No), e)), oN() } function oN() { F.sMobMap.clear(), F.mobs.forEach(n => { if (n.rank === "S") { const e = n.No % 10; F.sMobMap.set(`${n.area}_${e}`, n) } }) } function Fa(n) { F.filter = { ...F.filter, ...n }, F._filterVersion++; const e = { ...F.filter, areaSets: Object.keys(F.filter.areaSets).reduce((t, r) => { const s = F.filter.areaSets[r]; return t[r] = s instanceof Set ? Array.from(s) : s, t }, {}), allRankSet: Array.from(F.filter.allRankSet || []) }; localStorage.setItem("huntFilterState", JSON.stringify(e)), Ts.set(F._filterVersion) } function cs(n) { F.openMobCardNo = n } function aN(n) { F.notificationEnabled = n, localStorage.setItem("huntNotificationEnabled", n ? "true" : "false"), wI.set(n) } function cN(n) { F.notificationVolume = Math.max(0, Math.min(100, n)), localStorage.setItem("huntNotificationVolume", String(F.notificationVolume)) } const NI = "huntLastSeenTelopMessage"; function pi(n) { const e = n || ""; if (e.trim() === "") { F.hasUnreadTelop = !1; return } const t = localStorage.getItem(NI) || ""; F.hasUnreadTelop = e !== t } function lN() { const n = F.maintenance && F.maintenance.message ? F.maintenance.message : ""; localStorage.setItem(NI, n), F.hasUnreadTelop = !1, ud.notify() } const qn = new Map; function pd(n, e) { qn.has(n) && (clearTimeout(qn.get(n)), qn.delete(n)); const t = e.nextBoundarySec; if (!t || t === 1 / 0) return; const r = Ve() / 1e3, s = (t - r) * 1e3; if (s <= 0 || s > 7 * 24 * 3600 * 1e3) return; const i = setTimeout(() => { qn.delete(n); const o = F.mobsMap.get(String(n)); o && xI(o, F.maintenance, { forceRecalc: !0 }) }, s); qn.set(n, i) } function MI(n) { var i; const e = F.filter, t = n.rank.startsWith("B") ? z.A : n.rank, r = n.Expansion || ""; if (e.rank === z.ALL) { if (e.allRankSet && e.allRankSet.size < 3 && !e.allRankSet.has(t)) return !1 } else { const o = e.rank === z.S_RANK || e.rank === z.S ? z.S : e.rank === z.A_RANK || e.rank === z.A ? z.A : e.rank === z.FATE || e.rank === z.FATE_FULL || e.rank === z.F ? z.F : e.rank; if (t !== o) return !1 } const s = (i = e.areaSets) == null ? void 0 : i[t]; return !s || s.size === 0 ? !1 : s.has(r) } let gi = 0; const xc = new WeakMap; let jn = null; function uN() { jn !== null && ("cancelIdleCallback" in window ? window.cancelIdleCallback(jn) : clearTimeout(jn), jn = null) } function xu(n, e, t) { n.repopInfo = ec(n, e), xc.set(n, t), pd(n.No, n.repopInfo) } function hN() { const n = gi, e = F.maintenance; for (const t of F.mobs) (!t.repopInfo || xc.get(t) !== n) && MI(t) && xu(t, e, n) } function DI(n, e) { uN(); const t = ++gi, r = []; for (const o of n) MI(o) ? xu(o, e, t) : r.push(o); if (r.length === 0) return; const s = o => { if (jn = null, t !== gi) return; let c = 0; for (; r.length > 0;) { if (o ? o.timeRemaining() < 2 : c >= 15) { i(); return } const l = r.shift(); xc.get(l) !== t && xu(l, e, t), c++ } }, i = () => { t !== gi || r.length === 0 || ("requestIdleCallback" in window ? jn = window.requestIdleCallback(s, { timeout: 500 }) : jn = setTimeout(() => s(), 16)) }; i() } function xI(n, e, t = {}) { try { n.repopInfo = ec(n, e, t), xc.set(n, gi), pd(n.No, n.repopInfo), SI.emit({ mobNo: n.No, mob: n }) } catch (r) { Pe(r, `時間計算失敗 (Mob ${n.No})`, !1) } } const Up = new Map, dN = 15e3; function fN(n, e) { const t = n.repopInfo; if (!t || t.status === "Maintenance" || t.status === "MaxOver") return; const r = t.nextBoundarySec || t.maxRepop || 0; if (!r || r > e) return; const s = Date.now(); s - (Up.get(n.No) || 0) < dN || (Up.set(n.No, s), xI(n, F.maintenance, { forceRecalc: !0 })) } function mN(n, e) { return Object.entries(n.mobs).map(([t, r]) => { const s = r.a, i = e == null ? void 0 : e[s], o = { ...r, No: parseInt(t, 10), rank: r.r, name: r.n, area: s, repopSeconds: r.min, maxRepopSeconds: r.max, condition: r.cond || "", Expansion: Dc[Math.floor(parseInt(t, 10) / 1e4)] || "Unknown", ExpansionId: Math.floor(parseInt(t, 10) / 1e4), mapImage: (i == null ? void 0 : i.mapImage) || "", locations: (i == null ? void 0 : i.locations) || [], last_kill_time: 0, prev_kill_time: 0, spawn_cull_status: {}, memo_text: "", memo_updated_at: 0 }; return delete o.r, delete o.n, delete o.a, delete o.min, delete o.max, delete o.cond, o }) } async function Dl() { var n; try { const e = await fetch(eN); if (!e.ok) throw new Error("Maintenance data failed to load."); const t = await e.json(); return F.maintenance = t && t.maintenance ? t.maintenance : t, pi((n = F.maintenance) == null ? void 0 : n.message), F.maintenance } catch (e) { return Pe(e, "メンテ情報読み込み失敗", !1), null } } function Lu(n, e) { const t = new AbortController, r = setTimeout(() => t.abort(), e); return fetch(n, { signal: t.signal }).finally(() => clearTimeout(r)) } let ea = !1, Vu = null; function pN(n) { if (n && (Vu = n, ea = !0, F.mobs.length !== 0)) { for (const e of F.mobs) { const t = n[e.area]; t && (e.mapImage = t.mapImage || "", e.locations = t.locations || []) } qt.set(qt.get() + 1) } } async function Ou(n = 0) { const e = Math.min(4e3 * (n + 1), 2e4); try { const [t, r] = await Promise.all([ea ? Promise.resolve(null) : Lu(Jk, e).catch(() => null), mi.size > 0 ? Promise.resolve(null) : Lu(Zk, e).catch(() => null)]); if (r && r.ok) try { const s = await r.json(); mi = new Map(Object.entries(s).filter(([i]) => !i.startsWith("_")).map(([i, o]) => [i, o])) } catch { } if (!ea) if (t && t.ok) { const s = await t.json(); pN(s) } else n < 3 ? setTimeout(() => void Ou(n + 1), 1e3 * (n + 1)) : Pe(new Error("Location data failed to load."), "位置データ読み込み失敗", !1) } catch { !ea && n < 3 && setTimeout(() => void Ou(n + 1), 1e3 * (n + 1)) } } async function gN(n = 0) {
  const e = Math.min(4e3 * (n + 1), 2e4); let t; n === 0 && Ou(0); try { const r = await Lu(Yk, e); if (!r.ok) throw new Error("Mob data failed to load."); t = await r.json() } catch (r) {
    return Pe(r, "基礎データ読み込み失敗", !1), location.protocol === "file:" ? (console.error("データの読み込みに失敗しました。"), vI.emit(`基礎データの読み込みに失敗しました。
アプリをファイルから直接開いている場合は、VS CodeのLive Serverなどを使って開いてください。`), "fatal") : "retry"
  } try { const r = mN(t, Vu); iN(r), Vu && qt.set(qt.get() + 1), F.mobs.length > 0 && _N() } catch (r) { return Pe(r, "基礎データの反映失敗", !1), F.mobs.length > 0 ? "ok" : "retry" } return "ok"
} const Me = { status: !1, location: !1, memo: !1, maintenance: !1 }; let Fu = !1, Bu = !1, $r = null, tn = []; function _N() { const n = F.mobs; if (Fu && (F.pendingMaintenanceData && (F.maintenance = F.pendingMaintenanceData, pi(F.pendingMaintenanceData.message)), Me.maintenance = !0, Fu = !1), F.pendingStatusMap) { const e = new Map; Object.values(F.pendingStatusMap).forEach(t => { Object.entries(t).forEach(([r, s]) => { var o, c; const i = parseInt(r, 10); e.set(i, { last_kill_time: ((o = s.last_kill_time) == null ? void 0 : o.seconds) || 0, prev_kill_time: ((c = s.prev_kill_time) == null ? void 0 : c.seconds) || 0 }) }) }), n.forEach(t => { const r = e.get(t.No); r && (t.last_kill_time = r.last_kill_time, t.prev_kill_time = r.prev_kill_time) }), Bu && (Me.status = !0, Bu = !1), F.pendingStatusMap = null } if (F.pendingLocationsMap && (F.mobLocations = F.pendingLocationsMap, n.forEach(e => { const t = e.No % 10, r = `${e.area}_${t}`, s = F.pendingLocationsMap[r]; e.spawn_cull_status = s || {} }), Me.location = !0, F.pendingLocationsMap = null), F.pendingMemoData) { const e = F.pendingMemoData; n.forEach(t => { var i; const s = (e[t.No] || [])[0]; s ? (t.memo_text = s.memo_text, t.memo_updated_at = ((i = s.created_at) == null ? void 0 : i.seconds) || 0) : t.memo_text = "" }), Me.memo = !0, F.pendingMemoData = null } kr() } function kr() { if (!(F.mobs.length === 0 || F.initialLoadComplete) && Me.status && Me.maintenance) { F.initialLoadComplete = !0, $r && (clearTimeout($r), $r = null); const n = F.mobs, e = F.maintenance; DI(n, e), hd.emit() } } const $p = new Map; function yN(n) { var t, r; let e = ""; for (const s in n) { const i = n[s]; e += `${s}:${((t = i == null ? void 0 : i.culled_at) == null ? void 0 : t.seconds) || 0},${((r = i == null ? void 0 : i.uncull_at) == null ? void 0 : r.seconds) || 0},${(i == null ? void 0 : i.reporter_id) || ""};` } return e } function LI(n = {}) { const { resume: e = !1 } = n; tn.forEach(o => o && o()), tn = [], e || (qn.forEach(o => clearTimeout(o)), qn.clear(), F.initialLoadComplete = !1, Me.status = !1, Me.location = !1, Me.memo = !1, Me.maintenance = !1, $r && clearTimeout($r), $r = setTimeout(() => { F.initialLoadComplete || (console.warn("Firestore initial load timed out. Forcing completion with available data."), Me.status || (Me.status = !0), Me.maintenance || (Me.maintenance = !0, F.maintenance || Dl().then(o => { o && (F.maintenance = o) })), kr()) }, Ie.FIRESTORE_LOAD_TIMEOUT)); const t = Uk((o, c) => { if (F.mobs.length === 0) { F.pendingStatusMap = o, Bu = c; return } const l = F.mobsMap; let u = !1; const d = new Set; Object.values(o).forEach(f => { Object.entries(f).forEach(([p, y]) => { var V, C; const R = l.get(p); if (!R) return; const k = ((V = y.last_kill_time) == null ? void 0 : V.seconds) || 0, N = ((C = y.prev_kill_time) == null ? void 0 : C.seconds) || 0; (R.last_kill_time !== k || R.prev_kill_time !== N) && (R.last_kill_time = k, R.prev_kill_time = N, F.initialLoadComplete && (R.repopInfo = ec(R, F.maintenance, { forceRecalc: !0 }), pd(R.No, R.repopInfo)), u = !0, d.add(parseInt(p, 10))) }) }), F.initialLoadComplete || c && (Me.status = !0, kr()), u && F.initialLoadComplete && (Jo.emit({ mobNos: Array.from(d), updateType: "status" }), Zo.emit()) }); tn.push(t); const r = qk(async o => { const c = o && o.maintenance ? o.maintenance : o; if (F.mobs.length === 0) { if (Fu = !0, F.pendingMaintenanceData = c, !c) { const l = await Dl(); l && (F.pendingMaintenanceData = l) } return } if (F.initialLoadComplete) { if (!c) return; F.maintenance = c, pi(c.message); const l = F.mobs; DI(l, c), Ts.notify(), Zo.emit(), ud.set(c) } else { if (c) F.maintenance = c, pi(c.message); else { const l = await Dl(); l && (F.maintenance = l, pi(l.message)) } Me.maintenance = !0, kr() } }); tn.push(r); const s = Hk(o => { if (F.mobs.length === 0) { F.pendingLocationsMap = o; return } F.mobLocations = o; const c = [], l = new Set; for (const d of Object.keys(o)) { const f = yN(o[d]); $p.get(d) !== f && ($p.set(d, f), l.add(d)) } const u = new Set(Object.keys(o).map(d => d.split("_")[0])); F.mobs.forEach(d => { if (u.has(d.area)) { const f = d.No % 10, p = `${d.area}_${f}`, y = o[p]; y && (d.spawn_cull_status = y, F.initialLoadComplete && l.has(p) && c.push(d.No)) } }), F.initialLoadComplete ? l.size > 0 && (c.length > 0 && Jo.emit({ mobNos: c, updateType: "location" }), qt.set(qt.get() + 1)) : (Me.location = !0, kr()) }); tn.push(s); const i = $k(o => { if (F.mobs.length === 0) { F.pendingMemoData = o; return } const c = Object.keys(o), l = []; c.forEach(u => { var k; const d = F.mobsMap.get(u); if (!d) return; const f = parseInt(u, 10), y = (o[u] || [])[0], R = d.memo_text; y ? (d.memo_text = y.memo_text, d.memo_updated_at = ((k = y.created_at) == null ? void 0 : k.seconds) || 0) : (d.memo_text = "", d.memo_updated_at = 0), F.initialLoadComplete && R !== d.memo_text && l.push(f) }), F.initialLoadComplete ? (l.length > 0 && Jo.emit({ mobNos: l, updateType: "memo" }), Zo.emit()) : (Me.memo = !0, kr()) }); tn.push(i) } let qp = null, Hp = 0; function EN() { var e; const n = (e = J().maintenance) == null ? void 0 : e.serverUp; return n !== qp && (qp = n, Hp = n ? new Date(n).getTime() : 0), Hp } function VI(n, e, t = null) { var k, N; const r = J(); if (t || (t = r.mobsMap.get(String(e)) || null), !t) return !1; const s = t.No % 10, i = r.sMobMap.get(`${t.area}_${s}`), o = i ? i.last_kill_time || 0 : t.last_kill_time || 0, c = EN(), l = n != null && n.culled_at && typeof n.culled_at.toMillis == "function" ? n.culled_at.toMillis() : (k = n == null ? void 0 : n.culled_at) != null && k.seconds ? (n == null ? void 0 : n.culled_at).seconds * 1e3 : 0, u = n != null && n.uncull_at && typeof n.uncull_at.toMillis == "function" ? n.uncull_at.toMillis() : (N = n == null ? void 0 : n.uncull_at) != null && N.seconds ? (n == null ? void 0 : n.uncull_at).seconds * 1e3 : 0, d = typeof o == "number" ? o * 1e3 : 0, f = l > c ? l : 0, p = u > c ? u : 0; if (f === 0 && p === 0) return !1; const y = f > d, R = p > d; return y && (!R || f >= p) ? !0 : (R && (!y || p >= f), !1) } const IN = 10 * 60 * 1e3, TN = 5 * 60 * 1e3; let ko = 0, Ir = null, Ba = !1; function wN() { Ba || document.visibilityState !== "hidden" || F.notificationEnabled || (tn.forEach(n => n && n()), tn = [], Ba = !0) } document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") { ko = Date.now(), Ir && clearTimeout(Ir), Ir = setTimeout(wN, TN); return } if (Ir && (clearTimeout(Ir), Ir = null), !ko) return; const n = Date.now() - ko; ko = 0, F.mobs.length !== 0 && (Ba || n >= IN) && (Ba = !1, LI({ resume: !0 })) }); const vN = `<!-- markdownlint-disable MD041 -->
『FINAL FANTASY XIV』のモブハントを、みんなで報告・共有するためのツールです。
報告がリアルタイムに集まるので、探索が効率よく進みます。

---

## 🔐 はじめに：Lodestone認証

報告の信頼性を守り、荒らしを防ぐため、**書き込みにはLodestone認証が必要**です。

- **必要な操作**：討伐報告・座標埋め・メモ
- **手順**：初めて操作したときに認証フォームが開きます。案内に従ってください。認証は**1度だけ**です。
- **記録される情報**：キャラクターID（LodestoneのURL末尾の数字）と、認証済みの印だけです。パスワードは扱いません。

---

## 🧭 画面下のメニュー

画面下のアイコンから、各パネルを開きます。

### 📊 RANK

ランクと拡張パッケージで絞り込みます。

- **ボタン**
  - 「Favo（S・A・FATEをまとめて表示）/ S / A / FATE」の4つです。
  - 選んでいるボタンをもう一度押すと、拡張ボタンが開閉します。
  - 最初はすべてONです。不要なものをOFFにしてください。
- **環境ごとの動作**
  - PC：窓をドラッグで移動、ダブルクリックで初期位置に戻ります。
  - スマホ：開くと、モブカードは閉じます。

### 🔍 検索

モブ名で絞り込みます。

- ひらがなでも、略称でも探せます。
- 検索中は赤い点が付きます。
- モブカードを開くと、入力は消えます。

### 📢 告知 / 🔧 メンテ

- **📢 告知**：管理者のお知らせです。
- **🔧 メンテ**：メンテナンスの予定日時です。
- 未読、または表示期間中は、赤い点が付きます。

### 🚫 エラー

エラーの内容と、サーバーとの同期の状態を確認できます。

- **同期の状態**：「サーバー同期接続中」「サーバー同期済み」「オフライン」のどれかです。
- アイコンの点滅は、接続中です。

### 📖 説明

このガイドです。

### 🔔 通知

ON/OFFを切り替えます。ONにすると音量バーが開きます（長押しでも開閉）。

- **通知タイミング**：出現条件のあるモブが、条件を満たす**2分前**と**直後**です。
- **環境ごとの動作**
  - PC：デスクトップ通知です。
  - スマホ：ページを開いている間、リンクシェル音が鳴ります。
- **スマホでの注意**
  - ブラウザの仕様で、ページを開いたあと一度画面を触るまで鳴りません。
  - マナーモードでは鳴らないことがあります。

---

## 📋 モブリストの見かた

### グループ

帯の「▼」を押すと、折りたためます。

- **Cooldown**：最短POPまでの残り時間
- **Open**：最大POPまでの残り時間
- **Over**：最大POPを過ぎてからの経過時間
- **Maintenance**：メンテナンスの影響で止まっているモブ

### 丸いゲージ（%）

リポップの進み具合です。最短POPを過ぎると伸び始め、最大POPで満タンになります。

### 出現条件のあるモブ

天候・月齢・時間帯などで出現が決まるモブです。

- **⏳**：次に条件を満たすまでの残り時間
- **‼️**：条件を満たしていて、**今出現するかもしれない**状態です。
  - 残り時間は、条件が続く時間です。
  - 行が白く光ります。

### 座標のバッジ

-  **@** **3**：未確認の候補地が3か所
- **📍8**：候補地が1か所に絞られました（8番）

### ⚔ REPORT

討伐報告のボタンです。認証済みの人だけが使えます。

---

## 🪪 モブカード

モブをタップ（クリック）すると、詳細が開きます。

### 共有メモ

30文字まで書けます。全員にすぐ共有されます。

### 座標埋め

Sモブの出現候補地を、調べた結果で記録して、みんなで共有します。

#### 操作方法

- **PC**：地点を**左クリック**で切り替え。**右クリックを押している間**、拡大鏡が使えます。
- **スマホ**：地点を**1秒以内に2回タップ**で切り替え。

#### 表示の見かた

地点にマウスを乗せる（スマホは1回タップ）と、番号と状態が出ます。

- **(自分済)**：自分の記録
- **(済)**：他の人の記録
- **(確)**：残り1か所に絞られた地点

他の人の操作で、内容が更新されることがあります。

---

## ⚔ 討伐報告

サーバー時刻に合わせているので、端末の時計がずれていても大丈夫です。

### 報告のしかた

- **Aランク**：押すと、すぐに現在時刻で報告されます。
- **S・Fランク**：報告フォームが開きます。討伐した時刻を入れてください（最初は現在時刻）。

### 送れない時刻

- 現在より**10分以上先**の時刻
- 最短POPより**5分以上早い**時刻（誤報の防止です）

### 間違えたとき

フォームを開き、正しい時刻を入れて、「**修正する**」にチェックを入れて送信してください。

- 最短POPより早い時刻でも送れます。
- ただし、10分以上先の時刻は修正でも送れません。

---

最終更新: 2026-12-05

© SQUARE ENIX`; let jp = !1; const Wp = async () => { const n = D.manualModal, e = D.readmeContainer; if (!(!n || !e) && (n.classList.remove("hidden"), n.classList.add("flex"), document.body.classList.add("overflow-hidden"), !jp)) try { const t = vN; if (typeof marked < "u" && typeof DOMPurify < "u") { marked.setOptions({ breaks: !0, gfm: !0 }); const r = marked.parse(t); e.innerHTML = DOMPurify.sanitize(r) } else e.textContent = t; jp = !0 } catch (t) { console.error(t); const r = Cn("ui-message-template"); r && (r.className = "u-text-red-400 u-text-center", r.textContent = "マニュアルの読み込みに失敗しました。", e.innerHTML = "", e.appendChild(r)) } }, Ua = () => { const n = document.getElementById("manual-modal"); n && (n.classList.add("hidden"), n.classList.remove("flex"), document.body.classList.remove("overflow-hidden")) }; document.addEventListener("DOMContentLoaded", () => { const n = D.manualModal, e = D.closeManualModalBtn, t = () => { Ua(), document.querySelector(".appnav-btn[data-nav-id='manual'].appnav-active") && rt("home") }; e == null || e.addEventListener("click", t), n == null || n.addEventListener("click", r => { const s = r.target; (s === n || s.classList.contains("app-backdrop")) && t() }), document.addEventListener("keydown", r => { r.key === "Escape" && n && !n.classList.contains("hidden") && t() }) }); const SN = "./sound/01 FFXIV_Linkshell_Transmission.mp3"; let je = null, $a = null; const Pt = new Set; let xe = null; window.errorLog = window.errorLog || []; const AN = 50, Lc = new Set(["telop", "maintenance", "error"]), Ae = window.matchMedia("(min-width: 900px)"); let _t = null, zp = !1, Kp = !1, Ge = !1, Ye = !1, ls = ""; function Uu(n) { return n.trim().replace(/[\u3041-\u3096]/g, e => String.fromCharCode(e.charCodeAt(0) + 96)).toLowerCase() } function Vc() { var n; return document.getElementById("appnav-panel") || ((n = D.appNav) == null ? void 0 : n.querySelector(".appnav-panel")) } function Oc() { return document.getElementById("appnav-rank-panel") } function OI() { return document.getElementById("appnav-search-panel") } function $u(n, e) { if (!n || n.dataset.chromeAttached === "1") return; n.dataset.chromeAttached = "1", ["tl", "tr", "bl", "br"].forEach(r => { const s = document.createElement("i"); s.className = `ff-corner ${r}`, n.appendChild(s) }); const t = document.createElement("button"); t.type = "button", t.className = "appnav-popup-close", t.setAttribute("aria-label", "閉じる"), t.textContent = "✕", t.addEventListener("click", e), n.appendChild(t) } function FI(n) { const e = n.getBoundingClientRect(); return { x: Math.round((window.innerWidth - e.width) / 2), y: Math.round(window.innerHeight - e.height - 58) } } function qu(n, e, t, r) { const s = r || t.getBoundingClientRect(), i = 8, o = Math.max(i, window.innerWidth - s.width - i), c = Math.max(i, window.innerHeight - s.height - i); return { x: Math.min(Math.max(i, Math.round(n)), o), y: Math.min(Math.max(i, Math.round(e)), c) } } function us(n, e = "rankWindowPos") { if (!n.classList.contains("is-floating")) return; const r = yd()[e], s = r && typeof r.x == "number" && typeof r.y == "number" ? r : FI(n), i = qu(s.x, s.y, n); n.style.left = `${i.x}px`, n.style.top = `${i.y}px` } function gd() { var s, i; const n = Oc(); if (!n) return; const e = Ge && Ae.matches, t = Ge && !Ae.matches; n.classList.toggle("expanded", Ge), n.classList.toggle("is-floating", e), n.classList.toggle("is-docked", t), e ? (us(n, "rankWindowPos"), requestAnimationFrame(() => us(n, "rankWindowPos"))) : (n.style.left = "", n.style.top = ""); const r = document.getElementById("sidebar-panel-rank"); r == null || r.classList.toggle("hidden", !Ge), Ge && Bc(), t ? ((s = D.appNav) == null || s.classList.add("expanded"), D.body.classList.add("sidebar-expanded")) : (!xe || Lc.has(xe)) && ((i = D.appNav) == null || i.classList.remove("expanded"), D.body.classList.remove("sidebar-expanded")) } function BI() { Ae.matches || J().openMobCardNo !== null && (cs(null), Ya()) } function UI() { Ge = !0, bt("rankOpen", !0), BI(), gd(), rt(xe || "home") } function qa() { Ge = !1, bt("rankOpen", !1), gd(), rt(xe || "home") } function $I(n, e, t) { e.addEventListener("pointerdown", s => { if (s.button !== 0 || !n.classList.contains("is-floating") || s.target.closest(".appnav-popup-close")) return; s.preventDefault(); const i = n.getBoundingClientRect(), o = { width: i.width, height: i.height }, c = s.clientX - i.left, l = s.clientY - i.top; n.classList.add("is-dragging"); let u = s.clientX, d = s.clientY, f = 0; const p = () => { const k = qu(u - c, d - l, n, o); return n.style.left = `${k.x}px`, n.style.top = `${k.y}px`, k }, y = k => { u = k.clientX, d = k.clientY, !f && (f = requestAnimationFrame(() => { f = 0, p() })) }, R = () => { window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", R), window.removeEventListener("pointercancel", R), f && (cancelAnimationFrame(f), f = 0); const k = p(); n.classList.remove("is-dragging"), bt(t, { x: k.x, y: k.y }) }; window.addEventListener("pointermove", y), window.addEventListener("pointerup", R), window.addEventListener("pointercancel", R) }), e.addEventListener("dblclick", () => { if (!n.classList.contains("is-floating")) return; bt(t, null); const s = FI(n), i = qu(s.x, s.y, n); n.style.left = `${i.x}px`, n.style.top = `${i.y}px` }); let r = 0; window.addEventListener("resize", () => { r || !n.classList.contains("is-floating") || (r = requestAnimationFrame(() => { r = 0, n.classList.contains("is-floating") && us(n, t) })) }, { passive: !0 }) } function bN() { if (zp) return; const n = Oc(), e = document.querySelector("#sidebar-panel-rank .appnav-section-header"); !n || !e || (zp = !0, $I(n, e, "rankWindowPos"), Ae.addEventListener("change", () => { Ge && (!Ae.matches && xe && st(), gd()) })) } function Fc() { var s, i; const n = OI(); if (!n) return; const e = Ye && Ae.matches, t = Ye && !Ae.matches; n.classList.toggle("expanded", Ye), n.classList.toggle("is-floating", e), n.classList.toggle("is-docked", t), e ? (us(n, "searchWindowPos"), requestAnimationFrame(() => us(n, "searchWindowPos"))) : (n.style.left = "", n.style.top = ""); const r = document.getElementById("sidebar-panel-search"); r == null || r.classList.toggle("hidden", !Ye), t ? ((s = D.appNav) == null || s.classList.add("expanded"), D.body.classList.add("sidebar-expanded")) : (!xe || Lc.has(xe)) && ((i = D.appNav) == null || i.classList.remove("expanded"), D.body.classList.remove("sidebar-expanded")) } function RN() { Ye = !0, Ae.matches && bt("searchOpen", !0), BI(), Fc(), rt(xe || "home") } function Vi() { Ye = !1, Ae.matches && bt("searchOpen", !1), Fc(), rt(xe || "home") } function CN() { PN(), Ae.matches || Vi() } function PN() { const n = ls !== ""; ls = ""; const e = document.getElementById("sidebar-search-input"), t = document.getElementById("sidebar-search-clear"), r = document.querySelectorAll('.appnav-btn[data-nav-id="search"]'); e && (e.value = ""), t == null || t.classList.add("hidden"), r.forEach(s => s.classList.remove("has-alert")), n && Ts.notify() } function kN() { if (Kp) return; const n = OI(), e = document.querySelector("#sidebar-panel-search .appnav-section-header"); !n || !e || (Kp = !0, $u(n, Vi), $I(n, e, "searchWindowPos"), Ae.addEventListener("change", () => { Ye && (!Ae.matches && xe && st(), Fc()) })) } function NN() { const n = Vc(), e = Oc(); !n || _t || (_t = document.createElement("div"), _t.className = "appnav-backdrop", _t.addEventListener("click", st), _t.addEventListener("wheel", t => t.preventDefault(), { passive: !1 }), document.body.appendChild(_t), $u(n, st), $u(e, qa), document.addEventListener("keydown", t => { t.key === "Escape" && xe && Lc.has(xe) && st() })) } function qI(n) { const e = D.appNav, t = Vc(), r = !!n && Lc.has(n); t == null || t.classList.toggle("is-popup", r), t == null || t.classList.toggle("is-docked", !!n && !r), t && (r ? (t.setAttribute("role", "dialog"), t.setAttribute("aria-modal", "true")) : (t.removeAttribute("role"), t.removeAttribute("aria-modal"))), _t == null || _t.classList.toggle("is-open", r), r && D.body.classList.remove("sidebar-expanded"), Array.from(document.body.children).forEach(s => { s === _t || s.tagName === "SCRIPT" || e && s.contains(e) || s.toggleAttribute("inert", r) }) } let Xn = null, js = null; async function HI() { if (!$a) return js || (js = (async () => { try { je || (je = new AudioContext, Xn = je.createGain(), Xn.gain.value = J().notificationVolume / 100, Xn.connect(je.destination)); const n = await fetch(SN); if (!n.ok) throw new Error(`通知音を取得できません (${n.status})`); const e = await n.arrayBuffer(); $a = await je.decodeAudioData(e) } catch (n) { Pe(n, "通知音の読み込み失敗", !1) } finally { js = null } })(), js) } function Gp() { return !je || je.state === "running" ? Promise.resolve() : je.resume().catch(n => { Pe(n, "音声の有効化失敗", !1) }) } function Qp() { var n; (n = D.notifyPopup) == null || n.classList.add("is-open") } function xr() { var n; (n = D.notifyPopup) == null || n.classList.remove("is-open") } function MN(n) { n && (n.classList.remove("is-ring"), requestAnimationFrame(() => { n.classList.add("is-ring"), window.setTimeout(() => n.classList.remove("is-ring"), 800) })) } function DN() { HI(); const n = D.notificationToggle; if (!n) return; const e = D.notifyPopup, t = D.volumeSlider, r = J().notificationEnabled; n.checked = r; const s = n.closest(".appnav-btn"); s && s.classList.toggle("is-disabled", !r); const i = J().notificationVolume; if (t) { t.value = String(i); const p = e == null ? void 0 : e.querySelector(".js-volume-value"); p && (p.textContent = String(i)) } const o = () => { je && je.state !== "running" && Gp() }; document.addEventListener("click", o, { capture: !0, passive: !0 }), document.addEventListener("touchend", o, { capture: !0, passive: !0 }), wI.subscribe(p => { n.checked = p, s && s.classList.toggle("is-disabled", !p) }), n.addEventListener("change", () => { const p = n.checked; if (s && s.classList.toggle("is-disabled", !p), aN(p), p) { MN(s), xN(); const y = Gp(); Qp(), y.then(() => Hu()) } else xr() }); let c = null, l = !1; const u = () => { l = !1, c = setTimeout(() => { l = !0, J().notificationEnabled && (e != null && e.classList.contains("is-open") ? xr() : Qp()) }, 500) }, d = () => { c && (clearTimeout(c), c = null) }; s == null || s.addEventListener("touchstart", u, { passive: !0 }), s == null || s.addEventListener("touchend", d), s == null || s.addEventListener("touchmove", d), s == null || s.addEventListener("mousedown", u), s == null || s.addEventListener("mouseup", d), s == null || s.addEventListener("mouseleave", d), s == null || s.addEventListener("click", p => { if (e != null && e.classList.contains("is-open") && J().notificationEnabled) { p.preventDefault(), p.stopPropagation(), l = !1; return } l && (p.preventDefault(), p.stopPropagation(), l = !1) }), t == null || t.addEventListener("input", () => { const p = parseInt(t.value, 10), y = e == null ? void 0 : e.querySelector(".js-volume-value"); y && (y.textContent = String(p)), cN(p), Xn && (Xn.gain.value = p / 100) }), t == null || t.addEventListener("change", () => { Hu() }); const f = p => { if (!(e != null && e.classList.contains("is-open"))) return; const y = p.target; y && (e.contains(y) || s && s.contains(y) || xr()) }; document.addEventListener("pointerdown", f, { capture: !0, passive: !0 }), document.addEventListener("click", f, { capture: !0, passive: !0 }), window.addEventListener("scroll", () => { e != null && e.classList.contains("is-open") && xr() }, { passive: !0 }) } async function xN() { "Notification" in window && Notification.permission !== "granted" && Notification.permission !== "denied" && await Notification.requestPermission() } let Xp = 0; function xl(n) { const e = Date.now(); e - Xp < 6e4 || (Xp = e, kc.emit({ message: n, type: "info" })) } function Hu() { if (!je || !$a || !Xn) { HI(), xl("通知音を読み込めていません。接続が戻れば、自動で読み込み直します。"); return } const n = () => { const e = je.createBufferSource(); e.buffer = $a, e.connect(Xn), e.start(0) }; if (je.state === "running") { n(); return } je.resume().then(() => { je.state === "running" ? n() : xl("通知音が止められています。画面を一度タップすると、鳴るようになります。") }).catch(e => { Pe(e, "通知音の再生失敗", !1), xl("通知音が止められています。画面を一度タップすると、鳴るようになります。") }) } async function LN(n, e) { if (!J().notificationEnabled || !("Notification" in window) || Notification.permission !== "granted") return; const t = { body: e, icon: "./icon/The_Hunt.png" }; try { "serviceWorker" in navigator && navigator.serviceWorker.controller ? await (await navigator.serviceWorker.ready).showNotification(n, t) : new Notification(n, t) } catch (r) { Pe(r, "システム通知の表示失敗", !1) } } const Ll = new Map, VN = 10 * 60 * 1e3, ON = 30; function Yp(n, e, t) { if (t > VN || Ll.has(e) || Pt.has(e)) return; const r = setTimeout(() => { Ll.delete(e); const s = J().mobsMap.get(String(n)); s && Ha(s) }, t + ON); Ll.set(e, r) } function Jp(n, e) { const t = e === "before" ? "まもなく（2分前）" : "時間なう！"; window.innerWidth >= 1024 ? LN(`【POP info】 ${n.name}`, t) : Hu() } function Ha(n) { if (!J().notificationEnabled) return; const t = n.repopInfo; if (!t || !t.nextConditionSpawnDate || !t.conditionWindowEnd) return; const r = Ve(), s = t.nextConditionSpawnDate.getTime(), i = t.conditionWindowEnd.getTime(), o = s - Ie.NOTIFICATION_OFFSET_MS, c = `${n.No}-${s}`, l = `${c}-before`, u = `${c}-at`; r >= o && r < s && !Pt.has(l) && (Jp(n, "before"), Pt.add(l)), r >= s && r <= i && !Pt.has(u) && (Jp(n, "at"), Pt.add(u)), r > i && (Pt.has(l) && Pt.delete(l), Pt.has(u) && Pt.delete(u)), r < o && Yp(n.No, l, o - r), r < s && Yp(n.No, u, s - r) } function _d(n) { return n === z.S_RANK || n === z.S ? z.S : n === z.A_RANK || n === z.A ? z.A : n === z.FATE || n === z.FATE_FULL || n === z.F ? z.F : n } let Vl = null; const FN = () => (Vl || (Vl = Array.from(new Set(Object.values(Dc)))), Vl); let Ol = new Map, Zp = null; function BN(n) { Zp !== mi && (Ol = new Map, Zp = mi); let e = Ol.get(n); return e || (e = [Uu(n), ...(mi.get(n) || []).map(t => Uu(t))], Ol.set(n, e)), e } const ju = (n = null) => { const e = J(), t = _d(e.filter.rank); let r = [], s = new Set; e.filter.rank === z.ALL ? (r = [z.S, z.A, z.F], s = e.filter.allRankSet instanceof Set ? e.filter.allRankSet : new Set) : (r = Object.entries(Dc).sort((d, f) => Number(f[0]) - Number(d[0])).map(d => d[1]), s = e.filter.areaSets[t] instanceof Set ? e.filter.areaSets[t] : new Set); const i = n || document.querySelector("#sidebar-panel-rank .area-grid-container"); if (!i) return; const o = u => e.filter.rank === z.FATE && u === z.F ? "FATE" : e.filter.rank === z.ALL ? u === z.F ? "FATE" : `${u} rank` : u, c = i.children; if (c.length === r.length && r.every((u, d) => c[d].dataset.value === u && c[d].textContent === o(u))) r.forEach((u, d) => c[d].classList.toggle("is-selected", s.has(u))); else { i.innerHTML = ""; const u = document.createDocumentFragment(); r.forEach(d => { const f = s.has(d), p = document.createElement("button"); p.type = "button", p.className = `area-filter-btn ${f ? "is-selected" : ""}`, p.textContent = o(d), p.dataset.value = d, u.appendChild(p) }), i.appendChild(u) } Wu() }, UN = n => { if (!n) return; const e = J(); if (e.filter.rank === n) { const r = e.filter.clickStep === 2 ? 1 : 2; Fa({ clickStep: r }) } else Fa({ rank: n, clickStep: 1, areaSets: e.filter.areaSets }) }; function $N(n) { const t = n.target.closest(".area-filter-btn"); if (!t) return; const r = t.closest(".area-grid-container"), s = J(), i = s.filter.rank, o = document.querySelector("#sidebar-panel-rank .area-grid-container"); if (i === "ALL") { const f = s.filter.allRankSet instanceof Set ? s.filter.allRankSet : new Set, p = new Set(f), y = t.dataset.value; y && (p.has(y) ? p.delete(y) : p.add(y)), Fa({ rank: i, allRankSet: p }), r && r !== o && ju(r); return } const c = _d(i), l = s.filter.areaSets[c] instanceof Set ? s.filter.areaSets[c] : new Set, u = { ...s.filter.areaSets }, d = t.dataset.value || t.dataset.area; if (d) { const f = d, p = new Set(l); p.has(f) ? p.delete(f) : p.add(f), u[c] = p } Fa({ rank: i, areaSets: u }), r && r !== o && ju(r) } function qN(n) { const e = J().filter, t = e.rank, r = e.areaSets, s = e.allRankSet, i = FN().length, o = _d(t), c = l => l === z.S || l === z.A ? l : l === z.F ? z.F : l.startsWith("B") ? z.A : null; return n.filter(l => { if (ls && !BN(l.name).some(y => y.includes(ls))) return !1; const u = l.rank, d = l.Expansion, f = c(u); if (!f || !d) return !1; const p = f; if (t === "ALL") { if (p !== "S" && p !== "A" && p !== "F" || s && s.size < 3 && !s.has(p)) return !1; const y = (r == null ? void 0 : r[p]) instanceof Set ? r[p] : new Set; return y.size === 0 ? !1 : y.size === i ? !0 : y.has(d) } else { if (!(o === "S" && u === "S" || o === "A" && (u === "A" || u.startsWith("B")) || o === "F" && u === "F")) return !1; const R = (r == null ? void 0 : r[p]) instanceof Set ? r[p] : new Set; return R.size === 0 ? !1 : R.size === i ? !0 : R.has(d) } }) } let Fl = null; function yd() { return Fl || (Fl = PI(localStorage.getItem("sidebarState"), {}) || {}), Fl } function bt(n, e) { const t = yd(); t[n] !== e && (t[n] = e, localStorage.setItem("sidebarState", JSON.stringify(t))) } function HN() { const n = D.appNav; if (!n) return; QN(), NN(), bN(), kN(); const e = yd(), t = e.rankOpen === !0 || e.panel === "rank"; e.panel === "rank" && (bt("panel", null), bt("rankOpen", !0)), t ? UI() : rt("home"), e.searchOpen === !0 && Ae.matches && (Ye = !0, Fc(), rt(xe || "home")), DN(), n.addEventListener("click", r => { const i = r.target.closest(".appnav-rank-tab, .appnav-rank-header"); i && (r.preventDefault(), r.stopPropagation(), UN(i.dataset.rank || "")) }), Ge || Bc(), jN() } function jN() { const n = document.getElementById("sidebar-search-input"), e = document.getElementById("sidebar-search-clear"), t = document.querySelectorAll('.appnav-btn[data-nav-id="search"]'); if (!n) return; const r = Za(() => { Ts.notify() }, 120), s = () => { ls = Uu(n.value), e == null || e.classList.toggle("hidden", n.value.length === 0), t.forEach(i => i.classList.toggle("has-alert", ls.length > 0)), r() }; n.addEventListener("input", s), n.addEventListener("keydown", i => { i.key === "Enter" && n.blur() }), e == null || e.addEventListener("click", () => { n.value = "", s(), n.focus() }) } function rt(n) { document.querySelectorAll(".appnav-btn[data-nav-id]").forEach(e => { const t = e, r = t.dataset.navId, s = r === n || r === "rank" && Ge || r === "search" && Ye; t.classList.toggle("appnav-active", s) }) } async function WN(n) { if (xr(), n === "rank") { const t = Ge; Ae.matches || st(), t ? qa() : UI(); return } if (n === "search") { const t = Ye; Ae.matches || st(), t ? Vi() : RN(), rt(Ye ? "search" : xe || "home"); return } if (!Ae.matches && Ye && Vi(), !Ae.matches && Ge && qa(), n === "manual") { const t = D.manualModal; t && !t.classList.contains("hidden") ? (Ua(), rt("home")) : (st(), typeof Wp == "function" && await Wp(), rt("manual")); return } Ua(); const e = D.appNav; if (e) { if (xe === n) { st(); return } e.classList.add("expanded"), document.body.classList.add("sidebar-expanded"), zN(n), xe = n, n === "telop" && lN(), rt(n), bt("panel", n) } } function st() { xr(), Ua(), !Ae.matches && Ge && qa(), !Ae.matches && Ye && Vi(); const n = D.appNav; if (!n) return; (!Ge && !Ye || Ae.matches) && (n.classList.remove("expanded"), D.body.classList.remove("sidebar-expanded")), qI(null); const e = Vc(); e && (e.classList.remove("expanded"), e.querySelectorAll(".js-appnav-panel-item").forEach(t => t.classList.add("hidden"))), xe = null, rt("home"), bt("panel", null) } function zN(n) { if (!D.appNav) return; const t = Vc(); t == null || t.querySelectorAll(".js-appnav-panel-item").forEach(s => s.classList.add("hidden")); const r = document.getElementById(`sidebar-panel-${n}`); r && (r.classList.remove("hidden"), KN(n)), qI(n), t && t.classList.add("expanded") } function KN(n) { n === "rank" ? Bc() : n === "error" ? Ed(!0) : (n === "telop" || n === "maintenance") && typeof window.renderMaintenanceStatus == "function" && window.renderMaintenanceStatus() } const GN = new Intl.DateTimeFormat("ja-JP", { hour: "2-digit", minute: "2-digit", second: "2-digit" }); function Bl(n) { const e = window.errorLog; e.unshift({ time: GN.format(new Date), msg: n }), e.length > AN && e.pop(), Ed(), XN() } function eg(n) { if (n instanceof Error) return `${n.name}: ${n.message}`; if (typeof n == "object" && n !== null) try { return JSON.stringify(n, null, 2) ?? String(n) } catch { return String(n) } return String(n) } function QN() { const n = console.error; console.error = (...e) => { n.apply(console, e), Bl(e.map(eg).join(" ")) }, window.addEventListener("error", e => { Bl(e.message || "Unknown error") }), window.addEventListener("unhandledrejection", e => { Bl(e.reason instanceof Error ? eg(e.reason) : String(e.reason)) }) } function Ed(n = !1) { if (!n && xe !== "error") return; const e = document.querySelectorAll(".js-error-content"); if (e.length === 0) return; const t = document.createDocumentFragment(); if (!window.errorLog || window.errorLog.length === 0) { const r = document.createElement("div"); r.className = "u-text-base text-gray-500 mt-10", r.textContent = "現在エラーはありません", t.appendChild(r) } else window.errorLog.forEach(r => { const s = Cn("appnav-error-item-template"); if (s) { const i = s.querySelector(".appnav-error-time"), o = s.querySelector(".error-msg"); i && (i.textContent = r.time), o && (o.textContent = r.msg), t.appendChild(s) } }); e.forEach(r => { r && (r.innerHTML = "", r.appendChild(t.cloneNode(!0))) }) } function XN() { document.querySelectorAll('.appnav-btn[data-nav-id="error"]').forEach(n => n.classList.add("has-alert")) } let Tr = null; function YN() { if (Tr && Tr.carousel.isConnected) return Tr; const n = document.querySelector("#sidebar-panel-rank .appnav-area-carousel"), e = document.querySelector("#sidebar-panel-rank .carousel-arrow-prev"), t = document.querySelector("#sidebar-panel-rank .carousel-arrow-next"); return !n || !e || !t ? (Tr = null, null) : (Tr = { carousel: n, prev: e, next: t }, Tr) } function Wu() { const n = YN(); if (!n) return; const { carousel: e, prev: t, next: r } = n, s = e.scrollLeft > 2, i = e.scrollLeft + e.clientWidth < e.scrollWidth - 2; e.scrollWidth > e.clientWidth + 4 ? (t.classList.toggle("hidden", !s), r.classList.toggle("hidden", !i)) : (t.classList.add("hidden"), r.classList.add("hidden")) } let jI = -1; function Bc() { const n = D.filterAccordion; if (!n) return; const e = J(); jI = e._filterVersion; const t = e.filter.rank || z.ALL; let r = n.querySelector(".appnav-filter-wrapper"); if (!r) { const f = Cn("rank-filter-panel-template"); f && (n.innerHTML = "", n.appendChild(f), r = n.querySelector(".appnav-filter-wrapper")) } if (!r) return; r.querySelectorAll(".appnav-rank-tab").forEach(f => { const y = f.dataset.rank === t; f.classList.toggle("is-active", y) }); const i = e.filter.clickStep === 2, o = r.querySelector(".appnav-area-carousel-wrapper"); o && o.classList.toggle("hidden", !i); const c = r.querySelector(".area-grid-container"); c && i && ju(c); const l = r.querySelector(".appnav-area-carousel"); if (l && !l._hasScrollBound) { l._hasScrollBound = !0; let f = 0; l.addEventListener("scroll", () => { f || (f = requestAnimationFrame(() => { f = 0, Wu() })) }, { passive: !0 }) } const u = r.querySelector(".carousel-arrow-prev"); u && !u._hasClickBound && (u._hasClickBound = !0, u.addEventListener("click", f => { f.stopPropagation(), l && l.scrollBy({ left: -l.clientWidth * .8, behavior: "smooth" }) })); const d = r.querySelector(".carousel-arrow-next"); d && !d._hasClickBound && (d._hasClickBound = !0, d.addEventListener("click", f => { f.stopPropagation(), l && l.scrollBy({ left: l.clientWidth * .8, behavior: "smooth" }) })), requestAnimationFrame(() => { Wu(); const f = Oc(); f != null && f.classList.contains("is-floating") && us(f) }) } Ts.subscribe(() => { J()._filterVersion !== jI && Bc() }); const zu = { isMaintenanceStop: !1, isBlockedByMaintenance: !1, isInConditionWindow: !1, status: "Unknown", maxRepop: 0, minRepop: 0, elapsedPercent: 0 }; function Oi(n) { const e = n.repopInfo || zu; return e.isMaintenanceStop || e.isBlockedByMaintenance ? "MAINTENANCE" : e.status === "MaxOver" ? "MAX_OVER" : e.status === "PopWindow" || e.status === "ConditionActive" || e.status === "NextCondition" ? "WINDOW" : "NEXT" } const JN = { MAX_OVER: "Over", WINDOW: "Open", NEXT: "Cooldown", MAINTENANCE: "Maintenance" }; let Ku = -1, Gu = null, Ys = null, Lr = null, Fi = !1; const ja = new Map, ZN = { status: "", flags: 0, pct: 0, min: 0, max: 0 }; function Qu(n, e) { const t = n.repopInfo; return e.status = (t == null ? void 0 : t.status) ?? "Unknown", e.flags = (t != null && t.isMaintenanceStop ? 1 : 0) | (t != null && t.isBlockedByMaintenance ? 2 : 0) | (t != null && t.isInConditionWindow ? 4 : 0), e.pct = Math.floor((t == null ? void 0 : t.elapsedPercent) || 0), e.min = (t == null ? void 0 : t.minRepop) || 0, e.max = (t == null ? void 0 : t.maxRepop) || 0, e } function Wa(n) { const e = ja.get(n.No); if (e === void 0) return ja.set(n.No, Qu(n, { status: "", flags: 0, pct: 0, min: 0, max: 0 })), !1; const t = Qu(n, ZN); return e.status !== t.status || e.flags !== t.flags || e.pct !== t.pct || e.min !== t.min || e.max !== t.max } function e1(n) { for (const e of n) { let t = ja.get(e.No); t || (t = { status: "", flags: 0, pct: 0, min: 0, max: 0 }, ja.set(e.No, t)), Qu(e, t) } } function WI() { const n = J(), e = n._filterVersion || 0; return Ku === e && Gu === n.mobs && Ys || (Ku = e, Gu = n.mobs, Ys = qN(n.mobs), Fi = !1), Ys } function t1() { return Fi && Lr || (Lr = WI().slice().sort(n1), Fi = !0), Lr } function tg() { Ku = -1, Gu = null, Ys = null, Lr = null, Fi = !1 } function za() { Fi = !1, Lr = null } function No(n) { switch (n) { case z.S: return 0; case z.A: return 1; case z.F: return 2; default: return 99 } } function wr(n) { return { mobNo: Math.floor(n / 10) % 1e3, instance: n % 10 } } function Mo(n) { return Math.floor(n.elapsedPercent || 0) } function n1(n, e) { const t = n.repopInfo || zu, r = e.repopInfo || zu, s = t.status, i = r.status, o = t.isMaintenanceStop || t.isBlockedByMaintenance, c = r.isMaintenanceStop || r.isBlockedByMaintenance; if (o && !c) return 1; if (!o && c) return -1; const l = s === "MaxOver", u = i === "MaxOver"; if (l && !u) return -1; if (!l && u) return 1; if (l && u) { const M = t.isInConditionWindow, O = r.isInConditionWindow; if (n.rank !== z.A && e.rank !== z.A) { if (M && !O) return -1; if (!M && O) return 1; const I = t.maxRepop || 0, v = r.maxRepop || 0; if (I !== v) return I - v } const H = I => I === z.S ? 0 : I === z.F ? 1 : I === z.A ? 2 : 99, B = H(n.rank) - H(e.rank); if (B !== 0) return B; if (n.ExpansionId !== e.ExpansionId && n.ExpansionId !== void 0 && e.ExpansionId !== void 0) return e.ExpansionId - n.ExpansionId; const T = wr(n.No), E = wr(e.No); return T.instance !== E.instance ? T.instance - E.instance : T.mobNo - E.mobNo } const d = !!t.isInConditionWindow, f = !!r.isInConditionWindow; if (d && !f) return -1; if (!d && f) return 1; const p = Oi(n), y = Oi(e); if ((p === "NEXT" || p === "MAINTENANCE") && p === y) { const M = t.minRepop || 1 / 0, O = r.minRepop || 1 / 0; if (M !== O) return M - O } if (p === "WINDOW" && y === "WINDOW") { const M = Mo(t), O = Mo(r); if (M !== O) return O - M; const H = No(n.rank) - No(e.rank); if (H !== 0) return H; if (n.ExpansionId !== e.ExpansionId && n.ExpansionId !== void 0 && e.ExpansionId !== void 0) return e.ExpansionId - n.ExpansionId; const B = wr(n.No), T = wr(e.No); return B.instance !== T.instance ? B.instance - T.instance : B.mobNo - T.mobNo } const R = Mo(t), k = Mo(r); if (R !== k) return k - R; const N = No(n.rank) - No(e.rank); if (N !== 0) return N; if (n.ExpansionId !== e.ExpansionId && n.ExpansionId !== void 0 && e.ExpansionId !== void 0) return e.ExpansionId - n.ExpansionId; const V = wr(n.No), C = wr(e.No); return V.instance !== C.instance ? V.instance - C.instance : V.mobNo - C.mobNo } const dt = new Map, qr = new Set, r1 = { "color-b1": "color-b1-culled", "color-b2": "color-b2-culled" }, s1 = { "color-b1-culled": "color-b1", "color-b2-culled": "color-b2" }; let Ul = 0, $l = null, ng = !1, Ka = !1; const Xu = "情報の取得に時間がかかっています。再接続しています"; let ta = null, Rt = null; function zI(n) { return new Promise(e => { const t = () => { window.clearTimeout(r), window.removeEventListener("online", t), e() }, r = window.setTimeout(t, n); window.addEventListener("online", t, { once: !0 }) }) } function rg(n) { n && n.lodestone_id ? (Nu(n.lodestone_id), Du(!0), Mu(n.character_name || null)) : (Du(!1), Nu(null), Mu(null)) } async function i1() { let n = 1e3; for (let e = 0; ; e++) { try { const t = await bI(); if (t) { rN(t), rg(await Ok(t)), Ml(!0); return } if (ku) { rg(null), Ml(!0); return } e >= 2 && Ml(!0) } catch (t) { Pe(t, "認証確認失敗(再接続します)", !1) } await zI(n), n = Math.min(n * 2, 3e4) } } async function o1() { let n = 1e3; for (let e = 0; ; e++) { const t = await gN(e); if (t === "ok" || t === "fatal") return; await zI(n), n = Math.min(n * 2, 15e3) } } function a1() { return J().mobs.length === 0 || !Fk() } function sg(n) { n && !Rt && (Rt = document.createElement("div"), Rt.id = "connection-notice", Rt.setAttribute("role", "status"), Rt.textContent = Xu, document.body.appendChild(Rt)), Rt == null || Rt.classList.toggle("hidden", !n) } function c1() { const n = D.loadingOverlay; !n || n.classList.contains("hidden") || (console.warn("Loading timeout: Forcing UI display."), J().initialLoadComplete || hd.emit(), n.classList.add("hidden")) } function KI() { ta !== null && (window.clearInterval(ta), ta = null) } const GI = [{ id: "base", label: "基礎データ", done: () => J().mobs.length > 0 }, { id: "sync", label: "最新データ", done: () => J().initialLoadComplete }], QI = {}; function l1() { const n = D.loadingOverlay; if (!n || n.querySelector(".loading-gem")) return; const e = document.createElement("div"); e.className = "loading-gem", n.insertBefore(e, n.firstChild); const t = document.createElement("ul"); t.className = "loading-steps"; for (const r of GI) { const s = document.createElement("li"); s.className = "loading-step"; const i = document.createElement("span"); i.className = "loading-step-mark"; const o = document.createElement("span"); o.textContent = r.label, s.append(i, o), t.appendChild(s), QI[r.id] = s } n.appendChild(t) } function XI() { for (const n of GI) { const e = QI[n.id]; e && !e.classList.contains("is-done") && n.done() && e.classList.add("is-done") } } function YI() { var n; XI(), (n = D.loadingOverlay) == null || n.classList.add("hidden") } const u1 = { connecting: "サーバー接続中…", synced: "サーバー同期済み", offline: "オフライン" }; let ig = null; function Do() { const n = navigator.onLine ? Bk() ? "synced" : "connecting" : "offline"; n !== ig && (ig = n, document.querySelectorAll('.appnav-btn[data-nav-id="error"]').forEach(e => { e.dataset.sync = n }), document.querySelectorAll(".js-sync-status").forEach(e => { e.textContent = u1[n], e.dataset.sync = n })) } function h1() { l1(), Do(), window.addEventListener("online", Do), window.addEventListener("offline", Do); const n = performance.now(); ta = window.setInterval(() => { if (XI(), Do(), J().initialLoadComplete && YI(), !a1()) { sg(!1), KI(); return } const e = performance.now() - n; if (e >= Ie.LOADING_FORCE_END_MS && c1(), e >= Ie.CONNECTION_NOTICE_MS) { const t = D.loadingOverlay; if (!t || t.classList.contains("hidden")) sg(!0); else { const r = t.querySelector(".loading-text"); r && r.textContent !== Xu && (r.textContent = Xu) } } }, 250) } function og() { const n = document.createElement("div"); n.style.cssText = "position:absolute;top:-9999px;width:100px;height:100px;overflow:scroll;scrollbar-width:thin;", document.body.appendChild(n); const e = n.offsetWidth - n.clientWidth; n.remove(), document.documentElement.style.setProperty("--sbw", `${e}px`) } let ag = !1; async function cg() { var n; if (!(ag || window.__theHuntInitialized)) { ag = !0, window.__theHuntInitialized = !0; try { og(), window.addEventListener("resize", Za(og, 200)), A1(), b1(), Tk(), xT(() => { Bi(), Yu() }), LT(), o1(), i1(), LI(), cs(null), Dk(), Bi(), Yu(), HN(), f1(), v1(), S1(), window.renderMaintenanceStatus = Js, h1() } catch (e) { Pe(e, "アプリ初期化致命的エラー"), (n = D.loadingOverlay) == null || n.classList.add("hidden") } } } function d1() { const e = J().maintenance; if (!e || !e.start || !e.end) return { is_active: !1, scheduled: !1, message: e ? e.message : "" }; const t = new Date(Ve()), r = new Date(e.start), s = new Date(e.end), i = new Date(r.getTime() - Ie.MAINTENANCE_SHOW_BEFORE_MS), o = new Date(s.getTime() + Ie.MAINTENANCE_SHOW_AFTER_MS), c = t >= i && t <= o, l = { is_active: !1, scheduled: !1, start_time: e.start, end_time: e.end, message: e.message || "" }; return c && (t >= r && t <= s ? l.is_active = !0 : t < r ? l.scheduled = !0 : l.ended = !0), l } function Js() { const n = J(), e = d1(), t = document.querySelectorAll(".js-maintenance-content"), r = document.querySelectorAll(".js-telop-content"); let s = !1; e && (e.is_active || e.scheduled || e.ended) && (s = !0), t.forEach(d => { if (d.innerHTML = "", d.classList.toggle("is-maint-time", s), d.classList.toggle("is-maint-empty", !s), !s) { d.textContent = "現在予定されているメンテナンスはありません"; return } const f = zl(e.start_time), p = e.end_time ? zl(e.end_time) : ""; d.textContent = p ? `${f} ～ ${p}` : `${f} ～` }); const i = e && e.message && e.message.trim() !== "" ? e.message : "", o = n.isVerified && n.characterName ? n.characterName : "名無しさん", c = document.getElementById("sidebar-welcome-area"); if (c) { c.textContent = ""; const d = document.createElement("div"); d.className = "sidebar-welcome-msg"; const f = document.createElement("span"); f.className = "sidebar-welcome-name", f.textContent = o, d.appendChild(f), c.appendChild(d) } r.forEach(d => { d.textContent = ""; const f = document.createElement("span"); if (i) { const p = i.split(/\/\/|<br>/i); p.forEach((y, R) => { f.appendChild(document.createTextNode(y)), R < p.length - 1 && f.appendChild(document.createElement("br")) }) } else f.textContent = "メッセージはありません。"; d.appendChild(f) }), document.querySelectorAll('.appnav-btn[data-nav-id="maintenance"]').forEach(d => d.classList.toggle("has-alert", s)), document.querySelectorAll('.appnav-btn[data-nav-id="telop"]').forEach(d => d.classList.toggle("has-alert", n.hasUnreadTelop)); const u = (window.errorLog ? window.errorLog.length : 0) > 0; document.querySelectorAll('.appnav-btn[data-nav-id="error"]').forEach(d => d.classList.toggle("has-alert", u)), document.querySelectorAll('.appnav-btn[data-nav-id="rank"]').forEach(d => d.classList.remove("has-alert")) } let vr = null, lg = "", ug = "", hg = "", dg = ""; function fg(n, e) { n.style.position = "fixed", n.style.right = "auto", n.style.bottom = "auto", n.style.transform = "none", n.style.pointerEvents = "none"; let r = e.clientX + 14, s = e.clientY - n.offsetHeight / 2; r + n.offsetWidth > window.innerWidth - 8 && (r = e.clientX - 14 - n.offsetWidth), s = Math.max(8, Math.min(s, window.innerHeight - n.offsetHeight - 8)), n.style.left = `${r}px`, n.style.top = `${s}px` } function f1() { const n = document.querySelectorAll(".js-moon-clock"), e = document.querySelectorAll(".js-moon-tooltip"); if (n.length === 0 || e.length === 0) return; const t = () => { e.forEach(s => s.classList.remove("is-open")) }, r = window.matchMedia("(hover: hover)"); n.forEach(s => { const i = s.closest(".mobile-clock-moon-wrap"), o = i == null ? void 0 : i.querySelector(".js-moon-tooltip"); o && (s.addEventListener("mouseenter", c => { r.matches && (t(), o.classList.add("is-open"), fg(o, c)) }), s.addEventListener("mousemove", c => { !r.matches || !o.classList.contains("is-open") || fg(o, c) }), s.addEventListener("mouseleave", () => { r.matches && o.classList.remove("is-open") }), s.addEventListener("click", c => { if (c.stopPropagation(), r.matches) return; const l = !o.classList.contains("is-open"); t(), l && o.classList.add("is-open") })) }), document.addEventListener("click", s => { s.target.closest(".mobile-clock-moon-wrap") || t() }) } const mg = 175e3 / 60; let ql = null; function Yu() { ql !== null && clearTimeout(ql); const n = Ve(), e = 6e4 - n % 6e4, t = mg - n % mg, r = Math.min(e, t) + 5; ql = setTimeout(() => { Bi(), Yu() }, r) } function pg(n, e) { if (n.textContent === e) return; n.textContent = ""; const [t, r] = e.split(":"); n.append(t); const s = document.createElement("span"); s.className = "clock-colon", s.textContent = ":", n.append(s, r) } function Bi() { if (document.visibilityState === "hidden") return; const n = new Date(Ve()), e = BT(n), t = Zu(n), r = `${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`, s = `${e.hours}:${e.minutes}`; r === lg && s === ug && t.icon === hg && t.fullName === dg || (lg = r, ug = s, hg = t.icon, dg = t.fullName, vr || (vr = { lt: Array.from(document.querySelectorAll(".js-lt-clock")), et: Array.from(document.querySelectorAll(".js-et-clock")), moon: Array.from(document.querySelectorAll(".js-moon-clock")), moonTooltip: Array.from(document.querySelectorAll(".js-moon-tooltip")) }), vr.lt.forEach(i => pg(i, r)), vr.et.forEach(i => pg(i, s)), vr.moon.forEach(i => { i.textContent !== t.icon && (i.textContent = t.icon); const o = `月齢: ${t.fullName}`; i.getAttribute("aria-label") !== o && i.setAttribute("aria-label", o), i.hasAttribute("title") && i.removeAttribute("title") }), vr.moonTooltip.forEach(i => { i.textContent !== t.fullName && (i.textContent = t.fullName) })) } function ir() { return J().mobsMap } function m1() { const n = document.getElementById("moblist-container"); if (!n) return; n.querySelectorAll(".moblist-item").forEach(t => { Id(t) }) } const gg = new WeakMap; document.addEventListener("scroll", n => { const e = n.target; e instanceof HTMLElement && e.matches("#moblist-container, .mobcard-content") && (e.classList.contains("is-wheeling") || (e.classList.contains("is-scrolling") || e.classList.add("is-scrolling"), window.clearTimeout(gg.get(e)), gg.set(e, window.setTimeout(() => e.classList.remove("is-scrolling"), 120)))) }, { capture: !0, passive: !0 }); function p1() { const n = document.getElementById("moblist-container"); if (!n || n.__warmUpAttached || (n.__warmUpAttached = !0, !window.matchMedia("(hover: hover) and (pointer: fine)").matches) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const e = localStorage.getItem("huntWarmMs"), t = e === null ? 2e3 : Number(e) || 0; if (t <= 0) return; const r = document.createElement("div"); r.id = "warm-dot", document.body.appendChild(r); let s = 0, i = !1, o = !1; const c = () => { if (document.visibilityState !== "visible" || performance.now() >= s) { i = !1; return } o = !o, r.style.transform = o ? "translateX(1px)" : "translateX(0)", requestAnimationFrame(c) }; n.addEventListener("pointermove", l => { l.pointerType === "mouse" && (s = performance.now() + t, i || (i = !0, requestAnimationFrame(c))) }, { passive: !0 }) } function g1() { const n = document.querySelector(".main-content-area"); if (!n || n.__moblistBgWheelAttached) return; n.__moblistBgWheelAttached = !0; const e = Number(localStorage.getItem("huntWheelEase")) || .18, t = Number(localStorage.getItem("huntWheelFirst")) || .3, r = Number(localStorage.getItem("huntWheelRelease")) || 12, s = 30; let i = 0, o = 0, c = null, l = 0; const u = document.createElement("div"); u.id = "moblist-shield", u.addEventListener("pointerdown", () => k(), { passive: !0 }), n.appendChild(u); const d = M => { const O = M.getBoundingClientRect(), H = n.getBoundingClientRect(); return { left: O.left - H.left, top: O.top - H.top, width: O.width, height: O.height } }; let f = 0, p = !0; const y = M => { window.clearTimeout(f), f = window.setTimeout(() => { var O; u.classList.remove("is-on"), (O = document.getElementById("moblist-container")) == null || O.classList.remove("is-wheeling") }, M) }, R = (M, O) => { p = !1, O && (u.style.left = `${O.left}px`, u.style.top = `${O.top}px`, u.style.width = `${O.width}px`, u.style.height = `${O.height}px`, u.classList.add("is-on")), M.classList.contains("is-wheeling") || M.classList.add("is-wheeling"), y(3e3) }, k = () => { c !== null && (cancelAnimationFrame(c), c = null), p = !0, y(60) }, N = M => { const O = document.getElementById("moblist-container"); if (!O) { c = null; return } const H = l ? Math.min(M - l, 50) : 16.67; l = M; const B = o - i; if (!p && Math.abs(B) < r && (p = !0, y(s)), Math.abs(B) < .5) { i = o, O.scrollTop = i, c = null, l = 0, p || (p = !0, y(s)); return } i += B * (1 - Math.pow(1 - e, H / 16.67)), O.scrollTop = i, c = requestAnimationFrame(N) }, V = (M, O, H) => { const B = u.classList.contains("is-on") ? null : d(M); let T = O; H === 1 ? T *= 16 : H === 2 && (T *= M.clientHeight); const E = c === null; E && (i = M.scrollTop, o = i); const I = M.scrollHeight - M.clientHeight; o = Math.max(0, Math.min(I, o + T)), E && (i += (o - i) * t, M.scrollTop = i, l = 0, c = requestAnimationFrame(N)), R(M, B) }, C = document.getElementById("moblist-container"); C && (C.addEventListener("pointerdown", k, { passive: !0 }), localStorage.getItem("huntListWheel") === "native" ? C.addEventListener("wheel", k, { passive: !0 }) : C.addEventListener("wheel", M => { if (!(M.defaultPrevented || M.deltaY === 0 || M.ctrlKey)) { if (M.deltaMode === 0 && Math.abs(M.deltaY) < 40) { k(); return } C.scrollHeight <= C.clientHeight || (M.preventDefault(), V(C, M.deltaY, M.deltaMode)) } }, { passive: !1 })), n.addEventListener("wheel", M => { const O = M; if (O.defaultPrevented || O.deltaY === 0 || O.ctrlKey) return; const H = O.target instanceof Element ? O.target : null; if (!H || H.closest("#moblist-container") || H.closest(".mobcard-card") || H.closest("#manual-modal:not(.hidden), #report-modal:not(.hidden), #auth-modal:not(.hidden)")) return; const B = document.getElementById("moblist-container"); if (!B || B.scrollHeight <= B.clientHeight) return; const T = document.getElementById("mobcard-pane"); T && T.classList.contains("is-active") && window.innerWidth < 900 && H.closest("#mobcard-pane") || V(B, O.deltaY, O.deltaMode) }, { passive: !0 }) } g1(); p1(); const Ga = new WeakMap; let Hr = null; function _1() { const n = document.getElementById("moblist-container"); return n ? (Hr || (Hr = new IntersectionObserver(e => { const t = []; for (const r of e) { const s = r.target, i = s.dataset.mobNo; if (!i) continue; const o = qr.has(i); Ga.set(s, r.isIntersecting); const c = dt.get(i); (c ? Array.from(c).some(u => u.isConnected && u.closest("#moblist-container") && Ga.get(u) === !0) : !1) ? (qr.add(i), o || t.push(i)) : qr.delete(i) } if (t.length > 0) { const r = ir(); for (const s of t) { const i = r.get(s), o = dt.get(s); !i || !o || o.forEach(c => { c.closest("#moblist-container") && hs(c, i) }) } } }, { root: n, rootMargin: "800px 0px", threshold: 0 })), Hr) : null } function Id(n) { var r; if (!n || !n.dataset.mobNo) return; const e = n.dataset.mobNo; let t = dt.get(e); t || (t = new Set, dt.set(e, t)), t.add(n), n.closest("#moblist-container") && ((r = _1()) == null || r.observe(n)) } function Ju(n) { if (!n || !n.dataset.mobNo) return; const e = n.dataset.mobNo; n.closest("#moblist-container") && (Hr == null || Hr.unobserve(n), Ga.delete(n)); const t = dt.get(e); if (t) { if (t.delete(n), t.size === 0) { dt.delete(e), qr.delete(e); return } Array.from(t).some(s => s.isConnected && s.closest("#moblist-container") && Ga.get(s) === !0) || qr.delete(e) } } function hs(n, e) { var u, d; if (document.visibilityState === "hidden") { Ka = !0; return } const t = e.repopInfo || {}; let r = ""; if (e.spawn_cull_status) for (const f in e.spawn_cull_status) { const p = e.spawn_cull_status[f], y = ((u = p.culled_at) == null ? void 0 : u.seconds) || 0, R = ((d = p.uncull_at) == null ? void 0 : d.seconds) || 0, k = p.reporter_id || ""; r += `${f}:${y},${R},${k};` } const s = `${e.memo_updated_at || 0}:${e.memo_text || ""}`, i = Math.floor(t.elapsedPercent || 0), o = `${t.status}|${t.timeRemaining}|${i}|${t.isInConditionWindow}|${r}|${s}|${J().lodestoneId || ""}`; if (n._lastStateHash === o) return; n._lastStateHash = o; const c = n.classList.contains("mobcard-card"), l = n.classList.contains("moblist-item"); if (c) { const f = Ji(e); ad(n, e, f), od(n, e, f), cd(n, e), EI(n, e), _I(n, e), yI(n, e) } else l && II(n, e) } const Td = function () { const n = ir(); for (const e of qr) { const t = dt.get(e), r = n.get(e); t && r && t.forEach(s => hs(s, r)) } Qa(n) }; function Qa(n) { const e = D.pcRightDetail || document.getElementById("mobcard-detail"); if (!(!e || e.offsetParent === null) && e.dataset.renderedMobNo && e.dataset.renderedMobNo !== "none") { const t = e.firstElementChild, r = n.get(e.dataset.renderedMobNo); t && r && hs(t, r) } } const y1 = Za(() => { Xa({ immediate: !0 }) }, 200), Xa = (n = {}) => { const { immediate: e = !1 } = n; e ? _i() : y1() }, Wn = new Set; let Ct = null, xo = 0; function E1(n, e) { if (e.length === 0) return; Ct || (Ct = document.createElement("div"), Ct.id = "moblist-ghosts", document.body.appendChild(Ct)), Ct.style.left = `${n.left}px`, Ct.style.top = `${n.top}px`, Ct.style.width = `${n.width}px`, Ct.style.height = `${n.height}px`; const t = []; for (const { node: r, rect: s, gy: i } of e) { const o = r.cloneNode(!0); o.className = r.className.replace(/\bis-(entering|moving|flash)\b/g, "").trim() + " moblist-ghost", o.removeAttribute("id"), o.style.cssText = `position:absolute;left:${s.left - n.left}px;top:${s.top - n.top}px;width:${s.width}px;height:${s.height}px;margin:0;--gy:${i}px;`, Ct.appendChild(o), t.push(o) } window.setTimeout(() => t.forEach(r => r.remove()), 400) } const wd = function () { if (!D.pcLeftList) return; const n = D.pcLeftList, e = t1(), t = { MAX_OVER: [], WINDOW: [], NEXT: [], MAINTENANCE: [] }; e.forEach(C => { t[Oi(C)].push(C) }); const r = [], s = Array.from(n.children), i = new Map; s.forEach(C => { C.classList.contains("is-moving") && C.classList.remove("is-moving"), C.style.transform = "", C.style.transition = "", C.style.opacity = "", C.dataset.mobNo ? i.set(`mob-${C.dataset.mobNo}`, C) : C.dataset.groupKey && i.set(`header-${C.dataset.groupKey}`, C) }); const o = ++xo, c = new Map, l = window.matchMedia("(prefers-reduced-motion: reduce)").matches, u = n.getBoundingClientRect(), d = u.top - 120, f = u.bottom + 120; !l && s.length > 0 && s.forEach(C => c.set(C, C.getBoundingClientRect())); const p = new Map, y = []; let R = 0;["MAX_OVER", "WINDOW", "NEXT", "MAINTENANCE"].forEach(C => { const M = t[C]; if (C === "MAINTENANCE" && M.length === 0) return; const O = JN[C], H = `header-${C}`; let B = i.get(H); const T = !!B, E = Wn.has(C); if (!B) { B = document.createElement("div"), B.className = "moblist-group-header status-group-separator", B.dataset.groupKey = C, B.setAttribute("role", "button"), B.setAttribute("tabindex", "0"), B.title = "クリックで折りたたみ / 展開"; const v = document.createElement("span"); v.className = "status-group-label", v.textContent = O, B.appendChild(v); const w = document.createElement("span"); w.className = "status-group-count", B.appendChild(w); const S = document.createElement("span"); S.className = "status-group-toggle-icon", S.textContent = "▼", B.appendChild(S); const _ = () => { Wn.has(C) ? Wn.delete(C) : Wn.add(C), wd() }; B.addEventListener("click", _), B.addEventListener("keydown", Q => { (Q.key === "Enter" || Q.key === " ") && (Q.preventDefault(), _()) }) } B.classList.toggle("is-collapsed", E); const I = B.querySelector(".status-group-count"); I && (I.textContent = String(M.length)), p.set(C, B), r.push(B), E || M.forEach(v => { const w = `mob-${v.No}`; let S = i.get(w); if (!S && (S = gI(v), s.length > 0 && !l)) if (T) y.push({ row: S, key: C }); else { const Q = S; Q.classList.add("is-entering"), Q.style.animationDelay = `${Math.min(R++, 8) * 18}ms`, Q.addEventListener("animationend", () => { Q.classList.remove("is-entering"), Q.style.animationDelay = "" }, { once: !0 }) } const _ = S.dataset.groupKey; if (S.dataset.groupKey = C, _ && _ !== C && !l && (C === "WINDOW" || C === "MAX_OVER")) { const Q = S; Q.classList.remove("is-flash"), requestAnimationFrame(() => { Q.classList.add("is-flash"), window.setTimeout(() => Q.classList.remove("is-flash"), 1e3) }) } r.push(S) }) }); const N = new Set(r), V = s.filter(C => !N.has(C)); for (let C = 0; C < r.length; C++) { const M = r[C], O = n.children[C]; O !== M && n.insertBefore(M, O || null), M.dataset.mobNo && Id(M) } for (; n.children.length > r.length;) { const C = n.lastChild; C.dataset && C.dataset.mobNo && Ju(C), n.removeChild(C) } if (c.size > 0 && !l) { const C = Math.max(u.height, 200), M = r.map(I => I.getBoundingClientRect()), O = new Map; r.forEach((I, v) => O.set(I, M[v])); const H = []; for (const I of V) { const v = c.get(I); if (!v || v.bottom < d || v.top > f) continue; const w = p.get(I.dataset.groupKey || ""), S = w ? O.get(w) : void 0, _ = S ? Math.max(-C, Math.min(C, S.top - v.top)) : 0; if (H.push({ node: I, rect: v, gy: _ }), H.length >= 24) break } E1(u, H); const B = []; y.forEach(({ row: I, key: v }, w) => { const S = p.get(v), _ = S ? O.get(S) : void 0, Q = O.get(I); if (!_ || !Q || Q.bottom < d || Q.top > f) return; const we = Math.max(-C, Math.min(C, _.top - Q.top)); I.style.transition = "none", I.style.transform = `translateY(${we}px)`, I.style.opacity = "0", B.push({ row: I, idx: w }) }); const T = []; let E = !1; if (r.forEach((I, v) => { const w = c.get(I); if (!w) return; const S = M[v], _ = w.bottom >= d && w.top <= f, Q = S.bottom >= d && S.top <= f; if (!_ && !Q) return; const we = w.top - S.top; if (Math.abs(we) < 2) return; I.dataset.mobNo || (E = !0); const ws = Math.max(-C, Math.min(C, we)); I.style.transition = "none", I.style.transform = `translateY(${ws}px)`, T.push(I) }), T.length > 0 || B.length > 0) { const I = E || H.length > 0 ? 160 : 0; n.offsetHeight, requestAnimationFrame(() => { if (o !== xo) return; T.forEach(w => { if (!w.isConnected) return; w.style.transition = "", w.classList.add("is-moving"), w.style.transform = ""; const S = () => w.classList.remove("is-moving"), _ = Q => { Q.target !== w || Q.propertyName !== "transform" || (w.removeEventListener("transitionend", _), S()) }; w.addEventListener("transitionend", _), window.setTimeout(S, 280) }); const v = () => { o === xo && B.forEach(({ row: w, idx: S }) => { if (!w.isConnected) return; const _ = Math.min(S, 10) * 12; w.style.transition = `transform 0.24s var(--ease-snap) ${_}ms, opacity 0.18s ease-out ${_}ms`, w.style.transform = "", w.style.opacity = "", window.setTimeout(() => { o === xo && (w.style.transition = "") }, 300 + _) }) }; I > 0 && B.length > 0 ? window.setTimeout(v, I) : v() }) } } e1(e) }; function JI() { const n = document.getElementById("mobcard-detail"), e = document.getElementById("mobcard-pane"); if (!n || !e) return; const t = J().openMobCardNo; if (t) { let r = null, s = !1; if (n.dataset.renderedMobNo !== String(t)) { const i = ir().get(String(t)); if (i) { const o = n.querySelector(".mobcard-card"); o && Ju(o), n.innerHTML = ""; const c = Ck(i, !0); n.appendChild(c), Id(c), n.dataset.renderedMobNo = String(t), r = c, s = !0 } } else r = n.querySelector(".mobcard-card"); if (r) if (s) { const i = r; requestAnimationFrame(() => { i.isConnected && i.classList.add("is-open") }) } else r.classList.add("is-open"); e.classList.add("is-active"), window.innerWidth < 1024 && document.body.classList.add("body-lock") } else { const r = n.querySelector(".mobcard-card"); r && r.classList.remove("is-open"), n.dataset.renderedMobNo !== "none" && (r && Ju(r), n.innerHTML = window.innerWidth >= 1024 ? '<div class="text-center text-gray-500 mt-20 text-sm">モブを選択すると詳細が表示されます</div>' : "", n.dataset.renderedMobNo = "none"), e.classList.remove("is-active"), document.body.classList.remove("body-lock") } } function Ya() { J().initialLoadComplete && (JI(), Qa(ir())) } function _i(n = {}) { const { isInitialLoad: e = !1 } = n; if (document.visibilityState === "hidden" && !e) { Ka = !0; return } if (!J().initialLoadComplete && !e) return; const r = document.activeElement; let s = null, i = null, o = null, c = null; if (r && r.closest(".mobcard-card, .moblist-item") && (s = r.closest(".mobcard-card, .moblist-item").dataset.mobNo || null, (r.tagName === "INPUT" || r.tagName === "TEXTAREA") && (i = r.dataset.action || null, o = r.selectionStart, c = r.selectionEnd)), D.pcLeftList && wd(), JI(), e && YI(), m1(), Td(), s) { const l = dt.get(String(s)); if (l && i) for (const u of l) { const d = u.querySelector(`input[data-action="${i}"], textarea[data-action="${i}"]`); if (d) { if (d.focus(), o !== null && c !== null) try { d.setSelectionRange(o, c) } catch { } break } } } } let Ja = 0, yi = 0; const I1 = 125, _g = 100, Ei = function (n = !1) { if (document.visibilityState === "hidden" && !n) return; const e = J(), t = Date.now(), r = Ve() / 1e3, s = n || t - Ja >= Ie.TIER_B_UPDATE_INTERVAL - _g, i = n || t - yi >= bg - _g; if (!s && !i) return; const o = WI(); let c = !1; const l = !e.notificationEnabled && Wn.size > 0, u = e.openMobCardNo; s ? (o.forEach(d => { const f = d.repopInfo; !f || f.status === "Maintenance" || l && d.No !== u && Wn.has(Oi(d)) || (yg(d, r, e), Wa(d) && (c = !0), Ha(d)) }), Ja = t, yi = t) : (o.forEach(d => { const f = d.repopInfo; if (!f || f.status === "Maintenance" || l && d.No !== u && Wn.has(Oi(d))) return; const p = f.nextBoundarySec || f.maxRepop || 0; p && p - r <= I1 && (yg(d, r, e), Wa(d) && (c = !0), Ha(d)) }), yi = t), c && (za(), wd()), document.visibilityState === "visible" && Td() }, yg = function (n, e, t) { const r = n.repopInfo; if (!r) return !1; let s = !1; const i = r.status; if (r.nextBoundarySec && e >= r.nextBoundarySec || r.maxRepop && e >= r.maxRepop && r.status !== "MaxOver" || r.minRepop && e >= r.minRepop && r.status === "Next") n.repopInfo = ec(n, t.maintenance), s = !0; else if (r.maxRepop && e >= r.maxRepop) r.status = "MaxOver", r.elapsedPercent = 100, r.timeRemaining = ra(e - r.maxRepop); else { const c = !!(n.moonPhase || n.timeRange || n.timeRanges || n.weatherSeedRange || n.weatherSeedRanges || n.conditions); if (r.timeRemaining = ra(Wl({ status: String(r.status), now: e, minRepop: r.minRepop || 0, maxRepop: r.maxRepop || 0, hasCondition: c, nextConditionSec: r.nextConditionSpawnDate ? r.nextConditionSpawnDate.getTime() / 1e3 : null, windowEndSec: r.conditionWindowEnd ? r.conditionWindowEnd.getTime() / 1e3 : null, isInWindow: !!r.isInConditionWindow, fallbackSec: r.maxRepop || r.nextBoundarySec || e })), r.minRepop && r.maxRepop) { const l = r.maxRepop - r.minRepop; r.elapsedPercent = l <= 0 || e < r.minRepop ? 0 : Math.min(100, (e - r.minRepop) / l * 100) } } return i !== n.repopInfo.status && (s = !0), fN(n, e), s }; function na(n, e = "error") { e === "error" && console.error(n); let t = document.getElementById("toast-container"); t || (t = document.createElement("div"), t.id = "toast-container", t.className = "toast-container-wrapper", document.body.appendChild(t)); const r = document.createElement("div"), s = e === "error" ? "toast-error" : e === "success" ? "toast-success" : "toast-info"; r.className = `toast-item-base ${s} opacity-0 translate-x-full whitespace-pre-wrap`, r.textContent = n, r.style.setProperty("--toast-ms", `${Ie.TOAST_DURATION}ms`), t.appendChild(r), requestAnimationFrame(() => { requestAnimationFrame(() => { r.classList.remove("translate-x-full", "opacity-0") }) }), setTimeout(() => { r.classList.add("translate-x-full", "opacity-0"); const i = () => { r.parentElement && r.remove() }; r.addEventListener("transitionend", i, { once: !0 }), setTimeout(i, 500) }, Ie.TOAST_DURATION) } function ZI(n) {
  n.success ? na("討伐報告を送信しました", "success") : n.code === "permission-denied" || n.error && n.error.includes("permission") ? (na(`アクセス権限エラーが発生しました。
再度認証を行ってください。`, "error"), Nc()) : na("報告エラー: " + (n.error || "不明なエラー"), "error")
} async function T1(n) { const e = await RI(n, new Date(Ve()).toISOString()); ZI(e) } async function w1(n) { n.preventDefault(); const e = n.target, t = parseInt(e.dataset.mobNo, 10), r = e.elements.namedItem("kill-time").value, s = await RI(t, r); ZI(s), s.success && Dr() } function Eg(n, e) { if (n.dataset.isCulled = String(e), e) { for (const [t, r] of Object.entries(r1)) if (n.classList.contains(t)) { n.classList.replace(t, r); break } } else for (const [t, r] of Object.entries(s1)) if (n.classList.contains(t)) { n.classList.replace(t, r); break } } function Ig(n, e, t, r) { const s = J(), i = n % 10, o = `${e}_${i}`; s.mobLocations || (s.mobLocations = {}), s.mobLocations[o] || (s.mobLocations[o] = {}), s.mobLocations[o][t] || (s.mobLocations[o][t] = {}); const c = Ve(), l = { toMillis: () => c, seconds: Math.floor(c / 1e3) }; r ? s.mobLocations[o][t].culled_at = l : s.mobLocations[o][t].uncull_at = l, s.mobLocations[o][t].reporter_id = s.lodestoneId, s.mobs.forEach(u => { u.area === e && u.No % 10 === i && (u.spawn_cull_status = s.mobLocations[o]) }), qt.set(qt.get() + 1) } function Tg(n) { const e = n.target, t = e.closest(".spawn-point"); if (!t) return; const r = J(); if (!r.isVerified) { Nc(); return } if (t.dataset.isInteractive !== "true" || t.dataset.isLastone === "true") return; const s = e.closest(".mobcard-card"); if (!s) return; n.preventDefault(), n.stopPropagation(); const i = parseInt(s.dataset.mobNo, 10), o = r.mobs.find(p => p.No === i); if (!o) return; const c = t.dataset.locationId, l = o.area; if (window.matchMedia("(hover: none)").matches) { const p = Date.now(), y = p - Ul; if (c === $l && y < Ie.CLICK_THRESHOLD) Ul = 0, $l = null; else { Ul = p, $l = c; return } } const f = !(t.dataset.isCulled === "true"); Eg(t, f), Ig(i, l, c, f), zk(i, l, c, f).then(p => { p != null && p.success || (Eg(t, !f), Ig(i, l, c, !f)) }) } function v1() { if (ng) return; const n = document.getElementById("moblist-container"); n && n.addEventListener("click", Tg); const e = document.getElementById("mobcard-detail"); e && e.addEventListener("click", Tg), ng = !0 } function S1() { let n = window.innerWidth; window.addEventListener("resize", Za(() => { const t = window.innerWidth; n >= Ie.BREAKPOINT_PC != t >= Ie.BREAKPOINT_PC && (n = t, Xa()) }, Ie.DEBOUNCE_DELAY)), document.body.addEventListener("click", t => { const r = t.target, s = r.closest(".appnav-btn[data-nav-id]"); if (s) { const o = s.dataset.navId; if (o === "notify") return; if (t.preventDefault(), t.stopPropagation(), o === "home") { st(); const c = document.getElementById("moblist-container"); c && c.scrollTo({ top: 0, behavior: "smooth" }), rt("home") } else WN(o); return } if (r.closest(".area-filter-btn")) { t.stopPropagation(), $N(t); return } if (r.closest(".appnav-logo")) { window.location.reload(); return } }), D.reportForm && D.reportForm.addEventListener("submit", w1), document.body.addEventListener("input", t => { const r = t.target; (r.classList.contains("mobcard-memo-input") || r.matches("[data-action='save-memo']")) && ld(r) }), document.body.addEventListener("change", async t => { const r = t.target; if (r.classList.contains("mobcard-memo-input") || r.matches("[data-action='save-memo']")) { const s = parseInt(r.dataset.mobNo, 10), i = r.value.replace(/[\r\n]/g, "").trim(); if (!isNaN(s)) { if (!J().isVerified) { r.value = "", Nc(); return } const o = ir(), c = o == null ? void 0 : o.get(String(s)); if (c) { c.memo_text = i, c.memo_updated_at = Math.floor(Ve() / 1e3); const l = dt.get(String(s)); l && l.forEach(u => hs(u, c)) } await Wk(s, i) } } }), document.body.addEventListener("keydown", t => { const r = t.target; (r.classList.contains("mobcard-memo-input") || r.matches("[data-action='save-memo']")) && t.key === "Enter" && !t.isComposing && r.blur() }); let e = 0; document.body.addEventListener("touchstart", t => { t.target.closest(".report-side-bar") && (e = t.changedTouches[0].screenX) }, { passive: !0 }), document.body.addEventListener("touchend", t => { const s = t.target.closest(".report-side-bar"); if (s && t.changedTouches[0].screenX - e > 30) { const o = parseInt(s.dataset.mobNo, 10); s.dataset.reportType === "modal" ? AI(o) : s.click() } }, { passive: !0 }) } function A1() { ud.subscribe(() => Js()), window.addEventListener("pageshow", r => { r.persisted && (cs(null), document.querySelectorAll(".appnav-rank-item.appnav-active").forEach(s => s.classList.remove("appnav-active"))) }); let n = !1; hd.on(() => { var r; try { if (n) { Js(), tg(), _i(), Ja = 0, yi = 0, Ei(); return } n = !0, Js(), Ed(), Bi(), _i({ isInitialLoad: !0 }), Ja = 0, yi = 0, Ei(), !localStorage.getItem("has_visited") && (localStorage.setItem("has_visited", "true"), window.openUserManual && window.openUserManual()) } catch (s) { console.error("初期ロード処理失敗:", s), (r = D.loadingOverlay) == null || r.classList.add("hidden") } }); const e = vI.on(r => { var i; e(), KI(); const s = D.loadingOverlay; if (s) { const o = s.querySelector(".loading-spinner"); o && o.classList.add("u-hidden"), (i = s.querySelector(".loading-gem")) == null || i.classList.add("hidden"); const c = s.querySelector(".loading-text"); c && (c.classList.add("u-pre-wrap", "u-text-error"), c.textContent = r) } }); TI.subscribe(() => Js()), Jo.on(({ mobNos: r }) => { const s = ir(); if (!s) return; let i = !1; r.forEach(o => { const c = s.get(String(o)); if (!c) return; Ha(c); const l = dt.get(String(o)); l && l.forEach(u => hs(u, c)), Wa(c) && (i = !0) }), Qa(s), i && (za(), Xa()) }), SI.on(({ mobNo: r, mob: s }) => { const i = ir(); if (!i) return; const o = dt.get(String(r)); o && o.forEach(c => hs(c, s)), Qa(i), Wa(s) && (za(), Xa()) }), Ts.subscribe(() => { hN(), tg(), _i() }), Zo.on(() => Ei()); let t = !1; qt.subscribe(() => { Td(), !t && J().mobs.some(r => r.mapImage) && (t = !0, Ik(J().mobs)) }), kc.on(({ message: r, type: s }) => { na(r, s) }) } function b1() { [document.getElementById("moblist-container"), document.getElementById("mobcard-detail")].filter(Boolean).forEach(t => t.addEventListener("click", R1)); const e = document.getElementById("mobcard-pane"); e && e.addEventListener("click", t => { st(), t.target === e && window.innerWidth < Ie.BREAKPOINT_PC && (cs(null), Ya()) }) } function R1(n) { const e = n.target, t = e.closest(".moblist-item, .mobcard-card"); if (!t) return; const r = parseInt(t.dataset.mobNo, 10), s = J().mobs.find(o => o.No === r); if (!s) return; const i = e.closest(".moblist-report-btn"); if (i) { if (n.preventDefault(), n.stopPropagation(), !J().isVerified) { Nc(); return } (i.dataset.reportType || (s.rank === "A" ? "instant" : "modal")) === "modal" ? AI(r) : T1(r); return } if (e.closest('[data-action="close-card"]')) { n.stopPropagation(), st(), cs(null), Ya(); return } if (e.closest(".moblist-item") || e.classList.contains("mobcard-card")) { st(), CN(); const o = J().openMobCardNo; cs(o === r ? null : r), Ya() } } window.appInterval && clearInterval(window.appInterval); window.appInterval = setInterval(() => { document.visibilityState !== "hidden" && Ei() }, bg); document.addEventListener("visibilitychange", () => { document.visibilityState === "visible" && (Bi(), Ei(!0), Ka && (Ka = !1, za(), _i())) }); document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", cg) : queueMicrotask(cg);
//# sourceMappingURL=index-Cok5g3G0.js.map
