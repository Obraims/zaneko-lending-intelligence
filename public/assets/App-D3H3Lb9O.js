import{j as i,r as f}from"./index-gw5TWjwh.js";const Os=()=>{};var Kt={};/**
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
 */const On=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},Ds=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const a=n[t++];e[s++]=String.fromCharCode((r&31)<<6|a&63)}else if(r>239&&r<365){const a=n[t++],o=n[t++],c=n[t++],l=((r&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const a=n[t++],o=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(a&63)<<6|o&63)}}return e.join("")},Dn={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){const a=n[r],o=r+1<n.length,c=o?n[r+1]:0,l=r+2<n.length,d=l?n[r+2]:0,u=a>>2,p=(a&3)<<4|c>>4;let I=(c&15)<<2|d>>6,y=d&63;l||(y=64,o||(I=64)),s.push(t[u],t[p],t[I],t[y])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(On(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Ds(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){const a=t[n.charAt(r++)],c=r<n.length?t[n.charAt(r)]:0;++r;const d=r<n.length?t[n.charAt(r)]:64;++r;const p=r<n.length?t[n.charAt(r)]:64;if(++r,a==null||c==null||d==null||p==null)throw new js;const I=a<<2|c>>4;if(s.push(I),d!==64){const y=c<<4&240|d>>2;if(s.push(y),p!==64){const w=d<<6&192|p;s.push(w)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class js extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Ms=function(n){const e=On(n);return Dn.encodeByteArray(e,!0)},jn=function(n){return Ms(n).replace(/\./g,"")},Mn=function(n){try{return Dn.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Ls(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Us=()=>Ls().__FIREBASE_DEFAULTS__,Fs=()=>{if(typeof process>"u"||typeof Kt>"u")return;const n=Kt.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Bs=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Mn(n[1]);return e&&JSON.parse(e)},jt=()=>{try{return Os()||Us()||Fs()||Bs()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},$s=n=>{var e,t;return(t=(e=jt())==null?void 0:e.emulatorHosts)==null?void 0:t[n]},Ln=()=>{var n;return(n=jt())==null?void 0:n.config},Un=n=>{var e;return(e=jt())==null?void 0:e[`_${n}`]};/**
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
 */class Fn{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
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
 */function M(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Vs(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(M())}function Hs(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Ws(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function qs(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function zs(){const n=M();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Gs(){try{return typeof indexedDB=="object"}catch{return!1}}function Ks(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var a;e(((a=r.error)==null?void 0:a.message)||"")}}catch(t){e(t)}})}/**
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
 */const Js="FirebaseError";class he extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=Js,Object.setPrototypeOf(this,he.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,We.prototype.create)}}class We{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},r=`${this.service}/${e}`,a=this.errors[e],o=a?Ys(a,s):"Error",c=`${this.serviceName}: ${o} (${r}).`;return new he(r,c,s)}}function Ys(n,e){try{let t=0,s="";for(;t<n.length;){const r=n.indexOf("{$",t);if(r===-1){s+=n.substring(t);break}const a=n.indexOf("}",r+2);if(a===-1){s+=n.substring(t);break}const o=n.substring(r+2,a),c=e[o];s+=n.substring(t,r)+(c!=null?String(c):`<${o}?>`),t=a+1}return s}catch{return n}}function Xs(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Te(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const r of t){if(!s.includes(r))return!1;const a=n[r],o=e[r];if(Jt(a)&&Jt(o)){if(!Te(a,o))return!1}else if(a!==o)return!1}for(const r of s)if(!t.includes(r))return!1;return!0}function Jt(n){return n!==null&&typeof n=="object"}/**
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
 */function qe(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function je(n){const e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[r,a]=s.split("=");e[decodeURIComponent(r)]=decodeURIComponent(a)}}),e}function Me(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Qs(n,e){const t=new Zs(n,e);return t.subscribe.bind(t)}class Zs{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");er(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=yt),r.error===void 0&&(r.error=yt),r.complete===void 0&&(r.complete=yt);const a=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),a}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function er(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function yt(){}/**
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
 */function z(n){return n&&n._delegate?n._delegate:n}/**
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
 */function Mt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function tr(n){return(await fetch(n,{credentials:"include"})).ok}class Ae{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const fe="[DEFAULT]";/**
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
 */class nr{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new Fn;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(r){if(s)return null;throw r}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(rr(e))try{this.getOrInitializeService({instanceIdentifier:fe})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(t);try{const a=this.getOrInitializeService({instanceIdentifier:r});s.resolve(a)}catch{}}}}clearInstance(e=fe){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=fe){return this.instances.has(e)}getOptions(e=fe){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[a,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(a);s===c&&o.resolve(r)}return r}onInit(e,t){const s=this.normalizeInstanceIdentifier(t),r=this.onInitCallbacks.get(s)??new Set;r.add(e),this.onInitCallbacks.set(s,r);const a=this.instances.get(s);return a&&e(a,s),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:sr(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=fe){return this.component?this.component.multipleInstances?e:fe:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function sr(n){return n===fe?void 0:n}function rr(n){return n.instantiationMode==="EAGER"}/**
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
 */class ir{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new nr(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var x;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(x||(x={}));const ar={debug:x.DEBUG,verbose:x.VERBOSE,info:x.INFO,warn:x.WARN,error:x.ERROR,silent:x.SILENT},or=x.INFO,cr={[x.DEBUG]:"log",[x.VERBOSE]:"log",[x.INFO]:"info",[x.WARN]:"warn",[x.ERROR]:"error"},lr=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),r=cr[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Bn{constructor(e){this.name=e,this._logLevel=or,this._logHandler=lr,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in x))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?ar[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,x.DEBUG,...e),this._logHandler(this,x.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,x.VERBOSE,...e),this._logHandler(this,x.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,x.INFO,...e),this._logHandler(this,x.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,x.WARN,...e),this._logHandler(this,x.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,x.ERROR,...e),this._logHandler(this,x.ERROR,...e)}}const dr=(n,e)=>e.some(t=>n instanceof t);let Yt,Xt;function ur(){return Yt||(Yt=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function hr(){return Xt||(Xt=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const $n=new WeakMap,Tt=new WeakMap,Vn=new WeakMap,It=new WeakMap,Lt=new WeakMap;function mr(n){const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("success",a),n.removeEventListener("error",o)},a=()=>{t(ue(n.result)),r()},o=()=>{s(n.error),r()};n.addEventListener("success",a),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&$n.set(t,n)}).catch(()=>{}),Lt.set(e,n),e}function fr(n){if(Tt.has(n))return;const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("complete",a),n.removeEventListener("error",o),n.removeEventListener("abort",o)},a=()=>{t(),r()},o=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",a),n.addEventListener("error",o),n.addEventListener("abort",o)});Tt.set(n,e)}let At={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Tt.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Vn.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ue(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function pr(n){At=n(At)}function gr(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(_t(this),e,...t);return Vn.set(s,e.sort?e.sort():[e]),ue(s)}:hr().includes(n)?function(...e){return n.apply(_t(this),e),ue($n.get(this))}:function(...e){return ue(n.apply(_t(this),e))}}function br(n){return typeof n=="function"?gr(n):(n instanceof IDBTransaction&&fr(n),dr(n,ur())?new Proxy(n,At):n)}function ue(n){if(n instanceof IDBRequest)return mr(n);if(It.has(n))return It.get(n);const e=br(n);return e!==n&&(It.set(n,e),Lt.set(e,n)),e}const _t=n=>Lt.get(n);function yr(n,e,{blocked:t,upgrade:s,blocking:r,terminated:a}={}){const o=indexedDB.open(n,e),c=ue(o);return s&&o.addEventListener("upgradeneeded",l=>{s(ue(o.result),l.oldVersion,l.newVersion,ue(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{a&&l.addEventListener("close",()=>a()),r&&l.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const Ir=["get","getKey","getAll","getAllKeys","count"],_r=["put","add","delete","clear"],wt=new Map;function Qt(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(wt.get(e))return wt.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,r=_r.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||Ir.includes(t)))return;const a=async function(o,...c){const l=this.transaction(o,r?"readwrite":"readonly");let d=l.store;return s&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),r&&l.done]))[0]};return wt.set(e,a),a}pr(n=>({...n,get:(e,t,s)=>Qt(e,t)||n.get(e,t,s),has:(e,t)=>!!Qt(e,t)||n.has(e,t)}));/**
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
 */class wr{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Er(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function Er(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Ct="@firebase/app",Zt="0.16.2";/**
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
 */const ee=new Bn("@firebase/app"),vr="@firebase/app-compat",xr="@firebase/analytics-compat",Sr="@firebase/analytics",Nr="@firebase/app-check-compat",Tr="@firebase/app-check",Ar="@firebase/auth",Cr="@firebase/auth-compat",Rr="@firebase/database",kr="@firebase/data-connect",Pr="@firebase/database-compat",Or="@firebase/functions",Dr="@firebase/functions-compat",jr="@firebase/installations",Mr="@firebase/installations-compat",Lr="@firebase/messaging",Ur="@firebase/messaging-compat",Fr="@firebase/performance",Br="@firebase/performance-compat",$r="@firebase/remote-config",Vr="@firebase/remote-config-compat",Hr="@firebase/storage",Wr="@firebase/storage-compat",qr="@firebase/firestore",zr="@firebase/ai",Gr="@firebase/firestore-compat",Kr="firebase",Jr="12.19.0";/**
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
 */const Rt="[DEFAULT]",Yr={[Ct]:"fire-core",[vr]:"fire-core-compat",[Sr]:"fire-analytics",[xr]:"fire-analytics-compat",[Tr]:"fire-app-check",[Nr]:"fire-app-check-compat",[Ar]:"fire-auth",[Cr]:"fire-auth-compat",[Rr]:"fire-rtdb",[kr]:"fire-data-connect",[Pr]:"fire-rtdb-compat",[Or]:"fire-fn",[Dr]:"fire-fn-compat",[jr]:"fire-iid",[Mr]:"fire-iid-compat",[Lr]:"fire-fcm",[Ur]:"fire-fcm-compat",[Fr]:"fire-perf",[Br]:"fire-perf-compat",[$r]:"fire-rc",[Vr]:"fire-rc-compat",[Hr]:"fire-gcs",[Wr]:"fire-gcs-compat",[qr]:"fire-fst",[Gr]:"fire-fst-compat",[zr]:"fire-vertex","fire-js":"fire-js",[Kr]:"fire-js-all"};/**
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
 */const it=new Map,Xr=new Map,kt=new Map;function en(n,e){try{n.container.addComponent(e)}catch(t){ee.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function $e(n){const e=n.name;if(kt.has(e))return ee.debug(`There were multiple attempts to register component ${e}.`),!1;kt.set(e,n);for(const t of it.values())en(t,n);for(const t of Xr.values())en(t,n);return!0}function Hn(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function F(n){return n==null?!1:n.settings!==void 0}/**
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
 */const Qr={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Y=new We("app","Firebase",Qr);/**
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
 */class Zr{constructor(e,t,s){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Ae("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Y.create("app-deleted",{appName:this._name})}}/**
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
 */const ze=Jr;function Wn(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s={name:Rt,automaticDataCollectionEnabled:!0,...e},r=s.name;if(typeof r!="string"||!r)throw Y.create("bad-app-name",{appName:String(r)});if(t||(t=Ln()),!t)throw Y.create("no-options");const a=it.get(r);if(a)if(Te(t,a.options)){if(Te(s,a.config))return a;throw Y.create("duplicate-app",{appName:r,mismatchedParam:"config",oldValue:JSON.stringify(a.config),newValue:JSON.stringify(s)})}else throw Y.create("duplicate-app",{appName:r,mismatchedParam:"options",oldValue:JSON.stringify(a.options),newValue:JSON.stringify(t)});const o=new ir(r);for(const l of kt.values())o.addComponent(l);const c=new Zr(t,s,o);return it.set(r,c),c}function ei(n=Rt){const e=it.get(n);if(!e&&n===Rt&&Ln())return Wn();if(!e)throw Y.create("no-app",{appName:n});return e}function Ee(n,e,t){let s=Yr[n]??n;t&&(s+=`-${t}`);const r=s.match(/\s|\//),a=e.match(/\s|\//);if(r||a){const o=[`Unable to register library "${s}" with version "${e}":`];r&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),r&&a&&o.push("and"),a&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ee.warn(o.join(" "));return}$e(new Ae(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const ti="firebase-heartbeat-database",ni=1,Ve="firebase-heartbeat-store";let Et=null;function qn(){return Et||(Et=yr(ti,ni,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ve)}catch(t){console.warn(t)}}}}).catch(n=>{throw Y.create("idb-open",{originalErrorMessage:n.message})})),Et}async function si(n){try{const t=(await qn()).transaction(Ve),s=await t.objectStore(Ve).get(zn(n));return await t.done,s}catch(e){if(e instanceof he)ee.warn(e.message);else{const t=Y.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});ee.warn(t.message)}}}async function tn(n,e){try{const s=(await qn()).transaction(Ve,"readwrite");await s.objectStore(Ve).put(e,zn(n)),await s.done}catch(t){if(t instanceof he)ee.warn(t.message);else{const s=Y.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});ee.warn(s.message)}}}function zn(n){return`${n.name}!${n.options.appId}`}/**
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
 */const ri=1024,ii=30;class ai{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new ci(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),a=nn();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===a||this._heartbeatsCache.heartbeats.some(o=>o.date===a))return;if(this._heartbeatsCache.heartbeats.push({date:a,agent:r}),this._heartbeatsCache.heartbeats.length>ii){const o=li(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){ee.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=nn(),{heartbeatsToSend:s,unsentEntries:r}=oi(this._heartbeatsCache.heartbeats),a=jn(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),a}catch(t){return ee.warn(t),""}}}function nn(){return new Date().toISOString().substring(0,10)}function oi(n,e=ri){const t=[];let s=n.slice();for(const r of n){const a=t.find(o=>o.agent===r.agent);if(a){if(a.dates.push(r.date),sn(t)>e){a.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),sn(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class ci{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Gs()?Ks().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await si(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return tn(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return tn(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function sn(n){return jn(JSON.stringify({version:2,heartbeats:n})).length}function li(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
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
 */function di(n){$e(new Ae("platform-logger",e=>new wr(e),"PRIVATE")),$e(new Ae("heartbeat",e=>new ai(e),"PRIVATE")),Ee(Ct,Zt,n),Ee(Ct,Zt,"esm2020"),Ee("fire-js","")}/**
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
 */di("");function Gn(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const ui=Gn,Kn=new We("auth","Firebase",Gn());/**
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
 */const at=new Bn("@firebase/auth");function et(n,...e){at.logLevel<=x.WARN&&at.warn(`Auth (${ze}): ${n}`,...e)}function tt(n,...e){at.logLevel<=x.ERROR&&at.error(`Auth (${ze}): ${n}`,...e)}/**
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
 */function B(n,...e){throw Ut(n,...e)}function H(n,...e){return Ut(n,...e)}function ft(n,e,t){const s={...ui(),[e]:t};return new We("auth","Firebase",s).create(e,{appName:n.name})}function Z(n){return ft(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function hi(n,e,t){const s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&B(n,"argument-error"),ft(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Ut(n,...e){if(typeof n!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return Kn.create(n,...e)}function g(n,e,...t){if(!n)throw Ut(e,...t)}function X(n){const e="INTERNAL ASSERTION FAILED: "+n;throw tt(e),new Error(e)}function te(n,e){n||X(e)}/**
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
 */function Pt(){var n;return typeof self<"u"&&((n=self.location)==null?void 0:n.href)||""}function mi(){return rn()==="http:"||rn()==="https:"}function rn(){var n;return typeof self<"u"&&((n=self.location)==null?void 0:n.protocol)||null}/**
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
 */function fi(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(mi()||Ws()||"connection"in navigator)?navigator.onLine:!0}function pi(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class Ge{constructor(e,t){this.shortDelay=e,this.longDelay=t,te(t>e,"Short delay should be less than long delay!"),this.isMobile=Vs()||qs()}get(){return fi()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Ft(n,e){te(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class Jn{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;X("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;X("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;X("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const gi={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const bi=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],yi=new Ge(3e4,6e4);function ne(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function G(n,e,t,s,r={}){return Yn(n,r,async()=>{let a={},o={};s&&(e==="GET"?o=s:a={body:JSON.stringify(s)});const c=qe({...o,key:n.config.apiKey}).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const d={method:e,headers:l,...a};return Hs()||(d.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&Mt(n.emulatorConfig.host)&&(d.credentials="include"),Jn.fetch()(await Xn(n,n.config.apiHost,t,c),d)})}async function Yn(n,e,t){n._canInitEmulator=!1;const s={...gi,...e};try{const r=new _i(n),a=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();const o=await a.json();if("needConfirmation"in o)throw Ze(n,"account-exists-with-different-credential",o);if(a.ok&&!("errorMessage"in o))return o;{const c=a.ok?o.errorMessage:o.error.message,[l,d]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ze(n,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Ze(n,"email-already-in-use",o);if(l==="USER_DISABLED")throw Ze(n,"user-disabled",o);const u=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw ft(n,u,d);B(n,u)}}catch(r){if(r instanceof he)throw r;B(n,"network-request-failed",{message:String(r)})}}async function Ke(n,e,t,s,r={}){const a=await G(n,e,t,s,r);return"mfaPendingCredential"in a&&B(n,"multi-factor-auth-required",{_serverResponse:a}),a}async function Xn(n,e,t,s){const r=`${e}${t}?${s}`,a=n,o=a.config.emulator?Ft(n.config,r):`${n.config.apiScheme}://${r}`;return bi.includes(t)&&(await a._persistenceManagerAvailable,a._getPersistenceType()==="COOKIE")?a._getPersistence()._getFinalTarget(o).toString():o}function Ii(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class _i{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(H(this.auth,"network-request-failed")),yi.get())})}}function Ze(n,e,t){const s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const r=H(n,e,s);return r.customData._tokenResponse=t,r}function an(n){return n!==void 0&&n.enterprise!==void 0}class wi{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Ii(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Ei(n,e){return G(n,"GET","/v2/recaptchaConfig",ne(n,e))}/**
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
 */async function vi(n,e){return G(n,"POST","/v1/accounts:delete",e)}async function ot(n,e){return G(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ue(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function xi(n,e=!1){const t=z(n),s=await t.getIdToken(e),r=Bt(s);g(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");const a=typeof r.firebase=="object"?r.firebase:void 0,o=a==null?void 0:a.sign_in_provider;return{claims:r,token:s,authTime:Ue(vt(r.auth_time)),issuedAtTime:Ue(vt(r.iat)),expirationTime:Ue(vt(r.exp)),signInProvider:o||null,signInSecondFactor:(a==null?void 0:a.sign_in_second_factor)||null}}function vt(n){return Number(n)*1e3}function Bt(n){const[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return tt("JWT malformed, contained fewer than 3 sections"),null;try{const r=Mn(t);return r?JSON.parse(r):(tt("Failed to decode base64 JWT payload"),null)}catch(r){return tt("Caught error parsing JWT payload as JSON",r==null?void 0:r.toString()),null}}function on(n){const e=Bt(n);return g(e,"internal-error"),g(typeof e.exp<"u","internal-error"),g(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Ce(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof he&&Si(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function Si({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class Ni{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Ot{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ue(this.lastLoginAt),this.creationTime=Ue(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function ct(n){var p;const e=n.auth,t=await n.getIdToken(),s=await Ce(n,ot(e,{idToken:t}));g(s==null?void 0:s.users.length,e,"internal-error");const r=s.users[0];n._notifyReloadListener(r);const a=(p=r.providerUserInfo)!=null&&p.length?Qn(r.providerUserInfo):[],o=Ai(n.providerData,a),c=n.isAnonymous,l=!(n.email&&r.passwordHash)&&!(o!=null&&o.length),d=c?l:!1,u={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:o,metadata:new Ot(r.createdAt,r.lastLoginAt),isAnonymous:d};Object.assign(n,u)}async function Ti(n){const e=z(n);await ct(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Ai(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function Qn(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function Ci(n,e){const t=await Yn(n,{},async()=>{const s=qe({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:a}=n.config,o=await Xn(n,r,"/v1/token",`key=${a}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:c,body:s};return n.emulatorConfig&&Mt(n.emulatorConfig.host)&&(l.credentials="include"),Jn.fetch()(o,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Ri(n,e){return G(n,"POST","/v2/accounts:revokeToken",ne(n,e))}/**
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
 */class ve{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){g(e.idToken,"internal-error"),g(typeof e.idToken<"u","internal-error"),g(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):on(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){g(e.length!==0,"internal-error");const t=on(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(g(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:r,expiresIn:a}=await Ci(e,t);this.updateTokensAndExpiration(s,r,Number(a))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:r,expirationTime:a}=t,o=new ve;return s&&(g(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),r&&(g(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),a&&(g(typeof a=="number","internal-error",{appName:e}),o.expirationTime=a),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ve,this.toJSON())}_performRefresh(){return X("not implemented")}}/**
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
 */function ie(n,e){g(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class V{constructor({uid:e,auth:t,stsTokenManager:s,...r}){this.providerId="firebase",this.proactiveRefresh=new Ni(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new Ot(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const t=await Ce(this,this.stsTokenManager.getToken(this.auth,e));return g(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return xi(this,e)}reload(){return Ti(this)}_assign(e){this!==e&&(g(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new V({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){g(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await ct(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(F(this.auth.app))return Promise.reject(Z(this.auth));const e=await this.getIdToken();return await Ce(this,vi(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const s=t.displayName??void 0,r=t.email??void 0,a=t.phoneNumber??void 0,o=t.photoURL??void 0,c=t.tenantId??void 0,l=t._redirectEventId??void 0,d=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:p,emailVerified:I,isAnonymous:y,providerData:w,stsTokenManager:A}=t;g(p&&A,e,"internal-error");const _=ve.fromJSON(this.name,A);g(typeof p=="string",e,"internal-error"),ie(s,e.name),ie(r,e.name),g(typeof I=="boolean",e,"internal-error"),g(typeof y=="boolean",e,"internal-error"),ie(a,e.name),ie(o,e.name),ie(c,e.name),ie(l,e.name),ie(d,e.name),ie(u,e.name);const k=new V({uid:p,auth:e,email:r,emailVerified:I,displayName:s,isAnonymous:y,photoURL:o,phoneNumber:a,tenantId:c,stsTokenManager:_,createdAt:d,lastLoginAt:u});return w&&Array.isArray(w)&&(k.providerData=w.map(E=>({...E}))),l&&(k._redirectEventId=l),k}static async _fromIdTokenResponse(e,t,s=!1){const r=new ve;r.updateFromServerResponse(t);const a=new V({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await ct(a),a}static async _fromGetAccountInfoResponse(e,t,s){const r=t.users[0];g(r.localId!==void 0,"internal-error");const a=r.providerUserInfo!==void 0?Qn(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!(a!=null&&a.length),c=new ve;c.updateFromIdToken(s);const l=new V({uid:r.localId,auth:e,stsTokenManager:c,isAnonymous:o}),d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new Ot(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!(a!=null&&a.length)};return Object.assign(l,d),l}}/**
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
 */const cn=new Map;function Q(n){te(n instanceof Function,"Expected a class definition");let e=cn.get(n);return e?(te(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,cn.set(n,e),e)}/**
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
 */class Zn{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Zn.type="NONE";const ln=Zn;/**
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
 */function nt(n,e,t){return`firebase:${n}:${e}:${t}`}class be{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;const{config:r,name:a}=this.auth;this.fullUserKey=nt(this.userKey,r.apiKey,a),this.fullPersistenceKey=nt("persistence",r.apiKey,a),this.boundEventHandler=t._onStorageEvent.bind(t);try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await ot(this.auth,{idToken:e}).catch(()=>{});return t?V._fromGetAccountInfoResponse(this.auth,t,e):null}return V._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,s="authUser"){if(!t.length)return new be(Q(ln),e,s);const r=(await Promise.all(t.map(async d=>{try{if(await d._isAvailable())return d}catch{return}}))).filter(d=>d);let a=r[0]||Q(ln);const o=nt(s,e.config.apiKey,e.name);let c=null;for(const d of t)try{const u=await d._get(o);if(u){let p;if(typeof u=="string"){const I=await ot(e,{idToken:u}).catch(()=>{});if(!I)break;p=await V._fromGetAccountInfoResponse(e,I,u)}else p=V._fromJSON(e,u);d!==a&&(c=p),a=d;break}}catch{}const l=r.filter(d=>d._shouldAllowMigration);return!a._shouldAllowMigration||!l.length?new be(a,e,s):(a=l[0],c&&await a._set(o,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==a)try{await d._remove(o)}catch{}})),new be(a,e,s))}}/**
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
 */function dn(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ss(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(es(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(is(e))return"Blackberry";if(as(e))return"Webos";if(ts(e))return"Safari";if((e.includes("chrome/")||ns(e))&&!e.includes("edge/"))return"Chrome";if(rs(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function es(n=M()){return/firefox\//i.test(n)}function ts(n=M()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ns(n=M()){return/crios\//i.test(n)}function ss(n=M()){return/iemobile/i.test(n)}function rs(n=M()){return/android/i.test(n)}function is(n=M()){return/blackberry/i.test(n)}function as(n=M()){return/webos/i.test(n)}function $t(n=M()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function ki(n=M()){var e;return $t(n)&&!!((e=window.navigator)!=null&&e.standalone)}function Pi(){return zs()&&document.documentMode===10}function os(n=M()){return $t(n)||rs(n)||as(n)||is(n)||/windows phone/i.test(n)||ss(n)}/**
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
 */function cs(n,e=[]){let t;switch(n){case"Browser":t=dn(M());break;case"Worker":t=`${dn(M())}-${n}`;break;default:t=n}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${ze}/${s}`}/**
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
 */class Oi{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=a=>new Promise((o,c)=>{try{const l=e(a);o(l)}catch(l){c(l)}});s.onAbort=t,this.queue.push(s);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function Di(n,e={}){return G(n,"GET","/v2/passwordPolicy",ne(n,e))}/**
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
 */const ji=6;class Mi{constructor(e){var s;const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??ji,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,a){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=a))}}/**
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
 */class Li{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new un(this),this.idTokenSubscription=new un(this),this.beforeStateQueue=new Oi(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Kn,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(a=>this._resolvePersistenceManagerAvailable=a)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Q(t)),this._initializationPromise=this.queue(async()=>{var s,r,a;if(!this._deleted){try{this.persistenceManager=await be.create(this,e)}catch(o){et(`Failed to initialize persistence: ${o}`),this.persistenceManager=await be.create(this,[])}finally{(s=this._resolvePersistenceManagerAvailable)==null||s.call(this)}if(!this._deleted){if((r=this._popupRedirectResolver)!=null&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(o){et(`Failed to initialize current user: ${o}`),await this.directlySetCurrentUser(null).catch(()=>{})}this.lastNotifiedUid=((a=this.currentUser)==null?void 0:a.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await ot(this,{idToken:e}),s=await V._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var a;if(F(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let s=t,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(a=this.redirectUser)==null?void 0:a._redirectEventId,c=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&(l!=null&&l.user)&&(s=l.user,r=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return g(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ct(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=pi()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(F(this.app))return Promise.reject(Z(this));const t=e?z(e):null;return t&&g(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&g(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return F(this.app)?Promise.reject(Z(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return F(this.app)?Promise.reject(Z(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Q(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Di(this),t=new Mi(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new We("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await Ri(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Q(e)||this._popupRedirectResolver;g(t,this,"argument-error"),this.redirectPersistenceManager=await be.create(this,[Q(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)==null?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((t=this.currentUser)==null?void 0:t.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};const a=typeof t=="function"?t:t.next.bind(t);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(g(c,this,"internal-error"),c.then(()=>{o||a(this.currentUser)}).catch(l=>{if(!o)if(typeof t!="function"&&t.error)t.error(l);else if(s)s(l);else throw l}),typeof t=="function"){const l=e.addObserver(t,s,r);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){if(this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,this.persistenceManager)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(t){const s=(t==null?void 0:t.message)||String(t),r=ft(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw r.customData={originalError:t},r}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return g(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=cs(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var r;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await((r=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:r.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){var t;if(F(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&et(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function se(n){return z(n)}class un{constructor(e){this.auth=e,this.observer=null,this.addObserver=Qs(t=>this.observer=t)}get next(){return g(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let pt={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Ui(n){pt=n}function ls(n){return pt.loadJS(n)}function Fi(){return pt.recaptchaEnterpriseScript}function Bi(){return pt.gapiScript}function $i(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class Vi{constructor(){this.enterprise=new Hi}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Hi{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}/**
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
 */const Wi="recaptcha-enterprise",ds="NO_RECAPTCHA",hn="onFirebaseAuthREInstanceReady";class ae{constructor(e){this.type=Wi,this.auth=se(e)}async verify(e="verify",t=!1){async function s(a){if(!t){if(a.tenantId==null&&a._agentRecaptchaConfig!=null)return a._agentRecaptchaConfig.siteKey;if(a.tenantId!=null&&a._tenantRecaptchaConfigs[a.tenantId]!==void 0)return a._tenantRecaptchaConfigs[a.tenantId].siteKey}return new Promise(async(o,c)=>{Ei(a,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const d=new wi(l);return a.tenantId==null?a._agentRecaptchaConfig=d:a._tenantRecaptchaConfigs[a.tenantId]=d,o(d.siteKey)}}).catch(l=>{c(l)})})}function r(a,o,c){const l=window.grecaptcha;an(l)?l.enterprise.ready(()=>{l.enterprise.execute(a,{action:e}).then(d=>{o(d)}).catch(()=>{o(ds)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Vi().execute("siteKey",{action:"verify"}):new Promise((a,o)=>{s(this.auth).then(async c=>{if(!t&&an(window.grecaptcha)&&ae.scriptInjectionDeferred)await ae.scriptInjectionDeferred.promise,r(c,a,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=Fi();l.length!==0&&(l+=c+`&onload=${hn}`),ae.scriptInjectionDeferred=new Fn,window[hn]=()=>{var d;(d=ae.scriptInjectionDeferred)==null||d.resolve()},ls(l).then(()=>{var d;return(d=ae.scriptInjectionDeferred)==null?void 0:d.promise}).then(()=>{r(c,a,o)}).catch(d=>{o(d)})}}).catch(c=>{o(c)})})}}ae.scriptInjectionDeferred=null;async function mn(n,e,t,s=!1,r=!1){const a=new ae(n);let o;if(r)o=ds;else try{o=await a.verify(t)}catch{o=await a.verify(t,!0)}const c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){const l=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){const l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return s?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function lt(n,e,t,s,r){var a;if((a=n._getRecaptchaConfig())!=null&&a.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await mn(n,e,t,t==="getOobCode");return s(n,o)}else return s(n,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const c=await mn(n,e,t,t==="getOobCode");return s(n,c)}else return Promise.reject(o)})}/**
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
 */function qi(n,e){const t=Hn(n,"auth");if(t.isInitialized()){const r=t.getImmediate(),a=t.getOptions();if(Te(a,e??{}))return r;B(r,"already-initialized")}return t.initialize({options:e})}function zi(n,e){const t=(e==null?void 0:e.persistence)||[],s=(Array.isArray(t)?t:[t]).map(Q);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function Gi(n,e,t){const s=se(n);g(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const r=!1,a=us(e),{host:o,port:c}=Ki(e),l=c===null?"":`:${c}`,d={url:`${a}//${o}${l}/`},u=Object.freeze({host:o,port:c,protocol:a.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){g(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),g(Te(d,s.config.emulator)&&Te(u,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=u,s.settings.appVerificationDisabledForTesting=!0,Mt(o)?tr(`${a}//${o}${l}`):Ji()}function us(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Ki(n){const e=us(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){const a=r[1];return{host:a,port:fn(s.substr(a.length+1))}}else{const[a,o]=s.split(":");return{host:a,port:fn(o)}}}function fn(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function Ji(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Vt{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return X("not implemented")}_getIdTokenResponse(e){return X("not implemented")}_linkToIdToken(e,t){return X("not implemented")}_getReauthenticationResolver(e){return X("not implemented")}}async function Yi(n,e){return G(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function Xi(n,e){return Ke(n,"POST","/v1/accounts:signInWithPassword",ne(n,e))}async function Qi(n,e){return G(n,"POST","/v1/accounts:sendOobCode",ne(n,e))}async function Zi(n,e){return Qi(n,e)}/**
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
 */async function ea(n,e){return Ke(n,"POST","/v1/accounts:signInWithEmailLink",ne(n,e))}async function ta(n,e){return Ke(n,"POST","/v1/accounts:signInWithEmailLink",ne(n,e))}/**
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
 */class He extends Vt{constructor(e,t,s,r=null){super("password",s),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new He(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new He(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return lt(e,t,"signInWithPassword",Xi);case"emailLink":return ea(e,{email:this._email,oobCode:this._password});default:B(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return lt(e,s,"signUpPassword",Yi);case"emailLink":return ta(e,{idToken:t,email:this._email,oobCode:this._password});default:B(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function xe(n,e){return Ke(n,"POST","/v1/accounts:signInWithIdp",ne(n,e))}/**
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
 */const na="http://localhost";class Ie extends Vt{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Ie(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):B("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r,...a}=t;if(!s||!r)return null;const o=new Ie(s,r);return o.idToken=a.idToken||void 0,o.accessToken=a.accessToken||void 0,o.secret=a.secret,o.nonce=a.nonce,o.pendingToken=a.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return xe(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,xe(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,xe(e,t)}buildRequest(){const e={requestUri:na,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=qe(t)}return e}}/**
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
 */function sa(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function ra(n){const e=je(Me(n)).link,t=e?je(Me(e)).deep_link_id:null,s=je(Me(n)).deep_link_id;return(s?je(Me(s)).link:null)||s||t||e||n}class Ht{constructor(e){const t=je(Me(e)),s=t.apiKey??null,r=t.oobCode??null,a=sa(t.mode??null);g(s&&r&&a,"argument-error"),this.apiKey=s,this.operation=a,this.code=r,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){const t=ra(e);try{return new Ht(t)}catch{return null}}}/**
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
 */class ke{constructor(){this.providerId=ke.PROVIDER_ID}static credential(e,t){return He._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const s=Ht.parseLink(t);return g(s,"argument-error"),He._fromEmailAndCode(e,s.code,s.tenantId)}}ke.PROVIDER_ID="password";ke.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ke.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class Wt{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Je extends Wt{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class oe extends Je{constructor(){super("facebook.com")}static credential(e){return Ie._fromParams({providerId:oe.PROVIDER_ID,signInMethod:oe.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return oe.credentialFromTaggedObject(e)}static credentialFromError(e){return oe.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return oe.credential(e.oauthAccessToken)}catch{return null}}}oe.FACEBOOK_SIGN_IN_METHOD="facebook.com";oe.PROVIDER_ID="facebook.com";/**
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
 */class K extends Je{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ie._fromParams({providerId:K.PROVIDER_ID,signInMethod:K.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return K.credentialFromTaggedObject(e)}static credentialFromError(e){return K.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return K.credential(t,s)}catch{return null}}}K.GOOGLE_SIGN_IN_METHOD="google.com";K.PROVIDER_ID="google.com";/**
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
 */class ce extends Je{constructor(){super("github.com")}static credential(e){return Ie._fromParams({providerId:ce.PROVIDER_ID,signInMethod:ce.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return ce.credentialFromTaggedObject(e)}static credentialFromError(e){return ce.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return ce.credential(e.oauthAccessToken)}catch{return null}}}ce.GITHUB_SIGN_IN_METHOD="github.com";ce.PROVIDER_ID="github.com";/**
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
 */class le extends Je{constructor(){super("twitter.com")}static credential(e,t){return Ie._fromParams({providerId:le.PROVIDER_ID,signInMethod:le.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return le.credentialFromTaggedObject(e)}static credentialFromError(e){return le.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return le.credential(t,s)}catch{return null}}}le.TWITTER_SIGN_IN_METHOD="twitter.com";le.PROVIDER_ID="twitter.com";/**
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
 */async function ia(n,e){return Ke(n,"POST","/v1/accounts:signUp",ne(n,e))}/**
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
 */class _e{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){const a=await V._fromIdTokenResponse(e,s,r),o=pn(s);return new _e({user:a,providerId:o,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const r=pn(s);return new _e({user:e,providerId:r,_tokenResponse:s,operationType:t})}}function pn(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class dt extends he{constructor(e,t,s,r){super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,dt.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new dt(e,t,s,r)}}function hs(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(a=>{throw a.code==="auth/multi-factor-auth-required"?dt._fromErrorAndOperation(n,a,e,s):a})}async function aa(n,e,t=!1){const s=await Ce(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return _e._forOperation(n,"link",s)}/**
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
 */async function oa(n,e,t=!1){const{auth:s}=n;if(F(s.app))return Promise.reject(Z(s));const r="reauthenticate";try{const a=await Ce(n,hs(s,r,e,n),t);g(a.idToken,s,"internal-error");const o=Bt(a.idToken);g(o,s,"internal-error");const{sub:c}=o;return g(n.uid===c,s,"user-mismatch"),_e._forOperation(n,r,a)}catch(a){throw(a==null?void 0:a.code)==="auth/user-not-found"&&B(s,"user-mismatch"),a}}/**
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
 */async function ms(n,e,t=!1){if(F(n.app))return Promise.reject(Z(n));const s="signIn",r=await hs(n,s,e),a=await _e._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(a.user),a}async function ca(n,e){return ms(se(n),e)}/**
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
 */async function fs(n){const e=se(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function la(n,e,t){const s=se(n);await lt(s,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",Zi)}async function da(n,e,t){if(F(n.app))return Promise.reject(Z(n));const s=se(n),o=await lt(s,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",ia).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&fs(n),l}),c=await _e._fromIdTokenResponse(s,"signIn",o);return await s._updateCurrentUser(c.user),c}function ua(n,e,t){return F(n.app)?Promise.reject(Z(n)):ca(z(n),ke.credential(e,t)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&fs(n),s})}/**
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
 */async function ha(n,e){return G(n,"POST","/v1/accounts:update",e)}/**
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
 */async function ma(n,e){const{displayName:t,photoURL:s}=e;if(t===void 0&&s===void 0)return;const r=z(n),o={idToken:await r.getIdToken(),displayName:t,photoUrl:s,returnSecureToken:!0},c=await Ce(r,ha(r.auth,o));r.displayName=c.displayName||null,r.photoURL=c.photoUrl||null;const l=r.providerData.find(({providerId:d})=>d==="password");l&&(l.displayName=r.displayName,l.photoURL=r.photoURL),await r._updateTokensIfNecessary(c)}function fa(n,e,t,s){return z(n).onIdTokenChanged(e,t,s)}function pa(n,e,t){return z(n).beforeAuthStateChanged(e,t)}function ga(n,e,t,s){return z(n).onAuthStateChanged(e,t,s)}function ba(n){return z(n).signOut()}const ut="__sak";/**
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
 */class ps{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ut,"1"),this.storage.removeItem(ut),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const ya=1e3,Ia=10;class gs extends ps{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=os(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}const s=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const o=this.storage.getItem(s);!t&&this.localCache[s]===o||this.notifyListeners(s,o)},a=this.storage.getItem(s);Pi()&&a!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,Ia):r()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},ya)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}gs.type="LOCAL";const _a=gs;/**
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
 */class bs extends ps{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}bs.type="SESSION";const ys=bs;/**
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
 */function wa(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class gt{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;const s=new gt(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:r,data:a}=t.data,o=this.handlersMap[r];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});const c=Array.from(o).map(async d=>d(t.origin,a)),l=await wa(c);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}gt.receivers=[];/**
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
 */function qt(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class Ea{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let a,o;return new Promise((c,l)=>{const d=qt("",20);r.port1.start();const u=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:r,onMessage(p){const I=p;if(I.data.eventId===d)switch(I.data.status){case"ack":clearTimeout(u),a=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(a),c(I.data.response);break;default:clearTimeout(u),clearTimeout(a),l(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function q(){return window}function va(n){q().location.href=n}/**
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
 */function Is(){return typeof q().WorkerGlobalScope<"u"&&typeof q().importScripts=="function"}async function xa(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Sa(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)==null?void 0:n.controller)||null}function Na(){return Is()?self:null}/**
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
 */const _s="firebaseLocalStorageDb",Ta=1,ht="firebaseLocalStorage",ws="fbase_key";class Ye{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function bt(n,e){return n.transaction([ht],e?"readwrite":"readonly").objectStore(ht)}function Aa(){const n=indexedDB.deleteDatabase(_s);return new Ye(n).toPromise()}function Es(){const n=indexedDB.open(_s,Ta);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const s=n.result;try{s.createObjectStore(ht,{keyPath:ws})}catch(r){t(r)}}),n.addEventListener("success",async()=>{const s=n.result;s.objectStoreNames.contains(ht)?e(s):(s.close(),await Aa(),e(await Es()))})})}async function gn(n,e,t){const s=bt(n,!0).put({[ws]:e,value:t});return new Ye(s).toPromise()}async function Ca(n,e){const t=bt(n,!1).get(e),s=await new Ye(t).toPromise();return s===void 0?null:s.value}function bn(n,e){const t=bt(n,!0).delete(e);return new Ye(t).toPromise()}const Ra=800,ka=3;class vs{registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow))}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow))}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopPolling(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&(this.isClosing=!1,Object.keys(this.listeners).length>0&&this.startPolling())},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.dbPromise?this.dbPromise:(this.dbPromise=Es(),this.dbPromise.catch(()=>{this.dbPromise=null}),this.dbPromise)}async _withRetries(e){let t=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(t++>ka)throw s;if(this.dbPromise){const r=this.dbPromise;this.dbPromise=null;try{(await r).close()}catch{}}}}async initializeServiceWorkerMessaging(){return Is()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=gt._getInstance(Na()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,s;if(this.activeServiceWorker=await xa(),!this.activeServiceWorker)return;this.sender=new Ea(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(s=e[0])!=null&&s.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Sa()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{return indexedDB?(await this._withRetries(async e=>{await gn(e,ut,"1"),await bn(e,ut)}),!0):!1}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>gn(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(s=>Ca(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>bn(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){if(this.isClosing)return[];try{const e=await this._withRetries(r=>{const a=bt(r,!1).getAll();return new Ye(a).toPromise()});if(this.isClosing)return[];if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],s=new Set;if(e.length!==0)for(const{fbase_key:r,value:a}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(a)&&(this.notifyListeners(r,a),t.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}catch(e){return this.isClosing||et(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Ra)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.startPolling(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopPolling(),this.unregisterLifecycleListeners())}}vs.type="LOCAL";const Pa=vs;new Ge(3e4,6e4);/**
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
 */function xs(n,e){return e?Q(e):(g(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class zt extends Vt{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return xe(e,this._buildIdpRequest())}_linkToIdToken(e,t){return xe(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return xe(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function Oa(n){return ms(n.auth,new zt(n),n.bypassAuthState)}function Da(n){const{auth:e,user:t}=n;return g(t,e,"internal-error"),oa(t,new zt(n),n.bypassAuthState)}async function ja(n){const{auth:e,user:t}=n;return g(t,e,"internal-error"),aa(t,new zt(n),n.bypassAuthState)}/**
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
 */class Ss{constructor(e,t,s,r,a=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=a,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:s,postBody:r,tenantId:a,error:o,type:c}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:t,sessionId:s,tenantId:a||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Oa;case"linkViaPopup":case"linkViaRedirect":return ja;case"reauthViaPopup":case"reauthViaRedirect":return Da;default:B(this.auth,"internal-error")}}resolve(e){te(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){te(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const Ma=new Ge(2e3,1e4);async function La(n,e,t){if(F(n.app))return Promise.reject(H(n,"operation-not-supported-in-this-environment"));const s=se(n);hi(n,e,Wt);const r=xs(s,t);return new pe(s,"signInViaPopup",e,r).executeNotNull()}class pe extends Ss{constructor(e,t,s,r,a){super(e,t,r,a),this.provider=s,this.authWindow=null,this.pollId=null,pe.currentPopupAction&&pe.currentPopupAction.cancel(),pe.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return g(e,this.auth,"internal-error"),e}async onExecution(){te(this.filter.length===1,"Popup operations only handle one event");const e=qt();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(H(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(H(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,pe.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,s;if((s=(t=this.authWindow)==null?void 0:t.window)!=null&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(H(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Ma.get())};e()}}pe.currentPopupAction=null;/**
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
 */const Ua="pendingRedirect",st=new Map;class Fa extends Ss{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=st.get(this.auth._key());if(!e){try{const s=await Ba(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}st.set(this.auth._key(),e)}return this.bypassAuthState||st.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Ba(n,e){const t=Ha(e),s=Va(n);if(!await s._isAvailable())return!1;const r=await s._get(t)==="true";return await s._remove(t),r}function $a(n,e){st.set(n._key(),e)}function Va(n){return Q(n._redirectPersistence)}function Ha(n){return nt(Ua,n.config.apiKey,n.name)}async function Wa(n,e,t=!1){if(F(n.app))return Promise.reject(Z(n));const s=se(n),r=xs(s,e),o=await new Fa(s,r,t).execute();return o&&!t&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const qa=600*1e3;class za{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Ga(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!Ns(e)){const r=((s=e.error.code)==null?void 0:s.split("auth/")[1])||"internal-error";t.onError(H(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=qa&&this.cachedEventUids.clear(),this.cachedEventUids.has(yn(e))}saveEventToCache(e){this.cachedEventUids.add(yn(e)),this.lastProcessedEventTime=Date.now()}}function yn(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Ns({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Ga(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ns(n);default:return!1}}/**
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
 */async function Ka(n,e={}){return G(n,"GET","/v1/projects",e)}/**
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
 */const Ja=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Ya=/^https?/;async function Xa(n){if(n.config.emulator)return;const{authorizedDomains:e}=await Ka(n);for(const t of e)try{if(Qa(t))return}catch{}B(n,"unauthorized-domain")}function Qa(n){const e=Pt(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===s}if(!Ya.test(t))return!1;if(Ja.test(n))return s===n;const r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}/**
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
 */const Za=new Ge(3e4,6e4);function In(){const n=q().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function eo(n){return new Promise((e,t)=>{var r,a,o;function s(){In(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{In(),t(H(n,"network-request-failed"))},timeout:Za.get()})}if((a=(r=q().gapi)==null?void 0:r.iframes)!=null&&a.Iframe)e(gapi.iframes.getContext());else if((o=q().gapi)!=null&&o.load)s();else{const c=$i("iframefcb");return q()[c]=()=>{gapi.load?s():t(H(n,"network-request-failed"))},ls(`${Bi()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw rt=null,e})}let rt=null;function to(n){return rt=rt||eo(n),rt}/**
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
 */const no=new Ge(5e3,15e3),so="__/auth/iframe",ro="emulator/auth/iframe",io={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},ao=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function oo(n){const e=n.config;g(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Ft(e,ro):`https://${n.config.authDomain}/${so}`,s={apiKey:e.apiKey,appName:n.name,v:ze},r=ao.get(n.config.apiHost);r&&(s.eid=r);const a=n._getFrameworks();return a.length&&(s.fw=a.join(",")),`${t}?${qe(s).slice(1)}`}async function co(n){const e=await to(n),t=q().gapi;return g(t,n,"internal-error"),e.open({where:document.body,url:oo(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:io,dontclear:!0},s=>new Promise(async(r,a)=>{await s.restyle({setHideOnLeave:!1});const o=H(n,"network-request-failed"),c=q().setTimeout(()=>{a(o)},no.get());function l(){q().clearTimeout(c),r(s)}s.ping(l).then(l,()=>{a(o)})}))}/**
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
 */const lo={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},uo=500,ho=600,mo="_blank",fo="http://localhost";class _n{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function po(n,e,t,s=uo,r=ho){const a=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let c="";const l={...lo,width:s.toString(),height:r.toString(),top:a,left:o},d=M().toLowerCase();t&&(c=ns(d)?mo:t),es(d)&&(e=e||fo,l.scrollbars="yes");const u=Object.entries(l).reduce((I,[y,w])=>`${I}${y}=${w},`,"");if(ki(d)&&c!=="_self")return go(e||"",c),new _n(null);const p=window.open(e||"",c,u);g(p,n,"popup-blocked");try{p.focus()}catch{}return new _n(p)}function go(n,e){const t=document.createElement("a");t.href=n,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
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
 */const bo="__/auth/handler",yo="emulator/auth/handler",Io=encodeURIComponent("fac");async function wn(n,e,t,s,r,a){g(n.config.authDomain,n,"auth-domain-config-required"),g(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:ze,eventId:r};if(e instanceof Wt){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",Xs(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,p]of Object.entries({}))o[u]=p}if(e instanceof Je){const u=e.getScopes().filter(p=>p!=="");u.length>0&&(o.scopes=u.join(","))}n.tenantId&&(o.tid=n.tenantId);const c=o;for(const u of Object.keys(c))c[u]===void 0&&delete c[u];const l=await n._getAppCheckToken(),d=l?`#${Io}=${encodeURIComponent(l)}`:"";return`${_o(n)}?${qe(c).slice(1)}${d}`}function _o({config:n}){return n.emulator?Ft(n,yo):`https://${n.authDomain}/${bo}`}/**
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
 */const xt="webStorageSupport";class wo{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ys,this._completeRedirectFn=Wa,this._overrideRedirectResult=$a}async _openPopup(e,t,s,r){var o;te((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const a=await wn(e,t,s,Pt(),r);return po(e,a,qt())}async _openRedirect(e,t,s,r){await this._originValidation(e);const a=await wn(e,t,s,Pt(),r);return va(a),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:r,promise:a}=this.eventManagers[t];return r?Promise.resolve(r):(te(a,"If manager is not set, promise should be"),a)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await co(e),s=new za(e);return t.register("authEvent",r=>(g(r==null?void 0:r.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(xt,{type:xt},r=>{var o;const a=(o=r==null?void 0:r[0])==null?void 0:o[xt];a!==void 0&&t(!!a),B(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Xa(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return os()||ts()||$t()}}const Eo=wo;var En="@firebase/auth",vn="1.13.6";/**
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
 */class vo{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){g(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function xo(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function So(n){$e(new Ae("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),a=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=s.options;g(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const l={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:cs(n)},d=new Li(s,r,a,l);return zi(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),$e(new Ae("auth-internal",e=>{const t=se(e.getProvider("auth").getImmediate());return(s=>new vo(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ee(En,vn,xo(n)),Ee(En,vn,"esm2020")}/**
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
 */const No=300,To=Un("authIdTokenMaxAge")||No;let xn=null;const Ao=n=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>To)return;const r=t==null?void 0:t.token;xn!==r&&(xn=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function Co(n=ei()){const e=Hn(n,"auth");if(e.isInitialized())return e.getImmediate();const t=qi(n,{popupRedirectResolver:Eo,persistence:[Pa,_a,ys]}),s=Un("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const a=new URL(s,location.origin);if(location.origin===a.origin){const o=Ao(a.toString());pa(t,o,()=>o(t.currentUser)),fa(t,c=>o(c))}}const r=$s("auth");return r&&Gi(t,`http://${r}`),t}function Ro(){var n;return((n=document.getElementsByTagName("head"))==null?void 0:n[0])??document}Ui({loadJS(n){return new Promise((e,t)=>{const s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{const a=H("internal-error");a.customData=r,t(a)},s.type="text/javascript",s.charset="UTF-8",Ro().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});So("Browser");var ko="firebase",Po="12.19.0";/**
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
 */Ee(ko,Po,"app");const Oo="sage-star-97854",Do="1:708420686140:web:95876a1cf2c1cad21a8e39",jo="sage-star-97854.firebaseapp.com",Mo="ai-studio-5432ddff-715d-4f75-be8b-adacaaccb267",Lo="sage-star-97854.firebasestorage.app",Uo="708420686140",Fo="",Bo={projectId:Oo,appId:Do,authDomain:jo,firestoreDatabaseId:Mo,storageBucket:Lo,messagingSenderId:Uo,measurementId:Fo},Ts="".trim();if(!Ts)throw new Error("Missing VITE_FIREBASE_API_KEY. Set it in the local or deployment environment.");const $o=Wn({...Bo,apiKey:Ts}),ge=Co($o);async function j(n,e={}){const t=ge.currentUser;if(!t)throw new Error("Sign in before using the Zaneko application workflow.");const s=await t.getIdToken(),r=new Headers(e.headers);r.set("Authorization",`Bearer ${s}`),e.body&&!r.has("Content-Type")&&r.set("Content-Type","application/json");const a=await fetch(`/api${n}`,{...e,headers:r}),o=await a.json().catch(()=>({}));if(!a.ok)throw new Error(o.error||`Request failed with status ${a.status}.`);return o}const As="/assets/zaneko-mark-CSdmz3sZ.png",C=n=>n==null?"—":`KES ${Math.round(n).toLocaleString("en-KE")}`,Se=(n,e=1)=>n==null?"—":`${(n*100).toFixed(e)}%`,Fe=n=>new Date(n).toLocaleString("en-KE",{dateStyle:"medium",timeStyle:"short"}),Be=n=>n.slice(0,8).toUpperCase(),de=n=>{const e=n.replaceAll("_"," ").toLowerCase();return e.charAt(0).toUpperCase()+e.slice(1)},Vo={SUBMITTED:"Submitted",UNDER_REVIEW:"Under review",ADDITIONAL_INFORMATION_REQUIRED:"Information requested",RECOMMENDED:"Awaiting committee",APPROVED:"Approved",REJECTED:"Rejected"},Ho={SUBMITTED:"info",UNDER_REVIEW:"info",ADDITIONAL_INFORMATION_REQUIRED:"warn",RECOMMENDED:"warn",APPROVED:"pass",REJECTED:"fail"},Wo={MEMBER:"Member",CREDIT_OFFICER:"Credit officer",LOAN_COMMITTEE:"Loan committee",SACCO_ADMIN:"SACCO administrator"},qo={check:"M5 12.5l4.5 4.5L19 7.5",x:"M6 6l12 12M18 6L6 18",alert:"M12 4l9 16H3zM12 10v4M12 17.2v.3",info:"M12 8v.01M11 12h1v5h1M3 12a9 9 0 1018 0 9 9 0 00-18 0",lock:"M7 11V8a5 5 0 0110 0v3M5 11h14v9H5z",shield:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",scale:"M12 4v16M6 20h12M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z",trail:"M5 4h14v16H5zM9 9h6M9 13h6M9 17h3",send:"M4 12l16-8-6 16-3-7z"};function Re({name:n,size:e=16}){return i.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",className:"shrink-0",children:i.jsx("path",{d:qo[n]})})}function Gt({tone:n,children:e}){return i.jsx("span",{className:`pill pill-${n}`,children:e})}function mt({status:n}){return i.jsx(Gt,{tone:Ho[n],children:Vo[n]})}function Ne({status:n}){const e=n==="PASS"?"pass":n==="FAIL"?"fail":"warn",t=n==="PASS"?"Pass":n==="FAIL"?"Fail":"Missing data";return i.jsxs(Gt,{tone:e,children:[i.jsx(Re,{name:n==="PASS"?"check":n==="FAIL"?"x":"alert",size:12}),t]})}function ye({tone:n,children:e,live:t="polite"}){return i.jsxs("div",{role:n==="fail"?"alert":"status","aria-live":n==="fail"?"assertive":t,className:`notice notice-${n}`,children:[i.jsx(Re,{name:n==="pass"?"check":n==="info"?"info":"alert",size:18}),i.jsx("div",{children:e})]})}function Cs({status:n}){const e=n==="SUBMITTED"?0:n==="UNDER_REVIEW"||n==="ADDITIONAL_INFORMATION_REQUIRED"?1:n==="RECOMMENDED"?2:3,s=["Submitted","Assessed","Recommended",n==="APPROVED"?"Approved":n==="REJECTED"?"Rejected":"Decision"];return i.jsx("ol",{className:"steps","aria-label":"Application progress",children:s.map((r,a)=>{const o=a===3&&(n==="APPROVED"||n==="REJECTED"),c=o?n==="APPROVED"?"ok":"bad":a<e?"done":a===e?"now":"";return i.jsxs("li",{className:c,"aria-current":a===e&&!o?"step":void 0,children:[i.jsx("div",{className:"dot",children:o?i.jsx(Re,{name:n==="APPROVED"?"check":"x",size:14}):a<e?i.jsx(Re,{name:"check",size:14}):a+1}),r]},r)})})}function D({label:n,value:e}){return i.jsxs("div",{children:[i.jsx("dt",{children:n}),i.jsx("dd",{children:e})]})}const Le=8,zo=[{icon:"scale",title:"Rules decide, AI explains",text:"Every figure and check comes from deterministic, unit-tested code. AI only writes the explanation."},{icon:"shield",title:"Four-eyes approval",text:"The person who recommends a loan can never be the one who records the final decision."},{icon:"trail",title:"Complete audit trail",text:"Every assessment, recommendation and decision is logged with who, when and why."}];function Sn(n){switch(typeof n=="object"&&n!==null&&"code"in n?String(n.code):""){case"auth/weak-password":return`Choose a stronger password of at least ${Le} characters.`;case"auth/email-already-in-use":return"This email is already registered. Try signing in instead.";case"auth/invalid-credential":case"auth/wrong-password":case"auth/user-not-found":return"Incorrect email or password. Check your details or reset your password.";case"auth/too-many-requests":return"Too many attempts. Please wait a few minutes and try again.";case"auth/network-request-failed":return"Network problem. Check your connection and try again.";case"auth/popup-closed-by-user":return"The Google sign-in window was closed before finishing.";default:return n instanceof Error?n.message:"Authentication failed. Please try again."}}function Go(){const[n,e]=f.useState("signin"),[t,s]=f.useState(""),[r,a]=f.useState(""),[o,c]=f.useState(""),[l,d]=f.useState(!1),[u,p]=f.useState(!1),[I,y]=f.useState(null),w=E=>{e(E),y(null)},A=async E=>{if(E.preventDefault(),y(null),n==="signup"&&o.length<Le){y({tone:"fail",text:`Use a password of at least ${Le} characters.`});return}p(!0);try{if(n==="reset")await la(ge,r.trim()),y({tone:"pass",text:"If that email is registered, a password-reset link is on its way."});else if(n==="signup"){const P=await da(ge,r.trim(),o);t.trim()&&await ma(P.user,{displayName:t.trim()}),y({tone:"pass",text:"Member account created. Opening your workspace…"})}else await ua(ge,r.trim(),o)}catch(P){y({tone:"fail",text:Sn(P)})}finally{p(!1)}},_=async()=>{p(!0),y(null);try{await La(ge,new K)}catch(E){y({tone:"fail",text:Sn(E)})}finally{p(!1)}},k=n==="signin"?"Sign in":n==="signup"?"Create a member account":"Reset your password";return i.jsxs("main",{id:"main",className:"grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]",children:[i.jsxs("section",{className:"flex flex-col justify-between bg-navy-900 px-6 py-10 text-white md:px-12 lg:px-16","aria-label":"About Zaneko",children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx("img",{src:As,alt:"",width:44,height:44,className:"rounded-lg"}),i.jsxs("div",{children:[i.jsx("p",{className:"text-xl font-bold leading-tight",children:"Zaneko"}),i.jsx("p",{className:"text-xs uppercase tracking-widest text-navy-100/70",children:"Lending decision support"})]})]}),i.jsxs("div",{className:"my-12 max-w-xl",children:[i.jsx("h1",{className:"text-3xl text-white font-bold leading-tight md:text-4xl",children:"Consistent, explainable loan decisions for SACCOs."}),i.jsx("p",{className:"mt-4 text-navy-100/85",children:"Members apply, credit officers assess against transparent policy checks, and a loan committee makes the final call. Nothing is approved by software."}),i.jsx("ul",{className:"mt-8 space-y-5",children:zo.map(E=>i.jsxs("li",{className:"flex gap-3",children:[i.jsx("span",{className:"mt-0.5 grid size-8 shrink-0 place-items-center rounded-md bg-white/10 text-ledger-100",children:i.jsx(Re,{name:E.icon,size:18})}),i.jsxs("span",{children:[i.jsx("span",{className:"block font-semibold",children:E.title}),i.jsx("span",{className:"text-sm text-navy-100/80",children:E.text})]})]},E.title))})]}),i.jsx("p",{className:"max-w-xl text-xs leading-relaxed text-navy-100/70",children:"Capstone prototype. Loan products, rates and policy thresholds are illustrative and not real SACCO or regulatory policy. Not a licensed lender."})]}),i.jsx("section",{className:"flex items-center justify-center bg-white px-6 py-10",children:i.jsxs("div",{className:"w-full max-w-md",children:[i.jsx("h2",{className:"text-2xl font-bold",children:k}),i.jsx("p",{className:"mt-1 text-sm text-muted",children:n==="reset"?"Enter your account email and we will send a reset link.":"Members and SACCO staff use the same sign-in. Your role is assigned by the SACCO."}),i.jsxs("form",{onSubmit:A,className:"mt-6 space-y-4",noValidate:!1,children:[n==="signup"&&i.jsxs("div",{children:[i.jsx("label",{htmlFor:"name",className:"label",children:"Full name"}),i.jsx("input",{id:"name",autoComplete:"name",required:!0,value:t,onChange:E=>s(E.target.value),className:"input"})]}),i.jsxs("div",{children:[i.jsx("label",{htmlFor:"email",className:"label",children:"Email address"}),i.jsx("input",{id:"email",type:"email",autoComplete:"email",required:!0,value:r,onChange:E=>a(E.target.value),className:"input",placeholder:"you@example.com"})]}),n!=="reset"&&i.jsxs("div",{children:[i.jsxs("div",{className:"flex items-center justify-between",children:[i.jsx("label",{htmlFor:"password",className:"label",children:"Password"}),i.jsx("button",{type:"button",onClick:()=>d(E=>!E),className:"mb-1 text-xs font-semibold text-navy-700 hover:underline","aria-pressed":l,children:l?"Hide":"Show"})]}),i.jsx("input",{id:"password",type:l?"text":"password",autoComplete:n==="signup"?"new-password":"current-password",required:!0,minLength:n==="signup"?Le:void 0,value:o,onChange:E=>c(E.target.value),className:"input"}),n==="signup"&&i.jsxs("p",{className:"hint",children:["At least ",Le," characters."]})]}),i.jsx("div",{"aria-live":"polite",children:I&&i.jsx(ye,{tone:I.tone,children:I.text})}),i.jsx("button",{type:"submit",disabled:u,className:"btn btn-primary btn-block py-2.5",children:u?"Please wait…":n==="signin"?"Sign in":n==="signup"?"Create account":"Send reset link"})]}),n!=="reset"&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"my-5 flex items-center gap-3 text-xs text-muted",children:[i.jsx("span",{className:"h-px flex-1 bg-line"}),"or",i.jsx("span",{className:"h-px flex-1 bg-line"})]}),i.jsx("button",{type:"button",onClick:()=>void _(),disabled:u,className:"btn btn-outline btn-block py-2.5",children:"Continue with Google"})]}),i.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-between gap-2 text-sm",children:[n==="signin"&&i.jsxs(i.Fragment,{children:[i.jsx("button",{type:"button",onClick:()=>w("signup"),className:"font-semibold text-navy-700 hover:underline",children:"Create a member account"}),i.jsx("button",{type:"button",onClick:()=>w("reset"),className:"text-muted hover:underline",children:"Forgot password?"})]}),n!=="signin"&&i.jsx("button",{type:"button",onClick:()=>w("signin"),className:"font-semibold text-navy-700 hover:underline",children:"← Back to sign in"})]})]})})]})}const Nn=1/3,Ko=1e-9,Jo={savings:"savings limit",affordability:"take-home floor",guarantorCoverage:"guarantor cover"},Tn=["requestedAmount","memberSavings","monthlyIncome","existingDeductions","guarantorContribution","termMonths"],An={requestedAmount:"Requested loan amount",memberSavings:"Member savings",monthlyIncome:"Monthly income",existingDeductions:"Existing monthly deductions",guarantorContribution:"Guarantor contribution",termMonths:"Repayment term"};class J extends Error{constructor(e){super(e),this.name="UnderwritingInputError"}}function Dt(n,e,t){if(!Number.isFinite(n)||n<0)throw new J("Requested amount must be a non-negative number.");if(!Number.isFinite(e)||e<0||e>1)throw new J("Annual rate must be between 0 and 1.");if(!Number.isInteger(t)||t<1||t>600)throw new J("Repayment term must be a whole number of months.");if(n===0)return 0;const s=e/12;return s===0?n/t:n*s/(1-(1+s)**-t)}function R(n){return n!==void 0}function Yo(n,e){if(R(e)&&(!Number.isFinite(e)||e<0))throw new J(`${n} must be a finite, non-negative number.`)}function Xo(n,e,t){if(!Number.isFinite(t)||t<0||t>1)throw new J("Annual rate must be between 0 and 1.");if(!Number.isFinite(e.savingsMultiplier)||e.savingsMultiplier<0||!Number.isFinite(e.minimumRetainedIncomeRatio)||e.minimumRetainedIncomeRatio<0||e.minimumRetainedIncomeRatio>1||!Number.isFinite(e.guarantorCoverageRatio)||e.guarantorCoverageRatio<0||e.guarantorCoverageRatio>1)throw new J("The demonstration policy is invalid.");for(const _ of Tn)Yo(An[_],n[_]);if(R(n.monthlyIncome)&&n.monthlyIncome<=0)throw new J("Monthly income must be greater than zero.");if(R(n.termMonths)&&!Number.isInteger(n.termMonths))throw new J("Repayment term must be a whole number of months.");R(n.requestedAmount)&&R(n.termMonths)&&Dt(n.requestedAmount,t,n.termMonths);const s=Tn.filter(_=>!R(n[_])).map(_=>An[_]),r=R(n.requestedAmount)&&R(n.termMonths)?Dt(n.requestedAmount,t,n.termMonths):null,a=R(n.memberSavings)?n.memberSavings*e.savingsMultiplier:null,o=R(n.monthlyIncome)&&R(n.existingDeductions)&&r!==null?n.monthlyIncome-n.existingDeductions-r:null,c=o!==null&&R(n.monthlyIncome)?o/n.monthlyIncome:null,l=R(n.monthlyIncome)&&R(n.existingDeductions)&&r!==null?(n.existingDeductions+r)/n.monthlyIncome:null;if(a!==null&&!Number.isFinite(a)||r!==null&&!Number.isFinite(r)||l!==null&&!Number.isFinite(l))throw new J("Financial values exceed the supported calculation range.");const d=R(n.requestedAmount)&&R(n.memberSavings)?Math.max(0,n.requestedAmount-n.memberSavings)*e.guarantorCoverageRatio:null,u=d!==null&&R(n.guarantorContribution)?Math.max(0,d-n.guarantorContribution):null,p={savings:a===null||!R(n.requestedAmount)?"MISSING":n.requestedAmount<=a?"PASS":"FAIL",affordability:c===null?"MISSING":c+Ko>=e.minimumRetainedIncomeRatio?"PASS":"FAIL",guarantorCoverage:u===null?"MISSING":u===0?"PASS":"FAIL"},I=Object.entries(p).filter(([,_])=>_==="FAIL").map(([_])=>_),y=[...p.savings==="FAIL"?["Requested amount exceeds the configured savings-based limit."]:[],...p.affordability==="FAIL"?["Estimated repayment leaves the member with less take-home income than the configured minimum."]:[],...p.guarantorCoverage==="FAIL"?["Guarantor contribution is below the configured coverage requirement."]:[]],w=s.length>0?"REQUIRES_ADDITIONAL_INFORMATION":I.length>0?"DOES_NOT_MEET_DEMO_POLICY":"ELIGIBLE_FOR_FURTHER_REVIEW",A=w==="REQUIRES_ADDITIONAL_INFORMATION"?`Additional information is needed: ${s.join(", ")}.`:w==="DOES_NOT_MEET_DEMO_POLICY"?`The application does not meet these configured demonstration checks: ${I.map(_=>Jo[_]??_).join(", ")}.`:"The application passes the configured demonstration checks and is eligible for human review. This is not a lending approval.";return{monthlyInstallment:r,maximumLoanFromSavings:a,remainingMonthlyIncome:o,debtServiceRatio:l,retainedIncomeRatio:c,requiredGuarantorCoverage:d,guarantorShortfall:u,checks:p,missingInformation:s,failedChecks:I,riskIndicators:y,recommendation:w,explanation:A}}function Rs({session:n,workspace:e,onSignOut:t}){return i.jsxs(i.Fragment,{children:[i.jsx("header",{className:"bg-navy-900 text-white",children:i.jsxs("div",{className:"mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8",children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx("img",{src:As,alt:"",width:36,height:36,className:"rounded-md"}),i.jsxs("div",{children:[i.jsx("p",{className:"text-base font-bold leading-tight",children:"Zaneko"}),i.jsx("p",{className:"text-xs text-navy-100/80",children:e})]})]}),i.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-sm",children:[i.jsx("span",{className:"rounded-md bg-white/10 px-3 py-1 font-semibold",children:Wo[n.role]??n.role}),i.jsxs("span",{className:"text-navy-100/80",children:["SACCO: ",i.jsx("span",{className:"font-mono text-white",children:n.saccoId})]}),i.jsx("button",{type:"button",onClick:()=>void t(),className:"btn btn-sm border-white/30 text-white hover:bg-white/10",children:"Sign out"})]})]})}),i.jsx("div",{className:"border-b border-warn/20 bg-warn-bg px-4 py-1.5 text-center text-xs font-medium text-warn",children:"Capstone prototype · illustrative policy values · decision support only, never an automatic approval"})]})}const Qo=["How is the monthly instalment calculated?",'What does "eligible for further review" mean?',"What is the four-eyes rule?"];function ks(){const[n,e]=f.useState(!1),[t,s]=f.useState([]),[r,a]=f.useState(""),[o,c]=f.useState(!1),[l,d]=f.useState(""),u=f.useRef(null),p=async y=>{const w=y.trim();if(!w||o)return;const A=[...t,{role:"user",content:w}].slice(-20);s(A),a(""),d(""),c(!0);try{const _=await j("/chat",{method:"POST",body:JSON.stringify({messages:A})});s([...A,{role:"assistant",content:_.reply}]),queueMicrotask(()=>{var k;return(k=u.current)==null?void 0:k.scrollIntoView({block:"nearest"})})}catch(_){d(_ instanceof Error?_.message:"The assistant is unavailable.")}finally{c(!1)}},I=y=>{y.preventDefault(),p(r)};return i.jsxs("section",{className:"card no-print","aria-labelledby":"assistant-title",children:[i.jsxs("button",{type:"button",onClick:()=>e(y=>!y),"aria-expanded":n,className:"flex w-full items-center justify-between px-5 py-4 text-left",children:[i.jsxs("span",{id:"assistant-title",className:"card-title",children:["Workflow assistant ",i.jsx("span",{className:"ml-2 text-xs font-medium text-muted",children:"optional · explains, never decides"})]}),i.jsx("span",{className:"text-sm font-semibold text-navy-700",children:n?"Hide":"Open"})]}),n&&i.jsxs("div",{className:"border-t border-line p-5",children:[i.jsx("div",{className:"mb-3 flex flex-wrap gap-2",children:Qo.map(y=>i.jsx("button",{type:"button",onClick:()=>void p(y),disabled:o,className:"btn btn-outline btn-sm",children:y},y))}),i.jsxs("div",{className:"max-h-72 space-y-3 overflow-y-auto","aria-live":"polite",children:[t.map((y,w)=>i.jsxs("div",{className:y.role==="user"?"ml-8 rounded-md bg-navy-100 p-3 text-sm":"mr-8 whitespace-pre-wrap rounded-md border border-line bg-white p-3 text-sm",children:[i.jsx("span",{className:"section-label",children:y.role==="user"?"You":"Assistant"}),i.jsx("p",{className:"mt-1 whitespace-pre-wrap",children:y.content})]},w)),o&&i.jsx("p",{className:"text-sm text-muted",children:"Thinking…"}),i.jsx("div",{ref:u})]}),l&&i.jsx("p",{role:"alert",className:"mt-3 text-sm text-fail",children:l}),i.jsxs("form",{onSubmit:I,className:"mt-3 flex gap-2",children:[i.jsx("label",{htmlFor:"assistant-input",className:"sr-only",children:"Your question"}),i.jsx("input",{id:"assistant-input",value:r,onChange:y=>a(y.target.value),maxLength:500,placeholder:"Ask how the workflow or checks work…",className:"input"}),i.jsxs("button",{type:"submit",disabled:o||!r.trim(),className:"btn btn-primary",children:[i.jsx(Re,{name:"send"}),"Ask"]})]}),i.jsx("p",{className:"hint",children:"Answers are AI-generated and may be inaccurate. Figures and decisions always come from the deterministic engine and human reviewers."})]})]})}const Cn={productId:"",requestedAmount:"",memberSavings:"",monthlyIncome:"",existingDeductions:"",guarantorContribution:"",termMonths:"",memberMessage:""},Zo=["requestedAmount","memberSavings","monthlyIncome","existingDeductions","guarantorContribution","termMonths"],Rn=(n,e)=>{var t;return((t=n.find(s=>s.id===e))==null?void 0:t.name.replace(" (Demo)",""))??de(e)};function ec({session:n,onSignOut:e}){const[t,s]=f.useState([]),[r,a]=f.useState([]),[o,c]=f.useState(""),[l,d]=f.useState([]),[u,p]=f.useState(Cn),[I,y]=f.useState(""),[w,A]=f.useState(!0),[_,k]=f.useState(!1),[E,P]=f.useState(""),[Pe,W]=f.useState(""),Oe=f.useCallback(async()=>{const h=await j("/applications");a(h.applications),c(N=>{var T;return N||((T=h.applications[0])==null?void 0:T.id)||""})},[]);f.useEffect(()=>{Promise.all([j("/loan-products"),j("/applications")]).then(([h,N])=>{var T;s(h.products),a(N.applications),c(((T=N.applications[0])==null?void 0:T.id)||""),p(S=>{var me;return{...S,productId:((me=h.products[0])==null?void 0:me.id)||""}})}).catch(h=>{P(h instanceof Error?h.message:"Could not load your workspace.")}).finally(()=>A(!1))},[]);const v=r.find(h=>h.id===o)||null;f.useEffect(()=>{if(!v){d([]);return}j(`/applications/${v.id}/history`).then(h=>d(h.history)).catch(h=>P(h instanceof Error?h.message:"Could not load application history."))},[v==null?void 0:v.id,v==null?void 0:v.status]);const O=t.find(h=>h.id===u.productId),b=(h,N)=>p(T=>({...T,[h]:N})),$=h=>p(N=>({...N,productId:h,termMonths:""})),Xe=Zo.every(h=>u[h]!==""&&Number.isFinite(Number(u[h]))),L=f.useMemo(()=>{if(!O||!Xe)return null;try{const h={requestedAmount:Number(u.requestedAmount),memberSavings:Number(u.memberSavings),monthlyIncome:Number(u.monthlyIncome),existingDeductions:Number(u.existingDeductions),guarantorContribution:Number(u.guarantorContribution),termMonths:Number(u.termMonths)},N=Xo(h,O.policy,O.annualRate),T=Dt(h.requestedAmount,O.annualRate,h.termMonths);return{assessment:N,installment:T,total:T*h.termMonths}}catch{return null}},[O,Xe,u]),De=async h=>{var N;h.preventDefault(),k(!0),P(""),W("");try{const T=await j("/applications",{method:"POST",body:JSON.stringify({productId:u.productId,requestedAmount:Number(u.requestedAmount),memberSavings:Number(u.memberSavings),monthlyIncome:Number(u.monthlyIncome),existingDeductions:Number(u.existingDeductions),guarantorContribution:Number(u.guarantorContribution),termMonths:Number(u.termMonths),memberMessage:u.memberMessage})});await Oe(),c(T.application.id),W(`Application submitted. Your reference is ${Be(T.application.id)}.`),p({...Cn,productId:((N=t[0])==null?void 0:N.id)||""}),window.scrollTo({top:0})}catch(T){P(T instanceof Error?T.message:"Application submission failed.")}finally{k(!1)}},Qe=async h=>{if(h.preventDefault(),!!v){k(!0),P("");try{await j(`/applications/${v.id}/additional-information`,{method:"POST",body:JSON.stringify({note:I})}),y(""),await Oe(),W("Your response was sent and the application is back in the SACCO review queue.")}catch(N){P(N instanceof Error?N.message:"Could not send the requested information.")}finally{k(!1)}}};if(w)return i.jsx("main",{className:"grid min-h-screen place-items-center text-muted",children:"Loading your workspace…"});const re=(h,N,T=0,S)=>i.jsxs("div",{children:[i.jsx("label",{htmlFor:`f-${h}`,className:"label",children:N}),i.jsx("input",{id:`f-${h}`,required:!0,min:T,inputMode:"numeric",type:"number",value:u[h],onChange:me=>b(h,me.target.value),className:"input"}),S&&i.jsx("p",{className:"hint",children:S})]});return i.jsxs(i.Fragment,{children:[i.jsx("a",{href:"#main",className:"skip-link",children:"Skip to content"}),i.jsx(Rs,{session:n,workspace:"Member services",onSignOut:e}),i.jsxs("main",{id:"main",className:"mx-auto max-w-7xl px-4 py-6 md:px-8",children:[i.jsxs("div",{className:"mb-5 space-y-3","aria-live":"polite",children:[E&&i.jsx(ye,{tone:"fail",children:E}),Pe&&i.jsx(ye,{tone:"pass",children:Pe})]}),i.jsxs("div",{className:"grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]",children:[i.jsxs("div",{className:"space-y-6",children:[i.jsxs("section",{className:"card card-pad","aria-labelledby":"apply-title",children:[i.jsx("h1",{id:"apply-title",className:"text-xl",children:"Apply for a loan"}),i.jsx("p",{className:"mt-1 text-sm text-muted",children:"Choose a product, enter your figures and check the indicative result before you submit. An estimate is not a loan approval."}),i.jsx("div",{role:"radiogroup","aria-label":"Loan product",className:"mt-5 grid gap-3 sm:grid-cols-2",children:t.map(h=>{const N=u.productId===h.id;return i.jsxs("button",{type:"button",role:"radio","aria-checked":N,onClick:()=>$(h.id),className:`rounded-lg border p-4 text-left transition-colors ${N?"border-navy-900 bg-navy-100":"border-line bg-white hover:border-navy-700"}`,children:[i.jsx("span",{className:"block font-semibold text-navy-900",children:h.name.replace(" (Demo)","")}),i.jsx("span",{className:"mt-1 block text-xs text-muted",children:h.description}),i.jsxs("span",{className:"mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-ink",children:[i.jsxs("span",{children:[Se(h.annualRate)," p.a."]}),i.jsxs("span",{children:["Up to ",h.policy.savingsMultiplier,"× savings"]}),i.jsxs("span",{children:[h.termOptions.join(" / ")," months"]})]})]},h.id)})}),i.jsxs("form",{onSubmit:De,className:"mt-6 grid gap-4 sm:grid-cols-2",children:[re("requestedAmount","Requested amount (KES)",1),i.jsxs("div",{children:[i.jsx("label",{htmlFor:"f-termMonths",className:"label",children:"Repayment term"}),i.jsxs("select",{id:"f-termMonths",required:!0,value:u.termMonths,onChange:h=>b("termMonths",h.target.value),className:"input",children:[i.jsx("option",{value:"",children:"Select term"}),O==null?void 0:O.termOptions.map(h=>i.jsxs("option",{value:h,children:[h," months"]},h))]})]}),re("memberSavings","Your savings with the SACCO (KES)"),re("monthlyIncome","Monthly income (KES)",1),re("existingDeductions","Existing monthly deductions (KES)",0,"Loans, insurance and other payroll deductions."),re("guarantorContribution","Guarantor cover available (KES)",0,"Savings your guarantors can pledge."),i.jsxs("div",{className:"sm:col-span-2",children:[i.jsx("label",{htmlFor:"f-memberMessage",className:"label",children:"Note for the SACCO (optional)"}),i.jsx("textarea",{id:"f-memberMessage",maxLength:1e3,value:u.memberMessage,onChange:h=>b("memberMessage",h.target.value),className:"input min-h-20"})]}),L&&i.jsxs("div",{className:"rounded-lg border border-line bg-paper p-4 sm:col-span-2","aria-live":"polite",children:[i.jsx("p",{className:"section-label",children:"Indicative pre-check · not an approval"}),i.jsxs("dl",{className:"dl mt-3 bg-white",children:[i.jsx(D,{label:"Monthly instalment",value:C(L.installment)}),i.jsx(D,{label:"Total repayable",value:C(L.total)}),i.jsx(D,{label:"Total interest",value:C(L.total-Number(u.requestedAmount))}),i.jsx(D,{label:"Take-home after repayment",value:Se(L.assessment.retainedIncomeRatio)})]}),i.jsxs("ul",{className:"mt-3 space-y-2 text-sm",children:[i.jsxs("li",{className:"flex items-center justify-between gap-3",children:[i.jsxs("span",{children:["Within savings limit (",C(L.assessment.maximumLoanFromSavings),")"]}),i.jsx(Ne,{status:L.assessment.checks.savings})]}),i.jsxs("li",{className:"flex items-center justify-between gap-3",children:[i.jsxs("span",{children:["Keeps at least ",Se(O==null?void 0:O.policy.minimumRetainedIncomeRatio)," of income (Employment Act s.19(3))"]}),i.jsx(Ne,{status:L.assessment.checks.affordability})]}),i.jsxs("li",{className:"flex items-center justify-between gap-3",children:[i.jsx("span",{children:"Guarantor cover sufficient"}),i.jsx(Ne,{status:L.assessment.checks.guarantorCoverage})]})]}),i.jsx("p",{className:"hint",children:"You can still submit if a check fails. The credit officer will review the full picture."})]}),i.jsx("button",{disabled:_||!t.length,className:"btn btn-accent py-3 sm:col-span-2",children:_?"Submitting…":"Submit application"})]})]}),i.jsxs("section",{className:"card","aria-labelledby":"apps-title",children:[i.jsx("div",{className:"border-b border-line px-5 py-4",children:i.jsx("h2",{id:"apps-title",className:"card-title",children:"My applications"})}),r.length===0?i.jsx("p",{className:"p-5 text-sm text-muted",children:"You have not submitted an application yet."}):i.jsx("div",{className:"overflow-x-auto",children:i.jsxs("table",{className:"tbl",children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{scope:"col",children:"Reference"}),i.jsx("th",{scope:"col",children:"Product"}),i.jsx("th",{scope:"col",className:"num",children:"Amount"}),i.jsx("th",{scope:"col",children:"Status"}),i.jsx("th",{scope:"col",children:"Submitted"})]})}),i.jsx("tbody",{children:r.map(h=>i.jsxs("tr",{className:"tbl-row","aria-selected":o===h.id,onClick:()=>c(h.id),children:[i.jsx("td",{children:i.jsx("button",{type:"button",onClick:()=>c(h.id),className:"font-mono text-xs font-semibold text-navy-700 hover:underline",children:Be(h.id)})}),i.jsx("td",{children:Rn(t,h.productId)}),i.jsx("td",{className:"num",children:C(h.requestedAmount)}),i.jsx("td",{children:i.jsx(mt,{status:h.status})}),i.jsx("td",{className:"text-muted",children:Fe(h.createdAt)})]},h.id))})]})})]})]}),i.jsxs("aside",{className:"space-y-6","aria-label":"Application details",children:[i.jsxs("section",{className:"card card-pad",children:[i.jsx("h2",{className:"card-title",children:"Application details"}),v?i.jsxs("div",{className:"mt-4 space-y-5",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("div",{children:[i.jsx("p",{className:"font-mono text-sm font-semibold",children:Be(v.id)}),i.jsxs("p",{className:"text-sm text-muted",children:[Rn(t,v.productId)," · ",C(v.requestedAmount)," over ",v.termMonths," months"]})]}),i.jsx(mt,{status:v.status})]}),i.jsx(Cs,{status:v.status}),v.status==="ADDITIONAL_INFORMATION_REQUIRED"&&i.jsxs("form",{onSubmit:Qe,className:"space-y-3",children:[i.jsxs(ye,{tone:"warn",children:["The SACCO needs more information from you",v.officerNote?`: “${v.officerNote}”`:"."]}),i.jsxs("div",{children:[i.jsx("label",{htmlFor:"reply",className:"label",children:"Your reply"}),i.jsx("textarea",{id:"reply",required:!0,maxLength:2e3,value:I,onChange:h=>y(h.target.value),className:"input min-h-24"})]}),i.jsx("button",{disabled:_,className:"btn btn-primary btn-sm",children:"Send information"})]}),v.latestAssessment&&i.jsxs("div",{className:"rounded-lg border border-line bg-paper p-4",children:[i.jsx("p",{className:"section-label",children:"Assessment summary"}),i.jsx("p",{className:"mt-2 text-sm",children:v.latestAssessment.explanation}),i.jsxs("dl",{className:"dl mt-3 bg-white",children:[i.jsx(D,{label:"Monthly instalment",value:C(v.latestAssessment.monthlyInstallment)}),i.jsx(D,{label:"Recommendation",value:de(v.latestAssessment.recommendation)})]}),i.jsx("p",{className:"hint",children:"Decision support only. A loan committee makes the final decision."})]}),v.officerNote&&v.status!=="ADDITIONAL_INFORMATION_REQUIRED"&&i.jsxs("p",{className:"rounded-md bg-paper p-3 text-sm",children:[i.jsx("span",{className:"section-label block",children:"Note from the SACCO"}),v.officerNote]}),i.jsxs("div",{children:[i.jsx("h3",{className:"section-label mb-2",children:"Status history"}),i.jsx("ol",{className:"space-y-3 border-l-2 border-line pl-4",children:l.map(h=>i.jsxs("li",{className:"text-sm",children:[i.jsx("p",{className:"font-semibold",children:de(h.toStatus)}),i.jsx("p",{className:"text-xs text-muted",children:Fe(h.createdAt)}),h.note&&i.jsx("p",{className:"mt-1 text-muted",children:h.note})]},h.id))})]})]}):i.jsx("p",{className:"mt-3 text-sm text-muted",children:"Select an application to see its progress and history."})]}),i.jsx(ks,{})]})]})]})]})}const tc=[{id:"development",name:"Development Loan (Demo)",description:"Illustrative loan product for testing the member-to-officer workflow.",annualRate:.12,termOptions:[12,24,36],policy:{savingsMultiplier:3,minimumRetainedIncomeRatio:Nn,guarantorCoverageRatio:1},requirements:["Member savings balance","Monthly income and existing deductions","Requested amount and repayment term","Available guarantor contribution"],demonstrationOnly:!0},{id:"education",name:"Education Loan (Demo)",description:"Illustrative education product using the same transparent demo checks.",annualRate:.1,termOptions:[6,12,24],policy:{savingsMultiplier:2,minimumRetainedIncomeRatio:Nn,guarantorCoverageRatio:1},requirements:["Member savings balance","Monthly income and existing deductions","Requested amount and repayment term","Available guarantor contribution"],demonstrationOnly:!0}];function kn(n){return tc.find(e=>e.id===n)}const St=[{id:"SUBMITTED",label:"New",match:n=>n==="SUBMITTED"},{id:"UNDER_REVIEW",label:"Under review",match:n=>n==="UNDER_REVIEW"},{id:"ADDITIONAL_INFORMATION_REQUIRED",label:"Info requested",match:n=>n==="ADDITIONAL_INFORMATION_REQUIRED"},{id:"RECOMMENDED",label:"Awaiting committee",match:n=>n==="RECOMMENDED"},{id:"DECIDED",label:"Decided",match:n=>n==="APPROVED"||n==="REJECTED"}],Pn=n=>n==="CREDIT_OFFICER"||n==="SACCO_ADMIN",nc=n=>n==="LOAN_COMMITTEE"||n==="SACCO_ADMIN";function sc({session:n,onSignOut:e}){const[t,s]=f.useState([]),[r,a]=f.useState(""),[o,c]=f.useState([]),[l,d]=f.useState(n.role==="LOAN_COMMITTEE"?"RECOMMENDED":"ALL"),[u,p]=f.useState(""),[I,y]=f.useState(""),[w,A]=f.useState(""),[_,k]=f.useState(!0),[E,P]=f.useState(!1),[Pe,W]=f.useState(""),[Oe,v]=f.useState(""),O=f.useCallback(async()=>{const m=await j("/applications");s(m.applications),a(U=>m.applications.some(we=>we.id===U)?U:"")},[]);f.useEffect(()=>{O().catch(m=>W(m instanceof Error?m.message:"Could not load the application queue.")).finally(()=>k(!1))},[O]);const b=t.find(m=>m.id===r)||null,$=b?kn(b.productId):void 0;f.useEffect(()=>{if(y(""),p(""),!b){c([]);return}j(`/applications/${b.id}/history`).then(m=>c(m.history)).catch(m=>W(m instanceof Error?m.message:"Could not load history."))},[b==null?void 0:b.id,b==null?void 0:b.status]);const Xe=f.useMemo(()=>Object.fromEntries(St.map(m=>[m.id,t.filter(U=>m.match(U.status)).length])),[t]),L=t.filter(m=>{var U;return l==="ALL"||((U=St.find(we=>we.id===l))==null?void 0:U.match(m.status))}),De=async(m,U)=>{P(!0),W(""),v("");try{await m(),await O(),v(U)}catch(we){W(we instanceof Error?we.message:"The action could not be completed.")}finally{P(!1)}},Qe=()=>{b&&De(()=>j(`/applications/${b.id}/assess`,{method:"POST"}).then(()=>{}),"Assessment saved to the application record.")},re=m=>{b&&De(()=>j(`/applications/${b.id}/recommendation`,{method:"POST",body:JSON.stringify({action:m,note:u})}).then(()=>{}),m==="RECOMMEND"?"Recommendation recorded and sent to the loan committee.":"Additional information requested from the member.")},h=m=>{b&&De(()=>j(`/applications/${b.id}/decision`,{method:"POST",body:JSON.stringify({decision:m,note:u})}).then(()=>{}),`Committee decision recorded: ${de(m)}.`)},N=async()=>{if(b){P(!0),W("");try{const m=await j(`/applications/${b.id}/explanation`,{method:"POST"});y(m.explanation),A(m.source==="AI"?"AI-written explanation":"Standard explanation (AI not configured)")}catch(m){W(m instanceof Error?m.message:"Explanation is unavailable.")}finally{P(!1)}}},T=o.some(m=>m.toStatus==="RECOMMENDED"&&m.actorUid===n.uid),S=(b==null?void 0:b.latestAssessment)??null,me=!!b&&Pn(n.role)&&["SUBMITTED","UNDER_REVIEW"].includes(b.status),Ps=n.role==="LOAN_COMMITTEE"?"Committee desk":n.role==="SACCO_ADMIN"?"Administration desk":"Credit desk";return _?i.jsx("main",{className:"grid min-h-screen place-items-center text-muted",children:"Loading the application queue…"}):i.jsxs(i.Fragment,{children:[i.jsx("a",{href:"#main",className:"skip-link",children:"Skip to content"}),i.jsx(Rs,{session:n,workspace:Ps,onSignOut:e}),i.jsxs("main",{id:"main",className:"mx-auto max-w-7xl px-4 py-6 md:px-8",children:[i.jsxs("div",{className:"mb-5 space-y-3","aria-live":"polite",children:[Pe&&i.jsx(ye,{tone:"fail",children:Pe}),Oe&&i.jsx(ye,{tone:"pass",children:Oe})]}),i.jsx("h1",{className:"sr-only",children:"Loan application queue"}),i.jsx("div",{className:"mb-6 grid grid-cols-2 gap-3 md:grid-cols-5",role:"group","aria-label":"Filter the queue by status",children:St.map(m=>i.jsxs("button",{type:"button",className:"kpi","aria-pressed":l===m.id,onClick:()=>d(l===m.id?"ALL":m.id),children:[i.jsx("b",{children:Xe[m.id]}),i.jsx("span",{children:m.label})]},m.id))}),i.jsxs("div",{className:"grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",children:[i.jsxs("section",{className:"card self-start","aria-labelledby":"queue-title",children:[i.jsxs("div",{className:"flex items-center justify-between border-b border-line px-5 py-3",children:[i.jsxs("h2",{id:"queue-title",className:"card-title",children:["Applications ",i.jsxs("span",{className:"font-normal text-muted",children:["(",L.length,")"]})]}),l!=="ALL"&&i.jsx("button",{type:"button",className:"text-sm font-semibold text-navy-700 hover:underline",onClick:()=>d("ALL"),children:"Show all"})]}),L.length===0?i.jsx("p",{className:"p-5 text-sm text-muted",children:t.length===0?"No applications yet. They appear here as members submit them.":"No applications match this filter."}):i.jsx("div",{className:"overflow-x-auto",children:i.jsxs("table",{className:"tbl",children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{scope:"col",children:"Ref"}),i.jsx("th",{scope:"col",children:"Product"}),i.jsx("th",{scope:"col",className:"num",children:"Amount"}),i.jsx("th",{scope:"col",children:"Status"})]})}),i.jsx("tbody",{children:L.map(m=>{var U;return i.jsxs("tr",{className:"tbl-row","aria-selected":r===m.id,onClick:()=>a(m.id),children:[i.jsxs("td",{children:[i.jsx("button",{type:"button",onClick:()=>a(m.id),className:"whitespace-nowrap font-mono text-xs font-semibold text-navy-700 hover:underline",children:Be(m.id)}),i.jsx("div",{className:"text-xs text-muted",children:Fe(m.createdAt)})]}),i.jsx("td",{children:((U=kn(m.productId))==null?void 0:U.name.replace(" (Demo)",""))??de(m.productId)}),i.jsx("td",{className:"num",children:C(m.requestedAmount)}),i.jsx("td",{children:i.jsx(mt,{status:m.status})})]},m.id)})})]})})]}),i.jsxs("div",{className:"space-y-6",children:[i.jsx("section",{className:"card card-pad","aria-labelledby":"detail-title",children:b?i.jsxs("div",{className:"space-y-6",children:[i.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-3",children:[i.jsxs("div",{children:[i.jsx("h2",{id:"detail-title",className:"text-xl",children:($==null?void 0:$.name.replace(" (Demo)",""))??de(b.productId)}),i.jsxs("p",{className:"mt-0.5 text-sm text-muted",children:["Ref ",i.jsx("span",{className:"font-mono font-semibold text-ink",children:Be(b.id)})," · submitted ",Fe(b.createdAt)]})]}),i.jsx(mt,{status:b.status})]}),i.jsx(Cs,{status:b.status}),i.jsxs("div",{children:[i.jsx("h3",{className:"section-label mb-2",children:"Application facts"}),i.jsxs("dl",{className:"dl dl-3",children:[i.jsx(D,{label:"Requested amount",value:C(b.requestedAmount)}),i.jsx(D,{label:"Term",value:`${b.termMonths} months`}),i.jsx(D,{label:"Member savings",value:C(b.memberSavings)}),i.jsx(D,{label:"Monthly income",value:C(b.monthlyIncome)}),i.jsx(D,{label:"Existing deductions",value:C(b.existingDeductions)}),i.jsx(D,{label:"Guarantor cover",value:C(b.guarantorContribution)})]}),b.memberMessage&&i.jsxs("p",{className:"mt-3 rounded-md bg-paper p-3 text-sm",children:[i.jsx("span",{className:"section-label block",children:"Member note"}),b.memberMessage]})]}),me&&(!S||b.status==="SUBMITTED")&&i.jsxs("div",{className:"rounded-lg border border-dashed border-line bg-paper p-4",children:[i.jsx("p",{className:"text-sm",children:S?"The member has responded to the information request. Re-run the policy checks to continue the review.":"Run the policy checks to produce a transparent, reproducible assessment for this application."}),i.jsx("button",{type:"button",disabled:E,onClick:Qe,className:"btn btn-primary mt-3",children:E?"Working…":S?"Re-run assessment":"Run assessment"})]}),S&&i.jsxs("div",{children:[i.jsxs("div",{className:"mb-2 flex flex-wrap items-center justify-between gap-2",children:[i.jsx("h3",{className:"section-label",children:"Policy checks"}),i.jsx(Gt,{tone:S.recommendation==="ELIGIBLE_FOR_FURTHER_REVIEW"?"pass":S.recommendation==="DOES_NOT_MEET_DEMO_POLICY"?"fail":"warn",children:de(S.recommendation)})]}),i.jsx("div",{className:"overflow-x-auto rounded-md border border-line",children:i.jsxs("table",{className:"tbl",children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{scope:"col",children:"Check"}),i.jsx("th",{scope:"col",className:"num",children:"Measured"}),i.jsx("th",{scope:"col",className:"num",children:"Requirement"}),i.jsx("th",{scope:"col",children:"Result"})]})}),i.jsxs("tbody",{children:[i.jsxs("tr",{children:[i.jsxs("td",{children:["Savings limit",i.jsxs("div",{className:"text-xs text-muted",children:["Loan ≤ ",$==null?void 0:$.policy.savingsMultiplier,"× savings"]})]}),i.jsx("td",{className:"num",children:C(b.requestedAmount)}),i.jsxs("td",{className:"num",children:["≤ ",C(S.maximumLoanFromSavings)]}),i.jsx("td",{children:i.jsx(Ne,{status:S.checks.savings})})]}),i.jsxs("tr",{children:[i.jsxs("td",{children:["Take-home floor",i.jsx("div",{className:"text-xs text-muted",children:"Employment Act s.19(3)"})]}),i.jsx("td",{className:"num",children:Se(S.retainedIncomeRatio)}),i.jsxs("td",{className:"num",children:["≥ ",Se($==null?void 0:$.policy.minimumRetainedIncomeRatio)]}),i.jsx("td",{children:i.jsx(Ne,{status:S.checks.affordability})})]}),i.jsxs("tr",{children:[i.jsxs("td",{children:["Guarantor cover",i.jsxs("div",{className:"text-xs text-muted",children:["Shortfall: ",C(S.guarantorShortfall)]})]}),i.jsx("td",{className:"num",children:C(b.guarantorContribution)}),i.jsxs("td",{className:"num",children:["≥ ",C(S.requiredGuarantorCoverage)]}),i.jsx("td",{children:i.jsx(Ne,{status:S.checks.guarantorCoverage})})]})]})]})}),i.jsxs("dl",{className:"dl dl-3 mt-3",children:[i.jsx(D,{label:"Monthly instalment",value:C(S.monthlyInstallment)}),i.jsx(D,{label:"Debt-service ratio",value:Se(S.debtServiceRatio)}),i.jsx(D,{label:"Income left after repayment",value:C(S.remainingMonthlyIncome)})]}),S.riskIndicators.length>0&&i.jsx("ul",{className:"mt-3 list-disc space-y-1 pl-5 text-sm text-warn",children:S.riskIndicators.map(m=>i.jsx("li",{children:m},m))}),i.jsxs("div",{className:"mt-3",children:[i.jsxs("div",{className:"flex flex-wrap gap-2",children:[i.jsx("button",{type:"button",onClick:()=>void N(),disabled:E,className:"btn btn-outline btn-sm",children:"Explain this assessment"}),me&&b.status==="UNDER_REVIEW"&&i.jsx("button",{type:"button",onClick:Qe,disabled:E,className:"btn btn-outline btn-sm",children:"Re-run assessment"})]}),I&&i.jsxs("div",{className:"mt-3 rounded-md border border-line bg-paper p-3 text-sm",children:[i.jsx("p",{children:I}),i.jsx("p",{className:"mt-2 text-xs font-semibold uppercase tracking-wide text-muted",children:w})]})]}),i.jsx("p",{className:"hint",children:"Illustrative policy only. Passing the checks is not an approval; final decisions belong to authorised committee members."})]}),Pn(n.role)&&b.status==="UNDER_REVIEW"&&i.jsxs("form",{onSubmit:m=>{m.preventDefault(),re("RECOMMEND")},className:"space-y-3 rounded-lg border border-line p-4",children:[i.jsx("h3",{className:"section-label",children:"Credit officer review"}),i.jsxs("div",{children:[i.jsx("label",{htmlFor:"officer-note",className:"label",children:"Review note (required)"}),i.jsx("textarea",{id:"officer-note",required:!0,maxLength:2e3,value:u,onChange:m=>p(m.target.value),className:"input min-h-20",placeholder:"Summarise your review for the committee or the member."})]}),i.jsxs("div",{className:"flex flex-wrap gap-2",children:[i.jsx("button",{type:"submit",disabled:E||!u.trim(),className:"btn btn-primary",children:"Recommend to committee"}),i.jsx("button",{type:"button",disabled:E||!u.trim(),onClick:()=>re("REQUEST_INFORMATION"),className:"btn btn-outline",children:"Request more information"})]})]}),nc(n.role)&&b.status==="RECOMMENDED"&&i.jsxs("form",{onSubmit:m=>m.preventDefault(),className:"space-y-3 rounded-lg border border-line p-4",children:[i.jsx("h3",{className:"section-label",children:"Committee decision"}),T&&i.jsxs(ye,{tone:"warn",children:[i.jsx("strong",{children:"Four-eyes rule."})," You recommended this application, so another authorised person must record the decision."]}),i.jsxs("div",{children:[i.jsx("label",{htmlFor:"decision-note",className:"label",children:"Decision note (required)"}),i.jsx("textarea",{id:"decision-note",required:!0,maxLength:2e3,value:u,onChange:m=>p(m.target.value),className:"input min-h-20",placeholder:"Record the reasons for the decision."})]}),i.jsxs("div",{className:"flex flex-wrap gap-2",children:[i.jsx("button",{type:"button",disabled:E||T||!u.trim(),onClick:()=>h("APPROVED"),className:"btn btn-accent",children:"Approve"}),i.jsx("button",{type:"button",disabled:E||T||!u.trim(),onClick:()=>h("REJECTED"),className:"btn btn-danger",children:"Reject"})]})]}),i.jsxs("div",{children:[i.jsx("h3",{className:"section-label mb-2",children:"Audit trail"}),i.jsx("div",{className:"overflow-x-auto rounded-md border border-line",children:i.jsxs("table",{className:"tbl",children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{scope:"col",children:"When"}),i.jsx("th",{scope:"col",children:"Status"}),i.jsx("th",{scope:"col",children:"Note"})]})}),i.jsx("tbody",{children:o.map(m=>i.jsxs("tr",{children:[i.jsx("td",{className:"whitespace-nowrap text-muted",children:Fe(m.createdAt)}),i.jsx("td",{className:"whitespace-nowrap font-semibold",children:de(m.toStatus)}),i.jsxs("td",{children:[m.note||i.jsx("span",{className:"text-muted",children:"—"}),i.jsxs("div",{className:"font-mono text-[11px] text-muted",children:["by ",m.actorUid.slice(0,8)]})]})]},m.id))})]})})]})]}):i.jsxs("div",{className:"py-10 text-center",children:[i.jsx("h2",{id:"detail-title",className:"card-title",children:"No application selected"}),i.jsx("p",{className:"mt-1 text-sm text-muted",children:"Choose an application from the queue to review it."})]})}),i.jsx(ks,{})]})]})]})]})}const rc=["MEMBER","CREDIT_OFFICER","LOAN_COMMITTEE","SACCO_ADMIN"];function Nt({children:n}){return i.jsx("main",{id:"main",className:"grid min-h-screen place-items-center bg-paper px-6",children:i.jsx("div",{className:"card card-pad w-full max-w-md text-center",children:n})})}function ac(){const[n,e]=f.useState(null),[t,s]=f.useState(!0),[r,a]=f.useState(null),[o,c]=f.useState(""),[l,d]=f.useState(!1),[u,p]=f.useState(0);f.useEffect(()=>ga(ge,w=>{e(w),s(!1)}),[]);const I=f.useCallback(async w=>{d(!0),c(""),a(null);try{const A=await w.getIdTokenResult();(typeof A.claims.role!="string"||typeof A.claims.saccoId!="string")&&(await j("/auth/ensure-member-role",{method:"POST"}),await w.getIdToken(!0));const _=await j("/session");if(_.uid!==w.uid||!rc.includes(_.role)||!_.saccoId)throw new Error("The server returned an invalid account role or SACCO assignment.");a(_)}catch(A){c(A instanceof Error?A.message:"Could not load your authorised session.")}finally{d(!1)}},[]);f.useEffect(()=>{if(!n){a(null),c(""),d(!1);return}I(n)},[n,I,u]);const y=f.useCallback(async()=>{await ba(ge)},[]);return t?i.jsx(Nt,{children:i.jsx("p",{className:"text-muted",children:"Loading…"})}):n?l||!r&&!o?i.jsx(Nt,{children:i.jsx("p",{className:"text-muted",children:"Opening your workspace…"})}):o||!r?i.jsxs(Nt,{children:[i.jsx("h1",{className:"text-xl",children:"We could not open your workspace"}),i.jsx("p",{role:"alert",className:"mt-2 text-sm text-fail",children:o}),i.jsxs("div",{className:"mt-5 flex justify-center gap-3",children:[i.jsx("button",{type:"button",onClick:()=>p(w=>w+1),className:"btn btn-primary",children:"Try again"}),i.jsx("button",{type:"button",onClick:()=>void y(),className:"btn btn-outline",children:"Sign out"})]})]}):r.role==="MEMBER"?i.jsx(ec,{session:r,onSignOut:y}):i.jsx(sc,{session:r,onSignOut:y}):i.jsx(Go,{})}export{ac as default};
