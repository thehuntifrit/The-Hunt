(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const tf="https://icy-resonance-2526.the-hunt-ifrit.workers.dev/",r_=3,s_=2,i_=3e3,o_=60*60*1e3,a_=10*60*1e3;let nf=0;function ke(){return Date.now()+nf}const rf=[];function c_(n){rf.push(n)}let ea=!1,Pu=!1;async function ta(){if(!ea){ea=!0;try{let n=null;const e=Pu?s_:r_;for(let t=0;t<e;t++)try{const r=Date.now(),s=await fetch(`${tf}time?_=${r}`,{cache:"no-store"});if(!s.ok)continue;const i=await s.json(),o=Date.now(),c=o-r;if(typeof i.t!="number"||c>i_)continue;const l=i.t+c/2-o;(!n||c<n.rtt)&&(n={rtt:c,offset:l})}catch{}n&&(nf=n.offset,Pu=!0,rf.forEach(t=>{try{t()}catch{}}))}finally{ea=!1}}}let ku=!1;function l_(){if(ku)return;ku=!0,ta(),setInterval(()=>void ta(),o_);let n=0;document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){n=Date.now();return}if(!n)return;const e=Date.now()-n;n=0,e>=a_&&ta()})}const Qe=175,Vt=1400,Yi=Qe*24,Ca=Yi*32,Nu=Yi*4,u_=20.57142857142857,Qs=5e3,sf=20,of=2917,h_=.6;function Or(n){if(!n)return null;if(n instanceof Date)return n;if(typeof n=="object"&&typeof n.toDate=="function")return n.toDate();if(typeof n=="object"&&n.seconds!==void 0)return new Date(n.seconds*1e3);const e=new Date(n);return isNaN(e.getTime())?null:e}function d_(n){n<0&&(n=0);const e=Math.floor(n/3600),t=Math.floor(n%3600/60),r=s=>s.toString();return{d:"0",h:r(e),m:r(t),rawH:e,rawM:t}}function hi(n){n<0&&(n=0);const e=Math.floor(n/3600),t=Math.floor(n%3600/60);return`${String(e).padStart(3," ")}:${String(t).padStart(2,"0")}`}function os(n,e){let t;return function(...s){clearTimeout(t),t=setTimeout(()=>n(...s),e)}}function f_(n=new Date){const e=n.getTime(),t=Qe*1e3,i=Math.floor(e/t)%24,o=e%t,c=t/60,l=Math.floor(o/c);return{hours:i.toString().padStart(2,"0"),minutes:l.toString().padStart(2,"0")}}function p_(n){return Math.floor(n/Qe)%24}function m_(n){return Math.floor(n/Qe)*Qe}function g_(n){return Math.floor(n/Vt)*Vt}function af(n){return n*u_/86400%32+1}function Tc(n=new Date){const e=n.getTime()/1e3,t=af(e);let r=null,s="🌑",i="新月";return t>=32.5||t<4.5?(r="新月",s="🌑",i="新月"):t<8.5?(s="🌒",i="三日月"):t<12.5?(s="🌓",i="上弦の月"):t<16.5?(s="🌔",i="十三夜"):t<20.5?(r="満月",s="🌕",i="満月"):t<24.5?(s="🌖",i="十六夜"):t<28.5?(s="🌗",i="下弦の月"):(s="🌘",i="二十六夜"),{phase:t,label:r,icon:s,fullName:i}}function __(n=new Date){const e=Math.floor(n.getTime()/1e3),t=Math.floor(e/Qe),r=Math.floor(t/24);let s=t%24-t%8;s=(s+8)%24;const i=r*100+s,o=i<<11^i;return((o>>>8^o)>>>0)%100}const y_=1e4,Ls=new Map;function E_(n){const e=Math.floor(n/Vt);let t=Ls.get(e);return t===void 0&&(Ls.size>=y_&&Ls.clear(),t=__(new Date(e*Vt*1e3)),Ls.set(e,t)),t}function T_(n,e){if(n.weatherSeedRange){const[t,r]=n.weatherSeedRange;return e>=t&&e<=r}return n.weatherSeedRanges?n.weatherSeedRanges.some(([t,r])=>e>=t&&e<=r):!1}function Ds(n,e){const t=p_(e),{start:r,end:s}=n;return r<s?t>=r&&t<s:t>=r||t<s}function Mu(n,e){if(n.conditions){const t=af(e),{firstNight:r,otherNights:s}=n.conditions;return r!=null&&r.timeRange&&w_(t)?Ds(r.timeRange,e):s!=null&&s.timeRange&&v_(t)?Ds(s.timeRange,e):!1}return n.timeRange?Ds(n.timeRange,e):n.timeRanges?n.timeRanges.some(t=>Ds(t,e)):!0}function w_(n){return n>=32.5||n<1.5}function v_(n){return n>=1.5&&n<4.5}function I_(n,e){const t=Tc(new Date(n*1e3)).phase;let r=e-t;r<0&&(r+=32);let s=n+r*Yi;return s<n&&(s+=Ca),s}function*A_(n,e,t){var l;const r=(((l=n.weatherDuration)==null?void 0:l.minutes)||0)*60;if(!n.weatherSeedRange&&!n.weatherSeedRanges){yield[e,t];return}const s=sf*24*3600,i=h=>T_(n,E_(h));let o=0,c=g_(e);if(i(c)){const h=e-s;for(;;){const f=c-Vt;if(f<h||!i(f))break;c=f}}for(;c<t&&!(o++>Qs);){let h=null;for(;c<t&&!(o++>Qs);){if(i(c)){h=c;break}if(c+=Vt,c-e>s)break}if(h===null)break;let f=h+Vt;for(;i(f)&&!(o++>Qs);)f+=Vt;if(f-h>=r){const p=Math.max(h+r,e),m=Math.min(f,t);p<m&&(yield[p,m])}c=f}}function*S_(n,e,t){if(!n.timeRange&&!n.timeRanges&&!n.conditions){yield[e,t];return}let r=m_(e),s=0;for(;r<t&&!(s++>Qs);)if(Mu(n,r)){const i=r;let o=r+Qe,c=o;for(;c<t+Qe&&Mu(n,c);)o+=Qe,c+=Qe;const l=Math.max(i,e),h=Math.min(o,t);l<h&&(yield[l,h]),r=o}else r+=Qe}function C_(n,e,t,r=0){const s=[];if(!n.moonPhase)s.push([e,t]);else{const i=n.moonPhase==="新月"?32.5:16.5,o=Tc(new Date(e*1e3)).phase;if(n.moonPhase==="新月"&&(o>=32.5||o<4.5)||n.moonPhase==="満月"&&o>=16.5&&o<20.5){let l=e-(o-i)*Yi;for(;l>e;)l-=Ca;const h=l+Nu;h>e&&s.push([e,h])}let c=I_(e,i);for(;c<t;)s.push([c,c+Nu]),c+=Ca}for(const[i,o]of s){const c=A_(n,i,o);for(const[l,h]of c){const f=S_(n,l,h);for(const[p,m]of f){const _=Math.max(p,e),C=m;if(_<C){if(r>0&&C<=r)continue;return{start:_,end:C}}}}}return null}function Lu(n){if(n.isInWindow&&n.windowEndSec!==null&&n.status!=="Maintenance")return n.windowEndSec-n.now;switch(n.status){case"MaxOver":return n.now-n.maxRepop;case"Next":return(n.hasCondition&&n.nextConditionSec!==null&&n.nextConditionSec>n.minRepop?n.nextConditionSec:n.minRepop)-n.now;case"PopWindow":return n.maxRepop-n.now;case"NextCondition":return(n.nextConditionSec??n.maxRepop)-n.now;default:return n.fallbackSec-n.now}}function Kr(n,e,t={}){var v;const{forceRecalc:r=!1}=t,s=ke()/1e3,i=n.last_kill_time||0,o=e&&e.maintenance?e.maintenance:e;if(!o||!o.start)return Du("Unknown");const c=Or(o.start);if(!c)return Du("Unknown");const{minRepop:l,maxRepop:h,appliedFactor:f}=uf(n,i,o,s),p=Or(o.serverUp||o.end),m=p?p.getTime()/1e3:0,_=c.getTime()/1e3,C=new Date(l*1e3);let R="Unknown",P="";const N=null;let D=null,x=null,B=!1;const ee=!!(n.moonPhase||n.timeRange||n.timeRanges||n.weatherSeedRange||n.weatherSeedRanges||n.conditions);if(!r&&n.repopInfo&&n.repopInfo.nextBoundarySec&&Number.isFinite(n.repopInfo.nextBoundarySec)&&n.repopInfo.minRepop===l&&n.repopInfo.maxRepop===h&&s<n.repopInfo.nextBoundarySec){const A=n.repopInfo;s>=h?A.elapsedPercent=100:s>=l&&h>l?A.elapsedPercent=Math.min(100,Math.floor((s-l)/(h-l)*100)):A.elapsedPercent=0;const E=A.nextConditionSpawnDate?A.nextConditionSpawnDate.getTime()/1e3:null,ue=A.conditionWindowEnd?A.conditionWindowEnd.getTime()/1e3:null;return A.timeRemaining=hi(Lu({status:String(A.status),now:s,minRepop:l,maxRepop:h,hasCondition:ee,nextConditionSec:E,windowEndSec:ue,isInWindow:!!A.isInConditionWindow,fallbackSec:A.nextBoundarySec??s})),A}if(ee){let A=r;if(n._spawnCache?(n._spawnCache.appliedFactor!==f||n._spawnCache.minRepop!==l||s>=n._spawnCache.end)&&(A=!0):A=!0,A){const E=Math.max(l,s),ue=E-18e3,dt=E+sf*24*3600,hr=C_(n,ue,dt,E);hr?n._spawnCache={appliedFactor:f,minRepop:l,start:hr.start,end:hr.end}:n._spawnCache=null}if(n._spawnCache){const E=Math.max(n._spawnCache.start,l),ue=n._spawnCache.end;E<ue&&(D=new Date(E*1e3),x=new Date(ue*1e3),B=s>=E&&s<ue&&s>=l)}}let Y=0;s>=h?(R="MaxOver",Y=100):s<l?R="Next":(R="PopWindow",Y=h<=l?0:Math.min(100,Math.floor((s-l)/(h-l)*100)),ee&&D&&D.getTime()/1e3>s&&(R="NextCondition")),B&&s>=l&&R!=="MaxOver"&&(R="ConditionActive"),P=hi(Lu({status:R,now:s,minRepop:l,maxRepop:h,hasCondition:ee,nextConditionSec:D?D.getTime()/1e3:null,windowEndSec:x?x.getTime()/1e3:null,isInWindow:B,fallbackSec:h}));const w=!!(c&&s>=_+1800&&!(m>_&&s>=m));let y=!1;_&&s<_+1800&&(l>=_||D&&D.getTime()/1e3>=_)&&(y=!0),(w||y)&&(R="Maintenance");const I=[l,h,D?D.getTime()/1e3:null,x?x.getTime()/1e3:null,_,_+1800,m>_?m:null].filter(A=>A!==null&&A>s).reduce((A,E)=>Math.min(A,E),1/0);return{minRepop:l,maxRepop:h,elapsedPercent:Y,timeRemaining:P,conditionRemaining:N,status:R,nextMinRepopDate:C,nextConditionSpawnDate:D,conditionWindowEnd:x,isInConditionWindow:B,isMaintenanceStop:w,isBlockedByMaintenance:y,maintStart:_,maintEnd:m||(((v=Or(o==null?void 0:o.end))==null?void 0:v.getTime())??0)/1e3,nextBoundarySec:I}}const b_=Array.from({length:60},(n,e)=>e<10?`0${e}`:String(e)),pt=n=>b_[n]??String(n).padStart(2,"0");function cf(n){return n instanceof Date?n:typeof n=="string"?new Date(n):new Date(n*1e3)}function ba(n){if(!n)return"--/-- --:--";const e=cf(n);return`${pt(e.getMonth()+1)}/${pt(e.getDate())} ${pt(e.getHours())}:${pt(e.getMinutes())}`}function lf(n){if(!n)return"--/-- --:--:--";const e=cf(n);return`${pt(e.getMonth()+1)}/${pt(e.getDate())} ${pt(e.getHours())}:${pt(e.getMinutes())}:${pt(e.getSeconds())}`}function Du(n){return{minRepop:null,maxRepop:null,elapsedPercent:0,timeRemaining:"",status:n||"Unknown",nextMinRepopDate:null,nextConditionSpawnDate:null,conditionWindowEnd:null,conditionRemaining:null,isInConditionWindow:!1,isMaintenanceStop:!1,isBlockedByMaintenance:!1,nextBoundarySec:null}}function uf(n,e,t,r){var p,m;const s=t&&t.maintenance?t.maintenance:t,i=n.repopSeconds,o=n.maxRepopSeconds;if(!s||!s.start)return{minRepop:e+i,maxRepop:e+o,appliedFactor:1};const c=(((p=Or(s==null?void 0:s.start))==null?void 0:p.getTime())??0)/1e3,l=n.rank==="F";let h=(((m=Or((s==null?void 0:s.serverUp)||(s==null?void 0:s.end)))==null?void 0:m.getTime())??0)/1e3;const f=r>=c&&r<c+1800;if(f&&h>c)return{minRepop:e+i,maxRepop:e+o,appliedFactor:1};if(r>=c&&!f&&h<=c&&(h=c),e===0||e<=h){const _=l?1:h_;return{minRepop:h+i*_,maxRepop:h+o*_,appliedFactor:_}}return{minRepop:e+i,maxRepop:e+o,appliedFactor:1}}const R_=()=>{};var Ou={};/**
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
 */const hf=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},P_=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},df={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,h=l?n[s+2]:0,f=i>>2,p=(i&3)<<4|c>>4;let m=(c&15)<<2|h>>6,_=h&63;l||(_=64,o||(m=64)),r.push(t[f],t[p],t[m],t[_])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(hf(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):P_(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const h=s<n.length?t[n.charAt(s)]:64;++s;const p=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||h==null||p==null)throw new k_;const m=i<<2|c>>4;if(r.push(m),h!==64){const _=c<<4&240|h>>2;if(r.push(_),p!==64){const C=h<<6&192|p;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};let k_=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}};const N_=function(n){const e=hf(n);return df.encodeByteArray(e,!0)},ff=function(n){return N_(n).replace(/\./g,"")},M_=function(n){try{return df.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function L_(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const D_=()=>L_().__FIREBASE_DEFAULTS__,O_=()=>{if(typeof process>"u"||typeof Ou>"u")return;const n=Ou.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},V_=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&M_(n[1]);return e&&JSON.parse(e)},x_=()=>{try{return R_()||D_()||O_()||V_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},pf=()=>{var n;return(n=x_())==null?void 0:n.config};/**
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
 */let F_=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function B_(){try{return typeof indexedDB=="object"}catch{return!1}}function U_(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const $_="FirebaseError";let wc=class mf extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=$_,Object.setPrototypeOf(this,mf.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,gf.prototype.create)}},gf=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?H_(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new wc(s,c,r)}};function H_(n,e){return n.replace(j_,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const j_=/\{\$([^}]+)}/g;function Ra(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],o=e[s];if(Vu(i)&&Vu(o)){if(!Ra(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function Vu(n){return n!==null&&typeof n=="object"}let di=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */const on="[DEFAULT]";/**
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
 */class q_{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new F_;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(z_(e))try{this.getOrInitializeService({instanceIdentifier:on})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=on){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=on){return this.instances.has(e)}getOptions(e=on){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){const r=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:W_(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=on){return this.component?this.component.multipleInstances?e:on:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function W_(n){return n===on?void 0:n}function z_(n){return n.instantiationMode==="EAGER"}/**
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
 */class K_{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new q_(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var oe;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(oe||(oe={}));const G_={debug:oe.DEBUG,verbose:oe.VERBOSE,info:oe.INFO,warn:oe.WARN,error:oe.ERROR,silent:oe.SILENT},Q_=oe.INFO,X_={[oe.DEBUG]:"log",[oe.VERBOSE]:"log",[oe.INFO]:"info",[oe.WARN]:"warn",[oe.ERROR]:"error"},Y_=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=X_[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};let J_=class{constructor(e){this.name=e,this._logLevel=Q_,this._logHandler=Y_,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in oe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?G_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,oe.DEBUG,...e),this._logHandler(this,oe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,oe.VERBOSE,...e),this._logHandler(this,oe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,oe.INFO,...e),this._logHandler(this,oe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,oe.WARN,...e),this._logHandler(this,oe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,oe.ERROR,...e),this._logHandler(this,oe.ERROR,...e)}};const Z_=(n,e)=>e.some(t=>n instanceof t);let xu,Fu;function ey(){return xu||(xu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function ty(){return Fu||(Fu=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const _f=new WeakMap,Pa=new WeakMap,yf=new WeakMap,na=new WeakMap,vc=new WeakMap;function ny(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Ut(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&_f.set(t,n)}).catch(()=>{}),vc.set(e,n),e}function ry(n){if(Pa.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Pa.set(n,e)}let ka={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Pa.get(n);if(e==="objectStoreNames")return n.objectStoreNames||yf.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ut(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function sy(n){ka=n(ka)}function iy(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(ra(this),e,...t);return yf.set(r,e.sort?e.sort():[e]),Ut(r)}:ty().includes(n)?function(...e){return n.apply(ra(this),e),Ut(_f.get(this))}:function(...e){return Ut(n.apply(ra(this),e))}}function oy(n){return typeof n=="function"?iy(n):(n instanceof IDBTransaction&&ry(n),Z_(n,ey())?new Proxy(n,ka):n)}function Ut(n){if(n instanceof IDBRequest)return ny(n);if(na.has(n))return na.get(n);const e=oy(n);return e!==n&&(na.set(n,e),vc.set(e,n)),e}const ra=n=>vc.get(n);function ay(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(n,e),c=Ut(o);return r&&o.addEventListener("upgradeneeded",l=>{r(Ut(o.result),l.oldVersion,l.newVersion,Ut(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",h=>s(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}const cy=["get","getKey","getAll","getAllKeys","count"],ly=["put","add","delete","clear"],sa=new Map;function Bu(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(sa.get(e))return sa.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=ly.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||cy.includes(t)))return;const i=async function(o,...c){const l=this.transaction(o,s?"readwrite":"readonly");let h=l.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),s&&l.done]))[0]};return sa.set(e,i),i}sy(n=>({...n,get:(e,t,r)=>Bu(e,t)||n.get(e,t,r),has:(e,t)=>!!Bu(e,t)||n.has(e,t)}));/**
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
 */class uy{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(hy(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function hy(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Na="@firebase/app",Uu="0.14.4";/**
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
 */const Et=new J_("@firebase/app"),dy="@firebase/app-compat",fy="@firebase/analytics-compat",py="@firebase/analytics",my="@firebase/app-check-compat",gy="@firebase/app-check",_y="@firebase/auth",yy="@firebase/auth-compat",Ey="@firebase/database",Ty="@firebase/data-connect",wy="@firebase/database-compat",vy="@firebase/functions",Iy="@firebase/functions-compat",Ay="@firebase/installations",Sy="@firebase/installations-compat",Cy="@firebase/messaging",by="@firebase/messaging-compat",Ry="@firebase/performance",Py="@firebase/performance-compat",ky="@firebase/remote-config",Ny="@firebase/remote-config-compat",My="@firebase/storage",Ly="@firebase/storage-compat",Dy="@firebase/firestore",Oy="@firebase/ai",Vy="@firebase/firestore-compat",xy="firebase",Fy="12.4.0";/**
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
 */const Ma="[DEFAULT]",By={[Na]:"fire-core",[dy]:"fire-core-compat",[py]:"fire-analytics",[fy]:"fire-analytics-compat",[gy]:"fire-app-check",[my]:"fire-app-check-compat",[_y]:"fire-auth",[yy]:"fire-auth-compat",[Ey]:"fire-rtdb",[Ty]:"fire-data-connect",[wy]:"fire-rtdb-compat",[vy]:"fire-fn",[Iy]:"fire-fn-compat",[Ay]:"fire-iid",[Sy]:"fire-iid-compat",[Cy]:"fire-fcm",[by]:"fire-fcm-compat",[Ry]:"fire-perf",[Py]:"fire-perf-compat",[ky]:"fire-rc",[Ny]:"fire-rc-compat",[My]:"fire-gcs",[Ly]:"fire-gcs-compat",[Dy]:"fire-fst",[Vy]:"fire-fst-compat",[Oy]:"fire-vertex","fire-js":"fire-js",[xy]:"fire-js-all"};/**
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
 */const fi=new Map,Uy=new Map,La=new Map;function $u(n,e){try{n.container.addComponent(e)}catch(t){Et.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Wt(n){const e=n.name;if(La.has(e))return Et.debug(`There were multiple attempts to register component ${e}.`),!1;La.set(e,n);for(const t of fi.values())$u(t,n);for(const t of Uy.values())$u(t,n);return!0}function as(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Xe(n){return n==null?!1:n.settings!==void 0}/**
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
 */const $y={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},$t=new gf("app","Firebase",$y);/**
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
 */class Hy{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new di("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw $t.create("app-deleted",{appName:this._name})}}/**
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
 */const sr=Fy;function Ef(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r={name:Ma,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw $t.create("bad-app-name",{appName:String(s)});if(t||(t=pf()),!t)throw $t.create("no-options");const i=fi.get(s);if(i){if(Ra(t,i.options)&&Ra(r,i.config))return i;throw $t.create("duplicate-app",{appName:s})}const o=new K_(s);for(const l of La.values())o.addComponent(l);const c=new Hy(t,r,o);return fi.set(s,c),c}function Ic(n=Ma){const e=fi.get(n);if(!e&&n===Ma&&pf())return Ef();if(!e)throw $t.create("no-app",{appName:n});return e}function _t(n,e,t){let r=By[n]??n;t&&(r+=`-${t}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Et.warn(o.join(" "));return}Wt(new di(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const jy="firebase-heartbeat-database",qy=1,Gr="firebase-heartbeat-store";let ia=null;function Tf(){return ia||(ia=ay(jy,qy,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Gr)}catch(t){console.warn(t)}}}}).catch(n=>{throw $t.create("idb-open",{originalErrorMessage:n.message})})),ia}async function Wy(n){try{const t=(await Tf()).transaction(Gr),r=await t.objectStore(Gr).get(wf(n));return await t.done,r}catch(e){if(e instanceof wc)Et.warn(e.message);else{const t=$t.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Et.warn(t.message)}}}async function Hu(n,e){try{const r=(await Tf()).transaction(Gr,"readwrite");await r.objectStore(Gr).put(e,wf(n)),await r.done}catch(t){if(t instanceof wc)Et.warn(t.message);else{const r=$t.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Et.warn(r.message)}}}function wf(n){return`${n.name}!${n.options.appId}`}/**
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
 */const zy=1024,Ky=30;class Gy{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Xy(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=ju();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>Ky){const o=Yy(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Et.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=ju(),{heartbeatsToSend:r,unsentEntries:s}=Qy(this._heartbeatsCache.heartbeats),i=ff(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return Et.warn(t),""}}}function ju(){return new Date().toISOString().substring(0,10)}function Qy(n,e=zy){const t=[];let r=n.slice();for(const s of n){const i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),qu(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),qu(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class Xy{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return B_()?U_().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Wy(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Hu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Hu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function qu(n){return ff(JSON.stringify({version:2,heartbeats:n})).length}function Yy(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function Jy(n){Wt(new di("platform-logger",e=>new uy(e),"PRIVATE")),Wt(new di("heartbeat",e=>new Gy(e),"PRIVATE")),_t(Na,Uu,n),_t(Na,Uu,"esm2020"),_t("fire-js","")}Jy("");var Zy="firebase",eE="12.4.0";/**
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
 */_t(Zy,eE,"app");const tE=()=>{};var Wu={};/**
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
 */const vf=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},nE=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},If={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,h=l?n[s+2]:0,f=i>>2,p=(i&3)<<4|c>>4;let m=(c&15)<<2|h>>6,_=h&63;l||(_=64,o||(m=64)),r.push(t[f],t[p],t[m],t[_])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(vf(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):nE(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const h=s<n.length?t[n.charAt(s)]:64;++s;const p=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||h==null||p==null)throw new rE;const m=i<<2|c>>4;if(r.push(m),h!==64){const _=c<<4&240|h>>2;if(r.push(_),p!==64){const C=h<<6&192|p;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};let rE=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}};const sE=function(n){const e=vf(n);return If.encodeByteArray(e,!0)},zu=function(n){return sE(n).replace(/\./g,"")},iE=function(n){try{return If.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function oE(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const aE=()=>oE().__FIREBASE_DEFAULTS__,cE=()=>{if(typeof process>"u"||typeof Wu>"u")return;const n=Wu.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},lE=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&iE(n[1]);return e&&JSON.parse(e)},Af=()=>{try{return tE()||aE()||cE()||lE()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},uE=n=>{var e,t;return(t=(e=Af())==null?void 0:e.emulatorHosts)==null?void 0:t[n]},hE=n=>{const e=uE(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]};/**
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
 */function Ac(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function dE(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function fE(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...n};return[zu(JSON.stringify(t)),zu(JSON.stringify(o)),""].join(".")}const Vr={};function pE(){const n={prod:[],emulator:[]};for(const e of Object.keys(Vr))Vr[e]?n.emulator.push(e):n.prod.push(e);return n}function mE(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Ku=!1;function gE(n,e){if(typeof window>"u"||typeof document>"u"||!Ac(window.location.host)||Vr[n]===e||Vr[n]||Ku)return;Vr[n]=e;function t(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=pE().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function c(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,_){m.setAttribute("width","24"),m.setAttribute("id",_),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function h(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{Ku=!0,o()},m}function f(m,_){m.setAttribute("id",_),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function p(){const m=mE(r),_=t("text"),C=document.getElementById(_)||document.createElement("span"),R=t("learnmore"),P=document.getElementById(R)||document.createElement("a"),N=t("preprendIcon"),D=document.getElementById(N)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const x=m.element;c(x),f(P,R);const B=h();l(D,N),x.append(D,C,P,B),document.body.appendChild(x)}i?(C.innerText="Preview backend disconnected.",D.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(D.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,C.innerText="Preview backend running in this workspace."),C.setAttribute("id",_)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",p):p()}/**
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
 */function _E(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function yE(){var e;const n=(e=Af())==null?void 0:e.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function EE(){return!yE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}/**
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
 */const TE="FirebaseError";let Sf=class Cf extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=TE,Object.setPrototypeOf(this,Cf.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,wE.prototype.create)}},wE=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?vE(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new Sf(s,c,r)}};function vE(n,e){return n.replace(IE,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const IE=/\{\$([^}]+)}/g;function bf(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],o=e[s];if(Gu(i)&&Gu(o)){if(!bf(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function Gu(n){return n!==null&&typeof n=="object"}/**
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
 */function Kn(n){return n&&n._delegate?n._delegate:n}let AE=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Z;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Z||(Z={}));const SE={debug:Z.DEBUG,verbose:Z.VERBOSE,info:Z.INFO,warn:Z.WARN,error:Z.ERROR,silent:Z.SILENT},CE=Z.INFO,bE={[Z.DEBUG]:"log",[Z.VERBOSE]:"log",[Z.INFO]:"info",[Z.WARN]:"warn",[Z.ERROR]:"error"},RE=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=bE[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};let PE=class{constructor(e){this.name=e,this._logLevel=CE,this._logHandler=RE,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Z))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?SE[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Z.DEBUG,...e),this._logHandler(this,Z.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Z.VERBOSE,...e),this._logHandler(this,Z.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Z.INFO,...e),this._logHandler(this,Z.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Z.WARN,...e),this._logHandler(this,Z.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Z.ERROR,...e),this._logHandler(this,Z.ERROR,...e)}};var Qu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ht,Rf;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(w,y){function T(){}T.prototype=y.prototype,w.F=y.prototype,w.prototype=new T,w.prototype.constructor=w,w.D=function(I,v,A){for(var E=Array(arguments.length-2),ue=2;ue<arguments.length;ue++)E[ue-2]=arguments[ue];return y.prototype[v].apply(I,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(w,y,T){T||(T=0);const I=Array(16);if(typeof y=="string")for(var v=0;v<16;++v)I[v]=y.charCodeAt(T++)|y.charCodeAt(T++)<<8|y.charCodeAt(T++)<<16|y.charCodeAt(T++)<<24;else for(v=0;v<16;++v)I[v]=y[T++]|y[T++]<<8|y[T++]<<16|y[T++]<<24;y=w.g[0],T=w.g[1],v=w.g[2];let A=w.g[3],E;E=y+(A^T&(v^A))+I[0]+3614090360&4294967295,y=T+(E<<7&4294967295|E>>>25),E=A+(v^y&(T^v))+I[1]+3905402710&4294967295,A=y+(E<<12&4294967295|E>>>20),E=v+(T^A&(y^T))+I[2]+606105819&4294967295,v=A+(E<<17&4294967295|E>>>15),E=T+(y^v&(A^y))+I[3]+3250441966&4294967295,T=v+(E<<22&4294967295|E>>>10),E=y+(A^T&(v^A))+I[4]+4118548399&4294967295,y=T+(E<<7&4294967295|E>>>25),E=A+(v^y&(T^v))+I[5]+1200080426&4294967295,A=y+(E<<12&4294967295|E>>>20),E=v+(T^A&(y^T))+I[6]+2821735955&4294967295,v=A+(E<<17&4294967295|E>>>15),E=T+(y^v&(A^y))+I[7]+4249261313&4294967295,T=v+(E<<22&4294967295|E>>>10),E=y+(A^T&(v^A))+I[8]+1770035416&4294967295,y=T+(E<<7&4294967295|E>>>25),E=A+(v^y&(T^v))+I[9]+2336552879&4294967295,A=y+(E<<12&4294967295|E>>>20),E=v+(T^A&(y^T))+I[10]+4294925233&4294967295,v=A+(E<<17&4294967295|E>>>15),E=T+(y^v&(A^y))+I[11]+2304563134&4294967295,T=v+(E<<22&4294967295|E>>>10),E=y+(A^T&(v^A))+I[12]+1804603682&4294967295,y=T+(E<<7&4294967295|E>>>25),E=A+(v^y&(T^v))+I[13]+4254626195&4294967295,A=y+(E<<12&4294967295|E>>>20),E=v+(T^A&(y^T))+I[14]+2792965006&4294967295,v=A+(E<<17&4294967295|E>>>15),E=T+(y^v&(A^y))+I[15]+1236535329&4294967295,T=v+(E<<22&4294967295|E>>>10),E=y+(v^A&(T^v))+I[1]+4129170786&4294967295,y=T+(E<<5&4294967295|E>>>27),E=A+(T^v&(y^T))+I[6]+3225465664&4294967295,A=y+(E<<9&4294967295|E>>>23),E=v+(y^T&(A^y))+I[11]+643717713&4294967295,v=A+(E<<14&4294967295|E>>>18),E=T+(A^y&(v^A))+I[0]+3921069994&4294967295,T=v+(E<<20&4294967295|E>>>12),E=y+(v^A&(T^v))+I[5]+3593408605&4294967295,y=T+(E<<5&4294967295|E>>>27),E=A+(T^v&(y^T))+I[10]+38016083&4294967295,A=y+(E<<9&4294967295|E>>>23),E=v+(y^T&(A^y))+I[15]+3634488961&4294967295,v=A+(E<<14&4294967295|E>>>18),E=T+(A^y&(v^A))+I[4]+3889429448&4294967295,T=v+(E<<20&4294967295|E>>>12),E=y+(v^A&(T^v))+I[9]+568446438&4294967295,y=T+(E<<5&4294967295|E>>>27),E=A+(T^v&(y^T))+I[14]+3275163606&4294967295,A=y+(E<<9&4294967295|E>>>23),E=v+(y^T&(A^y))+I[3]+4107603335&4294967295,v=A+(E<<14&4294967295|E>>>18),E=T+(A^y&(v^A))+I[8]+1163531501&4294967295,T=v+(E<<20&4294967295|E>>>12),E=y+(v^A&(T^v))+I[13]+2850285829&4294967295,y=T+(E<<5&4294967295|E>>>27),E=A+(T^v&(y^T))+I[2]+4243563512&4294967295,A=y+(E<<9&4294967295|E>>>23),E=v+(y^T&(A^y))+I[7]+1735328473&4294967295,v=A+(E<<14&4294967295|E>>>18),E=T+(A^y&(v^A))+I[12]+2368359562&4294967295,T=v+(E<<20&4294967295|E>>>12),E=y+(T^v^A)+I[5]+4294588738&4294967295,y=T+(E<<4&4294967295|E>>>28),E=A+(y^T^v)+I[8]+2272392833&4294967295,A=y+(E<<11&4294967295|E>>>21),E=v+(A^y^T)+I[11]+1839030562&4294967295,v=A+(E<<16&4294967295|E>>>16),E=T+(v^A^y)+I[14]+4259657740&4294967295,T=v+(E<<23&4294967295|E>>>9),E=y+(T^v^A)+I[1]+2763975236&4294967295,y=T+(E<<4&4294967295|E>>>28),E=A+(y^T^v)+I[4]+1272893353&4294967295,A=y+(E<<11&4294967295|E>>>21),E=v+(A^y^T)+I[7]+4139469664&4294967295,v=A+(E<<16&4294967295|E>>>16),E=T+(v^A^y)+I[10]+3200236656&4294967295,T=v+(E<<23&4294967295|E>>>9),E=y+(T^v^A)+I[13]+681279174&4294967295,y=T+(E<<4&4294967295|E>>>28),E=A+(y^T^v)+I[0]+3936430074&4294967295,A=y+(E<<11&4294967295|E>>>21),E=v+(A^y^T)+I[3]+3572445317&4294967295,v=A+(E<<16&4294967295|E>>>16),E=T+(v^A^y)+I[6]+76029189&4294967295,T=v+(E<<23&4294967295|E>>>9),E=y+(T^v^A)+I[9]+3654602809&4294967295,y=T+(E<<4&4294967295|E>>>28),E=A+(y^T^v)+I[12]+3873151461&4294967295,A=y+(E<<11&4294967295|E>>>21),E=v+(A^y^T)+I[15]+530742520&4294967295,v=A+(E<<16&4294967295|E>>>16),E=T+(v^A^y)+I[2]+3299628645&4294967295,T=v+(E<<23&4294967295|E>>>9),E=y+(v^(T|~A))+I[0]+4096336452&4294967295,y=T+(E<<6&4294967295|E>>>26),E=A+(T^(y|~v))+I[7]+1126891415&4294967295,A=y+(E<<10&4294967295|E>>>22),E=v+(y^(A|~T))+I[14]+2878612391&4294967295,v=A+(E<<15&4294967295|E>>>17),E=T+(A^(v|~y))+I[5]+4237533241&4294967295,T=v+(E<<21&4294967295|E>>>11),E=y+(v^(T|~A))+I[12]+1700485571&4294967295,y=T+(E<<6&4294967295|E>>>26),E=A+(T^(y|~v))+I[3]+2399980690&4294967295,A=y+(E<<10&4294967295|E>>>22),E=v+(y^(A|~T))+I[10]+4293915773&4294967295,v=A+(E<<15&4294967295|E>>>17),E=T+(A^(v|~y))+I[1]+2240044497&4294967295,T=v+(E<<21&4294967295|E>>>11),E=y+(v^(T|~A))+I[8]+1873313359&4294967295,y=T+(E<<6&4294967295|E>>>26),E=A+(T^(y|~v))+I[15]+4264355552&4294967295,A=y+(E<<10&4294967295|E>>>22),E=v+(y^(A|~T))+I[6]+2734768916&4294967295,v=A+(E<<15&4294967295|E>>>17),E=T+(A^(v|~y))+I[13]+1309151649&4294967295,T=v+(E<<21&4294967295|E>>>11),E=y+(v^(T|~A))+I[4]+4149444226&4294967295,y=T+(E<<6&4294967295|E>>>26),E=A+(T^(y|~v))+I[11]+3174756917&4294967295,A=y+(E<<10&4294967295|E>>>22),E=v+(y^(A|~T))+I[2]+718787259&4294967295,v=A+(E<<15&4294967295|E>>>17),E=T+(A^(v|~y))+I[9]+3951481745&4294967295,w.g[0]=w.g[0]+y&4294967295,w.g[1]=w.g[1]+(v+(E<<21&4294967295|E>>>11))&4294967295,w.g[2]=w.g[2]+v&4294967295,w.g[3]=w.g[3]+A&4294967295}r.prototype.v=function(w,y){y===void 0&&(y=w.length);const T=y-this.blockSize,I=this.C;let v=this.h,A=0;for(;A<y;){if(v==0)for(;A<=T;)s(this,w,A),A+=this.blockSize;if(typeof w=="string"){for(;A<y;)if(I[v++]=w.charCodeAt(A++),v==this.blockSize){s(this,I),v=0;break}}else for(;A<y;)if(I[v++]=w[A++],v==this.blockSize){s(this,I),v=0;break}}this.h=v,this.o+=y},r.prototype.A=function(){var w=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);w[0]=128;for(var y=1;y<w.length-8;++y)w[y]=0;y=this.o*8;for(var T=w.length-8;T<w.length;++T)w[T]=y&255,y/=256;for(this.v(w),w=Array(16),y=0,T=0;T<4;++T)for(let I=0;I<32;I+=8)w[y++]=this.g[T]>>>I&255;return w};function i(w,y){var T=c;return Object.prototype.hasOwnProperty.call(T,w)?T[w]:T[w]=y(w)}function o(w,y){this.h=y;const T=[];let I=!0;for(let v=w.length-1;v>=0;v--){const A=w[v]|0;I&&A==y||(T[v]=A,I=!1)}this.g=T}var c={};function l(w){return-128<=w&&w<128?i(w,function(y){return new o([y|0],y<0?-1:0)}):new o([w|0],w<0?-1:0)}function h(w){if(isNaN(w)||!isFinite(w))return p;if(w<0)return P(h(-w));const y=[];let T=1;for(let I=0;w>=T;I++)y[I]=w/T|0,T*=4294967296;return new o(y,0)}function f(w,y){if(w.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(w.charAt(0)=="-")return P(f(w.substring(1),y));if(w.indexOf("-")>=0)throw Error('number format error: interior "-" character');const T=h(Math.pow(y,8));let I=p;for(let A=0;A<w.length;A+=8){var v=Math.min(8,w.length-A);const E=parseInt(w.substring(A,A+v),y);v<8?(v=h(Math.pow(y,v)),I=I.j(v).add(h(E))):(I=I.j(T),I=I.add(h(E)))}return I}var p=l(0),m=l(1),_=l(16777216);n=o.prototype,n.m=function(){if(R(this))return-P(this).m();let w=0,y=1;for(let T=0;T<this.g.length;T++){const I=this.i(T);w+=(I>=0?I:4294967296+I)*y,y*=4294967296}return w},n.toString=function(w){if(w=w||10,w<2||36<w)throw Error("radix out of range: "+w);if(C(this))return"0";if(R(this))return"-"+P(this).toString(w);const y=h(Math.pow(w,6));var T=this;let I="";for(;;){const v=B(T,y).g;T=N(T,v.j(y));let A=((T.g.length>0?T.g[0]:T.h)>>>0).toString(w);if(T=v,C(T))return A+I;for(;A.length<6;)A="0"+A;I=A+I}},n.i=function(w){return w<0?0:w<this.g.length?this.g[w]:this.h};function C(w){if(w.h!=0)return!1;for(let y=0;y<w.g.length;y++)if(w.g[y]!=0)return!1;return!0}function R(w){return w.h==-1}n.l=function(w){return w=N(this,w),R(w)?-1:C(w)?0:1};function P(w){const y=w.g.length,T=[];for(let I=0;I<y;I++)T[I]=~w.g[I];return new o(T,~w.h).add(m)}n.abs=function(){return R(this)?P(this):this},n.add=function(w){const y=Math.max(this.g.length,w.g.length),T=[];let I=0;for(let v=0;v<=y;v++){let A=I+(this.i(v)&65535)+(w.i(v)&65535),E=(A>>>16)+(this.i(v)>>>16)+(w.i(v)>>>16);I=E>>>16,A&=65535,E&=65535,T[v]=E<<16|A}return new o(T,T[T.length-1]&-2147483648?-1:0)};function N(w,y){return w.add(P(y))}n.j=function(w){if(C(this)||C(w))return p;if(R(this))return R(w)?P(this).j(P(w)):P(P(this).j(w));if(R(w))return P(this.j(P(w)));if(this.l(_)<0&&w.l(_)<0)return h(this.m()*w.m());const y=this.g.length+w.g.length,T=[];for(var I=0;I<2*y;I++)T[I]=0;for(I=0;I<this.g.length;I++)for(let v=0;v<w.g.length;v++){const A=this.i(I)>>>16,E=this.i(I)&65535,ue=w.i(v)>>>16,dt=w.i(v)&65535;T[2*I+2*v]+=E*dt,D(T,2*I+2*v),T[2*I+2*v+1]+=A*dt,D(T,2*I+2*v+1),T[2*I+2*v+1]+=E*ue,D(T,2*I+2*v+1),T[2*I+2*v+2]+=A*ue,D(T,2*I+2*v+2)}for(w=0;w<y;w++)T[w]=T[2*w+1]<<16|T[2*w];for(w=y;w<2*y;w++)T[w]=0;return new o(T,0)};function D(w,y){for(;(w[y]&65535)!=w[y];)w[y+1]+=w[y]>>>16,w[y]&=65535,y++}function x(w,y){this.g=w,this.h=y}function B(w,y){if(C(y))throw Error("division by zero");if(C(w))return new x(p,p);if(R(w))return y=B(P(w),y),new x(P(y.g),P(y.h));if(R(y))return y=B(w,P(y)),new x(P(y.g),y.h);if(w.g.length>30){if(R(w)||R(y))throw Error("slowDivide_ only works with positive integers.");for(var T=m,I=y;I.l(w)<=0;)T=ee(T),I=ee(I);var v=Y(T,1),A=Y(I,1);for(I=Y(I,2),T=Y(T,2);!C(I);){var E=A.add(I);E.l(w)<=0&&(v=v.add(T),A=E),I=Y(I,1),T=Y(T,1)}return y=N(w,v.j(y)),new x(v,y)}for(v=p;w.l(y)>=0;){for(T=Math.max(1,Math.floor(w.m()/y.m())),I=Math.ceil(Math.log(T)/Math.LN2),I=I<=48?1:Math.pow(2,I-48),A=h(T),E=A.j(y);R(E)||E.l(w)>0;)T-=I,A=h(T),E=A.j(y);C(A)&&(A=m),v=v.add(A),w=N(w,E)}return new x(v,w)}n.B=function(w){return B(this,w).h},n.and=function(w){const y=Math.max(this.g.length,w.g.length),T=[];for(let I=0;I<y;I++)T[I]=this.i(I)&w.i(I);return new o(T,this.h&w.h)},n.or=function(w){const y=Math.max(this.g.length,w.g.length),T=[];for(let I=0;I<y;I++)T[I]=this.i(I)|w.i(I);return new o(T,this.h|w.h)},n.xor=function(w){const y=Math.max(this.g.length,w.g.length),T=[];for(let I=0;I<y;I++)T[I]=this.i(I)^w.i(I);return new o(T,this.h^w.h)};function ee(w){const y=w.g.length+1,T=[];for(let I=0;I<y;I++)T[I]=w.i(I)<<1|w.i(I-1)>>>31;return new o(T,w.h)}function Y(w,y){const T=y>>5;y%=32;const I=w.g.length-T,v=[];for(let A=0;A<I;A++)v[A]=y>0?w.i(A+T)>>>y|w.i(A+T+1)<<32-y:w.i(A+T);return new o(v,w.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Rf=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=f,Ht=o}).apply(typeof Qu<"u"?Qu:typeof self<"u"?self:typeof window<"u"?window:{});var Os=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Pf,Rr,kf,Xs,Da,Nf,Mf,Lf;(function(){var n,e=Object.defineProperty;function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Os=="object"&&Os];for(var u=0;u<a.length;++u){var d=a[u];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function s(a,u){if(u)e:{var d=r;a=a.split(".");for(var g=0;g<a.length-1;g++){var S=a[g];if(!(S in d))break e;d=d[S]}a=a[a.length-1],g=d[a],u=u(g),u!=g&&u!=null&&e(d,a,{configurable:!0,writable:!0,value:u})}}s("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(a){return a||function(u){var d=[],g;for(g in u)Object.prototype.hasOwnProperty.call(u,g)&&d.push([g,u[g]]);return d}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function c(a){var u=typeof a;return u=="object"&&a!=null||u=="function"}function l(a,u,d){return a.call.apply(a.bind,arguments)}function h(a,u,d){return h=l,h.apply(null,arguments)}function f(a,u){var d=Array.prototype.slice.call(arguments,1);return function(){var g=d.slice();return g.push.apply(g,arguments),a.apply(this,g)}}function p(a,u){function d(){}d.prototype=u.prototype,a.Z=u.prototype,a.prototype=new d,a.prototype.constructor=a,a.Ob=function(g,S,b){for(var V=Array(arguments.length-2),K=2;K<arguments.length;K++)V[K-2]=arguments[K];return u.prototype[S].apply(g,V)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function _(a){const u=a.length;if(u>0){const d=Array(u);for(let g=0;g<u;g++)d[g]=a[g];return d}return[]}function C(a,u){for(let g=1;g<arguments.length;g++){const S=arguments[g];var d=typeof S;if(d=d!="object"?d:S?Array.isArray(S)?"array":d:"null",d=="array"||d=="object"&&typeof S.length=="number"){d=a.length||0;const b=S.length||0;a.length=d+b;for(let V=0;V<b;V++)a[d+V]=S[V]}else a.push(S)}}class R{constructor(u,d){this.i=u,this.j=d,this.h=0,this.g=null}get(){let u;return this.h>0?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function P(a){o.setTimeout(()=>{throw a},0)}function N(){var a=w;let u=null;return a.g&&(u=a.g,a.g=a.g.next,a.g||(a.h=null),u.next=null),u}class D{constructor(){this.h=this.g=null}add(u,d){const g=x.get();g.set(u,d),this.h?this.h.next=g:this.g=g,this.h=g}}var x=new R(()=>new B,a=>a.reset());class B{constructor(){this.next=this.g=this.h=null}set(u,d){this.h=u,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let ee,Y=!1,w=new D,y=()=>{const a=Promise.resolve(void 0);ee=()=>{a.then(T)}};function T(){for(var a;a=N();){try{a.h.call(a.g)}catch(d){P(d)}var u=x;u.j(a),u.h<100&&(u.h++,a.next=u.g,u.g=a)}Y=!1}function I(){this.u=this.u,this.C=this.C}I.prototype.u=!1,I.prototype.dispose=function(){this.u||(this.u=!0,this.N())},I.prototype[Symbol.dispose]=function(){this.dispose()},I.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function v(a,u){this.type=a,this.g=this.target=u,this.defaultPrevented=!1}v.prototype.h=function(){this.defaultPrevented=!0};var A=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var a=!1,u=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const d=()=>{};o.addEventListener("test",d,u),o.removeEventListener("test",d,u)}catch{}return a}();function E(a){return/^[\s\xa0]*$/.test(a)}function ue(a,u){v.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,u)}p(ue,v),ue.prototype.init=function(a,u){const d=this.type=a.type,g=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=u,u=a.relatedTarget,u||(d=="mouseover"?u=a.fromElement:d=="mouseout"&&(u=a.toElement)),this.relatedTarget=u,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&ue.Z.h.call(this)},ue.prototype.h=function(){ue.Z.h.call(this);const a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var dt="closure_listenable_"+(Math.random()*1e6|0),hr=0;function Cg(a,u,d,g,S){this.listener=a,this.proxy=null,this.src=u,this.type=d,this.capture=!!g,this.ha=S,this.key=++hr,this.da=this.fa=!1}function ys(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Es(a,u,d){for(const g in a)u.call(d,a[g],g,a)}function bg(a,u){for(const d in a)u.call(void 0,a[d],d,a)}function Rl(a){const u={};for(const d in a)u[d]=a[d];return u}const Pl="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function kl(a,u){let d,g;for(let S=1;S<arguments.length;S++){g=arguments[S];for(d in g)a[d]=g[d];for(let b=0;b<Pl.length;b++)d=Pl[b],Object.prototype.hasOwnProperty.call(g,d)&&(a[d]=g[d])}}function Ts(a){this.src=a,this.g={},this.h=0}Ts.prototype.add=function(a,u,d,g,S){const b=a.toString();a=this.g[b],a||(a=this.g[b]=[],this.h++);const V=No(a,u,g,S);return V>-1?(u=a[V],d||(u.fa=!1)):(u=new Cg(u,this.src,b,!!g,S),u.fa=d,a.push(u)),u};function ko(a,u){const d=u.type;if(d in a.g){var g=a.g[d],S=Array.prototype.indexOf.call(g,u,void 0),b;(b=S>=0)&&Array.prototype.splice.call(g,S,1),b&&(ys(u),a.g[d].length==0&&(delete a.g[d],a.h--))}}function No(a,u,d,g){for(let S=0;S<a.length;++S){const b=a[S];if(!b.da&&b.listener==u&&b.capture==!!d&&b.ha==g)return S}return-1}var Mo="closure_lm_"+(Math.random()*1e6|0),Lo={};function Nl(a,u,d,g,S){if(Array.isArray(u)){for(let b=0;b<u.length;b++)Nl(a,u[b],d,g,S);return null}return d=Dl(d),a&&a[dt]?a.J(u,d,c(g)?!!g.capture:!1,S):Rg(a,u,d,!1,g,S)}function Rg(a,u,d,g,S,b){if(!u)throw Error("Invalid event type");const V=c(S)?!!S.capture:!!S;let K=Oo(a);if(K||(a[Mo]=K=new Ts(a)),d=K.add(u,d,g,V,b),d.proxy)return d;if(g=Pg(),d.proxy=g,g.src=a,g.listener=d,a.addEventListener)A||(S=V),S===void 0&&(S=!1),a.addEventListener(u.toString(),g,S);else if(a.attachEvent)a.attachEvent(Ll(u.toString()),g);else if(a.addListener&&a.removeListener)a.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Pg(){function a(d){return u.call(a.src,a.listener,d)}const u=kg;return a}function Ml(a,u,d,g,S){if(Array.isArray(u))for(var b=0;b<u.length;b++)Ml(a,u[b],d,g,S);else g=c(g)?!!g.capture:!!g,d=Dl(d),a&&a[dt]?(a=a.i,b=String(u).toString(),b in a.g&&(u=a.g[b],d=No(u,d,g,S),d>-1&&(ys(u[d]),Array.prototype.splice.call(u,d,1),u.length==0&&(delete a.g[b],a.h--)))):a&&(a=Oo(a))&&(u=a.g[u.toString()],a=-1,u&&(a=No(u,d,g,S)),(d=a>-1?u[a]:null)&&Do(d))}function Do(a){if(typeof a!="number"&&a&&!a.da){var u=a.src;if(u&&u[dt])ko(u.i,a);else{var d=a.type,g=a.proxy;u.removeEventListener?u.removeEventListener(d,g,a.capture):u.detachEvent?u.detachEvent(Ll(d),g):u.addListener&&u.removeListener&&u.removeListener(g),(d=Oo(u))?(ko(d,a),d.h==0&&(d.src=null,u[Mo]=null)):ys(a)}}}function Ll(a){return a in Lo?Lo[a]:Lo[a]="on"+a}function kg(a,u){if(a.da)a=!0;else{u=new ue(u,this);const d=a.listener,g=a.ha||a.src;a.fa&&Do(a),a=d.call(g,u)}return a}function Oo(a){return a=a[Mo],a instanceof Ts?a:null}var Vo="__closure_events_fn_"+(Math.random()*1e9>>>0);function Dl(a){return typeof a=="function"?a:(a[Vo]||(a[Vo]=function(u){return a.handleEvent(u)}),a[Vo])}function Me(){I.call(this),this.i=new Ts(this),this.M=this,this.G=null}p(Me,I),Me.prototype[dt]=!0,Me.prototype.removeEventListener=function(a,u,d,g){Ml(this,a,u,d,g)};function Ve(a,u){var d,g=a.G;if(g)for(d=[];g;g=g.G)d.push(g);if(a=a.M,g=u.type||u,typeof u=="string")u=new v(u,a);else if(u instanceof v)u.target=u.target||a;else{var S=u;u=new v(g,a),kl(u,S)}S=!0;let b,V;if(d)for(V=d.length-1;V>=0;V--)b=u.g=d[V],S=ws(b,g,!0,u)&&S;if(b=u.g=a,S=ws(b,g,!0,u)&&S,S=ws(b,g,!1,u)&&S,d)for(V=0;V<d.length;V++)b=u.g=d[V],S=ws(b,g,!1,u)&&S}Me.prototype.N=function(){if(Me.Z.N.call(this),this.i){var a=this.i;for(const u in a.g){const d=a.g[u];for(let g=0;g<d.length;g++)ys(d[g]);delete a.g[u],a.h--}}this.G=null},Me.prototype.J=function(a,u,d,g){return this.i.add(String(a),u,!1,d,g)},Me.prototype.K=function(a,u,d,g){return this.i.add(String(a),u,!0,d,g)};function ws(a,u,d,g){if(u=a.i.g[String(u)],!u)return!0;u=u.concat();let S=!0;for(let b=0;b<u.length;++b){const V=u[b];if(V&&!V.da&&V.capture==d){const K=V.listener,_e=V.ha||V.src;V.fa&&ko(a.i,V),S=K.call(_e,g)!==!1&&S}}return S&&!g.defaultPrevented}function Ng(a,u){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=h(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(u)>2147483647?-1:o.setTimeout(a,u||0)}function Ol(a){a.g=Ng(()=>{a.g=null,a.i&&(a.i=!1,Ol(a))},a.l);const u=a.h;a.h=null,a.m.apply(null,u)}class Mg extends I{constructor(u,d){super(),this.m=u,this.l=d,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:Ol(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function dr(a){I.call(this),this.h=a,this.g={}}p(dr,I);var Vl=[];function xl(a){Es(a.g,function(u,d){this.g.hasOwnProperty(d)&&Do(u)},a),a.g={}}dr.prototype.N=function(){dr.Z.N.call(this),xl(this)},dr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var xo=o.JSON.stringify,Lg=o.JSON.parse,Dg=class{stringify(a){return o.JSON.stringify(a,void 0)}parse(a){return o.JSON.parse(a,void 0)}};function Fl(){}function Bl(){}var fr={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Fo(){v.call(this,"d")}p(Fo,v);function Bo(){v.call(this,"c")}p(Bo,v);var en={},Ul=null;function vs(){return Ul=Ul||new Me}en.Ia="serverreachability";function $l(a){v.call(this,en.Ia,a)}p($l,v);function pr(a){const u=vs();Ve(u,new $l(u))}en.STAT_EVENT="statevent";function Hl(a,u){v.call(this,en.STAT_EVENT,a),this.stat=u}p(Hl,v);function xe(a){const u=vs();Ve(u,new Hl(u,a))}en.Ja="timingevent";function jl(a,u){v.call(this,en.Ja,a),this.size=u}p(jl,v);function mr(a,u){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){a()},u)}function gr(){this.g=!0}gr.prototype.ua=function(){this.g=!1};function Og(a,u,d,g,S,b){a.info(function(){if(a.g)if(b){var V="",K=b.split("&");for(let re=0;re<K.length;re++){var _e=K[re].split("=");if(_e.length>1){const Ae=_e[0];_e=_e[1];const et=Ae.split("_");V=et.length>=2&&et[1]=="type"?V+(Ae+"="+_e+"&"):V+(Ae+"=redacted&")}}}else V=null;else V=b;return"XMLHTTP REQ ("+g+") [attempt "+S+"]: "+u+`
`+d+`
`+V})}function Vg(a,u,d,g,S,b,V){a.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+S+"]: "+u+`
`+d+`
`+b+" "+V})}function vn(a,u,d,g){a.info(function(){return"XMLHTTP TEXT ("+u+"): "+Fg(a,d)+(g?" "+g:"")})}function xg(a,u){a.info(function(){return"TIMEOUT: "+u})}gr.prototype.info=function(){};function Fg(a,u){if(!a.g)return u;if(!u)return null;try{const b=JSON.parse(u);if(b){for(a=0;a<b.length;a++)if(Array.isArray(b[a])){var d=b[a];if(!(d.length<2)){var g=d[1];if(Array.isArray(g)&&!(g.length<1)){var S=g[0];if(S!="noop"&&S!="stop"&&S!="close")for(let V=1;V<g.length;V++)g[V]=""}}}}return xo(b)}catch{return u}}var Is={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},ql={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Wl;function Uo(){}p(Uo,Fl),Uo.prototype.g=function(){return new XMLHttpRequest},Wl=new Uo;function _r(a){return encodeURIComponent(String(a))}function Bg(a){var u=1;a=a.split(":");const d=[];for(;u>0&&a.length;)d.push(a.shift()),u--;return a.length&&d.push(a.join(":")),d}function St(a,u,d,g){this.j=a,this.i=u,this.l=d,this.S=g||1,this.V=new dr(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new zl}function zl(){this.i=null,this.g="",this.h=!1}var Kl={},$o={};function Ho(a,u,d){a.M=1,a.A=Ss(Ze(u)),a.u=d,a.R=!0,Gl(a,null)}function Gl(a,u){a.F=Date.now(),As(a),a.B=Ze(a.A);var d=a.B,g=a.S;Array.isArray(g)||(g=[String(g)]),au(d.i,"t",g),a.C=0,d=a.j.L,a.h=new zl,a.g=Su(a.j,d?u:null,!a.u),a.P>0&&(a.O=new Mg(h(a.Y,a,a.g),a.P)),u=a.V,d=a.g,g=a.ba;var S="readystatechange";Array.isArray(S)||(S&&(Vl[0]=S.toString()),S=Vl);for(let b=0;b<S.length;b++){const V=Nl(d,S[b],g||u.handleEvent,!1,u.h||u);if(!V)break;u.g[V.key]=V}u=a.J?Rl(a.J):{},a.u?(a.v||(a.v="POST"),u["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,u)):(a.v="GET",a.g.ea(a.B,a.v,null,u)),pr(),Og(a.i,a.v,a.B,a.l,a.S,a.u)}St.prototype.ba=function(a){a=a.target;const u=this.O;u&&Rt(a)==3?u.j():this.Y(a)},St.prototype.Y=function(a){try{if(a==this.g)e:{const K=Rt(this.g),_e=this.g.ya(),re=this.g.ca();if(!(K<3)&&(K!=3||this.g&&(this.h.h||this.g.la()||pu(this.g)))){this.K||K!=4||_e==7||(_e==8||re<=0?pr(3):pr(2)),jo(this);var u=this.g.ca();this.X=u;var d=Ug(this);if(this.o=u==200,Vg(this.i,this.v,this.B,this.l,this.S,K,u),this.o){if(this.U&&!this.L){t:{if(this.g){var g,S=this.g;if((g=S.g?S.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!E(g)){var b=g;break t}}b=null}if(a=b)vn(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,qo(this,a);else{this.o=!1,this.m=3,xe(12),tn(this),yr(this);break e}}if(this.R){a=!0;let Ae;for(;!this.K&&this.C<d.length;)if(Ae=$g(this,d),Ae==$o){K==4&&(this.m=4,xe(14),a=!1),vn(this.i,this.l,null,"[Incomplete Response]");break}else if(Ae==Kl){this.m=4,xe(15),vn(this.i,this.l,d,"[Invalid Chunk]"),a=!1;break}else vn(this.i,this.l,Ae,null),qo(this,Ae);if(Ql(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),K!=4||d.length!=0||this.h.h||(this.m=1,xe(16),a=!1),this.o=this.o&&a,!a)vn(this.i,this.l,d,"[Invalid Chunked Response]"),tn(this),yr(this);else if(d.length>0&&!this.W){this.W=!0;var V=this.j;V.g==this&&V.aa&&!V.P&&(V.j.info("Great, no buffering proxy detected. Bytes received: "+d.length),Jo(V),V.P=!0,xe(11))}}else vn(this.i,this.l,d,null),qo(this,d);K==4&&tn(this),this.o&&!this.K&&(K==4?wu(this.j,this):(this.o=!1,As(this)))}else t_(this.g),u==400&&d.indexOf("Unknown SID")>0?(this.m=3,xe(12)):(this.m=0,xe(13)),tn(this),yr(this)}}}catch{}finally{}};function Ug(a){if(!Ql(a))return a.g.la();const u=pu(a.g);if(u==="")return"";let d="";const g=u.length,S=Rt(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return tn(a),yr(a),"";a.h.i=new o.TextDecoder}for(let b=0;b<g;b++)a.h.h=!0,d+=a.h.i.decode(u[b],{stream:!(S&&b==g-1)});return u.length=0,a.h.g+=d,a.C=0,a.h.g}function Ql(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function $g(a,u){var d=a.C,g=u.indexOf(`
`,d);return g==-1?$o:(d=Number(u.substring(d,g)),isNaN(d)?Kl:(g+=1,g+d>u.length?$o:(u=u.slice(g,g+d),a.C=g+d,u)))}St.prototype.cancel=function(){this.K=!0,tn(this)};function As(a){a.T=Date.now()+a.H,Xl(a,a.H)}function Xl(a,u){if(a.D!=null)throw Error("WatchDog timer not null");a.D=mr(h(a.aa,a),u)}function jo(a){a.D&&(o.clearTimeout(a.D),a.D=null)}St.prototype.aa=function(){this.D=null;const a=Date.now();a-this.T>=0?(xg(this.i,this.B),this.M!=2&&(pr(),xe(17)),tn(this),this.m=2,yr(this)):Xl(this,this.T-a)};function yr(a){a.j.I==0||a.K||wu(a.j,a)}function tn(a){jo(a);var u=a.O;u&&typeof u.dispose=="function"&&u.dispose(),a.O=null,xl(a.V),a.g&&(u=a.g,a.g=null,u.abort(),u.dispose())}function qo(a,u){try{var d=a.j;if(d.I!=0&&(d.g==a||Wo(d.h,a))){if(!a.L&&Wo(d.h,a)&&d.I==3){try{var g=d.Ba.g.parse(u)}catch{g=null}if(Array.isArray(g)&&g.length==3){var S=g;if(S[0]==0){e:if(!d.v){if(d.g)if(d.g.F+3e3<a.F)ks(d),Rs(d);else break e;Yo(d),xe(18)}}else d.xa=S[1],0<d.xa-d.K&&S[2]<37500&&d.F&&d.A==0&&!d.C&&(d.C=mr(h(d.Va,d),6e3));Zl(d.h)<=1&&d.ta&&(d.ta=void 0)}else rn(d,11)}else if((a.L||d.g==a)&&ks(d),!E(u))for(S=d.Ba.g.parse(u),u=0;u<S.length;u++){let re=S[u];const Ae=re[0];if(!(Ae<=d.K))if(d.K=Ae,re=re[1],d.I==2)if(re[0]=="c"){d.M=re[1],d.ba=re[2];const et=re[3];et!=null&&(d.ka=et,d.j.info("VER="+d.ka));const sn=re[4];sn!=null&&(d.za=sn,d.j.info("SVER="+d.za));const Pt=re[5];Pt!=null&&typeof Pt=="number"&&Pt>0&&(g=1.5*Pt,d.O=g,d.j.info("backChannelRequestTimeoutMs_="+g)),g=d;const kt=a.g;if(kt){const Ms=kt.g?kt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ms){var b=g.h;b.g||Ms.indexOf("spdy")==-1&&Ms.indexOf("quic")==-1&&Ms.indexOf("h2")==-1||(b.j=b.l,b.g=new Set,b.h&&(zo(b,b.h),b.h=null))}if(g.G){const Zo=kt.g?kt.g.getResponseHeader("X-HTTP-Session-Id"):null;Zo&&(g.wa=Zo,ie(g.J,g.G,Zo))}}d.I=3,d.l&&d.l.ra(),d.aa&&(d.T=Date.now()-a.F,d.j.info("Handshake RTT: "+d.T+"ms")),g=d;var V=a;if(g.na=Au(g,g.L?g.ba:null,g.W),V.L){eu(g.h,V);var K=V,_e=g.O;_e&&(K.H=_e),K.D&&(jo(K),As(K)),g.g=V}else Eu(g);d.i.length>0&&Ps(d)}else re[0]!="stop"&&re[0]!="close"||rn(d,7);else d.I==3&&(re[0]=="stop"||re[0]=="close"?re[0]=="stop"?rn(d,7):Xo(d):re[0]!="noop"&&d.l&&d.l.qa(re),d.A=0)}}pr(4)}catch{}}var Hg=class{constructor(a,u){this.g=a,this.map=u}};function Yl(a){this.l=a||10,o.PerformanceNavigationTiming?(a=o.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Jl(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Zl(a){return a.h?1:a.g?a.g.size:0}function Wo(a,u){return a.h?a.h==u:a.g?a.g.has(u):!1}function zo(a,u){a.g?a.g.add(u):a.h=u}function eu(a,u){a.h&&a.h==u?a.h=null:a.g&&a.g.has(u)&&a.g.delete(u)}Yl.prototype.cancel=function(){if(this.i=tu(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function tu(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let u=a.i;for(const d of a.g.values())u=u.concat(d.G);return u}return _(a.i)}var nu=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function jg(a,u){if(a){a=a.split("&");for(let d=0;d<a.length;d++){const g=a[d].indexOf("=");let S,b=null;g>=0?(S=a[d].substring(0,g),b=a[d].substring(g+1)):S=a[d],u(S,b?decodeURIComponent(b.replace(/\+/g," ")):"")}}}function Ct(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let u;a instanceof Ct?(this.l=a.l,Er(this,a.j),this.o=a.o,this.g=a.g,Tr(this,a.u),this.h=a.h,Ko(this,cu(a.i)),this.m=a.m):a&&(u=String(a).match(nu))?(this.l=!1,Er(this,u[1]||"",!0),this.o=wr(u[2]||""),this.g=wr(u[3]||"",!0),Tr(this,u[4]),this.h=wr(u[5]||"",!0),Ko(this,u[6]||"",!0),this.m=wr(u[7]||"")):(this.l=!1,this.i=new Ir(null,this.l))}Ct.prototype.toString=function(){const a=[];var u=this.j;u&&a.push(vr(u,ru,!0),":");var d=this.g;return(d||u=="file")&&(a.push("//"),(u=this.o)&&a.push(vr(u,ru,!0),"@"),a.push(_r(d).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.u,d!=null&&a.push(":",String(d))),(d=this.h)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(vr(d,d.charAt(0)=="/"?zg:Wg,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",vr(d,Gg)),a.join("")},Ct.prototype.resolve=function(a){const u=Ze(this);let d=!!a.j;d?Er(u,a.j):d=!!a.o,d?u.o=a.o:d=!!a.g,d?u.g=a.g:d=a.u!=null;var g=a.h;if(d)Tr(u,a.u);else if(d=!!a.h){if(g.charAt(0)!="/")if(this.g&&!this.h)g="/"+g;else{var S=u.h.lastIndexOf("/");S!=-1&&(g=u.h.slice(0,S+1)+g)}if(S=g,S==".."||S==".")g="";else if(S.indexOf("./")!=-1||S.indexOf("/.")!=-1){g=S.lastIndexOf("/",0)==0,S=S.split("/");const b=[];for(let V=0;V<S.length;){const K=S[V++];K=="."?g&&V==S.length&&b.push(""):K==".."?((b.length>1||b.length==1&&b[0]!="")&&b.pop(),g&&V==S.length&&b.push("")):(b.push(K),g=!0)}g=b.join("/")}else g=S}return d?u.h=g:d=a.i.toString()!=="",d?Ko(u,cu(a.i)):d=!!a.m,d&&(u.m=a.m),u};function Ze(a){return new Ct(a)}function Er(a,u,d){a.j=d?wr(u,!0):u,a.j&&(a.j=a.j.replace(/:$/,""))}function Tr(a,u){if(u){if(u=Number(u),isNaN(u)||u<0)throw Error("Bad port number "+u);a.u=u}else a.u=null}function Ko(a,u,d){u instanceof Ir?(a.i=u,Qg(a.i,a.l)):(d||(u=vr(u,Kg)),a.i=new Ir(u,a.l))}function ie(a,u,d){a.i.set(u,d)}function Ss(a){return ie(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function wr(a,u){return a?u?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function vr(a,u,d){return typeof a=="string"?(a=encodeURI(a).replace(u,qg),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function qg(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var ru=/[#\/\?@]/g,Wg=/[#\?:]/g,zg=/[#\?]/g,Kg=/[#\?@]/g,Gg=/#/g;function Ir(a,u){this.h=this.g=null,this.i=a||null,this.j=!!u}function nn(a){a.g||(a.g=new Map,a.h=0,a.i&&jg(a.i,function(u,d){a.add(decodeURIComponent(u.replace(/\+/g," ")),d)}))}n=Ir.prototype,n.add=function(a,u){nn(this),this.i=null,a=In(this,a);let d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(u),this.h+=1,this};function su(a,u){nn(a),u=In(a,u),a.g.has(u)&&(a.i=null,a.h-=a.g.get(u).length,a.g.delete(u))}function iu(a,u){return nn(a),u=In(a,u),a.g.has(u)}n.forEach=function(a,u){nn(this),this.g.forEach(function(d,g){d.forEach(function(S){a.call(u,S,g,this)},this)},this)};function ou(a,u){nn(a);let d=[];if(typeof u=="string")iu(a,u)&&(d=d.concat(a.g.get(In(a,u))));else for(a=Array.from(a.g.values()),u=0;u<a.length;u++)d=d.concat(a[u]);return d}n.set=function(a,u){return nn(this),this.i=null,a=In(this,a),iu(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[u]),this.h+=1,this},n.get=function(a,u){return a?(a=ou(this,a),a.length>0?String(a[0]):u):u};function au(a,u,d){su(a,u),d.length>0&&(a.i=null,a.g.set(In(a,u),_(d)),a.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],u=Array.from(this.g.keys());for(let g=0;g<u.length;g++){var d=u[g];const S=_r(d);d=ou(this,d);for(let b=0;b<d.length;b++){let V=S;d[b]!==""&&(V+="="+_r(d[b])),a.push(V)}}return this.i=a.join("&")};function cu(a){const u=new Ir;return u.i=a.i,a.g&&(u.g=new Map(a.g),u.h=a.h),u}function In(a,u){return u=String(u),a.j&&(u=u.toLowerCase()),u}function Qg(a,u){u&&!a.j&&(nn(a),a.i=null,a.g.forEach(function(d,g){const S=g.toLowerCase();g!=S&&(su(this,g),au(this,S,d))},a)),a.j=u}function Xg(a,u){const d=new gr;if(o.Image){const g=new Image;g.onload=f(bt,d,"TestLoadImage: loaded",!0,u,g),g.onerror=f(bt,d,"TestLoadImage: error",!1,u,g),g.onabort=f(bt,d,"TestLoadImage: abort",!1,u,g),g.ontimeout=f(bt,d,"TestLoadImage: timeout",!1,u,g),o.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=a}else u(!1)}function Yg(a,u){const d=new gr,g=new AbortController,S=setTimeout(()=>{g.abort(),bt(d,"TestPingServer: timeout",!1,u)},1e4);fetch(a,{signal:g.signal}).then(b=>{clearTimeout(S),b.ok?bt(d,"TestPingServer: ok",!0,u):bt(d,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(S),bt(d,"TestPingServer: error",!1,u)})}function bt(a,u,d,g,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),g(d)}catch{}}function Jg(){this.g=new Dg}function Go(a){this.i=a.Sb||null,this.h=a.ab||!1}p(Go,Fl),Go.prototype.g=function(){return new Cs(this.i,this.h)};function Cs(a,u){Me.call(this),this.H=a,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}p(Cs,Me),n=Cs.prototype,n.open=function(a,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=u,this.readyState=1,Sr(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const u={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(u.body=a),(this.H||o).fetch(new Request(this.D,u)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ar(this)),this.readyState=0},n.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Sr(this)),this.g&&(this.readyState=3,Sr(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;lu(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function lu(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}n.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var u=a.value?a.value:new Uint8Array(0);(u=this.B.decode(u,{stream:!a.done}))&&(this.response=this.responseText+=u)}a.done?Ar(this):Sr(this),this.readyState==3&&lu(this)}},n.Oa=function(a){this.g&&(this.response=this.responseText=a,Ar(this))},n.Na=function(a){this.g&&(this.response=a,Ar(this))},n.ga=function(){this.g&&Ar(this)};function Ar(a){a.readyState=4,a.l=null,a.j=null,a.B=null,Sr(a)}n.setRequestHeader=function(a,u){this.A.append(a,u)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],u=this.h.entries();for(var d=u.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=u.next();return a.join(`\r
`)};function Sr(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Cs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function uu(a){let u="";return Es(a,function(d,g){u+=g,u+=":",u+=d,u+=`\r
`}),u}function Qo(a,u,d){e:{for(g in d){var g=!1;break e}g=!0}g||(d=uu(d),typeof a=="string"?d!=null&&_r(d):ie(a,u,d))}function he(a){Me.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}p(he,Me);var Zg=/^https?$/i,e_=["POST","PUT"];n=he.prototype,n.Fa=function(a){this.H=a},n.ea=function(a,u,d,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);u=u?u.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Wl.g(),this.g.onreadystatechange=m(h(this.Ca,this));try{this.B=!0,this.g.open(u,String(a),!0),this.B=!1}catch(b){hu(this,b);return}if(a=d||"",d=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var S in g)d.set(S,g[S]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(const b of g.keys())d.set(b,g.get(b));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(d.keys()).find(b=>b.toLowerCase()=="content-type"),S=o.FormData&&a instanceof o.FormData,!(Array.prototype.indexOf.call(e_,u,void 0)>=0)||g||S||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[b,V]of d)this.g.setRequestHeader(b,V);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(b){hu(this,b)}};function hu(a,u){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=u,a.o=5,du(a),bs(a)}function du(a){a.A||(a.A=!0,Ve(a,"complete"),Ve(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,Ve(this,"complete"),Ve(this,"abort"),bs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),bs(this,!0)),he.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?fu(this):this.Xa())},n.Xa=function(){fu(this)};function fu(a){if(a.h&&typeof i<"u"){if(a.v&&Rt(a)==4)setTimeout(a.Ca.bind(a),0);else if(Ve(a,"readystatechange"),Rt(a)==4){a.h=!1;try{const b=a.ca();e:switch(b){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var d;if(!(d=u)){var g;if(g=b===0){let V=String(a.D).match(nu)[1]||null;!V&&o.self&&o.self.location&&(V=o.self.location.protocol.slice(0,-1)),g=!Zg.test(V?V.toLowerCase():"")}d=g}if(d)Ve(a,"complete"),Ve(a,"success");else{a.o=6;try{var S=Rt(a)>2?a.g.statusText:""}catch{S=""}a.l=S+" ["+a.ca()+"]",du(a)}}finally{bs(a)}}}}function bs(a,u){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);const d=a.g;a.g=null,u||Ve(a,"ready");try{d.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function Rt(a){return a.g?a.g.readyState:0}n.ca=function(){try{return Rt(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(a){if(this.g){var u=this.g.responseText;return a&&u.indexOf(a)==0&&(u=u.substring(a.length)),Lg(u)}};function pu(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function t_(a){const u={};a=(a.g&&Rt(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<a.length;g++){if(E(a[g]))continue;var d=Bg(a[g]);const S=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();const b=u[S]||[];u[S]=b,b.push(d)}bg(u,function(g){return g.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Cr(a,u,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||u}function mu(a){this.za=0,this.i=[],this.j=new gr,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Cr("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Cr("baseRetryDelayMs",5e3,a),this.Za=Cr("retryDelaySeedMs",1e4,a),this.Ta=Cr("forwardChannelMaxRetries",2,a),this.va=Cr("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new Yl(a&&a.concurrentRequestLimit),this.Ba=new Jg,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=mu.prototype,n.ka=8,n.I=1,n.connect=function(a,u,d,g){xe(0),this.W=a,this.H=u||{},d&&g!==void 0&&(this.H.OSID=d,this.H.OAID=g),this.F=this.X,this.J=Au(this,null,this.W),Ps(this)};function Xo(a){if(gu(a),a.I==3){var u=a.V++,d=Ze(a.J);if(ie(d,"SID",a.M),ie(d,"RID",u),ie(d,"TYPE","terminate"),br(a,d),u=new St(a,a.j,u),u.M=2,u.A=Ss(Ze(d)),d=!1,o.navigator&&o.navigator.sendBeacon)try{d=o.navigator.sendBeacon(u.A.toString(),"")}catch{}!d&&o.Image&&(new Image().src=u.A,d=!0),d||(u.g=Su(u.j,null),u.g.ea(u.A)),u.F=Date.now(),As(u)}Iu(a)}function Rs(a){a.g&&(Jo(a),a.g.cancel(),a.g=null)}function gu(a){Rs(a),a.v&&(o.clearTimeout(a.v),a.v=null),ks(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&o.clearTimeout(a.m),a.m=null)}function Ps(a){if(!Jl(a.h)&&!a.m){a.m=!0;var u=a.Ea;ee||y(),Y||(ee(),Y=!0),w.add(u,a),a.D=0}}function n_(a,u){return Zl(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=u.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=mr(h(a.Ea,a,u),vu(a,a.D)),a.D++,!0)}n.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;const S=new St(this,this.j,a);let b=this.o;if(this.U&&(b?(b=Rl(b),kl(b,this.U)):b=this.U),this.u!==null||this.R||(S.J=b,b=null),this.S)e:{for(var u=0,d=0;d<this.i.length;d++){t:{var g=this.i[d];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(u+=g,u>4096){u=d;break e}if(u===4096||d===this.i.length-1){u=d+1;break e}}u=1e3}else u=1e3;u=yu(this,S,u),d=Ze(this.J),ie(d,"RID",a),ie(d,"CVER",22),this.G&&ie(d,"X-HTTP-Session-Id",this.G),br(this,d),b&&(this.R?u="headers="+_r(uu(b))+"&"+u:this.u&&Qo(d,this.u,b)),zo(this.h,S),this.Ra&&ie(d,"TYPE","init"),this.S?(ie(d,"$req",u),ie(d,"SID","null"),S.U=!0,Ho(S,d,null)):Ho(S,d,u),this.I=2}}else this.I==3&&(a?_u(this,a):this.i.length==0||Jl(this.h)||_u(this))};function _u(a,u){var d;u?d=u.l:d=a.V++;const g=Ze(a.J);ie(g,"SID",a.M),ie(g,"RID",d),ie(g,"AID",a.K),br(a,g),a.u&&a.o&&Qo(g,a.u,a.o),d=new St(a,a.j,d,a.D+1),a.u===null&&(d.J=a.o),u&&(a.i=u.G.concat(a.i)),u=yu(a,d,1e3),d.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),zo(a.h,d),Ho(d,g,u)}function br(a,u){a.H&&Es(a.H,function(d,g){ie(u,g,d)}),a.l&&Es({},function(d,g){ie(u,g,d)})}function yu(a,u,d){d=Math.min(a.i.length,d);const g=a.l?h(a.l.Ka,a.l,a):null;e:{var S=a.i;let K=-1;for(;;){const _e=["count="+d];K==-1?d>0?(K=S[0].g,_e.push("ofs="+K)):K=0:_e.push("ofs="+K);let re=!0;for(let Ae=0;Ae<d;Ae++){var b=S[Ae].g;const et=S[Ae].map;if(b-=K,b<0)K=Math.max(0,S[Ae].g-100),re=!1;else try{b="req"+b+"_"||"";try{var V=et instanceof Map?et:Object.entries(et);for(const[sn,Pt]of V){let kt=Pt;c(Pt)&&(kt=xo(Pt)),_e.push(b+sn+"="+encodeURIComponent(kt))}}catch(sn){throw _e.push(b+"type="+encodeURIComponent("_badmap")),sn}}catch{g&&g(et)}}if(re){V=_e.join("&");break e}}V=void 0}return a=a.i.splice(0,d),u.G=a,V}function Eu(a){if(!a.g&&!a.v){a.Y=1;var u=a.Da;ee||y(),Y||(ee(),Y=!0),w.add(u,a),a.A=0}}function Yo(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=mr(h(a.Da,a),vu(a,a.A)),a.A++,!0)}n.Da=function(){if(this.v=null,Tu(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=mr(h(this.Wa,this),a)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,xe(10),Rs(this),Tu(this))};function Jo(a){a.B!=null&&(o.clearTimeout(a.B),a.B=null)}function Tu(a){a.g=new St(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var u=Ze(a.na);ie(u,"RID","rpc"),ie(u,"SID",a.M),ie(u,"AID",a.K),ie(u,"CI",a.F?"0":"1"),!a.F&&a.ia&&ie(u,"TO",a.ia),ie(u,"TYPE","xmlhttp"),br(a,u),a.u&&a.o&&Qo(u,a.u,a.o),a.O&&(a.g.H=a.O);var d=a.g;a=a.ba,d.M=1,d.A=Ss(Ze(u)),d.u=null,d.R=!0,Gl(d,a)}n.Va=function(){this.C!=null&&(this.C=null,Rs(this),Yo(this),xe(19))};function ks(a){a.C!=null&&(o.clearTimeout(a.C),a.C=null)}function wu(a,u){var d=null;if(a.g==u){ks(a),Jo(a),a.g=null;var g=2}else if(Wo(a.h,u))d=u.G,eu(a.h,u),g=1;else return;if(a.I!=0){if(u.o)if(g==1){d=u.u?u.u.length:0,u=Date.now()-u.F;var S=a.D;g=vs(),Ve(g,new jl(g,d)),Ps(a)}else Eu(a);else if(S=u.m,S==3||S==0&&u.X>0||!(g==1&&n_(a,u)||g==2&&Yo(a)))switch(d&&d.length>0&&(u=a.h,u.i=u.i.concat(d)),S){case 1:rn(a,5);break;case 4:rn(a,10);break;case 3:rn(a,6);break;default:rn(a,2)}}}function vu(a,u){let d=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(d*=2),d*u}function rn(a,u){if(a.j.info("Error code "+u),u==2){var d=h(a.bb,a),g=a.Ua;const S=!g;g=new Ct(g||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Er(g,"https"),Ss(g),S?Xg(g.toString(),d):Yg(g.toString(),d)}else xe(2);a.I=0,a.l&&a.l.pa(u),Iu(a),gu(a)}n.bb=function(a){a?(this.j.info("Successfully pinged google.com"),xe(2)):(this.j.info("Failed to ping google.com"),xe(1))};function Iu(a){if(a.I=0,a.ja=[],a.l){const u=tu(a.h);(u.length!=0||a.i.length!=0)&&(C(a.ja,u),C(a.ja,a.i),a.h.i.length=0,_(a.i),a.i.length=0),a.l.oa()}}function Au(a,u,d){var g=d instanceof Ct?Ze(d):new Ct(d);if(g.g!="")u&&(g.g=u+"."+g.g),Tr(g,g.u);else{var S=o.location;g=S.protocol,u=u?u+"."+S.hostname:S.hostname,S=+S.port;const b=new Ct(null);g&&Er(b,g),u&&(b.g=u),S&&Tr(b,S),d&&(b.h=d),g=b}return d=a.G,u=a.wa,d&&u&&ie(g,d,u),ie(g,"VER",a.ka),br(a,g),g}function Su(a,u,d){if(u&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return u=a.Aa&&!a.ma?new he(new Go({ab:d})):new he(a.ma),u.Fa(a.L),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Cu(){}n=Cu.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Ns(){}Ns.prototype.g=function(a,u){return new je(a,u)};function je(a,u){Me.call(this),this.g=new mu(u),this.l=a,this.h=u&&u.messageUrlParams||null,a=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(a?a["X-WebChannel-Content-Type"]=u.messageContentType:a={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.sa&&(a?a["X-WebChannel-Client-Profile"]=u.sa:a={"X-WebChannel-Client-Profile":u.sa}),this.g.U=a,(a=u&&u.Qb)&&!E(a)&&(this.g.u=a),this.A=u&&u.supportsCrossDomainXhr||!1,this.v=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!E(u)&&(this.g.G=u,a=this.h,a!==null&&u in a&&(a=this.h,u in a&&delete a[u])),this.j=new An(this)}p(je,Me),je.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},je.prototype.close=function(){Xo(this.g)},je.prototype.o=function(a){var u=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.v&&(d={},d.__data__=xo(a),a=d);u.i.push(new Hg(u.Ya++,a)),u.I==3&&Ps(u)},je.prototype.N=function(){this.g.l=null,delete this.j,Xo(this.g),delete this.g,je.Z.N.call(this)};function bu(a){Fo.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var u=a.__sm__;if(u){e:{for(const d in u){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,u=u!==null&&a in u?u[a]:void 0),this.data=u}else this.data=a}p(bu,Fo);function Ru(){Bo.call(this),this.status=1}p(Ru,Bo);function An(a){this.g=a}p(An,Cu),An.prototype.ra=function(){Ve(this.g,"a")},An.prototype.qa=function(a){Ve(this.g,new bu(a))},An.prototype.pa=function(a){Ve(this.g,new Ru)},An.prototype.oa=function(){Ve(this.g,"b")},Ns.prototype.createWebChannel=Ns.prototype.g,je.prototype.send=je.prototype.o,je.prototype.open=je.prototype.m,je.prototype.close=je.prototype.close,Lf=function(){return new Ns},Mf=function(){return vs()},Nf=en,Da={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Is.NO_ERROR=0,Is.TIMEOUT=8,Is.HTTP_ERROR=6,Xs=Is,ql.COMPLETE="complete",kf=ql,Bl.EventType=fr,fr.OPEN="a",fr.CLOSE="b",fr.ERROR="c",fr.MESSAGE="d",Me.prototype.listen=Me.prototype.J,Rr=Bl,he.prototype.listenOnce=he.prototype.K,he.prototype.getLastError=he.prototype.Ha,he.prototype.getLastErrorCode=he.prototype.ya,he.prototype.getStatus=he.prototype.ca,he.prototype.getResponseJson=he.prototype.La,he.prototype.getResponseText=he.prototype.la,he.prototype.send=he.prototype.ea,he.prototype.setWithCredentials=he.prototype.Fa,Pf=he}).apply(typeof Os<"u"?Os:typeof self<"u"?self:typeof window<"u"?window:{});const Xu="@firebase/firestore",Yu="4.9.2";/**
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
 */class De{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}De.UNAUTHENTICATED=new De(null),De.GOOGLE_CREDENTIALS=new De("google-credentials-uid"),De.FIRST_PARTY=new De("first-party-uid"),De.MOCK_USER=new De("mock-user");/**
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
 */let ir="12.3.0";/**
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
 */const dn=new PE("@firebase/firestore");function Pn(){return dn.logLevel}function F(n,...e){if(dn.logLevel<=Z.DEBUG){const t=e.map(Sc);dn.debug(`Firestore (${ir}): ${n}`,...t)}}function Tt(n,...e){if(dn.logLevel<=Z.ERROR){const t=e.map(Sc);dn.error(`Firestore (${ir}): ${n}`,...t)}}function Gn(n,...e){if(dn.logLevel<=Z.WARN){const t=e.map(Sc);dn.warn(`Firestore (${ir}): ${n}`,...t)}}function Sc(n){if(typeof n=="string")return n;try{/**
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
*/return function(t){return JSON.stringify(t)}(n)}catch{return n}}/**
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
 */function H(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Df(n,r,t)}function Df(n,e,t){let r=`FIRESTORE (${ir}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Tt(r),new Error(r)}function te(n,e,t,r){let s="Unexpected state";typeof t=="string"?s=t:r=t,n||Df(e,s,r)}function z(n,e){return n}/**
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
 */const L={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class U extends Sf{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class ln{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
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
 */class Of{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class kE{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(De.UNAUTHENTICATED))}shutdown(){}}class NE{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class ME{constructor(e){this.t=e,this.currentUser=De.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){te(this.o===void 0,42304);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new ln;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new ln,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const l=i;e.enqueueRetryable(async()=>{await l.promise,await s(this.currentUser)})},c=l=>{F("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(l=>c(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(F("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new ln)}},0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(F("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(te(typeof r.accessToken=="string",31837,{l:r}),new Of(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return te(e===null||typeof e=="string",2055,{h:e}),new De(e)}}class LE{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=De.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class DE{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new LE(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(De.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Ju{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class OE{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Xe(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){te(this.o===void 0,3512);const r=i=>{i.error!=null&&F("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,F("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{F("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):F("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Ju(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(te(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Ju(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function VE(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */class Cc{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=VE(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%62))}return r}}function Q(n,e){return n<e?-1:n>e?1:0}function Oa(n,e){const t=Math.min(n.length,e.length);for(let r=0;r<t;r++){const s=n.charAt(r),i=e.charAt(r);if(s!==i)return oa(s)===oa(i)?Q(s,i):oa(s)?1:-1}return Q(n.length,e.length)}const xE=55296,FE=57343;function oa(n){const e=n.charCodeAt(0);return e>=xE&&e<=FE}function Qn(n,e,t){return n.length===e.length&&n.every((r,s)=>t(r,e[s]))}/**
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
 */const Zu="__name__";class tt{constructor(e,t,r){t===void 0?t=0:t>e.length&&H(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&H(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return tt.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof tt?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=tt.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return Q(e.length,t.length)}static compareSegments(e,t){const r=tt.isNumericId(e),s=tt.isNumericId(t);return r&&!s?-1:!r&&s?1:r&&s?tt.extractNumericId(e).compare(tt.extractNumericId(t)):Oa(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Ht.fromString(e.substring(4,e.length-2))}}class ce extends tt{construct(e,t,r){return new ce(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new U(L.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(s=>s.length>0))}return new ce(t)}static emptyPath(){return new ce([])}}const BE=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Pe extends tt{construct(e,t,r){return new Pe(e,t,r)}static isValidIdentifier(e){return BE.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Pe.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Zu}static keyField(){return new Pe([Zu])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new U(L.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let o=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new U(L.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new U(L.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new U(L.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Pe(t)}static emptyPath(){return new Pe([])}}/**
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
 */class ${constructor(e){this.path=e}static fromPath(e){return new $(ce.fromString(e))}static fromName(e){return new $(ce.fromString(e).popFirst(5))}static empty(){return new $(ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new $(new ce(e.slice()))}}/**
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
 */function Vf(n,e,t){if(!t)throw new U(L.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function UE(n,e,t,r){if(e===!0&&r===!0)throw new U(L.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function eh(n){if(!$.isDocumentKey(n))throw new U(L.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function th(n){if($.isDocumentKey(n))throw new U(L.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function xf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function bc(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":H(12329,{type:typeof n})}function Un(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new U(L.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=bc(n);throw new U(L.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function me(n,e){const t={typeString:n};return e&&(t.value=e),t}function cs(n,e){if(!xf(n))throw new U(L.INVALID_ARGUMENT,"JSON must be an object");let t;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const o=n[r];if(s&&typeof o!==s){t=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${r}' field to equal '${i.value}'`;break}}if(t)throw new U(L.INVALID_ARGUMENT,t);return!0}/**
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
 */const nh=-62135596800,rh=1e6;class ne{static now(){return ne.fromMillis(Date.now())}static fromDate(e){return ne.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*rh);return new ne(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new U(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new U(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<nh)throw new U(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new U(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/rh}_compareTo(e){return this.seconds===e.seconds?Q(this.nanoseconds,e.nanoseconds):Q(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:ne._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(cs(e,ne._jsonSchema))return new ne(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-nh;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}ne._jsonSchemaVersion="firestore/timestamp/1.0",ne._jsonSchema={type:me("string",ne._jsonSchemaVersion),seconds:me("number"),nanoseconds:me("number")};/**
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
 */class W{static fromTimestamp(e){return new W(e)}static min(){return new W(new ne(0,0))}static max(){return new W(new ne(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Qr=-1;function $E(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=W.fromTimestamp(r===1e9?new ne(t+1,0):new ne(t,r));return new zt(s,$.empty(),e)}function HE(n){return new zt(n.readTime,n.key,Qr)}class zt{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new zt(W.min(),$.empty(),Qr)}static max(){return new zt(W.max(),$.empty(),Qr)}}function jE(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=$.comparator(n.documentKey,e.documentKey),t!==0?t:Q(n.largestBatchId,e.largestBatchId))}/**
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
 */const qE="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class WE{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function or(n){if(n.code!==L.FAILED_PRECONDITION||n.message!==qE)throw n;F("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class M{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&H(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new M((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof M?t:M.resolve(t)}catch(t){return M.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):M.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):M.reject(t)}static resolve(e){return new M((t,r)=>{t(e)})}static reject(e){return new M((t,r)=>{r(e)})}static waitFor(e){return new M((t,r)=>{let s=0,i=0,o=!1;e.forEach(c=>{++s,c.next(()=>{++i,o&&i===s&&t()},l=>r(l))}),o=!0,i===s&&t()})}static or(e){let t=M.resolve(!1);for(const r of e)t=t.next(s=>s?M.resolve(s):r());return t}static forEach(e,t){const r=[];return e.forEach((s,i)=>{r.push(t.call(this,s,i))}),this.waitFor(r)}static mapArray(e,t){return new M((r,s)=>{const i=e.length,o=new Array(i);let c=0;for(let l=0;l<i;l++){const h=l;t(e[h]).next(f=>{o[h]=f,++c,c===i&&r(o)},f=>s(f))}})}static doWhile(e,t){return new M((r,s)=>{const i=()=>{e()===!0?t().next(()=>{i()},s):r()};i()})}}function zE(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ar(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Ji{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}Ji.ce=-1;/**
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
 */const Rc=-1;function Zi(n){return n==null}function pi(n){return n===0&&1/n==-1/0}function KE(n){return typeof n=="number"&&Number.isInteger(n)&&!pi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const Ff="";function GE(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=sh(e)),e=QE(n.get(t),e);return sh(e)}function QE(n,e){let t=e;const r=n.length;for(let s=0;s<r;s++){const i=n.charAt(s);switch(i){case"\0":t+="";break;case Ff:t+="";break;default:t+=i}}return t}function sh(n){return n+Ff+""}/**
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
 */function ih(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function gn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Bf(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class le{constructor(e,t){this.comparator=e,this.root=t||Re.EMPTY}insert(e,t){return new le(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Re.BLACK,null,null))}remove(e){return new le(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Re.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){const e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Vs(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Vs(this.root,e,this.comparator,!1)}getReverseIterator(){return new Vs(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Vs(this.root,e,this.comparator,!0)}}class Vs{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Re{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??Re.RED,this.left=s??Re.EMPTY,this.right=i??Re.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new Re(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Re.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return Re.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Re.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Re.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw H(43730,{key:this.key,value:this.value});if(this.right.isRed())throw H(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw H(27949);return e+(this.isRed()?0:1)}}Re.EMPTY=null,Re.RED=!0,Re.BLACK=!1;Re.EMPTY=new class{constructor(){this.size=0}get key(){throw H(57766)}get value(){throw H(16141)}get color(){throw H(16727)}get left(){throw H(29726)}get right(){throw H(36894)}copy(e,t,r,s,i){return this}insert(e,t,r){return new Re(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Te{constructor(e){this.comparator=e,this.data=new le(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new oh(this.data.getIterator())}getIteratorFrom(e){return new oh(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof Te)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new Te(this.comparator);return t.data=e,t}}class oh{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Ye{constructor(e){this.fields=e,e.sort(Pe.comparator)}static empty(){return new Ye([])}unionWith(e){let t=new Te(Pe.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new Ye(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Qn(this.fields,e.fields,(t,r)=>t.isEqual(r))}}/**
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
 */class Uf extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Ne{constructor(e){this.binaryString=e}static fromBase64String(e){const t=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Uf("Invalid base64 string: "+i):i}}(e);return new Ne(t)}static fromUint8Array(e){const t=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new Ne(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Q(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ne.EMPTY_BYTE_STRING=new Ne("");const XE=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Kt(n){if(te(!!n,39018),typeof n=="string"){let e=0;const t=XE.exec(n);if(te(!!t,46558,{timestamp:n}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:fe(n.seconds),nanos:fe(n.nanos)}}function fe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Gt(n){return typeof n=="string"?Ne.fromBase64String(n):Ne.fromUint8Array(n)}/**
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
 */const $f="server_timestamp",Hf="__type__",jf="__previous_value__",qf="__local_write_time__";function Pc(n){var t,r;return((r=(((t=n==null?void 0:n.mapValue)==null?void 0:t.fields)||{})[Hf])==null?void 0:r.stringValue)===$f}function eo(n){const e=n.mapValue.fields[jf];return Pc(e)?eo(e):e}function Xr(n){const e=Kt(n.mapValue.fields[qf].timestampValue);return new ne(e.seconds,e.nanos)}/**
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
 */class YE{constructor(e,t,r,s,i,o,c,l,h,f){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=h,this.isUsingEmulator=f}}const mi="(default)";class Yr{constructor(e,t){this.projectId=e,this.database=t||mi}static empty(){return new Yr("","")}get isDefaultDatabase(){return this.database===mi}isEqual(e){return e instanceof Yr&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Wf="__type__",JE="__max__",xs={mapValue:{}},zf="__vector__",gi="value";function Qt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Pc(n)?4:eT(n)?9007199254740991:ZE(n)?10:11:H(28295,{value:n})}function lt(n,e){if(n===e)return!0;const t=Qt(n);if(t!==Qt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Xr(n).isEqual(Xr(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=Kt(s.timestampValue),c=Kt(i.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(s,i){return Gt(s.bytesValue).isEqual(Gt(i.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(s,i){return fe(s.geoPointValue.latitude)===fe(i.geoPointValue.latitude)&&fe(s.geoPointValue.longitude)===fe(i.geoPointValue.longitude)}(n,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return fe(s.integerValue)===fe(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=fe(s.doubleValue),c=fe(i.doubleValue);return o===c?pi(o)===pi(c):isNaN(o)&&isNaN(c)}return!1}(n,e);case 9:return Qn(n.arrayValue.values||[],e.arrayValue.values||[],lt);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},c=i.mapValue.fields||{};if(ih(o)!==ih(c))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(c[l]===void 0||!lt(o[l],c[l])))return!1;return!0}(n,e);default:return H(52216,{left:n})}}function Jr(n,e){return(n.values||[]).find(t=>lt(t,e))!==void 0}function Xn(n,e){if(n===e)return 0;const t=Qt(n),r=Qt(e);if(t!==r)return Q(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return Q(n.booleanValue,e.booleanValue);case 2:return function(i,o){const c=fe(i.integerValue||i.doubleValue),l=fe(o.integerValue||o.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1}(n,e);case 3:return ah(n.timestampValue,e.timestampValue);case 4:return ah(Xr(n),Xr(e));case 5:return Oa(n.stringValue,e.stringValue);case 6:return function(i,o){const c=Gt(i),l=Gt(o);return c.compareTo(l)}(n.bytesValue,e.bytesValue);case 7:return function(i,o){const c=i.split("/"),l=o.split("/");for(let h=0;h<c.length&&h<l.length;h++){const f=Q(c[h],l[h]);if(f!==0)return f}return Q(c.length,l.length)}(n.referenceValue,e.referenceValue);case 8:return function(i,o){const c=Q(fe(i.latitude),fe(o.latitude));return c!==0?c:Q(fe(i.longitude),fe(o.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return ch(n.arrayValue,e.arrayValue);case 10:return function(i,o){var m,_,C,R;const c=i.fields||{},l=o.fields||{},h=(m=c[gi])==null?void 0:m.arrayValue,f=(_=l[gi])==null?void 0:_.arrayValue,p=Q(((C=h==null?void 0:h.values)==null?void 0:C.length)||0,((R=f==null?void 0:f.values)==null?void 0:R.length)||0);return p!==0?p:ch(h,f)}(n.mapValue,e.mapValue);case 11:return function(i,o){if(i===xs.mapValue&&o===xs.mapValue)return 0;if(i===xs.mapValue)return 1;if(o===xs.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),h=o.fields||{},f=Object.keys(h);l.sort(),f.sort();for(let p=0;p<l.length&&p<f.length;++p){const m=Oa(l[p],f[p]);if(m!==0)return m;const _=Xn(c[l[p]],h[f[p]]);if(_!==0)return _}return Q(l.length,f.length)}(n.mapValue,e.mapValue);default:throw H(23264,{he:t})}}function ah(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Q(n,e);const t=Kt(n),r=Kt(e),s=Q(t.seconds,r.seconds);return s!==0?s:Q(t.nanos,r.nanos)}function ch(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=Xn(t[s],r[s]);if(i)return i}return Q(t.length,r.length)}function Yn(n){return Va(n)}function Va(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){const r=Kt(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return Gt(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return $.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=Va(i);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Va(t.fields[o])}`;return s+"}"}(n.mapValue):H(61005,{value:n})}function Ys(n){switch(Qt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=eo(n);return e?16+Ys(e):16;case 5:return 2*n.stringValue.length;case 6:return Gt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+Ys(i),0)}(n.arrayValue);case 10:case 11:return function(r){let s=0;return gn(r.fields,(i,o)=>{s+=i.length+Ys(o)}),s}(n.mapValue);default:throw H(13486,{value:n})}}function xa(n){return!!n&&"integerValue"in n}function kc(n){return!!n&&"arrayValue"in n}function lh(n){return!!n&&"nullValue"in n}function uh(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Js(n){return!!n&&"mapValue"in n}function ZE(n){var t,r;return((r=(((t=n==null?void 0:n.mapValue)==null?void 0:t.fields)||{})[Wf])==null?void 0:r.stringValue)===zf}function xr(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){const e={mapValue:{fields:{}}};return gn(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=xr(r)),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=xr(n.arrayValue.values[t]);return e}return{...n}}function eT(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===JE}/**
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
 */class ze{constructor(e){this.value=e}static empty(){return new ze({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Js(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=xr(t)}setAll(e){let t=Pe.emptyPath(),r={},s=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=xr(o):s.push(c.lastSegment())});const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());Js(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return lt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Js(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){gn(t,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new ze(xr(this.value))}}function Kf(n){const e=[];return gn(n.fields,(t,r)=>{const s=new Pe([t]);if(Js(r)){const i=Kf(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new Ye(e)}/**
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
 */class Oe{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new Oe(e,0,W.min(),W.min(),W.min(),ze.empty(),0)}static newFoundDocument(e,t,r,s){return new Oe(e,1,t,W.min(),r,s,0)}static newNoDocument(e,t){return new Oe(e,2,t,W.min(),W.min(),ze.empty(),0)}static newUnknownDocument(e,t){return new Oe(e,3,t,W.min(),W.min(),ze.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(W.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ze.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ze.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=W.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Oe&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Oe(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class _i{constructor(e,t){this.position=e,this.inclusive=t}}function hh(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],o=n.position[s];if(i.field.isKeyField()?r=$.comparator($.fromName(o.referenceValue),t.key):r=Xn(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function dh(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!lt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class yi{constructor(e,t="asc"){this.field=e,this.dir=t}}function tT(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Gf{}class ye extends Gf{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new rT(e,t,r):t==="array-contains"?new oT(e,r):t==="in"?new aT(e,r):t==="not-in"?new cT(e,r):t==="array-contains-any"?new lT(e,r):new ye(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new sT(e,r):new iT(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Xn(t,this.value)):t!==null&&Qt(this.value)===Qt(t)&&this.matchesComparison(Xn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return H(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class ut extends Gf{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new ut(e,t)}matches(e){return Qf(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Qf(n){return n.op==="and"}function Xf(n){return nT(n)&&Qf(n)}function nT(n){for(const e of n.filters)if(e instanceof ut)return!1;return!0}function Fa(n){if(n instanceof ye)return n.field.canonicalString()+n.op.toString()+Yn(n.value);if(Xf(n))return n.filters.map(e=>Fa(e)).join(",");{const e=n.filters.map(t=>Fa(t)).join(",");return`${n.op}(${e})`}}function Yf(n,e){return n instanceof ye?function(r,s){return s instanceof ye&&r.op===s.op&&r.field.isEqual(s.field)&&lt(r.value,s.value)}(n,e):n instanceof ut?function(r,s){return s instanceof ut&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,c)=>i&&Yf(o,s.filters[c]),!0):!1}(n,e):void H(19439)}function Jf(n){return n instanceof ye?function(t){return`${t.field.canonicalString()} ${t.op} ${Yn(t.value)}`}(n):n instanceof ut?function(t){return t.op.toString()+" {"+t.getFilters().map(Jf).join(" ,")+"}"}(n):"Filter"}class rT extends ye{constructor(e,t,r){super(e,t,r),this.key=$.fromName(r.referenceValue)}matches(e){const t=$.comparator(e.key,this.key);return this.matchesComparison(t)}}class sT extends ye{constructor(e,t){super(e,"in",t),this.keys=Zf("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class iT extends ye{constructor(e,t){super(e,"not-in",t),this.keys=Zf("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function Zf(n,e){var t;return(((t=e.arrayValue)==null?void 0:t.values)||[]).map(r=>$.fromName(r.referenceValue))}class oT extends ye{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return kc(t)&&Jr(t.arrayValue,this.value)}}class aT extends ye{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Jr(this.value.arrayValue,t)}}class cT extends ye{constructor(e,t){super(e,"not-in",t)}matches(e){if(Jr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Jr(this.value.arrayValue,t)}}class lT extends ye{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!kc(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>Jr(this.value.arrayValue,r))}}/**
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
 */class uT{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.Te=null}}function fh(n,e=null,t=[],r=[],s=null,i=null,o=null){return new uT(n,e,t,r,s,i,o)}function Nc(n){const e=z(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>Fa(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Zi(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>Yn(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>Yn(r)).join(",")),e.Te=t}return e.Te}function Mc(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!tT(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Yf(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!dh(n.startAt,e.startAt)&&dh(n.endAt,e.endAt)}function Ba(n){return $.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class to{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=l,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function hT(n,e,t,r,s,i,o,c){return new to(n,e,t,r,s,i,o,c)}function Lc(n){return new to(n)}function ph(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function dT(n){return n.collectionGroup!==null}function Fr(n){const e=z(n);if(e.Ie===null){e.Ie=[];const t=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new Te(Pe.comparator);return o.filters.forEach(l=>{l.getFlattenedFilters().forEach(h=>{h.isInequality()&&(c=c.add(h.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new yi(i,r))}),t.has(Pe.keyField().canonicalString())||e.Ie.push(new yi(Pe.keyField(),r))}return e.Ie}function rt(n){const e=z(n);return e.Ee||(e.Ee=fT(e,Fr(n))),e.Ee}function fT(n,e){if(n.limitType==="F")return fh(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new yi(s.field,i)});const t=n.endAt?new _i(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new _i(n.startAt.position,n.startAt.inclusive):null;return fh(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Ua(n,e,t){return new to(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function no(n,e){return Mc(rt(n),rt(e))&&n.limitType===e.limitType}function ep(n){return`${Nc(rt(n))}|lt:${n.limitType}`}function kn(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(s=>Jf(s)).join(", ")}]`),Zi(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(s=>Yn(s)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(s=>Yn(s)).join(",")),`Target(${r})`}(rt(n))}; limitType=${n.limitType})`}function ro(n,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):$.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(n,e)&&function(r,s){for(const i of Fr(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(n,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(n,e)&&function(r,s){return!(r.startAt&&!function(o,c,l){const h=hh(o,c,l);return o.inclusive?h<=0:h<0}(r.startAt,Fr(r),s)||r.endAt&&!function(o,c,l){const h=hh(o,c,l);return o.inclusive?h>=0:h>0}(r.endAt,Fr(r),s))}(n,e)}function pT(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function tp(n){return(e,t)=>{let r=!1;for(const s of Fr(n)){const i=mT(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function mT(n,e,t){const r=n.field.isKeyField()?$.comparator(e.key,t.key):function(i,o,c){const l=o.data.field(i),h=c.data.field(i);return l!==null&&h!==null?Xn(l,h):H(42886)}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return H(19790,{direction:n.dir})}}/**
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
 */class _n{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){gn(this.inner,(t,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Bf(this.inner)}size(){return this.innerSize}}/**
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
 */const gT=new le($.comparator);function wt(){return gT}const np=new le($.comparator);function Pr(...n){let e=np;for(const t of n)e=e.insert(t.key,t);return e}function rp(n){let e=np;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function cn(){return Br()}function sp(){return Br()}function Br(){return new _n(n=>n.toString(),(n,e)=>n.isEqual(e))}const _T=new le($.comparator),yT=new Te($.comparator);function X(...n){let e=yT;for(const t of n)e=e.add(t);return e}const ET=new Te(Q);function TT(){return ET}/**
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
 */function Dc(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:pi(e)?"-0":e}}function ip(n){return{integerValue:""+n}}function wT(n,e){return KE(e)?ip(e):Dc(n,e)}/**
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
 */class so{constructor(){this._=void 0}}function vT(n,e,t){return n instanceof Ei?function(s,i){const o={fields:{[Hf]:{stringValue:$f},[qf]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Pc(i)&&(i=eo(i)),i&&(o.fields[jf]=i),{mapValue:o}}(t,e):n instanceof Zr?ap(n,e):n instanceof es?cp(n,e):function(s,i){const o=op(s,i),c=mh(o)+mh(s.Ae);return xa(o)&&xa(s.Ae)?ip(c):Dc(s.serializer,c)}(n,e)}function IT(n,e,t){return n instanceof Zr?ap(n,e):n instanceof es?cp(n,e):t}function op(n,e){return n instanceof Ti?function(r){return xa(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class Ei extends so{}class Zr extends so{constructor(e){super(),this.elements=e}}function ap(n,e){const t=lp(e);for(const r of n.elements)t.some(s=>lt(s,r))||t.push(r);return{arrayValue:{values:t}}}class es extends so{constructor(e){super(),this.elements=e}}function cp(n,e){let t=lp(e);for(const r of n.elements)t=t.filter(s=>!lt(s,r));return{arrayValue:{values:t}}}class Ti extends so{constructor(e,t){super(),this.serializer=e,this.Ae=t}}function mh(n){return fe(n.integerValue||n.doubleValue)}function lp(n){return kc(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function AT(n,e){return n.field.isEqual(e.field)&&function(r,s){return r instanceof Zr&&s instanceof Zr||r instanceof es&&s instanceof es?Qn(r.elements,s.elements,lt):r instanceof Ti&&s instanceof Ti?lt(r.Ae,s.Ae):r instanceof Ei&&s instanceof Ei}(n.transform,e.transform)}class ST{constructor(e,t){this.version=e,this.transformResults=t}}class yt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new yt}static exists(e){return new yt(void 0,e)}static updateTime(e){return new yt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Zs(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class io{}function up(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new dp(n.key,yt.none()):new ls(n.key,n.data,yt.none());{const t=n.data,r=ze.empty();let s=new Te(Pe.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new yn(n.key,r,new Ye(s.toArray()),yt.none())}}function CT(n,e,t){n instanceof ls?function(s,i,o){const c=s.value.clone(),l=_h(s.fieldTransforms,i,o.transformResults);c.setAll(l),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(n,e,t):n instanceof yn?function(s,i,o){if(!Zs(s.precondition,i))return void i.convertToUnknownDocument(o.version);const c=_h(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(hp(s)),l.setAll(c),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(n,e,t):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function Ur(n,e,t,r){return n instanceof ls?function(i,o,c,l){if(!Zs(i.precondition,o))return c;const h=i.value.clone(),f=yh(i.fieldTransforms,l,o);return h.setAll(f),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null}(n,e,t,r):n instanceof yn?function(i,o,c,l){if(!Zs(i.precondition,o))return c;const h=yh(i.fieldTransforms,l,o),f=o.data;return f.setAll(hp(i)),f.setAll(h),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(p=>p.field))}(n,e,t,r):function(i,o,c){return Zs(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(n,e,t)}function bT(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=op(r.transform,s||null);i!=null&&(t===null&&(t=ze.empty()),t.set(r.field,i))}return t||null}function gh(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Qn(r,s,(i,o)=>AT(i,o))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class ls extends io{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class yn extends io{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function hp(n){const e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}}),e}function _h(n,e,t){const r=new Map;te(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let s=0;s<t.length;s++){const i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,IT(o,c,t[s]))}return r}function yh(n,e,t){const r=new Map;for(const s of n){const i=s.transform,o=t.data.field(s.field);r.set(s.field,vT(i,o,e))}return r}class dp extends io{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class RT extends io{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class PT{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&CT(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=Ur(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=Ur(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=sp();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;const l=up(o,c);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(W.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),X())}isEqual(e){return this.batchId===e.batchId&&Qn(this.mutations,e.mutations,(t,r)=>gh(t,r))&&Qn(this.baseMutations,e.baseMutations,(t,r)=>gh(t,r))}}class Oc{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){te(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return _T}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Oc(e,t,r,s)}}/**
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
 */class kT{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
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
 */class NT{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var pe,J;function MT(n){switch(n){case L.OK:return H(64938);case L.CANCELLED:case L.UNKNOWN:case L.DEADLINE_EXCEEDED:case L.RESOURCE_EXHAUSTED:case L.INTERNAL:case L.UNAVAILABLE:case L.UNAUTHENTICATED:return!1;case L.INVALID_ARGUMENT:case L.NOT_FOUND:case L.ALREADY_EXISTS:case L.PERMISSION_DENIED:case L.FAILED_PRECONDITION:case L.ABORTED:case L.OUT_OF_RANGE:case L.UNIMPLEMENTED:case L.DATA_LOSS:return!0;default:return H(15467,{code:n})}}function fp(n){if(n===void 0)return Tt("GRPC error has no .code"),L.UNKNOWN;switch(n){case pe.OK:return L.OK;case pe.CANCELLED:return L.CANCELLED;case pe.UNKNOWN:return L.UNKNOWN;case pe.DEADLINE_EXCEEDED:return L.DEADLINE_EXCEEDED;case pe.RESOURCE_EXHAUSTED:return L.RESOURCE_EXHAUSTED;case pe.INTERNAL:return L.INTERNAL;case pe.UNAVAILABLE:return L.UNAVAILABLE;case pe.UNAUTHENTICATED:return L.UNAUTHENTICATED;case pe.INVALID_ARGUMENT:return L.INVALID_ARGUMENT;case pe.NOT_FOUND:return L.NOT_FOUND;case pe.ALREADY_EXISTS:return L.ALREADY_EXISTS;case pe.PERMISSION_DENIED:return L.PERMISSION_DENIED;case pe.FAILED_PRECONDITION:return L.FAILED_PRECONDITION;case pe.ABORTED:return L.ABORTED;case pe.OUT_OF_RANGE:return L.OUT_OF_RANGE;case pe.UNIMPLEMENTED:return L.UNIMPLEMENTED;case pe.DATA_LOSS:return L.DATA_LOSS;default:return H(39323,{code:n})}}(J=pe||(pe={}))[J.OK=0]="OK",J[J.CANCELLED=1]="CANCELLED",J[J.UNKNOWN=2]="UNKNOWN",J[J.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",J[J.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",J[J.NOT_FOUND=5]="NOT_FOUND",J[J.ALREADY_EXISTS=6]="ALREADY_EXISTS",J[J.PERMISSION_DENIED=7]="PERMISSION_DENIED",J[J.UNAUTHENTICATED=16]="UNAUTHENTICATED",J[J.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",J[J.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",J[J.ABORTED=10]="ABORTED",J[J.OUT_OF_RANGE=11]="OUT_OF_RANGE",J[J.UNIMPLEMENTED=12]="UNIMPLEMENTED",J[J.INTERNAL=13]="INTERNAL",J[J.UNAVAILABLE=14]="UNAVAILABLE",J[J.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function LT(){return new TextEncoder}/**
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
 */const DT=new Ht([4294967295,4294967295],0);function Eh(n){const e=LT().encode(n),t=new Rf;return t.update(e),new Uint8Array(t.digest())}function Th(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Ht([t,r],0),new Ht([s,i],0)]}class Vc{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new kr(`Invalid padding: ${t}`);if(r<0)throw new kr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new kr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new kr(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=Ht.fromNumber(this.ge)}ye(e,t,r){let s=e.add(t.multiply(Ht.fromNumber(r)));return s.compare(DT)===1&&(s=new Ht([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const t=Eh(e),[r,s]=Th(t);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Vc(i,s,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.ge===0)return;const t=Eh(e),[r,s]=Th(t);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class kr extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class oo{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,us.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new oo(W.min(),s,new le(Q),wt(),X())}}class us{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new us(r,t,X(),X(),X())}}/**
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
 */class ei{constructor(e,t,r,s){this.be=e,this.removedTargetIds=t,this.key=r,this.De=s}}class pp{constructor(e,t){this.targetId=e,this.Ce=t}}class mp{constructor(e,t,r=Ne.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class wh{constructor(){this.ve=0,this.Fe=vh(),this.Me=Ne.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=X(),t=X(),r=X();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:H(38017,{changeType:i})}}),new us(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=vh()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,te(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class OT{constructor(e){this.Ge=e,this.ze=new Map,this.je=wt(),this.Je=Fs(),this.He=Fs(),this.Ye=new le(Q)}Ze(e){for(const t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(const t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,t=>{const r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:H(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach((r,s)=>{this.rt(s)&&t(s)})}st(e){const t=e.targetId,r=e.Ce.count,s=this.ot(t);if(s){const i=s.target;if(Ba(i))if(r===0){const o=new $(i.path);this.et(t,o,Oe.newNoDocument(o,W.min()))}else te(r===1,20013,{expectedCount:r});else{const o=this._t(t);if(o!==r){const c=this.ut(e),l=c?this.ct(c,e,o):1;if(l!==0){this.it(t);const h=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,h)}}}}}ut(e){const t=e.Ce.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let o,c;try{o=Gt(r).toUint8Array()}catch(l){if(l instanceof Uf)return Gn("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Vc(o,s,i)}catch(l){return Gn(l instanceof kr?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){const r=this.Ge.getRemoteKeysForTarget(t);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.et(t,i,null),s++)}),s}Tt(e){const t=new Map;this.ze.forEach((i,o)=>{const c=this.ot(o);if(c){if(i.current&&Ba(c.target)){const l=new $(c.target.path);this.It(l).has(o)||this.Et(o,l)||this.et(o,l,Oe.newNoDocument(l,e))}i.Be&&(t.set(o,i.ke()),i.qe())}});let r=X();this.He.forEach((i,o)=>{let c=!0;o.forEachWhile(l=>{const h=this.ot(l);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new oo(e,t,this.Ye,this.je,r);return this.je=wt(),this.Je=Fs(),this.He=Fs(),this.Ye=new le(Q),s}Xe(e,t){if(!this.rt(e))return;const r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,t)?s.Qe(t,1):s.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){const t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new wh,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new Te(Q),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new Te(Q),this.Je=this.Je.insert(e,t)),t}rt(e){const t=this.ot(e)!==null;return t||F("WatchChangeAggregator","Detected inactive target",e),t}ot(e){const t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new wh),this.Ge.getRemoteKeysForTarget(e).forEach(t=>{this.et(e,t,null)})}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}}function Fs(){return new le($.comparator)}function vh(){return new le($.comparator)}const VT={asc:"ASCENDING",desc:"DESCENDING"},xT={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},FT={and:"AND",or:"OR"};class BT{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function $a(n,e){return n.useProto3Json||Zi(e)?e:{value:e}}function wi(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function gp(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function UT(n,e){return wi(n,e.toTimestamp())}function st(n){return te(!!n,49232),W.fromTimestamp(function(t){const r=Kt(t);return new ne(r.seconds,r.nanos)}(n))}function xc(n,e){return Ha(n,e).canonicalString()}function Ha(n,e){const t=function(s){return new ce(["projects",s.projectId,"databases",s.database])}(n).child("documents");return e===void 0?t:t.child(e)}function _p(n){const e=ce.fromString(n);return te(vp(e),10190,{key:e.toString()}),e}function ja(n,e){return xc(n.databaseId,e.path)}function aa(n,e){const t=_p(e);if(t.get(1)!==n.databaseId.projectId)throw new U(L.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new U(L.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new $(Ep(t))}function yp(n,e){return xc(n.databaseId,e)}function $T(n){const e=_p(n);return e.length===4?ce.emptyPath():Ep(e)}function qa(n){return new ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Ep(n){return te(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Ih(n,e,t){return{name:ja(n,e),fields:t.value.mapValue.fields}}function HT(n,e){let t;if("targetChange"in e){e.targetChange;const r=function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:H(39313,{state:h})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(h,f){return h.useProto3Json?(te(f===void 0||typeof f=="string",58123),Ne.fromBase64String(f||"")):(te(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),Ne.fromUint8Array(f||new Uint8Array))}(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(h){const f=h.code===void 0?L.UNKNOWN:fp(h.code);return new U(f,h.message||"")}(o);t=new mp(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=aa(n,r.document.name),i=st(r.document.updateTime),o=r.document.createTime?st(r.document.createTime):W.min(),c=new ze({mapValue:{fields:r.document.fields}}),l=Oe.newFoundDocument(s,i,o,c),h=r.targetIds||[],f=r.removedTargetIds||[];t=new ei(h,f,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=aa(n,r.document),i=r.readTime?st(r.readTime):W.min(),o=Oe.newNoDocument(s,i),c=r.removedTargetIds||[];t=new ei([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=aa(n,r.document),i=r.removedTargetIds||[];t=new ei([],i,s,null)}else{if(!("filter"in e))return H(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new NT(s,i),c=r.targetId;t=new pp(c,o)}}return t}function jT(n,e){let t;if(e instanceof ls)t={update:Ih(n,e.key,e.value)};else if(e instanceof dp)t={delete:ja(n,e.key)};else if(e instanceof yn)t={update:Ih(n,e.key,e.data),updateMask:JT(e.fieldMask)};else{if(!(e instanceof RT))return H(16599,{Vt:e.type});t={verify:ja(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const c=o.transform;if(c instanceof Ei)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Zr)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof es)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Ti)return{fieldPath:o.field.canonicalString(),increment:c.Ae};throw H(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(t.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:UT(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:H(27497)}(n,e.precondition)),t}function qT(n,e){return n&&n.length>0?(te(e!==void 0,14353),n.map(t=>function(s,i){let o=s.updateTime?st(s.updateTime):st(i);return o.isEqual(W.min())&&(o=st(i)),new ST(o,s.transformResults||[])}(t,e))):[]}function WT(n,e){return{documents:[yp(n,e.path)]}}function zT(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=yp(n,s);const i=function(h){if(h.length!==0)return wp(ut.create(h,"and"))}(e.filters);i&&(t.structuredQuery.where=i);const o=function(h){if(h.length!==0)return h.map(f=>function(m){return{field:Nn(m.field),direction:QT(m.dir)}}(f))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);const c=$a(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(h){return{before:h.inclusive,values:h.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(h){return{before:!h.inclusive,values:h.position}}(e.endAt)),{ft:t,parent:s}}function KT(n){let e=$T(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){te(r===1,65062);const f=t.from[0];f.allDescendants?s=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=function(p){const m=Tp(p);return m instanceof ut&&Xf(m)?m.getFilters():[m]}(t.where));let o=[];t.orderBy&&(o=function(p){return p.map(m=>function(C){return new yi(Mn(C.field),function(P){switch(P){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(C.direction))}(m))}(t.orderBy));let c=null;t.limit&&(c=function(p){let m;return m=typeof p=="object"?p.value:p,Zi(m)?null:m}(t.limit));let l=null;t.startAt&&(l=function(p){const m=!!p.before,_=p.values||[];return new _i(_,m)}(t.startAt));let h=null;return t.endAt&&(h=function(p){const m=!p.before,_=p.values||[];return new _i(_,m)}(t.endAt)),hT(e,s,o,i,c,"F",l,h)}function GT(n,e){const t=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return H(28987,{purpose:s})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Tp(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Mn(t.unaryFilter.field);return ye.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Mn(t.unaryFilter.field);return ye.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Mn(t.unaryFilter.field);return ye.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Mn(t.unaryFilter.field);return ye.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return H(61313);default:return H(60726)}}(n):n.fieldFilter!==void 0?function(t){return ye.create(Mn(t.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return H(58110);default:return H(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return ut.create(t.compositeFilter.filters.map(r=>Tp(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return H(1026)}}(t.compositeFilter.op))}(n):H(30097,{filter:n})}function QT(n){return VT[n]}function XT(n){return xT[n]}function YT(n){return FT[n]}function Nn(n){return{fieldPath:n.canonicalString()}}function Mn(n){return Pe.fromServerFormat(n.fieldPath)}function wp(n){return n instanceof ye?function(t){if(t.op==="=="){if(uh(t.value))return{unaryFilter:{field:Nn(t.field),op:"IS_NAN"}};if(lh(t.value))return{unaryFilter:{field:Nn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(uh(t.value))return{unaryFilter:{field:Nn(t.field),op:"IS_NOT_NAN"}};if(lh(t.value))return{unaryFilter:{field:Nn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Nn(t.field),op:XT(t.op),value:t.value}}}(n):n instanceof ut?function(t){const r=t.getFilters().map(s=>wp(s));return r.length===1?r[0]:{compositeFilter:{op:YT(t.op),filters:r}}}(n):H(54877,{filter:n})}function JT(n){const e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function vp(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class xt{constructor(e,t,r,s,i=W.min(),o=W.min(),c=Ne.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new xt(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new xt(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new xt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new xt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class ZT{constructor(e){this.yt=e}}function ew(n){const e=KT({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Ua(e,e.limit,"L"):e}/**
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
 */class tw{constructor(){this.Cn=new nw}addToCollectionParentIndex(e,t){return this.Cn.add(t),M.resolve()}getCollectionParents(e,t){return M.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return M.resolve()}deleteFieldIndex(e,t){return M.resolve()}deleteAllFieldIndexes(e){return M.resolve()}createTargetIndexes(e,t){return M.resolve()}getDocumentsMatchingTarget(e,t){return M.resolve(null)}getIndexType(e,t){return M.resolve(0)}getFieldIndexes(e,t){return M.resolve([])}getNextCollectionGroupToUpdate(e){return M.resolve(null)}getMinOffset(e,t){return M.resolve(zt.min())}getMinOffsetFromCollectionGroup(e,t){return M.resolve(zt.min())}updateCollectionGroup(e,t,r){return M.resolve()}updateIndexEntries(e,t){return M.resolve()}}class nw{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new Te(ce.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Te(ce.comparator)).toArray()}}/**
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
 */const Ah={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Ip=41943040;class Be{static withCacheSize(e){return new Be(e,Be.DEFAULT_COLLECTION_PERCENTILE,Be.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}/**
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
 */Be.DEFAULT_COLLECTION_PERCENTILE=10,Be.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Be.DEFAULT=new Be(Ip,Be.DEFAULT_COLLECTION_PERCENTILE,Be.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Be.DISABLED=new Be(-1,0,0);/**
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
 */class Jn{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new Jn(0)}static cr(){return new Jn(-1)}}/**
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
 */const Sh="LruGarbageCollector",rw=1048576;function Ch([n,e],[t,r]){const s=Q(n,t);return s===0?Q(e,r):s}class sw{constructor(e){this.Ir=e,this.buffer=new Te(Ch),this.Er=0}dr(){return++this.Er}Ar(e){const t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();Ch(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class iw{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){F(Sh,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ar(t)?F(Sh,"Ignoring IndexedDB error during garbage collection: ",t):await or(t)}await this.Vr(3e5)})}}class ow{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return M.resolve(Ji.ce);const r=new sw(t);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(F("LruGarbageCollector","Garbage collection skipped; disabled"),M.resolve(Ah)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(F("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Ah):this.yr(e,t))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,s,i,o,c,l,h;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(p=>(p>this.params.maximumSequenceNumbersToCollect?(F("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),s=this.params.maximumSequenceNumbersToCollect):s=p,o=Date.now(),this.nthSequenceNumber(e,s))).next(p=>(r=p,c=Date.now(),this.removeTargets(e,r,t))).next(p=>(i=p,l=Date.now(),this.removeOrphanedDocuments(e,r))).next(p=>(h=Date.now(),Pn()<=Z.DEBUG&&F("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${p} documents in `+(h-l)+`ms
Total Duration: ${h-f}ms`),M.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:p})))}}function aw(n,e){return new ow(n,e)}/**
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
 */class cw{constructor(){this.changes=new _n(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Oe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?M.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class lw{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class uw{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(r!==null&&Ur(r.mutation,s,Ye.empty(),ne.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,X()).next(()=>r))}getLocalViewOfDocuments(e,t,r=X()){const s=cn();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,r).next(i=>{let o=Pr();return i.forEach((c,l)=>{o=o.insert(c,l.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){const r=cn();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,X()))}populateOverlays(e,t,r){const s=[];return r.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,s){let i=wt();const o=Br(),c=function(){return Br()}();return t.forEach((l,h)=>{const f=r.get(h.key);s.has(h.key)&&(f===void 0||f.mutation instanceof yn)?i=i.insert(h.key,h):f!==void 0?(o.set(h.key,f.mutation.getFieldMask()),Ur(f.mutation,h,f.mutation.getFieldMask(),ne.now())):o.set(h.key,Ye.empty())}),this.recalculateAndSaveOverlays(e,i).next(l=>(l.forEach((h,f)=>o.set(h,f)),t.forEach((h,f)=>c.set(h,new lw(f,o.get(h)??null))),c))}recalculateAndSaveOverlays(e,t){const r=Br();let s=new le((o,c)=>o-c),i=X();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(const c of o)c.keys().forEach(l=>{const h=t.get(l);if(h===null)return;let f=r.get(l)||Ye.empty();f=c.applyToLocalView(h,f),r.set(l,f);const p=(s.get(c.batchId)||X()).add(l);s=s.insert(c.batchId,p)})}).next(()=>{const o=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),h=l.key,f=l.value,p=sp();f.forEach(m=>{if(!i.has(m)){const _=up(t.get(m),r.get(m));_!==null&&p.set(m,_),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,h,p))}return M.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,s){return function(o){return $.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):dT(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):M.resolve(cn());let c=Qr,l=i;return o.next(h=>M.forEach(h,(f,p)=>(c<p.largestBatchId&&(c=p.largestBatchId),i.get(f)?M.resolve():this.remoteDocumentCache.getEntry(e,f).next(m=>{l=l.insert(f,m)}))).next(()=>this.populateOverlays(e,h,i)).next(()=>this.computeViews(e,l,h,X())).next(f=>({batchId:c,changes:rp(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new $(t)).next(r=>{let s=Pr();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let o=Pr();return this.indexManager.getCollectionParents(e,i).next(c=>M.forEach(c,l=>{const h=function(p,m){return new to(m,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)}(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,h,r,s).next(f=>{f.forEach((p,m)=>{o=o.insert(p,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s))).next(o=>{i.forEach((l,h)=>{const f=h.getKey();o.get(f)===null&&(o=o.insert(f,Oe.newInvalidDocument(f)))});let c=Pr();return o.forEach((l,h)=>{const f=i.get(l);f!==void 0&&Ur(f.mutation,h,Ye.empty(),ne.now()),ro(t,h)&&(c=c.insert(l,h))}),c})}}/**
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
 */class hw{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return M.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,function(s){return{id:s.id,version:s.version,createTime:st(s.createTime)}}(t)),M.resolve()}getNamedQuery(e,t){return M.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,function(s){return{name:s.name,query:ew(s.bundledQuery),readTime:st(s.readTime)}}(t)),M.resolve()}}/**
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
 */class dw{constructor(){this.overlays=new le($.comparator),this.qr=new Map}getOverlay(e,t){return M.resolve(this.overlays.get(t))}getOverlays(e,t){const r=cn();return M.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((s,i)=>{this.St(e,t,i)}),M.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),M.resolve()}getOverlaysForCollection(e,t,r){const s=cn(),i=t.length+1,o=new $(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){const l=c.getNext().value,h=l.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return M.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new le((h,f)=>h-f);const o=this.overlays.getIterator();for(;o.hasNext();){const h=o.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let f=i.get(h.largestBatchId);f===null&&(f=cn(),i=i.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}const c=cn(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((h,f)=>c.set(h,f)),!(c.size()>=s)););return M.resolve(c)}St(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new kT(t,r));let i=this.qr.get(t);i===void 0&&(i=X(),this.qr.set(t,i)),this.qr.set(t,i.add(r.key))}}/**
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
 */class fw{constructor(){this.sessionToken=Ne.EMPTY_BYTE_STRING}getSessionToken(e){return M.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,M.resolve()}}/**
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
 */class Fc{constructor(){this.Qr=new Te(Ce.$r),this.Ur=new Te(Ce.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){const r=new Ce(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Gr(new Ce(e,t))}zr(e,t){e.forEach(r=>this.removeReference(r,t))}jr(e){const t=new $(new ce([])),r=new Ce(t,e),s=new Ce(t,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const t=new $(new ce([])),r=new Ce(t,e),s=new Ce(t,e+1);let i=X();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const t=new Ce(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class Ce{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return $.comparator(e.key,t.key)||Q(e.Yr,t.Yr)}static Kr(e,t){return Q(e.Yr,t.Yr)||$.comparator(e.key,t.key)}}/**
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
 */class pw{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new Te(Ce.$r)}checkEmpty(e){return M.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new PT(i,t,r,s);this.mutationQueue.push(o);for(const c of s)this.Zr=this.Zr.add(new Ce(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return M.resolve(o)}lookupMutationBatch(e,t){return M.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.ei(r),i=s<0?0:s;return M.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return M.resolve(this.mutationQueue.length===0?Rc:this.tr-1)}getAllMutationBatches(e){return M.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new Ce(t,0),s=new Ce(t,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const c=this.Xr(o.Yr);i.push(c)}),M.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Te(Q);return t.forEach(s=>{const i=new Ce(s,0),o=new Ce(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],c=>{r=r.add(c.Yr)})}),M.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;$.isDocumentKey(i)||(i=i.child(""));const o=new Ce(new $(i),0);let c=new Te(Q);return this.Zr.forEachWhile(l=>{const h=l.key.path;return!!r.isPrefixOf(h)&&(h.length===s&&(c=c.add(l.Yr)),!0)},o),M.resolve(this.ti(c))}ti(e){const t=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){te(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return M.forEach(t.mutations,s=>{const i=new Ce(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,t){const r=new Ce(t,0),s=this.Zr.firstAfterOrEqual(r);return M.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,M.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class mw{constructor(e){this.ri=e,this.docs=function(){return new le($.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return M.resolve(r?r.document.mutableCopy():Oe.newInvalidDocument(t))}getEntries(e,t){let r=wt();return t.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Oe.newInvalidDocument(s))}),M.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=wt();const o=t.path,c=new $(o.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:h,value:{document:f}}=l.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||jE(HE(f),r)<=0||(s.has(f.key)||ro(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return M.resolve(i)}getAllFromCollectionGroup(e,t,r,s){H(9500)}ii(e,t){return M.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new gw(this)}getSize(e){return M.resolve(this.size)}}class gw extends cw{constructor(e){super(),this.Nr=e}applyChanges(e){const t=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?t.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),M.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}}/**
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
 */class _w{constructor(e){this.persistence=e,this.si=new _n(t=>Nc(t),Mc),this.lastRemoteSnapshotVersion=W.min(),this.highestTargetId=0,this.oi=0,this._i=new Fc,this.targetCount=0,this.ai=Jn.ur()}forEachTarget(e,t){return this.si.forEach((r,s)=>t(s)),M.resolve()}getLastRemoteSnapshotVersion(e){return M.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return M.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),M.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),M.resolve()}Pr(e){this.si.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.ai=new Jn(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,M.resolve()}updateTargetData(e,t){return this.Pr(t),M.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,M.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.si.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),M.waitFor(i).next(()=>s)}getTargetCount(e){return M.resolve(this.targetCount)}getTargetData(e,t){const r=this.si.get(t)||null;return M.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),M.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),M.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),M.resolve()}getMatchingKeysForTargetId(e,t){const r=this._i.Hr(t);return M.resolve(r)}containsKey(e,t){return M.resolve(this._i.containsKey(t))}}/**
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
 */class Ap{constructor(e,t){this.ui={},this.overlays={},this.ci=new Ji(0),this.li=!1,this.li=!0,this.hi=new fw,this.referenceDelegate=e(this),this.Pi=new _w(this),this.indexManager=new tw,this.remoteDocumentCache=function(s){return new mw(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new ZT(t),this.Ii=new hw(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new dw,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new pw(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){F("MemoryPersistence","Starting transaction:",e);const s=new yw(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,t){return M.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,t)))}}class yw extends WE{constructor(e){super(),this.currentSequenceNumber=e}}class Bc{constructor(e){this.persistence=e,this.Ri=new Fc,this.Vi=null}static mi(e){return new Bc(e)}get fi(){if(this.Vi)return this.Vi;throw H(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),M.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),M.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),M.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,t))}Ei(){this.Vi=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return M.forEach(this.fi,r=>{const s=$.fromPath(r);return this.gi(e,s).next(i=>{i||t.removeEntry(s,W.min())})}).next(()=>(this.Vi=null,t.apply(e)))}updateLimboDocument(e,t){return this.gi(e,t).next(r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())})}Ti(e){return 0}gi(e,t){return M.or([()=>M.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}}class vi{constructor(e,t){this.persistence=e,this.pi=new _n(r=>GE(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=aw(this,t)}static mi(e,t){return new vi(e,t)}Ei(){}di(e){return M.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){const t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>t.next(s=>r+s))}wr(e){let t=0;return this.pr(e,r=>{t++}).next(()=>t)}pr(e,t){return M.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?M.resolve():t(s)))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,t).next(c=>{c||(r++,i.removeEntry(o,W.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),M.resolve()}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),M.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),M.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),M.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Ys(e.data.value)),t}br(e,t,r){return M.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const s=this.pi.get(t);return M.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class Uc{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=s}static As(e,t){let r=X(),s=X();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Uc(e,t.fromCache,r,s)}}/**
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
 */class Ew{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class Tw{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return EE()?8:zE(_E())>0?6:4}()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.ys(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,t,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new Ew;return this.Ss(e,t,o).next(c=>{if(i.result=c,this.Vs)return this.bs(e,t,o,c.size)})}).next(()=>i.result)}bs(e,t,r,s){return r.documentReadCount<this.fs?(Pn()<=Z.DEBUG&&F("QueryEngine","SDK will not create cache indexes for query:",kn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),M.resolve()):(Pn()<=Z.DEBUG&&F("QueryEngine","Query:",kn(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(Pn()<=Z.DEBUG&&F("QueryEngine","The SDK decides to create cache indexes for query:",kn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,rt(t))):M.resolve())}ys(e,t){if(ph(t))return M.resolve(null);let r=rt(t);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(t.limit!==null&&s===1&&(t=Ua(t,null,"F"),r=rt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=X(...i);return this.ps.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,r).next(l=>{const h=this.Ds(t,c);return this.Cs(t,h,o,l.readTime)?this.ys(e,Ua(t,null,"F")):this.vs(e,h,t,l)}))})))}ws(e,t,r,s){return ph(t)||s.isEqual(W.min())?M.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(t,i);return this.Cs(t,o,r,s)?M.resolve(null):(Pn()<=Z.DEBUG&&F("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),kn(t)),this.vs(e,o,t,$E(s,Qr)).next(c=>c))})}Ds(e,t){let r=new Te(tp(e));return t.forEach((s,i)=>{ro(e,i)&&(r=r.add(i))}),r}Cs(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,t,r){return Pn()<=Z.DEBUG&&F("QueryEngine","Using full collection scan to execute query:",kn(t)),this.ps.getDocumentsMatchingQuery(e,t,zt.min(),r)}vs(e,t,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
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
 */const $c="LocalStore",ww=3e8;class vw{constructor(e,t,r,s){this.persistence=e,this.Fs=t,this.serializer=s,this.Ms=new le(Q),this.xs=new _n(i=>Nc(i),Mc),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new uw(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Ms))}}function Iw(n,e,t,r){return new vw(n,e,t,r)}async function Sp(n,e){const t=z(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,t.Bs(e),t.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],c=[];let l=X();for(const h of s){o.push(h.batchId);for(const f of h.mutations)l=l.add(f.key)}for(const h of i){c.push(h.batchId);for(const f of h.mutations)l=l.add(f.key)}return t.localDocuments.getDocuments(r,l).next(h=>({Ls:h,removedBatchIds:o,addedBatchIds:c}))})})}function Aw(n,e){const t=z(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=t.Ns.newChangeBuffer({trackRemovals:!0});return function(c,l,h,f){const p=h.batch,m=p.keys();let _=M.resolve();return m.forEach(C=>{_=_.next(()=>f.getEntry(l,C)).next(R=>{const P=h.docVersions.get(C);te(P!==null,48541),R.version.compareTo(P)<0&&(p.applyToRemoteDocument(R,h),R.isValidDocument()&&(R.setReadTime(h.commitVersion),f.addEntry(R)))})}),_.next(()=>c.mutationQueue.removeMutationBatch(l,p))}(t,r,e,i).next(()=>i.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let l=X();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(l=l.add(c.batch.mutations[h].key));return l}(e))).next(()=>t.localDocuments.getDocuments(r,s))})}function Cp(n){const e=z(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Pi.getLastRemoteSnapshotVersion(t))}function Sw(n,e){const t=z(n),r=e.snapshotVersion;let s=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=t.Ns.newChangeBuffer({trackRemovals:!0});s=t.Ms;const c=[];e.targetChanges.forEach((f,p)=>{const m=s.get(p);if(!m)return;c.push(t.Pi.removeMatchingKeys(i,f.removedDocuments,p).next(()=>t.Pi.addMatchingKeys(i,f.addedDocuments,p)));let _=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(p)!==null?_=_.withResumeToken(Ne.EMPTY_BYTE_STRING,W.min()).withLastLimboFreeSnapshotVersion(W.min()):f.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(f.resumeToken,r)),s=s.insert(p,_),function(R,P,N){return R.resumeToken.approximateByteSize()===0||P.snapshotVersion.toMicroseconds()-R.snapshotVersion.toMicroseconds()>=ww?!0:N.addedDocuments.size+N.modifiedDocuments.size+N.removedDocuments.size>0}(m,_,f)&&c.push(t.Pi.updateTargetData(i,_))});let l=wt(),h=X();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))}),c.push(Cw(i,o,e.documentUpdates).next(f=>{l=f.ks,h=f.qs})),!r.isEqual(W.min())){const f=t.Pi.getLastRemoteSnapshotVersion(i).next(p=>t.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(f)}return M.waitFor(c).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,l,h)).next(()=>l)}).then(i=>(t.Ms=s,i))}function Cw(n,e,t){let r=X(),s=X();return t.forEach(i=>r=r.add(i)),e.getEntries(n,r).next(i=>{let o=wt();return t.forEach((c,l)=>{const h=i.get(c);l.isFoundDocument()!==h.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(W.min())?(e.removeEntry(c,l.readTime),o=o.insert(c,l)):!h.isValidDocument()||l.version.compareTo(h.version)>0||l.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(l),o=o.insert(c,l)):F($c,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",l.version)}),{ks:o,qs:s}})}function bw(n,e){const t=z(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=Rc),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Rw(n,e){const t=z(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return t.Pi.getTargetData(r,e).next(i=>i?(s=i,M.resolve(s)):t.Pi.allocateTargetId(r).next(o=>(s=new xt(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=t.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r})}async function Wa(n,e,t){const r=z(n),s=r.Ms.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!ar(o))throw o;F($c,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function bh(n,e,t){const r=z(n);let s=W.min(),i=X();return r.persistence.runTransaction("Execute query","readwrite",o=>function(l,h,f){const p=z(l),m=p.xs.get(f);return m!==void 0?M.resolve(p.Ms.get(m)):p.Pi.getTargetData(h,f)}(r,o,rt(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,c.targetId).next(l=>{i=l})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,t?s:W.min(),t?i:X())).next(c=>(Pw(r,pT(e),c),{documents:c,Qs:i})))}function Pw(n,e,t){let r=n.Os.get(e)||W.min();t.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),n.Os.set(e,r)}class Rh{constructor(){this.activeTargetIds=TT()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class kw{constructor(){this.Mo=new Rh,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Rh,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class Nw{Oo(e){}shutdown(){}}/**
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
 */const Ph="ConnectivityMonitor";class kh{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){F(Ph,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){F(Ph,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Bs=null;function za(){return Bs===null?Bs=function(){return 268435456+Math.round(2147483648*Math.random())}():Bs++,"0x"+Bs.toString(16)}/**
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
 */const ca="RestConnection",Mw={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class Lw{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===mi?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,t,r,s,i){const o=za(),c=this.zo(e,t.toUriEncodedString());F(ca,`Sending RPC '${e}' ${o}:`,c,r);const l={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(l,s,i);const{host:h}=new URL(c),f=Ac(h);return this.Jo(e,c,l,r,f).then(p=>(F(ca,`Received RPC '${e}' ${o}: `,p),p),p=>{throw Gn(ca,`RPC '${e}' ${o} failed with error: `,p,"url: ",c,"request:",r),p})}Ho(e,t,r,s,i,o){return this.Go(e,t,r,s,i)}jo(e,t,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+ir}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,t){const r=Mw[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}}/**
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
 */class Dw{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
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
 */const Le="WebChannelConnection";class Ow extends Lw{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,s,i){const o=za();return new Promise((c,l)=>{const h=new Pf;h.setWithCredentials(!0),h.listenOnce(kf.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case Xs.NO_ERROR:const p=h.getResponseJson();F(Le,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(p)),c(p);break;case Xs.TIMEOUT:F(Le,`RPC '${e}' ${o} timed out`),l(new U(L.DEADLINE_EXCEEDED,"Request time out"));break;case Xs.HTTP_ERROR:const m=h.getStatus();if(F(Le,`RPC '${e}' ${o} failed with status:`,m,"response text:",h.getResponseText()),m>0){let _=h.getResponseJson();Array.isArray(_)&&(_=_[0]);const C=_==null?void 0:_.error;if(C&&C.status&&C.message){const R=function(N){const D=N.toLowerCase().replace(/_/g,"-");return Object.values(L).indexOf(D)>=0?D:L.UNKNOWN}(C.status);l(new U(R,C.message))}else l(new U(L.UNKNOWN,"Server responded with status "+h.getStatus()))}else l(new U(L.UNAVAILABLE,"Connection failed."));break;default:H(9055,{l_:e,streamId:o,h_:h.getLastErrorCode(),P_:h.getLastError()})}}finally{F(Le,`RPC '${e}' ${o} completed.`)}});const f=JSON.stringify(s);F(Le,`RPC '${e}' ${o} sending request:`,s),h.send(t,"POST",f,r,15)})}T_(e,t,r){const s=za(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Lf(),c=Mf(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(l.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(l.useFetchStreams=!0),this.jo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const f=i.join("");F(Le,`Creating RPC '${e}' stream ${s}: ${f}`,l);const p=o.createWebChannel(f,l);this.I_(p);let m=!1,_=!1;const C=new Dw({Yo:P=>{_?F(Le,`Not sending because RPC '${e}' stream ${s} is closed:`,P):(m||(F(Le,`Opening RPC '${e}' stream ${s} transport.`),p.open(),m=!0),F(Le,`RPC '${e}' stream ${s} sending:`,P),p.send(P))},Zo:()=>p.close()}),R=(P,N,D)=>{P.listen(N,x=>{try{D(x)}catch(B){setTimeout(()=>{throw B},0)}})};return R(p,Rr.EventType.OPEN,()=>{_||(F(Le,`RPC '${e}' stream ${s} transport opened.`),C.o_())}),R(p,Rr.EventType.CLOSE,()=>{_||(_=!0,F(Le,`RPC '${e}' stream ${s} transport closed`),C.a_(),this.E_(p))}),R(p,Rr.EventType.ERROR,P=>{_||(_=!0,Gn(Le,`RPC '${e}' stream ${s} transport errored. Name:`,P.name,"Message:",P.message),C.a_(new U(L.UNAVAILABLE,"The operation could not be completed")))}),R(p,Rr.EventType.MESSAGE,P=>{var N;if(!_){const D=P.data[0];te(!!D,16349);const x=D,B=(x==null?void 0:x.error)||((N=x[0])==null?void 0:N.error);if(B){F(Le,`RPC '${e}' stream ${s} received error:`,B);const ee=B.status;let Y=function(T){const I=pe[T];if(I!==void 0)return fp(I)}(ee),w=B.message;Y===void 0&&(Y=L.INTERNAL,w="Unknown error status: "+ee+" with message "+B.message),_=!0,C.a_(new U(Y,w)),p.close()}else F(Le,`RPC '${e}' stream ${s} received:`,D),C.u_(D)}}),R(c,Nf.STAT_EVENT,P=>{P.stat===Da.PROXY?F(Le,`RPC '${e}' stream ${s} detected buffering proxy`):P.stat===Da.NOPROXY&&F(Le,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{C.__()},0),C}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(t=>t===e)}}function la(){return typeof document<"u"?document:null}/**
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
 */function ao(n){return new BT(n,!0)}/**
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
 */class bp{constructor(e,t,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,t-r);s>0&&F("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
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
 */const Nh="PersistentStream";class Rp{constructor(e,t,r,s,i,o,c,l){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new bp(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===L.RESOURCE_EXHAUSTED?(Tt(t.toString()),Tt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===L.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===t&&this.G_(r,s)},r=>{e(()=>{const s=new U(L.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,t){const r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return F(Nh,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget(()=>this.D_===e?t():(F(Nh,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class Vw extends Rp{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const t=HT(this.serializer,e),r=function(i){if(!("targetChange"in i))return W.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?W.min():o.readTime?st(o.readTime):W.min()}(e);return this.listener.H_(t,r)}Y_(e){const t={};t.database=qa(this.serializer),t.addTarget=function(i,o){let c;const l=o.target;if(c=Ba(l)?{documents:WT(i,l)}:{query:zT(i,l).ft},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=gp(i,o.resumeToken);const h=$a(i,o.expectedCount);h!==null&&(c.expectedCount=h)}else if(o.snapshotVersion.compareTo(W.min())>0){c.readTime=wi(i,o.snapshotVersion.toTimestamp());const h=$a(i,o.expectedCount);h!==null&&(c.expectedCount=h)}return c}(this.serializer,e);const r=GT(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){const t={};t.database=qa(this.serializer),t.removeTarget=e,this.q_(t)}}class xw extends Rp{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return te(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,te(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){te(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const t=qT(e.writeResults,e.commitTime),r=st(e.commitTime);return this.listener.na(r,t)}ra(){const e={};e.database=qa(this.serializer),this.q_(e)}ea(e){const t={streamToken:this.lastStreamToken,writes:e.map(r=>jT(this.serializer,r))};this.q_(t)}}/**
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
 */class Fw{}class Bw extends Fw{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new U(L.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,Ha(t,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new U(L.UNKNOWN,i.toString())})}Ho(e,t,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Ho(e,Ha(t,r),s,o,c,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new U(L.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class Uw{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(Tt(t),this.aa=!1):F("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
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
 */const fn="RemoteStore";class $w{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{En(this)&&(F(fn,"Restarting streams for network reachability change."),await async function(l){const h=z(l);h.Ea.add(4),await hs(h),h.Ra.set("Unknown"),h.Ea.delete(4),await co(h)}(this))})}),this.Ra=new Uw(r,s)}}async function co(n){if(En(n))for(const e of n.da)await e(!0)}async function hs(n){for(const e of n.da)await e(!1)}function Pp(n,e){const t=z(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),Wc(t)?qc(t):cr(t).O_()&&jc(t,e))}function Hc(n,e){const t=z(n),r=cr(t);t.Ia.delete(e),r.O_()&&kp(t,e),t.Ia.size===0&&(r.O_()?r.L_():En(t)&&t.Ra.set("Unknown"))}function jc(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(W.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}cr(n).Y_(e)}function kp(n,e){n.Va.Ue(e),cr(n).Z_(e)}function qc(n){n.Va=new OT({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),cr(n).start(),n.Ra.ua()}function Wc(n){return En(n)&&!cr(n).x_()&&n.Ia.size>0}function En(n){return z(n).Ea.size===0}function Np(n){n.Va=void 0}async function Hw(n){n.Ra.set("Online")}async function jw(n){n.Ia.forEach((e,t)=>{jc(n,e)})}async function qw(n,e){Np(n),Wc(n)?(n.Ra.ha(e),qc(n)):n.Ra.set("Unknown")}async function Ww(n,e,t){if(n.Ra.set("Online"),e instanceof mp&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const c of i.targetIds)s.Ia.has(c)&&(await s.remoteSyncer.rejectListen(c,o),s.Ia.delete(c),s.Va.removeTarget(c))}(n,e)}catch(r){F(fn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Ii(n,r)}else if(e instanceof ei?n.Va.Ze(e):e instanceof pp?n.Va.st(e):n.Va.tt(e),!t.isEqual(W.min()))try{const r=await Cp(n.localStore);t.compareTo(r)>=0&&await function(i,o){const c=i.Va.Tt(o);return c.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){const f=i.Ia.get(h);f&&i.Ia.set(h,f.withResumeToken(l.resumeToken,o))}}),c.targetMismatches.forEach((l,h)=>{const f=i.Ia.get(l);if(!f)return;i.Ia.set(l,f.withResumeToken(Ne.EMPTY_BYTE_STRING,f.snapshotVersion)),kp(i,l);const p=new xt(f.target,l,h,f.sequenceNumber);jc(i,p)}),i.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){F(fn,"Failed to raise snapshot:",r),await Ii(n,r)}}async function Ii(n,e,t){if(!ar(e))throw e;n.Ea.add(1),await hs(n),n.Ra.set("Offline"),t||(t=()=>Cp(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{F(fn,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await co(n)})}function Mp(n,e){return e().catch(t=>Ii(n,t,e))}async function lo(n){const e=z(n),t=Xt(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:Rc;for(;zw(e);)try{const s=await bw(e.localStore,r);if(s===null){e.Ta.length===0&&t.L_();break}r=s.batchId,Kw(e,s)}catch(s){await Ii(e,s)}Lp(e)&&Dp(e)}function zw(n){return En(n)&&n.Ta.length<10}function Kw(n,e){n.Ta.push(e);const t=Xt(n);t.O_()&&t.X_&&t.ea(e.mutations)}function Lp(n){return En(n)&&!Xt(n).x_()&&n.Ta.length>0}function Dp(n){Xt(n).start()}async function Gw(n){Xt(n).ra()}async function Qw(n){const e=Xt(n);for(const t of n.Ta)e.ea(t.mutations)}async function Xw(n,e,t){const r=n.Ta.shift(),s=Oc.from(r,e,t);await Mp(n,()=>n.remoteSyncer.applySuccessfulWrite(s)),await lo(n)}async function Yw(n,e){e&&Xt(n).X_&&await async function(r,s){if(function(o){return MT(o)&&o!==L.ABORTED}(s.code)){const i=r.Ta.shift();Xt(r).B_(),await Mp(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await lo(r)}}(n,e),Lp(n)&&Dp(n)}async function Mh(n,e){const t=z(n);t.asyncQueue.verifyOperationInProgress(),F(fn,"RemoteStore received new credentials");const r=En(t);t.Ea.add(3),await hs(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await co(t)}async function Jw(n,e){const t=z(n);e?(t.Ea.delete(2),await co(t)):e||(t.Ea.add(2),await hs(t),t.Ra.set("Unknown"))}function cr(n){return n.ma||(n.ma=function(t,r,s){const i=z(t);return i.sa(),new Vw(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Xo:Hw.bind(null,n),t_:jw.bind(null,n),r_:qw.bind(null,n),H_:Ww.bind(null,n)}),n.da.push(async e=>{e?(n.ma.B_(),Wc(n)?qc(n):n.Ra.set("Unknown")):(await n.ma.stop(),Np(n))})),n.ma}function Xt(n){return n.fa||(n.fa=function(t,r,s){const i=z(t);return i.sa(),new xw(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:Gw.bind(null,n),r_:Yw.bind(null,n),ta:Qw.bind(null,n),na:Xw.bind(null,n)}),n.da.push(async e=>{e?(n.fa.B_(),await lo(n)):(await n.fa.stop(),n.Ta.length>0&&(F(fn,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))})),n.fa}/**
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
 */class zc{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new ln,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const o=Date.now()+r,c=new zc(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new U(L.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Kc(n,e){if(Tt("AsyncQueue",`${e}: ${n}`),ar(n))return new U(L.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class $n{static emptySet(e){return new $n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||$.comparator(t.key,r.key):(t,r)=>$.comparator(t.key,r.key),this.keyedMap=Pr(),this.sortedSet=new le(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof $n)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new $n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class Lh{constructor(){this.ga=new le($.comparator)}track(e){const t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):H(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){const e=[];return this.ga.inorderTraversal((t,r)=>{e.push(r)}),e}}class Zn{constructor(e,t,r,s,i,o,c,l,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,s,i){const o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new Zn(e,t,$n.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&no(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class Zw{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class ev{constructor(){this.queries=Dh(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){const s=z(t),i=s.queries;s.queries=Dh(),i.forEach((o,c)=>{for(const l of c.Sa)l.onError(r)})})(this,new U(L.ABORTED,"Firestore shutting down"))}}function Dh(){return new _n(n=>ep(n),no)}async function tv(n,e){const t=z(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new Zw,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await t.onListen(s,!0);break;case 1:i.wa=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){const c=Kc(o,`Initialization of query '${kn(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.Sa.push(e),e.va(t.onlineState),i.wa&&e.Fa(i.wa)&&Gc(t)}async function nv(n,e){const t=z(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function rv(n,e){const t=z(n);let r=!1;for(const s of e){const i=s.query,o=t.queries.get(i);if(o){for(const c of o.Sa)c.Fa(s)&&(r=!0);o.wa=s}}r&&Gc(t)}function sv(n,e,t){const r=z(n),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(t);r.queries.delete(e)}function Gc(n){n.Ca.forEach(e=>{e.next()})}var Ka,Oh;(Oh=Ka||(Ka={})).Ma="default",Oh.Cache="cache";class iv{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Zn(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;const r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=Zn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Ka.Cache}}/**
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
 */class Op{constructor(e){this.key=e}}class Vp{constructor(e){this.key=e}}class ov{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=X(),this.mutatedKeys=X(),this.eu=tp(e),this.tu=new $n(this.eu)}get nu(){return this.Ya}ru(e,t){const r=t?t.iu:new Lh,s=t?t.tu:this.tu;let i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,h=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((f,p)=>{const m=s.get(f),_=ro(this.query,p)?p:null,C=!!m&&this.mutatedKeys.has(m.key),R=!!_&&(_.hasLocalMutations||this.mutatedKeys.has(_.key)&&_.hasCommittedMutations);let P=!1;m&&_?m.data.isEqual(_.data)?C!==R&&(r.track({type:3,doc:_}),P=!0):this.su(m,_)||(r.track({type:2,doc:_}),P=!0,(l&&this.eu(_,l)>0||h&&this.eu(_,h)<0)&&(c=!0)):!m&&_?(r.track({type:0,doc:_}),P=!0):m&&!_&&(r.track({type:1,doc:m}),P=!0,(l||h)&&(c=!0)),P&&(_?(o=o.add(_),i=R?i.add(f):i.delete(f)):(o=o.delete(f),i=i.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),i=i.delete(f.key),r.track({type:1,doc:f})}return{tu:o,iu:r,Cs:c,mutatedKeys:i}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((f,p)=>function(_,C){const R=P=>{switch(P){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return H(20277,{Rt:P})}};return R(_)-R(C)}(f.type,p.type)||this.eu(f.doc,p.doc)),this.ou(r),s=s??!1;const c=t&&!s?this._u():[],l=this.Xa.size===0&&this.current&&!s?1:0,h=l!==this.Za;return this.Za=l,o.length!==0||h?{snapshot:new Zn(this.query,e.tu,i,o,e.mutatedKeys,l===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Lh,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(t=>this.Ya=this.Ya.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ya=this.Ya.delete(t)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=X(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const t=[];return e.forEach(r=>{this.Xa.has(r)||t.push(new Vp(r))}),this.Xa.forEach(r=>{e.has(r)||t.push(new Op(r))}),t}cu(e){this.Ya=e.Qs,this.Xa=X();const t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return Zn.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const Qc="SyncEngine";class av{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class cv{constructor(e){this.key=e,this.hu=!1}}class lv{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new _n(c=>ep(c),no),this.Iu=new Map,this.Eu=new Set,this.du=new le($.comparator),this.Au=new Map,this.Ru=new Fc,this.Vu={},this.mu=new Map,this.fu=Jn.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function uv(n,e,t=!0){const r=Hp(n);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await xp(r,e,t,!0),s}async function hv(n,e){const t=Hp(n);await xp(t,e,!0,!1)}async function xp(n,e,t,r){const s=await Rw(n.localStore,rt(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await dv(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Pp(n.remoteStore,s),c}async function dv(n,e,t,r,s){n.pu=(p,m,_)=>async function(R,P,N,D){let x=P.view.ru(N);x.Cs&&(x=await bh(R.localStore,P.query,!1).then(({documents:w})=>P.view.ru(w,x)));const B=D&&D.targetChanges.get(P.targetId),ee=D&&D.targetMismatches.get(P.targetId)!=null,Y=P.view.applyChanges(x,R.isPrimaryClient,B,ee);return xh(R,P.targetId,Y.au),Y.snapshot}(n,p,m,_);const i=await bh(n.localStore,e,!0),o=new ov(e,i.Qs),c=o.ru(i.documents),l=us.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),h=o.applyChanges(c,n.isPrimaryClient,l);xh(n,t,h.au);const f=new av(e,t,o);return n.Tu.set(e,f),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),h.snapshot}async function fv(n,e,t){const r=z(n),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!no(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Wa(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),t&&Hc(r.remoteStore,s.targetId),Ga(r,s.targetId)}).catch(or)):(Ga(r,s.targetId),await Wa(r.localStore,s.targetId,!0))}async function pv(n,e){const t=z(n),r=t.Tu.get(e),s=t.Iu.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Hc(t.remoteStore,r.targetId))}async function mv(n,e,t){const r=vv(n);try{const s=await function(o,c){const l=z(o),h=ne.now(),f=c.reduce((_,C)=>_.add(C.key),X());let p,m;return l.persistence.runTransaction("Locally write mutations","readwrite",_=>{let C=wt(),R=X();return l.Ns.getEntries(_,f).next(P=>{C=P,C.forEach((N,D)=>{D.isValidDocument()||(R=R.add(N))})}).next(()=>l.localDocuments.getOverlayedDocuments(_,C)).next(P=>{p=P;const N=[];for(const D of c){const x=bT(D,p.get(D.key).overlayedDocument);x!=null&&N.push(new yn(D.key,x,Kf(x.value.mapValue),yt.exists(!0)))}return l.mutationQueue.addMutationBatch(_,h,N,c)}).next(P=>{m=P;const N=P.applyToLocalDocumentSet(p,R);return l.documentOverlayCache.saveOverlays(_,P.batchId,N)})}).then(()=>({batchId:m.batchId,changes:rp(p)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,c,l){let h=o.Vu[o.currentUser.toKey()];h||(h=new le(Q)),h=h.insert(c,l),o.Vu[o.currentUser.toKey()]=h}(r,s.batchId,t),await ds(r,s.changes),await lo(r.remoteStore)}catch(s){const i=Kc(s,"Failed to persist write");t.reject(i)}}async function Fp(n,e){const t=z(n);try{const r=await Sw(t.localStore,e);e.targetChanges.forEach((s,i)=>{const o=t.Au.get(i);o&&(te(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?te(o.hu,14607):s.removedDocuments.size>0&&(te(o.hu,42227),o.hu=!1))}),await ds(t,r,e)}catch(r){await or(r)}}function Vh(n,e,t){const r=z(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Tu.forEach((i,o)=>{const c=o.view.va(e);c.snapshot&&s.push(c.snapshot)}),function(o,c){const l=z(o);l.onlineState=c;let h=!1;l.queries.forEach((f,p)=>{for(const m of p.Sa)m.va(c)&&(h=!0)}),h&&Gc(l)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function gv(n,e,t){const r=z(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new le($.comparator);o=o.insert(i,Oe.newNoDocument(i,W.min()));const c=X().add(i),l=new oo(W.min(),new Map,new le(Q),o,c);await Fp(r,l),r.du=r.du.remove(i),r.Au.delete(e),Xc(r)}else await Wa(r.localStore,e,!1).then(()=>Ga(r,e,t)).catch(or)}async function _v(n,e){const t=z(n),r=e.batch.batchId;try{const s=await Aw(t.localStore,e);Up(t,r,null),Bp(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await ds(t,s)}catch(s){await or(s)}}async function yv(n,e,t){const r=z(n);try{const s=await function(o,c){const l=z(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",h=>{let f;return l.mutationQueue.lookupMutationBatch(h,c).next(p=>(te(p!==null,37113),f=p.keys(),l.mutationQueue.removeMutationBatch(h,p))).next(()=>l.mutationQueue.performConsistencyCheck(h)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(h,f,c)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f)).next(()=>l.localDocuments.getDocuments(h,f))})}(r.localStore,e);Up(r,e,t),Bp(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await ds(r,s)}catch(s){await or(s)}}function Bp(n,e){(n.mu.get(e)||[]).forEach(t=>{t.resolve()}),n.mu.delete(e)}function Up(n,e,t){const r=z(n);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function Ga(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach(r=>{n.Ru.containsKey(r)||$p(n,r)})}function $p(n,e){n.Eu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(Hc(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),Xc(n))}function xh(n,e,t){for(const r of t)r instanceof Op?(n.Ru.addReference(r.key,e),Ev(n,r)):r instanceof Vp?(F(Qc,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||$p(n,r.key)):H(19791,{wu:r})}function Ev(n,e){const t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(F(Qc,"New document in limbo: "+t),n.Eu.add(r),Xc(n))}function Xc(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Eu.values().next().value;n.Eu.delete(e);const t=new $(ce.fromString(e)),r=n.fu.next();n.Au.set(r,new cv(t)),n.du=n.du.insert(t,r),Pp(n.remoteStore,new xt(rt(Lc(t.path)),r,"TargetPurposeLimboResolution",Ji.ce))}}async function ds(n,e,t){const r=z(n),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((c,l)=>{o.push(r.pu(l,e,t).then(h=>{var f;if((h||t)&&r.isPrimaryClient){const p=h?!h.fromCache:(f=t==null?void 0:t.targetChanges.get(l.targetId))==null?void 0:f.current;r.sharedClientState.updateQueryState(l.targetId,p?"current":"not-current")}if(h){s.push(h);const p=Uc.As(l.targetId,h);i.push(p)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(l,h){const f=z(l);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",p=>M.forEach(h,m=>M.forEach(m.Es,_=>f.persistence.referenceDelegate.addReference(p,m.targetId,_)).next(()=>M.forEach(m.ds,_=>f.persistence.referenceDelegate.removeReference(p,m.targetId,_)))))}catch(p){if(!ar(p))throw p;F($c,"Failed to update sequence numbers: "+p)}for(const p of h){const m=p.targetId;if(!p.fromCache){const _=f.Ms.get(m),C=_.snapshotVersion,R=_.withLastLimboFreeSnapshotVersion(C);f.Ms=f.Ms.insert(m,R)}}}(r.localStore,i))}async function Tv(n,e){const t=z(n);if(!t.currentUser.isEqual(e)){F(Qc,"User change. New user:",e.toKey());const r=await Sp(t.localStore,e);t.currentUser=e,function(i,o){i.mu.forEach(c=>{c.forEach(l=>{l.reject(new U(L.CANCELLED,o))})}),i.mu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await ds(t,r.Ls)}}function wv(n,e){const t=z(n),r=t.Au.get(e);if(r&&r.hu)return X().add(r.key);{let s=X();const i=t.Iu.get(e);if(!i)return s;for(const o of i){const c=t.Tu.get(o);s=s.unionWith(c.view.nu)}return s}}function Hp(n){const e=z(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Fp.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=wv.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=gv.bind(null,e),e.Pu.H_=rv.bind(null,e.eventManager),e.Pu.yu=sv.bind(null,e.eventManager),e}function vv(n){const e=z(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=_v.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=yv.bind(null,e),e}class Ai{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ao(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return Iw(this.persistence,new Tw,e.initialUser,this.serializer)}Cu(e){return new Ap(Bc.mi,this.serializer)}Du(e){return new kw}async terminate(){var e,t;(e=this.gcScheduler)==null||e.stop(),(t=this.indexBackfillerScheduler)==null||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Ai.provider={build:()=>new Ai};class Iv extends Ai{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){te(this.persistence.referenceDelegate instanceof vi,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new iw(r,e.asyncQueue,t)}Cu(e){const t=this.cacheSizeBytes!==void 0?Be.withCacheSize(this.cacheSizeBytes):Be.DEFAULT;return new Ap(r=>vi.mi(r,t),this.serializer)}}class Qa{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Vh(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Tv.bind(null,this.syncEngine),await Jw(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new ev}()}createDatastore(e){const t=ao(e.databaseInfo.databaseId),r=function(i){return new Ow(i)}(e.databaseInfo);return function(i,o,c,l){return new Bw(i,o,c,l)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,s,i,o,c){return new $w(r,s,i,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>Vh(this.syncEngine,t,0),function(){return kh.v()?new kh:new Nw}())}createSyncEngine(e,t){return function(s,i,o,c,l,h,f){const p=new lv(s,i,o,c,l,h);return f&&(p.gu=!0),p}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(s){const i=z(s);F(fn,"RemoteStore shutting down."),i.Ea.add(5),await hs(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(t=this.eventManager)==null||t.terminate()}}Qa.provider={build:()=>new Qa};/**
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
 */class Av{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):Tt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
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
 */const Yt="FirestoreClient";class Sv{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=De.UNAUTHENTICATED,this.clientId=Cc.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{F(Yt,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(F(Yt,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new ln;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=Kc(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function ua(n,e){n.asyncQueue.verifyOperationInProgress(),F(Yt,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await Sp(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function Fh(n,e){n.asyncQueue.verifyOperationInProgress();const t=await Cv(n);F(Yt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>Mh(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>Mh(e.remoteStore,s)),n._onlineComponents=e}async function Cv(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){F(Yt,"Using user provided OfflineComponentProvider");try{await ua(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!function(s){return s.name==="FirebaseError"?s.code===L.FAILED_PRECONDITION||s.code===L.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(t))throw t;Gn("Error using user provided cache. Falling back to memory cache: "+t),await ua(n,new Ai)}}else F(Yt,"Using default OfflineComponentProvider"),await ua(n,new Iv(void 0));return n._offlineComponents}async function jp(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(F(Yt,"Using user provided OnlineComponentProvider"),await Fh(n,n._uninitializedComponentsProvider._online)):(F(Yt,"Using default OnlineComponentProvider"),await Fh(n,new Qa))),n._onlineComponents}function bv(n){return jp(n).then(e=>e.syncEngine)}async function Bh(n){const e=await jp(n),t=e.eventManager;return t.onListen=uv.bind(null,e.syncEngine),t.onUnlisten=fv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=hv.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=pv.bind(null,e.syncEngine),t}/**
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
 */function qp(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const Uh=new Map;/**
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
 */const Wp="firestore.googleapis.com",$h=!0;class Hh{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new U(L.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Wp,this.ssl=$h}else this.host=e.host,this.ssl=e.ssl??$h;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Ip;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<rw)throw new U(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}UE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=qp(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new U(L.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new U(L.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new U(L.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class uo{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Hh({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new U(L.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new U(L.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Hh(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new kE;switch(r.type){case"firstParty":return new DE(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new U(L.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){const r=Uh.get(t);r&&(F("ComponentProvider","Removing Datastore"),Uh.delete(t),r.terminate())}(this),Promise.resolve()}}function Rv(n,e,t,r={}){var h;n=Un(n,uo);const s=Ac(e),i=n._getSettings(),o={...i,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;s&&(dE(`https://${c}`),gE("Firestore",!0)),i.host!==Wp&&i.host!==c&&Gn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const l={...i,host:c,ssl:s,emulatorOptions:r};if(!bf(l,o)&&(n._setSettings(l),r.mockUserToken)){let f,p;if(typeof r.mockUserToken=="string")f=r.mockUserToken,p=De.MOCK_USER;else{f=fE(r.mockUserToken,(h=n._app)==null?void 0:h.options.projectId);const m=r.mockUserToken.sub||r.mockUserToken.user_id;if(!m)throw new U(L.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");p=new De(m)}n._authCredentials=new NE(new Of(f,p))}}/**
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
 */class ho{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new ho(this.firestore,e,this._query)}}class Ee{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new jt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Ee(this.firestore,e,this._key)}toJSON(){return{type:Ee._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(cs(t,Ee._jsonSchema))return new Ee(e,r||null,new $(ce.fromString(t.referencePath)))}}Ee._jsonSchemaVersion="firestore/documentReference/1.0",Ee._jsonSchema={type:me("string",Ee._jsonSchemaVersion),referencePath:me("string")};class jt extends ho{constructor(e,t,r){super(e,t,Lc(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Ee(this.firestore,null,new $(e))}withConverter(e){return new jt(this.firestore,e,this._path)}}function Pv(n,e,...t){if(n=Kn(n),Vf("collection","path",e),n instanceof uo){const r=ce.fromString(e,...t);return th(r),new jt(n,null,r)}{if(!(n instanceof Ee||n instanceof jt))throw new U(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ce.fromString(e,...t));return th(r),new jt(n.firestore,null,r)}}function lr(n,e,...t){if(n=Kn(n),arguments.length===1&&(e=Cc.newId()),Vf("doc","path",e),n instanceof uo){const r=ce.fromString(e,...t);return eh(r),new Ee(n,null,new $(r))}{if(!(n instanceof Ee||n instanceof jt))throw new U(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ce.fromString(e,...t));return eh(r),new Ee(n.firestore,n instanceof jt?n.converter:null,new $(r))}}/**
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
 */const jh="AsyncQueue";class qh{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new bp(this,"async_queue_retry"),this._c=()=>{const r=la();r&&F(jh,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const t=la();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const t=la();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const t=new ln;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!ar(e))throw e;F(jh,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const t=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,Tt("INTERNAL UNHANDLED ERROR: ",Wh(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);const s=zc.createAndSchedule(this,e,t,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&H(47125,{Pc:Wh(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(const t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const t=this.tc.indexOf(e);this.tc.splice(t,1)}}function Wh(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}/**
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
 */function zh(n){return function(t,r){if(typeof t!="object"||t===null)return!1;const s=t;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(n,["next","error","complete"])}class Si extends uo{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new qh,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new qh(e),this._firestoreClient=void 0,await e}}}function kv(n,e){const t=typeof n=="object"?n:Ic(),r=typeof n=="string"?n:mi,s=as(t,"firestore").getImmediate({identifier:r});if(!s._initialized){const i=hE("firestore");i&&Rv(s,...i)}return s}function zp(n){if(n._terminated)throw new U(L.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Nv(n),n._firestoreClient}function Nv(n){var r,s,i;const e=n._freezeSettings(),t=function(c,l,h,f){return new YE(c,l,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,qp(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)}(n._databaseId,((r=n._app)==null?void 0:r.options.appId)||"",n._persistenceKey,e);n._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Sv(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&function(c){const l=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(l),_online:l}}(n._componentsProvider))}/**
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
 */class Ke{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Ke(Ne.fromBase64String(e))}catch(t){throw new U(L.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Ke(Ne.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Ke._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(cs(e,Ke._jsonSchema))return Ke.fromBase64String(e.bytes)}}Ke._jsonSchemaVersion="firestore/bytes/1.0",Ke._jsonSchema={type:me("string",Ke._jsonSchemaVersion),bytes:me("string")};/**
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
 */class Yc{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new U(L.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Pe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Kp{constructor(e){this._methodName=e}}/**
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
 */class it{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new U(L.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new U(L.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Q(this._lat,e._lat)||Q(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:it._jsonSchemaVersion}}static fromJSON(e){if(cs(e,it._jsonSchema))return new it(e.latitude,e.longitude)}}it._jsonSchemaVersion="firestore/geoPoint/1.0",it._jsonSchema={type:me("string",it._jsonSchemaVersion),latitude:me("number"),longitude:me("number")};/**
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
 */class ot{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:ot._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(cs(e,ot._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new ot(e.vectorValues);throw new U(L.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}ot._jsonSchemaVersion="firestore/vectorValue/1.0",ot._jsonSchema={type:me("string",ot._jsonSchemaVersion),vectorValues:me("object")};/**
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
 */const Mv=/^__.*__$/;class Lv{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new yn(e,this.data,this.fieldMask,t,this.fieldTransforms):new ls(e,this.data,t,this.fieldTransforms)}}function Gp(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw H(40011,{Ac:n})}}class Jc{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new Jc({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const t=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){var s;const t=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Ci(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(Gp(this.Ac)&&Mv.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class Dv{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||ao(e)}Cc(e,t,r,s=!1){return new Jc({Ac:e,methodName:t,Dc:r,path:Pe.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Ov(n){const e=n._freezeSettings(),t=ao(n._databaseId);return new Dv(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Vv(n,e,t,r,s,i={}){const o=n.Cc(i.merge||i.mergeFields?2:0,e,t,s);Jp("Data must be an object, but it was:",o,r);const c=Xp(r,o);let l,h;if(i.merge)l=new Ye(o.fieldMask),h=o.fieldTransforms;else if(i.mergeFields){const f=[];for(const p of i.mergeFields){const m=xv(e,p,t);if(!o.contains(m))throw new U(L.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);Bv(f,m)||f.push(m)}l=new Ye(f),h=o.fieldTransforms.filter(p=>l.covers(p.field))}else l=null,h=o.fieldTransforms;return new Lv(new ze(c),l,h)}function Qp(n,e){if(Yp(n=Kn(n)))return Jp("Unsupported field value:",e,n),Xp(n,e);if(n instanceof Kp)return function(r,s){if(!Gp(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const c of r){let l=Qp(c,s.wc(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}}(n,e)}return function(r,s){if((r=Kn(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return wT(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=ne.fromDate(r);return{timestampValue:wi(s.serializer,i)}}if(r instanceof ne){const i=new ne(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:wi(s.serializer,i)}}if(r instanceof it)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Ke)return{bytesValue:gp(s.serializer,r._byteString)};if(r instanceof Ee){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:xc(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof ot)return function(o,c){return{mapValue:{fields:{[Wf]:{stringValue:zf},[gi]:{arrayValue:{values:o.toArray().map(h=>{if(typeof h!="number")throw c.Sc("VectorValues must only contain numeric values.");return Dc(c.serializer,h)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${bc(r)}`)}(n,e)}function Xp(n,e){const t={};return Bf(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):gn(n,(r,s)=>{const i=Qp(s,e.mc(r));i!=null&&(t[r]=i)}),{mapValue:{fields:t}}}function Yp(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ne||n instanceof it||n instanceof Ke||n instanceof Ee||n instanceof Kp||n instanceof ot)}function Jp(n,e,t){if(!Yp(t)||!xf(t)){const r=bc(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function xv(n,e,t){if((e=Kn(e))instanceof Yc)return e._internalPath;if(typeof e=="string")return Zp(n,e);throw Ci("Field path arguments must be of type string or ",n,!1,void 0,t)}const Fv=new RegExp("[~\\*/\\[\\]]");function Zp(n,e,t){if(e.search(Fv)>=0)throw Ci(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Yc(...e.split("."))._internalPath}catch{throw Ci(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Ci(n,e,t,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new U(L.INVALID_ARGUMENT,c+n+l)}function Bv(n,e){return n.some(t=>t.isEqual(e))}/**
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
 */class em{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ee(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Uv(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(tm("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class Uv extends em{data(){return super.data()}}function tm(n,e){return typeof e=="string"?Zp(n,e):e instanceof Yc?e._internalPath:e._delegate._internalPath}/**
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
 */function $v(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new U(L.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Hv{convertValue(e,t="none"){switch(Qt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return fe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Gt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw H(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return gn(e,(s,i)=>{r[s]=this.convertValue(i,t)}),r}convertVectorValue(e){var r,s,i;const t=(i=(s=(r=e.fields)==null?void 0:r[gi].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>fe(o.doubleValue));return new ot(t)}convertGeoPoint(e){return new it(fe(e.latitude),fe(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":const r=eo(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Xr(e));default:return null}}convertTimestamp(e){const t=Kt(e);return new ne(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=ce.fromString(e);te(vp(r),9688,{name:e});const s=new Yr(r.get(1),r.get(3)),i=new $(r.popFirst(5));return s.isEqual(t)||Tt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function jv(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class Nr{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class un extends em{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new ti(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(tm("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new U(L.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=un._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}un._jsonSchemaVersion="firestore/documentSnapshot/1.0",un._jsonSchema={type:me("string",un._jsonSchemaVersion),bundleSource:me("string","DocumentSnapshot"),bundleName:me("string"),bundle:me("string")};class ti extends un{data(e={}){return super.data(e)}}class Hn{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Nr(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new ti(this._firestore,this._userDataWriter,r.key,r,new Nr(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new U(L.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(c=>{const l=new ti(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Nr(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{const l=new ti(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Nr(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let h=-1,f=-1;return c.type!==0&&(h=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:qv(c.type),doc:l,oldIndex:h,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new U(L.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Hn._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Cc.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function qv(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return H(61501,{type:n})}}Hn._jsonSchemaVersion="firestore/querySnapshot/1.0",Hn._jsonSchema={type:me("string",Hn._jsonSchemaVersion),bundleSource:me("string","QuerySnapshot"),bundleName:me("string"),bundle:me("string")};class nm extends Hv{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ke(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ee(this.firestore,null,t)}}function bi(n,e,t){n=Un(n,Ee);const r=Un(n.firestore,Si),s=jv(n.converter,e,t);return Wv(r,[Vv(Ov(r),"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,yt.none())])}function fo(n,...e){var l,h,f;n=Kn(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||zh(e[r])||(t=e[r++]);const s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(zh(e[r])){const p=e[r];e[r]=(l=p.next)==null?void 0:l.bind(p),e[r+1]=(h=p.error)==null?void 0:h.bind(p),e[r+2]=(f=p.complete)==null?void 0:f.bind(p)}let i,o,c;if(n instanceof Ee)o=Un(n.firestore,Si),c=Lc(n._key.path),i={next:p=>{e[r]&&e[r](zv(o,n,p))},error:e[r+1],complete:e[r+2]};else{const p=Un(n,ho);o=Un(p.firestore,Si),c=p._query;const m=new nm(o);i={next:_=>{e[r]&&e[r](new Hn(o,m,p,_))},error:e[r+1],complete:e[r+2]},$v(n._query)}return function(m,_,C,R){const P=new Av(R),N=new iv(_,P,C);return m.asyncQueue.enqueueAndForget(async()=>tv(await Bh(m),N)),()=>{P.Nu(),m.asyncQueue.enqueueAndForget(async()=>nv(await Bh(m),N))}}(zp(o),c,s,i)}function Wv(n,e){return function(r,s){const i=new ln;return r.asyncQueue.enqueueAndForget(async()=>mv(await bv(r),s,i)),i.promise}(zp(n),e)}function zv(n,e,t){const r=t.docs.get(e._key),s=new nm(n);return new un(n,s,e._key,r,new Nr(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(s){ir=s})(sr),Wt(new AE("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),c=new Si(new ME(r.getProvider("auth-internal")),new OE(o,r.getProvider("app-check-internal")),function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new U(L.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Yr(h.options.projectId,f)}(o,s),o);return i={useFetchStreams:t,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),_t(Xu,Yu,e),_t(Xu,Yu,"esm2020")})();const Kv=()=>{};var Kh={};/**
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
 */const Gv=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Qv=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Xv={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,h=l?n[s+2]:0,f=i>>2,p=(i&3)<<4|c>>4;let m=(c&15)<<2|h>>6,_=h&63;l||(_=64,o||(m=64)),r.push(t[f],t[p],t[m],t[_])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Gv(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Qv(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const h=s<n.length?t[n.charAt(s)]:64;++s;const p=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||h==null||p==null)throw new Yv;const m=i<<2|c>>4;if(r.push(m),h!==64){const _=c<<4&240|h>>2;if(r.push(_),p!==64){const C=h<<6&192|p;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};let Yv=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}};const rm=function(n){try{return Xv.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Jv(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Zv=()=>Jv().__FIREBASE_DEFAULTS__,eI=()=>{if(typeof process>"u"||typeof Kh>"u")return;const n=Kh.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},tI=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&rm(n[1]);return e&&JSON.parse(e)},sm=()=>{try{return Kv()||Zv()||eI()||tI()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},nI=n=>{var e,t;return(t=(e=sm())==null?void 0:e.emulatorHosts)==null?void 0:t[n]},im=n=>{var e;return(e=sm())==null?void 0:e[`_${n}`]};/**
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
 */function po(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function rI(n){return(await fetch(n,{credentials:"include"})).ok}const $r={};function sI(){const n={prod:[],emulator:[]};for(const e of Object.keys($r))$r[e]?n.emulator.push(e):n.prod.push(e);return n}function iI(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Gh=!1;function oI(n,e){if(typeof window>"u"||typeof document>"u"||!po(window.location.host)||$r[n]===e||$r[n]||Gh)return;$r[n]=e;function t(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=sI().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function c(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,_){m.setAttribute("width","24"),m.setAttribute("id",_),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function h(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{Gh=!0,o()},m}function f(m,_){m.setAttribute("id",_),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function p(){const m=iI(r),_=t("text"),C=document.getElementById(_)||document.createElement("span"),R=t("learnmore"),P=document.getElementById(R)||document.createElement("a"),N=t("preprendIcon"),D=document.getElementById(N)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const x=m.element;c(x),f(P,R);const B=h();l(D,N),x.append(D,C,P,B),document.body.appendChild(x)}i?(C.innerText="Preview backend disconnected.",D.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(D.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,C.innerText="Preview backend running in this workspace."),C.setAttribute("id",_)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",p):p()}/**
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
 */function Fe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function aI(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Fe())}function cI(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function lI(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function uI(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function hI(){const n=Fe();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}/**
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
 */const dI="FirebaseError";let mo=class om extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=dI,Object.setPrototypeOf(this,om.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,go.prototype.create)}},go=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?fI(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new mo(s,c,r)}};function fI(n,e){return n.replace(pI,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const pI=/\{\$([^}]+)}/g;function mI(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Ri(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],o=e[s];if(Qh(i)&&Qh(o)){if(!Ri(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function Qh(n){return n!==null&&typeof n=="object"}/**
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
 */function fs(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function gI(n,e){const t=new _I(n,e);return t.subscribe.bind(t)}class _I{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");yI(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=ha),s.error===void 0&&(s.error=ha),s.complete===void 0&&(s.complete=ha);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function yI(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function ha(){}/**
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
 */function Tn(n){return n&&n._delegate?n._delegate:n}/**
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
 */var se;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(se||(se={}));const EI={debug:se.DEBUG,verbose:se.VERBOSE,info:se.INFO,warn:se.WARN,error:se.ERROR,silent:se.SILENT},TI=se.INFO,wI={[se.DEBUG]:"log",[se.VERBOSE]:"log",[se.INFO]:"info",[se.WARN]:"warn",[se.ERROR]:"error"},vI=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=wI[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};let II=class{constructor(e){this.name=e,this._logLevel=TI,this._logHandler=vI,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in se))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?EI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,se.DEBUG,...e),this._logHandler(this,se.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,se.VERBOSE,...e),this._logHandler(this,se.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,se.INFO,...e),this._logHandler(this,se.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,se.WARN,...e),this._logHandler(this,se.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,se.ERROR,...e),this._logHandler(this,se.ERROR,...e)}},Xh=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};function am(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const AI=am,cm=new go("auth","Firebase",am());/**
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
 */const Pi=new II("@firebase/auth");function SI(n,...e){Pi.logLevel<=se.WARN&&Pi.warn(`Auth (${sr}): ${n}`,...e)}function ni(n,...e){Pi.logLevel<=se.ERROR&&Pi.error(`Auth (${sr}): ${n}`,...e)}/**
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
 */function vt(n,...e){throw Zc(n,...e)}function at(n,...e){return Zc(n,...e)}function lm(n,e,t){const r={...AI(),[e]:t};return new go("auth","Firebase",r).create(e,{appName:n.name})}function qt(n){return lm(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Zc(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return cm.create(n,...e)}function q(n,e,...t){if(!n)throw Zc(e,...t)}function mt(n){const e="INTERNAL ASSERTION FAILED: "+n;throw ni(e),new Error(e)}function It(n,e){n||mt(e)}/**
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
 */function Xa(){var n;return typeof self<"u"&&((n=self.location)==null?void 0:n.href)||""}function CI(){return Yh()==="http:"||Yh()==="https:"}function Yh(){var n;return typeof self<"u"&&((n=self.location)==null?void 0:n.protocol)||null}/**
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
 */function bI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(CI()||lI()||"connection"in navigator)?navigator.onLine:!0}function RI(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class ps{constructor(e,t){this.shortDelay=e,this.longDelay=t,It(t>e,"Short delay should be less than long delay!"),this.isMobile=aI()||uI()}get(){return bI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function el(n,e){It(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class um{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;mt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;mt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;mt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const PI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const kI=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],NI=new ps(3e4,6e4);function _o(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function ur(n,e,t,r,s={}){return hm(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const c=fs({key:n.config.apiKey,...o}).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const h={method:e,headers:l,...i};return cI()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&po(n.emulatorConfig.host)&&(h.credentials="include"),um.fetch()(await fm(n,n.config.apiHost,t,c),h)})}async function hm(n,e,t){n._canInitEmulator=!1;const r={...PI,...e};try{const s=new MI(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Us(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const c=i.ok?o.errorMessage:o.error.message,[l,h]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Us(n,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Us(n,"email-already-in-use",o);if(l==="USER_DISABLED")throw Us(n,"user-disabled",o);const f=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw lm(n,f,h);vt(n,f)}}catch(s){if(s instanceof mo)throw s;vt(n,"network-request-failed",{message:String(s)})}}async function dm(n,e,t,r,s={}){const i=await ur(n,e,t,r,s);return"mfaPendingCredential"in i&&vt(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function fm(n,e,t,r){const s=`${e}${t}?${r}`,i=n,o=i.config.emulator?el(n.config,s):`${n.config.apiScheme}://${s}`;return kI.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}class MI{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(at(this.auth,"network-request-failed")),NI.get())})}}function Us(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=at(n,e,r);return s.customData._tokenResponse=t,s}/**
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
 */async function LI(n,e){return ur(n,"POST","/v1/accounts:delete",e)}async function ki(n,e){return ur(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Hr(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function DI(n,e=!1){const t=Tn(n),r=await t.getIdToken(e),s=tl(r);q(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Hr(da(s.auth_time)),issuedAtTime:Hr(da(s.iat)),expirationTime:Hr(da(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function da(n){return Number(n)*1e3}function tl(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ni("JWT malformed, contained fewer than 3 sections"),null;try{const s=rm(t);return s?JSON.parse(s):(ni("Failed to decode base64 JWT payload"),null)}catch(s){return ni("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Jh(n){const e=tl(n);return q(e,"internal-error"),q(typeof e.exp<"u","internal-error"),q(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function ts(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof mo&&OI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function OI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class VI{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Ya{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Hr(this.lastLoginAt),this.creationTime=Hr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Ni(n){var p;const e=n.auth,t=await n.getIdToken(),r=await ts(n,ki(e,{idToken:t}));q(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];n._notifyReloadListener(s);const i=(p=s.providerUserInfo)!=null&&p.length?pm(s.providerUserInfo):[],o=FI(n.providerData,i),c=n.isAnonymous,l=!(n.email&&s.passwordHash)&&!(o!=null&&o.length),h=c?l:!1,f={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new Ya(s.createdAt,s.lastLoginAt),isAnonymous:h};Object.assign(n,f)}async function xI(n){const e=Tn(n);await Ni(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function FI(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function pm(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function BI(n,e){const t=await hm(n,{},async()=>{const r=fs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=await fm(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:c,body:r};return n.emulatorConfig&&po(n.emulatorConfig.host)&&(l.credentials="include"),um.fetch()(o,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function UI(n,e){return ur(n,"POST","/v2/accounts:revokeToken",_o(n,e))}/**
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
 */class jn{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){q(e.idToken,"internal-error"),q(typeof e.idToken<"u","internal-error"),q(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Jh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){q(e.length!==0,"internal-error");const t=Jh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(q(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await BI(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new jn;return r&&(q(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(q(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(q(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new jn,this.toJSON())}_performRefresh(){return mt("not implemented")}}/**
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
 */function Nt(n,e){q(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Je{constructor({uid:e,auth:t,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new VI(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Ya(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await ts(this,this.stsTokenManager.getToken(this.auth,e));return q(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return DI(this,e)}reload(){return xI(this)}_assign(e){this!==e&&(q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Je({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Ni(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Xe(this.auth.app))return Promise.reject(qt(this.auth));const e=await this.getIdToken();return await ts(this,LI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const r=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,o=t.photoURL??void 0,c=t.tenantId??void 0,l=t._redirectEventId??void 0,h=t.createdAt??void 0,f=t.lastLoginAt??void 0,{uid:p,emailVerified:m,isAnonymous:_,providerData:C,stsTokenManager:R}=t;q(p&&R,e,"internal-error");const P=jn.fromJSON(this.name,R);q(typeof p=="string",e,"internal-error"),Nt(r,e.name),Nt(s,e.name),q(typeof m=="boolean",e,"internal-error"),q(typeof _=="boolean",e,"internal-error"),Nt(i,e.name),Nt(o,e.name),Nt(c,e.name),Nt(l,e.name),Nt(h,e.name),Nt(f,e.name);const N=new Je({uid:p,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:_,photoURL:o,phoneNumber:i,tenantId:c,stsTokenManager:P,createdAt:h,lastLoginAt:f});return C&&Array.isArray(C)&&(N.providerData=C.map(D=>({...D}))),l&&(N._redirectEventId=l),N}static async _fromIdTokenResponse(e,t,r=!1){const s=new jn;s.updateFromServerResponse(t);const i=new Je({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Ni(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];q(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?pm(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new jn;c.updateFromIdToken(r);const l=new Je({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Ya(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,h),l}}/**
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
 */const Zh=new Map;function gt(n){It(n instanceof Function,"Expected a class definition");let e=Zh.get(n);return e?(It(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Zh.set(n,e),e)}/**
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
 */class mm{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}mm.type="NONE";const ed=mm;/**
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
 */function ri(n,e,t){return`firebase:${n}:${e}:${t}`}class qn{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=ri(this.userKey,s.apiKey,i),this.fullPersistenceKey=ri("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await ki(this.auth,{idToken:e}).catch(()=>{});return t?Je._fromGetAccountInfoResponse(this.auth,t,e):null}return Je._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new qn(gt(ed),e,r);const s=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let i=s[0]||gt(ed);const o=ri(r,e.config.apiKey,e.name);let c=null;for(const h of t)try{const f=await h._get(o);if(f){let p;if(typeof f=="string"){const m=await ki(e,{idToken:f}).catch(()=>{});if(!m)break;p=await Je._fromGetAccountInfoResponse(e,m,f)}else p=Je._fromJSON(e,f);h!==i&&(c=p),i=h;break}}catch{}const l=s.filter(h=>h._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new qn(i,e,r):(i=l[0],c&&await i._set(o,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==i)try{await h._remove(o)}catch{}})),new qn(i,e,r))}}/**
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
 */function td(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Em(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(gm(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(wm(e))return"Blackberry";if(vm(e))return"Webos";if(_m(e))return"Safari";if((e.includes("chrome/")||ym(e))&&!e.includes("edge/"))return"Chrome";if(Tm(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function gm(n=Fe()){return/firefox\//i.test(n)}function _m(n=Fe()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ym(n=Fe()){return/crios\//i.test(n)}function Em(n=Fe()){return/iemobile/i.test(n)}function Tm(n=Fe()){return/android/i.test(n)}function wm(n=Fe()){return/blackberry/i.test(n)}function vm(n=Fe()){return/webos/i.test(n)}function nl(n=Fe()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function $I(n=Fe()){var e;return nl(n)&&!!((e=window.navigator)!=null&&e.standalone)}function HI(){return hI()&&document.documentMode===10}function Im(n=Fe()){return nl(n)||Tm(n)||vm(n)||wm(n)||/windows phone/i.test(n)||Em(n)}/**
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
 */function Am(n,e=[]){let t;switch(n){case"Browser":t=td(Fe());break;case"Worker":t=`${td(Fe())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${sr}/${r}`}/**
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
 */class jI{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((o,c)=>{try{const l=e(i);o(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function qI(n,e={}){return ur(n,"GET","/v2/passwordPolicy",_o(n,e))}/**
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
 */const WI=6;class zI{constructor(e){var r;const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??WI,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class KI{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new nd(this),this.idTokenSubscription=new nd(this),this.beforeStateQueue=new jI(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=cm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=gt(t)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await qn.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await ki(this,{idToken:e}),r=await Je._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(Xe(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let r=t,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,c=r==null?void 0:r._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&(l!=null&&l.user)&&(r=l.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Ni(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=RI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Xe(this.app))return Promise.reject(qt(this));const t=e?Tn(e):null;return t&&q(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Xe(this.app)?Promise.reject(qt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Xe(this.app)?Promise.reject(qt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(gt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await qI(this),t=new zI(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new go("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await UI(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&gt(e)||this._popupRedirectResolver;q(t,this,"argument-error"),this.redirectPersistenceManager=await qn.create(this,[gt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((t=this.currentUser)==null?void 0:t.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(q(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Am(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var t;if(Xe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&SI(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function yo(n){return Tn(n)}class nd{constructor(e){this.auth=e,this.observer=null,this.addObserver=gI(t=>this.observer=t)}get next(){return q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let rl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function GI(n){rl=n}function QI(n){return rl.loadJS(n)}function XI(){return rl.gapiScript}function YI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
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
 */function JI(n,e){const t=as(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(Ri(i,e??{}))return s;vt(s,"already-initialized")}return t.initialize({options:e})}function ZI(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(gt);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function eA(n,e,t){const r=yo(n);q(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=Sm(e),{host:o,port:c}=tA(e),l=c===null?"":`:${c}`,h={url:`${i}//${o}${l}/`},f=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){q(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),q(Ri(h,r.config.emulator)&&Ri(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,po(o)?(rI(`${i}//${o}${l}`),oI("Auth",!0)):nA()}function Sm(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function tA(n){const e=Sm(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:rd(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:rd(o)}}}function rd(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function nA(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Cm{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return mt("not implemented")}_getIdTokenResponse(e){return mt("not implemented")}_linkToIdToken(e,t){return mt("not implemented")}_getReauthenticationResolver(e){return mt("not implemented")}}/**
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
 */async function Wn(n,e){return dm(n,"POST","/v1/accounts:signInWithIdp",_o(n,e))}/**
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
 */const rA="http://localhost";class pn extends Cm{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new pn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):vt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=t;if(!r||!s)return null;const o=new pn(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return Wn(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,Wn(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Wn(e,t)}buildRequest(){const e={requestUri:rA,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=fs(t)}return e}}/**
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
 */class bm{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class ms extends bm{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Mt extends ms{constructor(){super("facebook.com")}static credential(e){return pn._fromParams({providerId:Mt.PROVIDER_ID,signInMethod:Mt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Mt.credentialFromTaggedObject(e)}static credentialFromError(e){return Mt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Mt.credential(e.oauthAccessToken)}catch{return null}}}Mt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Mt.PROVIDER_ID="facebook.com";/**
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
 */class Lt extends ms{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return pn._fromParams({providerId:Lt.PROVIDER_ID,signInMethod:Lt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Lt.credentialFromTaggedObject(e)}static credentialFromError(e){return Lt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Lt.credential(t,r)}catch{return null}}}Lt.GOOGLE_SIGN_IN_METHOD="google.com";Lt.PROVIDER_ID="google.com";/**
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
 */class Dt extends ms{constructor(){super("github.com")}static credential(e){return pn._fromParams({providerId:Dt.PROVIDER_ID,signInMethod:Dt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Dt.credentialFromTaggedObject(e)}static credentialFromError(e){return Dt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Dt.credential(e.oauthAccessToken)}catch{return null}}}Dt.GITHUB_SIGN_IN_METHOD="github.com";Dt.PROVIDER_ID="github.com";/**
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
 */class Ot extends ms{constructor(){super("twitter.com")}static credential(e,t){return pn._fromParams({providerId:Ot.PROVIDER_ID,signInMethod:Ot.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Ot.credentialFromTaggedObject(e)}static credentialFromError(e){return Ot.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Ot.credential(t,r)}catch{return null}}}Ot.TWITTER_SIGN_IN_METHOD="twitter.com";Ot.PROVIDER_ID="twitter.com";/**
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
 */async function sA(n,e){return dm(n,"POST","/v1/accounts:signUp",_o(n,e))}/**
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
 */class Jt{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await Je._fromIdTokenResponse(e,r,s),o=sd(r);return new Jt({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=sd(r);return new Jt({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function sd(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */async function iA(n){var s;if(Xe(n.app))return Promise.reject(qt(n));const e=yo(n);if(await e._initializationPromise,(s=e.currentUser)!=null&&s.isAnonymous)return new Jt({user:e.currentUser,providerId:null,operationType:"signIn"});const t=await sA(e,{returnSecureToken:!0}),r=await Jt._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(r.user),r}/**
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
 */class Mi extends mo{constructor(e,t,r,s){super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Mi.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new Mi(e,t,r,s)}}function Rm(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Mi._fromErrorAndOperation(n,i,e,r):i})}async function oA(n,e,t=!1){const r=await ts(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Jt._forOperation(n,"link",r)}/**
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
 */async function aA(n,e,t=!1){const{auth:r}=n;if(Xe(r.app))return Promise.reject(qt(r));const s="reauthenticate";try{const i=await ts(n,Rm(r,s,e,n),t);q(i.idToken,r,"internal-error");const o=tl(i.idToken);q(o,r,"internal-error");const{sub:c}=o;return q(n.uid===c,r,"user-mismatch"),Jt._forOperation(n,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&vt(r,"user-mismatch"),i}}/**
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
 */async function cA(n,e,t=!1){if(Xe(n.app))return Promise.reject(qt(n));const r="signIn",s=await Rm(n,r,e),i=await Jt._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}function lA(n,e,t,r){return Tn(n).onIdTokenChanged(e,t,r)}function uA(n,e,t){return Tn(n).beforeAuthStateChanged(e,t)}function hA(n,e,t,r){return Tn(n).onAuthStateChanged(e,t,r)}const Li="__sak";/**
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
 */class Pm{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Li,"1"),this.storage.removeItem(Li),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const dA=1e3,fA=10;class km extends Pm{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Im(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);HI()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,fA):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},dA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}km.type="LOCAL";const pA=km;/**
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
 */class Nm extends Pm{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Nm.type="SESSION";const Mm=Nm;/**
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
 */function mA(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Eo{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new Eo(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(o).map(async h=>h(t.origin,i)),l=await mA(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Eo.receivers=[];/**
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
 */function sl(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class gA{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,l)=>{const h=sl("",20);s.port1.start();const f=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(p){const m=p;if(m.data.eventId===h)switch(m.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(f),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function ct(){return window}function _A(n){ct().location.href=n}/**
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
 */function Lm(){return typeof ct().WorkerGlobalScope<"u"&&typeof ct().importScripts=="function"}async function yA(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function EA(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)==null?void 0:n.controller)||null}function TA(){return Lm()?self:null}/**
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
 */const Dm="firebaseLocalStorageDb",wA=1,Di="firebaseLocalStorage",Om="fbase_key";class gs{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function To(n,e){return n.transaction([Di],e?"readwrite":"readonly").objectStore(Di)}function vA(){const n=indexedDB.deleteDatabase(Dm);return new gs(n).toPromise()}function Ja(){const n=indexedDB.open(Dm,wA);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Di,{keyPath:Om})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Di)?e(r):(r.close(),await vA(),e(await Ja()))})})}async function id(n,e,t){const r=To(n,!0).put({[Om]:e,value:t});return new gs(r).toPromise()}async function IA(n,e){const t=To(n,!1).get(e),r=await new gs(t).toPromise();return r===void 0?null:r.value}function od(n,e){const t=To(n,!0).delete(e);return new gs(t).toPromise()}const AA=800,SA=3;class Vm{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ja(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>SA)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Lm()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Eo._getInstance(TA()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,r;if(this.activeServiceWorker=await yA(),!this.activeServiceWorker)return;this.sender=new gA(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||EA()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ja();return await id(e,Li,"1"),await od(e,Li),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>id(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>IA(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>od(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=To(s,!1).getAll();return new gs(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),AA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Vm.type="LOCAL";const CA=Vm;new ps(3e4,6e4);/**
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
 */function bA(n,e){return e?gt(e):(q(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class il extends Cm{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Wn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Wn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Wn(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function RA(n){return cA(n.auth,new il(n),n.bypassAuthState)}function PA(n){const{auth:e,user:t}=n;return q(t,e,"internal-error"),aA(t,new il(n),n.bypassAuthState)}async function kA(n){const{auth:e,user:t}=n;return q(t,e,"internal-error"),oA(t,new il(n),n.bypassAuthState)}/**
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
 */class xm{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return RA;case"linkViaPopup":case"linkViaRedirect":return kA;case"reauthViaPopup":case"reauthViaRedirect":return PA;default:vt(this.auth,"internal-error")}}resolve(e){It(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){It(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const NA=new ps(2e3,1e4);class On extends xm{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,On.currentPopupAction&&On.currentPopupAction.cancel(),On.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return q(e,this.auth,"internal-error"),e}async onExecution(){It(this.filter.length===1,"Popup operations only handle one event");const e=sl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(at(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(at(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,On.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if((r=(t=this.authWindow)==null?void 0:t.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(at(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,NA.get())};e()}}On.currentPopupAction=null;/**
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
 */const MA="pendingRedirect",si=new Map;class LA extends xm{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=si.get(this.auth._key());if(!e){try{const r=await DA(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}si.set(this.auth._key(),e)}return this.bypassAuthState||si.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function DA(n,e){const t=xA(e),r=VA(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function OA(n,e){si.set(n._key(),e)}function VA(n){return gt(n._redirectPersistence)}function xA(n){return ri(MA,n.config.apiKey,n.name)}async function FA(n,e,t=!1){if(Xe(n.app))return Promise.reject(qt(n));const r=yo(n),s=bA(r,e),o=await new LA(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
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
 */const BA=10*60*1e3;class UA{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!$A(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!Fm(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";t.onError(at(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=BA&&this.cachedEventUids.clear(),this.cachedEventUids.has(ad(e))}saveEventToCache(e){this.cachedEventUids.add(ad(e)),this.lastProcessedEventTime=Date.now()}}function ad(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Fm({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function $A(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Fm(n);default:return!1}}/**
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
 */async function HA(n,e={}){return ur(n,"GET","/v1/projects",e)}/**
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
 */const jA=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,qA=/^https?/;async function WA(n){if(n.config.emulator)return;const{authorizedDomains:e}=await HA(n);for(const t of e)try{if(zA(t))return}catch{}vt(n,"unauthorized-domain")}function zA(n){const e=Xa(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!qA.test(t))return!1;if(jA.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const KA=new ps(3e4,6e4);function cd(){const n=ct().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function GA(n){return new Promise((e,t)=>{var s,i,o;function r(){cd(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{cd(),t(at(n,"network-request-failed"))},timeout:KA.get()})}if((i=(s=ct().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=ct().gapi)!=null&&o.load)r();else{const c=YI("iframefcb");return ct()[c]=()=>{gapi.load?r():t(at(n,"network-request-failed"))},QI(`${XI()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw ii=null,e})}let ii=null;function QA(n){return ii=ii||GA(n),ii}/**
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
 */const XA=new ps(5e3,15e3),YA="__/auth/iframe",JA="emulator/auth/iframe",ZA={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},eS=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function tS(n){const e=n.config;q(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?el(e,JA):`https://${n.config.authDomain}/${YA}`,r={apiKey:e.apiKey,appName:n.name,v:sr},s=eS.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${fs(r).slice(1)}`}async function nS(n){const e=await QA(n),t=ct().gapi;return q(t,n,"internal-error"),e.open({where:document.body,url:tS(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:ZA,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=at(n,"network-request-failed"),c=ct().setTimeout(()=>{i(o)},XA.get());function l(){ct().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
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
 */const rS={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},sS=500,iS=600,oS="_blank",aS="http://localhost";class ld{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function cS(n,e,t,r=sS,s=iS){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l={...rS,width:r.toString(),height:s.toString(),top:i,left:o},h=Fe().toLowerCase();t&&(c=ym(h)?oS:t),gm(h)&&(e=e||aS,l.scrollbars="yes");const f=Object.entries(l).reduce((m,[_,C])=>`${m}${_}=${C},`,"");if($I(h)&&c!=="_self")return lS(e||"",c),new ld(null);const p=window.open(e||"",c,f);q(p,n,"popup-blocked");try{p.focus()}catch{}return new ld(p)}function lS(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const uS="__/auth/handler",hS="emulator/auth/handler",dS=encodeURIComponent("fac");async function ud(n,e,t,r,s,i){q(n.config.authDomain,n,"auth-domain-config-required"),q(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:sr,eventId:s};if(e instanceof bm){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",mI(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,p]of Object.entries({}))o[f]=p}if(e instanceof ms){const f=e.getScopes().filter(p=>p!=="");f.length>0&&(o.scopes=f.join(","))}n.tenantId&&(o.tid=n.tenantId);const c=o;for(const f of Object.keys(c))c[f]===void 0&&delete c[f];const l=await n._getAppCheckToken(),h=l?`#${dS}=${encodeURIComponent(l)}`:"";return`${fS(n)}?${fs(c).slice(1)}${h}`}function fS({config:n}){return n.emulator?el(n,hS):`https://${n.authDomain}/${uS}`}/**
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
 */const fa="webStorageSupport";class pS{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Mm,this._completeRedirectFn=FA,this._overrideRedirectResult=OA}async _openPopup(e,t,r,s){var o;It((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await ud(e,t,r,Xa(),s);return cS(e,i,sl())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await ud(e,t,r,Xa(),s);return _A(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(It(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await nS(e),r=new UA(e);return t.register("authEvent",s=>(q(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(fa,{type:fa},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[fa];i!==void 0&&t(!!i),vt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=WA(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Im()||_m()||nl()}}const mS=pS;var hd="@firebase/auth",dd="1.11.0";/**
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
 */class gS{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function _S(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function yS(n){Wt(new Xh("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;q(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Am(n)},h=new KI(r,s,i,l);return ZI(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Wt(new Xh("auth-internal",e=>{const t=yo(e.getProvider("auth").getImmediate());return(r=>new gS(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),_t(hd,dd,_S(n)),_t(hd,dd,"esm2020")}/**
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
 */const ES=5*60,TS=im("authIdTokenMaxAge")||ES;let fd=null;const wS=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>TS)return;const s=t==null?void 0:t.token;fd!==s&&(fd=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function vS(n=Ic()){const e=as(n,"auth");if(e.isInitialized())return e.getImmediate();const t=JI(n,{popupRedirectResolver:mS,persistence:[CA,pA,Mm]}),r=im("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=wS(i.toString());uA(t,o,()=>o(t.currentUser)),lA(t,c=>o(c))}}const s=nI("auth");return s&&eA(t,`http://${s}`),t}function IS(){var n;return((n=document.getElementsByTagName("head"))==null?void 0:n[0])??document}GI({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=at("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",IS().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});yS("Browser");/**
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
 */const AS=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},SS=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},CS={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,h=l?n[s+2]:0,f=i>>2,p=(i&3)<<4|c>>4;let m=(c&15)<<2|h>>6,_=h&63;l||(_=64,o||(m=64)),r.push(t[f],t[p],t[m],t[_])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(AS(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):SS(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const h=s<n.length?t[n.charAt(s)]:64;++s;const p=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||h==null||p==null)throw new bS;const m=i<<2|c>>4;if(r.push(m),h!==64){const _=c<<4&240|h>>2;if(r.push(_),p!==64){const C=h<<6&192|p;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class bS extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}/**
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
 */function RS(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */class Oi{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}function Bm(){try{return typeof indexedDB=="object"}catch{return!1}}/**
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
 */const PS="FirebaseError";class ol extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=PS,Object.setPrototypeOf(this,ol.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Um.prototype.create)}}class Um{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?kS(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new ol(s,c,r)}}function kS(n,e){return n.replace(NS,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const NS=/\{\$([^}]+)}/g;/**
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
 */const MS=1e3,LS=2,DS=4*60*60*1e3,OS=.5;function VS(n,e=MS,t=LS){const r=e*Math.pow(t,n),s=Math.round(OS*r*(Math.random()-.5)*2);return Math.min(DS,r+s)}/**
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
 */function xS(n){return n&&n._delegate?n._delegate:n}class pd{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */var ae;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ae||(ae={}));const FS={debug:ae.DEBUG,verbose:ae.VERBOSE,info:ae.INFO,warn:ae.WARN,error:ae.ERROR,silent:ae.SILENT},BS=ae.INFO,US={[ae.DEBUG]:"log",[ae.VERBOSE]:"log",[ae.INFO]:"info",[ae.WARN]:"warn",[ae.ERROR]:"error"},$S=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=US[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class HS{constructor(e){this.name=e,this._logLevel=BS,this._logHandler=$S,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ae))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?FS[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ae.DEBUG,...e),this._logHandler(this,ae.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ae.VERBOSE,...e),this._logHandler(this,ae.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ae.INFO,...e),this._logHandler(this,ae.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ae.WARN,...e),this._logHandler(this,ae.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ae.ERROR,...e),this._logHandler(this,ae.ERROR,...e)}}/**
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
 */const Za=new Map,$m={activated:!1,tokenObservers:[]},jS={initialized:!1,enabled:!1};function we(n){return Za.get(n)||{...$m}}function qS(n,e){return Za.set(n,e),Za.get(n)}function wo(){return jS}/**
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
 */const Hm="https://content-firebaseappcheck.googleapis.com/v1",WS="exchangeRecaptchaEnterpriseToken",zS="exchangeDebugToken",md={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:16*60*1e3},KS=24*60*60*1e3;/**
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
 */class GS{constructor(e,t,r,s,i){if(this.operation=e,this.retryPolicy=t,this.getWaitDuration=r,this.lowerBound=s,this.upperBound=i,this.pending=null,this.nextErrorWaitInterval=s,s>i)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(e){this.stop();try{this.pending=new Oi,this.pending.promise.catch(t=>{}),await QS(this.getNextRun(e)),this.pending.resolve(),await this.pending.promise,this.pending=new Oi,this.pending.promise.catch(t=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(t){this.retryPolicy(t)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(e){if(e)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{const t=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),t}}}function QS(n){return new Promise(e=>{setTimeout(e,n)})}/**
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
 */const XS={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},$e=new Um("appCheck","AppCheck",XS);/**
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
 */function gd(n=!1){var e;return n?(e=self.grecaptcha)==null?void 0:e.enterprise:self.grecaptcha}function al(n){if(!we(n).activated)throw $e.create("use-before-activation",{appName:n.name})}function jm(n){const e=Math.round(n/1e3),t=Math.floor(e/(3600*24)),r=Math.floor((e-t*3600*24)/3600),s=Math.floor((e-t*3600*24-r*3600)/60),i=e-t*3600*24-r*3600-s*60;let o="";return t&&(o+=$s(t)+"d:"),r&&(o+=$s(r)+"h:"),o+=$s(s)+"m:"+$s(i)+"s",o}function $s(n){return n===0?"00":n>=10?n.toString():"0"+n}/**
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
 */async function cl({url:n,body:e},t){const r={"Content-Type":"application/json"},s=t.getImmediate({optional:!0});if(s){const p=await s.getHeartbeatsHeader();p&&(r["X-Firebase-Client"]=p)}const i={method:"POST",body:JSON.stringify(e),headers:r};let o;try{o=await fetch(n,i)}catch(p){throw $e.create("fetch-network-error",{originalErrorMessage:p==null?void 0:p.message})}if(o.status!==200)throw $e.create("fetch-status-error",{httpStatus:o.status});let c;try{c=await o.json()}catch(p){throw $e.create("fetch-parse-error",{originalErrorMessage:p==null?void 0:p.message})}const l=c.ttl.match(/^([\d.]+)(s)$/);if(!l||!l[2]||isNaN(Number(l[1])))throw $e.create("fetch-parse-error",{originalErrorMessage:`ttl field (timeToLive) is not in standard Protobuf Duration format: ${c.ttl}`});const h=Number(l[1])*1e3,f=Date.now();return{token:c.token,expireTimeMillis:f+h,issuedAtTimeMillis:f}}function YS(n,e){const{projectId:t,appId:r,apiKey:s}=n.options;return{url:`${Hm}/projects/${t}/apps/${r}:${WS}?key=${s}`,body:{recaptcha_enterprise_token:e}}}function qm(n,e){const{projectId:t,appId:r,apiKey:s}=n.options;return{url:`${Hm}/projects/${t}/apps/${r}:${zS}?key=${s}`,body:{debug_token:e}}}/**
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
 */const JS="firebase-app-check-database",ZS=1,ns="firebase-app-check-store",Wm="debug-token";let Hs=null;function zm(){return Hs||(Hs=new Promise((n,e)=>{try{const t=indexedDB.open(JS,ZS);t.onsuccess=r=>{n(r.target.result)},t.onerror=r=>{var s;e($e.create("storage-open",{originalErrorMessage:(s=r.target.error)==null?void 0:s.message}))},t.onupgradeneeded=r=>{const s=r.target.result;switch(r.oldVersion){case 0:s.createObjectStore(ns,{keyPath:"compositeKey"})}}}catch(t){e($e.create("storage-open",{originalErrorMessage:t==null?void 0:t.message}))}}),Hs)}function eC(n){return Gm(Qm(n))}function tC(n,e){return Km(Qm(n),e)}function nC(n){return Km(Wm,n)}function rC(){return Gm(Wm)}async function Km(n,e){const r=(await zm()).transaction(ns,"readwrite"),i=r.objectStore(ns).put({compositeKey:n,value:e});return new Promise((o,c)=>{i.onsuccess=l=>{o()},r.onerror=l=>{var h;c($e.create("storage-set",{originalErrorMessage:(h=l.target.error)==null?void 0:h.message}))}})}async function Gm(n){const t=(await zm()).transaction(ns,"readonly"),s=t.objectStore(ns).get(n);return new Promise((i,o)=>{s.onsuccess=c=>{const l=c.target.result;i(l?l.value:void 0)},t.onerror=c=>{var l;o($e.create("storage-get",{originalErrorMessage:(l=c.target.error)==null?void 0:l.message}))}})}function Qm(n){return`${n.options.appId}-${n.name}`}/**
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
 */const Ft=new HS("@firebase/app-check");/**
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
 */async function sC(n){if(Bm()){let e;try{e=await eC(n)}catch(t){Ft.warn(`Failed to read token from IndexedDB. Error: ${t}`)}return e}}function pa(n,e){return Bm()?tC(n,e).catch(t=>{Ft.warn(`Failed to write token to IndexedDB. Error: ${t}`)}):Promise.resolve()}async function iC(){let n;try{n=await rC()}catch{}if(n)return n;{const e=crypto.randomUUID();return nC(e).catch(t=>Ft.warn(`Failed to persist debug token to IndexedDB. Error: ${t}`)),e}}/**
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
 */function ll(){return wo().enabled}async function ul(){const n=wo();if(n.enabled&&n.token)return n.token.promise;throw Error(`
            Can't get debug token in production mode.
        `)}function oC(){const n=RS(),e=wo();if(e.initialized=!0,typeof n.FIREBASE_APPCHECK_DEBUG_TOKEN!="string"&&n.FIREBASE_APPCHECK_DEBUG_TOKEN!==!0)return;e.enabled=!0;const t=new Oi;e.token=t,typeof n.FIREBASE_APPCHECK_DEBUG_TOKEN=="string"?t.resolve(n.FIREBASE_APPCHECK_DEBUG_TOKEN):t.resolve(iC())}/**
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
 */const aC={error:"UNKNOWN_ERROR"};function cC(n){return CS.encodeString(JSON.stringify(n),!1)}async function Vi(n,e=!1,t=!1){const r=n.app;al(r);const s=we(r);let i=s.token,o;if(i&&!Vn(i)&&(s.token=void 0,i=void 0),!i){const h=await s.cachedTokenPromise;h&&(Vn(h)?i=h:await pa(r,void 0))}if(!e&&i&&Vn(i))return{token:i.token};let c=!1;if(ll())try{s.exchangeTokenPromise||(s.exchangeTokenPromise=cl(qm(r,await ul()),n.heartbeatServiceProvider).finally(()=>{s.exchangeTokenPromise=void 0}),c=!0);const h=await s.exchangeTokenPromise;return await pa(r,h),s.token=h,{token:h.token}}catch(h){return h.code==="appCheck/throttled"||h.code==="appCheck/initial-throttle"?Ft.warn(h.message):t&&Ft.error(h),ma(h)}try{s.exchangeTokenPromise||(s.exchangeTokenPromise=s.provider.getToken().finally(()=>{s.exchangeTokenPromise=void 0}),c=!0),i=await we(r).exchangeTokenPromise}catch(h){h.code==="appCheck/throttled"||h.code==="appCheck/initial-throttle"?Ft.warn(h.message):t&&Ft.error(h),o=h}let l;return i?o?Vn(i)?l={token:i.token,internalError:o}:l=ma(o):(l={token:i.token},s.token=i,await pa(r,i)):l=ma(o),c&&Jm(r,l),l}async function lC(n){const e=n.app;al(e);const{provider:t}=we(e);if(ll()){const r=await ul(),{token:s}=await cl(qm(e,r),n.heartbeatServiceProvider);return{token:s}}else{const{token:r}=await t.getToken();return{token:r}}}function Xm(n,e,t,r){const{app:s}=n,i=we(s),o={next:t,error:r,type:e};if(i.tokenObservers=[...i.tokenObservers,o],i.token&&Vn(i.token)){const c=i.token;Promise.resolve().then(()=>{t({token:c.token}),_d(n)}).catch(()=>{})}i.cachedTokenPromise.then(()=>_d(n))}function Ym(n,e){const t=we(n),r=t.tokenObservers.filter(s=>s.next!==e);r.length===0&&t.tokenRefresher&&t.tokenRefresher.isRunning()&&t.tokenRefresher.stop(),t.tokenObservers=r}function _d(n){const{app:e}=n,t=we(e);let r=t.tokenRefresher;r||(r=uC(n),t.tokenRefresher=r),!r.isRunning()&&t.isTokenAutoRefreshEnabled&&r.start()}function uC(n){const{app:e}=n;return new GS(async()=>{const t=we(e);let r;if(t.token?r=await Vi(n,!0):r=await Vi(n),r.error)throw r.error;if(r.internalError)throw r.internalError},()=>!0,()=>{const t=we(e);if(t.token){let r=t.token.issuedAtTimeMillis+(t.token.expireTimeMillis-t.token.issuedAtTimeMillis)*.5+3e5;const s=t.token.expireTimeMillis-5*60*1e3;return r=Math.min(r,s),Math.max(0,r-Date.now())}else return 0},md.RETRIAL_MIN_WAIT,md.RETRIAL_MAX_WAIT)}function Jm(n,e){const t=we(n).tokenObservers;for(const r of t)try{r.type==="EXTERNAL"&&e.error!=null?r.error(e.error):r.next(e)}catch{}}function Vn(n){return n.expireTimeMillis-Date.now()>0}function ma(n){return{token:cC(aC),error:n}}/**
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
 */class hC{constructor(e,t){this.app=e,this.heartbeatServiceProvider=t}_delete(){const{tokenObservers:e}=we(this.app);for(const t of e)Ym(this.app,t.next);return Promise.resolve()}}function dC(n,e){return new hC(n,e)}function fC(n){return{getToken:e=>Vi(n,e),getLimitedUseToken:()=>lC(n),addTokenListener:e=>Xm(n,"INTERNAL",e),removeTokenListener:e=>Ym(n.app,e)}}const pC="@firebase/app-check",mC="0.11.0",gC="https://www.google.com/recaptcha/enterprise.js";function _C(n,e){const t=new Oi,r=we(n);r.reCAPTCHAState={initialized:t};const s=yC(n),i=gd(!0);return i?yd(n,e,i,s,t):wC(()=>{const o=gd(!0);if(!o)throw new Error("no recaptcha");yd(n,e,o,s,t)}),t.promise}function yd(n,e,t,r,s){t.ready(()=>{TC(n,e,t,r),s.resolve(t)})}function yC(n){const e=`fire_app_check_${n.name}`,t=document.createElement("div");return t.id=e,t.style.display="none",document.body.appendChild(t),e}async function EC(n){al(n);const t=await we(n).reCAPTCHAState.initialized.promise;return new Promise((r,s)=>{const i=we(n).reCAPTCHAState;t.ready(()=>{r(t.execute(i.widgetId,{action:"fire_app_check"}))})})}function TC(n,e,t,r){const s=t.render(r,{sitekey:e,size:"invisible",callback:()=>{we(n).reCAPTCHAState.succeeded=!0},"error-callback":()=>{we(n).reCAPTCHAState.succeeded=!1}}),i=we(n);i.reCAPTCHAState={...i.reCAPTCHAState,widgetId:s}}function wC(n){const e=document.createElement("script");e.src=gC,e.onload=n,document.head.appendChild(e)}class hl{constructor(e){this._siteKey=e,this._throttleData=null}async getToken(){var r,s,i;IC(this._throttleData);const e=await EC(this._app).catch(o=>{throw $e.create("recaptcha-error")});if(!((r=we(this._app).reCAPTCHAState)!=null&&r.succeeded))throw $e.create("recaptcha-error");let t;try{t=await cl(YS(this._app,e),this._heartbeatServiceProvider)}catch(o){throw(s=o.code)!=null&&s.includes("fetch-status-error")?(this._throttleData=vC(Number((i=o.customData)==null?void 0:i.httpStatus),this._throttleData),$e.create("initial-throttle",{time:jm(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus})):o}return this._throttleData=null,t}initialize(e){this._app=e,this._heartbeatServiceProvider=as(e,"heartbeat"),_C(e,this._siteKey).catch(()=>{})}isEqual(e){return e instanceof hl?this._siteKey===e._siteKey:!1}}function vC(n,e){if(n===404||n===403)return{backoffCount:1,allowRequestsAfter:Date.now()+KS,httpStatus:n};{const t=e?e.backoffCount:0,r=VS(t,1e3,2);return{backoffCount:t+1,allowRequestsAfter:Date.now()+r,httpStatus:n}}}function IC(n){if(n&&Date.now()-n.allowRequestsAfter<=0)throw $e.create("throttled",{time:jm(n.allowRequestsAfter-Date.now()),httpStatus:n.httpStatus})}/**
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
 */function AC(n=Ic(),e){n=xS(n);const t=as(n,"app-check");if(wo().initialized||oC(),ll()&&ul().then(s=>console.log(`App Check debug token: ${s}. You will need to add it to your app's App Check settings in the Firebase console for it to work.`)),t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(i.isTokenAutoRefreshEnabled===e.isTokenAutoRefreshEnabled&&i.provider.isEqual(e.provider))return s;throw $e.create("already-initialized",{appName:n.name})}const r=t.initialize({options:e});return SC(n,e.provider,e.isTokenAutoRefreshEnabled),we(n).isTokenAutoRefreshEnabled&&Xm(r,"INTERNAL",()=>{}),r}function SC(n,e,t=!1){const r=qS(n,{...$m});r.activated=!0,r.provider=e,r.cachedTokenPromise=sC(n).then(s=>(s&&Vn(s)&&(r.token=s,Jm(n,{token:s.token})),s)),r.isTokenAutoRefreshEnabled=t&&n.automaticDataCollectionEnabled,!n.automaticDataCollectionEnabled&&t&&Ft.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."),r.provider.initialize(n)}async function CC(n,e){const t=await Vi(n,e);if(t.error)throw t.error;if(t.internalError)throw t.internalError;return{token:t.token}}const bC="app-check",Ed="app-check-internal";function RC(){Wt(new pd(bC,n=>{const e=n.getProvider("app").getImmediate(),t=n.getProvider("heartbeat");return dC(e,t)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((n,e,t)=>{n.getProvider(Ed).initialize()})),Wt(new pd(Ed,n=>{const e=n.getProvider("app-check").getImmediate();return fC(e)},"PUBLIC").setInstantiationMode("EXPLICIT")),_t(pC,mC)}RC();const Td=new Map;function Zt(n){let e=Td.get(n);if(!e){const t=document.getElementById(n);if(!t)return null;Td.set(n,t),e=t}return e.content.cloneNode(!0).firstElementChild}const Zm="--/-- --:--",ga=n=>n?lf(n).replace(/:\d{2}$/,""):Zm,xi=n=>n.replace(/:/g,'<span class="clock-colon">:</span>'),js=n=>`<span>${xi(n)}</span>`,PC=n=>`<span>${n.replace(/^(.*):(\d{2})$/,(e,t,r)=>`${xi(t)}<span class="mobcard-sec"><span class="clock-colon">:</span>${r}</span>`)}</span>`,Ln=(n,e)=>{n._html!==e&&(n._html=e,n.innerHTML=e)},kC={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function NC(n){return typeof n!="string"?n:n.replace(/[&<>"']/g,function(e){return kC[e]})}function MC(n){return NC(n).replace(/\/\//g,"<br>")}function dl(n,e){if(!n)return;const t=e.match(/^([1-9])_(.+)/);n.innerHTML="";const r=document.createElement("span");if(r.className="name-text",t){const s=t[1],i=t[2],o=document.createElement("span");o.className="instance-badge",o.textContent=s,n.appendChild(o),r.textContent=i}else r.textContent=e;n.appendChild(r)}const eg="mapRatioCache_v1",jr=(()=>{try{return JSON.parse(localStorage.getItem(eg)||"{}")||{}}catch{return{}}})();function ec(n,e,t){const r=`${e} / ${t}`;if(jr[n]!==r){jr[n]=r;try{localStorage.setItem(eg,JSON.stringify(jr))}catch{}}return r}function LC(n){if(!Array.isArray(n)||n.length===0)return;const e=new Set;n.forEach(i=>{i.mapImage&&i.rank!=="F"&&i.rank!==j.F&&e.add(i.mapImage)});const t=Array.from(e),r=()=>{t.length!==0&&("requestIdleCallback"in window?window.requestIdleCallback(s,{timeout:2e3}):setTimeout(s,100))},s=()=>{const i=t.shift();if(!i)return;const o=new Image,c=()=>{o.naturalWidth&&o.naturalHeight&&ec(i,o.naturalWidth,o.naturalHeight),r()};o.src=`./maps/${i}`,typeof o.decode=="function"?o.decode().then(c,c):(o.onload=c,o.onerror=r)};r()}function DC(){if(window.magnifierInitialized)return;window.magnifierInitialized=!0;const n=k.globalMagnifier,e=n==null?void 0:n.querySelector(".magnifier-content-wrapper");if(!n||!e)return;let t=null,r=null,s=null,i=null;const o=()=>{n.classList.add("hidden"),k.body.classList.remove("magnifier-active"),t=null,r=null,s=null,e.innerHTML="",window.removeEventListener("mousemove",h)},c=f=>{if(!t||!r||!s)return;const p=f.clientX-s.left,m=f.clientY-s.top;if(p<0||m<0||p>s.width||m>s.height){o();return}i||(i=n.getBoundingClientRect());const _=i.width/2,C=i.height/2,R=_-p*ve.MAP_ZOOM_SCALE,P=C-m*ve.MAP_ZOOM_SCALE;n.style.transform=`translate3d(${f.clientX}px, ${f.clientY}px, 0) translate(-50%, -50%)`,e.style.transform=`translate3d(${R}px, ${P}px, 0) scale(${ve.MAP_ZOOM_SCALE})`};let l=null;const h=f=>{l&&cancelAnimationFrame(l);const p=f.clientX,m=f.clientY;l=requestAnimationFrame(()=>{c({clientX:p,clientY:m})})};document.addEventListener("mousedown",f=>{if(f.button!==2)return;const m=f.target.closest(".map-container");if(!m)return;const _=m.querySelector(".mob-map-img");if(!_)return;f.preventDefault();const C=m.getBoundingClientRect(),R=m.offsetWidth,P=m.offsetHeight;r=m,t=_,s=C,e.innerHTML="";const N=m.cloneNode(!0);N.classList.remove("w-full","u-w-full","pc-map-box","cursor-crosshair","!cursor-crosshair"),N.classList.add("magnifier-clone"),N.style.setProperty("--map-w",`${R}px`),N.style.setProperty("--map-h",`${P}px`),e.appendChild(N),n.classList.remove("hidden"),k.body.classList.add("magnifier-active"),window.addEventListener("mousemove",h),c(f)},{capture:!0}),window.addEventListener("mouseup",f=>{f.button===2&&t&&o()}),document.addEventListener("contextmenu",f=>{f.target.closest(".map-container")&&f.preventDefault()})}function OC(n){var r;const e=(r=n.memo_text)==null?void 0:r.trim(),t=(n.memo_updated_at||0)>=(n.last_kill_time||0);return!!(e&&(t||!n.last_kill_time))}function _s(n){const e=n.repopInfo||{},t=ke()/1e3;if(!e.status)return{label:"",isSpecialCondition:!1,isTimeOver:!1,isTimedMob:!1,dhm:null,isInWindow:!1};const r=!!e.maxRepop&&t>=e.maxRepop,s=!!e.isInConditionWindow,i=!s&&!!e.nextConditionSpawnDate&&t<e.nextConditionSpawnDate.getTime()/1e3,o=!!(e.isInConditionWindow||e.nextConditionSpawnDate),c=o&&n.rank===j.S&&e.status!=="PopWindow";let l=e.status;o&&(s?l="ConditionActive":(i||e.nextConditionSpawnDate)&&(l="NextCondition"));const h=db(l,n.rank),f=e.nextConditionSpawnDate?e.nextConditionSpawnDate.getTime()/1e3:null,p=e.conditionWindowEnd?e.conditionWindowEnd.getTime()/1e3:null;let m;s&&p!==null?m=p:f!==null&&f>t?m=f:e.minRepop&&t<e.minRepop?m=e.minRepop:m=e.maxRepop||0;const _=r&&!s&&!i;_&&e.maxRepop&&(m=e.maxRepop);const C=Math.max(0,_?t-m:m-t),R=d_(C);return{label:h,labelStatus:l,isSpecialCondition:c,isTimeOver:_,isTimedMob:o,dhm:R,isInWindow:s}}function VC(n,e,t,r){if(!e){n.innerHTML="--/-- --:--",n.className="mobcard-timer",n._rich=!1,n._parts=null;return}if(!n._rich){const h=Zt("timer-rich-template");h&&(n.innerHTML=h.innerHTML,n._rich=!0,n._parts=null)}const s="mobcard-timer"+(t?" label-next":"")+(r?" time-over":"");n.className!==s&&(n.className=s);const{h:i,m:o}=e;let c=n._parts;if(!c){const h=n.querySelector(".h-part"),f=n.querySelector(".m-part");c={h,hNum:h?h.querySelector(".mobcard-timer-num"):null,m:f,mNum:f?f.querySelector(".mobcard-timer-num"):null},n._parts=c}const l=(h,f,p,m)=>{if(!h)return;const _=m==="h"&&(Number(p)===0||!p);if(h.classList.toggle("hidden",_),!_&&f){const C=String(p||0).padStart(2,"0").replace(/^0/,"&nbsp;");f._v!==C&&(f._v=C,f.innerHTML=C)}};l(c.h,c.hNum,i,"h"),l(c.m,c.mNum,o,"m")}function tg(n){var h,f,p;const e=G(),t=n.No%10,r=`${n.area}_${t}`,i=((h=e.mobLocations)==null?void 0:h[r])||n.spawn_cull_status||{},o=xC(n,i),c=o.length;let l=null;return c===1?l={type:"single",value:parseInt(((p=(f=o[0])==null?void 0:f.id)==null?void 0:p.slice(-2))||"0",10),unit:"番"}:c>1&&(l={type:"multiple",value:c,unit:""}),{countInfo:l,remainingCount:c,spawnCullStatus:i,validSpawnPoints:o}}function xC(n,e){return(n.locations??[]).filter(t=>{if(!t.mob_ranks.some(i=>i===j.S||i===j.A))return!1;const s=e==null?void 0:e[t.id];return!Tl(s,n.No,n)})}const FC=35,BC=15;function UC(n,e,t,r,s,i){const o=Zt("spawn-point-template");if(!o)return null;const c=e==null?void 0:e[n.id],l=i??Tl(c,t),h=n.mob_ranks.some(N=>N===j.S||N===j.A),f=n.mob_ranks.every(N=>N.startsWith("B"));let p="",m="false";if(s)p="color-lastone",m="false";else if(h){const N=n.mob_ranks.find(D=>D.startsWith("B"));l?p=N==="B1"?"color-b1-culled":"color-b2-culled":p=N==="B1"?"color-b1":"color-b2",m="true"}else f&&(p=n.mob_ranks[0]==="B1"?"color-b1-only":"color-b2-only",m="false");o.className=`spawn-point ${p}`,o.style.setProperty("--point-x",`${n.x}%`),o.style.setProperty("--point-y",`${n.y}%`);const _=parseInt(n.id.slice(-2),10),C=G().lodestoneId,R=!!C&&String((c==null?void 0:c.reporter_id)??"")===C,P=s?"(確)":l?R?"(自分済)":"(済)":"";return o.dataset.tooltip=`${_} ${P}`,Number(n.x)<FC&&(o.dataset.tipX="right"),Number(n.y)<BC&&(o.dataset.tipY="down"),Object.assign(o.dataset,{locationId:n.id,mobNo:String(t),rank:r,isCulled:String(l),isLastone:s?"true":"false",isInteractive:m}),o}function $C(n,e=!1){return e?HC(n):ng(n)}function HC(n){const e=k.cardTemplate;if(!e)return document.createElement("div");const r=e.content.cloneNode(!0).querySelector(".mobcard-card"),s=n.rank;r.dataset.mobNo=String(n.No),r.dataset.rank=s;const i=r.querySelector(".mobcard-name");i&&(dl(i,n.name),i.dataset.rank=s);const o=r.querySelector(".mobcard-memo-input");o&&(document.activeElement!==o&&(o.value=n.memo_text||""),o.dataset.mobNo=String(n.No),setTimeout(()=>gl(o),0));const c=r.querySelector(".map-section");return c&&(n.rank!==j.F&&n.rank!=="F"&&n.mapImage?(c.classList.remove("hidden"),ig(r,n)):c.classList.add("hidden")),r.querySelectorAll(".moblist-report-btn").forEach(l=>{const h=l;h.dataset.reportType=s===j.A?"instant":"modal",h.dataset.mobNo=String(n.No)}),qC(r,n),jC(r,n),r}function ng(n){const e=Zt("moblist-item-template");if(!e)return document.createElement("div");e.classList.add(`rank-${n.rank.toLowerCase()}`),e.dataset.mobNo=String(n.No),e.dataset.rank=n.rank;const t=e.querySelector(".moblist-rank-badge");t&&(t.textContent=n.rank,t.dataset.rank=n.rank);const r=e.querySelector(".moblist-name");r&&(dl(r,n.name),r.dataset.rank=n.rank);const s=e.querySelector(".moblist-area");s&&(s.textContent=n.area||"");const i=e.querySelector(".moblist-report-btn");return i&&(i.dataset.mobNo=String(n.No),i.dataset.reportType=n.rank==="A"?"instant":"modal"),og(e,n),e}function jC(n,e){const t=_s(e);fl(n,e,t),pl(n,e,t),rg(n,e),ml(n,e)}function fl(n,e,t=null){const{labelStatus:r}=t||_s(e),{elapsedPercent:s,status:i}=e.repopInfo||{},o=de(n,".percent, .moblist-percent","percent");if(o){let c=Math.max(0,Math.min(100,Math.floor(s||0)));i==="MaxOver"&&(c=100),(r==="Next"||r==="Maintenance")&&(c=0);const l=String(c/100);o.style.getPropertyValue("--prog-percent")!==l&&o.style.setProperty("--prog-percent",l)}if(n.classList.contains("moblist-item")&&e.repopInfo){const c=!!e.repopInfo.isInConditionWindow&&!e.repopInfo.isMaintenanceStop&&!e.repopInfo.isBlockedByMaintenance;n.classList.contains("moblist-highlight-white")!==c&&n.classList.toggle("moblist-highlight-white",c)}}function pl(n,e,t=null){var C,R,P;const{status:r}=e.repopInfo||{},s=t||_s(e),{label:i,labelStatus:o,dhm:c,isSpecialCondition:l,isTimeOver:h,isTimedMob:f}=s,p=!!((C=e.repopInfo)!=null&&C.isBlockedByMaintenance||(R=e.repopInfo)!=null&&R.isMaintenanceStop||((P=e.repopInfo)==null?void 0:P.status)==="Maintenance"),m=de(n,".moblist-time","timeContainer"),_=de(n,".percent, .moblist-percent","percent");if(m&&n.classList.contains("moblist-item")){let N=de(n,".timer-inner-grid","timerInner");if(!N){m.innerHTML="",N=document.createElement("div"),N.className="timer-inner-grid";const Y=document.createElement("span");Y.className="timer-label timer-label-base";const w=document.createElement("span");w.className="mobcard-timer",N.appendChild(Y),N.appendChild(w),m.appendChild(N)}VC(de(N,".mobcard-timer","timerNode"),c,l,h);const D=f&&(o==="ConditionActive"||o==="NextCondition"),x=de(N,".timer-label-base","timerLabel"),B=`timer-label timer-label-base ${D?"status-"+o.toLowerCase()+" is-timed-badge":""} ${l?"is-special":""}`;x.className!==B&&(x.className=B);const ee=D?i:"";x.textContent!==ee&&(x.textContent=ee)}if(_){const{elapsedPercent:N}=e.repopInfo||{},D=Math.max(0,Math.min(100,N||0)),x=r==="MaxOver"?"100":String(Math.floor(D));_.textContent!==x&&(_.textContent=x),_.dataset.digits=String(x.length),_.classList.toggle("max-over",r==="MaxOver"),_.classList.toggle("pct-0",(r==="Next"||D===0)&&r!=="MaxOver");let B="blue";D>=80?B="orange":D>=60?B="yellow":D>=30&&(B="green"),_.dataset.pctTier!==B&&(_.dataset.pctTier=B)}n.classList.toggle("is-pre-repop",r==="Next"||r==="Maintenance"),n.classList.toggle("maintenance-gray-out",p)}function de(n,e,t){if(n._cache||(n._cache={}),n._cache[t])return n._cache[t];const r=n.querySelector(e);return r&&(n._cache[t]=r),r}function rg(n,e){var f;const{minRepop:t,maxRepop:r}=e.repopInfo||{},s=de(n,"[data-min-repop]","minRepop"),i=de(n,"[data-max-repop]","maxRepop"),o=de(n,"[data-next-possible]","nextPossible"),c=de(n,"[data-last-kill]","lastKill");s&&Ln(s,js(ga(t))),i&&Ln(i,js(ga(r))),o&&e.repopInfo&&(e.repopInfo.nextConditionSpawnDate?(Ln(o,PC(lf(e.repopInfo.nextConditionSpawnDate))),o.classList.add("text-yellow"),o.classList.remove("text-secondary")):(Ln(o,js(Zm)),o.classList.remove("text-yellow"),o.classList.add("text-secondary"))),c&&Ln(c,js(ga(e.last_kill_time))),s==null||s.classList.toggle("is-empty",!t),i==null||i.classList.toggle("is-empty",!r),o==null||o.classList.toggle("is-empty",!((f=e.repopInfo)!=null&&f.nextConditionSpawnDate)),c==null||c.classList.toggle("is-empty",!e.last_kill_time);const l=de(n,".mobcard-memo-input","memoInput");if(l&&(l.dataset.mobNo!==String(e.No)&&(l.dataset.mobNo=String(e.No)),document.activeElement!==l)){const p=e.memo_text||"";l.value!==p&&(l.value=p,gl(l))}const h=de(n,".condition-text","conditionText");if(h){const p=e.condition?MC(e.condition):"特別な出現条件はありません。";h.innerHTML!==p&&(h.innerHTML=p);const m=n.classList.contains("mobcard-card");[h.closest(".mobcard-section"),de(n,".memo-section","memoSection"),de(n,".map-section","mapSection")].filter(Boolean).forEach(C=>{m&&e.condition?C.classList.add("condition-section-neon"):C.classList.remove("condition-section-neon")})}}function sg(n,e){const t=de(n,".memo-icon-container","memoIconContainer");if(!t)return;const r=OC(e),s=(e.memo_text||"").trim();if(!(t._lastShow===r&&t._lastText===s))if(t._lastShow=r,t._lastText=s,t.innerHTML="",r){t.classList.remove("hidden");const i=Zt("memo-icon-template");if(i){const o=i.querySelector(".memo-tooltip");o&&(o.textContent=s),i.setAttribute("title",s),t.appendChild(i)}}else t.classList.add("hidden")}function ml(n,e){const t=de(n,".moblist-count","mobCount");if(!t)return;const{countInfo:r}=tg(e);if(!r||e.rank==="F"){t.firstChild&&(t.innerHTML=""),t._lastCacheKey="";return}const s=`${r.type}-${r.value}`;if(t._lastCacheKey===s)return;t._lastCacheKey=s;const i=Zt("spawn-count-template");if(i){i.classList.add(r.type==="single"?"is-single":"is-multiple"),i.title=r.type==="single"?`${r.value}番`:`残り${r.value}か所`;const o=i.querySelector(".count-num");o&&(o.textContent=String(r.value)),t.innerHTML="",t.appendChild(i)}}function qC(n,e){const t=e.area||"--",r=e.Expansion||"--",s=e.rank||j.A;n.querySelectorAll(".mob-rank-badge, .mobcard-rank").forEach(i=>{i.textContent=s,i.dataset.rank=s}),n.querySelectorAll(".detail-area").forEach(i=>i.textContent=t),n.querySelectorAll(".detail-expansion").forEach(i=>i.textContent=`| ${r}`)}function gl(n){if(!n||n.tagName!=="TEXTAREA")return;const e=n;e.style.setProperty("--memo-h",e.scrollHeight+"px")}function ig(n,e){const t=n.classList.contains("mobcard-card"),r=de(n,".map-container","mapContainer");if(!r)return;const s=de(n,".map-section","mapSection");if(e.rank==="F"||e.rank===j.F){r.classList.add("hidden"),s&&s.classList.add("hidden");const c=de(r,".map-overlay","mapOverlay");c&&(c.innerHTML="",delete c._lastPointsHash);return}if(!e.mapImage){r.classList.add("hidden"),s&&s.classList.add("hidden");return}const i=de(r,".mob-map-img","mapImg"),o=de(r,".map-overlay","mapOverlay");if(o){if(!t){o.innerHTML!==""&&(o.innerHTML="",delete o._lastPointsHash);return}if(i&&e.mapImage&&i.dataset.mobMap!==e.mapImage){const c=e.mapImage;i.decoding!=="async"&&(i.decoding="async"),i.loading="eager",i.classList.remove("is-loaded"),jr[c]?r.style.setProperty("--map-ratio",jr[c]):r.style.removeProperty("--map-ratio"),i.onload=()=>{i.naturalWidth&&i.naturalHeight&&r.style.setProperty("--map-ratio",ec(c,i.naturalWidth,i.naturalHeight)),i.classList.add("is-loaded")},i.src=`./maps/${c}`,i.complete&&i.naturalWidth&&(r.style.setProperty("--map-ratio",ec(c,i.naturalWidth,i.naturalHeight)),i.classList.add("is-loaded")),i.alt=`${e.area} Map`,i.dataset.mobMap=e.mapImage,r.classList.remove("hidden"),delete r.dataset.locationLoading}if(!r.classList.contains("hidden")&&e.mapImage&&e.locations){const{spawnCullStatus:c,validSpawnPoints:l}=tg(e),h=((l==null?void 0:l.length)||0)===1,f=de(n,".map-update-time","mapUpdateTime");if(f){let R=0;c&&Object.values(c).forEach(P=>{P.culled_at&&P.culled_at.seconds&&(R=Math.max(R,P.culled_at.seconds)),P.uncull_at&&P.uncull_at.seconds&&(R=Math.max(R,P.uncull_at.seconds))}),Ln(f,R>0?`<span class="map-update-label">更新：</span>${xi(ba(R))}`:`<span class="map-update-label">更新：</span>${xi("--/-- --:--")}`)}const p=G().lodestoneId||"",m=e.locations??[],_=m.map(R=>Tl(c==null?void 0:c[R.id],e.No,e)),C=m.map((R,P)=>{const N=c==null?void 0:c[R.id],D=!!p&&String((N==null?void 0:N.reporter_id)??"")===p;return`${R.id}-${_[P]}-${D?1:0}`}).join("|")+`|${h}`;if(o._lastPointsHash!==C){o.innerHTML="";const R=document.createDocumentFragment();m.forEach((P,N)=>{var B;const D=h&&P.id===((B=l[0])==null?void 0:B.id),x=UC(P,c,e.No,P.mob_ranks.includes("B2")?"B2":P.mob_ranks.includes("B1")?"B1":P.mob_ranks[0],D,_[N]);x&&R.appendChild(x)}),o.appendChild(R),o._lastPointsHash=C}}}}function og(n,e){const t=_s(e);fl(n,e,t),pl(n,e,t),ml(n,e),sg(n,e)}async function ag(n){const e=G().mobsMap.get(String(n));if(!e)return;const t=new Date(ke()),r=new Date(t.getTime()-t.getTimezoneOffset()*6e4).toISOString().slice(0,16);k.reportForm&&(k.reportForm.dataset.mobNo=String(n)),k.modalMobName&&dl(k.modalMobName,e.name),k.modalTimeInput&&(k.modalTimeInput.value=r),k.reportModal&&k.reportModal.classList.remove("hidden")}function xn(){k.reportModal&&k.reportModal.classList.add("hidden"),k.modalTimeInput&&(k.modalTimeInput.value=""),k.modalStatus&&(k.modalStatus.textContent=""),k.modalForceSubmit&&(k.modalForceSubmit.checked=!1)}let _l="";function vo(){_l="",k.authVCode&&(k.authVCode.textContent="取得中..."),k.authStatus&&(k.authStatus.textContent="",k.authStatus.classList.remove("text-error","text-success")),k.authModal&&k.authModal.classList.remove("hidden"),WC()}async function WC(){const n=await ib();n?(_l=n,k.authVCode&&(k.authVCode.textContent=n)):k.authStatus&&(k.authStatus.textContent="認証コードを取得できませんでした。ページを再読み込みしてください。",k.authStatus.classList.add("text-error"))}function qs(){k.authModal&&k.authModal.classList.add("hidden")}function zC(){document.querySelectorAll(".modal-content-base").forEach(t=>{t.querySelector(".ff-corner")||["tl","tr","bl","br"].forEach(r=>{const s=document.createElement("i");s.className=`ff-corner ${r}`,t.appendChild(s)})}),k.cancelReportBtn&&k.cancelReportBtn.addEventListener("click",xn);const n=document.getElementById("report-close");if(n&&n.addEventListener("click",xn),k.reportModal&&k.reportModal.addEventListener("click",t=>{t.target===k.reportModal&&xn()}),k.modalTimeInput){const t=k.modalTimeInput;t.setAttribute("lang","en"),t.setAttribute("inputmode","numeric"),t.setAttribute("autocomplete","off"),t.addEventListener("keydown",r=>{if(!(r.ctrlKey||r.metaKey||r.altKey)){if(r.isComposing||r.key==="Process"){r.preventDefault();return}r.key.length===1&&!/^[0-9]$/.test(r.key)&&r.preventDefault()}}),t.addEventListener("beforeinput",r=>{(r.inputType==="insertText"||r.inputType==="insertCompositionText")&&r.data&&/[^0-9]/.test(r.data)&&r.preventDefault()}),t.addEventListener("paste",r=>{var c;const s=((c=r.clipboardData)==null?void 0:c.getData("text"))||"";if(!s)return;const o=s.replace(/[０-９]/g,l=>String.fromCharCode(l.charCodeAt(0)-65248)).replace(/[／]/g,"-").replace(/[：]/g,":").trim().match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})[ T](\d{1,2}):(\d{2})/);if(o){r.preventDefault();const[l,h,f,p,m,_]=o,C=`${h}-${f.padStart(2,"0")}-${p.padStart(2,"0")}T${m.padStart(2,"0")}:${_.padStart(2,"0")}`;t.value=C}})}k.authCancelBtn&&k.authCancelBtn.addEventListener("click",qs);const e=document.getElementById("auth-close");e&&e.addEventListener("click",qs),k.authCopyCodeBtn&&k.authCopyCodeBtn.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(_l)}catch(r){Ie(r,"コードのコピー失敗",!1);return}const t=k.authCopyCodeBtn.textContent;k.authCopyCodeBtn.textContent="Done!",setTimeout(()=>{k.authCopyCodeBtn&&(k.authCopyCodeBtn.textContent=t)},2e3)}),k.authVerifyBtn&&k.authVerifyBtn.addEventListener("click",async()=>{if(!k.authLodestoneId||!k.authStatus||!k.authVerifyBtn)return;const t=k.authLodestoneId.value.trim(),r=fb(t);if(k.authStatus.classList.remove("text-error","text-success"),!r){k.authStatus.textContent="正しいロードストーンのIDまたはURLを入力してください。",k.authStatus.classList.add("text-error");return}k.authStatus.textContent="検証中...",k.authStatus.classList.add("text-success"),k.authVerifyBtn.disabled=!0;try{const s=await ab(r);if(k.authStatus.classList.remove("text-error","text-success"),s.success&&s.characterName)k.authStatus.textContent=`検証成功！ようこそ、${s.characterName}さん。`,k.authStatus.classList.add("text-success"),ai(r),ci(s.characterName),Mr(!0),setTimeout(()=>{qs(),k.authVerifyBtn&&(k.authVerifyBtn.disabled=!1)},1500);else{const i=s.error||"検証に失敗しました";k.authStatus.textContent=i,k.authStatus.classList.add("text-error"),console.error("認証失敗:",i),k.authVerifyBtn.disabled=!1}}catch(s){Ie(s,"認証プロセス異常"),k.authVerifyBtn.disabled=!1}}),document.addEventListener("keydown",t=>{t.key==="Escape"&&(k.reportModal&&!k.reportModal.classList.contains("hidden")&&xn(),k.authModal&&!k.authModal.classList.contains("hidden")&&qs())})}function KC(n){const e=Math.floor(n/10)%10;return e<=2?"S":e<=5?"A":"F"}const GC={apiKey:"AIzaSyBikwjGsjL_PVFhx3Vj-OeJCocKA_hQOgU",authDomain:"the-hunt-ifrit.firebaseapp.com",projectId:"the-hunt-ifrit",storageBucket:"the-hunt-ifrit.firebasestorage.app",messagingSenderId:"285578581189",appId:"1:285578581189:web:4d9826ee3f988a7519ccac"},yl=Ef(GC),wn=kv(yl),Bt=vS(yl);(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&(self.FIREBASE_APPCHECK_DEBUG_TOKEN=!0);const QC=AC(yl,{provider:new hl("6LeFtbYsAAAAAJETFxeUWd2IOe92slrZcYcZFHeT"),isTokenAutoRefreshEnabled:!0});async function cg(){return new Promise(n=>{const e=hA(Bt,t=>{t?(e(),n(t.uid)):iA(Bt).catch(r=>{console.error("Anonymous sign-in failed:",r),e(),n(null)})});setTimeout(()=>{e(),n(Bt.currentUser?Bt.currentUser.uid:null)},ve.AUTH_TIMEOUT)})}async function XC(n){try{const e=Bt.currentUser;if(!e||e.uid!==n)return null;const r=(await e.getIdTokenResult()).claims;if(r.verified===!0&&r.lid)return{lodestone_id:String(r.lid),character_name:r.cname?String(r.cname):""}}catch(e){Ie(e,"ユーザーデータ取得失敗",!1)}return null}function Io(n){let e=!1,t=0,r=null,s=null;const i=8,o=()=>{e||(s=n(()=>{t=0},c=>{if(s){try{s()}catch{}s=null}if(e)return;if(t++,t>i){Ie(c,"サーバー接続に失敗しました。ページを再読み込みしてください",!0);return}const l=(c==null?void 0:c.code)==="resource-exhausted"?6e4:1e3,h=Math.min(3e5,l*2**(t-1))*(.5+Math.random());r=setTimeout(o,h)}))};return o(),()=>{e=!0,clearTimeout(r),s&&s()}}function YC(n){const e=["s_latest","a_latest","f_latest"],t={},r=new Set,s=e.map(i=>Io((o,c)=>fo(lr(wn,"mob_status",i),l=>{o(),r.add(i);const h=l.data();h&&(t[i]=h),n(t,r.size===e.length)},c)));return()=>s.forEach(i=>i())}function JC(n){const e=lr(wn,"shared_data","memo");return Io((t,r)=>fo(e,s=>{t(),n(s.data()||{})},r))}function ZC(n){const e=lr(wn,"shared_data","maintenance");return Io((t,r)=>fo(e,s=>{t(),n(s.data()||null)},s=>{n(null),r(s)}))}function eb(n){const e={};return Io((t,r)=>{for(const s of Object.keys(e))delete e[s];return fo(Pv(wn,"mob_locations"),s=>{t(),s.docChanges().forEach(i=>{i.type==="removed"?delete e[i.doc.id]:e[i.doc.id]=tb(i.doc.data())}),n({...e})},r)})}function tb(n){const e={};for(const[t,r]of Object.entries(n))if(t.startsWith("points.")){const[,s,i]=t.split(".");e[s]||(e[s]={}),e[s][i]=r}else if(t==="points"&&typeof r=="object"&&r!==null)for(const[s,i]of Object.entries(r))e[s]||(e[s]={}),Object.assign(e[s],i);return e}function El(){const{isVerified:n,lodestoneId:e,userId:t,mobs:r}=G();return!n||!e||!t?null:{lodestoneId:e,userId:t,mobs:r}}const lg=async(n,e)=>{const t=El();if(!t)return{success:!1,error:"認証エラー"};const{lodestoneId:r,mobs:s}=t,i=s.find(p=>p.No===n);if(!i)return{success:!1,error:"Mobデータが見つかりません"};let o;e?(o=new Date(e),isNaN(o.getTime())&&(o=new Date(ke()))):o=new Date(ke());const c=k.modalStatus,l=k.modalForceSubmit,h=l?l.checked:!1,f=ke();if(o.getTime()>f+ve.REPORT_FUTURE_THRESHOLD)return c&&(c.textContent="現在時刻より10分以上未来の時刻は報告できません。",c.classList.add("text-error")),{success:!1,error:"現在時刻より10分以上未来の時刻は報告できません。"};if(!h&&i.last_kill_time){let p=G().maintenance;p&&p.maintenance&&(p=p.maintenance);const{minRepop:m}=uf(i,i.last_kill_time||0,p,f/1e3),C=m*1e3-ve.REPORT_EARLY_THRESHOLD;if(o.getTime()<C){const P=new Date(C).toLocaleTimeString("ja-JP",{hour:"2-digit",minute:"2-digit"});return c&&(c.textContent=`まだ湧き時間になっていません。
最短でも ${P} 以降である必要があります。
(強制送信する場合はチェックを入れてください)`,c.classList.add("text-error","whitespace-pre-wrap")),{success:!1,error:`最短でも ${P} 以降の時刻で報告してください。`}}}xn();try{const p=KC(i.No);let m="s_latest";p==="A"?m="a_latest":p==="F"&&(m="f_latest");const _=lr(wn,"mob_status",m),C=i.last_kill_time||0,R=C>0?ne.fromMillis(C*1e3):null,P={[n]:{last_kill_time:ne.fromDate(o),prev_kill_time:R,reporter_id:r}};return await bi(_,P,{merge:!0}),{success:!0}}catch(p){return Ie(p,"報告送信失敗"),{success:!1,error:p.message||"通信失敗",code:p.code||(p.message.includes("permission")?"permission-denied":"unknown")}}},nb=async(n,e)=>{const t=El();if(!t)return{success:!1,error:"認証エラー"};const{lodestoneId:r,mobs:s}=t;if(!s.find(c=>c.No===n))return{success:!1,error:"Mobデータエラー"};const o=e?e.replace(/[\r\n]/g,"").trim():"";if(o&&o.length>ve.MEMO_MAX_LENGTH)return{success:!1,error:"メモは30文字以内で入力してください"};try{const c=lr(wn,"shared_data","memo");if(!o)return await bi(c,{[n]:[]},{merge:!0}),{success:!0};const l={memo_text:o,created_at:ne.fromMillis(ke()),reporter_id:r};return await bi(c,{[n]:[l]},{merge:!0}),{success:!0}}catch(c){return Ie(c,"メモ保存失敗"),{success:!1,error:c.message||"通信または認証に失敗しました。"}}},rb=async(n,e,t,r)=>{const s=El();if(!s)return{success:!1};const{lodestoneId:i}=s;if(!e)return{success:!1};try{const o=n%10,c=lr(wn,"mob_locations",`${e}_${o}`),f={[`points.${t}.${r?"culled_at":"uncull_at"}`]:ne.fromMillis(ke()),[`points.${t}.reporter_id`]:i};return await bi(c,f,{merge:!0}),{success:!0}}catch(o){return Ie(o,"スポーン状態更新失敗",!1),{success:!1}}},sb=tf;async function ug(n,e={}){let t=Bt.currentUser;if(t||(await cg(),t=Bt.currentUser),!t)throw new Error("Firebase Auth user could not be initialized.");const[r,s]=await Promise.all([t.getIdToken(),CC(QC,!1).catch(o=>(console.warn("App Check token unavailable:",o),null))]),i={...e.headers,Authorization:`Bearer ${r}`};return s&&(i["X-Firebase-AppCheck"]=s.token),fetch(`${sb}${n}`,{...e,headers:i})}async function ib(){try{const n=await ug("code");if(!n.ok)return null;const e=await n.json();return typeof(e==null?void 0:e.code)=="string"?e.code:null}catch(n){return Ie(n,"認証コード取得失敗",!1),null}}const ob={invalid_id:"ロードストーンのIDが正しくありません。",unauthorized:"認証エラーが発生しました。ページを再読み込みして試してください。",forbidden:"アクセスが拒否されました。",region:"アクセスが拒否されました。日本国外からのアクセス、またはプロキシ利用は制限されています。",appcheck:"アプリの正当性を確認できませんでした。ページを再読み込みして試してください。",not_found:"キャラクターが見つかりませんでした。",code_not_found:"検証コードが自己紹介文に見つかりませんでした。保存から反映まで最大5分程度かかる場合があります。また、言語設定が日本語(JP)であることを確認してください。",rate_limited:"試行回数が多すぎます。しばらく待ってからやり直してください。",upstream:"ロードストーンに接続できませんでした。しばらくしてからやり直してください。",parse_failed:"ロードストーンのページを解析できませんでした。管理者に連絡してください。",claims_failed:"認証情報の登録に失敗しました。しばらくしてからやり直してください。",server_config:"サーバーの設定に問題があります。管理者に連絡してください。"};async function ab(n){try{const e=await ug("verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lodestoneId:n})});let t=null;try{t=await e.json()}catch{}if(e.ok&&(t!=null&&t.success)){const s=Bt.currentUser;if(!s)throw new Error("Firebase Auth user is missing.");return await s.getIdToken(!0),(await s.getIdTokenResult()).claims.verified!==!0?{success:!1,error:"認証情報の反映に失敗しました。ページを再読み込みして試してください。"}:{success:!0,characterName:t.characterName}}return{success:!1,error:ob[t==null?void 0:t.reason]||`認証に失敗しました。(${e.status})`}}catch(e){return Ie(e,"Lodestone認証失敗"),{success:!1,error:`認証に失敗しました。(${e.message||"Unknown Error"})`}}}const Ao={1:"新生",2:"蒼天",3:"紅蓮",4:"漆黒",5:"暁月",6:"黄金"},j={S:"S",A:"A",F:"F",ALL:"ALL",S_RANK:"S rank",A_RANK:"A rank",FATE:"FATE",FATE_FULL:"F.A.T.E."},cb="./json/mob_data.json",lb="./json/mob_locations.json",ub="./json/mob_aliases.json",hb="./json/maintenance.json";let oi=new Map;const ve={APP_LOAD_TIMEOUT:6e3,TIER_B_UPDATE_INTERVAL:6e4,TOAST_DURATION:4e3,CLICK_THRESHOLD:1e3,DEBOUNCE_DELAY:100,BREAKPOINT_PC:1024,NOTIFICATION_OFFSET_MS:12e4,MAINTENANCE_SHOW_BEFORE_MS:6048e5,MAINTENANCE_SHOW_AFTER_MS:3456e5,MAP_ZOOM_SCALE:2,AUTH_TIMEOUT:1e4,REPORT_FUTURE_THRESHOLD:6e5,REPORT_EARLY_THRESHOLD:3e5,MEMO_MAX_LENGTH:30,FIRESTORE_LOAD_TIMEOUT:8e3},wd={Maintenance:"停止",MaxOver:"超過",ConditionActive:"‼️",PopWindow:"残り",Next:{S:"次回",others:"残り"},NextCondition:"⏳",Unknown:"未定"},k={pcLeftList:document.getElementById("moblist-container"),pcRightDetail:document.getElementById("mobcard-detail"),reportModal:document.getElementById("report-modal"),reportForm:document.getElementById("report-form"),modalMobName:document.getElementById("modal-mob-name"),modalStatus:document.getElementById("modal-status"),modalTimeInput:document.getElementById("report-datetime"),modalForceSubmit:document.getElementById("report-force-submit"),authModal:document.getElementById("auth-modal"),authVCode:document.getElementById("auth-v-code"),authStatus:document.getElementById("auth-modal-status"),authLodestoneId:document.getElementById("auth-lodestone-id"),loadingOverlay:document.getElementById("loading-overlay"),appNav:document.getElementById("appnav"),manualModal:document.getElementById("manual-modal"),readmeContainer:document.getElementById("readme-container"),body:document.body,filterAccordion:document.getElementById("sidebar-filter-accordion"),cardTemplate:document.getElementById("mobcard-card-template"),globalMagnifier:document.getElementById("global-magnifier"),authCopyCodeBtn:document.getElementById("auth-copy-code"),authVerifyBtn:document.getElementById("auth-verify"),closeManualModalBtn:document.getElementById("close-manual-modal"),notificationToggle:document.getElementById("appnav-notification-toggle"),notifyPopup:document.querySelector(".js-notify-popup"),volumeSlider:document.getElementById("notify-volume-slider"),cancelReportBtn:document.getElementById("cancel-report"),authCancelBtn:document.getElementById("auth-cancel")};function db(n,e){const t=wd[n]||wd.Unknown;return typeof t=="object"?e==="S"?t.S:t.others:t}function hg(n,e=null){if(!n)return e;try{return JSON.parse(n)}catch{return e}}function fb(n){if(!n)return null;const e=n.trim(),t=e.match(/character\/(\d+)/),r=t?t[1]:e.match(/^\d+$/)?e:null;return!r||r.length>20?null:r}function Ie(n,e="エラーが発生しました",t=!0){const r=n.message||String(n);console.error(`[${e}]`,n),t&&window.dispatchEvent(new CustomEvent("appNotify",{detail:{message:`${e}: ${r}`,type:"error"}}))}const O={userId:localStorage.getItem("user_uuid")||null,lodestoneId:localStorage.getItem("lodestone_id")||null,characterName:localStorage.getItem("character_name")||null,isVerified:localStorage.getItem("is_verified")==="true",mobs:[],maintenance:null,initialLoadComplete:!1,filter:(()=>{const n=localStorage.getItem("huntFilterState"),e=hg(n,null),t=Array.from(new Set(Object.values(Ao))),r=[j.S,j.A,j.F];if(!e)return{rank:j.ALL,clickStep:2,areaSets:{S:new Set(t),A:new Set(t),F:new Set(t),ALL:new Set(t)},allRankSet:new Set(r)};const s=e.clickStep!==void 0?e.clickStep:2,i=e.areaSets,c=!i||(!i.S||i.S.length===0)&&(!i.A||i.A.length===0)&&(!i.F||i.F.length===0)?{S:new Set(t),A:new Set(t),F:new Set(t),ALL:new Set(t)}:{S:new Set(Array.isArray(i==null?void 0:i.S)?i.S:t),A:new Set(Array.isArray(i==null?void 0:i.A)?i.A:t),F:new Set(Array.isArray(i==null?void 0:i.F)?i.F:t),ALL:new Set(Array.isArray(i==null?void 0:i.ALL)?i.ALL:t)},l=new Set(Array.isArray(e.allRankSet)&&e.allRankSet.length>0?e.allRankSet:r);return{rank:e.rank||j.ALL,clickStep:s,areaSets:c,allRankSet:l}})(),openMobCardNo:null,notificationEnabled:localStorage.getItem("huntNotificationEnabled")==="true",notificationVolume:parseInt(localStorage.getItem("huntNotificationVolume")??"80",10),pendingStatusMap:null,pendingMaintenanceData:null,pendingLocationsMap:null,pendingMemoData:null,_filterVersion:0,sMobMap:new Map,mobsMap:new Map,hasUnreadTelop:!1,mobLocations:{}};function G(){return O}function vd(n){O.userId=n,n?localStorage.setItem("user_uuid",n):localStorage.removeItem("user_uuid")}function ai(n){O.lodestoneId=n,n?localStorage.setItem("lodestone_id",n):localStorage.removeItem("lodestone_id")}function ci(n){O.characterName=n,n?localStorage.setItem("character_name",n):localStorage.removeItem("character_name"),window.dispatchEvent(new CustomEvent("characterNameSet"))}function Mr(n){O.isVerified=n,localStorage.setItem("is_verified",n?"true":"false")}function pb(n){O.mobs=n,O.mobsMap.clear(),n.forEach(e=>O.mobsMap.set(String(e.No),e)),mb()}function mb(){O.sMobMap.clear(),O.mobs.forEach(n=>{if(n.rank==="S"){const e=n.No%10;O.sMobMap.set(`${n.area}_${e}`,n)}})}function Fi(n){O.filter={...O.filter,...n},O._filterVersion++;const e={...O.filter,areaSets:Object.keys(O.filter.areaSets).reduce((t,r)=>{const s=O.filter.areaSets[r];return t[r]=s instanceof Set?Array.from(s):s,t},{}),allRankSet:Array.from(O.filter.allRankSet||[])};localStorage.setItem("huntFilterState",JSON.stringify(e)),window.dispatchEvent(new CustomEvent("filterChanged"))}function er(n){O.openMobCardNo=n}function gb(n){O.notificationEnabled=n,localStorage.setItem("huntNotificationEnabled",n?"true":"false"),window.dispatchEvent(new CustomEvent("notificationSettingChanged",{detail:{enabled:n}}))}function _b(n){O.notificationVolume=Math.max(0,Math.min(100,n)),localStorage.setItem("huntNotificationVolume",String(O.notificationVolume))}const dg="huntLastSeenTelopMessage";function qr(n){const e=n||"";if(e.trim()===""){O.hasUnreadTelop=!1;return}const t=localStorage.getItem(dg)||"";O.hasUnreadTelop=e!==t}function yb(){const n=O.maintenance&&O.maintenance.message?O.maintenance.message:"";localStorage.setItem(dg,n),O.hasUnreadTelop=!1,window.dispatchEvent(new CustomEvent("maintenanceUpdated",{detail:{maintenance:O.maintenance}}))}const an=new Map;function Bi(n,e){an.has(n)&&(clearTimeout(an.get(n)),an.delete(n));const t=e.nextBoundarySec;if(!t||t===1/0)return;const r=ke()/1e3,s=(t-r)*1e3;if(s<=0||s>7*24*3600*1e3)return;const i=setTimeout(()=>{an.delete(n);const o=O.mobsMap.get(String(n));o&&fg(o,O.maintenance,{forceRecalc:!0})},s);an.set(n,i)}function fg(n,e,t={}){try{n.repopInfo=Kr(n,e,t),Bi(n.No,n.repopInfo),window.dispatchEvent(new CustomEvent("mobUpdated",{detail:{mobNo:n.No,mob:n}}))}catch(r){Ie(r,`時間計算失敗 (Mob ${n.No})`,!1)}}const Id=new Map,Eb=15e3;function Tb(n,e){const t=n.repopInfo;if(!t||t.status==="Maintenance"||t.status==="MaxOver")return;const r=t.nextBoundarySec||t.maxRepop||0;if(!r||r>e)return;const s=Date.now();s-(Id.get(n.No)||0)<Eb||(Id.set(n.No,s),fg(n,O.maintenance,{forceRecalc:!0}))}function wb(n,e){return Object.entries(n.mobs).map(([t,r])=>{const s=r.a,i=e==null?void 0:e[s],o={...r,No:parseInt(t,10),rank:r.r,name:r.n,area:s,repopSeconds:r.min,maxRepopSeconds:r.max,condition:r.cond||"",Expansion:Ao[Math.floor(parseInt(t,10)/1e4)]||"Unknown",ExpansionId:Math.floor(parseInt(t,10)/1e4),mapImage:(i==null?void 0:i.mapImage)||"",locations:(i==null?void 0:i.locations)||[],last_kill_time:0,prev_kill_time:0,spawn_cull_status:{},memo_text:"",memo_updated_at:0};return delete o.r,delete o.n,delete o.a,delete o.min,delete o.max,delete o.cond,o})}async function _a(){var n;try{const e=await fetch(hb);if(!e.ok)throw new Error("Maintenance data failed to load.");const t=await e.json();return O.maintenance=t&&t.maintenance?t.maintenance:t,qr((n=O.maintenance)==null?void 0:n.message),O.maintenance}catch(e){return Ie(e,"メンテ情報読み込み失敗",!1),null}}async function vb(){try{const[n,e,t]=await Promise.all([fetch(cb),fetch(lb).catch(()=>null),fetch(ub).catch(()=>null)]);if(!n.ok)throw new Error("Mob data failed to load.");const r=await n.json();let s=null;if(e&&e.ok?s=await e.json():Ie(new Error("Location data failed to load."),"位置データ読み込み失敗",!1),t&&t.ok)try{const o=await t.json();oi=new Map(Object.entries(o).filter(([c])=>!c.startsWith("_")).map(([c,l])=>[c,l]))}catch{}const i=wb(r,s);pb(i),s&&window.dispatchEvent(new CustomEvent("locationDataReady")),O.mobs.length>0&&Ib()}catch(n){Ie(n,"基礎データ読み込み失敗"),console.error("データの読み込みに失敗しました。"),window.dispatchEvent(new CustomEvent("criticalDataLoadError",{detail:{message:`基礎データの読み込みに失敗しました。
アプリをファイルから直接開いている場合は、VS CodeのLive Serverなどを使って開いてください。`}}))}}const Se={status:!1,location:!1,memo:!1,maintenance:!1};let tc=!1,nc=!1,zn=null,Sn=[];function Ib(){const n=O.mobs;if(tc&&(O.pendingMaintenanceData&&(O.maintenance=O.pendingMaintenanceData,qr(O.pendingMaintenanceData.message)),Se.maintenance=!0,tc=!1),O.pendingStatusMap){const e=new Map;Object.values(O.pendingStatusMap).forEach(t=>{Object.entries(t).forEach(([r,s])=>{var o,c;const i=parseInt(r,10);e.set(i,{last_kill_time:((o=s.last_kill_time)==null?void 0:o.seconds)||0,prev_kill_time:((c=s.prev_kill_time)==null?void 0:c.seconds)||0})})}),n.forEach(t=>{const r=e.get(t.No);r&&(t.last_kill_time=r.last_kill_time,t.prev_kill_time=r.prev_kill_time)}),nc&&(Se.status=!0,nc=!1),O.pendingStatusMap=null}if(O.pendingLocationsMap&&(O.mobLocations=O.pendingLocationsMap,n.forEach(e=>{const t=e.No%10,r=`${e.area}_${t}`,s=O.pendingLocationsMap[r];e.spawn_cull_status=s||{}}),Se.location=!0,O.pendingLocationsMap=null),O.pendingMemoData){const e=O.pendingMemoData;n.forEach(t=>{var i;const s=(e[t.No]||[])[0];s?(t.memo_text=s.memo_text,t.memo_updated_at=((i=s.created_at)==null?void 0:i.seconds)||0):t.memo_text=""}),Se.memo=!0,O.pendingMemoData=null}Dn()}function Dn(){if(!(O.mobs.length===0||O.initialLoadComplete)&&Se.status&&Se.maintenance){O.initialLoadComplete=!0,zn&&(clearTimeout(zn),zn=null);const n=O.mobs,e=O.maintenance;n.forEach(t=>{t.repopInfo=Kr(t,e),Bi(t.No,t.repopInfo)}),window.dispatchEvent(new CustomEvent("initialDataLoaded"))}}const Ad=new Map;function Ab(n){var t,r;let e="";for(const s in n){const i=n[s];e+=`${s}:${((t=i==null?void 0:i.culled_at)==null?void 0:t.seconds)||0},${((r=i==null?void 0:i.uncull_at)==null?void 0:r.seconds)||0},${(i==null?void 0:i.reporter_id)||""};`}return e}function pg(n={}){const{resume:e=!1}=n;Sn.forEach(o=>o&&o()),Sn=[],e||(an.forEach(o=>clearTimeout(o)),an.clear(),O.initialLoadComplete=!1,Se.status=!1,Se.location=!1,Se.memo=!1,Se.maintenance=!1,zn&&clearTimeout(zn),zn=setTimeout(()=>{O.initialLoadComplete||(console.warn("Firestore initial load timed out. Forcing completion with available data."),Se.status||(Se.status=!0),Se.maintenance||(Se.maintenance=!0,O.maintenance||_a().then(o=>{o&&(O.maintenance=o)})),Dn())},ve.FIRESTORE_LOAD_TIMEOUT));const t=YC((o,c)=>{if(O.mobs.length===0){O.pendingStatusMap=o,nc=c;return}const l=O.mobsMap;let h=!1;const f=new Set;Object.values(o).forEach(p=>{Object.entries(p).forEach(([m,_])=>{var N,D;const C=l.get(m);if(!C)return;const R=((N=_.last_kill_time)==null?void 0:N.seconds)||0,P=((D=_.prev_kill_time)==null?void 0:D.seconds)||0;(C.last_kill_time!==R||C.prev_kill_time!==P)&&(C.last_kill_time=R,C.prev_kill_time=P,O.initialLoadComplete&&(C.repopInfo=Kr(C,O.maintenance,{forceRecalc:!0}),Bi(C.No,C.repopInfo)),h=!0,f.add(parseInt(m,10)))})}),O.initialLoadComplete||c&&(Se.status=!0,Dn()),h&&O.initialLoadComplete&&(window.dispatchEvent(new CustomEvent("mobsBatchUpdated",{detail:{mobNos:Array.from(f),updateType:"status"}})),window.dispatchEvent(new CustomEvent("mobsUpdated")))});Sn.push(t);const r=eb(o=>{if(O.mobs.length===0){O.pendingLocationsMap=o;return}O.mobLocations=o;const c=[],l=new Set;for(const f of Object.keys(o)){const p=Ab(o[f]);Ad.get(f)!==p&&(Ad.set(f,p),l.add(f))}const h=new Set(Object.keys(o).map(f=>f.split("_")[0]));O.mobs.forEach(f=>{if(h.has(f.area)){const p=f.No%10,m=`${f.area}_${p}`,_=o[m];_&&(f.spawn_cull_status=_,O.initialLoadComplete&&l.has(m)&&c.push(f.No))}}),O.initialLoadComplete?l.size>0&&(c.length>0&&window.dispatchEvent(new CustomEvent("mobsBatchUpdated",{detail:{mobNos:c,updateType:"location"}})),window.dispatchEvent(new CustomEvent("locationsUpdated",{detail:{locationsMap:o}}))):(Se.location=!0,Dn())});Sn.push(r);const s=JC(o=>{if(O.mobs.length===0){O.pendingMemoData=o;return}const c=Object.keys(o),l=[];c.forEach(h=>{var R;const f=O.mobsMap.get(h);if(!f)return;const p=parseInt(h,10),_=(o[h]||[])[0],C=f.memo_text;_?(f.memo_text=_.memo_text,f.memo_updated_at=((R=_.created_at)==null?void 0:R.seconds)||0):(f.memo_text="",f.memo_updated_at=0),O.initialLoadComplete&&C!==f.memo_text&&l.push(p)}),O.initialLoadComplete?(l.length>0&&window.dispatchEvent(new CustomEvent("mobsBatchUpdated",{detail:{mobNos:l,updateType:"memo"}})),window.dispatchEvent(new CustomEvent("mobsUpdated"))):(Se.memo=!0,Dn())});Sn.push(s);const i=ZC(async o=>{const c=o&&o.maintenance?o.maintenance:o;if(O.mobs.length===0){if(tc=!0,O.pendingMaintenanceData=c,!c){const l=await _a();l&&(O.pendingMaintenanceData=l)}return}if(O.initialLoadComplete){if(!c)return;O.maintenance=c,qr(c.message),O.mobs.forEach(h=>{h.repopInfo=Kr(h,c),Bi(h.No,h.repopInfo)}),window.dispatchEvent(new CustomEvent("filterChanged")),window.dispatchEvent(new CustomEvent("mobsUpdated")),window.dispatchEvent(new CustomEvent("maintenanceUpdated"))}else{if(c)O.maintenance=c,qr(c.message);else{const l=await _a();l&&(O.maintenance=l,qr(l.message))}Se.maintenance=!0,Dn()}});Sn.push(i)}let Sd=null,Cd=0;function Sb(){var e;const n=(e=G().maintenance)==null?void 0:e.serverUp;return n!==Sd&&(Sd=n,Cd=n?new Date(n).getTime():0),Cd}function Tl(n,e,t=null){var R,P;const r=G();if(t||(t=r.mobsMap.get(String(e))||null),!t)return!1;const s=t.No%10,i=r.sMobMap.get(`${t.area}_${s}`),o=i?i.last_kill_time||0:t.last_kill_time||0,c=Sb(),l=n!=null&&n.culled_at&&typeof n.culled_at.toMillis=="function"?n.culled_at.toMillis():(R=n==null?void 0:n.culled_at)!=null&&R.seconds?(n==null?void 0:n.culled_at).seconds*1e3:0,h=n!=null&&n.uncull_at&&typeof n.uncull_at.toMillis=="function"?n.uncull_at.toMillis():(P=n==null?void 0:n.uncull_at)!=null&&P.seconds?(n==null?void 0:n.uncull_at).seconds*1e3:0,f=typeof o=="number"?o*1e3:0,p=l>c?l:0,m=h>c?h:0;if(p===0&&m===0)return!1;const _=p>f,C=m>f;return _&&(!C||p>=m)?!0:(C&&(!_||m>=p),!1)}const Cb=10*60*1e3;let Ws=0;document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){Ws=Date.now();return}if(!Ws)return;const n=Date.now()-Ws;Ws=0,!(n<Cb)&&O.mobs.length!==0&&pg({resume:!0})});const bb=`<!-- markdownlint-disable MD041 -->
本サイトは『FINAL FANTASY XIV』のコンテンツ「モブハント」の報告・情報共有を行うためのツールです。
ユーザー間でのリアルタイムな情報共有により、効率的な探索を支援することを目的としています。

---

## 💮 キャラクター連携の必要性

本サイトでは、不適切な投稿を抑制し、情報の信頼性を担保するために「**Lodestone認証**」を必須としています。

- **情報の信頼性**: 報告者の識別を可能にすることで、データの正確性を維持します。
- **コミュニティの保護**: 悪意のあるユーザーによるデータの改ざんや荒らし行為を防止します。

※連携手順は、「**ユーザー認証フォーム**」の案内に従ってください。
※討伐報告やマップ座標報告をする初回に認証フォームが表示されます。1度認証を行えば、次回から表示されません。
※サーバーで管理されているのは、キャラクターID（LodestoneのURL末尾の数字）のみです。**キャラクター名やパスワードなどは管理していません。**

---

## 🧭 アプリナビ：主要機能と通知

画面のアイコンより、各パネルの表示・操作が可能です。

- **📊(RANK)**  
  モブのランク（S/A/F）や拡張パッケージ別のフィルタリングを行います。  
  1度目でランク間を切り替え、同ランクボタンを2度押すと拡張ボタンが表示されます。再度押すとボタンを閉じます。  
  初期状態はすべてのモブが「**ON**」になっています。不要なものはOFFにしてください。  
  パソコンでは独立した窓として開き、見出し部分をドラッグして移動できます（ダブルクリックで初期位置に戻ります）。他のパネルを開いたままでも操作できます。  
  スマホでは、開くとモブカードは自動で閉じます。
- **🔍(検索)**  
  モブ名で絞り込みます。ひらがなで入力してもカタカナの名前にヒットし、略称でも検索できます。  
  検索中はアイコンに赤い点が付きます。モブカードを開くと、検索の入力はクリアされます（パソコンでは窓は開いたままです）。  
  パソコンでは、RANKと同じく独立した窓として開き、ドラッグで移動できます。
- **📢(告知)**  
  管理者からのお知らせを表示します。未読があるときはアイコンに赤い点が付きます。
- **🛠️(メンテ)**  
  FF14内のサーバーメンテナンス予定日時をお知らせします。  
  メンテナンスの開始前から終了後しばらくの間、日時を表示し続け、その間はアイコンに赤い点が付きます。
- **⚠️(エラー)**  
  システムエラーの詳細を確認できます。
- **🔔(通知)**  
  音声通知やブラウザ通知の有効・無効を切り替えます。

  - **音量**: 🔔をONにすると音量バーが開きます。長押しでも開閉できます。
  - **タイミング**: 出現条件合致の「2分前」および「開始直後」。
  - **環境**: パソコン（デスクトップ通知）、スマホ（ブラウザ起動中のリンクシェル音）。

---

## 📑 モブリスト：各表記と進行度

各項目には、現在の出現状況が表示されます。

- **時間とステータス表示**
  - **Cooldown**: 最短POP時刻までの残り時間
  - **Open**: POP最大時刻までの残り時間
  - **Over**: POP最大時刻を過ぎてからの経過時間
  - **経過％**: リポップの進行度
- **特殊な出現条件のSモブ**  
  - **🔜 (次回まで)**: 次の出現条件(天候・月齢・ETなど)を満たすまでの残り時間。
  - **‼️ (条件合致中)**: 出現条件を満たしており、**現在出現する可能性がある状態**です。条件が続く残り時間が表示されます（行が白く光ります）。
- **REPORTボタン (⚔)**  
  討伐報告用のボタンです。認証済みのユーザーのみ操作できます。
- **プログレスバー(%)**  
  最短時刻を過ぎるとバーが伸び始め、最大時刻に向かって進行します。
- **座標番号**  
  未確認の候補地の数が「@3」のように表示されます。  
  候補地が1か所に絞られると、「📍14」のように地点番号が表示されます。

---

## 🪪 モブカード：情報の補足と座標埋め

モブリストを選択すると表示される詳細パネル（モブカード）の機能です。

- **共有メモ (memo)**  
  モブごとに最大30文字まで投稿でき、全ユーザーに即時共有されます。
- **出現候補地の調査（座標埋め）**  
  Sモブの出現候補地を調べた結果を、記録して共有できます。  
  **操作方法**  
  - **パソコン**: マップ上のスポーン地点を**左クリック1回**でチェックを切り替えます（**右クリック**で拡大鏡が使えます）。  
  - **スマホ**: スポーン地点を**1秒以内に2回タップ（ダブルタップ）**してチェックを切り替えます。  
  ※パソコン（マウスホバー）やスマホ（1タップ）で、地点番号と状態を確認できます。  
  　自分が埋めた記録は **(自分済)**、他ユーザーの記録は **(済)**、残り1か所に絞られた地点は **(確)** と表示されます。  
  　※サーバー上の情報を共有しているため、他ユーザーの操作で内容が更新されることがあります。

---

## 🕒 討伐報告のルールと仕様

REPORT(⚔)から討伐を報告できます。サーバー時刻に同期しているため、端末の時計がずれていても正確な時刻で管理されます。

[**報告の方法**]  

- **Aランク**  
  サーバー現在時刻で**即時報告**されます。
- **S/Fランク**  
  報告フォームが開きます。正確な討伐時刻を入力してください（初期値はサーバー現在時刻）。  
  
[**報告の制限と修正**]  

- **時間の整合性**  
  最短日時より**5分以上早い**、または現在時刻より**10分以上未来の**時刻は通常報告できません。
- **修正**  
  誤った報告を修正する場合は、報告フォームを開き、正しい日時を入力して「**修正する**」に**チェック**を入れて送信してください。

---

最終更新: 2026-12-01

© SQUARE ENIX
`;let bd=!1;const Rd=async()=>{const n=k.manualModal,e=k.readmeContainer;if(!(!n||!e)&&(n.classList.remove("hidden"),n.classList.add("flex"),document.body.classList.add("overflow-hidden"),!bd))try{const t=bb;if(typeof marked<"u"&&typeof DOMPurify<"u"){marked.setOptions({breaks:!0,gfm:!0});const r=marked.parse(t);e.innerHTML=DOMPurify.sanitize(r)}else e.textContent=t;bd=!0}catch(t){console.error(t);const r=Zt("ui-message-template");r&&(r.className="u-text-red-400 u-text-center",r.textContent="マニュアルの読み込みに失敗しました。",e.innerHTML="",e.appendChild(r))}},Ui=()=>{const n=document.getElementById("manual-modal");n&&(n.classList.add("hidden"),n.classList.remove("flex"),document.body.classList.remove("overflow-hidden"))};document.addEventListener("DOMContentLoaded",()=>{const n=k.manualModal,e=k.closeManualModalBtn,t=()=>{Ui(),document.querySelector(".appnav-btn[data-nav-id='manual'].appnav-active")&&qe("home")};e==null||e.addEventListener("click",t),n==null||n.addEventListener("click",r=>{const s=r.target;(s===n||s.classList.contains("app-backdrop"))&&t()}),document.addEventListener("keydown",r=>{r.key==="Escape"&&n&&!n.classList.contains("hidden")&&t()})});const Rb="./sound/01 FFXIV_Linkshell_Transmission.mp3";let Ge=null,rc=null,$i=!1;const ft=new Set;let be=null;window.errorLog=window.errorLog||[];const Pb=50,So=new Set(["telop","maintenance","error"]),ge=window.matchMedia("(min-width: 900px)");let nt=null,Pd=!1,kd=!1,Ue=!1,He=!1,tr="";function sc(n){return n.trim().replace(/[\u3041-\u3096]/g,e=>String.fromCharCode(e.charCodeAt(0)+96)).toLowerCase()}function Co(){var n;return document.getElementById("appnav-panel")||((n=k.appNav)==null?void 0:n.querySelector(".appnav-panel"))}function bo(){return document.getElementById("appnav-rank-panel")}function mg(){return document.getElementById("appnav-search-panel")}function ic(n,e){if(!n||n.dataset.chromeAttached==="1")return;n.dataset.chromeAttached="1",["tl","tr","bl","br"].forEach(r=>{const s=document.createElement("i");s.className=`ff-corner ${r}`,n.appendChild(s)});const t=document.createElement("button");t.type="button",t.className="appnav-popup-close",t.setAttribute("aria-label","閉じる"),t.textContent="✕",t.addEventListener("click",e),n.appendChild(t)}function gg(n){const e=n.getBoundingClientRect();return{x:Math.round((window.innerWidth-e.width)/2),y:Math.round(window.innerHeight-e.height-58)}}function oc(n,e,t,r){const s=r||t.getBoundingClientRect(),i=8,o=Math.max(i,window.innerWidth-s.width-i),c=Math.max(i,window.innerHeight-s.height-i);return{x:Math.min(Math.max(i,Math.round(n)),o),y:Math.min(Math.max(i,Math.round(e)),c)}}function nr(n,e="rankWindowPos"){if(!n.classList.contains("is-floating"))return;const r=Il()[e],s=r&&typeof r.x=="number"&&typeof r.y=="number"?r:gg(n),i=oc(s.x,s.y,n);n.style.left=`${i.x}px`,n.style.top=`${i.y}px`}function wl(){var s,i;const n=bo();if(!n)return;const e=Ue&&ge.matches,t=Ue&&!ge.matches;n.classList.toggle("expanded",Ue),n.classList.toggle("is-floating",e),n.classList.toggle("is-docked",t),e?(nr(n,"rankWindowPos"),requestAnimationFrame(()=>nr(n,"rankWindowPos"))):(n.style.left="",n.style.top="");const r=document.getElementById("sidebar-panel-rank");r==null||r.classList.toggle("hidden",!Ue),Ue&&Po(),t?((s=k.appNav)==null||s.classList.add("expanded"),k.body.classList.add("sidebar-expanded")):(!be||So.has(be))&&((i=k.appNav)==null||i.classList.remove("expanded"),k.body.classList.remove("sidebar-expanded"))}function _g(){ge.matches||G().openMobCardNo!==null&&(er(null),Qi())}function yg(){Ue=!0,ht("rankOpen",!0),_g(),wl(),qe(be||"home")}function Hi(){Ue=!1,ht("rankOpen",!1),wl(),qe(be||"home")}function Eg(n,e,t){e.addEventListener("pointerdown",s=>{if(s.button!==0||!n.classList.contains("is-floating")||s.target.closest(".appnav-popup-close"))return;s.preventDefault();const i=n.getBoundingClientRect(),o={width:i.width,height:i.height},c=s.clientX-i.left,l=s.clientY-i.top;n.classList.add("is-dragging");let h=s.clientX,f=s.clientY,p=0;const m=()=>{const R=oc(h-c,f-l,n,o);return n.style.left=`${R.x}px`,n.style.top=`${R.y}px`,R},_=R=>{h=R.clientX,f=R.clientY,!p&&(p=requestAnimationFrame(()=>{p=0,m()}))},C=()=>{window.removeEventListener("pointermove",_),window.removeEventListener("pointerup",C),window.removeEventListener("pointercancel",C),p&&(cancelAnimationFrame(p),p=0);const R=m();n.classList.remove("is-dragging"),ht(t,{x:R.x,y:R.y})};window.addEventListener("pointermove",_),window.addEventListener("pointerup",C),window.addEventListener("pointercancel",C)}),e.addEventListener("dblclick",()=>{if(!n.classList.contains("is-floating"))return;ht(t,null);const s=gg(n),i=oc(s.x,s.y,n);n.style.left=`${i.x}px`,n.style.top=`${i.y}px`});let r=0;window.addEventListener("resize",()=>{r||!n.classList.contains("is-floating")||(r=requestAnimationFrame(()=>{r=0,n.classList.contains("is-floating")&&nr(n,t)}))},{passive:!0})}function kb(){if(Pd)return;const n=bo(),e=document.querySelector("#sidebar-panel-rank .appnav-section-header");!n||!e||(Pd=!0,Eg(n,e,"rankWindowPos"),ge.addEventListener("change",()=>{Ue&&(!ge.matches&&be&&We(),wl())}))}function Ro(){var s,i;const n=mg();if(!n)return;const e=He&&ge.matches,t=He&&!ge.matches;n.classList.toggle("expanded",He),n.classList.toggle("is-floating",e),n.classList.toggle("is-docked",t),e?(nr(n,"searchWindowPos"),requestAnimationFrame(()=>nr(n,"searchWindowPos"))):(n.style.left="",n.style.top="");const r=document.getElementById("sidebar-panel-search");r==null||r.classList.toggle("hidden",!He),t?((s=k.appNav)==null||s.classList.add("expanded"),k.body.classList.add("sidebar-expanded")):(!be||So.has(be))&&((i=k.appNav)==null||i.classList.remove("expanded"),k.body.classList.remove("sidebar-expanded"))}function Nb(){He=!0,ge.matches&&ht("searchOpen",!0),_g(),Ro(),qe(be||"home")}function rs(){He=!1,ge.matches&&ht("searchOpen",!1),Ro(),qe(be||"home")}function Mb(){Lb(),ge.matches||rs()}function Lb(){const n=tr!=="";tr="";const e=document.getElementById("sidebar-search-input"),t=document.getElementById("sidebar-search-clear"),r=document.querySelectorAll('.appnav-btn[data-nav-id="search"]');e&&(e.value=""),t==null||t.classList.add("hidden"),r.forEach(s=>s.classList.remove("has-alert")),n&&window.dispatchEvent(new CustomEvent("filterChanged"))}function Db(){if(kd)return;const n=mg(),e=document.querySelector("#sidebar-panel-search .appnav-section-header");!n||!e||(kd=!0,ic(n,rs),Eg(n,e,"searchWindowPos"),ge.addEventListener("change",()=>{He&&(!ge.matches&&be&&We(),Ro())}))}function Ob(){const n=Co(),e=bo();!n||nt||(nt=document.createElement("div"),nt.className="appnav-backdrop",nt.addEventListener("click",We),nt.addEventListener("wheel",t=>t.preventDefault(),{passive:!1}),document.body.appendChild(nt),ic(n,We),ic(e,Hi),document.addEventListener("keydown",t=>{t.key==="Escape"&&be&&So.has(be)&&We()}))}function Tg(n){const e=k.appNav,t=Co(),r=!!n&&So.has(n);t==null||t.classList.toggle("is-popup",r),t==null||t.classList.toggle("is-docked",!!n&&!r),t&&(r?(t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true")):(t.removeAttribute("role"),t.removeAttribute("aria-modal"))),nt==null||nt.classList.toggle("is-open",r),r&&k.body.classList.remove("sidebar-expanded"),Array.from(document.body.children).forEach(s=>{s===nt||s.tagName==="SCRIPT"||e&&s.contains(e)||s.toggleAttribute("inert",r)})}let hn=null;async function Vb(){try{Ge=new AudioContext,hn=Ge.createGain(),hn.gain.value=G().notificationVolume/100,hn.connect(Ge.destination);const e=await(await fetch(Rb)).arrayBuffer();rc=await Ge.decodeAudioData(e)}catch(n){Ie(n,"通知音の読み込み失敗",!1)}}function Nd(){return Ge&&Ge.state==="suspended"?Ge.resume().then(()=>{$i=Ge.state==="running"}).catch(n=>{Ie(n,"音声の有効化失敗",!1)}):($i=!0,Promise.resolve())}function Md(){var n;(n=k.notifyPopup)==null||n.classList.add("is-open")}function Fn(){var n;(n=k.notifyPopup)==null||n.classList.remove("is-open")}function xb(){Vb();const n=k.notificationToggle;if(!n)return;const e=k.notifyPopup,t=k.volumeSlider,r=G().notificationEnabled;n.checked=r;const s=n.closest(".appnav-btn");s&&s.classList.toggle("is-disabled",!r);const i=G().notificationVolume;if(t){t.value=String(i);const m=e==null?void 0:e.querySelector(".js-volume-value");m&&(m.textContent=String(i))}const o=()=>{Nd().then(()=>{$i&&(document.removeEventListener("click",o),document.removeEventListener("touchend",o))})};document.addEventListener("click",o),document.addEventListener("touchend",o),window.addEventListener("notificationSettingChanged",m=>{const _=m.detail;_&&typeof _.enabled=="boolean"&&(n.checked=_.enabled,s&&s.classList.toggle("is-disabled",!_.enabled))}),n.addEventListener("change",()=>{const m=n.checked;if(s&&s.classList.toggle("is-disabled",!m),gb(m),m){Fb();const _=Nd();Md(),_.then(()=>ac())}else Fn()});let c=null,l=!1;const h=()=>{l=!1,c=setTimeout(()=>{l=!0,G().notificationEnabled&&(e!=null&&e.classList.contains("is-open")?Fn():Md())},500)},f=()=>{c&&(clearTimeout(c),c=null)};s==null||s.addEventListener("touchstart",h,{passive:!0}),s==null||s.addEventListener("touchend",f),s==null||s.addEventListener("touchmove",f),s==null||s.addEventListener("mousedown",h),s==null||s.addEventListener("mouseup",f),s==null||s.addEventListener("mouseleave",f),s==null||s.addEventListener("click",m=>{if(e!=null&&e.classList.contains("is-open")&&G().notificationEnabled){m.preventDefault(),m.stopPropagation(),l=!1;return}l&&(m.preventDefault(),m.stopPropagation(),l=!1)}),t==null||t.addEventListener("input",()=>{const m=parseInt(t.value,10),_=e==null?void 0:e.querySelector(".js-volume-value");_&&(_.textContent=String(m)),_b(m),hn&&(hn.gain.value=m/100)}),t==null||t.addEventListener("change",()=>{ac()});const p=m=>{if(!(e!=null&&e.classList.contains("is-open")))return;const _=m.target;_&&(e.contains(_)||s&&s.contains(_)||Fn())};document.addEventListener("pointerdown",p,{capture:!0,passive:!0}),document.addEventListener("click",p,{capture:!0,passive:!0}),window.addEventListener("scroll",()=>{e!=null&&e.classList.contains("is-open")&&Fn()},{passive:!0})}async function Fb(){"Notification"in window&&Notification.permission!=="granted"&&Notification.permission!=="denied"&&await Notification.requestPermission()}function ac(){if(!Ge||!rc||!hn||!$i)return;const n=()=>{const e=Ge.createBufferSource();e.buffer=rc,e.connect(hn),e.start(0)};Ge.state==="suspended"?Ge.resume().then(n).catch(e=>{Ie(e,"通知音の再生失敗",!1)}):n()}async function Bb(n,e){if(!G().notificationEnabled||!("Notification"in window)||Notification.permission!=="granted")return;const t={body:e,icon:"./icon/The_Hunt.png"};try{"serviceWorker"in navigator&&navigator.serviceWorker.controller?await(await navigator.serviceWorker.ready).showNotification(n,t):new Notification(n,t)}catch(r){Ie(r,"システム通知の表示失敗",!1)}}const ya=new Map,Ub=10*60*1e3,$b=30;function Ld(n,e,t){if(t>Ub||ya.has(e)||ft.has(e))return;const r=setTimeout(()=>{ya.delete(e);const s=G().mobsMap.get(String(n));s&&ji(s)},t+$b);ya.set(e,r)}function Dd(n,e){const t=e==="before"?"まもなく（2分前）":"時間なう！";window.innerWidth>=1024?Bb(`【POP info】 ${n.name}`,t):ac()}function ji(n){if(!G().notificationEnabled)return;const t=n.repopInfo;if(!t||!t.nextConditionSpawnDate||!t.conditionWindowEnd)return;const r=ke(),s=t.nextConditionSpawnDate.getTime(),i=t.conditionWindowEnd.getTime(),o=s-ve.NOTIFICATION_OFFSET_MS,c=`${n.No}-${s}`,l=`${c}-before`,h=`${c}-at`;r>=o&&r<s&&!ft.has(l)&&(Dd(n,"before"),ft.add(l)),r>=s&&r<=i&&!ft.has(h)&&(Dd(n,"at"),ft.add(h)),r>i&&(ft.has(l)&&ft.delete(l),ft.has(h)&&ft.delete(h)),r<o&&Ld(n.No,l,o-r),r<s&&Ld(n.No,h,s-r)}function vl(n){return n===j.S_RANK||n===j.S?j.S:n===j.A_RANK||n===j.A?j.A:n===j.FATE||n===j.FATE_FULL||n===j.F?j.F:n}let Ea=null;const Hb=()=>(Ea||(Ea=Array.from(new Set(Object.values(Ao)))),Ea);let Ta=new Map,Od=null;function jb(n){Od!==oi&&(Ta=new Map,Od=oi);let e=Ta.get(n);return e||(e=[sc(n),...(oi.get(n)||[]).map(t=>sc(t))],Ta.set(n,e)),e}const cc=(n=null)=>{const e=G(),t=vl(e.filter.rank);let r=[],s=new Set;e.filter.rank===j.ALL?(r=[j.S,j.A,j.F],s=e.filter.allRankSet instanceof Set?e.filter.allRankSet:new Set):(r=Object.entries(Ao).sort((f,p)=>Number(p[0])-Number(f[0])).map(f=>f[1]),s=e.filter.areaSets[t]instanceof Set?e.filter.areaSets[t]:new Set);const i=n||document.querySelector("#sidebar-panel-rank .area-grid-container");if(!i)return;const o=h=>e.filter.rank===j.FATE&&h===j.F?"FATE":e.filter.rank===j.ALL?h===j.F?"FATE":`${h} rank`:h,c=i.children;if(c.length===r.length&&r.every((h,f)=>c[f].dataset.value===h&&c[f].textContent===o(h)))r.forEach((h,f)=>c[f].classList.toggle("is-selected",s.has(h)));else{i.innerHTML="";const h=document.createDocumentFragment();r.forEach(f=>{const p=s.has(f),m=document.createElement("button");m.type="button",m.className=`area-filter-btn ${p?"is-selected":""}`,m.textContent=o(f),m.dataset.value=f,h.appendChild(m)}),i.appendChild(h)}lc()},qb=n=>{if(!n)return;const e=G();if(e.filter.rank===n){const r=e.filter.clickStep===2?1:2;Fi({clickStep:r})}else Fi({rank:n,clickStep:1,areaSets:e.filter.areaSets})};function Wb(n){const t=n.target.closest(".area-filter-btn");if(!t)return;const r=t.closest(".area-grid-container"),s=G(),i=s.filter.rank,o=document.querySelector("#sidebar-panel-rank .area-grid-container");if(i==="ALL"){const p=s.filter.allRankSet instanceof Set?s.filter.allRankSet:new Set,m=new Set(p),_=t.dataset.value;_&&(m.has(_)?m.delete(_):m.add(_)),Fi({rank:i,allRankSet:m}),r&&r!==o&&cc(r);return}const c=vl(i),l=s.filter.areaSets[c]instanceof Set?s.filter.areaSets[c]:new Set,h={...s.filter.areaSets},f=t.dataset.value||t.dataset.area;if(f){const p=f,m=new Set(l);m.has(p)?m.delete(p):m.add(p),h[c]=m}Fi({rank:i,areaSets:h}),r&&r!==o&&cc(r)}function zb(n){const e=G().filter,t=e.rank,r=e.areaSets,s=e.allRankSet,i=Hb().length,o=vl(t),c=l=>l===j.S||l===j.A?l:l===j.F?j.F:l.startsWith("B")?j.A:null;return n.filter(l=>{if(tr&&!jb(l.name).some(_=>_.includes(tr)))return!1;const h=l.rank,f=l.Expansion,p=c(h);if(!p||!f)return!1;const m=p;if(t==="ALL"){if(m!=="S"&&m!=="A"&&m!=="F"||s&&s.size<3&&!s.has(m))return!1;const _=(r==null?void 0:r[m])instanceof Set?r[m]:new Set;return _.size===0?!1:_.size===i?!0:_.has(f)}else{if(!(o==="S"&&h==="S"||o==="A"&&(h==="A"||h.startsWith("B"))||o==="F"&&h==="F"))return!1;const C=(r==null?void 0:r[m])instanceof Set?r[m]:new Set;return C.size===0?!1:C.size===i?!0:C.has(f)}})}let wa=null;function Il(){return wa||(wa=hg(localStorage.getItem("sidebarState"),{})||{}),wa}function ht(n,e){const t=Il();t[n]!==e&&(t[n]=e,localStorage.setItem("sidebarState",JSON.stringify(t)))}function Kb(){const n=k.appNav;if(!n)return;Zb(),Ob(),kb(),Db();const e=Il(),t=e.rankOpen===!0||e.panel==="rank";e.panel==="rank"&&(ht("panel",null),ht("rankOpen",!0)),t?yg():qe("home"),e.searchOpen===!0&&ge.matches&&(He=!0,Ro(),qe(be||"home")),xb(),n.addEventListener("click",r=>{const i=r.target.closest(".appnav-rank-tab, .appnav-rank-header");i&&(r.preventDefault(),r.stopPropagation(),qb(i.dataset.rank||""))}),Ue||Po(),Gb()}function Gb(){const n=document.getElementById("sidebar-search-input"),e=document.getElementById("sidebar-search-clear"),t=document.querySelectorAll('.appnav-btn[data-nav-id="search"]');if(!n)return;const r=os(()=>{window.dispatchEvent(new CustomEvent("filterChanged"))},120),s=()=>{tr=sc(n.value),e==null||e.classList.toggle("hidden",n.value.length===0),t.forEach(i=>i.classList.toggle("has-alert",tr.length>0)),r()};n.addEventListener("input",s),n.addEventListener("keydown",i=>{i.key==="Enter"&&n.blur()}),e==null||e.addEventListener("click",()=>{n.value="",s(),n.focus()})}function qe(n){document.querySelectorAll(".appnav-btn[data-nav-id]").forEach(e=>{const t=e,r=t.dataset.navId,s=r===n||r==="rank"&&Ue||r==="search"&&He;t.classList.toggle("appnav-active",s)})}async function Qb(n){if(Fn(),n==="rank"){const t=Ue;ge.matches||We(),t?Hi():yg();return}if(n==="search"){const t=He;ge.matches||We(),t?rs():Nb(),qe(He?"search":be||"home");return}if(!ge.matches&&He&&rs(),!ge.matches&&Ue&&Hi(),n==="manual"){const t=k.manualModal;t&&!t.classList.contains("hidden")?(Ui(),qe("home")):(We(),typeof Rd=="function"&&await Rd(),qe("manual"));return}Ui();const e=k.appNav;if(e){if(be===n){We();return}e.classList.add("expanded"),document.body.classList.add("sidebar-expanded"),Xb(n),be=n,n==="telop"&&yb(),qe(n),ht("panel",n)}}function We(){Fn(),Ui(),!ge.matches&&Ue&&Hi(),!ge.matches&&He&&rs();const n=k.appNav;if(!n)return;(!Ue&&!He||ge.matches)&&(n.classList.remove("expanded"),k.body.classList.remove("sidebar-expanded")),Tg(null);const e=Co();e&&(e.classList.remove("expanded"),e.querySelectorAll(".js-appnav-panel-item").forEach(t=>t.classList.add("hidden"))),be=null,qe("home"),ht("panel",null)}function Xb(n){if(!k.appNav)return;const t=Co();t==null||t.querySelectorAll(".js-appnav-panel-item").forEach(s=>s.classList.add("hidden"));const r=document.getElementById(`sidebar-panel-${n}`);r&&(r.classList.remove("hidden"),Yb(n)),Tg(n),t&&t.classList.add("expanded")}function Yb(n){n==="rank"?Po():n==="error"?Al(!0):(n==="telop"||n==="maintenance")&&typeof window.renderMaintenanceStatus=="function"&&window.renderMaintenanceStatus()}const Jb=new Intl.DateTimeFormat("ja-JP",{hour:"2-digit",minute:"2-digit",second:"2-digit"});function va(n){const e=window.errorLog;e.unshift({time:Jb.format(new Date),msg:n}),e.length>Pb&&e.pop(),Al(),eR()}function Vd(n){if(n instanceof Error)return`${n.name}: ${n.message}`;if(typeof n=="object"&&n!==null)try{return JSON.stringify(n,null,2)??String(n)}catch{return String(n)}return String(n)}function Zb(){const n=console.error;console.error=(...e)=>{n.apply(console,e),va(e.map(Vd).join(" "))},window.addEventListener("error",e=>{va(e.message||"Unknown error")}),window.addEventListener("unhandledrejection",e=>{va(e.reason instanceof Error?Vd(e.reason):String(e.reason))})}function Al(n=!1){if(!n&&be!=="error")return;const e=document.querySelectorAll(".js-error-content");if(e.length===0)return;const t=document.createDocumentFragment();if(!window.errorLog||window.errorLog.length===0){const r=document.createElement("div");r.className="u-text-base text-gray-500 mt-10",r.textContent="現在エラーはありません",t.appendChild(r)}else window.errorLog.forEach(r=>{const s=Zt("appnav-error-item-template");if(s){const i=s.querySelector(".appnav-error-time"),o=s.querySelector(".error-msg");i&&(i.textContent=r.time),o&&(o.textContent=r.msg),t.appendChild(s)}});e.forEach(r=>{r&&(r.innerHTML="",r.appendChild(t.cloneNode(!0)))})}function eR(){document.querySelectorAll('.appnav-btn[data-nav-id="error"]').forEach(n=>n.classList.add("has-alert"))}let Cn=null;function tR(){if(Cn&&Cn.carousel.isConnected)return Cn;const n=document.querySelector("#sidebar-panel-rank .appnav-area-carousel"),e=document.querySelector("#sidebar-panel-rank .carousel-arrow-prev"),t=document.querySelector("#sidebar-panel-rank .carousel-arrow-next");return!n||!e||!t?(Cn=null,null):(Cn={carousel:n,prev:e,next:t},Cn)}function lc(){const n=tR();if(!n)return;const{carousel:e,prev:t,next:r}=n,s=e.scrollLeft>2,i=e.scrollLeft+e.clientWidth<e.scrollWidth-2;e.scrollWidth>e.clientWidth+4?(t.classList.toggle("hidden",!s),r.classList.toggle("hidden",!i)):(t.classList.add("hidden"),r.classList.add("hidden"))}let wg=-1;function Po(){const n=k.filterAccordion;if(!n)return;const e=G();wg=e._filterVersion;const t=e.filter.rank||j.ALL;let r=n.querySelector(".appnav-filter-wrapper");if(!r){const p=Zt("rank-filter-panel-template");p&&(n.innerHTML="",n.appendChild(p),r=n.querySelector(".appnav-filter-wrapper"))}if(!r)return;r.querySelectorAll(".appnav-rank-tab").forEach(p=>{const _=p.dataset.rank===t;p.classList.toggle("is-active",_)});const i=e.filter.clickStep===2,o=r.querySelector(".appnav-area-carousel-wrapper");o&&o.classList.toggle("hidden",!i);const c=r.querySelector(".area-grid-container");c&&i&&cc(c);const l=r.querySelector(".appnav-area-carousel");if(l&&!l._hasScrollBound){l._hasScrollBound=!0;let p=0;l.addEventListener("scroll",()=>{p||(p=requestAnimationFrame(()=>{p=0,lc()}))},{passive:!0})}const h=r.querySelector(".carousel-arrow-prev");h&&!h._hasClickBound&&(h._hasClickBound=!0,h.addEventListener("click",p=>{p.stopPropagation(),l&&l.scrollBy({left:-l.clientWidth*.8,behavior:"smooth"})}));const f=r.querySelector(".carousel-arrow-next");f&&!f._hasClickBound&&(f._hasClickBound=!0,f.addEventListener("click",p=>{p.stopPropagation(),l&&l.scrollBy({left:l.clientWidth*.8,behavior:"smooth"})})),requestAnimationFrame(()=>{lc();const p=bo();p!=null&&p.classList.contains("is-floating")&&nr(p)})}window.addEventListener("filterChanged",()=>{G()._filterVersion!==wg&&Po()});const uc={isMaintenanceStop:!1,isBlockedByMaintenance:!1,isInConditionWindow:!1,status:"Unknown",maxRepop:0,minRepop:0,elapsedPercent:0};function hc(n){const e=n.repopInfo||uc;return e.isMaintenanceStop||e.isBlockedByMaintenance?"MAINTENANCE":e.status==="MaxOver"?"MAX_OVER":e.status==="PopWindow"||e.status==="ConditionActive"||e.status==="NextCondition"?"WINDOW":"NEXT"}const nR={MAX_OVER:"Over",WINDOW:"Open",NEXT:"Cooldown",MAINTENANCE:"Maintenance"};let dc=-1,fc=null,Lr=null,Bn=null,ss=!1;const qi=new Map,rR={status:"",flags:0,pct:0,min:0,max:0};function pc(n,e){const t=n.repopInfo;return e.status=(t==null?void 0:t.status)??"Unknown",e.flags=(t!=null&&t.isMaintenanceStop?1:0)|(t!=null&&t.isBlockedByMaintenance?2:0)|(t!=null&&t.isInConditionWindow?4:0),e.pct=Math.floor((t==null?void 0:t.elapsedPercent)||0),e.min=(t==null?void 0:t.minRepop)||0,e.max=(t==null?void 0:t.maxRepop)||0,e}function Wi(n){const e=qi.get(n.No);if(e===void 0)return qi.set(n.No,pc(n,{status:"",flags:0,pct:0,min:0,max:0})),!1;const t=pc(n,rR);return e.status!==t.status||e.flags!==t.flags||e.pct!==t.pct||e.min!==t.min||e.max!==t.max}function sR(n){for(const e of n){let t=qi.get(e.No);t||(t={status:"",flags:0,pct:0,min:0,max:0},qi.set(e.No,t)),pc(e,t)}}function vg(){const n=G(),e=n._filterVersion||0;return dc===e&&fc===n.mobs&&Lr||(dc=e,fc=n.mobs,Lr=zb(n.mobs),ss=!1),Lr}function iR(){return ss&&Bn||(Bn=vg().slice().sort(aR),ss=!0),Bn}function oR(){dc=-1,fc=null,Lr=null,Bn=null,ss=!1}function mc(){ss=!1,Bn=null}function zs(n){switch(n){case j.S:return 0;case j.A:return 1;case j.F:return 2;default:return 99}}function bn(n){return{mobNo:Math.floor(n/10)%1e3,instance:n%10}}function Ks(n){return Math.floor(n.elapsedPercent||0)}function aR(n,e){const t=n.repopInfo||uc,r=e.repopInfo||uc,s=t.status,i=r.status,o=t.isMaintenanceStop||t.isBlockedByMaintenance,c=r.isMaintenanceStop||r.isBlockedByMaintenance;if(o&&!c)return 1;if(!o&&c)return-1;const l=s==="MaxOver",h=i==="MaxOver";if(l&&!h)return-1;if(!l&&h)return 1;if(l&&h){const x=t.isInConditionWindow,B=r.isInConditionWindow;if(n.rank!==j.A&&e.rank!==j.A){if(x&&!B)return-1;if(!x&&B)return 1;const T=t.maxRepop||0,I=r.maxRepop||0;if(T!==I)return T-I}const ee=T=>T===j.S?0:T===j.F?1:T===j.A?2:99,Y=ee(n.rank)-ee(e.rank);if(Y!==0)return Y;if(n.ExpansionId!==e.ExpansionId&&n.ExpansionId!==void 0&&e.ExpansionId!==void 0)return e.ExpansionId-n.ExpansionId;const w=bn(n.No),y=bn(e.No);return w.instance!==y.instance?w.instance-y.instance:w.mobNo-y.mobNo}const f=!!t.isInConditionWindow,p=!!r.isInConditionWindow;if(f&&!p)return-1;if(!f&&p)return 1;const m=hc(n),_=hc(e);if((m==="NEXT"||m==="MAINTENANCE")&&m===_){const x=t.minRepop||1/0,B=r.minRepop||1/0;if(x!==B)return x-B}if(m==="WINDOW"&&_==="WINDOW"){const x=Ks(t),B=Ks(r);if(x!==B)return B-x;const ee=zs(n.rank)-zs(e.rank);if(ee!==0)return ee;if(n.ExpansionId!==e.ExpansionId&&n.ExpansionId!==void 0&&e.ExpansionId!==void 0)return e.ExpansionId-n.ExpansionId;const Y=bn(n.No),w=bn(e.No);return Y.instance!==w.instance?Y.instance-w.instance:Y.mobNo-w.mobNo}const C=Ks(t),R=Ks(r);if(C!==R)return R-C;const P=zs(n.rank)-zs(e.rank);if(P!==0)return P;if(n.ExpansionId!==e.ExpansionId&&n.ExpansionId!==void 0&&e.ExpansionId!==void 0)return e.ExpansionId-n.ExpansionId;const N=bn(n.No),D=bn(e.No);return N.instance!==D.instance?N.instance-D.instance:N.mobNo-D.mobNo}const At=new Map,Wr=new Set,cR={"color-b1":"color-b1-culled","color-b2":"color-b2-culled"},lR={"color-b1-culled":"color-b1","color-b2-culled":"color-b2"};let Ia=0,Aa=null,xd=!1,Dr=null;function Fd(){const n=document.createElement("div");n.style.cssText="position:absolute;top:-9999px;width:100px;height:100px;overflow:scroll;scrollbar-width:thin;",document.body.appendChild(n);const e=n.offsetWidth-n.clientWidth;n.remove(),document.documentElement.style.setProperty("--sbw",`${e}px`)}let Bd=!1;async function Ud(){var n;if(!(Bd||window.__theHuntInitialized)){Bd=!0,window.__theHuntInitialized=!0;try{Fd(),window.addEventListener("resize",os(Fd,200)),ER(),TR(),DC(),c_(()=>{is(),gc()}),l_(),vb().then(()=>{LC(G().mobs)}),cg().then(async e=>{if(e){vd(e);const t=await XC(e);t&&t.lodestone_id?(ai(t.lodestone_id),t.character_name&&ci(t.character_name),Mr(!0)):(Mr(!1),ai(null),ci(null))}else Mr(!1),vd(null),ai(null),ci(null)}).catch(e=>{Ie(e,"Auth初期化失敗"),Mr(!1),window.dispatchEvent(new CustomEvent("initialDataLoaded"))}),pg(),er(null),zC(),is(),gc(),Kb(),hR(),_R(),yR(),window.renderMaintenanceStatus=li,Dr=setTimeout(()=>{const e=k.loadingOverlay;e&&!e.classList.contains("hidden")&&(console.warn("Loading timeout: Forcing UI display."),G().initialLoadComplete||window.dispatchEvent(new CustomEvent("initialDataLoaded")),e.classList.add("hidden"),zr("データ同期がタイムアウトしました。既存のデータで表示します。","info"))},ve.APP_LOAD_TIMEOUT)}catch(e){Ie(e,"アプリ初期化致命的エラー"),(n=k.loadingOverlay)==null||n.classList.add("hidden")}}}function uR(){const e=G().maintenance;if(!e||!e.start||!e.end)return{is_active:!1,scheduled:!1,message:e?e.message:""};const t=new Date(ke()),r=new Date(e.start),s=new Date(e.end),i=new Date(r.getTime()-ve.MAINTENANCE_SHOW_BEFORE_MS),o=new Date(s.getTime()+ve.MAINTENANCE_SHOW_AFTER_MS),c=t>=i&&t<=o,l={is_active:!1,scheduled:!1,start_time:e.start,end_time:e.end,message:e.message||""};return c&&(t>=r&&t<=s?l.is_active=!0:t<r?l.scheduled=!0:l.ended=!0),l}function li(){const n=G(),e=uR(),t=document.querySelectorAll(".js-maintenance-content"),r=document.querySelectorAll(".js-telop-content");let s=!1;e&&(e.is_active||e.scheduled||e.ended)&&(s=!0),t.forEach(f=>{if(f.innerHTML="",f.classList.toggle("is-maint-time",s),f.classList.toggle("is-maint-empty",!s),!s){f.textContent="現在予定されているメンテナンスはありません";return}const p=ba(e.start_time),m=e.end_time?ba(e.end_time):"";f.textContent=m?`${p} ～ ${m}`:`${p} ～`});const i=e&&e.message&&e.message.trim()!==""?e.message:"",o=n.isVerified&&n.characterName?n.characterName:"名無しさん",c=document.getElementById("sidebar-welcome-area");if(c){c.textContent="";const f=document.createElement("div");f.className="sidebar-welcome-msg";const p=document.createElement("span");p.className="sidebar-welcome-name",p.textContent=o,f.appendChild(p),c.appendChild(f)}r.forEach(f=>{f.textContent="";const p=document.createElement("span");if(i){const m=i.split(/\/\/|<br>/i);m.forEach((_,C)=>{p.appendChild(document.createTextNode(_)),C<m.length-1&&p.appendChild(document.createElement("br"))})}else p.textContent="メッセージはありません。";f.appendChild(p)}),document.querySelectorAll('.appnav-btn[data-nav-id="maintenance"]').forEach(f=>f.classList.toggle("has-alert",s)),document.querySelectorAll('.appnav-btn[data-nav-id="telop"]').forEach(f=>f.classList.toggle("has-alert",n.hasUnreadTelop));const h=(window.errorLog?window.errorLog.length:0)>0;document.querySelectorAll('.appnav-btn[data-nav-id="error"]').forEach(f=>f.classList.toggle("has-alert",h)),document.querySelectorAll('.appnav-btn[data-nav-id="rank"]').forEach(f=>f.classList.remove("has-alert"))}let Rn=null,$d="",Hd="",jd="",qd="";function Wd(n,e){n.style.position="fixed",n.style.right="auto",n.style.bottom="auto",n.style.transform="none",n.style.pointerEvents="none";let r=e.clientX+14,s=e.clientY-n.offsetHeight/2;r+n.offsetWidth>window.innerWidth-8&&(r=e.clientX-14-n.offsetWidth),s=Math.max(8,Math.min(s,window.innerHeight-n.offsetHeight-8)),n.style.left=`${r}px`,n.style.top=`${s}px`}function hR(){const n=document.querySelectorAll(".js-moon-clock"),e=document.querySelectorAll(".js-moon-tooltip");if(n.length===0||e.length===0)return;const t=()=>{e.forEach(s=>s.classList.remove("is-open"))},r=window.matchMedia("(hover: hover)");n.forEach(s=>{const i=s.closest(".mobile-clock-moon-wrap"),o=i==null?void 0:i.querySelector(".js-moon-tooltip");o&&(s.addEventListener("mouseenter",c=>{r.matches&&(t(),o.classList.add("is-open"),Wd(o,c))}),s.addEventListener("mousemove",c=>{!r.matches||!o.classList.contains("is-open")||Wd(o,c)}),s.addEventListener("mouseleave",()=>{r.matches&&o.classList.remove("is-open")}),s.addEventListener("click",c=>{if(c.stopPropagation(),r.matches)return;const l=!o.classList.contains("is-open");t(),l&&o.classList.add("is-open")}))}),document.addEventListener("click",s=>{s.target.closest(".mobile-clock-moon-wrap")||t()})}const zd=175e3/60;let Sa=null;function gc(){Sa!==null&&clearTimeout(Sa);const n=ke(),e=6e4-n%6e4,t=zd-n%zd,r=Math.min(e,t)+5;Sa=setTimeout(()=>{is(),gc()},r)}function Kd(n,e){if(n.textContent===e)return;n.textContent="";const[t,r]=e.split(":");n.append(t);const s=document.createElement("span");s.className="clock-colon",s.textContent=":",n.append(s,r)}function is(){if(document.visibilityState==="hidden")return;const n=new Date(ke()),e=f_(n),t=Tc(n),r=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`,s=`${e.hours}:${e.minutes}`;r===$d&&s===Hd&&t.icon===jd&&t.fullName===qd||($d=r,Hd=s,jd=t.icon,qd=t.fullName,Rn||(Rn={lt:Array.from(document.querySelectorAll(".js-lt-clock")),et:Array.from(document.querySelectorAll(".js-et-clock")),moon:Array.from(document.querySelectorAll(".js-moon-clock")),moonTooltip:Array.from(document.querySelectorAll(".js-moon-tooltip"))}),Rn.lt.forEach(i=>Kd(i,r)),Rn.et.forEach(i=>Kd(i,s)),Rn.moon.forEach(i=>{i.textContent!==t.icon&&(i.textContent=t.icon);const o=`月齢: ${t.fullName}`;i.getAttribute("aria-label")!==o&&i.setAttribute("aria-label",o),i.hasAttribute("title")&&i.removeAttribute("title")}),Rn.moonTooltip.forEach(i=>{i.textContent!==t.fullName&&(i.textContent=t.fullName)}))}function mn(){return G().mobsMap}function Ig(n=!0){const e=document.getElementById("moblist-container");if(!e)return;const t=window.innerHeight,r=Array.from(e.querySelectorAll(".moblist-item")),s=mn(),i=r.map(l=>l.getBoundingClientRect()),o=new Set(Wr);Wr.clear();const c=[];r.forEach((l,h)=>{const f=i[h];if(f.bottom>-100&&f.top<t+100){const p=l.dataset.mobNo;if(Wr.add(p),Cl(l),!o.has(p)){const m=s.get(p);m&&c.push([l,m])}}}),n&&c.forEach(([l,h])=>rr(l,h))}const Sl=os(()=>Ig(),80);window.addEventListener("scroll",Sl,{passive:!0});window.addEventListener("resize",Sl,{passive:!0});const Gd=document.getElementById("moblist-container");Gd&&Gd.addEventListener("scroll",Sl,{passive:!0});const Qd=new WeakMap;document.addEventListener("scroll",n=>{const e=n.target;e instanceof HTMLElement&&e.matches("#moblist-container, .mobcard-content")&&(e.classList.contains("is-wheeling")||(e.classList.contains("is-scrolling")||e.classList.add("is-scrolling"),window.clearTimeout(Qd.get(e)),Qd.set(e,window.setTimeout(()=>e.classList.remove("is-scrolling"),120))))},{capture:!0,passive:!0});function dR(){const n=document.querySelector(".main-content-area");if(!n||n.__moblistBgWheelAttached)return;n.__moblistBgWheelAttached=!0;const e=Number(localStorage.getItem("huntWheelEase"))||.18,t=Number(localStorage.getItem("huntWheelFirst"))||.3,r=Number(localStorage.getItem("huntWheelRelease"))||12,s=30;let i=0,o=0,c=null,l=0,h=0,f=!0;const p=N=>{window.clearTimeout(h),h=window.setTimeout(()=>{var D;(D=document.getElementById("moblist-container"))==null||D.classList.remove("is-wheeling")},N)},m=N=>{f=!1,N.classList.contains("is-wheeling")||N.classList.add("is-wheeling"),p(3e3)},_=()=>{c!==null&&(cancelAnimationFrame(c),c=null),f=!0,p(60)},C=N=>{const D=document.getElementById("moblist-container");if(!D){c=null;return}const x=l?Math.min(N-l,50):16.67;l=N;const B=o-i;if(!f&&Math.abs(B)<r&&(f=!0,p(s)),Math.abs(B)<.5){i=o,D.scrollTop=i,c=null,l=0,f||(f=!0,p(s));return}i+=B*(1-Math.pow(1-e,x/16.67)),D.scrollTop=i,c=requestAnimationFrame(C)},R=(N,D,x)=>{let B=D;x===1?B*=16:x===2&&(B*=N.clientHeight);const ee=c===null;ee&&(i=N.scrollTop,o=i);const Y=N.scrollHeight-N.clientHeight;o=Math.max(0,Math.min(Y,o+B)),ee&&(i+=(o-i)*t,N.scrollTop=i,l=0,c=requestAnimationFrame(C)),m(N)},P=document.getElementById("moblist-container");P&&(P.addEventListener("pointerdown",_,{passive:!0}),localStorage.getItem("huntListWheel")==="native"?P.addEventListener("wheel",_,{passive:!0}):P.addEventListener("wheel",N=>{if(!(N.defaultPrevented||N.deltaY===0||N.ctrlKey)){if(N.deltaMode===0&&Math.abs(N.deltaY)<40){_();return}P.scrollHeight<=P.clientHeight||(N.preventDefault(),R(P,N.deltaY,N.deltaMode))}},{passive:!1})),n.addEventListener("wheel",N=>{const D=N;if(D.defaultPrevented||D.deltaY===0||D.ctrlKey)return;const x=D.target instanceof Element?D.target:null;if(!x||x.closest("#moblist-container")||x.closest(".mobcard-card")||x.closest("#manual-modal:not(.hidden), #report-modal:not(.hidden), #auth-modal:not(.hidden)"))return;const B=document.getElementById("moblist-container");if(!B||B.scrollHeight<=B.clientHeight)return;const ee=document.getElementById("mobcard-pane");ee&&ee.classList.contains("is-active")&&window.innerWidth<900&&x.closest("#mobcard-pane")||R(B,D.deltaY,D.deltaMode)},{passive:!0})}dR();function Cl(n){if(n&&n.dataset.mobNo){const e=n.dataset.mobNo;let t=At.get(e);t||(t=new Set,At.set(e,t)),t.add(n)}}function _c(n){if(n&&n.dataset.mobNo){const e=n.dataset.mobNo,t=At.get(e);t&&(t.delete(n),t.size===0&&(At.delete(e),Wr.delete(e)))}}function rr(n,e){var l,h;const t=e.repopInfo||{};let r="";if(e.spawn_cull_status)for(const f in e.spawn_cull_status){const p=e.spawn_cull_status[f],m=((l=p.culled_at)==null?void 0:l.seconds)||0,_=((h=p.uncull_at)==null?void 0:h.seconds)||0,C=p.reporter_id||"";r+=`${f}:${m},${_},${C};`}const s=`${e.memo_updated_at||0}:${e.memo_text||""}`,i=`${t.status}|${t.timeRemaining}|${t.elapsedPercent}|${t.isInConditionWindow}|${r}|${s}|${G().lodestoneId||""}`;if(n._lastStateHash===i)return;n._lastStateHash=i;const o=n.classList.contains("mobcard-card"),c=n.classList.contains("moblist-item");if(o){const f=_s(e);pl(n,e,f),fl(n,e,f),ml(n,e),ig(n,e),rg(n,e),sg(n,e)}else c&&og(n,e)}const zi=function(){const n=mn();for(const e of Wr){const t=At.get(e),r=n.get(e);t&&r&&t.forEach(s=>rr(s,r))}Ki(n)};function Ki(n){const e=k.pcRightDetail||document.getElementById("mobcard-detail");if(!(!e||e.offsetParent===null)&&e.dataset.renderedMobNo&&e.dataset.renderedMobNo!=="none"){const t=e.firstElementChild,r=n.get(e.dataset.renderedMobNo);t&&r&&rr(t,r)}}const fR=os(()=>{Gi({immediate:!0})},200),Gi=(n={})=>{const{immediate:e=!1}=n;e?yc():fR()},Gs=new Set,bl=function(){if(!k.pcLeftList)return;const n=iR(),e={MAX_OVER:[],WINDOW:[],NEXT:[],MAINTENANCE:[]};n.forEach(l=>{e[hc(l)].push(l)});const t=[],r=Array.from(k.pcLeftList.children),s=new Map;r.forEach(l=>{l.classList.contains("is-moving")&&(l.classList.remove("is-moving"),l.style.transform="",l.style.transition=""),l.dataset.mobNo?s.set(`mob-${l.dataset.mobNo}`,l):l.dataset.groupKey&&s.set(`header-${l.dataset.groupKey}`,l)});const i=new Map,o=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!o&&r.length>0){const l=k.pcLeftList.getBoundingClientRect(),h=l.top-120,f=l.bottom+120;r.forEach(p=>{const m=p.getBoundingClientRect();m.bottom>=h&&m.top<=f&&i.set(p,m.top)})}["MAX_OVER","WINDOW","NEXT","MAINTENANCE"].forEach(l=>{const h=e[l];if(l==="MAINTENANCE"&&h.length===0)return;const f=nR[l],p=`header-${l}`;let m=s.get(p);const _=Gs.has(l);if(!m){m=document.createElement("div"),m.className="moblist-group-header status-group-separator",m.dataset.groupKey=l,m.setAttribute("role","button"),m.setAttribute("tabindex","0"),m.title="クリックで折りたたみ / 展開";const R=document.createElement("span");R.className="status-group-label",R.textContent=f,m.appendChild(R);const P=document.createElement("span");P.className="status-group-count",m.appendChild(P);const N=document.createElement("span");N.className="status-group-toggle-icon",N.textContent="▼",m.appendChild(N);const D=()=>{Gs.has(l)?Gs.delete(l):Gs.add(l),bl()};m.addEventListener("click",D),m.addEventListener("keydown",x=>{(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),D())})}m.classList.toggle("is-collapsed",_);const C=m.querySelector(".status-group-count");C&&(C.textContent=String(h.length)),t.push(m),_||h.forEach(R=>{const P=`mob-${R.No}`;let N=s.get(P);N||(N=ng(R),r.length>0&&!o&&(N.classList.add("is-entering"),N.addEventListener("animationend",()=>N==null?void 0:N.classList.remove("is-entering"),{once:!0}))),N.dataset.groupKey=l,t.push(N)})});for(let l=0;l<t.length;l++){const h=t[l],f=k.pcLeftList.children[l];f!==h&&k.pcLeftList.insertBefore(h,f||null),h.dataset.mobNo&&Cl(h)}for(;k.pcLeftList.children.length>t.length;){const l=k.pcLeftList.lastChild;l.dataset&&l.dataset.mobNo&&_c(l),k.pcLeftList.removeChild(l)}if(i.size>0&&!o){const l=k.pcLeftList.getBoundingClientRect(),h=l.top-120,f=l.bottom+120,p=[];t.forEach(m=>{const _=m.getBoundingClientRect();if(_.bottom<h||_.top>f)return;const C=i.get(m);let R;if(C===void 0){if(!m.dataset.mobNo||m.classList.contains("is-entering"))return;R=36}else if(R=C-_.top,Math.abs(R)<2)return;const P=Math.max(-240,Math.min(240,R));m.style.transition="none",m.style.transform=`translateY(${P}px)`,p.push(m)}),p.length>0&&(k.pcLeftList.offsetHeight,requestAnimationFrame(()=>{p.forEach(m=>{if(!m.isConnected)return;m.style.transition="",m.classList.add("is-moving"),m.style.transform="";const _=()=>m.classList.remove("is-moving");m.addEventListener("transitionend",_,{once:!0}),window.setTimeout(_,380)})}))}sR(n)};function Ag(){const n=document.getElementById("mobcard-detail"),e=document.getElementById("mobcard-pane");if(!n||!e)return;const t=G().openMobCardNo;if(t){let r=null,s=!1;if(n.dataset.renderedMobNo!==String(t)){const i=mn().get(String(t));if(i){const o=n.querySelector(".mobcard-card");o&&_c(o),n.innerHTML="";const c=$C(i,!0);n.appendChild(c),Cl(c),n.dataset.renderedMobNo=String(t),r=c,s=!0}}else r=n.querySelector(".mobcard-card");if(r)if(s){const i=r;requestAnimationFrame(()=>{i.isConnected&&i.classList.add("is-open")})}else r.classList.add("is-open");e.classList.add("is-active"),window.innerWidth<1024&&document.body.classList.add("body-lock")}else{const r=n.querySelector(".mobcard-card");r&&r.classList.remove("is-open"),n.dataset.renderedMobNo!=="none"&&(r&&_c(r),n.innerHTML=window.innerWidth>=1024?'<div class="text-center text-gray-500 mt-20 text-sm">モブを選択すると詳細が表示されます</div>':"",n.dataset.renderedMobNo="none"),e.classList.remove("is-active"),document.body.classList.remove("body-lock")}}function Qi(){G().initialLoadComplete&&(Ag(),Ki(mn()))}function yc(n={}){const{isInitialLoad:e=!1}=n;if(!G().initialLoadComplete&&!e)return;const r=document.activeElement;let s=null,i=null,o=null,c=null;if(r&&r.closest(".mobcard-card, .moblist-item")&&(s=r.closest(".mobcard-card, .moblist-item").dataset.mobNo||null,(r.tagName==="INPUT"||r.tagName==="TEXTAREA")&&(i=r.dataset.action||null,o=r.selectionStart,c=r.selectionEnd)),k.pcLeftList&&bl(),Ag(),e){const l=document.getElementById("loading-overlay");l&&l.classList.add("hidden")}if(Ig(!1),zi(),s){const l=At.get(String(s));if(l&&i)for(const h of l){const f=h.querySelector(`input[data-action="${i}"], textarea[data-action="${i}"]`);if(f){if(f.focus(),o!==null&&c!==null)try{f.setSelectionRange(o,c)}catch{}break}}}}let Ec=0,ui=0;const pR=125,Xd=100,Xi=function(n=!1){if(document.visibilityState==="hidden"&&!n)return;const e=G(),t=Date.now(),r=ke()/1e3,s=n||t-Ec>=ve.TIER_B_UPDATE_INTERVAL-Xd,i=n||t-ui>=of-Xd;if(!s&&!i)return;const o=vg();let c=!1;s?(o.forEach(l=>{const h=l.repopInfo;!h||h.status==="Maintenance"||(Yd(l,r,e),Wi(l)&&(c=!0),ji(l))}),Ec=t,ui=t):(o.forEach(l=>{const h=l.repopInfo;if(!h||h.status==="Maintenance")return;const f=h.nextBoundarySec||h.maxRepop||0;f&&f-r<=pR&&(Yd(l,r,e),Wi(l)&&(c=!0),ji(l))}),ui=t),c&&(mc(),bl()),document.visibilityState==="visible"&&zi()},Yd=function(n,e,t){const r=n.repopInfo;if(!r)return!1;let s=!1;const i=r.status;if(r.nextBoundarySec&&e>=r.nextBoundarySec||r.maxRepop&&e>=r.maxRepop&&r.status!=="MaxOver"||r.minRepop&&e>=r.minRepop&&r.status==="Next")n.repopInfo=Kr(n,t.maintenance),s=!0;else if(r.maxRepop&&e>=r.maxRepop)r.status="MaxOver",r.elapsedPercent=100,r.timeRemaining=hi(e-r.maxRepop);else{const c=r.nextBoundarySec||r.maxRepop||0;if(r.timeRemaining=hi(Math.max(0,c-e)),r.minRepop&&r.maxRepop){const l=r.maxRepop-r.minRepop;r.elapsedPercent=l<=0||e<r.minRepop?0:Math.min(100,(e-r.minRepop)/l*100)}}return i!==n.repopInfo.status&&(s=!0),Tb(n,e),s};function zr(n,e="error"){e==="error"&&console.error(n);let t=document.getElementById("toast-container");t||(t=document.createElement("div"),t.id="toast-container",t.className="toast-container-wrapper",document.body.appendChild(t));const r=document.createElement("div"),s=e==="error"?"toast-error":e==="success"?"toast-success":"toast-info";r.className=`toast-item-base ${s} opacity-0 translate-x-full whitespace-pre-wrap`,r.textContent=n,t.appendChild(r),requestAnimationFrame(()=>{requestAnimationFrame(()=>{r.classList.remove("translate-x-full","opacity-0")})}),setTimeout(()=>{r.classList.add("translate-x-full","opacity-0");const i=()=>{r.parentElement&&r.remove()};r.addEventListener("transitionend",i,{once:!0}),setTimeout(i,500)},ve.TOAST_DURATION)}function Sg(n){n.success?zr("討伐報告を送信しました","success"):n.code==="permission-denied"||n.error&&n.error.includes("permission")?(zr(`アクセス権限エラーが発生しました。
再度認証を行ってください。`,"error"),vo()):zr("報告エラー: "+(n.error||"不明なエラー"),"error")}async function mR(n){const e=await lg(n,new Date(ke()).toISOString());Sg(e)}async function gR(n){n.preventDefault();const e=n.target,t=parseInt(e.dataset.mobNo,10),r=e.elements.namedItem("kill-time").value,s=await lg(t,r);Sg(s),s.success&&xn()}function Jd(n,e){if(n.dataset.isCulled=String(e),e){for(const[t,r]of Object.entries(cR))if(n.classList.contains(t)){n.classList.replace(t,r);break}}else for(const[t,r]of Object.entries(lR))if(n.classList.contains(t)){n.classList.replace(t,r);break}}function Zd(n,e,t,r){const s=G(),i=n%10,o=`${e}_${i}`;s.mobLocations||(s.mobLocations={}),s.mobLocations[o]||(s.mobLocations[o]={}),s.mobLocations[o][t]||(s.mobLocations[o][t]={});const c=ke(),l={toMillis:()=>c,seconds:Math.floor(c/1e3)};r?s.mobLocations[o][t].culled_at=l:s.mobLocations[o][t].uncull_at=l,s.mobLocations[o][t].reporter_id=s.lodestoneId,s.mobs.forEach(h=>{h.area===e&&h.No%10===i&&(h.spawn_cull_status=s.mobLocations[o])}),window.dispatchEvent(new CustomEvent("locationsUpdated",{detail:{locationsMap:s.mobLocations}}))}function ef(n){const e=n.target,t=e.closest(".spawn-point");if(!t)return;const r=G();if(!r.isVerified){vo();return}if(t.dataset.isInteractive!=="true"||t.dataset.isLastone==="true")return;const s=e.closest(".mobcard-card");if(!s)return;n.preventDefault(),n.stopPropagation();const i=parseInt(s.dataset.mobNo,10),o=r.mobs.find(m=>m.No===i);if(!o)return;const c=t.dataset.locationId,l=o.area;if(window.matchMedia("(hover: none)").matches){const m=Date.now(),_=m-Ia;if(c===Aa&&_<ve.CLICK_THRESHOLD)Ia=0,Aa=null;else{Ia=m,Aa=c;return}}const p=!(t.dataset.isCulled==="true");Jd(t,p),Zd(i,l,c,p),rb(i,l,c,p).then(m=>{m!=null&&m.success||(Jd(t,!p),Zd(i,l,c,!p))})}function _R(){if(xd)return;const n=document.getElementById("moblist-container");n&&n.addEventListener("click",ef);const e=document.getElementById("mobcard-detail");e&&e.addEventListener("click",ef),xd=!0}function yR(){let n=window.innerWidth;window.addEventListener("resize",os(()=>{const t=window.innerWidth;n>=ve.BREAKPOINT_PC!=t>=ve.BREAKPOINT_PC&&(n=t,Gi())},ve.DEBOUNCE_DELAY)),document.body.addEventListener("click",t=>{const r=t.target,s=r.closest(".appnav-btn[data-nav-id]");if(s){const o=s.dataset.navId;if(o==="notify")return;if(t.preventDefault(),t.stopPropagation(),o==="home"){We();const c=document.getElementById("moblist-container");c&&c.scrollTo({top:0,behavior:"smooth"}),qe("home")}else Qb(o);return}if(r.closest(".area-filter-btn")){t.stopPropagation(),Wb(t);return}if(r.closest(".appnav-logo")){window.location.reload();return}}),k.reportForm&&k.reportForm.addEventListener("submit",gR),document.body.addEventListener("input",t=>{const r=t.target;(r.classList.contains("mobcard-memo-input")||r.matches("[data-action='save-memo']"))&&gl(r)}),document.body.addEventListener("change",async t=>{const r=t.target;if(r.classList.contains("mobcard-memo-input")||r.matches("[data-action='save-memo']")){const s=parseInt(r.dataset.mobNo,10),i=r.value.replace(/[\r\n]/g,"").trim();if(!isNaN(s)){if(!G().isVerified){r.value="",vo();return}const o=mn(),c=o==null?void 0:o.get(String(s));if(c){c.memo_text=i,c.memo_updated_at=Math.floor(ke()/1e3);const l=At.get(String(s));l&&l.forEach(h=>rr(h,c))}await nb(s,i)}}}),document.body.addEventListener("keydown",t=>{const r=t.target;(r.classList.contains("mobcard-memo-input")||r.matches("[data-action='save-memo']"))&&t.key==="Enter"&&!t.isComposing&&r.blur()});let e=0;document.body.addEventListener("touchstart",t=>{t.target.closest(".report-side-bar")&&(e=t.changedTouches[0].screenX)},{passive:!0}),document.body.addEventListener("touchend",t=>{const s=t.target.closest(".report-side-bar");if(s&&t.changedTouches[0].screenX-e>30){const o=parseInt(s.dataset.mobNo,10);s.dataset.reportType==="modal"?ag(o):s.click()}},{passive:!0})}function ER(){window.addEventListener("maintenanceUpdated",()=>li()),window.addEventListener("pageshow",n=>{n.persisted&&(er(null),document.querySelectorAll(".appnav-rank-item.appnav-active").forEach(e=>e.classList.remove("appnav-active")))}),window.addEventListener("initialDataLoaded",()=>{var n;Dr&&clearTimeout(Dr);try{li(),Al(),is(),yc({isInitialLoad:!0}),Ec=0,ui=0,Xi(),!localStorage.getItem("has_visited")&&(localStorage.setItem("has_visited","true"),window.openUserManual&&window.openUserManual())}catch(e){console.error("初期ロード処理失敗:",e),(n=k.loadingOverlay)==null||n.classList.add("hidden")}},{once:!0}),window.addEventListener("criticalDataLoadError",n=>{Dr&&clearTimeout(Dr);const e=k.loadingOverlay;if(e){const t=e.querySelector(".loading-spinner");t&&t.classList.add("u-hidden");const r=e.querySelector(".loading-text");r&&(r.classList.add("u-pre-wrap","u-text-error"),r.textContent=n.detail.message)}},{once:!0}),window.addEventListener("characterNameSet",()=>li()),window.addEventListener("mobsBatchUpdated",n=>{const{mobNos:e}=n.detail,t=mn();if(!t)return;let r=!1;e.forEach(s=>{const i=t.get(String(s));if(!i)return;ji(i);const o=At.get(String(s));o&&o.forEach(c=>rr(c,i)),Wi(i)&&(r=!0)}),Ki(t),r&&(mc(),Gi())}),window.addEventListener("mobUpdated",n=>{const{mobNo:e,mob:t}=n.detail,r=mn();if(!r)return;const s=At.get(String(e));s&&s.forEach(i=>rr(i,t)),Ki(r),Wi(t)&&(mc(),Gi())}),window.addEventListener("filterChanged",()=>{oR(),yc()}),window.addEventListener("mobsUpdated",()=>Xi()),window.addEventListener("locationDataReady",()=>{zi()}),window.addEventListener("locationsUpdated",()=>{zi()}),window.addEventListener("appNotify",n=>{const{message:e,type:t}=n.detail;zr(e,t)})}function TR(){[document.getElementById("moblist-container"),document.getElementById("mobcard-detail")].filter(Boolean).forEach(t=>t.addEventListener("click",wR));const e=document.getElementById("mobcard-pane");e&&e.addEventListener("click",t=>{We(),t.target===e&&window.innerWidth<ve.BREAKPOINT_PC&&(er(null),Qi())})}function wR(n){const e=n.target,t=e.closest(".moblist-item, .mobcard-card");if(!t)return;const r=parseInt(t.dataset.mobNo,10),s=G().mobs.find(o=>o.No===r);if(!s)return;const i=e.closest(".moblist-report-btn");if(i){if(n.preventDefault(),n.stopPropagation(),!G().isVerified){vo();return}(i.dataset.reportType||(s.rank==="A"?"instant":"modal"))==="modal"?ag(r):mR(r);return}if(e.closest('[data-action="close-card"]')){n.stopPropagation(),We(),er(null),Qi();return}if(e.closest(".moblist-item")||e.classList.contains("mobcard-card")){We(),Mb();const o=G().openMobCardNo;er(o===r?null:r),Qi()}}window.appInterval&&clearInterval(window.appInterval);window.appInterval=setInterval(()=>{document.visibilityState!=="hidden"&&Xi()},of);document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(is(),Xi(!0))});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ud):queueMicrotask(Ud);
//# sourceMappingURL=index-CnC1c-mU.js.map
