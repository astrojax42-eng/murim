const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./renderer-Dha3H8ph.js","./three-vendor-D_PX0_yU.js","./sim-core-71EA8mOP.js","./pixelfx-9s_GFqZk.js"])))=>i.map(i=>d[i]);
import{W as Pe,S as O,C as Ae,a as Ve,M as Ni,b as Pi,l as ui,G as zi,c as pt,E as pi,d as qi}from"./sim-core-71EA8mOP.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(o){if(o.ep)return;o.ep=!0;const n=t(o);fetch(o.href,n)}})();const Pa="modulepreload",za=function(a,e){return new URL(a,e).href},Hi={},Fi=function(e,t,i){let o=Promise.resolve();if(t&&t.length>0){let s=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};const c=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),f=d?.nonce||d?.getAttribute("nonce");o=s(t.map(h=>{if(h=za(h,i),h in Hi)return;Hi[h]=!0;const u=h.endsWith(".css"),g=u?'[rel="stylesheet"]':"";if(!!i)for(let L=c.length-1;L>=0;L--){const v=c[L];if(v.href===h&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${g}`))return;const b=document.createElement("link");if(b.rel=u?"stylesheet":Pa,u||(b.as="script"),b.crossOrigin="",b.href=h,f&&b.setAttribute("nonce",f),document.head.appendChild(b),u)return new Promise((L,v)=>{b.addEventListener("load",L),b.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function n(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return o.then(s=>{for(const c of s||[])c.status==="rejected"&&n(c.reason);return e().catch(n)})};let Ht=null,Pt=null;async function qa(a="./data/audio.json"){return Ht||Pt||(Pt=(async()=>{try{const e=await fetch(a,{cache:"no-cache"});if(!e.ok)return null;const t=await e.json();return!t||typeof t!="object"?null:(Ht={version:typeof t.version=="number"?t.version:1,mix:t.mix&&typeof t.mix=="object"?t.mix:void 0,bgm:t.bgm&&typeof t.bgm=="object"?t.bgm:void 0,sfx:t.sfx&&typeof t.sfx=="object"?t.sfx:void 0},Ht)}catch{return null}finally{Pt=null}})(),Pt)}function Ha(){return Ht}const Ui={version:1,sfx:{},bgm:{}};let Te=null,zt=null,Mt=null;function Fa(){if(Mt!==null)return Mt;if(typeof document>"u")return Mt=!1,!1;try{const a=document.createElement("audio");Mt=!!(a.canPlayType&&a.canPlayType('audio/ogg; codecs="vorbis"')!=="")}catch{Mt=!1}return Mt}async function Jt(){return Te||zt||(zt=(async()=>{try{const a=await fetch("./assets/audio/manifest.json",{cache:"no-cache"});if(!a.ok)return Te=Ui,Te;const e=await a.json();return Te={version:typeof e.version=="number"?e.version:1,sfx:e.sfx&&typeof e.sfx=="object"?e.sfx:{},bgm:e.bgm&&typeof e.bgm=="object"?e.bgm:{}},Te}catch{return Te=Ui,Te}finally{zt=null}})(),zt)}function Ua(){return Te}function fa(a){if(!a||a.length===0)return null;const e=Fa(),t=e?".ogg":".mp3",i=e?".mp3":".ogg",o=a.find(s=>s.toLowerCase().endsWith(t));return o||(a.find(s=>s.toLowerCase().endsWith(i))??a[0]??null)}function hi(a){if(!Te)return null;const e=fa(Te.sfx[a]);return e?`./assets/audio/sfx/${e}`:null}function ja(a){if(!Te)return null;const e=fa(Te.bgm[a]);return e?`./assets/audio/bgm/${e}`:null}const ei={ch01:{scale:[293.66,349.23,392,440,523.25,587.33],bassRoot:146.83,bpm:112,melodyPattern:[0,2,3,-1,4,3,2,0,1,2,3,5,4,3,2,-1],ambientKind:"wind",footstepFreq:420,bgmBattleId:"bgm_battle_a"},ch02:{scale:[329.63,392,440,493.88,587.33,659.25],bassRoot:164.81,bpm:124,melodyPattern:[0,3,2,4,3,1,2,0,5,4,3,2,4,2,1,0],ambientKind:"market",footstepFreq:560,bgmBattleId:"bgm_battle_b"},ch03:{scale:[261.63,293.66,329.63,392,440,523.25],bassRoot:130.81,bpm:104,melodyPattern:[0,-1,3,4,5,-1,4,3,2,3,1,0,3,-1,2,0],ambientKind:"temple",footstepFreq:380,bgmBattleId:"bgm_battle_a"},ch04:{scale:[440,523.25,587.33,659.25,783.99,880],bassRoot:110,bpm:108,melodyPattern:[0,2,3,5,4,3,2,-1,3,4,5,3,2,1,0,-1],ambientKind:"pond",footstepFreq:480,bgmBattleId:"bgm_battle_a"},ch05:{scale:[392,440,523.25,587.33,659.25,783.99],bassRoot:196,bpm:116,melodyPattern:[0,1,3,2,4,3,1,0,5,4,2,3,1,0,2,-1],ambientKind:"wind",footstepFreq:320,bgmBattleId:"bgm_battle_a"},ch06:{scale:[277.18,329.63,369.99,415.3,493.88,554.37],bassRoot:138.59,bpm:108,melodyPattern:[0,-1,1,3,2,1,0,-1,4,3,1,2,0,-1,1,0],ambientKind:"wind",footstepFreq:300,bgmBattleId:"bgm_battle_b"},ch07:{scale:[311.13,369.99,415.3,466.16,554.37,622.25],bassRoot:155.56,bpm:120,melodyPattern:[0,2,4,3,2,0,1,2,5,3,4,2,1,0,2,-1],ambientKind:"wind",footstepFreq:340,bgmBattleId:"bgm_battle_a"},ch08:{scale:[349.23,392,440,523.25,587.33,698.46],bassRoot:174.61,bpm:118,melodyPattern:[0,3,4,5,4,2,3,1,0,2,4,3,5,4,2,0],ambientKind:"pond",footstepFreq:440,bgmBattleId:"bgm_battle_a"},ch09:{scale:[293.66,329.63,392,440,523.25,587.33],bassRoot:146.83,bpm:122,melodyPattern:[0,0,2,3,4,3,2,0,5,3,4,2,3,1,0,0],ambientKind:"wind",footstepFreq:360,bgmBattleId:"bgm_battle_b"},ch10:{scale:[349.23,415.3,466.16,523.25,622.25,698.46],bassRoot:174.61,bpm:114,melodyPattern:[5,4,3,-1,2,3,4,2,1,0,2,3,4,5,3,-1],ambientKind:"snow",footstepFreq:950,bgmBattleId:"bgm_battle_b"},ch11:{scale:[277.18,329.63,369.99,415.3,493.88,554.37],bassRoot:138.59,bpm:132,melodyPattern:[0,3,4,3,5,4,3,2,0,4,5,4,3,2,1,0],ambientKind:"blood",footstepFreq:460,bgmBattleId:"bgm_battle_b"}},Oa={huashan:{rate:1.05,filterHz:3400,filterType:"highshelf"},shaolin:{rate:.85,filterHz:1100,filterType:"lowpass"},gaibang:{rate:.9,filterHz:1500,filterType:"lowpass"},wudang:{rate:1.08,filterHz:2600,filterType:"peaking"},emei:{rate:1.12,filterHz:3600,filterType:"highshelf"},zhongnan:{rate:.96,filterHz:2200,filterType:"peaking"},qingcheng:{rate:1.09,filterHz:3e3,filterType:"highshelf"},diancang:{rate:1.03,filterHz:2800,filterType:"peaking"},kongtong:{rate:.88,filterHz:1300,filterType:"lowpass"},kunlun:{rate:1.14,filterHz:3800,filterType:"highshelf"}},ji=7,Va=9,Ga=2,Ka=1.78,ti=.8,Wa=.78,Qa=["sfx_ui_click","sfx_ui_confirm","sfx_ui_cancel"];function Oi(a,e,t=1e-4){const o=new Float32Array(new ArrayBuffer(128));for(let n=0;n<32;n++){const s=n/31;a?o[n]=Math.max(1e-4,t+(e-t)*Math.sin(s*Math.PI*.5)):o[n]=Math.max(1e-4,e*Math.cos(s*Math.PI*.5))}return o}function Vi(a=.74,e=.84){const i=new Float32Array(new ArrayBuffer(8196)),o=Math.max(.02,e-a);for(let n=0;n<2049;n++){const s=n/2048*2-1,c=Math.abs(s);let d;c<=a?d=c:d=a+o*Math.tanh((c-a)/o),i[n]=s<0?-d:d}return i}const Xa={sfx_hit_blade:.72,sfx_hit_blunt:.78,sfx_hit_fist:.92,sfx_hit_throw:1.05,sfx_hit_fire:.72,sfx_hit_ice:1.15,sfx_hit_crit:.76,sfx_swing_blade:.56,sfx_swing_blunt:.54,sfx_swing_throw:.82,sfx_kill_normal:.64,sfx_kill_elite:.85,sfx_pickup_xp:.76,sfx_pickup_silver:.92,sfx_pickup_heal:.9,sfx_dash:.72,sfx_ultimate_cast:.84,sfx_evolve_awaken:.92,sfx_level_up:.82,sfx_player_hit:.92,sfx_revive:1.05,sfx_danger_warn:1.32,sfx_elite_spawn:.88,sfx_boss_spawn:.72,sfx_boss_enrage:.78,sfx_boss_kill:1.05,sfx_chest_open:1.15,sfx_event_start:.82,sfx_event_success:1.15,sfx_event_fail:.62,sfx_joint_strike:.92,sfx_mass_kill:.66,sfx_victory:.85,sfx_defeat:.72,sfx_ui_click:.78,sfx_ui_confirm:1.25,sfx_ui_cancel:1.35},Ya=["sfx_hit_blade","sfx_hit_blunt","sfx_hit_fist","sfx_hit_throw","sfx_hit_fire","sfx_hit_ice","sfx_hit_crit","sfx_swing_blade","sfx_swing_blunt","sfx_swing_throw","sfx_kill_normal","sfx_kill_elite","sfx_pickup_xp","sfx_pickup_silver","sfx_pickup_heal","sfx_dash","sfx_level_up","sfx_player_hit","sfx_danger_warn","sfx_chest_open","sfx_ultimate_cast","sfx_evolve_awaken","sfx_elite_spawn","sfx_boss_spawn","sfx_boss_enrage","sfx_boss_kill","sfx_event_start","sfx_event_success","sfx_event_fail","sfx_mass_kill","sfx_joint_strike","sfx_revive","sfx_victory","sfx_defeat"],Za={sfx_hit_blade:72,sfx_hit_blunt:78,sfx_hit_fist:74,sfx_hit_throw:68,sfx_hit_fire:88,sfx_hit_ice:88,sfx_hit_crit:78,sfx_swing_blade:118,sfx_swing_blunt:125,sfx_swing_throw:105,sfx_kill_normal:96,sfx_pickup_xp:56,sfx_pickup_silver:64,sfx_pickup_heal:75,sfx_danger_warn:300,sfx_ui_click:45};function Ja(a){return a==="shaolin"||a==="gaibang"||a==="kongtong"?"blunt":a==="emei"?"throw":"blade"}class es{ctx=null;masterGainNode=null;sfxBusInputNode=null;sfxCompressor=null;sfxCeilingNode=null;sfxGainNode=null;bgmGainNode=null;bgmDuckNode=null;bgmDuckHoldUntil=0;bgmDuckCurrent=1;limiter=null;masterCeilingNode=null;noiseBuf=null;muted=!1;masterVolume=.8;sfxVolume=.85;bgmVolume=.65;manifestReady=!1;tuning=null;iosSilentPrimed=!1;wantBattleSfxPreload=!1;battleSfxPreloaded=!1;tabHidden=!1;sfxBuffers=new Map;loadingSfx=new Set;failedSfx=new Set;playedFileSfx=new Set;activeSfxVoices=0;activePerId=new Map;lastPlayedMs=new Map;lastPitchById=new Map;pitchRngSeed=1369949137;currentBgmStream=null;fadingOutBgm=null;activeBgmId=null;bgmMode="idle";failedBgm=new Set;lastXpOrbTime=0;xpOrbStreak=0;lastKillSoundTime=0;killPitchStreak=0;bgmStepAccum=0;bgmStepIndex=0;footstepAccum=0;ambientAccum=1.6;currentStageId="ch01";currentIntensity="normal";constructor(){Jt().then(()=>{this.manifestReady=!0,this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.ctx&&this.preloadBattleSfx()}),qa().then(e=>{e&&(this.tuning=e,this.applyMixTuningToNodes())})}getMixNumber(e,t){const i=this.tuning?.mix?.[e];return typeof i=="number"&&Number.isFinite(i)?i:t}applyMixTuningToNodes(){if(!this.ctx)return;const e=this.ctx.currentTime;this.sfxBusInputNode&&this.sfxBusInputNode.gain.setTargetAtTime(this.getMixNumber("sfxBusGain",2.3),e,.02),this.sfxCompressor&&this.sfxCompressor.threshold.setValueAtTime(this.getMixNumber("sfxCompThresholdDb",-10.5),e),this.limiter&&this.limiter.threshold.setValueAtTime(this.getMixNumber("limiterThresholdDb",-3.5),e)}primeIosAudio(){if(!(!this.ctx||this.iosSilentPrimed))try{const e=this.ctx.createBuffer(1,1,22050),t=this.ctx.createBufferSource();t.buffer=e,t.connect(this.ctx.destination),t.start(0),this.iosSilentPrimed=!0}catch{}}unlock(){if(this.manifestReady||Jt().then(()=>{this.manifestReady=!0,this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.preloadBattleSfx()}),this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.primeIosAudio(),this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.preloadBattleSfx();return}const e=window.AudioContext??window.webkitAudioContext;if(e){this.ctx=new e;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-3.5,t.knee.value=3,t.ratio.value=12,t.attack.value=.001,t.release.value=.08;const i=this.ctx.createWaveShaper();i.curve=Vi(.84,.94),i.oversample="2x",t.connect(i),i.connect(this.ctx.destination);const o=this.ctx.createGain(),n=this.ctx.createGain(),s=this.ctx.createGain(),c=this.ctx.createGain();c.gain.setValueAtTime(1,this.ctx.currentTime);const d=this.ctx.createDynamicsCompressor();d.threshold.value=-10.5,d.knee.value=8,d.ratio.value=5,d.attack.value=.002,d.release.value=.085;const f=this.ctx.createWaveShaper();f.curve=Vi(.54,.64),f.oversample="2x";const h=this.ctx.createGain();h.gain.setValueAtTime(2.3,this.ctx.currentTime),h.connect(d),d.connect(f),f.connect(n),n.connect(o),s.connect(c),c.connect(o),o.connect(t),this.limiter=t,this.masterCeilingNode=i,this.masterGainNode=o,this.sfxBusInputNode=h,this.sfxCompressor=d,this.sfxCeilingNode=f,this.sfxGainNode=n,this.bgmGainNode=s,this.bgmDuckNode=c,this.applyMixTuningToNodes(),this.syncBusGains(!0),this.primeIosAudio(),this.buildNoiseBuffer(),this.preloadUiSfx(),this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.preloadBattleSfx()}}preloadUiSfx(){const e=()=>{if(!(!this.ctx||!this.manifestReady))for(const t of Qa){if(this.sfxBuffers.has(t)||this.loadingSfx.has(t)||this.failedSfx.has(t))continue;const i=hi(t);i&&this.preloadSfxBuffer(t,i)}};this.manifestReady?e():Jt().then(()=>{this.manifestReady=!0,e()})}syncBusGains(e=!1){if(!this.ctx||!this.masterGainNode||!this.sfxGainNode||!this.bgmGainNode)return;const t=this.ctx.currentTime,i=this.muted?0:this.masterVolume,o=this.sfxVolume,n=this.bgmVolume;e?(this.masterGainNode.gain.setValueAtTime(i,t),this.sfxGainNode.gain.setValueAtTime(o,t),this.bgmGainNode.gain.setValueAtTime(n,t)):(this.masterGainNode.gain.setTargetAtTime(i,t,.02),this.sfxGainNode.gain.setTargetAtTime(o,t,.02),this.bgmGainNode.gain.setTargetAtTime(n,t,.025))}buildNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate||44100,t=Math.floor(e*.45),i=this.ctx.createBuffer(1,t,e),o=i.getChannelData(0);let n=918273645;for(let s=0;s<t;s++)n=Math.imul(n,1664525)+1013904223>>>0,o[s]=n/4294967296*2-1;this.noiseBuf=i}preloadBattleSfx(){if(this.wantBattleSfxPreload=!0,this.battleSfxPreloaded)return;const e=()=>{if(!(!this.ctx||!this.manifestReady||this.battleSfxPreloaded)){this.battleSfxPreloaded=!0;for(const t of Ya){if(this.sfxBuffers.has(t)||this.loadingSfx.has(t)||this.failedSfx.has(t))continue;const i=hi(t);i&&this.preloadSfxBuffer(t,i)}}};this.manifestReady?e():Jt().then(()=>{this.manifestReady=!0,e()})}setTabHidden(e){this.tabHidden=e,e?(this.currentBgmStream&&!this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.pause(),this.fadingOutBgm&&!this.fadingOutBgm.audioEl.paused&&this.fadingOutBgm.audioEl.pause(),this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})):(this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.currentBgmStream&&!this.muted&&this.bgmVolume>.001&&this.masterVolume>.001&&this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.play().catch(()=>{}))}applyVolume(e,t,i,o){this.muted=e,this.masterVolume=Math.max(0,Math.min(1,t)),this.sfxVolume=Math.max(0,Math.min(1,i)),typeof o=="number"&&(this.bgmVolume=Math.max(0,Math.min(1,o))),this.syncBusGains(!1),this.currentBgmStream&&(this.tabHidden||this.muted||this.bgmVolume<=.001||this.masterVolume<=.001?this.currentBgmStream.audioEl.pause():this.ctx&&this.ctx.state==="running"&&this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.play().catch(()=>{}))}getDebugState(){const e=Ua();return{unlocked:!!(this.ctx&&this.ctx.state==="running"),stageId:this.currentStageId,intensity:this.currentIntensity,bgmStep:this.bgmStepIndex,muted:this.muted,masterVolume:this.masterVolume,sfxVolume:this.sfxVolume,bgmVolume:this.bgmVolume,tabHidden:this.tabHidden,manifestLoaded:!!e,tuningLoaded:!!(this.tuning??Ha()),availableSfxCount:e?Object.keys(e.sfx).length:0,availableBgmCount:e?Object.keys(e.bgm).length:0,decodedSfxCount:this.sfxBuffers.size,playedFileSfxCount:this.playedFileSfx.size,playedFileSfxIds:Array.from(this.playedFileSfx),failedSfxCount:this.failedSfx.size,failedBgmCount:this.failedBgm.size,activeSfxVoices:this.activeSfxVoices,maxSfxVoices:ji,activeBgmId:this.activeBgmId,bgmMode:this.bgmMode}}nextPitchUnit(){return this.pitchRngSeed=Math.imul(this.pitchRngSeed,1664525)+1013904223>>>0,this.pitchRngSeed/4294967296}computeVariedPitch(e,t,i){if(i<=1e-4)return t;const o=this.lastPitchById.get(e);let n=t+(this.nextPitchUnit()*2-1)*i;return o!==void 0&&Math.abs(n-o)<i*.35&&(n=n>=o?Math.min(t+i,o+i*.55):Math.max(t-i,o-i*.55)),this.lastPitchById.set(e,n),Math.max(.5,Math.min(2,n))}preloadSfxBuffer(e,t){if(!this.ctx||this.loadingSfx.has(e)||this.sfxBuffers.has(e)||this.failedSfx.has(e))return;this.loadingSfx.add(e);const i=this.ctx;fetch(t).then(o=>{if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.arrayBuffer()}).then(o=>i.decodeAudioData(o)).then(o=>{this.ctx===i&&this.sfxBuffers.set(e,o)}).catch(()=>{this.failedSfx.add(e)}).finally(()=>{this.loadingSfx.delete(e)})}triggerBgmDuck(e,t,i=.35){if(!this.ctx||!this.bgmDuckNode)return;const o=this.ctx.currentTime,n=Math.max(.32,Math.min(.95,e));if(o<this.bgmDuckHoldUntil&&n>this.bgmDuckCurrent+.04)return;this.bgmDuckCurrent=n,this.bgmDuckHoldUntil=o+t;const s=this.bgmDuckNode.gain;try{s.cancelScheduledValues(o),s.setValueAtTime(Math.max(.05,s.value),o),s.linearRampToValueAtTime(n,o+.022),s.setValueAtTime(n,o+t),s.exponentialRampToValueAtTime(1,o+t+Math.max(.08,i))}catch{}}playSfx(e,t){if(this.muted||!this.ctx||this.ctx.state!=="running"||this.masterVolume*this.sfxVolume<=.001)return!1;const i=!!t?.priority,o=performance.now(),n=this.tuning?.sfx?.[e],s=typeof n?.cooldownMs=="number"&&Number.isFinite(n.cooldownMs)?n.cooldownMs:Za[e]??0,c=this.lastPlayedMs.get(e)??-9999;if(!i&&s>0&&o-c<s)return!1;const d=Math.max(1,Math.round(this.getMixNumber("maxConcurrentSfx",ji))),f=Math.max(d,Math.round(this.getMixNumber("maxPrioritySfx",Va))),h=typeof n?.maxSimultaneous=="number"&&Number.isFinite(n.maxSimultaneous)?Math.max(1,Math.round(n.maxSimultaneous)):Math.max(1,Math.round(this.getMixNumber("defaultMaxPerId",Ga))),u=this.activePerId.get(e)??0;if(i){if(this.activeSfxVoices>=f)return!1}else if(this.activeSfxVoices>=d||u>=h)return!1;this.lastPlayedMs.set(e,o);const g=this.failedSfx.has(e)?null:hi(e),p=this.sfxBuffers.get(e);g&&!p&&this.preloadSfxBuffer(e,g);const b=typeof n?.pitchBase=="number"&&Number.isFinite(n.pitchBase)?n.pitchBase:1,L=(t?.pitchBase??1)*b,v=t?.pitchSpread??(typeof n?.pitchSpread=="number"&&Number.isFinite(n.pitchSpread)?n.pitchSpread:.055),S=this.computeVariedPitch(e,L,v),R=this.sfxBusInputNode??this.sfxGainNode;if(p&&R){const I=this.ctx.createBufferSource();I.buffer=p,I.playbackRate.setValueAtTime(S,this.ctx.currentTime);const E=typeof n?.volume=="number"&&Number.isFinite(n.volume)?n.volume:Xa[e]??.8,N=this.getMixNumber("polyphonyExponent",.56),T=this.getMixNumber("sfxVoiceMaxGain",Wa),M=i?1/Math.sqrt(1+this.activeSfxVoices*.2):1/Math.pow(1+this.activeSfxVoices,N),z=Math.max(.01,Math.min(T,(t?.volume??.48)*E*M)),F=this.ctx.createGain();if(F.gain.setValueAtTime(z,this.ctx.currentTime),t?.filterHz&&t?.filterType){const w=this.ctx.createBiquadFilter();w.type=t.filterType,w.frequency.setValueAtTime(t.filterHz,this.ctx.currentTime),I.connect(w),w.connect(F)}else I.connect(F);return F.connect(R),this.playedFileSfx.add(e),this.activeSfxVoices++,this.activePerId.set(e,u+1),I.onended=()=>{this.activeSfxVoices=Math.max(0,this.activeSfxVoices-1);const w=this.activePerId.get(e)??1;w<=1?this.activePerId.delete(e):this.activePerId.set(e,w-1)},I.start(),!0}return t?.fallback?(t.fallback(),!0):!1}playUiSfx(e="sfx_ui_click"){this.playSfx(e,{pitchSpread:.04,volume:.34,fallback:()=>{e==="sfx_ui_confirm"?this.playTone(587.33,880,.09,"triangle",.05,0,"sfx"):e==="sfx_ui_cancel"?this.playTone(420,260,.075,"sine",.045,0,"sfx"):this.playTone(720,620,.036,"triangle",.032,0,"sfx")}})}playRunStartAccent(){this.playSfx("sfx_event_start",{pitchBase:.96,pitchSpread:.02,volume:.42,fallback:()=>{this.playTone(130.8,65.4,.24,"sine",.14,0,"sfx"),this.playTone(392,523.25,.2,"triangle",.075,.03,"sfx")}})}resolveDesiredBgmId(e){return e.screenMode==="title"||!e.runActive?"bgm_title":e.screenMode==="result"?"bgm_result":e.stageId==="ch11"?"bgm_final":e.intensity==="boss"||e.intensity==="elite"?"bgm_boss":(ei[e.stageId]??ei.ch01).bgmBattleId}startBgmStream(e,t,i,o=ti){if(!this.ctx||!this.bgmGainNode)return;this.currentBgmStream&&(this.stopBgmStream(this.currentBgmStream,o),this.currentBgmStream=null);const n=new Audio(t);n.loop=!1,n.preload="auto",n.crossOrigin="anonymous",n.addEventListener("error",()=>{this.failedBgm.add(e),this.currentBgmStream?.audioEl===n&&(this.stopBgmStream(this.currentBgmStream,.05),this.currentBgmStream=null)}),n.addEventListener("ended",()=>{this.currentBgmStream?.audioEl===n&&!this.tabHidden&&!this.muted&&this.startBgmStream(e,t,!1,.25)});const s=this.ctx.createMediaElementSource(n),c=this.ctx.createGain(),d=this.ctx.currentTime,f=Math.max(.05,o),h=this.getMixNumber("bgmNominalGain",Ka),u=this.tuning?.bgm?.[e]?.volume,g=typeof u=="number"&&Number.isFinite(u)?u:1,p=Math.max(.05,h*g);try{c.gain.setValueCurveAtTime(Oi(!0,p,1e-4),d,f)}catch{c.gain.setValueAtTime(1e-4,d),c.gain.linearRampToValueAtTime(p,d+f)}s.connect(c),c.connect(this.bgmGainNode),this.currentBgmStream={id:e,url:t,audioEl:n,sourceNode:s,fadeGain:c,loopCrossfadeTriggered:!1},this.activeBgmId=e,this.bgmMode="file",!i&&!this.tabHidden&&n.play().catch(()=>{})}syncFileBgm(e,t){if(!this.ctx||!this.bgmGainNode)return!1;const i=this.failedBgm.has(e)?null:ja(e);if(!i)return this.currentBgmStream&&(this.stopBgmStream(this.currentBgmStream,.35),this.currentBgmStream=null),!1;if(this.currentBgmStream&&this.currentBgmStream.id===e){const o=this.currentBgmStream,n=o.audioEl;if(t||this.tabHidden)n.paused||n.pause();else{n.paused&&n.play().catch(()=>{});const s=n.duration;!o.loopCrossfadeTriggered&&Number.isFinite(s)&&s>3&&n.currentTime>=s-ti-.05&&(o.loopCrossfadeTriggered=!0,this.startBgmStream(e,i,!1,ti))}return this.activeBgmId=e,this.bgmMode="file",!0}return this.startBgmStream(e,i,t,ti),!0}stopBgmStream(e,t){if(this.fadingOutBgm&&this.fadingOutBgm!==e)try{this.fadingOutBgm.audioEl.pause(),this.fadingOutBgm.sourceNode.disconnect(),this.fadingOutBgm.fadeGain.disconnect()}catch{}if(this.fadingOutBgm=e,this.ctx){const i=this.ctx.currentTime,o=Math.max(.05,t);try{const n=Math.max(1e-4,e.fadeGain.gain.value);e.fadeGain.gain.cancelScheduledValues(i),e.fadeGain.gain.setValueCurveAtTime(Oi(!1,n),i,o)}catch{try{e.fadeGain.gain.cancelScheduledValues(i),e.fadeGain.gain.setValueAtTime(Math.max(1e-4,e.fadeGain.gain.value),i),e.fadeGain.gain.linearRampToValueAtTime(1e-4,i+o)}catch{}}}window.setTimeout(()=>{try{e.audioEl.pause(),e.sourceNode.disconnect(),e.fadeGain.disconnect()}catch{}this.fadingOutBgm===e&&(this.fadingOutBgm=null)},Math.ceil(t*1e3)+60)}update(e,t){if(this.currentStageId=t.stageId,this.currentIntensity=t.intensity,!this.ctx||this.ctx.state!=="running"){this.bgmMode="idle";return}t.runActive&&!this.battleSfxPreloaded&&this.preloadBattleSfx();const i=this.resolveDesiredBgmId(t),o=this.muted||t.paused||this.masterVolume*this.bgmVolume<=.002,n=this.syncFileBgm(i,o);if(!t.runActive||t.paused||this.muted){n||(this.bgmMode="idle");return}const s=ei[t.stageId]??ei.ch01;if(!n&&this.masterVolume*this.bgmVolume>.002){this.activeBgmId=i,this.bgmMode="synth";const c=t.intensity==="boss"?1.16:t.intensity==="elite"?1.08:1,d=60/(s.bpm*c*2);this.bgmStepAccum+=e,this.bgmStepAccum>=d&&(this.bgmStepAccum=Math.min(d*.5,this.bgmStepAccum-d),this.playBgmStep(s,this.bgmStepIndex,t.intensity),this.bgmStepIndex=(this.bgmStepIndex+1)%64)}if(t.moving&&this.masterVolume*this.sfxVolume>.002){if(this.footstepAccum+=e,this.footstepAccum>=.34){this.footstepAccum=0;const c=.9+this.bgmStepIndex%3*.08;this.playFilteredNoise(.032,s.footstepFreq*c,2.2,.024,"sfx")}}else this.footstepAccum=.22;this.masterVolume*this.sfxVolume>.002&&(this.ambientAccum-=e*(t.blizzardActive?2.2:1),this.ambientAccum<=0&&(this.ambientAccum=t.blizzardActive?1.8:3.6+this.bgmStepIndex%4*.7,this.playAmbientAccent(t.blizzardActive?"snow":s.ambientKind)))}playBgmStep(e,t,i){const o=t>>4&3,n=t&15,s=e.melodyPattern.length,c=o===2?s-1-n:n,d=e.melodyPattern[c%s],f=e.scale.length,h=d<0?-1:o===0?d:o===1?(d+(n>=8?1:0))%f:o===2?(d+2)%f:f-1-d%f;if(h>=0){const u=e.scale[h%f],g=o===2?"sine":"triangle";if(this.playTone(u,u*.998,o===2?.34:.26,g,.068,0,"bgm"),n%4===0||o===1&&n%4===2){const p=e.scale[(h+2)%f]*(o===2?2:1);this.playTone(p,p*.996,.18,"sine",.026,0,"bgm")}}if(n===0||n===8){const u=[1,1.122,1.335,1.189,1.498,1.335,1.122,.891],g=o*2+(n===8?1:0),p=e.bassRoot*u[g%u.length];this.playTone(p,p*.995,.78,"sine",.075,0,"bgm")}if((i==="elite"||i==="boss")&&(n%4===0?this.playTone(108,46,.15,"sine",.095,0,"bgm"):n%4===2&&this.playFilteredNoise(.035,1150,3,.038,"bgm"),h>=0&&n%2===1)){const u=e.scale[h%f]*.5;this.playTone(u,u,.18,"triangle",.042,0,"bgm")}if(i==="boss"){n%2===0&&this.playTone(124,52,.11,"sine",.08,0,"bgm");const u=n%8<4?e.bassRoot:e.bassRoot*(o>=2?1.335:1.189);this.playTone(u,u*1.004,.14,"sawtooth",.03,0,"bgm"),n===0&&this.playTone(e.scale[4]*2,e.scale[4]*1.99,.34,"sine",.036,0,"bgm")}}playAmbientAccent(e){e==="temple"?(this.playTone(196,194,1.35,"sine",.032,0,"sfx"),this.playTone(392,389,.95,"triangle",.014,0,"sfx")):e==="pond"?(this.playTone(880,878,.45,"sine",.022,0,"sfx"),this.playTone(1318.5,1315,.38,"sine",.015,.12,"sfx")):e==="market"?(this.playFilteredNoise(.025,1450,4.5,.025,"sfx"),this.playTone(659.25,656,.24,"triangle",.018,.09,"sfx")):e==="snow"?this.playFilteredNoise(.42,760,1.8,.042,"sfx"):e==="blood"?this.playTone(73.4,65.4,.85,"sine",.045,0,"sfx"):this.playFilteredNoise(.36,480,1.4,.024,"sfx")}playPunchySynthHit(e,t,i){if(t){this.playTone(155*i,44*i,.085,"sine",.14,0,"sfx"),this.playTone(1240*i,2180*i,.06,"triangle",.09,0,"sfx"),this.playFilteredNoise(.036,3600*i,2.2,.085,"sfx");return}switch(e){case Pe.Blade:this.playTone(148*i,54*i,.065,"sine",.105,0,"sfx"),this.playFilteredNoise(.038,3200*i,2.4,.072,"sfx"),this.playTone(960*i,520*i,.042,"triangle",.048,0,"sfx");break;case Pe.Thrust:this.playTone(172*i,64*i,.055,"sine",.1,0,"sfx"),this.playTone(2100*i,840*i,.048,"sawtooth",.044,0,"sfx"),this.playFilteredNoise(.028,4100*i,3,.065,"sfx");break;case Pe.Blunt:this.playTone(118*i,40*i,.09,"sine",.135,0,"sfx"),this.playFilteredNoise(.032,740*i,3.2,.085,"sfx");break;case Pe.Fist:this.playTone(134*i,44*i,.078,"triangle",.125,0,"sfx"),this.playFilteredNoise(.026,1150*i,2,.08,"sfx");break;case Pe.Palm:this.playTone(104*i,36*i,.1,"sine",.13,0,"sfx"),this.playFilteredNoise(.055,1650*i,1.4,.07,"sfx");break;case Pe.Throw:this.playTone(215*i,86*i,.042,"sine",.085,0,"sfx"),this.playTone(1860*i,1320*i,.036,"sine",.058,0,"sfx"),this.playFilteredNoise(.02,3900*i,3.5,.058,"sfx");break}}processEvents(e,t="huashan"){if(this.muted||!this.ctx||this.ctx.state!=="running"||this.masterVolume*this.sfxVolume<=.001)return;const i=this.ctx.currentTime,o=Ja(t);let n=0,s=!1,c=!1,d=-1,f=Pe.Blade;for(let h=0;h<e.count;h++){const u=e.items[h];if(u.type===O.Hit){n++;const g=(u.flag&1)===1,p=(u.flag&32)!==0,b=u.flag>>1&7;(g&&!s||g===s&&u.value>d)&&(s=g,c=p,d=u.value,f=b);continue}switch(u.type){case O.GuardBreak:{const g=u.value===2;this.playTone(g?98:125,32,g?.36:.16,"sine",g?.24:.19,0,"sfx"),this.playTone(1480,420,.16,"sawtooth",.085,0,"sfx"),this.playTone(980,310,.14,"triangle",.08,.02,"sfx"),g&&this.playTone(293.6,286,.45,"triangle",.11,.02,"sfx"),this.playFilteredNoise(.1,2900,1.8,.12,"sfx");break}case O.BossSlam:this.playTone(86,24,.3,"sine",u.flag>=2?.24:.17,0,"sfx"),this.playTone(150,42,.22,"triangle",.12,.01,"sfx"),this.playFilteredNoise(.18,480,1.1,u.flag>=2?.14:.095,"sfx");break;case O.SectFeel:{switch(u.value){case Ve.HuashanPetalSlash:this.playFilteredNoise(.048,u.flag?3900:3300,2.5,.068,"sfx"),this.playTone(u.flag?1180:980,540,.045,"triangle",.042,0,"sfx");break;case Ve.ShaolinHeavySweep:this.playTone(108,38,.16,"sine",.15,0,"sfx"),this.playTone(220,165,.18,"triangle",.075,.01,"sfx"),this.playFilteredNoise(.075,620,1.8,.085,"sfx");break;case Ve.GaibangStaffWine:u.flag>=3?(this.playTone(135,42,.14,"sine",.155,0,"sfx"),this.playFilteredNoise(.11,1450,1.4,.095,"sfx"),this.playTone(540,920,.07,"sine",.055,.02,"sfx")):(this.playTone(u.flag===2?175:145,58,.065,"triangle",.095,0,"sfx"),this.playFilteredNoise(.03,920,3,.065,"sfx"));break;case Ve.WudangJadeChime:{const p=[587.33,659.25,783.99,880,1046.5,1174.66],b=p[Math.abs(u.flag+Math.floor(i*5))%p.length];this.playTone(b,b*1.015,.18,"sine",.058,0,"sfx"),this.playTone(b*2,b*1.98,.1,"triangle",.025,0,"sfx");break}case Ve.EmeiBounceFlash:{const b=1480+Math.min(5,Math.max(0,u.flag))*210;this.playTone(b,b*.78,.065,"sine",.068,0,"sfx"),this.playFilteredNoise(.022,4600,3.5,.045,"sfx");break}case Ve.ZhongnanPlantShock:this.playTone(130,44,.14,"sine",.14,0,"sfx"),this.playTone(880,620,.22,"triangle",.065,.01,"sfx"),this.playFilteredNoise(.06,2100,2.2,.068,"sfx");break;case Ve.QingchengWindTurn:this.playFilteredNoise(.09,2600,1.9,.072,"sfx"),this.playTone(460,740,.075,"sine",.042,0,"sfx");break;case Ve.DiancangPierceFlash:u.flag===1?(this.playTone(195,58,.12,"sine",.135,0,"sfx"),this.playTone(2350,960,.095,"sawtooth",.062,0,"sfx")):this.playTone(1650,720,.08,"triangle",.052,0,"sfx");break;case Ve.KongtongSevenBurst:if(u.flag>=7)this.playTone(95,28,.24,"sine",.21,0,"sfx"),this.playTone(210,52,.18,"sawtooth",.11,0,"sfx"),this.playFilteredNoise(.14,1250,1.2,.12,"sfx");else{const p=.92+u.flag*.055;this.playTone(138*p,48*p,.065,"triangle",.095,0,"sfx")}break;case Ve.KunlunLightningCleave:this.playFilteredNoise(.065,u.flag===1?4800:3800,2.8,.088,"sfx"),this.playTone(u.flag===1?1920:1420,320,.075,"sawtooth",.058,0,"sfx"),u.flag===1&&this.playTone(122,42,.09,"sine",.11,0,"sfx");break}break}case O.PlayerAttack:case O.SlashVfx:case O.LineVfx:{const g=o==="blunt"?"sfx_swing_blunt":o==="throw"?"sfx_swing_throw":"sfx_swing_blade";this.playSfx(g,{pitchSpread:.06,volume:.32,fallback:()=>{const p=this.computeVariedPitch(g,1,.05);o==="blade"?(this.playFilteredNoise(.075,2400*p,1.8,.052,"sfx"),this.playTone(1040*p,440*p,.06,"triangle",.036,0,"sfx")):o==="blunt"?(this.playTone(185*p,72*p,.085,"sine",.068,0,"sfx"),this.playFilteredNoise(.055,560*p,1.4,.044,"sfx")):this.playTone(1420*p,1920*p,.05,"sine",.038,0,"sfx")}});break}case O.StrikeVfx:this.playSfx("sfx_hit_fire",{pitchSpread:.06,volume:.46,fallback:()=>{this.playTone(118,38,.11,"sine",.14,0,"sfx"),this.playFilteredNoise(.11,1950,1.2,.085,"sfx"),this.playTone(580,110,.13,"sawtooth",.062,0,"sfx")}});break;case O.CommonFeel:{const g=u.value,p=.96+this.nextPitchUnit()*.08;switch(g){case Ae.FlyingDagger:u.flag===1?this.playSfx("sfx_hit_throw",{pitchBase:1.06,pitchSpread:.06,volume:.42,fallback:()=>this.playTone(1860*p,1120*p,.04,"triangle",.045,0,"sfx")}):this.playSfx("sfx_swing_throw",{pitchBase:1.04,pitchSpread:.06,volume:.36,fallback:()=>{this.playFilteredNoise(.055,3600*p,2.2,.048,"sfx"),this.playTone(1580*p,2240*p,.045,"sine",.04,0,"sfx")}});break;case Ae.PalmWind:this.playSfx("sfx_swing_blunt",{pitchBase:.92,pitchSpread:.06,volume:.42,fallback:()=>{this.playTone(155*p,62*p,.14,"sine",.11,0,"sfx"),this.playFilteredNoise(.13,980*p,1.1,.072,"sfx")}});break;case Ae.GuardAura:this.playTone(392*p,440*p,.11,"sine",u.flag===1?.062:.036,0,"sfx"),u.flag===1&&this.playTone(784*p,587*p,.06,"triangle",.04,0,"sfx");break;case Ae.SwordOrbit:this.playSfx("sfx_hit_blade",{pitchBase:1.12,pitchSpread:.06,volume:.38,fallback:()=>{this.playTone(1380*p,1760*p,.055,"triangle",.048,0,"sfx"),this.playFilteredNoise(.04,3100*p,2.5,.032,"sfx")}});break;case Ae.ThunderTalisman:this.playTone(96*p,36*p,.16,"sine",.14,0,"sfx"),this.playFilteredNoise(.14,2400*p,1.3,.095,"sfx"),this.playTone(720*p,145*p,.12,"sawtooth",.058,0,"sfx");break;case Ae.FireBomb:this.playSfx("sfx_hit_fire",{pitchBase:.92,pitchSpread:.06,volume:.56,fallback:()=>{this.playTone(125*p,42*p,.2,"sine",.15,0,"sfx"),this.playFilteredNoise(.18,680*p,.9,.095,"sfx"),this.playTone(260*p,95*p,.14,"triangle",.065,.02,"sfx")}});break;case Ae.ChainDart:if(u.flag>=1){const b=1+Math.min(5,u.flag)*.055;this.playSfx("sfx_hit_throw",{pitchBase:b,pitchSpread:.04,volume:.44,fallback:()=>{this.playTone(1180*b,1620*b,.05,"triangle",.058,0,"sfx"),this.playFilteredNoise(.035,3800*b,3,.038,"sfx")}})}else this.playSfx("sfx_swing_throw",{pitchBase:.96,pitchSpread:.06,volume:.36,fallback:()=>{this.playFilteredNoise(.065,2900*p,2.2,.045,"sfx"),this.playTone(920*p,1280*p,.05,"triangle",.042,0,"sfx")}});break;case Ae.FrostPalm:this.playSfx("sfx_hit_ice",{pitchBase:1,pitchSpread:.06,volume:.5,fallback:()=>{this.playFilteredNoise(.11,4200*p,2.8,.068,"sfx"),this.playTone(1560*p,2340*p,.09,"sine",.055,0,"sfx"),this.playTone(1174*p,880*p,.11,"triangle",.048,.02,"sfx")}});break;case Ae.PoisonMist:this.playFilteredNoise(.18,1320*p,2.4,.055,"sfx"),this.playTone(280*p,190*p,.14,"sine",.05,0,"sfx");break;case Ae.LionRoar:this.playTone(112*p,44*p,.34,"sine",.185,0,"sfx"),this.playTone(224*p,92*p,.28,"sawtooth",.082,0,"sfx"),this.playTone(440*p,330*p,.24,"triangle",.075,.03,"sfx"),this.playFilteredNoise(.22,820*p,1,.088,"sfx");break;case Ae.FistGale:this.playSfx("sfx_hit_fist",{pitchBase:.94,pitchSpread:.06,volume:.54,fallback:()=>{this.playTone(138*p,52*p,.16,"sine",.14,0,"sfx"),this.playFilteredNoise(.14,1180*p,1.3,.082,"sfx"),this.playTone(340*p,140*p,.11,"triangle",.068,0,"sfx")}});break;case Ae.Afterimage:u.flag===1?(this.playTone(880*p,1320*p,.08,"triangle",.058,0,"sfx"),this.playFilteredNoise(.07,2600*p,1.9,.045,"sfx")):(this.playFilteredNoise(.09,1800*p,1.6,.04,"sfx"),this.playTone(520*p,780*p,.08,"sine",.042,0,"sfx"));break}break}case O.Kill:if(u.value===1)this.triggerBgmDuck(.55,.36,.35),this.playSfx("sfx_kill_elite",{pitchSpread:.03,volume:.62,priority:!0,fallback:()=>{this.playTone(125,42,.18,"sine",.16,0,"sfx"),this.playTone(523.25,659.25,.16,"triangle",.11,0,"sfx"),this.playTone(783.99,1046.5,.24,"sine",.105,.06,"sfx"),this.playTone(1318.5,1567.98,.28,"sine",.085,.13,"sfx")}});else{i-this.lastKillSoundTime>.75&&(this.killPitchStreak=0);const g=1+Math.min(10,this.killPitchStreak)*.024;this.killPitchStreak=Math.min(10,this.killPitchStreak+1),this.lastKillSoundTime=i;const p=u.value2===1;p&&this.triggerBgmDuck(.68,.22,.28),this.playSfx("sfx_kill_normal",{pitchBase:p?1.05:g,pitchSpread:.02,volume:p?.72:.42,priority:p,fallback:()=>{this.playTone(165*g,72*g,.055,"sine",p?.14:.085,0,"sfx"),this.playTone(340*g,580*g,.052,"triangle",p?.11:.072,0,"sfx")}}),p&&(this.playTone(126,44,.14,"sine",.16,0,"sfx"),this.playTone(784,1174.66,.12,"triangle",.085,.015,"sfx"))}break;case O.PlayerHit:this.triggerBgmDuck(.52,.28,.3),this.playSfx("sfx_player_hit",{pitchSpread:.035,volume:.72,priority:!0,fallback:()=>{this.playTone(155,58,.18,"sawtooth",.16,0,"sfx"),this.playTone(92,42,.16,"sine",.14,0,"sfx")}}),this.playTone(138,52,.12,"sine",.11,0,"sfx");break;case O.Dash:this.playSfx("sfx_dash",{pitchSpread:.05,volume:.44,fallback:()=>{this.playFilteredNoise(.09,1500,1.4,.048,"sfx"),this.playTone(420,820,.095,"sine",.068,0,"sfx")}});break;case O.LevelUp:this.triggerBgmDuck(.46,.42,.4),this.playSfx("sfx_level_up",{pitchSpread:.02,volume:.58,priority:!0,fallback:()=>{this.playTone(523,554,.14,"triangle",.09,0,"sfx"),this.playTone(659,698,.16,"triangle",.095,.055,"sfx"),this.playTone(784,1046,.24,"sine",.09,.11,"sfx")}});break;case O.Evolve:this.triggerBgmDuck(.4,.72,.5),this.playSfx("sfx_evolve_awaken",{pitchSpread:.015,volume:.68,priority:!0,fallback:()=>{this.playTone(110,62,.55,"sine",.16,0,"sfx"),this.playTone(220,587,.42,"sawtooth",.09,.02,"sfx"),this.playTone(587,880,.45,"triangle",.1,.12,"sfx"),this.playTone(880,1175,.48,"sine",.085,.22,"sfx")}});break;case O.Ultimate:{this.triggerBgmDuck(.4,.72,.48);const g=Oa[t]??{rate:1};this.playSfx("sfx_ultimate_cast",{pitchBase:g.rate,pitchSpread:.02,filterHz:g.filterHz,filterType:g.filterType,volume:.68,priority:!0,fallback:()=>this.playSectUltimateFanfare(t)});break}case O.BossSpawn:this.triggerBgmDuck(.42,.75,.45),this.playSfx("sfx_boss_spawn",{pitchSpread:.02,volume:.7,priority:!0,fallback:()=>{this.playTone(95,42,.62,"sine",.18,0,"sfx"),this.playTone(112,68,.58,"sawtooth",.13,.06,"sfx")}});break;case O.BossEnrage:this.triggerBgmDuck(.48,.45,.35),this.playSfx("sfx_boss_enrage",{pitchSpread:.03,volume:.64,priority:!0,fallback:()=>{this.playTone(180,95,.22,"sawtooth",.13,0,"sfx"),this.playTone(220,110,.32,"sawtooth",.14,.14,"sfx")}});break;case O.BossKill:this.triggerBgmDuck(.38,.85,.55),this.playSfx("sfx_boss_kill",{pitchSpread:.015,volume:.72,priority:!0,fallback:()=>{this.playTone(130.8,65.4,.72,"sine",.18,0,"sfx"),this.playTone(392,523.25,.34,"triangle",.1,.08,"sfx"),this.playTone(523.25,783.99,.52,"sine",.11,.2,"sfx")}});break;case O.EliteSpawn:this.playSfx("sfx_elite_spawn",{pitchSpread:.03,volume:.5,fallback:()=>{this.playTone(330,220,.24,"triangle",.09,0,"sfx"),this.playTone(165,110,.28,"sine",.1,.04,"sfx")}});break;case O.MassKill:this.playSfx("sfx_mass_kill",{pitchSpread:.04,volume:.6,fallback:()=>{this.playTone(118,38,.36,"sine",.2,0,"sfx"),this.playTone(440,660,.18,"triangle",.06,.04,"sfx")}});break;case O.Pickup:if(u.flag===10){if(i-this.lastXpOrbTime>.45&&(this.xpOrbStreak=0),i-this.lastXpOrbTime>.036){this.lastXpOrbTime=i;const g=Math.min(15,this.xpOrbStreak);this.xpOrbStreak=Math.min(15,this.xpOrbStreak+1);const p=.88+g*.045;this.playSfx("sfx_pickup_xp",{pitchBase:p,pitchSpread:.012,volume:.36,fallback:()=>{const L=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760,2093,2349.32,2637.02,3135.96,3520,4186.01][g];this.playTone(L,L*1.04,.065,"sine",.048,0,"sfx")}})}}else if(u.flag===3)this.playSfx("sfx_mass_kill",{pitchBase:1.08,pitchSpread:.03,volume:.62,fallback:()=>this.playTone(130,42,.28,"sine",.18,0,"sfx")});else{const g=u.flag===1||u.flag===2?"sfx_pickup_heal":"sfx_pickup_silver";this.playSfx(g,{pitchBase:u.flag===2?1.18:1,pitchSpread:.05,volume:.44,fallback:()=>{this.playTone(740,1020,.058,"sine",.052,0,"sfx")}})}break;case O.ChestOpen:this.playSfx("sfx_chest_open",{pitchSpread:.02,volume:.56,fallback:()=>{this.playTone(523.25,659.25,.14,"triangle",.1,0,"sfx"),this.playTone(659.25,783.99,.16,"triangle",.1,.07,"sfx"),this.playTone(783.99,1046.5,.22,"sine",.105,.14,"sfx"),this.playTone(1046.5,1567.98,.34,"sine",.095,.22,"sfx")}});break;case O.EventStart:this.playSfx("sfx_event_start",{pitchSpread:.02,volume:.52,fallback:()=>{this.playTone(392,523,.24,"triangle",.09,0,"sfx"),this.playTone(523,659,.28,"sine",.08,.12,"sfx")}});break;case O.EventEnd:{const g=u.flag===0&&(u.text??"").includes("실패");this.playSfx(g?"sfx_event_fail":"sfx_event_success",{pitchSpread:.02,volume:.52,fallback:()=>{g?this.playTone(280,165,.3,"triangle",.095,0,"sfx"):this.playTone(523,784,.24,"triangle",.095,0,"sfx")}});break}case O.JointStrike:this.playSfx("sfx_joint_strike",{pitchSpread:.03,volume:.56,fallback:()=>{this.playTone(392,587.33,.22,"triangle",.11,0,"sfx"),this.playTone(587.33,880,.34,"sine",.1,.08,"sfx")}});break;case O.Revive:this.playSfx("sfx_revive",{pitchSpread:.02,volume:.56,fallback:()=>{this.playTone(261,523,.32,"triangle",.11,0,"sfx"),this.playTone(523,1046,.42,"sine",.1,.14,"sfx")}});break;case O.Victory:this.playSfx("sfx_victory",{pitchSpread:0,volume:.6,fallback:()=>{this.playTone(523,523,.22,"triangle",.1,0,"sfx"),this.playTone(659,659,.22,"triangle",.1,.14,"sfx"),this.playTone(784,1046,.48,"sine",.11,.28,"sfx")}});break;case O.Defeat:this.playSfx("sfx_defeat",{pitchSpread:0,volume:.6,fallback:()=>{this.playTone(246,185,.35,"triangle",.11,0,"sfx"),this.playTone(185,110,.55,"sine",.12,.22,"sfx")}});break}}if(n>0){const h=s?"sfx_hit_crit":f===Pe.Fist?"sfx_hit_fist":t==="kunlun"?"sfx_hit_ice":f===Pe.Blunt?"sfx_hit_blunt":f===Pe.Throw?"sfx_hit_throw":f===Pe.Palm?"sfx_hit_fire":"sfx_hit_blade";if(this.triggerBgmDuck(s?.8:.91,s?.14:.08,.2),this.playSfx(h,{pitchSpread:.06,volume:s?.68:.62,fallback:()=>{const u=this.computeVariedPitch(h,1,.06);this.playPunchySynthHit(f,s,u)}}),c){const u=.95+this.nextPitchUnit()*.1;this.playTone(1640*u,920*u,.07,"triangle",.072,0,"sfx"),this.playFilteredNoise(.025,4200*u,3.2,.05,"sfx")}if(n>=2){const u=Math.min(.14,.055+Math.log2(n)*.024);this.playTone(112,38,.095,"sine",u,0,"sfx")}}}playSectUltimateFanfare(e){switch(e){case"huashan":this.playFilteredNoise(.26,2800,1.5,.095,"sfx"),this.playTone(130,52,.38,"sine",.15,0,"sfx"),this.playTone(587.3,880,.32,"triangle",.095,.04,"sfx"),this.playTone(880,1318.5,.42,"sine",.095,.11,"sfx");break;case"shaolin":this.playTone(98,42,.85,"sine",.22,0,"sfx"),this.playTone(196,192,.72,"triangle",.12,.01,"sfx"),this.playTone(392,384,.52,"sine",.08,.03,"sfx");break;case"gaibang":this.playTone(88,38,.58,"sawtooth",.16,0,"sfx"),this.playTone(176,392,.4,"sawtooth",.11,.05,"sfx"),this.playTone(293.6,587.3,.44,"triangle",.1,.12,"sfx"),this.playFilteredNoise(.28,950,1.2,.11,"sfx");break;case"wudang":this.playTone(220,440,.52,"sine",.12,0,"sfx"),this.playTone(659.25,880,.54,"sine",.1,.06,"sfx"),this.playTone(987.7,1318.5,.56,"triangle",.075,.14,"sfx");break;case"emei":this.playTone(523.25,659.25,.36,"sine",.1,0,"sfx"),this.playTone(783.99,1046.5,.42,"sine",.1,.07,"sfx"),this.playTone(1318.5,1567.98,.48,"triangle",.085,.15,"sfx");break;case"zhongnan":this.playTone(145,48,.42,"sine",.16,0,"sfx"),this.playTone(1174.6,784,.24,"triangle",.085,.02,"sfx"),this.playTone(1568,988,.26,"triangle",.08,.08,"sfx"),this.playTone(1975,1175,.32,"sine",.075,.14,"sfx");break;case"qingcheng":this.playFilteredNoise(.36,2200,1.4,.11,"sfx"),this.playTone(115,36,.42,"sine",.17,.06,"sfx"),this.playTone(1680,340,.18,"sawtooth",.075,.08,"sfx");break;case"diancang":this.playTone(110,44,.52,"sawtooth",.14,0,"sfx"),this.playTone(440,1760,.36,"triangle",.095,.03,"sfx"),this.playFilteredNoise(.32,3100,1.3,.1,"sfx");break;case"kongtong":this.playTone(96,30,.24,"sine",.22,0,"sfx"),this.playTone(108,32,.36,"sine",.24,.12,"sfx"),this.playTone(192,480,.34,"sawtooth",.11,.14,"sfx");break;case"kunlun":this.playFilteredNoise(.28,4400,2.2,.115,"sfx"),this.playTone(140,42,.44,"sine",.18,0,"sfx"),this.playTone(2100,420,.16,"sawtooth",.085,.04,"sfx"),this.playTone(2480,520,.2,"sawtooth",.08,.12,"sfx");break;default:this.playTone(125,44,.42,"sine",.17,0,"sfx"),this.playTone(240,720,.36,"sawtooth",.11,.02,"sfx"),this.playTone(520,1040,.34,"triangle",.08,.08,"sfx");break}}playFilteredNoise(e,t,i,o,n){if(!this.ctx||!this.noiseBuf||o<=2e-4)return;const s=this.ctx.currentTime,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(t,s),d.Q.setValueAtTime(i,s);const f=n==="sfx"?o*(.72/Math.sqrt(1+this.activeSfxVoices*.35)):o,h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(f,s+.003),h.gain.exponentialRampToValueAtTime(1e-4,s+Math.max(.01,e));const u=n==="bgm"?this.bgmGainNode:this.sfxBusInputNode??this.sfxGainNode;c.connect(d),d.connect(h),h.connect(u??this.masterGainNode??this.ctx.destination),c.start(s),c.stop(s+e+.015)}playTone(e,t,i,o,n,s=0,c="sfx"){if(!this.ctx||n<=2e-4)return;const d=this.ctx.currentTime+s,f=this.ctx.createOscillator(),h=this.ctx.createGain();f.type=o,f.frequency.setValueAtTime(e,d),f.frequency.exponentialRampToValueAtTime(Math.max(20,t),d+i);const u=c==="sfx"?n*(.72/Math.sqrt(1+this.activeSfxVoices*.35)):n;h.gain.setValueAtTime(1e-4,d),h.gain.linearRampToValueAtTime(u,d+.003),h.gain.exponentialRampToValueAtTime(1e-4,d+Math.max(.012,i));const g=c==="bgm"?this.bgmGainNode:this.sfxBusInputNode??this.sfxGainNode;f.connect(h),h.connect(g??this.masterGainNode??this.ctx.destination),f.start(d),f.stop(d+i+.015)}destroy(){this.currentBgmStream&&(this.stopBgmStream(this.currentBgmStream,.05),this.currentBgmStream=null),this.ctx&&(this.sfxBusInputNode?.disconnect(),this.sfxCompressor?.disconnect(),this.sfxCeilingNode?.disconnect(),this.sfxGainNode?.disconnect(),this.bgmGainNode?.disconnect(),this.bgmDuckNode?.disconnect(),this.masterGainNode?.disconnect(),this.limiter?.disconnect(),this.masterCeilingNode?.disconnect(),this.sfxBusInputNode=null,this.sfxCompressor=null,this.sfxCeilingNode=null,this.sfxGainNode=null,this.bgmGainNode=null,this.bgmDuckNode=null,this.masterGainNode=null,this.limiter=null,this.masterCeilingNode=null,this.ctx.close(),this.ctx=null,this.noiseBuf=null,this.sfxBuffers.clear())}}class ts{keys=new Set;dashQueued=!1;ultQueued=!1;pointerId=null;joyOriginX=0;joyOriginY=0;joyDx=0;joyDy=0;maxJoyRadius=54;joyDeadzoneRatio=.08;gpPrevDash=!1;gpPrevUlt=!1;gpPrevPause=!1;targetEl;handleActionKeys;isPlayingActive;isRunActive;onPauseToggle;onQuickChoice;onFirstGesture;onFirstMove;onTapRipple;gestureFired=!1;hasMoved=!1;constructor(e,t={}){this.targetEl=e,this.handleActionKeys=t.handleActionKeys??!0,this.isPlayingActive=t.isPlayingActive,this.isRunActive=t.isRunActive,this.onPauseToggle=t.onPauseToggle,this.onQuickChoice=t.onQuickChoice,this.onFirstGesture=t.onFirstGesture,this.onFirstMove=t.onFirstMove,this.onTapRipple=t.onTapRipple,window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),document.addEventListener("visibilitychange",this.handleVisibilityChange),e.addEventListener("pointerdown",this.handlePointerDown),e.addEventListener("auxclick",this.handleAuxClick),e.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerUp)}resetRunMovement(){this.hasMoved=!1,this.joyDx=0,this.joyDy=0,this.pointerId=null,this.dashQueued=!1,this.ultQueued=!1}fireGesture(){this.gestureFired||(this.gestureFired=!0,this.onFirstGesture?.())}markMoved(){this.hasMoved||(this.hasMoved=!0,this.onFirstMove?.())}isEditableTarget(e){const t=e;if(!t)return!1;const i=t.tagName;return i==="INPUT"||i==="TEXTAREA"||i==="SELECT"||!!t.isContentEditable}canTriggerCombatAction(){return this.isPlayingActive?this.isPlayingActive():this.handleActionKeys}handleKeyDown=e=>{if(this.fireGesture(),this.isEditableTarget(e.target))return;const t=e.code;if(this.keys.add(t),t==="KeyW"||t==="KeyA"||t==="KeyS"||t==="KeyD"||t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){this.markMoved();return}if(t==="KeyP"&&!e.repeat){(this.isRunActive?this.isRunActive():this.handleActionKeys)&&(e.preventDefault(),this.onPauseToggle?.());return}if(this.canTriggerCombatAction()){if(t==="Space"||t==="ShiftLeft"||t==="ShiftRight"){e.repeat||(e.preventDefault(),this.dashQueued=!0);return}if(t==="KeyE"||t==="KeyQ"){e.repeat||(e.preventDefault(),this.ultQueued=!0);return}if((t==="Enter"||t==="NumpadEnter")&&!e.repeat){const i=document.activeElement?.tagName;i!=="BUTTON"&&i!=="A"&&(e.preventDefault(),this.ultQueued=!0);return}}this.handleActionKeys&&(t==="Escape"&&!e.repeat?this.onPauseToggle?.():t==="Digit1"?this.onQuickChoice?.(0):t==="Digit2"?this.onQuickChoice?.(1):t==="Digit3"?this.onQuickChoice?.(2):t==="Digit4"&&this.onQuickChoice?.(3))};handleKeyUp=e=>{this.keys.delete(e.code)};handleBlur=()=>{this.keys.clear(),this.pointerId=null,this.joyDx=0,this.joyDy=0};handleVisibilityChange=()=>{document.hidden&&this.handleBlur()};handleContextMenu=e=>{this.canTriggerCombatAction()&&e.preventDefault()};handleAuxClick=e=>{e.button===1&&this.canTriggerCombatAction()&&e.preventDefault()};handlePointerDown=e=>{if(this.fireGesture(),e.pointerType!=="touch")try{window.focus()}catch{}if(e.pointerType==="mouse"&&this.canTriggerCombatAction()){if(e.button===2){e.preventDefault(),this.ultQueued=!0;return}if(e.button===1){e.preventDefault(),this.dashQueued=!0;return}}if(e.pointerType==="mouse"&&e.button!==0)return;const t=e.target;if(t&&t.closest('button, a, input, select, [data-ui-interactive="true"]')||this.pointerId!==null)return;e.pointerType==="touch"&&e.cancelable&&e.preventDefault();const i=this.targetEl.getBoundingClientRect();this.pointerId=e.pointerId,this.joyOriginX=e.clientX-i.left,this.joyOriginY=e.clientY-i.top,this.joyDx=0,this.joyDy=0,this.onTapRipple?.(this.joyOriginX,this.joyOriginY)};handlePointerMove=e=>{if(this.pointerId!==e.pointerId)return;const t=this.targetEl.getBoundingClientRect(),i=e.clientX-t.left,o=e.clientY-t.top,n=i-this.joyOriginX,s=o-this.joyOriginY,c=Math.hypot(n,s);c>=this.maxJoyRadius*this.joyDeadzoneRatio&&this.markMoved(),c>this.maxJoyRadius?(this.joyDx=n/c*this.maxJoyRadius,this.joyDy=s/c*this.maxJoyRadius):(this.joyDx=n,this.joyDy=s)};handlePointerUp=e=>{this.pointerId===e.pointerId&&(this.pointerId=null,this.joyDx=0,this.joyDy=0)};triggerDash(){this.fireGesture(),this.dashQueued=!0}triggerUltimate(){this.fireGesture(),this.ultQueued=!0}pollGamepad(e){if(e.gx=0,e.gy=0,typeof navigator>"u"||typeof navigator.getGamepads!="function")return;let t;try{t=navigator.getGamepads()}catch{return}let i=null;for(let u=0;u<t.length;u++)if(t[u]&&t[u].connected){i=t[u];break}if(!i){this.gpPrevDash=!1,this.gpPrevUlt=!1,this.gpPrevPause=!1;return}let o=i.axes[0]??0,n=i.axes[1]??0;const s=Math.hypot(o,n),c=.18;if(s>c){const u=Math.min(1,(s-c)/(1-c));e.gx=o/s*u,e.gy=n/s*u,this.fireGesture(),this.markMoved()}else{let u=0,g=0;if(i.buttons[14]?.pressed&&(u-=1),i.buttons[15]?.pressed&&(u+=1),i.buttons[12]?.pressed&&(g-=1),i.buttons[13]?.pressed&&(g+=1),u!==0||g!==0){const p=Math.hypot(u,g);e.gx=u/p,e.gy=g/p,this.fireGesture(),this.markMoved()}}const d=!!i.buttons[0]?.pressed,f=!!(i.buttons[2]?.pressed||i.buttons[3]?.pressed),h=!!i.buttons[9]?.pressed;d&&!this.gpPrevDash&&this.canTriggerCombatAction()&&(this.fireGesture(),this.dashQueued=!0),f&&!this.gpPrevUlt&&this.canTriggerCombatAction()&&(this.fireGesture(),this.ultQueued=!0),h&&!this.gpPrevPause&&(this.isRunActive?this.isRunActive():this.handleActionKeys)&&(this.fireGesture(),this.onPauseToggle?.()),this.gpPrevDash=d,this.gpPrevUlt=f,this.gpPrevPause=h}gpScratch={gx:0,gy:0};pollGamepadPauseOnly(){this.pollGamepad(this.gpScratch)}sample(e,t=1/60){let i=0,o=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(i-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(i+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(o-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(o+=1);const n=Math.hypot(i,o);if(n>1&&(i/=n,o/=n),i===0&&o===0&&this.pointerId!==null){const s=Math.hypot(this.joyDx,this.joyDy),c=Math.min(1,s/this.maxJoyRadius);if(c>this.joyDeadzoneRatio&&s>1e-4){const d=(c-this.joyDeadzoneRatio)/(1-this.joyDeadzoneRatio);i=this.joyDx/s*d,o=this.joyDy/s*d,this.markMoved()}}return this.pollGamepad(this.gpScratch),i===0&&o===0&&(this.gpScratch.gx!==0||this.gpScratch.gy!==0)&&(i=this.gpScratch.gx,o=this.gpScratch.gy),e.moveX=i,e.moveY=o,e.dash=this.dashQueued,e.ultimate=this.ultQueued,this.dashQueued=!1,this.ultQueued=!1,e}getJoystickVisual(){return this.pointerId===null?{active:!1,originX:0,originY:0,knobX:0,knobY:0}:{active:!0,originX:this.joyOriginX,originY:this.joyOriginY,knobX:this.joyOriginX+this.joyDx,knobY:this.joyOriginY+this.joyDy}}destroy(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.targetEl.removeEventListener("pointerdown",this.handlePointerDown),this.targetEl.removeEventListener("auxclick",this.handleAuxClick),this.targetEl.removeEventListener("contextmenu",this.handleContextMenu),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerUp)}}let tt=null,ii=null;function ga(a){let e=a.trim().replace(/\\/g,"/");return e.startsWith("./")&&(e=e.slice(2)),e.startsWith("/")&&(e=e.slice(1)),e.startsWith("assets/")&&(e=e.slice(7)),e}async function Gi(){return tt||ii||(ii=(async()=>{try{const a=await fetch("./assets/manifest.json",{cache:"no-store"});if(a.ok){const e=await a.json(),t=new Set(Array.isArray(e.files)?e.files.map(ga):[]),i=new Set(Array.isArray(e.sprites)?e.sprites:[]);tt={version:e.version??1,files:t,sprites:i,loaded:!0};const o=window,n={files:Array.from(t),sprites:Array.from(i)};if(o.__assetManifest=n,o.__GUPA_ASSET_MANIFEST__=n,typeof o.__GUPA_REGISTER_ASSETS__=="function")try{o.__GUPA_REGISTER_ASSETS__(n)}catch{}return tt}}catch{}return tt={version:0,files:new Set,sprites:new Set,loaded:!1},tt})(),ii)}function Un(a){return!tt||!tt.loaded?!0:tt.files.has(ga(a))}const ma="gupa_survivors_save_v1",is="gupa_survivors_save_corrupt_backup",Gt=1,vi=["huashan","shaolin","gaibang"],yi=["plumSword","arhatStaff","drunkStaff"],ki=["grunt"];function ba(){return{muted:!1,masterVolume:.8,sfxVolume:.85,bgmVolume:.65,quality:"auto",screenShake:"full",reduceFlash:!1,vibration:!0,leftHandMode:!1,textScale:"normal",colorblindEnemyRim:"red"}}function xa(){return{totalRuns:0,totalClears:0,totalKills:0,totalSurvivalSec:0,totalSilverEarned:0,bestSurvivalSec:0,bestKills:0,bestLevel:1,totalEvolutions:0,bestRunEvolutions:0,dailyClears:0,eventSuccessCounts:{}}}function va(){return{dismissedAll:!1,seenTips:[],seenStories:[]}}function Ft(){return{version:Gt,updatedAt:Date.now(),silver:0,upgrades:{},unlockedCharacters:[...vi],unlockedCostume2:[],clearedStages:{},characterMastery:{},bestRecords:[],selectedCharacterId:"huashan",selectedCompanionId:null,selectedStageId:"ch01",selectedDifficultyId:"normal",settings:ba(),stats:xa(),onboarding:va(),discoveredSkills:[...yi],discoveredEnemies:[...ki],discoveredEvolutions:[],claimedAchievements:[],dailyRecords:{}}}function Ie(a){return typeof a=="object"&&a!==null&&!Array.isArray(a)}function te(a,e=0){return typeof a=="number"&&Number.isFinite(a)&&a>=0?a:e}function fi(a,e){return typeof a!="number"||!Number.isFinite(a)?e:Math.max(0,Math.min(1,a))}function Ge(a,e=[]){if(!Array.isArray(a))return[...e];const t=[];for(const i of a)typeof i=="string"&&i.length>0&&!t.includes(i)&&t.push(i);return t}function as(a){return a==="full"||a==="reduced"||a==="off"?a:"full"}function ss(a){return a==="normal"||a==="large"||a==="xlarge"?a:"normal"}function ns(a){return a==="red"||a==="orange"||a==="cyan"||a==="yellow"?a:"red"}function os(a){return a==="auto"||a==="low"||a==="medium"||a==="high"?a:"auto"}function rs(a){const e=ba();return Ie(a)?{muted:typeof a.muted=="boolean"?a.muted:e.muted,masterVolume:fi(a.masterVolume,e.masterVolume),sfxVolume:fi(a.sfxVolume,e.sfxVolume),bgmVolume:fi(a.bgmVolume,e.bgmVolume),quality:os(a.quality),screenShake:as(a.screenShake),reduceFlash:typeof a.reduceFlash=="boolean"?a.reduceFlash:e.reduceFlash,vibration:typeof a.vibration=="boolean"?a.vibration:e.vibration,leftHandMode:typeof a.leftHandMode=="boolean"?a.leftHandMode:e.leftHandMode,textScale:ss(a.textScale),colorblindEnemyRim:ns(a.colorblindEnemyRim)}:e}function ya(a){if(!Ie(a))return{};const e={};for(const[t,i]of Object.entries(a))typeof i=="number"&&Number.isFinite(i)&&i>=0&&(e[t]=Math.floor(i));return e}function ls(a){if(!Ie(a))return{};const e={};for(const[t,i]of Object.entries(a))Ie(i)&&(e[t]={cleared:!!i.cleared,bestTimeSec:te(i.bestTimeSec,0),bestKills:Math.floor(te(i.bestKills,0)),clearedDifficulties:Ge(i.clearedDifficulties),clearedCharacters:Ge(i.clearedCharacters)});return e}function cs(a){if(!Ie(a))return{};const e={};for(const[t,i]of Object.entries(a))Ie(i)&&(e[t]={kills:Math.floor(te(i.kills,0)),survivalSec:te(i.survivalSec,0),runs:Math.floor(te(i.runs,0)),clears:Math.floor(te(i.clears,0)),score:Math.floor(te(i.score,0))});return e}function ds(a){if(!Array.isArray(a))return[];const e=[];for(const t of a)if(Ie(t)&&!(typeof t.characterId!="string"||typeof t.stageId!="string")&&(e.push({id:typeof t.id=="string"?t.id:`rec_${e.length}`,timestamp:te(t.timestamp,Date.now()),characterId:t.characterId,stageId:t.stageId,difficultyId:typeof t.difficultyId=="string"?t.difficultyId:"normal",victory:!!t.victory,elapsedSec:te(t.elapsedSec,0),kills:Math.floor(te(t.kills,0)),silverEarned:Math.floor(te(t.silverEarned,0)),level:Math.max(1,Math.floor(te(t.level,1))),isDaily:!!t.isDaily}),e.length>=30))break;return e}function us(a){const e=va();return Ie(a)?{dismissedAll:typeof a.dismissedAll=="boolean"?a.dismissedAll:e.dismissedAll,seenTips:Ge(a.seenTips),seenStories:Ge(a.seenStories)}:e}function ps(a){if(!Ie(a))return{};const e={};for(const[t,i]of Object.entries(a))Ie(i)&&(e[t]={dateKey:t,attempts:Math.floor(te(i.attempts,0)),cleared:!!i.cleared,bestTimeSec:te(i.bestTimeSec,0),bestKills:Math.floor(te(i.bestKills,0))});return e}function hs(a){const e=xa();return Ie(a)?{totalRuns:Math.floor(te(a.totalRuns,0)),totalClears:Math.floor(te(a.totalClears,0)),totalKills:Math.floor(te(a.totalKills,0)),totalSurvivalSec:te(a.totalSurvivalSec,0),totalSilverEarned:Math.floor(te(a.totalSilverEarned,0)),bestSurvivalSec:te(a.bestSurvivalSec,0),bestKills:Math.floor(te(a.bestKills,0)),bestLevel:Math.max(1,Math.floor(te(a.bestLevel,1))),totalEvolutions:Math.floor(te(a.totalEvolutions,0)),bestRunEvolutions:Math.floor(te(a.bestRunEvolutions,0)),dailyClears:Math.floor(te(a.dailyClears,0)),eventSuccessCounts:ya(a.eventSuccessCounts)}:e}function ka(a){if(!Ie(a))throw new Error("Save root is not an object");const e=a.version;if(typeof e!="number"||!Number.isInteger(e)||e<1)throw new Error("Invalid or missing save version");const t=e!==Gt?e:null,i=Ge(a.unlockedCharacters,[...vi]);for(const c of vi)i.includes(c)||i.push(c);const o=Ge(a.discoveredSkills,[...yi]);for(const c of yi)o.includes(c)||o.push(c);const n=Ge(a.discoveredEnemies,[...ki]);for(const c of ki)n.includes(c)||n.push(c);return{data:{version:Gt,updatedAt:te(a.updatedAt,Date.now()),silver:Math.floor(te(a.silver,0)),upgrades:ya(a.upgrades),unlockedCharacters:i,unlockedCostume2:Ge(a.unlockedCostume2),clearedStages:ls(a.clearedStages),characterMastery:cs(a.characterMastery),bestRecords:ds(a.bestRecords),selectedCharacterId:typeof a.selectedCharacterId=="string"&&a.selectedCharacterId.length>0?a.selectedCharacterId:"huashan",selectedCompanionId:typeof a.selectedCompanionId=="string"&&a.selectedCompanionId.length>0?a.selectedCompanionId:null,selectedStageId:typeof a.selectedStageId=="string"&&a.selectedStageId.length>0?a.selectedStageId:"ch01",selectedDifficultyId:typeof a.selectedDifficultyId=="string"&&a.selectedDifficultyId.length>0?a.selectedDifficultyId:"normal",settings:rs(a.settings),stats:hs(a.stats),onboarding:us(a.onboarding),discoveredSkills:o,discoveredEnemies:n,discoveredEvolutions:Ge(a.discoveredEvolutions),claimedAchievements:Ge(a.claimedAchievements),dailyRecords:ps(a.dailyRecords)},migratedFromVersion:t}}function wa(a){if(a)return a;try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{return null}return null}function Tt(a){const e=wa(a);if(!e)return{data:Ft(),recoveredFromCorruption:!1,migratedFromVersion:null};let t=null;try{t=e.getItem(ma)}catch{return{data:Ft(),recoveredFromCorruption:!1,migratedFromVersion:null}}if(t===null||t.trim()==="")return{data:Ft(),recoveredFromCorruption:!1,migratedFromVersion:null};try{const i=JSON.parse(t),{data:o,migratedFromVersion:n}=ka(i);return n!==null&&re(o,e),{data:o,recoveredFromCorruption:!1,migratedFromVersion:n}}catch{try{e.setItem(is,t)}catch{}const i=Ft();return re(i,e),{data:i,recoveredFromCorruption:!0,migratedFromVersion:null}}}function re(a,e){const t=wa(e);if(!t)return!1;try{const i={...a,version:Gt,updatedAt:Date.now()};return t.setItem(ma,JSON.stringify(i)),!0}catch{return!1}}function fs(a){const e=Ft();return re(e,a),e}function gs(a){return JSON.stringify({...a,version:Gt},null,2)}function ms(a,e){try{const t=JSON.parse(a),{data:i}=ka(t);return re(i,e),i}catch{return null}}const bs=[{id:"hp",name:"단전 강화",desc:"최대 체력 +10",stat:"maxHp",maxLevel:5,perLevel:10,costs:[60,120,220,360,550]},{id:"might",name:"내공 증진",desc:"모든 피해 +6%",stat:"might",maxLevel:5,perLevel:.06,costs:[80,160,280,440,650]},{id:"armor",name:"금강 호체",desc:"방어력 +1",stat:"armor",maxLevel:4,perLevel:1,costs:[90,190,340,520]},{id:"speed",name:"신법 단련",desc:"이동 속도 +4%",stat:"moveSpeed",maxLevel:5,perLevel:.13,costs:[70,140,240,380,560]},{id:"pickup",name:"흡성 공력",desc:"흡수 범위 +12%",stat:"pickup",maxLevel:5,perLevel:.15,costs:[60,120,210,330,480]},{id:"growth",name:"깨달음",desc:"경험 획득 +8%",stat:"growth",maxLevel:5,perLevel:.08,costs:[80,170,300,460,680]},{id:"greed",name:"행상 수완",desc:"은자 획득 +10%",stat:"greed",maxLevel:5,perLevel:.1,costs:[70,150,260,420,620]},{id:"regen",name:"운기 회복",desc:"초당 체력 재생 +0.2",stat:"regen",maxLevel:4,perLevel:.2,costs:[100,220,380,580]},{id:"cooldown",name:"쾌수 수련",desc:"무공 재사용 대기 -2.5%",stat:"cooldown",maxLevel:4,perLevel:-.025,costs:[110,240,420,660]},{id:"area",name:"기운 확장",desc:"무공 범위 +6%",stat:"area",maxLevel:5,perLevel:.06,costs:[85,175,310,480,700]},{id:"projSpeed",name:"질풍 투척",desc:"투사체 속도 +8%",stat:"projSpeed",maxLevel:4,perLevel:.08,costs:[75,155,270,420]},{id:"crit",name:"급소 간파",desc:"치명타 확률 +3%",stat:"critChance",maxLevel:5,perLevel:.03,costs:[95,195,340,520,760]},{id:"revival",name:"기사회생",desc:"판당 부활 +1회",stat:"revival",maxLevel:3,perLevel:1,costs:[350,750,1300]},{id:"reroll",name:"비급 다시뽑기",desc:"판당 재추첨 +1회",stat:"reroll",maxLevel:4,perLevel:1,costs:[120,260,450,720]},{id:"banish",name:"비급 제외",desc:"판당 제외 +1회",stat:"banish",maxLevel:3,perLevel:1,costs:[140,310,540]},{id:"startLevel",name:"입문 선행",desc:"시작 레벨 +1",stat:"startLevel",maxLevel:3,perLevel:1,costs:[220,480,880]}],Sa={ch01:"wudang",ch02:"emei",ch03:"zhongnan",ch04:"qingcheng",ch05:"diancang",ch06:"kongtong",ch07:"kunlun"},xs={huashan:"ch01",gaibang:"ch02",shaolin:"ch03",wudang:"ch04",emei:"ch05",zhongnan:"ch06",qingcheng:"ch07",diancang:"ch08",kongtong:"ch09",kunlun:"ch10"},ai=[{id:"rank1",nameKey:"meta.rank.rank1",fallbackName:"삼류",reqScore:0,targetRuns:0},{id:"rank2",nameKey:"meta.rank.rank2",fallbackName:"이류",reqScore:5e3,targetRuns:5},{id:"rank3",nameKey:"meta.rank.rank3",fallbackName:"일류",reqScore:15e3,targetRuns:15},{id:"rank4",nameKey:"meta.rank.rank4",fallbackName:"절정",reqScore:3e4,targetRuns:30},{id:"rank5",nameKey:"meta.rank.rank5",fallbackName:"초절정",reqScore:6e4,targetRuns:60},{id:"rank6",nameKey:"meta.rank.rank6",fallbackName:"화경",reqScore:1e5,targetRuns:100},{id:"rank7",nameKey:"meta.rank.rank7",fallbackName:"현경",reqScore:16e4,targetRuns:160}];function li(a){const e=a?.masteryRanks;return Array.isArray(e)&&e.length>0?e.map((t,i)=>{const o=ai[i]??ai[ai.length-1],n=t.id||o.id;return{id:n,nameKey:`meta.rank.${n}`,fallbackName:t.name||o.fallbackName,reqScore:typeof t.reqScore=="number"?t.reqScore:o.reqScore,targetRuns:typeof t.targetRuns=="number"?t.targetRuns:o.targetRuns}}):ai}function it(a,e){const t=li(e),i=Math.max(0,Math.floor(a));let o=0;for(let d=t.length-1;d>=0;d-=1)if(i>=t[d].reqScore){o=d;break}const n=t[o],s=t[o+1]??null,c=s===null?1:Math.max(0,Math.min(1,(i-n.reqScore)/Math.max(1,s.reqScore-n.reqScore)));return{id:n.id,nameKey:n.nameKey,fallbackName:n.fallbackName,reqScore:n.reqScore,nextReqScore:s?s.reqScore:null,progress:c}}function Ct(a){return a&&Array.isArray(a.upgrades)&&a.upgrades.length>0?a.upgrades:bs}function bt(a,e){return Math.max(0,Math.floor(a.upgrades[e]??0))}function Xt(a,e){if(e>=a.maxLevel)return null;if(e<a.costs.length)return a.costs[e];const t=a.costs[a.costs.length-1]??100;return Math.round(t*Math.pow(1.6,e-a.costs.length+1))}function $a(a,e){const t=bt(a,e.id),i=Xt(e,t);return i!==null&&a.silver>=i}function vs(a,e){return Ct(e).some(i=>$a(a,i))}function ys(a,e){const t=bt(a,e.id),i=Xt(e,t);return i===null||a.silver<i?null:{...a,updatedAt:Date.now(),silver:a.silver-i,upgrades:{...a.upgrades,[e.id]:t+1}}}function Ma(a,e){const t=Ct(e);let i=0;for(const o of t){const n=Math.min(o.maxLevel,bt(a,o.id));for(let s=0;s<n;s+=1)i+=Xt(o,s)??0}return i}function ks(a,e){const t=Ma(a,e);return{...a,updatedAt:Date.now(),silver:a.silver+t,upgrades:{}}}function Ta(a,e){const t=Ct(e),i={};let o=0,n=0,s=0;for(const c of t){const d=Math.min(c.maxLevel,bt(a,c.id));if(d<=0)continue;const f=c.perLevel*d;if(c.stat==="reroll")o+=Math.round(f);else if(c.stat==="banish")n+=Math.round(f);else if(c.stat==="startLevel")s+=Math.round(f);else{const h=c.stat;i[h]=(i[h]??0)+f}}return{stats:i,rerolls:o,banishes:n,startLevel:s}}function ct(){try{if(typeof window>"u")return!1;const a=(new URLSearchParams(window.location.search).get("unlock")??"").toLowerCase();return a==="all"||a==="1"||a==="true"}catch{return!1}}function Ke(a,e,t){if(ct()||a.unlockedCharacters.includes(e))return!0;const i=t?.unlock;return i?.type==="default"?!0:i?.type==="clearStage"&&i.stage?!!a.clearedStages[i.stage]?.cleared:!1}function Ki(a,e,t){if(ct()||e<=1)return!0;const i=t?.unlock;if(i){if(i.type==="default")return!0;if(i.type==="clearStage"&&i.stage)return!!a.clearedStages[i.stage]?.cleared;if(i.type==="surviveSec"&&i.stage&&typeof i.seconds=="number"){const n=a.clearedStages[i.stage];return!!(n?.cleared||n&&n.bestTimeSec>=i.seconds)}}const o=`ch${String(e-1).padStart(2,"0")}`;return!!a.clearedStages[o]?.cleared}function Ea(a,e,t,i){const o=Math.max(0,Math.floor(e.silverEarned)),n=Math.max(0,Math.floor(e.kills)),s=Math.max(0,e.elapsedSec),c=a.characterMastery[e.characterId]??{kills:0,survivalSec:0,runs:0,clears:0,score:0},d=it(c.score,i),f=i?.masteryProgress,h=f?.killScore??.08,u=f?.surviveSecScore??.45,g=e.victory?e.difficultyId==="lethal"?f?.lethalBonus??600:e.difficultyId==="master"?f?.masterBonus??350:f?.clearBonus??200:0,p=Math.floor(n*h+s*u+g),b={kills:c.kills+n,survivalSec:c.survivalSec+s,runs:c.runs+1,clears:c.clears+(e.victory?1:0),score:c.score+p},L=it(b.score,i),v=a.clearedStages[e.stageId]??{cleared:!1,bestTimeSec:0,bestKills:0,clearedDifficulties:[],clearedCharacters:[]},S=[...v.clearedDifficulties],R=[...v.clearedCharacters];e.victory&&(S.includes(e.difficultyId)||S.push(e.difficultyId),R.includes(e.characterId)||R.push(e.characterId));const I={cleared:v.cleared||e.victory,bestTimeSec:Math.max(v.bestTimeSec,s),bestKills:Math.max(v.bestKills,n),clearedDifficulties:S,clearedCharacters:R},E=!!v.cleared,N=[];if(e.victory&&!E){const D=Number(e.stageId.replace(/\D/g,""));Number.isFinite(D)&&D>=1&&D<11&&N.push(`ch${String(D+1).padStart(2,"0")}`)}const T=[...a.unlockedCharacters],M=[];if(e.victory){if(t)for(const[V,Re]of Object.entries(t))Re.unlock?.type==="clearStage"&&Re.unlock.stage===e.stageId&&!T.includes(V)&&(T.push(V),M.push(V));const D=Sa[e.stageId];D&&!T.includes(D)&&(T.push(D),M.push(D))}const z=[...a.unlockedCostume2],F=[];e.victory&&xs[e.characterId]===e.stageId&&!z.includes(e.characterId)&&(z.push(e.characterId),F.push(e.characterId));const C=[{id:`run_${Date.now()}_${Math.floor(Math.random()*1e3)}`,timestamp:Date.now(),characterId:e.characterId,stageId:e.stageId,difficultyId:e.difficultyId,victory:e.victory,elapsedSec:s,kills:n,silverEarned:o,level:Math.max(1,Math.floor(e.level)),isDaily:!!e.isDaily},...a.bestRecords].slice(0,30),B=s>0&&s>a.stats.bestSurvivalSec,H=n>0&&n>a.stats.bestKills,J=[...a.discoveredSkills],Y=[...a.discoveredEvolutions];for(const D of[...e.weaponIds??[],...e.passiveIds??[]])D&&!J.includes(D)&&J.push(D);const me=(e.evolvedIds??[]).length;for(const D of e.evolvedIds??[])D&&!Y.includes(D)&&Y.push(D),D&&!J.includes(D)&&J.push(D);const ue={...a.dailyRecords};if(e.isDaily&&e.dailyDateKey){const D=ue[e.dailyDateKey]??{dateKey:e.dailyDateKey,attempts:0,cleared:!1,bestTimeSec:0,bestKills:0};ue[e.dailyDateKey]={dateKey:e.dailyDateKey,attempts:D.attempts+1,cleared:D.cleared||e.victory,bestTimeSec:Math.max(D.bestTimeSec,s),bestKills:Math.max(D.bestKills,n)}}return{save:{...a,updatedAt:Date.now(),silver:a.silver+o,unlockedCharacters:T,unlockedCostume2:z,clearedStages:{...a.clearedStages,[e.stageId]:I},characterMastery:{...a.characterMastery,[e.characterId]:b},bestRecords:C,discoveredSkills:J,discoveredEvolutions:Y,dailyRecords:ue,stats:{totalRuns:a.stats.totalRuns+1,totalClears:a.stats.totalClears+(e.victory?1:0),totalKills:a.stats.totalKills+n,totalSurvivalSec:a.stats.totalSurvivalSec+s,totalSilverEarned:a.stats.totalSilverEarned+o,bestSurvivalSec:Math.max(a.stats.bestSurvivalSec,s),bestKills:Math.max(a.stats.bestKills,n),bestLevel:Math.max(a.stats.bestLevel,Math.max(1,Math.floor(e.level))),totalEvolutions:a.stats.totalEvolutions+me,bestRunEvolutions:Math.max(a.stats.bestRunEvolutions,me),dailyClears:a.stats.dailyClears+(e.isDaily&&e.victory?1:0),eventSuccessCounts:{...a.stats.eventSuccessCounts}}},newlyUnlockedCharacters:M,newlyUnlockedStages:N,newlyUnlockedCostume2:F,previousRankId:d.id,newRankId:L.id,rankedUp:L.id!==d.id,isNewBestTime:B,isNewBestKills:H}}const wi=[{id:"noDash",title:"경공 금지",desc:"경공 없이 순수 보법과 무공으로 밤을 넘긴다.",bonus:40},{id:"threeWeapons",title:"무공 3칸 제한",desc:"소수 정예 무공만으로 밀도를 끌어올려 버틴다.",bonus:50},{id:"glassCannon",title:"배수의 진",desc:"내공 피해 +45% · 치명 +15% · 최대 체력 절반으로 승부한다.",bonus:45},{id:"eliteSwarm",title:"정예 강습",desc:"정예가 자주 나타나 비급 상자가 쏟아지는 밤.",bonus:50},{id:"ironNight",title:"혈월 폭주",desc:"고수 난이도 정해진 판에서 한계를 시험한다.",bonus:60}],Wi=["huashan","shaolin","gaibang"];function ws(a=new Date){const e=a.getFullYear(),t=String(a.getMonth()+1).padStart(2,"0"),i=String(a.getDate()).padStart(2,"0");return`${e}-${t}-${i}`}function Kt(a=ws()){let e=2166136261;for(let d=0;d<a.length;d+=1)e^=a.charCodeAt(d),e=Math.imul(e,16777619);const t=(e>>>0)%9e5+1e5,i=wi[t%wi.length],o=Wi[(t>>>3)%Wi.length],s=`ch0${(t>>>6)%4+1}`,c=i.id==="ironNight"?"master":"normal";return{dateKey:a,seed:t,stageId:s,characterId:o,difficultyId:c,ruleId:i.id,ruleTitle:i.title,ruleDesc:i.desc,silverBonusPct:i.bonus}}const Ss=[{id:"all",label:"전체"},{id:"survival",label:"생존"},{id:"combat",label:"전투"},{id:"stage",label:"장"},{id:"sect",label:"문파"},{id:"build",label:"빌드"},{id:"event",label:"사건"},{id:"meta",label:"수련"},{id:"challenge",label:"도전"}];let Et=null,gi=null;async function Qi(){return Et||(gi||(gi=fetch("./data/achievements.json",{cache:"no-store"}).then(a=>a.ok?a.json():[]).then(a=>(Et=Array.isArray(a)?a:[],Et)).catch(()=>(Et=[],[]))),gi)}function $s(){return Et??[]}const Xi={rank1:1,rank2:2,rank3:3,rank4:4,rank5:5,rank6:6,rank7:7};function Ms(a,e,t){const i=a.condition,o=Math.max(1,i.target??1);let n=0;switch(i.type){case"totalRuns":n=e.stats.totalRuns;break;case"surviveSec":n=Math.floor(e.stats.bestSurvivalSec);break;case"totalClears":n=e.stats.totalClears;break;case"runKills":n=e.stats.bestKills;break;case"totalKills":n=e.stats.totalKills;break;case"clearStage":n=i.stage&&e.clearedStages[i.stage]?.cleared?1:0;break;case"clearStageDifficulty":n=i.stage&&i.difficulty&&e.clearedStages[i.stage]?.clearedDifficulties.includes(i.difficulty)?1:0;break;case"clearDifficulty":n=Object.values(e.clearedStages).some(d=>i.difficulty?d.clearedDifficulties.includes(i.difficulty):!1)?1:0;break;case"clearStagesDifficultyCount":n=Object.values(e.clearedStages).filter(d=>i.difficulty?d.clearedDifficulties.includes(i.difficulty):!1).length;break;case"clearChar":n=i.char&&(e.characterMastery[i.char]?.clears??0)>0?1:0;break;case"uniqueCharClears":n=Object.values(e.characterMastery).filter(d=>d.clears>0).length;break;case"totalEvolutions":n=e.stats.totalEvolutions;break;case"runEvolutions":n=e.stats.bestRunEvolutions;break;case"uniqueEvolutions":n=e.discoveredEvolutions.length;break;case"runLevel":n=e.stats.bestLevel;break;case"eventSuccess":n=i.event?e.stats.eventSuccessCounts[i.event]??0:0;break;case"eventSuccessTotal":n=Object.values(e.stats.eventSuccessCounts).reduce((d,f)=>d+f,0);break;case"trainingLevelsTotal":n=Object.values(e.upgrades).reduce((d,f)=>d+f,0);break;case"trainingMaxedCount":{n=Ct(t).filter(f=>bt(e,f.id)>=f.maxLevel).length;break}case"totalGoldEarned":n=e.stats.totalSilverEarned;break;case"anyMasteryRank":{const d=Xi[i.rank??"rank4"]??4;n=Math.max(1,...Object.values(e.characterMastery).map(h=>Xi[it(h.score).id]??1))>=d?1:0;break}case"dailyClears":n=e.stats.dailyClears;break;default:n=e.claimedAchievements.includes(a.id)?o:0;break}const s=n>=o,c=e.claimedAchievements.includes(a.id);return{def:a,current:Math.min(o,Math.max(0,n)),target:o,completed:s,claimed:c}}function Ts(a,e){if(a.claimedAchievements.includes(e.id))return null;let t=a.silver;const i=[...a.unlockedCharacters];return e.reward.type==="gold"&&typeof e.reward.amount=="number"?t+=Math.max(0,Math.floor(e.reward.amount)):e.reward.type==="unlockCharacter"&&e.reward.id&&(i.includes(e.reward.id)||i.push(e.reward.id)),{...a,updatedAt:Date.now(),silver:t,unlockedCharacters:i,claimedAchievements:[...a.claimedAchievements,e.id]}}const Wt=new Map,Ut=new Map,jt=new Map,Si=new Set;let Yi=!1,Ri=!1;function Es(a){const e=a.replace(/\\/g,"/").replace(/^\/?assets\//,"");if(e.startsWith("story/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(6),i=t.replace(/\.[^.]+$/,"");Wt.set(i,`./assets/story/${t}`)}else if(e.startsWith("icons/")&&/\.(webp|png)$/i.test(e)){const t=e.slice(6),i=t.replace(/\.[^.]+$/,"");Ut.set(i,`./assets/icons/${t}`)}else if(e.startsWith("portraits/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(10),i=t.replace(/\.[^.]+$/,"");jt.set(i,`./assets/portraits/${t}`)}}function Ca(a){if(!(!a||typeof a!="object")){for(const[e,t]of Object.entries(a))if(typeof t=="string")Wt.set(e,t.startsWith("/")?t:`./assets/story/${t}`);else if(t&&typeof t=="object"&&typeof t.file=="string"){const i=t.file;Wt.set(e,i.startsWith("/")?i:`./assets/story/${i}`)}}}function oi(a){if(!a||typeof a!="object")return;const e=a;if(Array.isArray(e.files))for(const t of e.files)typeof t=="string"&&Es(t);if(Array.isArray(e.story)){for(const t of e.story)if(typeof t=="string"){const i=t.includes(".")?t:`${t}.webp`,o=i.replace(/^.*\/|\.[^.]+$/g,"");Wt.set(o,i.startsWith("/")?i:`./assets/story/${i.replace(/^story\//,"")}`)}}else e.story&&typeof e.story=="object"&&Ca(e.story);if(Array.isArray(e.icons)){for(const t of e.icons)if(typeof t=="string"){const i=t.includes(".")?t:`${t}.webp`,o=i.replace(/^.*\/|\.[^.]+$/g,"");Ut.set(o,i.startsWith("/")?i:`./assets/icons/${i.replace(/^icons\//,"")}`)}}else if(e.icons&&typeof e.icons=="object"){for(const[t,i]of Object.entries(e.icons))if(typeof i=="string")Ut.set(t,i.startsWith("/")?i:`./assets/icons/${i}`);else if(i&&typeof i=="object"&&typeof i.file=="string"){const o=i.file;Ut.set(t,o.startsWith("/")?o:`./assets/icons/${o}`)}}if(Array.isArray(e.portraits)){for(const t of e.portraits)if(typeof t=="string"){const i=t.includes(".")?t:`${t}.webp`,o=i.replace(/^.*\/|\.[^.]+$/g,"");jt.set(o,i.startsWith("/")?i:`./assets/portraits/${i.replace(/^portraits\//,"")}`)}}else if(e.portraits&&typeof e.portraits=="object"){for(const[t,i]of Object.entries(e.portraits))if(typeof i=="string")jt.set(t,i.startsWith("/")?i:`./assets/portraits/${i}`);else if(i&&typeof i=="object"&&typeof i.file=="string"){const o=i.file;jt.set(t,o.startsWith("/")?o:`./assets/portraits/${o}`)}}}async function mi(a){try{const e=await fetch(a,{cache:"no-store"});return e.ok?await e.json():null}catch{return null}}function La(){Si.forEach(a=>{try{a()}catch{}})}function Cs(a){oi(a),Ri&&La()}function Ls(){if(Yi||typeof fetch>"u")return;Yi=!0;const a=window;a.__GUPA_REGISTER_ASSETS__=Cs;const e=a.__GUPA_ASSET_MANIFEST__;e&&oi(e);const t=[mi("./assets/story/story.json").then(o=>Ca(o)),mi("./assets/icons/icons.json").then(o=>oi(o))],i=typeof a.__GUPA_ASSET_MANIFEST_URL__=="string"?a.__GUPA_ASSET_MANIFEST_URL__:"";i&&t.push(mi(i).then(o=>oi(o))),Promise.all(t).then(()=>{Ri=!0,La()})}function xt(a){return Ri?(a(),()=>{}):(Si.add(a),()=>Si.delete(a))}function lt(a){return Wt.get(a)??null}function Aa(a){return Ut.get(a)??null}function Ot(a){return jt.get(a)??null}function r(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ze(a){const e=Math.max(0,Math.floor(a)),t=Math.floor(e/60),i=e%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function W(a){return Math.round(a).toLocaleString("ko-KR")}function Vt(a){const e=Math.max(0,Math.round(a));return e>=1e6?`${(e/1e6).toFixed(1)}백만`:e>=1e4?`${(e/1e4).toFixed(1)}만`:e.toLocaleString("ko-KR")}function $i(a,e){const t=Math.max(0,Math.min(e,a));return`${"★".repeat(t)}${"☆".repeat(Math.max(0,e-t))}`}function Lt(a){const e=a.replace("#","");if(e.length!==6)return"#ffffff";const t=parseInt(e.slice(0,2),16),i=parseInt(e.slice(2,4),16),o=parseInt(e.slice(4,6),16);return(.299*t+.587*i+.114*o)/255>.62?"#121622":"#ffffff"}function At(a,e){const t=a.replace("#","");if(t.length!==6)return`rgba(229, 138, 165, ${e})`;const i=parseInt(t.slice(0,2),16),o=parseInt(t.slice(2,4),16),n=parseInt(t.slice(4,6),16);return`rgba(${i}, ${o}, ${n}, ${e})`}function Qt(a){return a&&a.replace(/고정 시드/g,"오늘 판 번호").replace(/쿨다운/g,"재사용 대기")}function Zi(a,e=12){if(a&&typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(e)}catch{}}const As={heukpung:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",blackWind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",boss_blackwind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",cheonmyeon:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",boss_thousandface:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",cheolhyeol:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",boss_ironrakshasa:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",eumyang:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_yinyangtwins:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_poisoncrone:"독안개가 금정을 덮기 전에 숨을 거두게 해 주마.",boss_corpseking:"천 년 무덤의 주인을 깨운 대가를 치르거라.",boss_bloodbutterfly:"대숲의 안개 속에서 붉은 날개에 베여 보아라.",boss_ghostbow:"호수 위에서 내 화살비를 피할 곳은 없다.",boss_mountainbear:"협곡째로 무너뜨려 짓이겨 주마.",boss_leftenvoy:"교주 앞을 지나가려면 내 시체를 넘어라.",boss_bloodlord:"백 년의 봉인은 끝났다. 구파일방의 모든 산문을 피로 물들이리라."};function Is(){return`
    <svg class="u1-boss-crest-svg" viewBox="0 0 84 84" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="bossHalo" cx="50%" cy="42%" r="54%">
          <stop offset="0%" stop-color="#ff5a4e" stop-opacity="0.72"/>
          <stop offset="56%" stop-color="#6e111a" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#0b0812"/>
        </radialGradient>
      </defs>
      <rect width="84" height="84" rx="18" fill="url(#bossHalo)"/>
      <circle cx="42" cy="36" r="24" fill="#b82428" opacity="0.52"/>
      <path d="M22 68 C24 52 32 45 42 45 C52 45 60 52 62 68 Z" fill="#120c18"/>
      <path d="M29 31 C28 21 34 15 42 15 C50 15 56 21 55 31 C55 39 49 44 42 44 C35 44 29 39 29 31 Z" fill="#170f20"/>
      <path d="M25 22 L32 25 M59 22 L52 25" stroke="#ff826e" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M35 31 L39 32.5 M49 31 L45 32.5" stroke="#ff5048" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M16 58 L30 48 M68 58 L54 48" stroke="#ffd166" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `}class Rs{el;t;timer=null;unsubManifest=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-boss-intro-layer",this.el.style.display="none",this.el.setAttribute("aria-live","assertive")}show(e){this.hide();const t=e.introLine&&e.introLine.trim()||As[e.id]||this.t("ui.bossIntro.defaultQuote"),i=e.id.startsWith("boss_")?e.id:`boss_${e.id}`;this.el.innerHTML=`
      <div class="u1-boss-intro-card" role="status" data-boss-id="${r(e.id)}">
        <div class="u1-boss-intro-portrait" data-ref="bossPortrait">
          ${Is()}
        </div>
        <div class="u1-boss-intro-copy">
          <div class="u1-boss-intro-seal">
            <span class="u1-boss-intro-dot"></span>
            <span>${r(this.t("ui.hud.bossTag"))}</span>
          </div>
          <div class="u1-boss-intro-name">${r(e.name)}</div>
          <div class="u1-boss-intro-quote">“${r(t)}”</div>
        </div>
      </div>
    `,this.el.style.display="flex";const o=this.el.querySelector('[data-ref="bossPortrait"]'),n=()=>{if(!o||!o.isConnected)return;const s=Ot(`${i}_face`)??Ot(i);if(!s||o.querySelector("img"))return;const c=document.createElement("img");c.className="u1-boss-intro-img",c.alt=e.name,c.decoding="async";const d=()=>{c.classList.add("loaded"),o.classList.add("has-real-portrait")};c.onload=d,c.onerror=()=>{o.classList.remove("has-real-portrait"),c.remove()},c.src=s,o.appendChild(c),c.complete&&c.naturalWidth>0&&d()};this.unsubManifest=xt(n),this.timer=window.setTimeout(()=>{this.hide()},2600)}hide(){this.timer!==null&&(window.clearTimeout(this.timer),this.timer=null),this.unsubManifest&&(this.unsubManifest(),this.unsubManifest=null),this.el.style.display="none",this.el.innerHTML=""}destroy(){this.hide(),this.el.remove()}}const Bs=["huashan","shaolin","gaibang","wudang","emei","zhongnan","qingcheng","diancang","kongtong","kunlun"],de={huashan:{id:"huashan",name:"서하",sect:"화산파",title:"매화검수",gender:"f",weaponName:"장검",playstyle:"쾌검·출혈 중첩·치명타",difficulty:1,color:"#e58aa5",secondaryColor:"#2a2427",stats:{maxHp:90,moveSpeed:3.2,critChance:.15},startSkill:"plumSword",sectSkill:"fallingPetals",ultimate:"petalStorm",sprite:"huashan",unlock:{type:"default"}},shaolin:{id:"shaolin",name:"혜강",sect:"소림사",title:"무승",gender:"m",weaponName:"봉",playstyle:"360도 휩쓸기·밀쳐내기·단단함",difficulty:1,color:"#d98a3c",secondaryColor:"#4c2c16",stats:{maxHp:130,moveSpeed:3,damageTakenMult:.9},startSkill:"arhatStaff",sectSkill:"ironBell",ultimate:"buddhaPalm",sprite:"shaolin",unlock:{type:"default"}},gaibang:{id:"gaibang",name:"막동",sect:"개방",title:"취걸",gender:"m",weaponName:"타구봉·술병",playstyle:"불 장판·행운·은자",difficulty:1,color:"#6b9952",secondaryColor:"#5a4431",stats:{maxHp:110,moveSpeed:3.2,luck:1.2,greed:1.15},startSkill:"drunkenStaff",sectSkill:"begging",ultimate:"dragonPalm",sprite:"gaibang",unlock:{type:"default"}},wudang:{id:"wudang",name:"청허",sect:"무당파",title:"도사",gender:"m",weaponName:"송문검",playstyle:"도는 검기·태극 장판(느려짐·반사)",difficulty:2,color:"#4e6b9c",secondaryColor:"#eceae4",stats:{maxHp:100,moveSpeed:3.2,cooldown:.92,duration:1.15},startSkill:"taijiSword",sectSkill:"yinYangZone",ultimate:"wuji",sprite:"wudang",unlock:{type:"clearStage",stage:"ch01"}},emei:{id:"emei",name:"연화",sect:"아미파",title:"검객",gender:"f",weaponName:"세검·아미자",playstyle:"적 사이를 튀는 연쇄·회복",difficulty:2,color:"#a884c9",secondaryColor:"#d9d8e2",stats:{maxHp:95,moveSpeed:3.2,regen:.3},startSkill:"goldenNeedle",sectSkill:"buddhaLight",ultimate:"radiantLight",sprite:"emei",unlock:{type:"clearStage",stage:"ch02"}},zhongnan:{id:"zhongnan",name:"윤도",sect:"종남파",title:"검진사",gender:"m",weaponName:"쌍검",playstyle:"땅에 꽂는 검진(설치)·진 안에서 강함",difficulty:2,color:"#348c84",secondaryColor:"#1f2326",stats:{maxHp:100,moveSpeed:3.1,summonDurationMult:1.25},startSkill:"swordArray",sectSkill:"arrayEye",ultimate:"myriadSwords",sprite:"zhongnan",unlock:{type:"clearStage",stage:"ch03"}},qingcheng:{id:"qingcheng",name:"소율",sect:"청성파",title:"풍검",gender:"f",weaponName:"연검",playstyle:"돌아오는 바람 칼날·적 모으기",difficulty:2,color:"#46a88a",secondaryColor:"#eef3f1",stats:{maxHp:100,moveSpeed:3.2,projSpeed:1.15,pickup:1.44},startSkill:"windBlade",sectSkill:"whirlwind",ultimate:"stormThunder",sprite:"qingcheng",unlock:{type:"clearStage",stage:"ch04"}},diancang:{id:"diancang",name:"위진",sect:"점창파",title:"사일검",gender:"m",weaponName:"세장검",playstyle:"먼 적·정예 저격, 일직선 관통",difficulty:3,color:"#d48238",secondaryColor:"#25314d",stats:{maxHp:90,moveSpeed:3.2,eliteDamageMult:1.25},startSkill:"sunPiercer",sectSkill:"weakSpot",ultimate:"settingSun",sprite:"diancang",unlock:{type:"clearStage",stage:"ch05"}},kongtong:{id:"kongtong",name:"철우",sect:"공동파",title:"권사",gender:"m",weaponName:"맨주먹(철 팔찌)",playstyle:"체력을 깎아 폭발, 맞을수록 강함",difficulty:3,color:"#a63a35",secondaryColor:"#8d5b3e",stats:{maxHp:140,moveSpeed:3.1,armor:2},startSkill:"heartbreakerFist",sectSkill:"reverseBlood",ultimate:"bloodRampage",sprite:"kongtong",unlock:{type:"clearStage",stage:"ch06"}},kunlun:{id:"kunlun",name:"설아",sect:"곤륜파",title:"운룡객",gender:"f",weaponName:"한광검",playstyle:"질주할수록 강함·번개 직선 베기",difficulty:3,color:"#5faee3",secondaryColor:"#e6eff7",stats:{maxHp:85,moveSpeed:3.6,stillDamagePenalty:.2},startSkill:"lightningSlash",sectSkill:"cloudDragonStep",ultimate:"eightFoldDragon",sprite:"kunlun",unlock:{type:"clearStage",stage:"ch07"}}},Yt={plumSword:"매화검",fallingPetals:"낙화",petalStorm:"만천화우",arhatStaff:"나한봉",ironBell:"금종조",buddhaPalm:"금강 여래장",drunkenStaff:"취타봉",begging:"동냥",dragonPalm:"용음 파천장",taijiSword:"태극검",yinYangZone:"양의진",wuji:"무극",goldenNeedle:"금정자",buddhaLight:"불광",radiantLight:"불광 보조",swordArray:"검진",arrayEye:"진안",myriadSwords:"만검귀종",windBlade:"청풍인",whirlwind:"선풍",stormThunder:"풍뢰",sunPiercer:"사일검",weakSpot:"약점 간파",settingSun:"낙일",heartbreakerFist:"파심권",reverseBlood:"역혈",bloodRampage:"혈기 폭주",lightningSlash:"섬전참",cloudDragonStep:"운룡보",eightFoldDragon:"운룡 팔전"},gt=[{id:"ch01",order:1,name:"화산 매화림",guardianSect:"화산파",bossName:"흑풍도객",storyLine:"붉은 달이 뜨고 첫 습격. 산문 앞 매화림을 지켜라.",durationSec:720,playableInCurrentBuild:!0},{id:"ch02",order:2,name:"낙양 밤 저잣거리",guardianSect:"개방",bossName:"천면귀",storyLine:"거지들 소문으로 열 곳이 동시에 당했음을 안다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch03",order:3,name:"숭산 소림 산문",guardianSect:"소림사",bossName:"철혈나찰",storyLine:"장경각을 노리는 무리. 봉인의 정체가 드러난다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch04",order:4,name:"무당 해검지",guardianSect:"무당파",bossName:"음양쌍귀",storyLine:"봉인은 열 산문의 기운으로 서 있었다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch05",order:5,name:"아미 금정",guardianSect:"아미파",bossName:"독수모모",storyLine:"독안개 속 다친 제자들을 지키는 밤.",durationSec:720,playableInCurrentBuild:!0},{id:"ch06",order:6,name:"종남 옛 능 숲",guardianSect:"종남파",bossName:"시해왕",storyLine:"강시의 근원인 옛 무덤을 봉쇄하라.",durationSec:720,playableInCurrentBuild:!0},{id:"ch07",order:7,name:"청성 대숲",guardianSect:"청성파",bossName:"혈접부인",storyLine:"안개 낀 대숲과 문파 안의 배신자.",durationSec:720,playableInCurrentBuild:!0},{id:"ch08",order:8,name:"점창 창산 호숫가",guardianSect:"점창파",bossName:"귀궁",storyLine:"물 위의 싸움과 쏟아지는 화살비.",durationSec:720,playableInCurrentBuild:!0},{id:"ch09",order:9,name:"공동 황토 협곡",guardianSect:"공동파",bossName:"파산거웅",storyLine:"무너지는 협곡, 봉인이 반쯤 깨진다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch10",order:10,name:"곤륜 설산",guardianSect:"곤륜파",bossName:"혈천 좌사",storyLine:"봉인지 바로 앞. 열 제자가 모인다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch11",order:11,name:"혈월 봉인지",guardianSect:"구파일방 전원",bossName:"혈천교주",storyLine:"마지막 밤. 20분 특별 결전.",durationSec:1200,playableInCurrentBuild:!0}];function ci(a){const e=[];for(const t of Bs){const i=de[t],o=a?.[t];e.push({...i,...o??{},id:t,stats:o?.stats?{...o.stats}:{...i.stats},unlock:o?.unlock??i.unlock})}return e}function Ds(a){return gt.map(e=>{const t=a?.[e.id];return t?{...e,name:t.name||e.name,durationSec:t.duration||e.durationSec,playableInCurrentBuild:!0}:e})}function Qe(a){const e=gt.find(t=>t.id===a);return e?`${e.order}장 ${e.name}`:a}function _(a,e=20){const t=`width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;switch(a){case"pause":return`<svg ${t}><rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/></svg>`;case"play":return`<svg ${t}><path d="M7.5 4.8L19.5 12L7.5 19.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;case"back":return`<svg ${t}><path d="M15 5l-7 7 7 7"/></svg>`;case"chevronLeft":return`<svg ${t}><path d="M15 6l-6 6 6 6"/></svg>`;case"chevronRight":return`<svg ${t}><path d="M9 6l6 6-6 6"/></svg>`;case"check":return`<svg ${t}><path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/></svg>`;case"close":return`<svg ${t}><path d="M6 6l12 12M18 6L6 18"/></svg>`;case"settings":return`<svg ${t}><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.2M12 19v2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M2.8 12H5M19 12h2.2M5.2 18.8l1.6-1.6M17.2 6.8l1.6-1.6"/></svg>`;case"records":return`<svg ${t}><path d="M6 4h9a3 3 0 0 1 3 3v13l-6-3-6 3V7a3 3 0 0 1 3-3z"/><path d="M9.5 9h5M9.5 12.5h3.5"/></svg>`;case"dash":return`<svg ${t}><path d="M4 15c3-5 7-8 14-9-2 5-4 8-8 10"/><path d="M5 19c4-1 8-2 13-1"/><path d="M3 10h5"/></svg>`;case"ultimate":return`<svg ${t}><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z" fill="currentColor" opacity="0.22"/><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z"/></svg>`;case"moon":return`<svg ${t}><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7z" fill="currentColor" stroke="none"/></svg>`;case"sun":return`<svg ${t}><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.5v2.6M12 18.9v2.6M5.2 5.2l1.8 1.8M17 17l1.8 1.8M2.5 12h2.6M18.9 12h2.6M5.2 18.8L7 17M17 7l1.8-1.8"/></svg>`;case"skull":return`<svg ${t}><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z" fill="currentColor" opacity="0.16"/><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z"/><circle cx="9.2" cy="11.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11.5" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"silver":return`<svg ${t}><circle cx="12" cy="12" r="8.2" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8.2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;case"lock":return`<svg ${t}><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;case"reroll":return`<svg ${t}><path d="M20 11a8 8 0 1 0-2.1 5.4"/><path d="M20 4v7h-7"/></svg>`;case"banish":return`<svg ${t}><circle cx="12" cy="12" r="8.5"/><path d="M6.5 6.5l11 11"/></svg>`;case"beacon":return`<svg ${t}><path d="M8 20h8M9.5 20l1-8h3l1 8"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z" fill="currentColor" opacity="0.3"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z"/></svg>`;case"ally":return`<svg ${t}><circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 19.5c.8-3.6 3.2-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/></svg>`;case"plaque":return`<svg ${t}><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 10h8M9 14h6"/></svg>`;case"ward":return`<svg ${t}><polygon points="12,3 20,12 12,21 4,12"/><circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none"/></svg>`;case"training":return`<svg ${t}><path d="M5 19L19 5M14 5h5v5"/><path d="M7.5 13.5l3 3M4.5 16.5l3 3"/></svg>`;case"arrow":return`<svg ${t}><path d="M12 4l6 8h-4v8h-4v-8H6z" fill="currentColor" stroke="none"/></svg>`;case"chest":return`<svg ${t}><rect x="3.5" y="7" width="17" height="12" rx="2.2" fill="currentColor" opacity="0.2"/><rect x="3.5" y="7" width="17" height="12" rx="2.2"/><path d="M3.5 11.5h17M10.5 11.5v2.5h3v-2.5"/></svg>`;case"download":return`<svg ${t}><path d="M12 4v11M8 11l4 4 4-4M5 19h14"/></svg>`;case"upload":return`<svg ${t}><path d="M12 15V4M8 8l4-4 4 4M5 19h14"/></svg>`;case"fullscreen":return`<svg ${t}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;case"plumSword":case"plum24":case"petalStorm":case"fallingPetals":return`<svg ${t}><path d="M4 20L19 5M14 5h5v5"/><circle cx="16.5" cy="14.5" r="2.2" fill="currentColor" opacity="0.4"/><circle cx="9" cy="8" r="1.8" fill="currentColor" opacity="0.4"/></svg>`;case"arhatStaff":case"shaolinStaff":case"buddhaPalm":case"ironBell":case"staff":return`<svg ${t}><path d="M5 19L19 5" stroke-width="2.5"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="4 3"/></svg>`;case"drunkenStaff":case"fireBomb":case"flame":return`<svg ${t}><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z" fill="currentColor" opacity="0.28"/><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z"/></svg>`;case"taijiSword":case"swordOrbit":case"orbit":return`<svg ${t}><circle cx="12" cy="12" r="8"/><path d="M12 4a4 4 0 0 1 0 8 4 4 0 0 0 0 8"/><circle cx="12" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"flyingDagger":case"chainDart":case"projSpeed":return`<svg ${t}><path d="M4 18l5-5m0 0l9-7-7 9m-2-2l4 4"/></svg>`;case"palmWind":case"fistGale":case"lionRoar":case"heavyBlade":case"area":return`<svg ${t}><path d="M4 12h8M12 6c4 1.5 6 4 6 6s-2 4.5-6 6"/><path d="M15 4c3.5 2 5 4.7 5 8s-1.5 6-5 8" opacity="0.55"/></svg>`;case"guardAura":case"ironShirt":case"armor":return`<svg ${t}><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z" fill="currentColor" opacity="0.2"/><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z"/></svg>`;case"thunderTalisman":case"lightningSlash":case"crit":return`<svg ${t}><path d="M13 2L5 13h6l-1 9 9-12h-6z" fill="currentColor" opacity="0.24"/><path d="M13 2L5 13h6l-1 9 9-12h-6z"/></svg>`;case"frostPalm":return`<svg ${t}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><circle cx="12" cy="12" r="2.4"/></svg>`;case"poisonMist":return`<svg ${t}><circle cx="9" cy="14" r="4" fill="currentColor" opacity="0.22"/><circle cx="15" cy="13" r="4.5" fill="currentColor" opacity="0.22"/><path d="M6 16a3.5 3.5 0 0 1 2-6.5 4.5 4.5 0 0 1 8.5 1A3.2 3.2 0 0 1 18 16.5H6z"/></svg>`;case"afterimage":case"lightStep":case"speed":case"swiftBlade":case"cooldown":return`<svg ${t}><path d="M3 8h10M5 12h13M7 16h11"/><path d="M16 9l4 3-4 3"/></svg>`;case"innerPower":case"might":return`<svg ${t}><circle cx="12" cy="12" r="3.5" fill="currentColor" opacity="0.3"/><circle cx="12" cy="12" r="7.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22"/></svg>`;case"meditation":case"regen":case"longevity":case"hp":case"revival":return`<svg ${t}><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" opacity="0.22"/><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;case"absorb":case"pickup":return`<svg ${t}><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><path d="M5 12a7 7 0 0 1 7-7M19 12a7 7 0 0 1-7 7M8 12a4 4 0 0 1 4-4M16 12a4 4 0 0 1-4 4"/></svg>`;case"chain":case"fate":case"growth":case"startLevel":return`<svg ${t}><path d="M12 3l2.2 4.8L19 9l-3.6 3.5.9 5-4.3-2.4-4.3 2.4.9-5L5 9l4.8-1.2z"/></svg>`;case"greed":return`<svg ${t}><circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;default:return`<svg ${t}><path d="M5 19L18 6M14 5l5 5M6 14l4 4"/></svg>`}}function _s(a,e,t="#e6ecf8"){const i={huashan:`
      <path d="M54 190 L168 48" stroke="#f8f2e8" stroke-width="5" stroke-linecap="round"/>
      <path d="M148 58 L174 40 L164 68" fill="${e}"/>
      <path d="M40 165 Q98 118 178 96" stroke="${e}" stroke-width="3" fill="none" opacity="0.65"/>
      <circle cx="84" cy="76" r="14" fill="${e}" opacity="0.9"/>
      <circle cx="112" cy="56" r="9" fill="#ffd8e4" opacity="0.85"/>
      <circle cx="152" cy="122" r="12" fill="${e}" opacity="0.78"/>
      <circle cx="120" cy="154" r="8" fill="#ffd8e4" opacity="0.6"/>
      <circle cx="64" cy="126" r="6" fill="${e}" opacity="0.75"/>
    `,shaolin:`
      <circle cx="110" cy="112" r="64" fill="none" stroke="${e}" stroke-width="6" stroke-dasharray="10 10" opacity="0.9"/>
      <circle cx="110" cy="112" r="42" fill="${e}" opacity="0.18"/>
      <path d="M38 176 L184 52" stroke="#f6e3c6" stroke-width="9" stroke-linecap="round"/>
      <path d="M38 176 L184 52" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
    `,gaibang:`
      <path d="M40 176 L180 54" stroke="#d8c3a5" stroke-width="7" stroke-linecap="round"/>
      <circle cx="114" cy="86" r="24" fill="${e}" opacity="0.85"/>
      <circle cx="118" cy="136" r="34" fill="${e}" opacity="0.95"/>
      <path d="M92 108 h48" stroke="#f4d58d" stroke-width="5" stroke-linecap="round"/>
      <path d="M150 96 C168 110 172 134 156 150" stroke="#f79256" stroke-width="4" fill="none" stroke-linecap="round"/>
    `,wudang:`
      <circle cx="110" cy="112" r="58" fill="${e}" opacity="0.92" stroke="#dbe6ff" stroke-width="3"/>
      <path d="M110 54 A29 29 0 0 1 110 112 A29 29 0 0 0 110 170 A58 58 0 0 1 110 54 Z" fill="#0f1526" opacity="0.9"/>
      <circle cx="110" cy="83" r="8" fill="#0f1526"/>
      <circle cx="110" cy="141" r="8" fill="#dbe6ff"/>
      <circle cx="110" cy="112" r="76" fill="none" stroke="#dbe6ff" stroke-opacity="0.25" stroke-width="1.8" stroke-dasharray="6 8"/>
    `,emei:`
      <path d="M110 42 C138 82 138 134 110 172 C82 134 82 82 110 42 Z" fill="${e}" opacity="0.88"/>
      <path d="M58 88 C92 96 110 128 110 172 C76 158 52 126 58 88 Z" fill="${e}" opacity="0.55"/>
      <path d="M162 88 C128 96 110 128 110 172 C144 158 168 126 162 88 Z" fill="${e}" opacity="0.55"/>
      <path d="M48 64 L172 164" stroke="#f2ecff" stroke-width="4" stroke-linecap="round"/>
    `,zhongnan:`
      <polygon points="110,40 178,162 42,162" fill="${e}" opacity="0.22" stroke="${e}" stroke-width="3.5"/>
      <path d="M84 44 L84 176 M136 44 L136 176" stroke="#dffaf6" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M70 74 h28 M122 74 h28" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
    `,qingcheng:`
      <path d="M48 152 C56 86 138 66 164 106 C176 136 132 172 90 156 C64 144 74 106 110 106" fill="none" stroke="${e}" stroke-width="8" stroke-linecap="round"/>
      <path d="M44 76 C96 86 136 122 176 166" fill="none" stroke="#e4fff6" stroke-width="4" stroke-linecap="round"/>
    `,diancang:`
      <circle cx="116" cy="110" r="46" fill="${e}" opacity="0.86"/>
      <path d="M24 110 L196 110" stroke="#fff3dd" stroke-width="6" stroke-linecap="round"/>
      <polygon points="200,110 168,94 176,110 168,126" fill="#fff3dd"/>
    `,kongtong:`
      <circle cx="110" cy="112" r="56" fill="none" stroke="${e}" stroke-width="8" stroke-dasharray="22 10"/>
      <rect x="76" y="78" width="68" height="68" rx="18" fill="${e}" opacity="0.32" stroke="#ffd4cc" stroke-width="3.5"/>
      <circle cx="110" cy="112" r="18" fill="#ffd4cc"/>
    `,kunlun:`
      <polygon points="126,32 68,116 106,116 90,190 158,100 118,100" fill="${e}" stroke="#eaf6ff" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="110" cy="112" r="74" fill="none" stroke="${e}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="5 9"/>
    `},o=i[a]??i.huashan;return`
    <svg viewBox="0 0 220 220" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="halo_${a}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${e}" stop-opacity="0.48"/>
          <stop offset="60%" stop-color="${e}" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="112" r="102" fill="url(#halo_${a})"/>
      <circle cx="110" cy="112" r="82" fill="none" stroke="${t}" stroke-opacity="0.12" stroke-width="1.5"/>
      ${o}
    </svg>
  `}function Ns(){return`
    <svg class="u1-title-bg-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#060914"/>
          <stop offset="34%" stop-color="#0d1328"/>
          <stop offset="62%" stop-color="#211629"/>
          <stop offset="100%" stop-color="#080b16"/>
        </linearGradient>
        <radialGradient id="tMoonAura" cx="50%" cy="49%" r="44%">
          <stop offset="0%" stop-color="#e34a3f" stop-opacity="0.78"/>
          <stop offset="34%" stop-color="#a82c2c" stop-opacity="0.34"/>
          <stop offset="72%" stop-color="#4e1a28" stop-opacity="0.10"/>
          <stop offset="100%" stop-color="#080b16" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="tMoonBody" cx="44%" cy="38%" r="58%">
          <stop offset="0%" stop-color="#ff9475"/>
          <stop offset="50%" stop-color="#d63d34"/>
          <stop offset="100%" stop-color="#87191d"/>
        </radialGradient>
        <linearGradient id="tMist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#14192d" stop-opacity="0"/>
          <stop offset="38%" stop-color="#141626" stop-opacity="0.45"/>
          <stop offset="72%" stop-color="#0b0f1e" stop-opacity="0.86"/>
          <stop offset="100%" stop-color="#080b16" stop-opacity="1"/>
        </linearGradient>
        <linearGradient id="tBottomFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#090d1a" stop-opacity="0"/>
          <stop offset="52%" stop-color="#090d1a" stop-opacity="0.86"/>
          <stop offset="100%" stop-color="#080b16" stop-opacity="1"/>
        </linearGradient>
      </defs>

      <!-- Opaque deep moonlit indigo sky -->
      <rect width="390" height="844" fill="url(#tSky)"/>
      <rect width="390" height="844" fill="url(#tMoonAura)"/>

      <!-- Subtle distant stars in open upper sky -->
      <g fill="#f6e7d4" opacity="0.42">
        <circle cx="42" cy="64" r="1.0"/><circle cx="106" cy="46" r="0.8"/><circle cx="334" cy="96" r="1.1"/>
        <circle cx="282" cy="54" r="0.8"/><circle cx="356" cy="186" r="0.9"/><circle cx="32" cy="192" r="0.9"/>
        <circle cx="78" cy="242" r="0.7"/><circle cx="312" cy="248" r="0.8"/>
      </g>

      <!-- Dramatic Blood Moon cleanly in middle band (top y=326, completely below top-1/3 logo!) -->
      <circle cx="195" cy="408" r="82" fill="url(#tMoonBody)"/>
      <circle cx="195" cy="408" r="82" fill="none" stroke="#ffd6be" stroke-opacity="0.28" stroke-width="1.4"/>

      <!-- Drifting mist ribbon across lower moon -->
      <path d="M-20 444 Q90 422 195 442 T410 432 L410 488 L-20 488 Z" fill="#171929" opacity="0.52"/>

      <!-- Far ink mountain range -->
      <path d="M-20 572 L52 486 L112 522 L176 456 L246 516 L318 468 L410 548 L410 720 L-20 720 Z" fill="#161b2e" opacity="0.86"/>

      <!-- Mid mountain ridges -->
      <path d="M-20 618 L78 532 L152 574 L224 510 L302 564 L374 522 L410 558 L410 760 L-20 760 Z" fill="#0f1424" opacity="0.96"/>

      <!-- Traditional mountain gate silhouette perched below the Blood Moon -->
      <g fill="#080a14" transform="translate(115, 456)">
        <path d="M10 44 Q80 22 150 44 L162 56 Q80 38 -2 56 Z"/>
        <path d="M26 22 Q80 4 134 22 L144 32 Q80 18 16 32 Z"/>
        <rect x="34" y="48" width="11" height="92"/>
        <rect x="115" y="48" width="11" height="92"/>
        <rect x="28" y="54" width="104" height="9"/>
        <circle cx="48" cy="74" r="4.2" fill="#ffb86c" opacity="0.9"/>
        <circle cx="112" cy="74" r="4.2" fill="#ffb86c" opacity="0.9"/>
      </g>

      <!-- Foreground mist & plum petals -->
      <rect y="540" width="390" height="304" fill="url(#tMist)"/>
      <g fill="#f497b0" opacity="0.62">
        <ellipse cx="64" cy="494" rx="3.8" ry="1.9" transform="rotate(-24 64 494)"/>
        <ellipse cx="326" cy="468" rx="4.2" ry="2.1" transform="rotate(18 326 468)"/>
        <ellipse cx="136" cy="548" rx="3.4" ry="1.7" transform="rotate(-32 136 548)"/>
        <ellipse cx="268" cy="532" rx="3.6" ry="1.9" transform="rotate(28 268 532)"/>
        <ellipse cx="92" cy="596" rx="3.2" ry="1.6" transform="rotate(12 92 596)"/>
        <ellipse cx="310" cy="580" rx="3.8" ry="1.9" transform="rotate(-15 310 580)"/>
      </g>

      <!-- Clean dark bottom grounding for CTA & dock -->
      <rect y="580" width="390" height="264" fill="url(#tBottomFade)"/>
    </svg>
  `}const ri=new Map;function Ps(a,e="hero"){const t=e==="avatar"?"_face":"";return`./assets/portraits/${encodeURIComponent(a)}${t}.webp`}function Ee(a,e,t,i,o,n=!1){const s=Ps(a,i),c=ri.get(s);let d="u1-portrait-avatar";i==="fullbleed"?d="u1-portrait-fullbleed":i==="hero"&&(d="u1-portrait-hero-box"),n&&(d+=" locked");const f=c==="missing"?"":`<img class="u1-portrait-img ${c==="loaded"?"loaded":""}" data-portrait-src="${r(s)}" alt="${r(o)}" decoding="async" />`;return`
    <div class="${d}" style="--p-color:${r(e)}">
      <div class="u1-portrait-fallback">${_s(a,e,t)}</div>
      ${f}
    </div>
  `}function Xe(a){a.querySelectorAll("img[data-portrait-src]").forEach(t=>{const i=t.dataset.portraitSrc;if(!i)return;const o=ri.get(i);if(o==="missing"){t.remove();return}if(o==="loaded"){t.src=i,t.classList.add("loaded"),t.parentElement?.classList.add("has-photo");return}const n=()=>{ri.set(i,"loaded"),t.isConnected&&(t.classList.add("loaded"),t.parentElement?.classList.add("has-photo"))};t.onload=n,t.onerror=()=>{ri.set(i,"missing"),t.isConnected&&t.remove()},t.src=i,t.complete&&t.naturalWidth>0&&n()})}const zs={huashan:"처치 시 60% 위력 매화 꽃잎 폭발 연쇄",shaolin:"주기적으로 피격 1회 방어와 60% 충격파",gaibang:"은자와 회복 만두 획득량 +12%",wudang:"주기적 60% 태극 감속과 투사체 반사 장판",emei:"65처치마다 60% 체력 회복과 보호막",zhongnan:"진영·합격 중 60% 피해와 방어 강화",qingcheng:"주기적으로 적을 모으는 60% 회오리 장판",diancang:"연속 적중 시 60% 약점 피해 누적",kongtong:"잃은 체력 비례 60% 공격력·공격 속도 상승",kunlun:"경공 경로에 60% 빙결·뇌전 장판 생성"};function Ji(a,e){const t=a.id??"",i=a.sectSkill,o=e.skills[i],n=o?.name||Yt[i]||i,s=typeof a.companionDesc=="string"&&a.companionDesc.trim()||zs[t]||o?.desc||"문파 절기를 60% 위력으로 함께 시전한다";return{skillName:n,desc:s}}function qs(a,e,t,i,o,n,s){const c=ci(t.characters),d=c.find(w=>w.id===i)??c[0],f=ct(),h=c.filter(w=>w.id!==d.id),u=h.filter(w=>f||Ke(e,w.id,w)),g=Math.max(0,h.length-u.length),p=o&&u.some(w=>w.id===o)?u.find(w=>w.id===o)??null:null,b=p?p.color:d.color,L=At(b,.36),v=Lt(b),S=Ee(d.id,d.color,d.secondaryColor,"avatar",d.name),R=p?Ee(p.id,p.color,p.secondaryColor,"avatar",p.name):`<div class="u1-comp-solo-emblem" aria-hidden="true">${_("dash",24)}</div>`;let I=n("ui.companion.noneName"),E=n("ui.companion.noneSub"),N="",T=n("ui.companion.noneDesc");if(p){const w=Ji(p,t),C=t.skills[p.ultimate]?.name||Yt[p.ultimate]||"동행 합격";I=`${p.sect} ${p.name}`,E=`${p.title??""} · 절초 ${C}`,N=`
      <div class="u1-comp-badges">
        <span class="u1-comp-skill-pill">${r(n("ui.companion.sharedSkillLabel"))} · <strong>${r(w.skillName)}</strong></span>
        <span class="u1-comp-joint-pill">${r(n("ui.companion.jointStrikeBadge"))}</span>
      </div>
    `,T=w.desc}const M=p===null,z=[`
      <button
        type="button"
        class="u1-comp-tile u1-comp-tile-none ${M?"active":""}"
        data-companion-id=""
        aria-pressed="${M}"
      >
        <div class="u1-comp-tile-avatar solo">${_("close",18)}</div>
        <div class="u1-comp-tile-sect">${r(n("ui.companion.noneName"))}</div>
        <div class="u1-comp-tile-skill">홀로 출진</div>
      </button>
    `,...u.map(w=>{const C=p?.id===w.id,B=Ji(w,t);return`
        <button
          type="button"
          class="u1-comp-tile ${C?"active":""}"
          style="--tile-color:${r(w.color)}"
          data-companion-id="${r(w.id)}"
          aria-pressed="${C}"
        >
          <div class="u1-comp-tile-avatar">
            ${Ee(w.id,w.color,w.secondaryColor,"avatar",w.name)}
          </div>
          <div class="u1-comp-tile-sect">${r(w.sect)}</div>
          <div class="u1-comp-tile-name">${r(w.name)}</div>
          <div class="u1-comp-tile-skill">${r(B.skillName)}</div>
        </button>
      `})].join(""),F=g>0?`<div class="u1-comp-lock-hint">${_("lock",12)} <span>미해금 ${g}문파 · ${r(n("ui.companion.unlockHint"))}</span></div>`:"";a.innerHTML=`
    <div
      class="u1-screen u1-modern-bg u1-companion-screen"
      style="--sect-color:${r(b)};--sect-glow:${L};--sect-contrast:${v}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${r(n("ui.common.back"))}">
          ${_("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(n("ui.companion.heading"))}</div>
          <div class="u1-topbar-sub">${r(n("ui.companion.sub"))}</div>
        </div>
        <span class="u1-silver-chip" style="color:${r(d.color)}">${r(d.name)}</span>
      </header>

      <div class="u1-comp-body">
        <section class="u1-comp-pair-card ${p?"has-ally":"solo"}">
          <div class="u1-comp-pair-visual">
            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar" style="--ring-color:${r(d.color)}">${S}</div>
              <span class="u1-comp-slot-label">${r(d.sect)} ${r(d.name)}</span>
            </div>

            <div class="u1-comp-pair-link" aria-hidden="true">
              <span class="u1-comp-link-line"></span>
              <span class="u1-comp-link-mark">${p?"합격":"단독"}</span>
              <span class="u1-comp-link-line"></span>
            </div>

            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar ${p?"":"empty"}" style="--ring-color:${r(b)}">${R}</div>
              <span class="u1-comp-slot-label">${r(p?`${p.sect} ${p.name}`:n("ui.companion.noneName"))}</span>
            </div>
          </div>

          <div class="u1-comp-detail">
            <div class="u1-comp-detail-head">
              <div class="u1-comp-detail-title">${r(I)}</div>
              <div class="u1-comp-detail-sub">${r(E)}</div>
            </div>
            ${N}
            <p class="u1-comp-detail-desc">${r(T)}</p>
          </div>
        </section>

        <div class="u1-section-label" style="margin:6px 4px 2px">
          ${r(n("ui.companion.listLabel"))} (${u.length}/${h.length})
        </div>

        <div class="u1-comp-strip" role="radiogroup" aria-label="${r(n("ui.companion.listLabel"))}">
          ${z}
        </div>

        ${F}
      </div>

      <footer class="u1-char-cta-bar u1-comp-cta-bar">
        <button type="button" class="u1-btn u1-btn-glass u1-char-stage-btn" data-action="stage-pick">
          <span class="u1-char-stage-label">${r(Qe(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
          <span class="u1-char-stage-sub">${r(n(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
        </button>
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start">
          ${_("play",18)}
          <span>${r(n("ui.companion.startRun"))}</span>
        </button>
      </footer>
    </div>
  `,Xe(a),a.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack),a.querySelector('[data-action="stage-pick"]')?.addEventListener("click",s.onPickStage),a.querySelector('[data-action="start"]')?.addEventListener("click",()=>{s.onStartRun(p?.id??null)}),a.querySelectorAll("[data-companion-id]").forEach(w=>{w.addEventListener("click",()=>{const C=w.dataset.companionId??"";s.onSelectCompanion(C.length>0?C:null)})})}function Hs(a,e){const t=a.closest("#app");if(!t)return{destroy(){}};t.querySelector(".u1-desktop-frame")?.remove();const i=document.createElement("div");i.className="u1-desktop-frame",i.setAttribute("aria-hidden","true"),i.innerHTML=`
    <div class="u1-desktop-blur-bg" data-ref="blurBg"></div>
    <div class="u1-desktop-vignette"></div>

    <aside class="u1-desktop-side left">
      <div class="u1-desktop-brand">
        <div class="u1-desktop-seal">${r(e("ui.game.sealText"))}</div>
        <div class="u1-desktop-title">${r(e("ui.game.titleMain"))}</div>
        <div class="u1-desktop-sub">${r(e("ui.game.titleSub"))}</div>
      </div>

      <div class="u1-desktop-card">
        <div class="u1-desktop-card-title">${r(e("ui.desktop.menuKeysTitle"))}</div>
        <div class="u1-key-row"><kbd>↑↓←→</kbd><span>${r(e("ui.desktop.keyNav"))}</span></div>
        <div class="u1-key-row"><kbd>Enter</kbd><span>${r(e("ui.desktop.keyConfirm"))}</span></div>
        <div class="u1-key-row"><kbd>Esc</kbd><span>${r(e("ui.desktop.keyBack"))}</span></div>
        <div class="u1-key-row"><kbd>1 · 2 · 3</kbd><span>${r(e("ui.desktop.keyLevelUp"))}</span></div>
        <div class="u1-key-row"><kbd>R</kbd><span>${r(e("ui.desktop.keyReroll"))}</span></div>
      </div>
    </aside>

    <aside class="u1-desktop-side right">
      <div class="u1-desktop-card">
        <div class="u1-desktop-card-title">${r(e("ui.desktop.combatKeysTitle"))}</div>
        <div class="u1-key-row"><kbd>WASD</kbd><span>${r(e("ui.desktop.keyMove"))}</span></div>
        <div class="u1-key-row"><kbd>Space</kbd><span>${r(e("ui.desktop.keyDash"))}</span></div>
        <div class="u1-key-row"><kbd>E</kbd><span>${r(e("ui.desktop.keyUltimate"))}</span></div>
        <div class="u1-key-row"><kbd>Esc</kbd><span>${r(e("ui.desktop.keyPause"))}</span></div>
      </div>

      <div class="u1-desktop-tip">
        <div class="u1-desktop-tip-k">${r(e("ui.desktop.tipTitle"))}</div>
        <div class="u1-desktop-tip-v">${r(e("ui.desktop.tipBody"))}</div>
      </div>
    </aside>
  `,t.insertBefore(i,t.firstChild);const o=i.querySelector('[data-ref="blurBg"]'),n=xt(()=>{if(!o||!o.isConnected)return;const s=lt("title")??lt("ch01_1");s&&(o.style.backgroundImage=`url("${s}")`,o.classList.add("has-art"))});return{destroy(){n(),i.remove()}}}const Fs={"ui.game.titleMain":"구파일방","ui.game.titleSub":"혈월의 밤","ui.game.tagline":"해가 뜰 때까지만 버텨라. 그러면 봉인이 선다.","ui.game.sealText":"혈월","ui.common.back":"뒤로","ui.common.close":"닫기","ui.common.confirm":"확인","ui.common.cancel":"취소","ui.common.max":"최고","ui.common.locked":"잠김","ui.common.silverUnit":"냥","ui.common.countUnit":"회","ui.common.secUnit":"초","ui.common.minUnit":"분","ui.common.levelPrefix":"레벨","ui.common.starSuffix":"성","ui.common.cleared":"수호 완료","ui.common.bestRecord":"최고 기록","ui.title.start":"시작","ui.title.training":"수련장","ui.title.settings":"설정","ui.title.records":"기록","ui.title.tabPlay":"출전","ui.title.unlockedSects":"해금 문파","ui.title.silverOwned":"보유 은자","ui.title.bestTime":"최고 생존","ui.title.canUpgrade":"강화 가능","ui.records.title":"강호 기록","ui.records.tabHistory":"전적","ui.records.tabCodex":"도감","ui.records.tabAchieve":"업적","ui.records.tabDaily":"일일","ui.records.totalRuns":"총 출전","ui.records.totalClears":"수호 성공","ui.records.totalKills":"누적 처치","ui.records.bestSurvival":"최고 생존","ui.records.recentRuns":"최근 전적","ui.records.empty":"아직 기록된 밤이 없다. 첫 산문을 지켜 보시오.","ui.records.emptyTitle":"아직 지켜 낸 밤이 없다","ui.records.emptySub":"첫 산문을 지켜 내면 전적과 최고 기록이 여기에 쌓인다.","ui.records.emptyCta":"첫 출전 하러 가기","ui.records.victory":"수호 성공","ui.records.defeat":"패배","ui.codex.weapons":"무공","ui.codex.passives":"심법","ui.codex.evolutions":"오의","ui.codex.enemies":"적·마두","ui.codex.foundLabel":"발견 {found} / {total}","ui.codex.unknownEnemy":"전투에서 만나면 기록된다","ui.codex.unknownSkill":"레벨업에서 익히면 기록된다","ui.codex.unknownEvo":"6성 무공과 짝 심법 각성 시 기록된다","ui.achieve.progress":"{done} / {total} 달성","ui.achieve.done":"달성","ui.achieve.claimed":"수령 완료","ui.achieve.claimBtn":"보상 받기","ui.daily.heading":"오늘의 일일 도전","ui.daily.seedLabel":"오늘 판 번호","ui.daily.ruleLabel":"오늘의 규칙","ui.daily.startBtn":"오늘의 도전 출전","ui.daily.clearedTag":"오늘 완료","ui.daily.bestToday":"오늘 최고 기록","ui.daily.notTried":"아직 도전 전","ui.daily.titleChip":"일일 도전","ui.pause.evoGuideTitle":"오의 가능 조합","ui.pause.evoReady":"짝 보유","ui.pause.evoAwakened":"각성 완료","ui.pause.evoMissing":"필요: {partner}","ui.result.oneMore":"한 판 더","ui.result.newRecordTime":"최고 생존 신기록!","ui.result.newRecordKills":"최다 처치 신기록!","ui.result.summaryTitle":"이번 판 요약","ui.result.bestSkill":"가장 센 무공","ui.result.maxCombo":"최대 연속 처치","ui.result.damageTaken":"받은 피해","ui.result.unlockProgressTitle":"해금·경지 진행","ui.result.masteryNext":"{cur} → {next}","ui.result.masteryMax":"{cur} (최고 경지)","ui.result.nextSectUnlock":"다음 문파 · {sect}","ui.hud.comboUnit":"연참","ui.hud.bossPhase1Tag":"1단계","ui.hud.bossPhase2Tag":"2단계 · 분노 각성","ui.hud.dailyRuleBadge":"오늘 규칙 · {title}","ui.hud.dashLocked":"금지","ui.hud.ultimateCooldown":"대기","ui.bossIntro.defaultQuote":"붉은 달 아래, 오늘 밤 이 산문은 무너진다.","ui.result.nextStepsTitle":"다음 할 일","ui.result.nextUnlockedLabel":"새로 열림","ui.result.nextTrainReady":"수련 가능","ui.result.nextTrainWait":"다음 수련","ui.result.nextGoalLabel":"다음 목표","ui.result.goTrainingShort":"수련장 ›","ui.tip.dash.short":"경공(Space)으로 짧은 무적 회피!","ui.tip.ultimate.short":"절초(E) 준비 완료! 눌러 필살기 발동","ui.tip.levelUp.short":"카드 1장을 골라 익히시오 · 6성 무공+짝 심법으로 오의 각성","ui.tip.chest.short":"비급 상자 획득! 조건이 맞으면 오의로 각성한다","ui.levelup.evoPartnerBadge":"오의 짝","ui.levelup.evoPartnerLine":"짝 · {weapon}","ui.levelup.evoPartnerLineSimple":"짝 · {weapon}","ui.levelup.passiveSlotWarn":"심법 {used}/6칸 · 오의 짝 미보유: {missing}","ui.levelup.lastPassiveSlot":"마지막 심법 칸!","ui.settings.pwaSection":"화면·앱","ui.settings.fullscreen":"전체 화면","ui.settings.exitFullscreen":"전체 화면 끝","ui.settings.installApp":"홈 화면에 설치","ui.settings.exportSave":"저장 내보내기","ui.settings.importSave":"저장 가져오기","ui.settings.exportDone":"저장 파일을 내려받고 복사했다","ui.settings.importHint":"내보낸 저장 파일을 고르거나 아래에 붙여 넣으시오","ui.settings.importFile":"저장 파일 고르기","ui.settings.importApply":"가져오기 적용","ui.settings.importSuccess":"저장 기록을 불러왔다","ui.settings.importError":"올바른 저장 파일이 아니다","ui.training.shortBy":"{diff}냥 부족","ui.settings.accessSection":"접근성","ui.settings.textScale":"글자 크기","ui.settings.textScale.normal":"보통","ui.settings.textScale.large":"크게","ui.settings.textScale.xlarge":"매우 크게","ui.settings.colorblindRim":"적 테두리 색 (색약 보조)","ui.settings.rim.red":"붉은색","ui.settings.rim.orange":"주황","ui.settings.rim.cyan":"청록","ui.settings.rim.yellow":"노랑","ui.tip.skip":"확인","ui.tip.never":"다시 보지 않기","ui.tip.dash.title":"경공 (Space)","ui.tip.dash.body":"짧게 질주하며 0.25초 무적이 된다. 적에게 둘러싸였을 때 눌러 빠져나가시오.","ui.tip.ultimate.title":"절초 준비 완료 (E)","ui.tip.ultimate.body":"내공이 가득 찼다! 절초 단추를 눌러 문파 필살기로 적을 쓸어 버리시오.","ui.tip.levelUp.title":"무공 선택","ui.tip.levelUp.body":"카드 하나를 눌러 익히시오. 6성 무공과 짝 심법이 모이면 오의로 각성한다. 재추첨·제외는 수련장에서 열린다.","ui.tip.chest.title":"비급 상자","ui.tip.chest.body":"정예를 쓰러뜨려 얻은 상자다. 오의 조건이 맞으면 여기서 오의로 각성한다.","ui.story.skip":"건너뛰기","ui.story.next":"다음","ui.story.tapToNext":"화면을 눌러 넘기기 ›","ui.story.begin":"산문으로 출전","ui.story.replay":"이야기","story.ch01.cut1":"백 년 만에 가장 붉은 달이 화산 위로 떠올랐다.","story.ch01.cut2":"장문인과 장로들이 봉인을 붙잡으려 폐관에 든 사이, 혈천교 무리가 산문으로 밀려온다.","story.ch01.cut3":"매화검을 쥔 제자만 산문 앞에 남았다. 해가 뜰 때까지만 버텨야 한다.","story.ch01.outro":"흑풍도객이 쓰러지자 매화림 너머로 붉은 달이 기울고 첫 새벽빛이 스며들었다.","ui.charSelect.heading":"문파 고르기","ui.charSelect.subheading":"좌우로 넘겨 제자를 고르시오","ui.charSelect.difficulty":"난이도","ui.charSelect.weapon":"무기","ui.charSelect.mastery":"경지","ui.charSelect.startSkill":"시작 무공","ui.charSelect.sectSkill":"문파 절기","ui.charSelect.ultimate":"절초","ui.charSelect.statAttack":"공격력","ui.charSelect.statSurvive":"생존력","ui.charSelect.statMobility":"기동력","ui.charSelect.nextStage":"장 고르기","ui.charSelect.quickPlay":"바로 출전","ui.charSelect.changeStage":"장·난이도","ui.charSelect.lockedBtn":"아직 해금되지 않음","ui.charSelect.unlockDefault":"기본 해금","ui.charSelect.unlockStage":"{stage} 수호 완료 시 해금","ui.charSelect.portraitPlaceholder":"초상 준비 중","ui.stageSelect.heading":"장 고르기","ui.stageSelect.subheading":"붉은 달이 덮친 산문을 향해","ui.stageSelect.mapProgress":"산문 수호 {cleared} / {total}장","ui.mastery.title":"문파 경지","ui.mastery.sub":"삼류에서 현경까지 문파 비전을 깨우시오","ui.mastery.traitsTitle":"경지별 문파 특성","ui.mastery.traitOpen":"열림","ui.mastery.traitLocked":"잠김","ui.result.traitUnlockBanner":"경지 특성 열림 · {name} ({desc})","ui.desktop.menuKeysTitle":"메뉴 조작","ui.desktop.keyNav":"이동 · 선택","ui.desktop.keyConfirm":"확인 · 출전","ui.desktop.keyBack":"뒤로 · 닫기","ui.desktop.keyLevelUp":"레벨업 선택","ui.desktop.keyReroll":"재추첨","ui.desktop.combatKeysTitle":"전투 조작","ui.desktop.keyMove":"이동 (방향키 가능)","ui.desktop.keyDash":"경공 (짧은 무적)","ui.desktop.keyUltimate":"문파 절초","ui.desktop.keyPause":"일시정지","ui.desktop.tipTitle":"오의 각성 비결","ui.desktop.tipBody":"무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","ui.stageSelect.difficultyLabel":"난이도","ui.stageSelect.diff.normal":"보통","ui.stageSelect.diff.master":"고수","ui.stageSelect.diff.lethal":"생사","ui.stageSelect.diffDesc.normal":"표준 혈천교 무리 · 은자 ×1.0","ui.stageSelect.diffDesc.master":"강한 적 · 빠른 몰림 · 은자 ×1.4","ui.stageSelect.diffDesc.lethal":"마두 2페이즈 각성 · 은자 ×2.0","ui.stageSelect.bossLabel":"마두","ui.stageSelect.guardianLabel":"산문 제자","ui.stageSelect.durationLabel":"하룻밤","ui.stageSelect.startRun":"밤을 지키러 가기","ui.stageSelect.stageLockedHint":"이전 장을 먼저 지켜 내야 열린다","ui.stageSelect.preparingHint":"준비 중","ui.hud.pause":"일시정지","ui.hud.kills":"처치","ui.hud.silver":"은자","ui.hud.dash":"경공","ui.hud.ultimate":"절초","ui.hud.ultimateReady":"발동","ui.hud.watch.haesi":"해시","ui.hud.watch.jasi":"자시","ui.hud.watch.chuksi":"축시","ui.hud.watch.insi":"인시","ui.hud.watch.myosi":"묘시","ui.hud.bossPhase2":"분노 각성","ui.hud.bossTag":"마두 출현","ui.hud.eventTag":"수호 사건","ui.hud.event.beacon":"봉화대 지키기","ui.hud.event.ally":"사형제 구하기","ui.hud.event.plaque":"현판 되찾기","ui.hud.event.ward":"결계석 세우기","ui.hud.eventSuccess":"수호 성공!","ui.hud.eventFailed":"수호 실패","ui.hud.weaponsLabel":"무공","ui.hud.passivesLabel":"심법","ui.hud.evolutionAwaken":"오의 각성","ui.levelup.title":"무공 수련","ui.levelup.subtitle":"레벨 {level} 도달","ui.levelup.queueMore":"연속 +{count}","ui.levelup.badgeNew":"새 무공","ui.levelup.badgeNewPassive":"새 심법","ui.levelup.badgeUpgrade":"강화","ui.levelup.badgeEvolve":"오의 가능","ui.levelup.badgeAwaken":"오의 각성","ui.levelup.badgeSect":"문파 절기","ui.levelup.evolvePair":"짝 · {partner}","ui.levelup.reroll":"재추첨","ui.levelup.banish":"제외","ui.levelup.banishActiveHint":"제외할 카드를 누르시오","ui.levelup.banishCardBtn":"제외","ui.levelup.selectHint":"카드를 눌러 바로 선택","ui.pause.title":"잠시 숨 고르기","ui.pause.resume":"이어하기","ui.pause.settings":"설정","ui.pause.abandon":"포기하기","ui.pause.abandonConfirm":"정말 포기할까요?","ui.pause.equippedWeapons":"지닌 무공","ui.pause.equippedPassives":"지닌 심법","ui.pause.emptySlot":"비어 있음","ui.pause.statMight":"내공","ui.pause.statCooldown":"재사용 대기","ui.pause.statArea":"범위","ui.pause.statMove":"이동","ui.pause.statCrit":"치명","ui.pause.statArmor":"방어","ui.result.victoryTitle":"동이 텄다","ui.result.victorySub":"붉은 달이 물러나고 산문의 봉인이 섰다","ui.result.defeatTitle":"혈월에 쓰러짐","ui.result.defeatSub":"거둔 은자는 수련장에 남는다","ui.result.survivalTime":"생존 시간","ui.result.kills":"처치 수","ui.result.silver":"획득 은자","ui.result.levelReached":"도달 레벨","ui.result.damageTableTitle":"무공별 피해","ui.result.damageColSkill":"무공","ui.result.damageColTotal":"총 피해","ui.result.damageColShare":"비중","ui.result.retry":"다시 도전","ui.result.goTraining":"수련장","ui.result.goTitle":"타이틀","ui.result.newUnlockBanner":"새 문파 해금: {names}","ui.result.rankUpBanner":"경지 돌파 · {rank}","ui.result.costumeUnlockBanner":"문파 복장 2번 해금","ui.training.heading":"수련장","ui.training.subheading":"은자로 영구 기량을 쌓으시오","ui.training.refund":"초기화","ui.training.refundConfirm":"전액 돌려받을까요?","ui.training.refundDone":"수련 은자를 전액 돌려받았다","ui.training.invested":"투자 은자","ui.training.buy":"수련","ui.training.needSilver":"은자가 부족하다","ui.training.purchased":"{name} 수련 완료","ui.training.levelProgress":"{cur} / {max}단계","ui.settings.title":"환경 설정","ui.settings.soundSection":"소리","ui.settings.mute":"전체 음소거","ui.settings.sfx":"효과음","ui.settings.bgm":"음악","ui.settings.music":"음악","ui.settings.visualSection":"화면과 손맛","ui.settings.quality":"화질","ui.settings.quality.auto":"자동","ui.settings.quality.low":"낮음","ui.settings.quality.medium":"보통","ui.settings.quality.high":"높음","ui.settings.shake":"화면 흔들림","ui.settings.shake.full":"강함","ui.settings.shake.reduced":"줄임","ui.settings.shake.off":"끔","ui.settings.reduceFlash":"번쩍임 줄이기","ui.settings.vibration":"진동","ui.settings.controlSection":"조작","ui.settings.leftHandMode":"왼손 모드","ui.settings.leftHandDesc":"경공·절초 단추를 왼쪽 아래로 옮긴다","ui.settings.dataSection":"저장 기록","ui.settings.resetSave":"저장 초기화","ui.settings.resetConfirm":"정말 모든 기록을 지울까요?","ui.settings.resetDone":"저장 기록을 초기화했다","ui.settings.recoveredToast":"손상된 저장을 감지해 새 기록으로 안전 복구했다","ui.settings.helpSection":"도움말과 정보","ui.settings.openHelp":"도움말","ui.settings.openCredits":"제작 표시","ui.pwa.installHintPrompt":"홈 화면에 추가하면 전체 화면으로 바로 즐길 수 있다","ui.pwa.installHintManual":"브라우저 메뉴에서 '홈 화면에 추가'하면 앱처럼 바로 열린다","ui.pwa.installNow":"설치","ui.pwa.installedToast":"홈 화면에 추가했다","ui.controls.heading":"조작 표","ui.controls.move":"이동","ui.controls.dash":"경공","ui.controls.ultimate":"절초","ui.controls.cards":"카드 선택","ui.controls.pause":"일시정지","ui.controls.openingBar":"이동 WASD·방향키 · 경공 Space · 절초 E · 일시정지 Esc/P","ui.tip.ultimate.kbd":"E 를 눌러 절초","ui.tip.ultimate.touch":"눌러서 절초 발동","ui.charSelect.nextCompanion":"동행 고르기","ui.companion.heading":"동행 고르기","ui.companion.sub":"3분마다 6초 합류 · 문파 절기 60% 공유","ui.companion.noneName":"동행 없이","ui.companion.noneSub":"홀로 산문을 지킨다","ui.companion.noneDesc":"동행 없이 주인공 문파의 무공만으로 출진한다.","ui.companion.sharedSkillLabel":"얻는 동행 절기 (60%)","ui.companion.jointStrikeBadge":"3분마다 6초 동행 합격","ui.companion.listLabel":"해금된 동행 문파","ui.companion.unlockHint":"다른 장을 지켜 해금한 문파도 동행으로 부를 수 있다","ui.companion.startRun":"출진","ui.companion.alertTag":"동행 합격","ui.companion.alertJoined":"{name} 합류!","ui.loading.preparing":"산문의 기운을 불러오는 중...","ui.loading.ready":"혈월의 밤이 열린다","ui.stageSelect.finaleBadge":"최종 결전 · 20분 특별전","ui.ending.epilogueTag":"제11장 결말 · 새벽의 종소리","ui.ending.toCredits":"제작 표시 보기","ui.ending.dawnSeal":"혈월의 밤 완결","ui.ending.viewResult":"전투 결과 보기","ui.credits.openSourceTitle":"오픈소스 도구 및 그래픽 파이프라인","ui.credits.fontsTitle":"글꼴 라이선스","ui.credits.engineTitle":"엔진 및 웹 기술","ui.credits.thanksLine":"구파일방의 밤을 끝까지 지켜 주셔서 감사합니다","ui.help.title":"무림 지침서","ui.help.sub":"조작 · 오의 조합표 · 수호 사건 · 제작 표시","ui.help.tabControls":"조작","ui.help.tabEvolutions":"오의 조합","ui.help.tabEvents":"수호 사건","ui.help.tabCredits":"제작 표시","ui.guide.move.pc":"방향키 또는 WASD 로 이동합니다.","ui.guide.move.mobile":"화면 아무 곳이나 눌러 끌면 이동합니다.","ui.guide.autoAttack":"무공은 자동으로 시전됩니다. 이동과 회피에 집중하십시오.","ui.guide.dash":"스페이스바 또는 경공 단추로 짧게 무적 회피합니다.","ui.guide.ultimate":"게이지가 가득 차면 E 키 또는 절초 단추로 문파 필살기를 발동합니다.","ui.guide.levelUp":"레벨업 시 무공·심법 3장 중 하나를 고릅니다. 숫자키 1·2·3, R 로 재추첨합니다.","ui.guide.evolution":"무공을 6성까지 올리고 짝 심법을 지니면 오의로 각성합니다.","ui.guide.telegraph":"바닥의 붉은 선은 마두의 위험한 공격 예고입니다. 경공으로 피하십시오.","ui.guide.event.beacon":"봉화대가 무너지지 않게 적을 막아내면 은자와 비급 상자를 얻습니다.","ui.guide.event.ally":"빛나는 원 안에 머물러 다친 사형제를 구출하면 함께 싸워 줍니다.","ui.guide.event.plaque":"현판을 훔쳐 달아나는 도적을 쓰러뜨려 되찾으면 은자가 늘어납니다.","ui.guide.event.ward":"결계석 옆에 머물러 세우면 잠시 무적 보호막이 켜집니다.","meta.rank.rank1":"삼류","meta.rank.rank2":"이류","meta.rank.rank3":"일류","meta.rank.rank4":"절정","meta.rank.rank5":"초절정","meta.rank.rank6":"화경","meta.rank.rank7":"현경"},Us={"ui.game.tagline":"subtitle","ui.common.back":"menu.back","ui.common.confirm":"menu.confirm","ui.common.cancel":"menu.cancel","ui.common.locked":"menu.locked","ui.common.starSuffix":"levelUp.starUnit","ui.title.training":"menu.training","ui.title.settings":"menu.settings","ui.title.silverOwned":"training.silverOwned","ui.charSelect.heading":"menu.selectCharacter","ui.charSelect.difficulty":"charSelect.difficulty","ui.charSelect.startSkill":"charSelect.startSkill","ui.charSelect.sectSkill":"charSelect.sectSkill","ui.charSelect.ultimate":"charSelect.ultimate","ui.stageSelect.heading":"menu.selectStage","ui.stageSelect.diff.normal":"difficulty.normal","ui.stageSelect.diff.master":"difficulty.master","ui.stageSelect.diff.lethal":"difficulty.lethal","ui.stageSelect.diffDesc.normal":"difficulty.normalDesc","ui.stageSelect.diffDesc.master":"difficulty.masterDesc","ui.stageSelect.diffDesc.lethal":"difficulty.lethalDesc","ui.hud.kills":"kills","ui.hud.silver":"gold","ui.hud.dash":"dash","ui.hud.ultimate":"ultimate","ui.hud.watch.haesi":"nightStart","ui.hud.watch.jasi":"nightMid","ui.hud.watch.chuksi":"nightLate","ui.hud.watch.insi":"nightPreDawn","ui.hud.watch.myosi":"nightDawn","ui.hud.bossTag":"bossBanner","ui.hud.event.beacon":"beaconTitle","ui.hud.event.ally":"allyTitle","ui.hud.event.plaque":"plaqueTitle","ui.hud.event.ward":"wardTitle","ui.hud.evolutionAwaken":"evolveBanner","ui.levelup.badgeNew":"newBadge","ui.levelup.badgeAwaken":"evolveBanner","ui.levelup.reroll":"levelUp.reroll","ui.levelup.banish":"levelUp.banish","ui.result.survivalTime":"result.surviveTime","ui.result.kills":"result.kills","ui.result.silver":"result.silverEarned","ui.result.levelReached":"result.levelReached","ui.result.damageTableTitle":"result.damageBreakdown","ui.result.retry":"restart","ui.result.goTraining":"result.toTraining","ui.result.goTitle":"result.toMenu","ui.training.heading":"training.title","ui.training.buy":"training.upgrade","ui.training.needSilver":"training.notEnoughSilver","ui.settings.title":"settings.title","ui.settings.sfx":"settings.sfx","ui.settings.bgm":"settings.bgm","ui.settings.shake":"settings.screenShake","ui.settings.reduceFlash":"settings.reduceFlash","ui.settings.vibration":"settings.vibration"};function js(a){return(e,t)=>{const i=Us[e],o=Qt(a&&a[e]||a&&i&&a[i]||Fs[e]||e);return t?o.replace(/\{(\w+)\}/g,(n,s)=>{const c=t[s];return c!==void 0?String(c):`{${s}}`}):o}}function Os(a){return a===0?`
      <svg class="u1-story-art-svg" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="endSky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#19112b"/>
            <stop offset="50%" stop-color="#6b2b3d"/>
            <stop offset="82%" stop-color="#e38d58"/>
            <stop offset="100%" stop-color="#141320"/>
          </linearGradient>
        </defs>
        <rect width="390" height="640" fill="url(#endSky1)"/>
        <g opacity="0.24" fill="#ffe29a">
          <polygon points="195,420 20,120 96,120"/>
          <polygon points="195,420 155,80 235,80"/>
          <polygon points="195,420 294,120 370,120"/>
        </g>
        <circle cx="195" cy="222" r="78" fill="#d94a44" opacity="0.52"/>
        <path d="M195 148 L184 188 L206 218 L188 256 L198 294" stroke="#fff0c6" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
        <path d="M184 188 L152 198 M206 218 L242 206 M188 256 L156 266" stroke="#ffe4a4" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.72"/>
        <g fill="#ffcf9e" opacity="0.75">
          <polygon points="136,192 144,186 142,198"/>
          <polygon points="248,196 258,192 252,204"/>
          <polygon points="222,262 230,256 228,268"/>
        </g>
        <circle cx="195" cy="412" r="118" fill="#ffd98a" opacity="0.42"/>
        <path d="M-10 470 L78 356 L158 418 L244 334 L334 402 L405 362 L405 640 L-10 640 Z" fill="#141422"/>
      </svg>
    `:a===1?`
      <svg class="u1-story-art-svg" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="endSky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#223154"/>
            <stop offset="48%" stop-color="#a86258"/>
            <stop offset="80%" stop-color="#f7c87e"/>
            <stop offset="100%" stop-color="#161826"/>
          </linearGradient>
        </defs>
        <rect width="390" height="640" fill="url(#endSky2)"/>
        <circle cx="195" cy="280" r="72" fill="#ffe8a8" opacity="0.92"/>
        <g fill="#191b2b" transform="translate(86, 250) scale(1.36)">
          <path d="M10 44 Q80 22 150 44 L162 56 Q80 38 -2 56 Z"/>
          <path d="M26 22 Q80 4 134 22 L144 32 Q80 18 16 32 Z"/>
          <rect x="34" y="48" width="11" height="120"/>
          <rect x="115" y="48" width="11" height="120"/>
        </g>
        <path d="M0 490 Q195 455 390 495 L390 640 L0 640 Z" fill="#11131f"/>
      </svg>
    `:`
    <svg class="u1-story-art-svg" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="endSky3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2b4570"/>
          <stop offset="46%" stop-color="#d48a84"/>
          <stop offset="84%" stop-color="#ffe0ad"/>
          <stop offset="100%" stop-color="#141826"/>
        </linearGradient>
      </defs>
      <rect width="390" height="640" fill="url(#endSky3)"/>
      <circle cx="195" cy="210" r="64" fill="#fff3cf" opacity="0.95"/>
      <g fill="#ffbfd1" opacity="0.88">
        <circle cx="72" cy="180" r="4"/>
        <circle cx="128" cy="260" r="3.5"/>
        <circle cx="288" cy="196" r="4.5"/>
        <circle cx="322" cy="294" r="3.5"/>
        <circle cx="164" cy="340" r="4"/>
        <circle cx="242" cy="312" r="3"/>
      </g>
      <path d="M-10 475 L102 382 L195 432 L292 368 L405 426 L405 640 L-10 640 Z" fill="#131624"/>
    </svg>
  `}function bi(a,e){const t=[`ending.cut${e}`,`story.ending.cut${e}`,`ui.ending.cut${e}`];e===1&&t.push("story.ch11.outro");for(const i of t){const o=a(i);if(o&&o!==i)return o}return e===1?"혈천교주가 쓰러지자 하늘을 덮던 붉은 달이 산산이 흩어지고, 구파일방 열 산문 위로 찬란한 아침 해가 떠올랐다.":e===2?"폐관에 들었던 장문인과 장로들이 문을 열고 나와, 밤새 산문을 지켜 낸 젊은 제자들 앞에 깊이 고개를 숙였다.":"백 년의 봉인은 다시 굳건히 섰다. 강호의 아침 바람 속에 매화 향기가 고요히 퍼져 나간다."}function Ia(a){return`
    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${r(a("ui.credits.openSourceTitle"))}</div>
      <div class="u1-credits-item"><strong>pixelfx</strong><span>도트 검기·불꽃·번개 전투 이펙트 시트 생성 (MIT)</span></div>
      <div class="u1-credits-item"><strong>PixelOE</strong><span>외곽선 보존 도트화 변환 파이프라인 (Apache-2.0)</span></div>
      <div class="u1-credits-item"><strong>sprite-gen</strong><span>문파 제자·적·소품 스프라이트 제작 도구</span></div>
      <div class="u1-credits-item"><strong>2dimg2motion</strong><span>원화 기반 걷기·공격 2D 동작 프레임 생성</span></div>
      <div class="u1-credits-item"><strong>sprite-stacking</strong><span>2D 적층 기반 3D 입체 석등·기둥 표현</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${r(a("ui.credits.fontsTitle"))}</div>
      <div class="u1-credits-item"><strong>Pretendard Variable</strong><span>본문·HUD·표 글꼴 · SIL Open Font License 1.1</span></div>
      <div class="u1-credits-item"><strong>Yeon Sung (연성)</strong><span>붓글씨 타이틀·마두 이름 · SIL Open Font License 1.1</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${r(a("ui.credits.engineTitle"))}</div>
      <div class="u1-credits-item"><strong>Three.js · Vite · TypeScript</strong><span>WebGL2 HD-2D 렌더러 및 빌드 (MIT / Apache-2.0)</span></div>
    </div>
  `}function Vs(a,e,t,i=!1){const o=[bi(e,1),bi(e,2),bi(e,3)];let n=0,s=i;function c(){if(!s){const d=n===o.length-1,f=o.map((u,g)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${g<n?"done":g===n?"active":""}"></div></div>`).join("");a.innerHTML=`
        <div class="u1-screen u1-story-screen u1-ending-screen">
          <div class="u1-story-stage" data-action="advance">
            <div class="u1-story-kenburns">
              ${Os(n)}
            </div>
            <div class="u1-story-vignette"></div>
          </div>

          <header class="u1-story-top">
            <div class="u1-story-progress">${f}</div>
            <div class="u1-story-top-row">
              <span class="u1-story-chapter-tag">${r(e("ui.ending.epilogueTag"))}</span>
              <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
                ${r(e("ui.story.skip"))}
              </button>
            </div>
          </header>

          <footer class="u1-story-band" data-action="advance">
            <div class="u1-story-band-meta">
              <span class="u1-story-step-num">${n+1} / ${o.length}</span>
              <span class="u1-story-tap-hint">${r(e(d?"ui.ending.toCredits":"ui.story.tapToNext"))}</span>
            </div>
            <p class="u1-story-text">${r(o[n])}</p>
            ${d?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                     <span>${r(e("ui.ending.toCredits"))}</span>
                   </button>`:""}
          </footer>
        </div>
      `;const h=()=>{n<o.length-1?(n+=1,c()):(s=!0,c())};a.querySelector('[data-action="skip"]')?.addEventListener("click",u=>{u.stopPropagation(),s=!0,c()}),a.querySelector('[data-action="next"]')?.addEventListener("click",u=>{u.stopPropagation(),h()}),a.querySelectorAll('[data-action="advance"]').forEach(u=>{u.addEventListener("click",h)});return}a.innerHTML=`
      <div class="u1-screen u1-modern-bg u1-credits-screen">
        <header class="u1-credits-hero">
          <div class="u1-credits-seal">${r(e("ui.ending.dawnSeal"))}</div>
          <h2 class="u1-credits-title">${r(e("ui.game.titleMain"))}</h2>
          <div class="u1-credits-sub">${r(e("ui.game.titleSub"))}</div>
          <p class="u1-credits-lead">${r(e("ui.credits.thanksLine"))}</p>
        </header>

        <div class="u1-scroll-body">
          ${Ia(e)}
        </div>

        <footer class="u1-sticky-bottom u1-credits-foot">
          ${t.onGoResult?`<button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="result">
                   <span>${r(e("ui.ending.viewResult"))}</span>
                 </button>`:""}
          <button type="button" class="u1-btn ${t.onGoResult?"u1-btn-glass":"u1-btn-cta u1-grow"}" data-action="title">
            <span>${r(e("ui.result.goTitle"))}</span>
          </button>
        </footer>
      </div>
    `,a.querySelector('[data-action="result"]')?.addEventListener("click",()=>{t.onGoResult?.()}),a.querySelector('[data-action="title"]')?.addEventListener("click",t.onGoTitle)}c()}const Gs={plumSword:{bg1:"#e58aa5",bg2:"#6e2340",kind:"weapon",glyph:'<path d="M5 19L18 6M14 5l5 1-1 5M7 14l3 3"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17.5" cy="15.5" r="1.6" fill="#ffd9e6" stroke="none"/>'},arhatStaff:{bg1:"#e09a42",bg2:"#6b3810",kind:"weapon",glyph:'<path d="M5 19L19 5"/><circle cx="12" cy="12" r="8" stroke-dasharray="10 4"/><circle cx="17.5" cy="6.5" r="2" fill="#fff"/>'},drunkStaff:{bg1:"#7ab356",bg2:"#2d4f1d",kind:"weapon",glyph:'<path d="M4 19L13 5"/><path d="M16 9a2.5 2.5 0 0 1 2 4.2 3.2 3.2 0 1 1-4.2 0A2.5 2.5 0 0 1 16 9Z" fill="rgba(255,255,255,0.22)"/>'},taijiSword:{bg1:"#5982ba",bg2:"#1b2f52",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a3.75 3.75 0 0 1 0 7.5 3.75 3.75 0 0 0 0 7.5"/><circle cx="12" cy="8.2" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="15.8" r="1.2" fill="#1b2f52" stroke="#fff"/>'},goldenNeedle:{bg1:"#c59be8",bg2:"#4d2775",kind:"weapon",glyph:'<path d="M4 18L11 11L9 7L20 5"/><path d="M6 20l4-4M14 14l6-6"/><circle cx="19" cy="6" r="1.5" fill="#ffe899" stroke="none"/>'},swordArray:{bg1:"#2fa89c",bg2:"#0f4742",kind:"weapon",glyph:'<ellipse cx="12" cy="18" rx="8" ry="2.8"/><path d="M9 4v13M15 5v12M7 8h4M13 9h4"/>'},azureWindBlade:{bg1:"#4fd1a5",bg2:"#125943",kind:"weapon",glyph:'<path d="M5 15c2-7 10-10 15-7-4 2-6 6-5 11-4-1-8-2-10-4Z" fill="rgba(255,255,255,0.22)"/><path d="M4 9c3-3 8-4 12-3"/>'},sunPiercer:{bg1:"#e8703c",bg2:"#6e230d",kind:"weapon",glyph:'<circle cx="12" cy="12" r="5" fill="rgba(255,255,255,0.18)"/><path d="M3 12h18M17 8l4 4-4 4"/>'},heartBreakerFist:{bg1:"#bd3333",bg2:"#4d0e12",kind:"weapon",glyph:'<path d="M7 13V8a1.5 1.5 0 0 1 3 0v2M10 10V7a1.5 1.5 0 0 1 3 0v3M13 10V8a1.5 1.5 0 0 1 3 0v5c0 4-2.5 6-5.5 6S6 17 6 13Z" fill="rgba(255,255,255,0.2)"/><path d="M17 5l3-1M18 10l3 1"/>'},lightningSlash:{bg1:"#4dbef0",bg2:"#104970",kind:"weapon",glyph:'<path d="M15 3L6 13h5l-2 8 9-10h-5l2-8Z" fill="rgba(255,255,255,0.24)"/>'},fallingPetals:{bg1:"#f082a8",bg2:"#7a1f45",kind:"sect",glyph:'<circle cx="12" cy="7" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="16.8" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="15" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="9" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="7.2" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="12" r="1.8" fill="#fff" stroke="none"/>'},goldenBell:{bg1:"#e6a53e",bg2:"#70410b",kind:"sect",glyph:'<path d="M7 16c0-5 2-9 5-9s5 4 5 9H7Z" fill="rgba(255,255,255,0.24)"/><path d="M5 16h14M10 19h4M12 5v2"/>'},begging:{bg1:"#72b851",bg2:"#274d18",kind:"sect",glyph:'<path d="M7 11c-2 2-2 8 5 8s7-6 5-8l-2-3H9l-2 3Z" fill="rgba(255,255,255,0.22)"/><path d="M9 6l3 2 3-2"/><circle cx="12" cy="14" r="2"/>'},yinYangField:{bg1:"#5b88c9",bg2:"#1a2e52",kind:"sect",glyph:'<ellipse cx="12" cy="14" rx="8.5" ry="5"/><path d="M12 9c2 1.8-2 8.2 0 10M8 5l2 3M16 5l-2 3"/>'},buddhaLight:{bg1:"#c799f0",bg2:"#4f247a",kind:"sect",glyph:'<path d="M12 5c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10Z" fill="rgba(255,255,255,0.28)"/><path d="M12 15c3-2 7-2 8 1-3 2-6 2-8 1-2 1-5 1-8-1 1-3 5-3 8-1Z" fill="rgba(255,255,255,0.18)"/>'},arrayEye:{bg1:"#2db5a7",bg2:"#0c4743",kind:"sect",glyph:'<path d="M3 12c2.5-4.2 5.8-6 9-6s6.5 1.8 9 6c-2.5 4.2-5.8 6-9 6s-6.5-1.8-9-6Z"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},whirlwind:{bg1:"#44cf9e",bg2:"#10543e",kind:"sect",glyph:'<path d="M4 7h15M6 11h12M8 15h8M10 19h4"/>'},weakpointSight:{bg1:"#e36934",bg2:"#6b200a",kind:"sect",glyph:'<circle cx="12" cy="12" r="7"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="2" fill="#fff" stroke="none"/>'},reverseBlood:{bg1:"#b82828",bg2:"#47090d",kind:"sect",glyph:'<path d="M12 19.5s-7-4.4-7-9.3A4.1 4.1 0 0 1 12 7.5a4.1 4.1 0 0 1 7 2.7c0 4.9-7 9.3-7 9.3Z" fill="rgba(255,255,255,0.22)"/><path d="M8 12h2l1.5-2.5L13 14l1.5-2H16"/>'},cloudDragonStep:{bg1:"#54c2f2",bg2:"#13476b",kind:"sect",glyph:'<path d="M5 17c3 0 4-3 7-3h7l-2 4H6"/><path d="M7 10l4-4 2 2 5-3"/>'},flyingDagger:{bg1:"#6fa6eb",bg2:"#1f3b6e",kind:"weapon",glyph:'<path d="M4 20l5-5M9 15l10-10-4 10-6 0Z" fill="rgba(255,255,255,0.28)"/>'},palmWind:{bg1:"#50b8f0",bg2:"#16446e",kind:"weapon",glyph:'<path d="M6 14v-5M9 13V7M12 13V7M15 14V9"/><path d="M6 14c0 3 2.5 5 5.5 5s5-2 5.5-5"/><path d="M18 8c1.6 2 1.6 6 0 8"/>'},guardAura:{bg1:"#49c79b",bg2:"#124d3b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="8" stroke-dasharray="8 3"/><circle cx="12" cy="12" r="4.5" fill="rgba(255,255,255,0.22)"/>'},swordOrbit:{bg1:"#5ec9f2",bg2:"#16456b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7" stroke-dasharray="5 3"/><path d="M12 3v5M19 15l-4-2M5 15l4-2"/>'},thunderTalisman:{bg1:"#e6c235",bg2:"#63490b",kind:"weapon",glyph:'<rect x="7" y="4" width="10" height="16" rx="2" fill="rgba(255,255,255,0.16)"/><path d="M13 7l-3 5h3l-2 5"/>'},fireBomb:{bg1:"#f26538",bg2:"#6e1c0a",kind:"weapon",glyph:'<circle cx="11" cy="14" r="5.5" fill="rgba(255,255,255,0.24)"/><path d="M14.5 9.5c1-2.5 3-3.5 4.5-3.5"/><circle cx="19" cy="6" r="1.4" fill="#ffe680" stroke="none"/>'},chainDart:{bg1:"#8598b8",bg2:"#29354d",kind:"weapon",glyph:'<path d="M5 18c3-1 5-3 6-6s3-5 6-6"/><path d="M15 5l5 1-3 4-2-5Z" fill="#fff"/><circle cx="6" cy="18" r="2"/>'},frostPalm:{bg1:"#47ccf0",bg2:"#114a6b",kind:"weapon",glyph:'<path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11"/><circle cx="12" cy="12" r="2.2" fill="#fff"/>'},poisonMist:{bg1:"#65c445",bg2:"#1f4f14",kind:"weapon",glyph:'<path d="M7 17h10a3.5 3.5 0 0 0 .5-6.9A4.8 4.8 0 0 0 8.2 9 3.6 3.6 0 0 0 7 17Z" fill="rgba(255,255,255,0.22)"/><circle cx="10.5" cy="13" r="1" fill="#fff" stroke="none"/><circle cx="13.5" cy="13" r="1" fill="#fff" stroke="none"/>'},lionRoar:{bg1:"#e8b941",bg2:"#6b450c",kind:"weapon",glyph:'<circle cx="9" cy="12" r="4" fill="rgba(255,255,255,0.24)"/><path d="M15 8.5c2 2 2 5 0 7M18 6c3 3.5 3 8.5 0 12"/>'},fistGale:{bg1:"#f09446",bg2:"#6e320c",kind:"weapon",glyph:'<rect x="4" y="8" width="9" height="8" rx="3" fill="rgba(255,255,255,0.24)"/><path d="M14 9h6M14 12h7M14 15h5"/>'},afterimage:{bg1:"#9b74e8",bg2:"#371d6e",kind:"weapon",glyph:'<circle cx="8" cy="8" r="2.2" opacity="0.55"/><path d="M5 18c0-3 2-5 4-5" opacity="0.55"/><circle cx="14" cy="8" r="2.4" fill="rgba(255,255,255,0.3)"/><path d="M10 19c0-3.5 2.5-5.5 5-5.5s4 2 4 5.5"/>'},innerPower:{bg1:"#d95773",bg2:"#5c172b",kind:"passive",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><circle cx="12" cy="12" r="8" stroke-dasharray="4 3"/>'},lightStep:{bg1:"#42c4b4",bg2:"#104a46",kind:"passive",glyph:'<path d="M19 5C12 6 7 11 5 19c5-2 10-5 14-14Z" fill="rgba(255,255,255,0.26)"/><path d="M5 19l8-8"/>'},ironShirt:{bg1:"#7d98bd",bg2:"#24354f",kind:"passive",glyph:'<path d="M12 4l7 3v5c0 4.5-3 7.2-7 8.5C8 19.2 5 16.5 5 12V7l7-3Z" fill="rgba(255,255,255,0.22)"/><path d="M12 7v10"/>'},meditation:{bg1:"#3ec77e",bg2:"#0f4d2e",kind:"passive",glyph:'<circle cx="12" cy="7" r="2.2" fill="#fff"/><path d="M6 18c2-2 4-3 6-3s4 1 6 3M8 14c1-2 2.5-3 4-3s3 1 4 3"/>'},absorb:{bg1:"#8e63e8",bg2:"#33196b",kind:"passive",glyph:'<path d="M12 12m-7 0a7 7 0 1 0 14 0a5 5 0 1 0-10 0a3 3 0 1 0 6 0"/>'},swiftBlade:{bg1:"#4fa8f0",bg2:"#153d6e",kind:"passive",glyph:'<path d="M5 18L17 6M7 10L15 18M4 7h5M15 17h5"/>'},heavyBlade:{bg1:"#de8c3e",bg2:"#63340c",kind:"passive",glyph:'<path d="M12 4v16M5 12h14M8 7l4-3 4 3M8 17l4 3 4-3"/>'},chain:{bg1:"#e6ae3c",bg2:"#63430c",kind:"passive",glyph:'<path d="M4 12h16M13 6l6 6-6 6M9 7l5 5-5 5"/>'},longevity:{bg1:"#38bd80",bg2:"#0e4a31",kind:"passive",glyph:'<path d="M8 5h8M8 19h8M9 5c0 4 3 5 3 7s-3 3-3 7M15 5c0 4-3 5-3 7s3 3 3 7"/>'},fate:{bg1:"#b882f0",bg2:"#461e73",kind:"passive",glyph:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z" fill="rgba(255,255,255,0.28)"/>'},plum24:{bg1:"#ff6fa5",bg2:"#7a1743",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" stroke-dasharray="4 2"/><path d="M5 19L19 5M5 5l14 14"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},dharma18:{bg1:"#ffc642",bg2:"#7a3f06",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M6 18L18 6"/>'},drunk8:{bg1:"#ff8a33",bg2:"#6b2508",kind:"evolution",glyph:'<path d="M12 4c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9Z" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="14" r="2.2" fill="#ffe880" stroke="none"/>'},taijiComet:{bg1:"#69a6ff",bg2:"#1a366b",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 7a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 0 0 5"/><path d="M12 2v3M21 12h-3M12 22v-3M3 12h3M18.5 5.5l-2 2M5.5 18.5l2-2"/>'},thousandNeedles:{bg1:"#d99eff",bg2:"#551e85",kind:"evolution",glyph:'<path d="M12 19L5 6M12 19L9 4M12 19l3-15M12 19l7-13M12 19l8-7M12 19L4 12"/>'},bigDipperArray:{bg1:"#3ae3d2",bg2:"#0b4f4d",kind:"evolution",glyph:'<path d="M4 10l4-2 4 2 3 4 4-1 1 4-4 1-1-4"/><circle cx="4" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="8" cy="8" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="15" cy="14" r="1.2" fill="#fff" stroke="none"/><circle cx="19" cy="13" r="1.2" fill="#fff" stroke="none"/><circle cx="20" cy="17" r="1.2" fill="#fff" stroke="none"/>'},greatTyphoon:{bg1:"#42f0be",bg2:"#0d5945",kind:"evolution",glyph:'<path d="M12 4c5 0 8 3 8 7s-4 7-9 7c-4 0-7-2.5-7-6 0-3 2.5-5 6-5 2.5 0 4.5 1.5 4.5 3.5"/>'},nineSunsPierce:{bg1:"#ff7e38",bg2:"#731e08",kind:"evolution",glyph:'<circle cx="12" cy="12" r="4.5" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},sevenInjuriesShatter:{bg1:"#ff3b3b",bg2:"#5e0a0e",kind:"evolution",glyph:'<path d="M12 3l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2 2-5Z" fill="rgba(255,255,255,0.24)"/>'},thunderDragon:{bg1:"#5cd8ff",bg2:"#0e4975",kind:"evolution",glyph:'<path d="M4 16l5-6 3 3 7-8-2 7 3 2-7 6-2-4-7 0Z" fill="rgba(255,255,255,0.26)"/>'},thousandDaggers:{bg1:"#a8ccf5",bg2:"#244573",kind:"evolution",glyph:'<path d="M12 19L5 5M12 19L12 3M12 19l7-14M12 19l9-8M12 19L3 11"/>'},thunderPalm:{bg1:"#4db8ff",bg2:"#113f73",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" fill="rgba(255,255,255,0.16)"/><path d="M13 5l-4 7h4l-2 7 5-8h-4l1-6Z" fill="#fff"/>'},diamondBody:{bg1:"#ffda59",bg2:"#754b08",kind:"evolution",glyph:'<path d="M12 3l8 6-8 12L4 9l8-6Z" fill="rgba(255,255,255,0.28)"/><path d="M4 9h16M12 3v18"/>'},flyingSwordTenK:{bg1:"#54e8ff",bg2:"#114d6e",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19"/>'},nineHeavenThunder:{bg1:"#ffe647",bg2:"#6e5008",kind:"evolution",glyph:'<path d="M9 3L5 12h4l-2 9M17 4l-4 8h4l-2 8"/>'},karmaFire:{bg1:"#ff4921",bg2:"#691206",kind:"evolution",glyph:'<path d="M12 3c4 4 7 7 7 11a7 7 0 0 1-14 0c0-4 3-7 7-11Z" fill="rgba(255,255,255,0.22)"/><path d="M12 9c2 2 3 4 3 6a3 3 0 0 1-6 0c0-2 1-4 3-6Z" fill="#fff"/>'},skyNet:{bg1:"#a6c0e8",bg2:"#233859",kind:"evolution",glyph:'<path d="M4 4l16 16M20 4L4 20M12 3v18M3 12h18"/><circle cx="12" cy="12" r="6" fill="none"/>'},glacierPalm:{bg1:"#70eeff",bg2:"#0f4c6e",kind:"evolution",glyph:'<path d="M12 3l3 6 6-1-4 5 3 6-6-2-2 4-2-4-6 2 3-6-4-5 6 1 3-6Z" fill="rgba(255,255,255,0.26)"/>'},miasmaCloud:{bg1:"#4fd936",bg2:"#174f0e",kind:"evolution",glyph:'<circle cx="9" cy="13" r="4.5" fill="rgba(255,255,255,0.24)"/><circle cx="15" cy="12" r="5" fill="rgba(255,255,255,0.24)"/><circle cx="12" cy="8.5" r="4" fill="rgba(255,255,255,0.28)"/><path d="M9 17v3M15 17v2"/>'},heavenDragonRoar:{bg1:"#ffe059",bg2:"#704908",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="5 2"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2" fill="#fff"/>'},hundredStepFist:{bg1:"#ff8526",bg2:"#6e2806",kind:"evolution",glyph:'<path d="M3 7h15l-3-3M3 12h18l-3-3M3 17h15l-3 3"/>'},splitShadow:{bg1:"#c48cff",bg2:"#421975",kind:"evolution",glyph:'<path d="M12 3v18M4 12h16M6 6l12 12M18 6L6 18"/><circle cx="12" cy="12" r="3" fill="#fff"/>'},petalStorm:{bg1:"#ff6ba8",bg2:"#6b0f37",kind:"ultimate",glyph:'<path d="M4 18c5-2 11-8 16-14"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17" cy="15" r="2.2" fill="#fff" stroke="none"/><circle cx="14" cy="7" r="1.6" fill="#ffd6e8" stroke="none"/><circle cx="7" cy="14" r="1.6" fill="#ffd6e8" stroke="none"/>'},goldenPalm:{bg1:"#ffcc33",bg2:"#6e3a06",kind:"ultimate",glyph:'<path d="M8 12V6M11 11V4.5M14 11V5.5M17 13V8M6 12c0 5 3 8 6.5 8s6-3 6-7.5" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="15" r="2" fill="#fff" stroke="none"/>'},dragonRoarPalm:{bg1:"#ff962e",bg2:"#5e2908",kind:"ultimate",glyph:'<path d="M4 16c3-6 7-8 12-8l4-3-1 6c-3 4-8 6-15 5Z" fill="rgba(255,255,255,0.28)"/><path d="M6 19h12"/>'},wujiVortex:{bg1:"#8abfff",bg2:"#162d5e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c4.5 2 4.5 6.5 0 8.5s-4.5 6.5 0 8.5"/><circle cx="12" cy="8" r="1.5" fill="#fff" stroke="none"/><circle cx="12" cy="16" r="1.5" fill="#fff" stroke="none"/>'},buddhaRadiance:{bg1:"#e0b5ff",bg2:"#4d1b78",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},myriadSwords:{bg1:"#35ebda",bg2:"#094a48",kind:"ultimate",glyph:'<path d="M6 4v12M10 3v15M14 3v15M18 4v12M4 15l8 5 8-5"/>'},windThunderRing:{bg1:"#52f5c4",bg2:"#0c4f3e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8"/><path d="M13 6l-4 6h4l-2 6"/>'},settingSunBeam:{bg1:"#ff6e30",bg2:"#6b1606",kind:"ultimate",glyph:'<circle cx="12" cy="8" r="4.5" fill="rgba(255,255,255,0.28)"/><path d="M4 16h16M7 19h10M12 12v8"/>'},bloodFrenzy:{bg1:"#ff2e2e",bg2:"#54060a",kind:"ultimate",glyph:'<path d="M12 3c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-6 3-8 0 2 1.5 3 2.5 2C11.5 5 11.5 4 12 3Z" fill="rgba(255,255,255,0.3)"/>'},eightDragonFlash:{bg1:"#6ee0ff",bg2:"#0d446e",kind:"ultimate",glyph:'<path d="M4 6l8 3-5 4 10 2-6 5 9-1M16 4l4 4"/>'}},Ks={bg1:"#6e8cff",bg2:"#1f2d59",kind:"weapon",glyph:'<path d="M12 4l2.4 5.6L20 12l-5.6 2.4L12 20l-2.4-5.6L4 12l5.6-2.4L12 4Z" fill="rgba(255,255,255,0.26)"/>'};function Ws(a,e=24){const t=Gs[a]??Ks,i=`sg_${a.replace(/[^a-zA-Z0-9]/g,"")}_${e}`,o=t.kind==="evolution"||t.kind==="ultimate",n=t.kind==="ultimate"?"#ff8578":t.kind==="evolution"?"#ffd978":"rgba(255,255,255,0.28)";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="${i}" cx="32%" cy="24%" r="82%">
        <stop offset="0%" stop-color="${t.bg1}"/>
        <stop offset="100%" stop-color="${t.bg2}"/>
      </radialGradient>
    </defs>
    <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="6.2" fill="url(#${i})" stroke="${n}" stroke-width="${o?1.5:1}"/>
    <g stroke="#ffffff" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
      ${t.glyph}
    </g>
  </svg>`}function We(a,e=24){const t=Aa(a),i=t?`<img class="u1-skill-icon-img" data-skill-icon-src="${r(t)}" alt="" decoding="async" />`:"";return`
    <span class="u1-skill-icon-slot" data-skill-icon-id="${r(a)}" style="width:${e}px;height:${e}px">
      <span class="u1-skill-icon-svg">${Ws(a,e)}</span>
      ${i}
    </span>
  `}function Qs(a,e){let t=a.querySelector("img.u1-skill-icon-img");t||(t=document.createElement("img"),t.className="u1-skill-icon-img",t.alt="",t.decoding="async",a.appendChild(t)),t.dataset.boundSrc!==e&&(t.dataset.boundSrc=e,t.onload=()=>{t.classList.add("loaded"),a.classList.add("has-real-icon")},t.onerror=()=>{t.remove(),a.classList.remove("has-real-icon")},t.src=e)}function mt(a){const e=()=>{if(!a.isConnected)return;a.querySelectorAll("[data-skill-icon-id]").forEach(i=>{const o=i.dataset.skillIconId;if(!o)return;const n=Aa(o);n&&Qs(i,n)})};e(),xt(e)}class Xs{el;t;onClose;openState=!1;activeTab="controls";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="44",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,i="controls"){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeTab=i,this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}renderControlsTab(){const e=this.t;return`
      <div class="u1-help-list">
        ${[{key:"WASD · ↑↓←→",title:"PC 이동",bodyKey:"ui.guide.move.pc"},{key:"드래그",title:"모바일 이동",bodyKey:"ui.guide.move.mobile"},{key:"자동 공격",title:"무공 시전",bodyKey:"ui.guide.autoAttack"},{key:"Space · 경공",title:"무적 회피",bodyKey:"ui.guide.dash"},{key:"E · 절초",title:"문파 필살기",bodyKey:"ui.guide.ultimate"},{key:"1 · 2 · 3 / R",title:"레벨업 선택",bodyKey:"ui.guide.levelUp"},{key:"6성 + 짝 심법",title:"오의 각성",bodyKey:"ui.guide.evolution"},{key:"붉은 예고선",title:"위험 회피",bodyKey:"ui.guide.telegraph"}].map(i=>`
              <div class="u1-help-card">
                <div class="u1-help-card-head">
                  <span class="u1-help-kbd">${r(i.key)}</span>
                  <strong class="u1-help-card-title">${r(i.title)}</strong>
                </div>
                <p class="u1-help-card-body">${r(e(i.bodyKey))}</p>
              </div>
            `).join("")}
      </div>
    `}renderEvolutionsTab(){if(!this.lastData||!this.lastSave)return"";const e=this.lastData.skills,t=new Set(this.lastSave.discoveredEvolutions??[]),i=[];for(const[o,n]of Object.entries(e)){if(n.kind!=="weapon"||!n.evolve?.needs||!n.evolve?.into)continue;const s=e[n.evolve.needs],c=e[n.evolve.into];i.push({wId:o,wName:n.name,wIcon:n.icon||o,pName:s?.name??n.evolve.needs,pIcon:s?.icon||n.evolve.needs,eId:n.evolve.into,eName:c?.name??n.evolve.into,eIcon:c?.icon||n.evolve.into,awakened:t.has(n.evolve.into)})}return`
      <div class="u1-help-intro">${r(this.t("ui.guide.evolution"))}</div>
      <div class="u1-evo-chart-list">
        ${i.map(o=>`
              <div class="u1-evo-chart-row ${o.awakened?"awakened":""}">
                <div class="u1-evo-pair-side">
                  ${We(o.wIcon,24)}
                  <span>${r(o.wName)}</span>
                  <em class="u1-evo-op">+</em>
                  ${We(o.pIcon,24)}
                  <span>${r(o.pName)}</span>
                </div>
                <div class="u1-evo-result-side">
                  <em class="u1-evo-arrow">→</em>
                  ${We(o.eIcon,26)}
                  <strong>${r(o.eName)}</strong>
                </div>
              </div>
            `).join("")}
      </div>
    `}renderEventsTab(){const e=this.t;return`
      <div class="u1-help-list">
        ${[{ico:"beacon",titleKey:"ui.hud.event.beacon",descKey:"ui.guide.event.beacon",reward:"은자 · 비급 상자 보상"},{ico:"ally",titleKey:"ui.hud.event.ally",descKey:"ui.guide.event.ally",reward:"사형 60초 합동 전투"},{ico:"plaque",titleKey:"ui.hud.event.plaque",descKey:"ui.guide.event.plaque",reward:"이번 판 은자 +30%"},{ico:"ward",titleKey:"ui.hud.event.ward",descKey:"ui.guide.event.ward",reward:"12초 무적 결계 발동"}].map(i=>`
              <div class="u1-help-card">
                <div class="u1-help-card-head">
                  <span class="u1-help-ev-ico">${_(i.ico,16)}</span>
                  <strong class="u1-help-card-title">${r(e(i.titleKey))}</strong>
                  <span class="u1-path-pill cleared" style="margin-left:auto">${r(i.reward)}</span>
                </div>
                <p class="u1-help-card-body">${r(e(i.descKey))}</p>
              </div>
            `).join("")}
      </div>
    `}render(){const e=this.t,t=[{id:"controls",label:e("ui.help.tabControls")},{id:"evolutions",label:e("ui.help.tabEvolutions")},{id:"events",label:e("ui.help.tabEvents")},{id:"credits",label:e("ui.help.tabCredits")}],i=this.activeTab==="controls"?this.renderControlsTab():this.activeTab==="evolutions"?this.renderEvolutionsTab():this.activeTab==="events"?this.renderEventsTab():Ia(e);this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">${r(e("ui.help.title"))}</div>
            <div class="u1-sheet-sub">${r(e("ui.help.sub"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(e("ui.common.close"))}">
            ${_("close",18)}
          </button>
        </div>

        <div class="u1-seg-pill u1-seg-4" role="tablist">
          ${t.map(o=>`
                <button type="button" class="u1-seg-pill-btn ${this.activeTab===o.id?"active":""}" data-help-tab="${o.id}">
                  ${r(o.label)}
                </button>
              `).join("")}
        </div>

        <div class="u1-sheet-body">${i}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(e("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,mt(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(o=>{o.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-help-tab]").forEach(o=>{o.addEventListener("click",()=>{const n=o.dataset.helpTab;n&&n!==this.activeTab&&(this.activeTab=n,this.render())})})}}const Mi=27,ea=2*Math.PI*Mi,Ti=35,qt=2*Math.PI*Ti,Ei=9.5,ta=2*Math.PI*Ei,si=4,ia=3,Ys=10,ht=64,Zs={noDash:"경공 금지",no_dash:"경공 금지",threeWeapons:"무공 3칸 제한",three_weapons:"무공 3칸 제한",glassCannon:"배수의 진",glass_cannon:"배수의 진",eliteSwarm:"정예 강습",elite_hunt:"정예 강습",ironNight:"혈월 폭주",blood_moon_surge:"혈월 폭주",no_ult:"절초 봉인"};function aa(){try{const a=new URLSearchParams(window.location.search).get("rule");return a?a.trim():null}catch{return null}}function Js(a){const e=wi.find(t=>t.id===a);return e?e.title:Zs[a]??a}class en{el;t;callbacks;nightEdgeEl;lowHpEdgeEl;xpFillEl;lvTagEl;moonIconEl;clockDigitsEl;milestoneEls;dailyRuleBadgeEl;killsValEl;silverValEl;comboWrapEl;comboNumEl;weaponRowEl;passiveRowEl;feetHpFillEl;feetShieldEl;perfEl;bossBannerEl;bossNameEl;bossPhaseEl;bossHpNumEl;bossFillEl;eventBannerEl;eventIcoEl;eventRingEl;eventTitleEl;eventTimeEl;eventFillEl;eventDirWrapEl;eventDirArrowEl;eventDirDistEl;edgeIndicators=[];dashBtnEl;dashRingEl;dashCdEl;dashChargeEl;ultBtnEl;ultRingEl;ultSubEl;openingCtrlBarEl;companionAlertEl;openingCtrlTimer=null;companionAlertTimer=null;lastWeaponSig="";lastPassiveSig="";lastIsDawn=!1;lastEventType="";lastBossIdShown="";bossVisible=!1;eventVisible=!1;perfVisible=!1;lastKills=0;lastKillAtSec=-99;killRingTimes=new Float64Array(ht);killRingDeltas=new Int32Array(ht);killRingHead=0;killRingCount=0;maxCombo=0;lastHp=null;damageTaken=0;activeDailyRuleId=null;activeDailyRuleTitle="";constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-hud",this.buildDom()}setDailyRule(e){this.activeDailyRuleId=e?.id??null,this.activeDailyRuleTitle=e?.title??"",this.activeDailyRuleTitle?(this.dailyRuleBadgeEl.textContent=this.t("ui.hud.dailyRuleBadge",{title:this.activeDailyRuleTitle}),this.dailyRuleBadgeEl.style.display="inline-flex"):(this.dailyRuleBadgeEl.style.display="none",this.dailyRuleBadgeEl.textContent="")}hasTopBanner(){return this.bossVisible||this.eventVisible}hasPerfChip(){return this.perfVisible}getRunTelemetry(){return{maxCombo:this.maxCombo,damageTaken:Math.round(this.damageTaken)}}resetRunTracking(){this.lastBossIdShown="",this.lastWeaponSig="",this.lastPassiveSig="",this.bossVisible=!1,this.eventVisible=!1,this.perfVisible=!1,this.lastKills=0,this.lastKillAtSec=-99,this.killRingHead=0,this.killRingCount=0,this.maxCombo=0,this.lastHp=null,this.damageTaken=0,this.bossBannerEl.style.display="none",this.eventBannerEl.style.display="none",this.comboWrapEl.style.display="none",this.ultBtnEl.classList.remove("first-ready-pulse"),this.hideOpeningControlBar(),this.hideCompanionAlert();for(const e of this.edgeIndicators)e.root.style.display="none"}setFirstUltHighlight(e){this.ultBtnEl.classList.toggle("first-ready-pulse",e)}showOpeningControlBar(e=3e3){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl.textContent=this.t("ui.controls.openingBar"),this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlBarEl.style.display="inline-flex",this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.classList.add("fading"),this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlTimer=null},260)},Math.max(400,e-260))}hideOpeningControlBar(){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl&&(this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"))}showCompanionAlert(e,t,i,o,n,s,c=3400){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null);const d=Ee(e,o,n,"avatar",i);this.companionAlertEl.style.setProperty("--ally-color",o),this.companionAlertEl.innerHTML=`
      <div class="u1-comp-alert-avatar">${d}</div>
      <div class="u1-comp-alert-copy">
        <div class="u1-comp-alert-tag">${r(this.t("ui.companion.alertTag"))}</div>
        <div class="u1-comp-alert-name">${r(t)} ${r(i)}</div>
        <div class="u1-comp-alert-skill">${r(s)}</div>
      </div>
    `,Xe(this.companionAlertEl),this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.style.display="flex",this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.classList.add("leaving"),this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="",this.companionAlertTimer=null},240)},Math.max(800,c-240))}hideCompanionAlert(){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null),this.companionAlertEl&&(this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="")}buildDom(){const e=this.t,t=Array.from({length:si},(o,n)=>`
      <div class="u1-edge-ind" data-edge-idx="${n}" style="display:none" aria-hidden="true">
        <span class="u1-edge-ind-arrow" data-edge-arrow>${_("arrow",12)}</span>
        <span class="u1-edge-ind-ico" data-edge-ico>${_("skull",13)}</span>
        <span class="u1-edge-ind-dist" data-edge-dist></span>
      </div>
    `).join("");this.el.innerHTML=`
      <div class="u1-hud-top-scrim" aria-hidden="true"></div>
      <div class="u1-night-edge-tint" data-ref="nightEdge"></div>
      <div class="u1-low-hp-edge" data-ref="lowHpEdge"></div>

      <div class="u1-xp-ribbon-wrap">
        <div class="u1-xp-ribbon-track">
          <div class="u1-xp-ribbon-fill" data-ref="xpFill" style="width:0%"></div>
        </div>
        <span class="u1-xp-lv-tag" data-ref="lvTag">1</span>
      </div>

      <div class="u1-hud-top">
        <div class="u1-hud-header-grid">
          <div class="u1-hud-left-col">
            <button type="button" class="u1-hud-pause-btn" data-action="pause" aria-label="${r(e("ui.hud.pause"))}">
              ${_("pause",18)}
            </button>
          </div>

          <div class="u1-hud-clock-float" aria-label="밤 시계">
            <div class="u1-hud-clock-main">
              <span class="u1-clock-moon-icon" data-ref="moonIcon">${_("moon",18)}</span>
              <span class="u1-hud-clock-digits" data-ref="clockDigits">00:00</span>
            </div>
            <div class="u1-clock-dots" aria-hidden="true">
              <span class="u1-clock-milestone" data-ms="0.25" title="3분"></span>
              <span class="u1-clock-milestone" data-ms="0.5" title="6분"></span>
              <span class="u1-clock-milestone" data-ms="0.75" title="9분"></span>
              <span class="u1-clock-milestone boss" data-ms="0.99" title="12분"></span>
            </div>
            <div class="u1-daily-rule-pill" data-ref="dailyRuleBadge" style="display:none"></div>
          </div>

          <div class="u1-hud-right-col">
            <div class="u1-float-stat" title="${r(e("ui.hud.kills"))}">
              ${_("skull",14)}
              <span data-ref="kills">0</span>
            </div>
            <div class="u1-float-stat silver" title="${r(e("ui.hud.silver"))}">
              ${_("silver",14)}
              <span data-ref="silver">0</span>
            </div>
            <div class="u1-combo-pill" data-ref="comboWrap" style="display:none" aria-live="polite">
              <strong data-ref="comboNum">0</strong>
              <span>${r(e("ui.hud.comboUnit"))}</span>
            </div>
          </div>
        </div>

        <!-- Pre-built Boss HP Bar with Phase 1 / Phase 2 Markers (in-place updates only!) -->
        <div class="u1-boss-float" data-ref="bossBanner" style="display:none">
          <div class="u1-boss-head">
            <div style="display:flex;align-items:center;gap:7px;min-width:0">
              <span class="u1-boss-name" data-ref="bossName"></span>
              <span class="u1-boss-phase-tag" data-ref="bossPhase"></span>
            </div>
            <span class="u1-boss-hp-num" data-ref="bossHpNum"></span>
          </div>
          <div class="u1-boss-track">
            <div class="u1-boss-fill" data-ref="bossFill" style="width:100%"></div>
            <span class="u1-boss-notch" style="left:25%"></span>
            <span class="u1-boss-notch major" style="left:50%" title="2단계 각성선"></span>
            <span class="u1-boss-notch" style="left:75%"></span>
          </div>
        </div>

        <!-- U1_12 Slim Half-Height Defense Event Strip (objective direction arrow lives on screen perimeter!) -->
        <div class="u1-event-float" data-ref="eventBanner" style="display:none">
          <div class="u1-event-ring-wrap">
            <svg class="u1-event-ring-svg" viewBox="0 0 24 24" aria-hidden="true">
              <circle class="u1-event-ring-bg" cx="12" cy="12" r="${Ei}"/>
              <circle class="u1-event-ring-fg" data-ref="eventRing" cx="12" cy="12" r="${Ei}"
                stroke-dasharray="${ta.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-event-ico" data-ref="eventIco">${_("beacon",11)}</div>
          </div>
          <div class="u1-event-body">
            <div class="u1-event-top">
              <span data-ref="eventTitle"></span>
              <span class="u1-event-time" data-ref="eventTime"></span>
            </div>
            <div class="u1-event-track">
              <div class="u1-event-fill" data-ref="eventFill" style="width:100%"></div>
            </div>
          </div>
          <div class="u1-event-dir" data-ref="eventDirWrap" style="display:none" aria-hidden="true">
            <span data-ref="eventDirArrow" style="display:inline-flex">${_("arrow",12)}</span>
            <span data-ref="eventDirDist"></span>
          </div>
        </div>

        <div class="u1-perf-chip" data-ref="perf" style="display:none"></div>

        <!-- QA-040 Fixed: Skill strip lives inside .u1-hud-top flex stack so it NEVER overlaps Boss HP, Defense Event, or ?perf=1! -->
        <div class="u1-skill-rail" aria-label="장비 무공과 심법">
          <div class="u1-skill-row" data-ref="weapons" aria-label="${r(e("ui.hud.weaponsLabel"))}"></div>
          <div class="u1-skill-row" data-ref="passives" aria-label="${r(e("ui.hud.passivesLabel"))}"></div>
        </div>
      </div>

      <!-- Perimeter Off-Screen Direction Arrows (Elites, Chests, Defense Event) -->
      <div class="u1-edge-ind-layer">${t}</div>

      <!-- U1_15 Small Companion Portrait Appear Notification -->
      <div class="u1-companion-alert" data-ref="companionAlert" style="display:none" role="status" aria-live="polite"></div>

      <div class="u1-feet-hp" aria-label="체력">
        <div class="u1-feet-hp-track">
          <div class="u1-feet-hp-fill healthy" data-ref="feetHpFill" style="width:100%"></div>
          <div class="u1-feet-shield-fill" data-ref="feetShield" style="display:none;left:100%;width:0%"></div>
        </div>
      </div>

      <!-- U1_15 First-Run 3-Second Keyboard Controls Strip (hidden on touch devices) -->
      <div class="u1-opening-ctrl-bar" data-ref="openingCtrlBar" style="display:none" aria-live="polite"></div>

      <div class="u1-hud-bottom">
        <div class="u1-action-cluster">
          <button type="button" class="u1-glass-orb-btn u1-dash-btn" data-action="dash" aria-label="${r(e("ui.hud.dash"))}">
            <svg class="u1-ring-svg" viewBox="0 0 62 62" aria-hidden="true">
              <circle class="u1-ring-track" cx="31" cy="31" r="${Mi}"/>
              <circle class="u1-ring-progress" data-ref="dashRing" cx="31" cy="31" r="${Mi}"
                stroke-dasharray="${ea.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-orb-inner">
              ${_("dash",20)}
              <span class="u1-orb-label">${r(e("ui.hud.dash"))}</span>
            </div>
            <div class="u1-orb-cd-mask" data-ref="dashCd" style="display:none"></div>
            <span class="u1-charge-pip" data-ref="dashCharge" style="display:none">1</span>
            <kbd class="u1-key-cap u1-orb-keycap" aria-hidden="true">Space</kbd>
          </button>

          <button type="button" class="u1-glass-orb-btn u1-ult-btn" data-action="ultimate" aria-label="${r(e("ui.hud.ultimate"))}">
            <svg class="u1-ring-svg" viewBox="0 0 78 78" aria-hidden="true">
              <circle class="u1-ring-track" cx="39" cy="39" r="${Ti}"/>
              <circle class="u1-ring-progress" data-ref="ultRing" cx="39" cy="39" r="${Ti}"
                stroke-dasharray="${qt.toFixed(1)}" stroke-dashoffset="${qt.toFixed(1)}"/>
            </svg>
            <div class="u1-orb-inner">
              ${_("ultimate",24)}
              <span class="u1-orb-label">${r(e("ui.hud.ultimate"))}</span>
              <span class="u1-orb-sub" data-ref="ultSub">0%</span>
            </div>
            <kbd class="u1-key-cap u1-orb-keycap ult" aria-hidden="true">E</kbd>
          </button>
        </div>
      </div>
    `,this.nightEdgeEl=this.el.querySelector('[data-ref="nightEdge"]'),this.lowHpEdgeEl=this.el.querySelector('[data-ref="lowHpEdge"]'),this.xpFillEl=this.el.querySelector('[data-ref="xpFill"]'),this.lvTagEl=this.el.querySelector('[data-ref="lvTag"]'),this.moonIconEl=this.el.querySelector('[data-ref="moonIcon"]'),this.clockDigitsEl=this.el.querySelector('[data-ref="clockDigits"]'),this.milestoneEls=this.el.querySelectorAll(".u1-clock-milestone"),this.dailyRuleBadgeEl=this.el.querySelector('[data-ref="dailyRuleBadge"]'),this.killsValEl=this.el.querySelector('[data-ref="kills"]'),this.silverValEl=this.el.querySelector('[data-ref="silver"]'),this.comboWrapEl=this.el.querySelector('[data-ref="comboWrap"]'),this.comboNumEl=this.el.querySelector('[data-ref="comboNum"]'),this.weaponRowEl=this.el.querySelector('[data-ref="weapons"]'),this.passiveRowEl=this.el.querySelector('[data-ref="passives"]'),this.feetHpFillEl=this.el.querySelector('[data-ref="feetHpFill"]'),this.feetShieldEl=this.el.querySelector('[data-ref="feetShield"]'),this.perfEl=this.el.querySelector('[data-ref="perf"]'),this.bossBannerEl=this.el.querySelector('[data-ref="bossBanner"]'),this.bossNameEl=this.el.querySelector('[data-ref="bossName"]'),this.bossPhaseEl=this.el.querySelector('[data-ref="bossPhase"]'),this.bossHpNumEl=this.el.querySelector('[data-ref="bossHpNum"]'),this.bossFillEl=this.el.querySelector('[data-ref="bossFill"]'),this.eventBannerEl=this.el.querySelector('[data-ref="eventBanner"]'),this.eventIcoEl=this.el.querySelector('[data-ref="eventIco"]'),this.eventRingEl=this.el.querySelector('[data-ref="eventRing"]'),this.eventTitleEl=this.el.querySelector('[data-ref="eventTitle"]'),this.eventTimeEl=this.el.querySelector('[data-ref="eventTime"]'),this.eventFillEl=this.el.querySelector('[data-ref="eventFill"]'),this.eventDirWrapEl=this.el.querySelector('[data-ref="eventDirWrap"]'),this.eventDirArrowEl=this.el.querySelector('[data-ref="eventDirArrow"]'),this.eventDirDistEl=this.el.querySelector('[data-ref="eventDirDist"]'),this.edgeIndicators=Array.from(this.el.querySelectorAll("[data-edge-idx]")).map(o=>({root:o,arrow:o.querySelector("[data-edge-arrow]"),ico:o.querySelector("[data-edge-ico]"),dist:o.querySelector("[data-edge-dist]"),lastKind:"elite"})),this.dashBtnEl=this.el.querySelector('[data-action="dash"]'),this.dashRingEl=this.el.querySelector('[data-ref="dashRing"]'),this.dashCdEl=this.el.querySelector('[data-ref="dashCd"]'),this.dashChargeEl=this.el.querySelector('[data-ref="dashCharge"]'),this.ultBtnEl=this.el.querySelector('[data-action="ultimate"]'),this.ultRingEl=this.el.querySelector('[data-ref="ultRing"]'),this.ultSubEl=this.el.querySelector('[data-ref="ultSub"]'),this.openingCtrlBarEl=this.el.querySelector('[data-ref="openingCtrlBar"]'),this.companionAlertEl=this.el.querySelector('[data-ref="companionAlert"]'),this.el.querySelector('[data-action="pause"]').addEventListener("click",()=>this.callbacks.onPause()),this.dashBtnEl.addEventListener("click",()=>this.callbacks.onDash()),this.ultBtnEl.addEventListener("click",()=>this.callbacks.onUltimate())}setLeftHandMode(e){this.el.classList.toggle("left-hand",e)}update(e){const t=Math.max(1,e.stageDurationSec||720),i=Math.max(0,Math.min(1,e.elapsedSec/t)),o=Math.max(0,Math.min(100,e.xp/Math.max(1,e.xpToNext)*100));this.xpFillEl.style.width=`${o.toFixed(1)}%`,this.lvTagEl.textContent=`${this.t("ui.common.levelPrefix")} ${Math.max(1,Math.floor(e.level))}`,this.clockDigitsEl.textContent=ze(e.elapsedSec);const n=i>=.92;n!==this.lastIsDawn&&(this.lastIsDawn=n,this.moonIconEl.innerHTML=_(n?"sun":"moon",18)),i<.45?(this.moonIconEl.style.color="#ef5a52",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(176, 36, 44, 0.20)"):i<.85?(this.moonIconEl.style.color="#f29563",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(188, 86, 54, 0.14)"):(this.moonIconEl.style.color="#ffd479",this.nightEdgeEl.style.boxShadow="inset 0 0 54px rgba(250, 198, 108, 0.26)"),this.milestoneEls.forEach(u=>{const g=Number(u.dataset.ms??1);u.classList.toggle("passed",i>=g)}),this.killsValEl.textContent=W(e.kills),this.silverValEl.textContent=W(e.silver);const s=e.dailyRuleId||this.activeDailyRuleId||aa();e.dailyRuleTitle&&e.dailyRuleTitle!==this.activeDailyRuleTitle?this.setDailyRule({id:s??"custom",title:e.dailyRuleTitle}):s&&!this.activeDailyRuleTitle&&this.setDailyRule({id:s,title:Js(s)}),this.updateComboAndTelemetry(e);const c=Math.max(1,e.maxHp),f=Math.max(0,Math.min(c,e.hp))/c*100,h=Math.min(100,Math.max(0,e.shield)/c*100);if(this.feetHpFillEl.style.width=`${f.toFixed(1)}%`,this.feetHpFillEl.classList.toggle("healthy",f>45),h>0){const u=Math.max(0,Math.min(f,100-h));this.feetShieldEl.style.display="block",this.feetShieldEl.style.left=`${u.toFixed(1)}%`,this.feetShieldEl.style.width=`${h.toFixed(1)}%`}else this.feetShieldEl.style.display="none";this.lowHpEdgeEl.classList.toggle("active",f>0&&f<30),this.updateWeaponRow(e.weapons),this.updatePassiveRow(e.passives),this.updateBossInPlace(e.boss),this.updateEventInPlace(e.defenseEvent),this.updateOffscreenIndicatorsInPlace(e),this.updateActionButtons(e),e.perf?(this.perfVisible=!0,this.perfEl.style.display="block",this.perfEl.textContent=`FPS ${Math.round(e.perf.fps)} · 적 ${e.perf.enemies} · 투사체 ${e.perf.projectiles} · 구슬 ${e.perf.orbs}`):(this.perfVisible=!1,this.perfEl.style.display="none")}updateComboAndTelemetry(e){this.lastHp!==null&&e.hp<this.lastHp&&(this.damageTaken+=this.lastHp-e.hp),this.lastHp=e.hp;let t=0;if(typeof e.killStreak=="number")t=Math.max(0,Math.floor(e.killStreak));else{const o=e.elapsedSec;if(e.kills<this.lastKills)this.lastKills=e.kills,this.killRingHead=0,this.killRingCount=0,this.lastKillAtSec=-99;else if(e.kills>this.lastKills){const n=e.kills-this.lastKills,s=o-this.lastKillAtSec;if(this.lastKills=e.kills,this.lastKillAtSec=o,!(s>5&&n>80)){const c=(this.killRingHead+this.killRingCount)%ht;this.killRingCount<ht?(this.killRingTimes[c]=o,this.killRingDeltas[c]=n,this.killRingCount+=1):(this.killRingTimes[this.killRingHead]=o,this.killRingDeltas[this.killRingHead]=n,this.killRingHead=(this.killRingHead+1)%ht)}}for(;this.killRingCount>0&&o-this.killRingTimes[this.killRingHead]>ia;)this.killRingHead=(this.killRingHead+1)%ht,this.killRingCount-=1;if(o-this.lastKillAtSec<=ia)for(let n=0;n<this.killRingCount;n+=1)t+=this.killRingDeltas[(this.killRingHead+n)%ht]}t>this.maxCombo&&(this.maxCombo=t),t>=Ys&&(t<e.kills||e.elapsedSec<=4)?(this.comboWrapEl.style.display="inline-flex",this.comboNumEl.textContent=W(t),this.comboWrapEl.classList.toggle("hot",t>=20&&t<45),this.comboWrapEl.classList.toggle("blazing",t>=45)):this.comboWrapEl.style.display="none"}updateWeaponRow(e){const t=e.map(i=>`${i.id}:${i.level}:${i.evolved?1:0}`).join("|");t!==this.lastWeaponSig&&(this.lastWeaponSig=t,this.weaponRowEl.innerHTML=e.slice(0,6).map(i=>{const o=i.evolved?'<span class="u1-mini-dot evolved"></span>':Array.from({length:Math.min(6,i.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${r(i.name||i.id||"")}">
            <div class="u1-mini-circle ${i.evolved?"evolved":""}">${We(i.icon||i.id,24)}</div>
            <div class="u1-mini-dots">${o}</div>
          </div>
        `}).join(""),mt(this.weaponRowEl))}updatePassiveRow(e){const t=e.map(i=>`${i.id}:${i.level}`).join("|");t!==this.lastPassiveSig&&(this.lastPassiveSig=t,this.passiveRowEl.innerHTML=e.slice(0,6).map(i=>{const o=Array.from({length:Math.min(5,i.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${r(i.name||i.id||"")}">
            <div class="u1-mini-circle passive">${We(i.icon||i.id,24)}</div>
            <div class="u1-mini-dots">${o}</div>
          </div>
        `}).join(""),mt(this.passiveRowEl))}updateBossInPlace(e){if(!e){this.bossVisible&&(this.bossVisible=!1,this.bossBannerEl.style.display="none");return}this.bossVisible||(this.bossVisible=!0,this.bossBannerEl.style.display="block"),e.id!==this.lastBossIdShown&&(this.lastBossIdShown=e.id,this.callbacks.onBossAppear?.(e));const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),i=e.phase===3,o=e.phase===2||!i&&t<=50;this.bossNameEl.textContent=e.name,this.bossPhaseEl.textContent=i?"3단계":o?this.t("ui.hud.bossPhase2Tag"):this.t("ui.hud.bossPhase1Tag"),this.bossPhaseEl.classList.toggle("phase2",o||i),this.bossFillEl.classList.toggle("phase2",o||i),this.bossHpNumEl.textContent=`${W(e.hp)} / ${W(e.maxHp)}`,this.bossFillEl.style.width=`${t.toFixed(1)}%`}updateEventInPlace(e){if(!e){this.eventVisible&&(this.eventVisible=!1,this.eventBannerEl.style.display="none");return}this.eventVisible||(this.eventVisible=!0,this.eventBannerEl.style.display="flex");const t=e.type==="beacon"||e.type==="ally"||e.type==="plaque"||e.type==="ward"?e.type:"beacon";t!==this.lastEventType&&(this.lastEventType=t,this.eventIcoEl.innerHTML=_(t,11));const i=e.title||this.t(`ui.hud.event.${e.type}`),o=Math.max(0,Math.min(100,e.progress*100)),n=Math.max(0,Math.min(1,e.remainingSec/Math.max(1,e.durationSec||30)));this.eventRingEl.style.strokeDashoffset=(ta*(1-n)).toFixed(1);let s=`${Math.max(0,Math.ceil(e.remainingSec))}${this.t("ui.common.secUnit")}`;e.status==="success"&&(s=this.t("ui.hud.eventSuccess")),e.status==="failed"&&(s=this.t("ui.hud.eventFailed")),this.eventTitleEl.textContent=i,this.eventTimeEl.textContent=s,this.eventFillEl.style.width=`${o.toFixed(1)}%`,this.eventDirWrapEl.style.display="none",this.eventDirArrowEl.style.transform="",this.eventDirDistEl.textContent=""}updateOffscreenIndicatorsInPlace(e){const t=[];if(Array.isArray(e.offscreenIndicators)){for(const o of e.offscreenIndicators)if(t.push(o),t.length>=si)break}const i=e.defenseEvent;i&&i.status!=="success"&&i.status!=="failed"&&typeof i.dirX=="number"&&typeof i.dirY=="number"&&(i.distanceMeters===void 0||i.distanceMeters>=2)&&t.length<si&&!t.some(o=>o.kind==="event")&&t.push({id:`event_${i.type}`,kind:"event",eventType:i.type,dirX:i.dirX,dirY:i.dirY,distanceMeters:i.distanceMeters});for(let o=0;o<si;o+=1){const n=this.edgeIndicators[o],s=t[o];if(!s){n.root.style.display="none";continue}const c=Math.hypot(s.dirX,s.dirY)||1,d=s.dirX/c,f=s.dirY/c,h=Math.max(7,Math.min(93,50+d*44)),u=Math.max(19,Math.min(81,50+f*34)),g=Math.atan2(f,d)*180/Math.PI+90;n.root.style.display="flex",n.root.style.left=`${h.toFixed(1)}%`,n.root.style.top=`${u.toFixed(1)}%`,n.root.className=`u1-edge-ind kind-${s.kind}`,n.arrow.style.transform=`rotate(${g.toFixed(0)}deg)`,n.dist.textContent=typeof s.distanceMeters=="number"?`${Math.round(s.distanceMeters)}m`:"";const p=s.kind==="chest"?"chest":s.kind==="event"?s.eventType==="ally"||s.eventType==="plaque"||s.eventType==="ward"?s.eventType:"beacon":"skull";n.lastKind!==`${s.kind}:${p}`&&(n.lastKind=`${s.kind}:${p}`,n.ico.innerHTML=_(p,12))}}updateActionButtons(e){const t=this.activeDailyRuleId||e.dailyRuleId||aa(),i=t==="noDash"||t==="no_dash"||e.dash.maxCharges<=0,o=!i&&e.dash.charges>0,n=Math.max(0,e.dash.cooldownRemaining),s=Math.max(.1,e.dash.cooldownMax||4),c=i?0:o?1:Math.max(0,Math.min(1,1-n/s));this.dashRingEl.style.strokeDashoffset=(ea*(1-c)).toFixed(1),this.dashBtnEl.disabled=i||!o&&n>0,this.dashBtnEl.classList.toggle("daily-locked",i),i?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=this.t("ui.hud.dashLocked")):!o&&n>0?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=n.toFixed(1)):this.dashCdEl.style.display="none",!i&&e.dash.maxCharges>1?(this.dashChargeEl.style.display="flex",this.dashChargeEl.textContent=String(e.dash.charges)):this.dashChargeEl.style.display="none";const d=Math.max(0,Math.min(100,e.ultimate.gauge)),f=!!e.ultimate.ready,h=Math.max(0,e.ultimate.cooldownRemaining??0),u=Math.max(1,e.ultimate.cooldownMax??25),g=!f&&(h>0||d>=99);if(h>0&&!f){const p=Math.max(0,Math.min(1,1-h/u));this.ultRingEl.style.strokeDashoffset=(qt*(1-p)).toFixed(1),this.ultSubEl.textContent=`${Math.ceil(h)}${this.t("ui.common.secUnit")}`}else g?(this.ultRingEl.style.strokeDashoffset=(qt*.04).toFixed(1),this.ultSubEl.textContent=this.t("ui.hud.ultimateCooldown")):(this.ultRingEl.style.strokeDashoffset=(qt*(1-d/100)).toFixed(1),this.ultSubEl.textContent=f?this.t("ui.hud.ultimateReady"):`${Math.floor(d)}%`);this.ultBtnEl.disabled=!f,this.ultBtnEl.classList.toggle("ready",f),this.ultBtnEl.classList.toggle("on-cooldown",g)}}class tn{el;t;callbacks;currentOffer=null;characterId="huashan";sectColor="#e58aa5";equippedWeapons=[];equippedPassives=[];skillsData={};banishMode=!1;choosing=!1;lastSignature="";constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-lu-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}isOpen(){return this.currentOffer!==null}update(e,t,i,o,n,s){if(t&&(this.characterId=t),i&&(this.sectColor=i),o&&(this.equippedWeapons=o),n&&(this.equippedPassives=n),s&&(this.skillsData=s),!e){this.currentOffer!==null&&(this.currentOffer=null,this.banishMode=!1,this.choosing=!1,this.lastSignature="",this.el.style.display="none",this.el.innerHTML="");return}const c=`${this.equippedWeapons.map(h=>`${h.id}${h.evolved?"E":""}`).join(",")}|${this.equippedPassives.map(h=>h.id).join(",")}`,d=`${e.offerId}:${e.newLevel}:${e.queuedCount}:${e.rerollsLeft}:${e.banishesLeft}:${e.choices.map(h=>`${h.id}:${h.nextLevel}`).join(",")}:${this.banishMode?1:0}:${c}`;if(d===this.lastSignature)return;this.currentOffer?.offerId!==e.offerId&&(this.banishMode=!1,this.choosing=!1),this.currentOffer=e,this.lastSignature=d,this.el.style.display="flex",this.renderOffer(e)}buildPartnerLookup(){const e=new Map,t=new Set(this.equippedPassives.map(o=>o.id)),i=[];for(const o of this.equippedWeapons){if(o.evolved)continue;const n=this.skillsData[o.id],s=n?.evolve?.needs;if(!s)continue;const c=n.evolve?.into?this.skillsData[n.evolve.into]:void 0;if(e.has(s)||e.set(s,{weaponId:o.id,weaponName:o.name||n.name||o.id,evoName:c?.name}),!t.has(s)){const d=this.skillsData[s];i.push({passiveId:s,passiveName:d?.name??s,weaponName:o.name||n.name||o.id})}}return{byPassiveId:e,missingPartners:i}}resolvePassivePartnerMatch(e,t){if(e.kind!=="passive")return null;const i=t.get(e.skillId);if(i)return i;if(e.evolvesWeaponName)return{weaponId:e.evolvesWeaponId??"",weaponName:e.evolvesWeaponName,evoName:e.evolveResultName};const o=this.skillsData[e.skillId];if(Array.isArray(o?.evolvesWith))for(const s of o.evolvesWith){if(typeof s!="string")continue;if(this.equippedWeapons.some(d=>d.id===s&&!d.evolved)){const d=this.skillsData[s],f=d?.evolve?.into?this.skillsData[d.evolve.into]:void 0;return{weaponId:s,weaponName:d?.name??s,evoName:f?.name}}}const n=typeof o?.evolvesWeapon=="string"&&o.evolvesWeapon||typeof o?.evolveWeapon=="string"&&o.evolveWeapon||typeof o?.evolvePartner=="string"&&o.evolvePartner||"";if(n&&this.equippedWeapons.some(c=>c.id===n&&!c.evolved)){const c=this.skillsData[n],d=c?.evolve?.into?this.skillsData[c.evolve.into]:void 0;return{weaponId:n,weaponName:c?.name??n,evoName:d?.name}}return null}renderOffer(e){const t=this.t,{byPassiveId:i,missingPartners:o}=this.buildPartnerLookup(),n=this.equippedPassives.length,s=n>=4&&n<6&&o.length>0,c=e.queuedCount>0?`<span class="u1-lu-queue-pill">${r(t("ui.levelup.queueMore",{count:e.queuedCount}))}</span>`:"",d=s?`<div class="u1-lu-slot-warn" role="alert">
           ${r(t("ui.levelup.passiveSlotWarn",{used:n,missing:o.slice(0,2).map(p=>`${p.passiveName}(${p.weaponName})`).join(", ")}))}
         </div>`:"",f=e.choices.map((p,b)=>this.renderCard(p,b,e.choices.length,i,n,s)).join(""),h=de[this.characterId]??de.huashan,u=Ee(this.characterId,this.sectColor||h.color,h.secondaryColor,"avatar",h.name),g=e.rerollsLeft===0&&e.banishesLeft===0?'<div class="u1-lu-utility-hint">재추첨·제외는 수련장에서 해금</div>':"";this.el.innerHTML=`
      <div class="u1-lu-header">
        <div class="u1-lu-title-row">
          <div class="u1-lu-avatar-wrap">${u}</div>
          <div style="text-align:left">
            <div style="display:flex;align-items:center;gap:8px">
              <div class="u1-lu-title">${r(t("ui.levelup.title"))}</div>
              ${c}
            </div>
            <div class="u1-lu-sub">${r(t("ui.levelup.subtitle",{level:e.newLevel}))}</div>
          </div>
        </div>
      </div>

      ${d}
      ${this.banishMode?`<div class="u1-lu-banish-banner">${r(t("ui.levelup.banishActiveHint"))}</div>`:""}

      <div class="u1-lu-cards-row ${e.choices.length>=4?"count-4":""}">
        ${f}
      </div>

      <div class="u1-lu-utility-row">
        <button type="button" class="u1-btn u1-btn-glass u1-btn-pill" data-action="reroll" ${e.rerollsLeft<=0?"disabled":""}>
          ${_("reroll",15)}
          <span>${r(t("ui.levelup.reroll"))} ${e.rerollsLeft}</span>
          <kbd class="u1-key-cap u1-btn-keycap" aria-hidden="true">R</kbd>
        </button>
        <button type="button" class="u1-btn ${this.banishMode?"u1-btn-danger":"u1-btn-glass"} u1-btn-pill" data-action="toggle-banish" ${e.banishesLeft<=0?"disabled":""}>
          ${_("banish",15)}
          <span>${r(t("ui.levelup.banish"))} ${e.banishesLeft}</span>
        </button>
      </div>
      ${g}
    `,Xe(this.el),mt(this.el),this.bindEvents()}renderCard(e,t,i,o,n,s){const c=this.t,d=this.resolvePassivePartnerMatch(e,o),f=d!==null;let h="grade-upgrade",u=c("ui.levelup.badgeUpgrade");e.isEvolutionAwaken?(h="grade-evolve",u=c("ui.levelup.badgeAwaken")):f?(h="grade-evolve",u=c("ui.levelup.evoPartnerBadge")):e.canEvolve?(h="grade-evolve",u=c("ui.levelup.badgeEvolve")):e.kind==="sect"?(h="grade-sect",u=c("ui.levelup.badgeSect")):e.isNew&&(h="grade-new",u=e.kind==="passive"?c("ui.levelup.badgeNewPassive"):c("ui.levelup.badgeNew"));const g=["u1-lu-vcard",h];f&&g.push("is-evo-pair"),this.banishMode&&e.canBanish!==!1&&g.push("banish-mode");let p="";if(e.maxLevel>0){const R=[];for(let I=1;I<=e.maxLevel;I+=1)I<e.nextLevel?R.push('<span class="u1-lu-sdot filled"></span>'):I===e.nextLevel?R.push('<span class="u1-lu-sdot next"></span>'):R.push('<span class="u1-lu-sdot"></span>');p=`<div class="u1-lu-star-dots" aria-label="${e.nextLevel}${r(c("ui.common.starSuffix"))}">${R.join("")}</div>`}const b=(i-1)/2,L=Math.round((b-t)*110),v=t*55;let S="";if(d){const R=d.evoName?c("ui.levelup.evoPartnerLine",{weapon:d.weaponName,evo:d.evoName}):c("ui.levelup.evoPartnerLineSimple",{weapon:d.weaponName});S=`<div class="u1-lu-partner evo-pair-ribbon">${r(R)}</div>`}else e.canEvolve&&e.evolvePartnerName?S=`<div class="u1-lu-partner">${r(e.evolvePartnerName.split("→")[0]?.trim()||e.evolvePartnerName)}</div>`:e.kind==="passive"&&e.isNew&&n===5&&s&&(S=`<div class="u1-lu-partner last-slot-warn">${r(c("ui.levelup.lastPassiveSlot"))}</div>`);return`
      <button
        type="button"
        class="${g.join(" ")}"
        style="animation-delay:${v}ms;--absorb-x:${L}px"
        data-choice-id="${r(e.id)}"
        data-idx="${t}"
      >
        <kbd class="u1-key-cap u1-lu-keycap" aria-hidden="true">${t+1}</kbd>
        <span class="u1-lu-grade-tag">${r(this.banishMode&&e.canBanish!==!1?c("ui.levelup.banishCardBtn"):u)}</span>
        <div class="u1-lu-orb">${We(e.icon,44)}</div>
        <div class="u1-lu-name">${r(e.name)}</div>
        ${p}
        <div class="u1-lu-desc">${r(Qt(e.deltaText))}</div>
        ${S}
      </button>
    `}bindEvents(){const e=this.el.querySelectorAll("[data-choice-id]");e.forEach(o=>{o.addEventListener("click",()=>{if(this.choosing)return;const n=o.dataset.choiceId;if(n){if(this.banishMode){this.callbacks.onBanish(n)&&(this.banishMode=!1,this.lastSignature="");return}this.choosing=!0,e.forEach(s=>{s===o?s.classList.add("absorbing"):s.classList.add("dimmed")}),window.setTimeout(()=>{this.choosing=!1,this.callbacks.onChoose(n)},200)}})}),this.el.querySelector('[data-action="reroll"]')?.addEventListener("click",()=>{this.choosing||(this.banishMode=!1,this.callbacks.onReroll())}),this.el.querySelector('[data-action="toggle-banish"]')?.addEventListener("click",()=>{this.choosing||(this.banishMode=!this.banishMode,this.lastSignature="",this.currentOffer&&this.renderOffer(this.currentOffer))})}}class an{el;t;onClose;openState=!1;activeCharId="huashan";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,i){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeCharId=i||e.selectedCharacterId||"huashan",this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,i=this.t,o=li(t.meta),n=ci(t.characters),s=n.find(T=>T.id===this.activeCharId)??n[0],c=Ke(e,s.id,s),d=e.characterMastery[s.id]??{kills:0,survivalSec:0,runs:0,clears:0,score:0},f=it(d.score,t.meta),h=Math.max(0,o.findIndex(T=>T.id===f.id)),u=h<o.length-1?o[h+1]:null,g=i(f.nameKey)||f.fallbackName,p=u?Math.max(0,Math.min(100,Math.round((d.score-f.reqScore)/Math.max(1,u.reqScore-f.reqScore)*100))):100,b=s.color,L=At(b,.36),v=Lt(b),S=T=>t.skills[T]?.name||Yt[T]||T,R=n.map(T=>{const M=e.characterMastery[T.id],z=it(M?.score??0,t.meta),F=i(z.nameKey)||z.fallbackName,w=T.id===s.id,C=Ke(e,T.id,T);return`
          <button
            type="button"
            class="u1-mastery-sect-chip ${w?"active":""} ${C?"":"locked"}"
            data-mastery-char="${r(T.id)}"
            style="--chip-color:${r(T.color)}"
          >
            <div class="u1-mastery-chip-avatar">${Ee(T.id,T.color,T.secondaryColor,"avatar",T.name,!C)}</div>
            <div class="u1-mastery-chip-sect">${r(T.sect.replace(/파$|사$/,""))}</div>
            <div class="u1-mastery-chip-rank">${r(F)}</div>
          </button>
        `}).join(""),I=o.map((T,M)=>{const z=i(T.nameKey)||T.fallbackName;return`
          <div class="u1-rank-step ${M<=h?"reached":""} ${M===h?"current":""}">
            <span class="u1-rank-dot"></span>
            <span class="u1-rank-lbl">${r(z)}</span>
          </div>
        `}).join(""),E=o.map((T,M)=>{const z=i(T.nameKey)||T.fallbackName,F=s.masteryTraits?.[T.id],w=M===0,C=M===h,B=M<=h,H=Math.max(0,T.reqScore-d.score),J=Qt(F?.name||(w?`${s.sect} 입문`:`${z} 비전 특성`)),Y=Qt(F?.desc||(w?`시작 무공 ${S(s.startSkill)} · 절기 ${S(s.sectSkill)} · 절초 ${S(s.ultimate)}`:"문파 숙련이 쌓이면 고유 효과가 열린다.")),me=T.reqScore<=0?"기본 경지":`필요 숙련 ${W(T.reqScore)}점`,ue=C?'<span class="u1-path-pill u1-trait-now-pill">현재 위치</span>':B?`<span class="u1-path-pill cleared">${r(i("ui.mastery.traitOpen"))}</span>`:`<span class="u1-path-pill">${r(`${W(H)}점 남음`)}</span>`;return`
          <div class="u1-trait-card ${B?"unlocked":"locked"} ${C?"current":""}" data-rank-id="${r(T.id)}">
            <div class="u1-trait-head">
              <span class="u1-trait-rank-pill ${B?"unlocked":""} ${C?"current":""}">${M+1}단 · ${r(z)}</span>
              <span class="u1-trait-name">${r(J)}</span>
              ${ue}
            </div>
            <div class="u1-trait-desc">${r(Y)}</div>
            <div class="u1-trait-req">${r(me)}</div>
          </div>
        `}).join(""),N=u?`${W(d.score)} / ${W(u.reqScore)}점 · ${i(u.nameKey)||u.fallbackName}까지`:`${W(d.score)}점 · 최고 경지 달성`;this.el.innerHTML=`
      <div
        class="u1-sheet-panel u1-hub-sheet"
        style="--sect-color:${r(b)};--sect-glow:${L};--sect-contrast:${v}"
      >
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">${r(i("ui.mastery.title"))}</div>
            <div class="u1-sheet-sub">${r(i("ui.mastery.sub"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(i("ui.common.close"))}">
            ${_("close",18)}
          </button>
        </div>

        <div class="u1-mastery-strip">${R}</div>

        <div class="u1-sheet-body">
          <section class="u1-mastery-hero-card">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="width:54px;height:54px;flex-shrink:0">
                ${Ee(s.id,s.color,s.secondaryColor,"avatar",s.name,!c)}
              </div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;gap:7px">
                  <span style="font-size:18px;font-weight:800;color:#fff">${r(s.sect)} ${r(s.name)}</span>
                  <span class="u1-path-pill cleared">${r(g)}</span>
                </div>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px">
                  출전 ${W(d.runs)}회 · 수호 ${W(d.clears)}회 · 처치 ${W(d.kills)} · 누적 ${ze(d.survivalSec)}
                </div>
              </div>
            </div>

            <div class="u1-rank-ladder">${I}</div>

            <div class="u1-unlock-row" style="margin-top:6px">
              <div class="u1-unlock-row-head">
                <span>${r(N)}</span>
                <span class="u1-unlock-meta">${p}%</span>
              </div>
              <div class="u1-unlock-track">
                <div class="u1-unlock-fill" style="width:${p}%"></div>
              </div>
            </div>
          </section>

          <div class="u1-section-label">${r(i("ui.mastery.traitsTitle"))} (${o.length}단)</div>
          <div class="u1-trait-list">${E}</div>
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(i("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,Xe(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(T=>{T.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-mastery-char]").forEach(T=>{T.addEventListener("click",()=>{const M=T.dataset.masteryChar;M&&M!==this.activeCharId&&(this.activeCharId=M,this.render())})})}}const sn=4e3;class nn{el;t;callbacks;activeTip=null;leftHandMode=!1;keyboardMode=!0;autoHideTimer=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-coach-layer",this.el.style.display="none"}setLeftHandMode(e){this.leftHandMode=e,this.activeTip&&this.render(this.activeTip)}setKeyboardMode(e){this.keyboardMode!==e&&(this.keyboardMode=e,this.activeTip&&this.render(this.activeTip))}getActiveTip(){return this.activeTip}maybeShow(e,t){return t.dismissedAll||t.seenTips.includes(e)||this.activeTip===e?!1:(this.clearTimer(),this.activeTip=e,this.el.style.display="block",this.render(e),this.autoHideTimer=window.setTimeout(()=>{const i=this.activeTip;this.hide(),i&&this.callbacks.onDismissTip(i)},sn),!0)}dismissIfActive(e,t=!1){this.activeTip===e&&(this.hide(),t&&this.callbacks.onDismissTip(e))}hide(){this.clearTimer(),this.activeTip&&(this.activeTip=null,this.el.style.display="none",this.el.innerHTML="")}clearTimer(){this.autoHideTimer!==null&&(window.clearTimeout(this.autoHideTimer),this.autoHideTimer=null)}render(e){const t=this.t,i=this.leftHandMode?"beside-left":"beside-right";let o=t("ui.tip.dash.short"),n=`${i} tip-dash`;e==="ultimate"?(o=this.keyboardMode?t("ui.tip.ultimate.kbd"):t("ui.tip.ultimate.touch"),n=`${i} tip-ultimate`):e==="chest"?(o=t("ui.tip.chest.short"),n="pos-bottom-edge tip-chest"):e==="levelUp"&&(o=t("ui.tip.levelUp.short"),n="pos-levelup-mini tip-levelUp"),this.el.innerHTML=`
      <div class="u1-coach-mini ${n}" role="status" aria-live="polite" data-tip-id="${e}">
        <span class="u1-coach-mini-text">${r(o)}</span>
        <button type="button" class="u1-coach-mini-close" data-action="ok" aria-label="${r(t("ui.common.close"))}">✕</button>
      </div>
    `,this.el.querySelector('[data-action="ok"]')?.addEventListener("click",()=>{const s=this.activeTip;this.hide(),s&&this.callbacks.onDismissTip(s)})}}function Ra(a){const t=[{label:a("ui.controls.move"),keys:"WASD / 방향키"},{label:a("ui.controls.dash"),keys:"Space"},{label:a("ui.controls.ultimate"),keys:"E"},{label:a("ui.controls.cards"),keys:"1 · 2 · 3"},{label:a("ui.controls.pause"),keys:"Esc / P"}].map(i=>`
        <div class="u1-ctrl-item">
          <span class="u1-ctrl-label">${r(i.label)}</span>
          <kbd class="u1-ctrl-kbd">${r(i.keys)}</kbd>
        </div>
      `).join("");return`
    <div class="u1-section-label">${r(a("ui.controls.heading"))}</div>
    <div class="u1-controls-table" role="region" aria-label="${r(a("ui.controls.heading"))}">
      ${t}
    </div>
  `}class on{el;t;callbacks;open=!1;confirmAbandon=!1;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}show(e,t){this.open||(this.open=!0,this.confirmAbandon=!1,this.el.style.display="flex",this.render(e,t))}hide(){this.open&&(this.open=!1,this.confirmAbandon=!1,this.el.style.display="none",this.el.innerHTML="")}renderEvoGuide(e,t){const i=this.t,o=new Set(e.passives.map(s=>s.id)),n=[];for(const s of e.weapons){if(s.evolved){n.push(`
          <div class="u1-evo-row awakened">
            <span class="u1-evo-pair">${r(s.name)}</span>
            <span class="u1-path-pill cleared">${r(i("ui.pause.evoAwakened"))}</span>
          </div>
        `);continue}const c=t[s.id];if(!c?.evolve)continue;const d=c.evolve.needs,f=c.evolve.into,h=t[d]?.name??d,u=t[f]?.name??f,g=o.has(d);n.push(`
        <div class="u1-evo-row ${g?"ready":""}">
          <span class="u1-evo-pair">${r(s.name)} + ${r(h)} → <strong>${r(u)}</strong></span>
          <span class="u1-path-pill ${g?"cleared":""}">${r(g?i("ui.pause.evoReady"):i("ui.pause.evoMissing",{partner:h}))}</span>
        </div>
      `)}return n.length===0?"":`
      <div class="u1-section-label">${r(i("ui.pause.evoGuideTitle"))}</div>
      <div class="u1-evo-list">${n.join("")}</div>
    `}render(e,t){const i=this.t;let o="";for(let u=0;u<Ni;u+=1){const g=e.weapons[u];if(!g)o+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${r(i("ui.pause.emptySlot"))}</div></div>`;else{const p=g.evolved?`${i("ui.levelup.badgeAwaken")}${g.totalDamage?` · ${Vt(g.totalDamage)}`:""}`:`${g.level}${i("ui.common.starSuffix")}${g.totalDamage?` · ${Vt(g.totalDamage)}`:""}`;o+=`
          <div class="u1-equip-chip">
            <div class="u1-equip-icon">${We(g.icon,28)}</div>
            <div style="min-width:0">
              <div class="u1-equip-name">${r(g.name)}</div>
              <div class="u1-equip-meta">${r(p)}</div>
            </div>
          </div>
        `}}let n="";for(let u=0;u<Pi;u+=1){const g=e.passives[u];g?n+=`
          <div class="u1-equip-chip">
            <div class="u1-equip-icon passive">${We(g.icon,28)}</div>
            <div style="min-width:0">
              <div class="u1-equip-name">${r(g.name)}</div>
              <div class="u1-equip-meta">${g.level}${r(i("ui.common.starSuffix"))}${g.summary?` · ${r(g.summary)}`:""}</div>
            </div>
          </div>
        `:n+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${r(i("ui.pause.emptySlot"))}</div></div>`}const s=e.stats,c=`
      <div class="u1-stat-pills">
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statMight"))}</div>
          <div class="u1-stat-pill-v">${Math.round((s?.might??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statCooldown"))}</div>
          <div class="u1-stat-pill-v">${Math.round((s?.cooldown??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statArea"))}</div>
          <div class="u1-stat-pill-v">${Math.round((s?.area??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statMove"))}</div>
          <div class="u1-stat-pill-v">${(s?.moveSpeed??3.2).toFixed(1)}</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statCrit"))}</div>
          <div class="u1-stat-pill-v">${Math.round((s?.critChance??.05)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statArmor"))}</div>
          <div class="u1-stat-pill-v">${Math.round(s?.armor??0)}</div>
        </div>
      </div>
    `,d=de[e.characterId]??de.huashan,f=Ee(e.characterId,e.sectColor||d.color,d.secondaryColor,"avatar",d.name),h=this.renderEvoGuide(e,t);this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <div class="u1-sheet-avatar-wrap">${f}</div>
            <div style="min-width:0">
              <div class="u1-sheet-title">${r(i("ui.pause.title"))}</div>
              <div class="u1-sheet-sub">${ze(e.elapsedSec)} · ${r(i("ui.common.levelPrefix"))} ${e.level} · ${r(i("ui.hud.kills"))} ${W(e.kills)}</div>
            </div>
          </div>
          <span class="u1-silver-chip">${_("silver",14)} ${W(e.silver)}</span>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-section-label">${r(i("ui.pause.equippedWeapons"))} (${e.weapons.length}/${Ni})</div>
          <div class="u1-equip-grid">${o}</div>

          <div class="u1-section-label">${r(i("ui.pause.equippedPassives"))} (${e.passives.length}/${Pi})</div>
          <div class="u1-equip-grid">${n}</div>

          ${h}

          ${c}

          ${Ra(i)}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-cta" data-action="resume">
            ${_("play",18)}
            <span>${r(i("ui.pause.resume"))}</span>
          </button>
          <div class="u1-sheet-foot-row">
            <button type="button" class="u1-btn u1-btn-glass" data-action="settings">
              ${_("settings",17)}
              <span>${r(i("ui.pause.settings"))}</span>
            </button>
            <button type="button" class="u1-btn ${this.confirmAbandon?"u1-btn-danger":"u1-btn-glass"}" data-action="abandon">
              <span>${r(this.confirmAbandon?i("ui.pause.abandonConfirm"):i("ui.pause.abandon"))}</span>
            </button>
          </div>
        </div>
      </div>
    `,Xe(this.el),mt(this.el),this.el.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.callbacks.onResume()),this.el.querySelector('[data-action="settings"]')?.addEventListener("click",()=>this.callbacks.onOpenSettings()),this.el.querySelector('[data-action="abandon"]')?.addEventListener("click",()=>{this.confirmAbandon?this.callbacks.onAbandon():(this.confirmAbandon=!0,this.render(e,t))})}}const Ba="gupa_pwa_hint_dismissed_v1",rn="구파일방: 혈월의 밤 — 무협 생존 액션",sa="구파일방: 혈월의 밤",xi="붉은 달 아래 열 문파의 산문을 지켜 내는 무협 생존 액션. 해가 뜰 때까지만 버텨라.",na="./assets/pwa/og-image.png";let ft=null,oa=!1;const Ci=new Set;function ni(a,e){typeof document>"u"||document.head.querySelector(a)||document.head.appendChild(e())}function ge(a,e,t){if(typeof document>"u")return;let i=document.head.querySelector(`meta[${a}="${e}"]`);i||(i=document.createElement("meta"),i.setAttribute(a,e),document.head.appendChild(i)),i.content=t}function ln(){if(typeof document>"u"||oa)return;oa=!0,document.title=rn;const a=document.head.querySelector('link[rel="icon"]');if(a)a.type="image/png",a.sizes.value="32x32",a.href="./assets/pwa/favicon-32.png";else{const e=document.createElement("link");e.rel="icon",e.type="image/png",e.setAttribute("sizes","32x32"),e.href="./assets/pwa/favicon-32.png",document.head.appendChild(e)}ni('link[rel="icon"][sizes="64x64"]',()=>{const e=document.createElement("link");return e.rel="icon",e.type="image/png",e.setAttribute("sizes","64x64"),e.href="./assets/pwa/favicon-64.png",e}),ge("name","description",xi),ge("property","og:type","website"),ge("property","og:locale","ko_KR"),ge("property","og:title",sa),ge("property","og:description",xi),ge("property","og:image",na),ge("property","og:image:width","1200"),ge("property","og:image:height","630"),ge("name","twitter:card","summary_large_image"),ge("name","twitter:title",sa),ge("name","twitter:description",xi),ge("name","twitter:image",na),ni('link[rel="manifest"]',()=>{const e=document.createElement("link");return e.rel="manifest",e.href="./manifest.webmanifest",e}),ge("name","theme-color","#0a0e1b"),ge("name","apple-mobile-web-app-capable","yes"),ge("name","apple-mobile-web-app-status-bar-style","black-translucent"),ge("name","mobile-web-app-capable","yes"),ge("name","apple-mobile-web-app-title","구파일방"),ni('link[rel="apple-touch-icon"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-icon",e.href="./assets/pwa/apple-touch-icon.png",e}),ni('link[rel="apple-touch-startup-image"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-startup-image",e.href="./assets/pwa/splash-portrait.png",e}),window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),ft=e,Ci.forEach(t=>t())}),window.addEventListener("appinstalled",()=>{ft=null,Li(),Ci.forEach(e=>e())})}function Da(){if(typeof window>"u")return!1;try{return window.matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches?!0:!!navigator.standalone}catch{return!1}}function cn(){try{return sessionStorage.getItem(Ba)==="1"}catch{return!1}}function Li(){try{sessionStorage.setItem(Ba,"1")}catch{}}function Ai(){return ft!==null}async function _a(){if(!ft)return"unavailable";try{await ft.prompt();const a=await ft.userChoice;return ft=null,Ci.forEach(e=>e()),a.outcome}catch{return"unavailable"}}function dn(){return typeof document<"u"&&!!document.fullscreenElement}async function un(){if(typeof document>"u")return!1;try{if(document.fullscreenElement)return await document.exitFullscreen(),!1;const a=document.documentElement;if(a.requestFullscreen){await a.requestFullscreen();try{const e=screen.orientation;e&&typeof e.lock=="function"&&await e.lock("portrait")}catch{}return!0}}catch{}return!1}class pn{el;t;callbacks;isOpen=!1;activeTab="history";codexCat="weapons";achieveCat="all";lastSave=null;lastData=null;achievements=$s();constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="41",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.callbacks.onClose()})}open(e,t,i="history"){this.isOpen=!0,this.activeTab=i,this.lastSave=e,this.lastData=t,this.el.style.display="flex",this.render(),this.achievements.length===0&&Qi().then(o=>{this.achievements=o,this.isOpen&&this.activeTab==="achievements"&&this.render()})}isOpenModal(){return this.isOpen}close(){this.isOpen&&(this.isOpen=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,i=this.t,o=[["history",i("ui.records.tabHistory")],["codex",i("ui.records.tabCodex")],["achievements",i("ui.records.tabAchieve")],["daily",i("ui.records.tabDaily")]].map(([s,c])=>`<button type="button" class="u1-seg-pill-btn ${this.activeTab===s?"active":""}" data-hub-tab="${s}">${r(c)}</button>`).join("");let n="";this.activeTab==="history"?n=this.renderHistoryBody(e,t):this.activeTab==="codex"?n=this.renderCodexBody(e,t):this.activeTab==="achievements"?n=this.renderAchievementsBody(e,t):n=this.renderDailyBody(e,t),this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${r(i("ui.records.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(i("ui.common.close"))}">
            ${_("close",18)}
          </button>
        </div>

        <div class="u1-seg-pill u1-seg-4" style="margin:0 16px 10px">${o}</div>

        <div class="u1-sheet-body">${n}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(i("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,Xe(this.el),mt(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(s=>{s.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-hub-tab]").forEach(s=>{s.addEventListener("click",()=>{this.activeTab=s.dataset.hubTab,this.activeTab==="achievements"&&this.achievements.length===0&&Qi().then(c=>{this.achievements=c,this.isOpen&&this.render()}),this.render()})}),this.el.querySelectorAll("[data-codex-cat]").forEach(s=>{s.addEventListener("click",()=>{this.codexCat=s.dataset.codexCat,this.render()})}),this.el.querySelectorAll("[data-ach-cat]").forEach(s=>{s.addEventListener("click",()=>{this.achieveCat=s.dataset.achCat||"all",this.render()})}),this.el.querySelectorAll("[data-claim-ach]").forEach(s=>{s.addEventListener("click",()=>{const c=s.dataset.claimAch,d=this.achievements.find(h=>h.id===c);if(!d)return;const f=this.callbacks.onClaimAchievement(d);f&&(this.lastSave=f,this.render())})}),this.el.querySelector('[data-action="start-daily"]')?.addEventListener("click",()=>{const s=Kt();this.close(),this.callbacks.onStartDaily(s)}),this.el.querySelector('[data-action="empty-play"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onQuickPlay?.()}),this.el.querySelector('[data-action="open-mastery"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onOpenMastery?.()})}renderHistoryBody(e,t){const i=this.t,o=e.stats.bestSurvivalSec>0?ze(e.stats.bestSurvivalSec):"--:--",n=Math.max(0,...Object.values(e.characterMastery).map(d=>d.score)),s=it(n,t.meta),c=e.bestRecords.length===0?`
          <div class="u1-empty-card">
            <div class="u1-empty-ico">${_("moon",26)}</div>
            <div class="u1-empty-title">${r(i("ui.records.emptyTitle"))}</div>
            <div class="u1-empty-sub">${r(i("ui.records.emptySub"))}</div>
            ${this.callbacks.onQuickPlay?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="margin-top:6px" data-action="empty-play">
                     ${_("play",15)}
                     <span>${r(i("ui.records.emptyCta"))}</span>
                   </button>`:""}
          </div>
        `:e.bestRecords.slice(0,10).map(d=>{const f=t.characters[d.characterId]??de[d.characterId],h=f?`${f.sect} ${f.name}`:d.characterId,u=Qe(d.stageId),g=d.isDaily?" · 일일":"";return`
                <div class="u1-setting-row">
                  <div style="min-width:0">
                    <div class="u1-setting-name">${r(h)} · ${r(u)}${g}</div>
                    <div class="u1-setting-desc">${ze(d.elapsedSec)} · ${r(i("ui.hud.kills"))} ${W(d.kills)} · ${r(i("ui.common.levelPrefix"))} ${d.level}</div>
                  </div>
                  <span class="u1-path-pill ${d.victory?"cleared":""}">${r(d.victory?i("ui.records.victory"):i("ui.records.defeat"))}</span>
                </div>
              `}).join("");return`
      <div class="u1-result-metrics">
        <div class="u1-metric-card">
          <span class="u1-metric-k">${r(i("ui.records.bestSurvival"))}</span>
          <span class="u1-metric-v">${o}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${r(i("ui.records.totalKills"))}</span>
          <span class="u1-metric-v">${W(e.stats.totalKills)}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${r(i("ui.records.totalClears"))}</span>
          <span class="u1-metric-v">${W(e.stats.totalClears)} / ${W(e.stats.totalRuns)}</span>
        </div>
        <button type="button" class="u1-metric-card u1-metric-btn" data-action="open-mastery">
          <span class="u1-metric-k">${r(i("ui.charSelect.mastery"))} · 보기 ›</span>
          <span class="u1-metric-v">${r(i(s.nameKey)||s.fallbackName)}</span>
        </button>
      </div>

      <div class="u1-section-label">${r(i("ui.records.recentRuns"))}</div>
      ${c}
    `}renderCodexBody(e,t){const i=this.t,o=[["weapons",i("ui.codex.weapons")],["passives",i("ui.codex.passives")],["evolutions",i("ui.codex.evolutions")],["enemies",i("ui.codex.enemies")]].map(([d,f])=>`<button type="button" class="u1-codex-pill ${this.codexCat===d?"active":""}" data-codex-cat="${d}">${r(f)}</button>`).join("");let n="",s=0,c=0;if(this.codexCat==="enemies"){const d=Object.entries(t.enemies);c=d.length,n=d.map(([f,h])=>{const u=e.discoveredEnemies.includes(f);u&&(s+=1);const g=h.tier==="boss"?"마두":h.tier==="elite"?"정예":"무리";return u?`
            <div class="u1-codex-card">
              <div class="u1-equip-icon" style="${h.tier==="boss"?"background:rgba(224,71,66,0.22);color:#ff9b95":""}">${_("skull",16)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${r(h.name)}</span>
                  <span class="u1-path-pill">${g}</span>
                </div>
                <div class="u1-equip-meta">체력 ${W(h.hp)} · 공격 ${h.damage} · 이동 ${h.speed}</div>
              </div>
            </div>
          `:`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${_("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${g}</span>
                  </div>
                  <div class="u1-equip-meta">${r(i("ui.codex.unknownEnemy"))}</div>
                </div>
              </div>
            `}).join("")}else{const d=this.codexCat==="weapons"?"weapon":this.codexCat==="passives"?"passive":"evolution",f=Object.entries(t.skills).filter(([,h])=>h.kind===d);c=f.length,n=f.map(([h,u])=>{const g=d==="evolution"&&e.discoveredEvolutions.includes(h)||e.discoveredSkills.includes(h);g&&(s+=1);const p=u.owner?t.characters[u.owner]?.sect??de[u.owner]?.sect??"":"공용";if(!g){const L=i(d==="evolution"?"ui.codex.unknownEvo":"ui.codex.unknownSkill");return`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${_("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${r(p)}</span>
                  </div>
                  <div class="u1-equip-meta">${r(L)}</div>
                </div>
              </div>
            `}const b=u.evolve&&t.skills[u.evolve.into]?`오의: ${t.skills[u.evolve.into].name}`:u.desc||(u.maxLevel?`최대 ${u.maxLevel}성`:"");return`
            <div class="u1-codex-card">
              <div class="u1-equip-icon ${d==="passive"?"passive":""}">${We(u.icon||h,28)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${r(u.name)}</span>
                  <span class="u1-path-pill">${r(p)}</span>
                </div>
                <div class="u1-equip-meta">${r(b)}</div>
              </div>
            </div>
          `}).join("")}return`
      <div class="u1-codex-cats">${o}</div>
      <div class="u1-section-label">${r(i("ui.codex.foundLabel",{found:s,total:c}))}</div>
      <div class="u1-codex-list">${n}</div>
    `}renderAchievementsBody(e,t){const i=this.t,o=this.achievements.map(h=>Ms(h,e,t.meta)),n=o.filter(h=>h.completed).length,s=Ss.map(h=>`<button type="button" class="u1-codex-pill ${this.achieveCat===h.id?"active":""}" data-ach-cat="${h.id}">${r(h.label)}</button>`).join(""),d=[...this.achieveCat==="all"?o:o.filter(h=>h.def.category===this.achieveCat)].sort((h,u)=>{const g=h.completed&&!h.claimed?0:h.completed?2:1,p=u.completed&&!u.claimed?0:u.completed?2:1;return g-p}),f=d.length===0?'<div class="u1-setting-row" style="justify-content:center;color:var(--text-secondary)">업적 데이터를 불러오는 중...</div>':d.map(h=>{const u=Math.round(h.current/Math.max(1,h.target)*100),g=h.def.reward.type==="gold"&&h.def.reward.amount?`+${W(h.def.reward.amount)}${i("ui.common.silverUnit")}`:h.def.reward.type==="unlockCharacter"&&h.def.reward.id?`${t.characters[h.def.reward.id]?.sect??h.def.reward.id} 해금`:"";let p=`<span class="u1-path-pill">${W(h.current)}/${W(h.target)}</span>`;return h.completed&&!h.claimed?p=`<button type="button" class="u1-claim-btn" data-claim-ach="${r(h.def.id)}">${r(i("ui.achieve.claimBtn"))} ${r(g)}</button>`:h.claimed&&(p=`<span class="u1-path-pill cleared">${r(i("ui.achieve.claimed"))}</span>`),`
                <div class="u1-ach-card ${h.completed?"done":""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                    <div style="min-width:0;flex:1">
                      <div class="u1-setting-name">${r(h.def.name)}</div>
                      <div class="u1-setting-desc">${r(h.def.desc)}${g&&!h.completed?` · 보상 ${r(g)}`:""}</div>
                    </div>
                    ${p}
                  </div>
                  <div class="u1-dmg-track" style="margin-top:8px">
                    <div class="u1-dmg-fill" style="width:${u}%;${h.completed?"background:var(--accent-jade)":""}"></div>
                  </div>
                </div>
              `}).join("");return`
      <div class="u1-codex-cats">${s}</div>
      <div class="u1-section-label">${r(i("ui.achieve.progress",{done:n,total:o.length}))}</div>
      <div class="u1-codex-list">${f}</div>
    `}renderDailyBody(e,t){const i=this.t,o=Kt(),n=t.characters[o.characterId]??de[o.characterId]??de.huashan,s=Qe(o.stageId),c=e.dailyRecords[o.dateKey],d=Ee(o.characterId,n.color,n.secondaryColor,"avatar",n.name),f=c?`${ze(c.bestTimeSec)} · ${i("ui.hud.kills")} ${W(c.bestKills)} (${c.attempts}회 도전)`:i("ui.daily.notTried");return`
      <div class="u1-daily-hero-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
          <span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${r(o.dateKey)}</span>
          <span class="u1-path-pill">${r(i("ui.daily.seedLabel"))} #${o.seed}</span>
        </div>

        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <div style="width:52px;height:52px;flex-shrink:0">${d}</div>
          <div style="min-width:0">
            <div style="font-size:17px;font-weight:800;color:#fff">${r(s)}</div>
            <div style="font-size:12px;font-weight:600;color:var(--text-secondary)">${r(n.sect)} ${r(n.name)} · 은자 보상 +${o.silverBonusPct}%</div>
          </div>
          ${c?.cleared?`<span class="u1-path-pill cleared">${r(i("ui.daily.clearedTag"))}</span>`:""}
        </div>

        <div class="u1-daily-rule-box">
          <div style="font-size:11px;font-weight:700;color:var(--accent-silver)">${r(i("ui.daily.ruleLabel"))}</div>
          <div style="font-size:15px;font-weight:800;color:#fff;margin-top:2px">${r(o.ruleTitle)}</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;line-height:1.4">${r(o.ruleDesc)}</div>
        </div>

        <div class="u1-setting-row" style="margin-top:10px;margin-bottom:12px">
          <span class="u1-setting-desc" style="margin:0">${r(i("ui.daily.bestToday"))}</span>
          <span class="u1-setting-name" style="font-size:13px">${r(f)}</span>
        </div>

        <button type="button" class="u1-btn u1-btn-cta" style="width:100%" data-action="start-daily">
          ${_("play",18)}
          <span>${r(i("ui.daily.startBtn"))}</span>
        </button>
      </div>
    `}}function hn(a,e,t){const i=v=>{const S=v.stats.maxHp??100,R=Math.max(.5,v.stats.damageTakenMult??1),I=v.stats.armor??0,E=v.stats.regen??0,N=v.stats.stillDamagePenalty??0;return S/R+I*16+E*38-N*35},o=v=>{const S=t[v.startSkill],R=Number(S?.base?.damage??12),I=Math.max(.2,Number(S?.base?.cooldown??1)),E=Math.max(1,Number(S?.base?.count??1)),N=R*E/I,T=v.stats.critChance??.05,M=1/Math.max(.5,v.stats.cooldown??1),z=v.stats.might??1,F=v.stats.eliteDamageMult??1,w=v.stats.summonDurationMult??1;return N*z*M*(1+T*.9)*(.7+.3*F)*(.8+.2*w)},n=v=>v.stats.moveSpeed??3.2,s=(v,S,R,I,E)=>{if(R<=S+.001)return Math.round((I+E)/2);const N=Math.max(0,Math.min(1,(v-S)/(R-S)));return Math.round(I+N*(E-I))},c=e.map(i),d=e.map(o),f=e.map(n),h=Math.min(70,...c),u=Math.max(162,...c),g=Math.min(...d),p=Math.max(...d),b=Math.min(2.9,...f),L=Math.max(3.6,...f);return{attack:s(o(a),g,p,42,96),survive:s(i(a),h,u,24,96),mobility:s(n(a),b,L,40,96)}}function fn(a,e,t,i,o,n,s){const c=ci(t.characters),d=Math.max(0,c.findIndex(w=>w.id===i)),f=c[d]??c[0],h=Ke(e,f.id,f),u=ct()?c.length:c.filter(w=>Ke(e,w.id,w)).length,g=e.characterMastery[f.id],p=it(g?.score??0,t.meta),b=n(p.nameKey)||p.fallbackName,L=w=>t.skills[w]?.name||Yt[w]||w,v=hn(f,c,t.skills),S=Math.round(f.stats.maxHp??100),R=f.unlock.type==="default"?n("ui.charSelect.unlockDefault"):f.unlock.type==="clearStage"&&f.unlock.stage?n("ui.charSelect.unlockStage",{stage:Qe(f.unlock.stage)}):n("ui.common.locked"),I=f.color,E=At(I,.42),N=Lt(I),T=o>0?"slide-from-right":o<0?"slide-from-left":"",M=c.map((w,C)=>{const B=C===d,H=Ke(e,w.id,w);return`<button type="button" class="u1-dot-btn ${B?"active":""} ${H?"":"locked"}" data-char-id="${r(w.id)}" aria-label="${r(w.sect)}"></button>`}).join("");a.innerHTML=`
    <div
      class="u1-screen u1-char-fullbleed-screen"
      style="--sect-color:${r(I)};--sect-glow:${E};--sect-contrast:${N}"
    >
      <!-- Full-bleed top ~62% hero portrait with seamless dark fade into info card -->
      <div class="u1-char-hero-layer ${T}" data-ref="swipeZone">
        ${Ee(f.id,I,f.secondaryColor,"fullbleed",`${f.sect} ${f.name}`,!h)}
        <div class="u1-char-hero-sect-wash"></div>
        <div class="u1-char-hero-fade"></div>
        ${h?"":`
              <div class="u1-char-silhouette-badge">
                <div class="u1-char-lock-circle">${_("lock",26)}</div>
                <div class="u1-char-lock-caption">${r(R)}</div>
              </div>
            `}
      </div>

      <!-- Floating Top Navigation (QA-020: single-line title, no '1 / 10' overlapping portrait head!) -->
      <header class="u1-topbar u1-char-topbar">
        <button type="button" class="u1-icon-circle-btn u1-char-top-btn" data-action="back" aria-label="${r(n("ui.common.back"))}">
          ${_("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(n("ui.charSelect.heading"))}</div>
        </div>
        <span class="u1-silver-chip u1-char-top-btn">해금 ${u}/${c.length}</span>
      </header>

      <!-- Inset Swipe Chevrons (always inside viewport bounds, zero right clipping!) -->
      <button type="button" class="u1-swipe-arrow prev" data-action="prev" aria-label="이전 문파">
        ${_("chevronLeft",22)}
      </button>
      <button type="button" class="u1-swipe-arrow next" data-action="next" aria-label="다음 문파">
        ${_("chevronRight",22)}
      </button>

      <!-- Lower Anchored Info Card + Dots + Always-Visible CTA -->
      <div class="u1-char-lower-stack" data-ref="swipeLower">
        <section class="u1-char-info-sheet ${T}">
          <div class="u1-char-head-row">
            <div style="min-width:0;flex:1 1 auto">
              <div class="u1-char-sect-big">${r(f.sect)}</div>
              <div class="u1-char-subname">${r(f.title??"")} ${r(f.name)} · ${r(f.weaponName??"")} · 체력 ${S}</div>
            </div>
            <div class="u1-char-meta-right">
              <button type="button" class="u1-rank-pill u1-rank-pill-btn" data-action="mastery" aria-label="문파 경지 보기">
                ${r(b)} · 경지 ›
              </button>
              <span class="u1-diff-stars" aria-label="${r(n("ui.charSelect.difficulty"))}">${$i(f.difficulty??1,3)}</span>
            </div>
          </div>

          <div class="u1-char-playstyle-line">${r(f.playstyle??"")}</div>

          <div class="u1-stat-bars">
            <div class="u1-stat-bar-row">
              <span>${r(n("ui.charSelect.statAttack"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill" style="width:${v.attack}%"></div></div>
              <span class="u1-stat-bar-val">${v.attack}</span>
            </div>
            <div class="u1-stat-bar-row">
              <span>${r(n("ui.charSelect.statSurvive"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill" style="width:${v.survive}%"></div></div>
              <span class="u1-stat-bar-val">${v.survive}</span>
            </div>
            <div class="u1-stat-bar-row">
              <span>${r(n("ui.charSelect.statMobility"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill" style="width:${v.mobility}%"></div></div>
              <span class="u1-stat-bar-val">${v.mobility}</span>
            </div>
          </div>

          <div class="u1-kit-inline">
            <span class="u1-kit-chip">${r(n("ui.charSelect.startSkill"))}<strong>${r(L(f.startSkill))}</strong></span>
            <span class="u1-kit-chip">${r(n("ui.charSelect.sectSkill"))}<strong>${r(L(f.sectSkill))}</strong></span>
            <span class="u1-kit-chip">${r(n("ui.charSelect.ultimate"))}<strong>${r(L(f.ultimate))}</strong></span>
          </div>
        </section>

        <div class="u1-dots-row" role="tablist" aria-label="문파 목록">
          ${M}
          <span class="u1-dots-index" aria-live="polite">${d+1}/${c.length}</span>
        </div>

        <footer class="u1-char-cta-bar">
          <button
            type="button"
            class="u1-btn u1-btn-glass u1-char-stage-btn"
            data-action="stage-pick"
            ${h?"":"disabled"}
          >
            <span class="u1-char-stage-label">${r(Qe(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
            <span class="u1-char-stage-sub">${r(n(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
          </button>
          <button
            type="button"
            class="u1-btn u1-btn-sect u1-grow"
            data-action="confirm"
            ${h?"":"disabled"}
          >
            ${h?_("play",18):_("lock",16)}
            <span>${r(n(h?"ui.charSelect.nextCompanion":"ui.charSelect.lockedBtn"))}</span>
          </button>
        </footer>
      </div>
    </div>
  `,Xe(a);const z=w=>{const C=(d+w+c.length)%c.length;s.onSelectCharacter(c[C].id,w)};a.querySelector('[data-action="prev"]')?.addEventListener("click",()=>z(-1)),a.querySelector('[data-action="next"]')?.addEventListener("click",()=>z(1)),a.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack),a.querySelector('[data-action="mastery"]')?.addEventListener("click",()=>{s.onOpenMastery(f.id)}),a.querySelector('[data-action="stage-pick"]')?.addEventListener("click",()=>{h&&s.onConfirm(f.id)}),a.querySelector('[data-action="confirm"]')?.addEventListener("click",()=>{h&&s.onQuickStart(f.id)}),a.querySelectorAll("[data-char-id]").forEach(w=>{w.addEventListener("click",()=>{const C=w.dataset.charId;if(!C||C===f.id)return;const H=c.findIndex(J=>J.id===C)>=d?1:-1;s.onSelectCharacter(C,H)})});const F=w=>{if(!w)return;let C=null;w.addEventListener("pointerdown",B=>{B.target?.closest("button")||(C=B.clientX)}),w.addEventListener("pointerup",B=>{if(C===null)return;const H=B.clientX-C;C=null,Math.abs(H)>=40&&z(H<0?1:-1)})};F(a.querySelector('[data-ref="swipeZone"]')),F(a.querySelector('[data-ref="swipeLower"]'))}function gn(a,e,t,i,o){const n=i.characters[a.characterId]??de[a.characterId]??de.huashan,s=gt.find(E=>E.id===a.stageId)??gt[0],c=s.durationSec||720,d=[];if(e&&e.newlyUnlockedStages.length>0){const E=e.newlyUnlockedStages.map(N=>Qe(N)).join(", ");d.push(`${E} 해금`)}if(e&&e.newlyUnlockedCharacters.length>0){const E=e.newlyUnlockedCharacters.map(N=>i.characters[N]?.sect??de[N]?.sect??N).join(", ");d.push(`새 문파 ${E}`)}if(e&&e.rankedUp){const E=o(`meta.rank.${e.newRankId}`),N=n.masteryTraits?.[e.newRankId];d.push(N?.name?`${E} 돌파 (${N.name})`:`${E} 경지 돌파`)}e&&e.newlyUnlockedCostume2.length>0&&d.push("문파 복장 2번"),a.victory&&d.length===0&&d.push(`${s.order}장 수호 완료`),e?.isNewBestTime&&d.length===0&&d.push(`최고 생존 ${ze(a.elapsedSec)}`);const f=Ct(i.meta),h=[];let u=null;for(const E of f){const N=bt(t,E.id),T=Xt(E,N);if(T!==null)if(t.silver>=T)h.push({name:E.name,cost:T});else{const M=T-t.silver;(!u||M<u.diff)&&(u={name:E.name,diff:M})}}h.sort((E,N)=>E.cost-N.cost);let g="";if(h.length>0){const E=h[0],N=h.length===1?`${E.name} 강화 가능 (보유 ${W(t.silver)}냥)`:`${E.name} 등 ${h.length}종 강화 가능 (보유 ${W(t.silver)}냥)`;g=`
      <button type="button" class="u1-next-row actionable" data-action="training">
        <span class="u1-next-badge ready">${r(o("ui.result.nextTrainReady"))}</span>
        <span class="u1-next-text">${r(N)}</span>
        <span class="u1-next-cta">${r(o("ui.result.goTrainingShort"))}</span>
      </button>
    `}else u&&(g=`
      <div class="u1-next-row">
        <span class="u1-next-badge muted">${r(o("ui.result.nextTrainWait"))}</span>
        <span class="u1-next-text">${r(`${u.name}까지 ${W(u.diff)}냥 남음`)}</span>
      </div>
    `);let p="";const b=t.clearedStages[a.stageId],L=Sa[a.stageId],v=L?i.characters[L]?.sect??de[L]?.sect??"":"",S=s.order<11?s.order+1:null;if(!a.victory&&!b?.cleared){const E=Math.max(0,c-a.elapsedSec),N=Math.max(1,Math.ceil(E/60)),T=S?v?`${S}장·${v} 해금`:`${S}장 해금`:`${s.order}장 수호 완료`;E<=60?p=`${s.bossName} 격파 시 ${T}`:p=`${T}까지 생존 약 ${N}분 더 버티기`}else{const E=S?gt.find(Y=>Y.order===S):null,N=E&&!t.clearedStages[E.id]?.cleared,T=li(i.meta),z=t.characterMastery[a.characterId]?.score??0,F=it(z,i.meta),w=T.findIndex(Y=>Y.id===F.id),C=w>=0&&w<T.length-1?T[w+1]:null,B=b?.clearedDifficulties??[],H=Kt(),J=!!t.dailyRecords[H.dateKey]?.cleared;if(N&&E)p=`${E.order}장 ${E.name} 도전하기 (장 고르기에서 선택)`;else if(C&&C.reqScore-z<=800){const Y=o(C.nameKey)||C.fallbackName;p=`${n.sect} ${Y} 경지까지 ${W(Math.max(1,C.reqScore-z))}점 남음`}else if(!B.includes("master"))p=`${s.order}장 고수 난이도 도전 (은자 ×1.4)`;else if(!J)p=`오늘의 일일 도전(${H.ruleTitle}) 완료 (+${H.silverBonusPct}% 은자)`;else if(C){const Y=o(C.nameKey)||C.fallbackName;p=`${n.sect} ${Y} 경지 돌파 도전`}else p=`${s.order}장 생사 난이도 완주 도전 (은자 ×2.0)`}const R=d.length>0?`
        <div class="u1-next-row unlocked">
          <span class="u1-next-badge unlock">${r(o("ui.result.nextUnlockedLabel"))}</span>
          <span class="u1-next-text">${r(d.join(" · "))}</span>
        </div>
      `:"",I=`
    <div class="u1-next-row goal">
      <span class="u1-next-badge goal">${r(o("ui.result.nextGoalLabel"))}</span>
      <span class="u1-next-text">${r(p)}</span>
    </div>
  `;return{html:`
      <section class="u1-next-steps-card" aria-label="${r(o("ui.result.nextStepsTitle"))}">
        <div class="u1-next-steps-title">${r(o("ui.result.nextStepsTitle"))}</div>
        ${R}
        ${g}
        ${I}
      </section>
    `,affordableCount:h.length}}function mn(a,e,t,i){const o=li(t.meta),s=a.characterMastery[e]?.score??0,c=it(s,t.meta),d=o.findIndex(S=>S.id===c.id),f=d>=0&&d<o.length-1?o[d+1]:null,h=i(c.nameKey)||c.fallbackName;let u=100,g=i("ui.result.masteryMax",{cur:h}),p=`${W(s)}점`;if(f){const S=Math.max(1,f.reqScore-c.reqScore);u=Math.max(0,Math.min(100,Math.round((s-c.reqScore)/S*100)));const R=i(f.nameKey)||f.fallbackName;g=i("ui.result.masteryNext",{cur:h,next:R}),p=`${W(s)} / ${W(f.reqScore)}점`}const b=ci(t.characters),L=b.find(S=>!Ke(a,S.id));let v="";if(L){const S=L.unlock.type==="clearStage"&&L.unlock.stage?i("ui.charSelect.unlockStage",{stage:Qe(L.unlock.stage)}):i("ui.common.locked"),R=a.unlockedCharacters.length,I=Math.round(R/Math.max(1,b.length)*100);v=`
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${r(i("ui.result.nextSectUnlock",{sect:L.sect}))}</span>
          <span class="u1-unlock-meta">${R} / ${b.length} 문파</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill sect" style="width:${I}%"></div>
        </div>
        <div class="u1-unlock-hint">${r(S)}</div>
      </div>
    `}return`
    <section class="u1-unlock-card">
      <div class="u1-unlock-card-title">${r(i("ui.result.unlockProgressTitle"))}</div>
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${r(g)}</span>
          <span class="u1-unlock-meta">${r(p)} (${u}%)</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill" style="width:${u}%"></div>
        </div>
      </div>
      ${v}
    </section>
  `}function bn(a,e,t,i,o,n,s){const c=o.characters[e.characterId]??de[e.characterId]??de.huashan,d=Qe(e.stageId),f=n(`ui.stageSelect.diff.${e.difficultyId}`),h=`story.${e.stageId}.outro`,u=n(h),g=e.victory&&u!==h?u:"",p=e.damageBreakdown.reduce((w,C)=>w+Math.max(0,C.totalDamage),0),b=[...e.damageBreakdown].sort((w,C)=>C.totalDamage-w.totalDamage),L=Math.max(1,b[0]?.totalDamage??1),v=b[0]??null,S=v&&p>0?Math.round(v.totalDamage/p*100):0,R=b.map((w,C)=>{const B=p>0?Math.round(w.totalDamage/p*100):0,H=Math.max(5,Math.round(w.totalDamage/L*100)),J=w.evolved?`<span class="u1-path-pill" style="background:rgba(255,126,84,0.22);color:#ffb89c">${r(n("ui.levelup.badgeAwaken"))}</span>`:w.kind==="ultimate"?`<span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${r(n("ui.hud.ultimate"))}</span>`:`<span style="font-size:11px;color:var(--text-muted)">${w.level}${r(n("ui.common.starSuffix"))}</span>`;return`
        <div class="u1-dmg-row ${C===0?"top-skill":""}">
          <div class="u1-equip-icon">${We(w.icon,24)}</div>
          <div style="min-width:0">
            <div style="display:flex;align-items:center;gap:6px">
              <span style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r(w.name)}</span>
              ${J}
            </div>
            <div class="u1-dmg-track">
              <div class="u1-dmg-fill" style="width:${H}%"></div>
            </div>
          </div>
          <div class="u1-dmg-right">
            <div>${Vt(w.totalDamage)}</div>
            <div class="u1-dmg-sub">${B}% · 초당 ${Vt(w.dps)}</div>
          </div>
        </div>
      `}).join(""),I=[];if(t?.isNewBestTime&&I.push(n("ui.result.newRecordTime")),t?.isNewBestKills&&I.push(n("ui.result.newRecordKills")),t&&t.newlyUnlockedStages.length>0){const w=t.newlyUnlockedStages.map(C=>Qe(C)).join(", ");I.push(`새 장 해금: ${w}`)}if(t&&t.newlyUnlockedCharacters.length>0){const w=t.newlyUnlockedCharacters.map(C=>o.characters[C]?.sect??de[C]?.sect??C).join(", ");I.push(n("ui.result.newUnlockBanner",{names:w}))}if(t&&t.newlyUnlockedCostume2.length>0&&I.push(n("ui.result.costumeUnlockBanner")),t&&t.rankedUp){const w=n(`meta.rank.${t.newRankId}`);I.push(n("ui.result.rankUpBanner",{rank:w}));const C=c.masteryTraits?.[t.newRankId];C?.name&&I.push(n("ui.result.traitUnlockBanner",{name:C.name,desc:C.desc??""}))}const E=I.length>0?`<div class="u1-result-celebrate">${I.map(w=>`<div class="u1-celebrate-line">✦ ${r(w)}</div>`).join("")}</div>`:"",N=Ee(e.characterId,c.color,c.secondaryColor,"avatar",c.name),T=Math.max(0,Math.floor(e.maxCombo??0)),M=Math.max(0,Math.round(e.damageTaken??0)),z=gn(e,t,i,o,n),F=mn(i,e.characterId,o,n);a.innerHTML=`
    <div class="u1-screen u1-modern-bg u1-result-screen ${e.victory?"victory":"defeat"}">
      <div class="u1-result-rays" aria-hidden="true"></div>

      <header class="u1-result-hero">
        <span class="u1-result-tag">${r(d)} · ${r(f)}</span>
        <div class="u1-result-head-flex">
          <div class="u1-result-avatar-wrap">${N}</div>
          <div style="text-align:left;min-width:0">
            <h2 class="u1-result-title">${r(e.victory?n("ui.result.victoryTitle"):n("ui.result.defeatTitle"))}</h2>
            <div class="u1-result-sub">${r(`${c.sect} ${c.name} · `)}${r(e.victory?n("ui.result.victorySub"):n("ui.result.defeatSub"))}</div>
          </div>
        </div>
        ${g?`<p class="u1-result-outro">“${r(g)}”</p>`:""}
      </header>

      <div class="u1-scroll-body">
        ${E}

        <div class="u1-result-metrics">
          <div class="u1-metric-card ${t?.isNewBestTime?"new-record":""}">
            <span class="u1-metric-k">${r(n("ui.result.survivalTime"))}${t?.isNewBestTime?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v">${ze(e.elapsedSec)}</span>
          </div>
          <div class="u1-metric-card ${t?.isNewBestKills?"new-record":""}">
            <span class="u1-metric-k">${r(n("ui.result.kills"))}${t?.isNewBestKills?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v">${W(e.kills)}</span>
          </div>
          <div class="u1-metric-card">
            <span class="u1-metric-k">${r(n("ui.result.silver"))}</span>
            <span class="u1-metric-v silver">+${W(e.silverEarned)}${r(n("ui.common.silverUnit"))}</span>
          </div>
          <div class="u1-metric-card">
            <span class="u1-metric-k">${r(n("ui.result.levelReached"))}</span>
            <span class="u1-metric-v">${r(n("ui.common.levelPrefix"))} ${e.level}</span>
          </div>
        </div>

        ${z.html}

        <!-- U1_5 Run Summary Card: Top Skill / Max Combo / Damage Taken -->
        <section class="u1-summary-strip" aria-label="${r(n("ui.result.summaryTitle"))}">
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${r(n("ui.result.bestSkill"))}</span>
            <span class="u1-summary-v">${v?r(v.name):"-"}</span>
            <span class="u1-summary-sub">${v?`${S}%`:""}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${r(n("ui.result.maxCombo"))}</span>
            <span class="u1-summary-v">${W(T)}</span>
            <span class="u1-summary-sub">${r(n("ui.hud.comboUnit"))}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${r(n("ui.result.damageTaken"))}</span>
            <span class="u1-summary-v">${W(M)}</span>
            <span class="u1-summary-sub">체력</span>
          </div>
        </section>

        ${F}

        <section class="u1-dmg-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span style="font-size:13px;font-weight:800;color:#fff">${r(n("ui.result.damageTableTitle"))}</span>
            <span style="font-size:11px;font-weight:700;color:var(--text-muted)">총 ${Vt(p)}</span>
          </div>
          ${R}
        </section>
      </div>

      <footer class="u1-sticky-bottom u1-result-cta-stack">
        <button type="button" class="u1-btn u1-btn-cta u1-result-primary-cta" data-action="retry">
          ${_("play",20)}
          <span>${r(n("ui.result.oneMore"))}</span>
        </button>
        <div class="u1-result-secondary-row">
          <button type="button" class="u1-btn u1-btn-glass" data-action="training" style="position:relative">
            ${_("training",16)}
            <span>${r(n("ui.result.goTraining"))}</span>
            ${z.affordableCount>0?'<span class="u1-btn-badge-dot" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-btn u1-btn-glass" data-action="title">
            <span>${r(n("ui.result.goTitle"))}</span>
          </button>
        </div>
      </footer>
    </div>
  `,Xe(a),mt(a),a.querySelector('[data-action="retry"]')?.addEventListener("click",s.onRetry),a.querySelectorAll('[data-action="training"]').forEach(w=>{w.addEventListener("click",s.onTraining)}),a.querySelector('[data-action="title"]')?.addEventListener("click",s.onTitle)}const xn=["normal","master","lethal"];function vn(a){return a<=3?1:a<=7?2:3}function yn(a,e,t){const i=e?e.startsWith("boss_")?e:`boss_${e}`:null,o=i?Ot(`${i}_face`)??Ot(i)??(e?Ot(e):null):null,n=a===11?"#ff4a42":t?"#e56b60":"#7b87a8";let s="";switch(a){case 1:s=`<path d="M5 17 Q20 8 35 17 Q20 20 5 17 Z" fill="#0d0f1a"/><path d="M13 19 L27 19 L29 36 L11 36 Z" fill="#0d0f1a"/><path d="M28 14 L36 30" stroke="${n}" stroke-width="2.2" stroke-linecap="round"/>`;break;case 2:s=`<path d="M11 9 Q20 6 29 9 L31 24 Q20 35 9 24 Z" fill="#0d0f1a"/><path d="M14 17 Q16.5 15 19 17 M21 17 Q23.5 15 26 17" stroke="${n}" stroke-width="1.8" fill="none"/><path d="M15 25 Q20 28 25 25" stroke="${n}" stroke-width="1.6" fill="none"/>`;break;case 3:s=`<path d="M11 8 L15 15 L25 15 L29 8 L28 19 L34 36 L6 36 L12 19 Z" fill="#0d0f1a"/><circle cx="16.5" cy="20" r="1.7" fill="${n}"/><circle cx="23.5" cy="20" r="1.7" fill="${n}"/>`;break;case 4:s=`<circle cx="14" cy="14" r="4.5" fill="#0d0f1a"/><path d="M7 36 L10 20 L18 20 L20 36 Z" fill="#0d0f1a"/><circle cx="26" cy="14" r="4.5" fill="#171b2d"/><path d="M20 36 L22 20 L30 20 L33 36 Z" fill="#171b2d"/><path d="M20 8 L20 35" stroke="${n}" stroke-width="1.4" stroke-dasharray="2 2"/>`;break;case 5:s='<path d="M20 7 Q30 10 30 23 L33 36 L7 36 L10 23 Q10 10 20 7 Z" fill="#0d0f1a"/><circle cx="20" cy="21" r="3.2" fill="#4ade80" opacity="0.88"/>';break;case 6:s='<rect x="10" y="9" width="20" height="4.5" rx="1.5" fill="#0d0f1a"/><path d="M13 13.5 L27 13.5 L31 36 L9 36 Z" fill="#0d0f1a"/><rect x="18.2" y="13.5" width="3.6" height="10" rx="1" fill="#fbbf24"/>';break;case 7:s=`<path d="M20 20 C13 9 4 11 7 20 C9 25 14 25 20 23 C26 25 31 25 33 20 C36 11 27 9 20 20 Z" fill="#0d0f1a"/><path d="M17 24 L11 35 L20 30 L29 35 L23 24 Z" fill="#0d0f1a"/><circle cx="20" cy="18" r="2.2" fill="${n}"/>`;break;case 8:s=`<path d="M15 8 Q28 20 15 32" stroke="#0d0f1a" stroke-width="3.2" fill="none" stroke-linecap="round"/><line x1="15" y1="9" x2="15" y2="31" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/><line x1="8" y1="20" x2="33" y2="20" stroke="${n}" stroke-width="2"/><polygon points="35,20 30,17 30,23" fill="${n}"/>`;break;case 9:s=`<circle cx="20" cy="11" r="4.5" fill="#0d0f1a"/><path d="M4 22 Q20 14 36 22 L33 36 L7 36 Z" fill="#0d0f1a"/><path d="M15 24 L25 24" stroke="${n}" stroke-width="2" stroke-linecap="round"/>`;break;case 10:s=`<path d="M12 11 L20 16 L28 11 L32 36 L8 36 Z" fill="#0d0f1a"/><circle cx="20" cy="12" r="3.8" fill="#0d0f1a"/><line x1="31" y1="6" x2="31" y2="36" stroke="${n}" stroke-width="2"/>`;break;default:s='<circle cx="20" cy="18" r="13" fill="#e03a34" opacity="0.45"/><path d="M9 14 L14 9 L20 13 L26 9 L31 14 L29 22 L35 36 L5 36 L11 22 Z" fill="#0b0812"/><circle cx="16.5" cy="19.5" r="1.8" fill="#ffe08a"/><circle cx="23.5" cy="19.5" r="1.8" fill="#ffe08a"/>';break}const c=o?`<img class="u1-stage-boss-img" src="${r(o)}" alt="" decoding="async" loading="lazy"/>`:"";return`
    <div class="u1-stage-boss-chip ${a===11?"finale":""}" aria-hidden="true">
      <svg viewBox="0 0 40 40" class="u1-stage-boss-svg">
        <defs>
          <radialGradient id="sbBg${a}" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stop-color="${n}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#0b0e1a" stop-opacity="0.96"/>
          </radialGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#sbBg${a})"/>
        ${s}
      </svg>
      ${c}
    </div>
  `}function kn(a,e,t,i,o,n,s,c){const d=Ds(t.stages),f=d.find(M=>M.id===o)??d[0],h=t.characters[i]??de[i],u=h?.color??"#e58aa5",g=At(u,.34),p=Lt(u),b=ct(),L=d.filter(M=>e.clearedStages[M.id]?.cleared).length,S=Ki(e,f.order,t.stages[f.id]),R=xn.map(M=>`
      <button type="button" class="u1-seg-pill-btn ${M===n?"active":""}" data-diff-id="${M}">
        ${r(s(`ui.stageSelect.diff.${M}`))}
      </button>
    `).join(""),I=d.map((M,z)=>{const F=t.stages[M.id],w=Ki(e,M.order,F),C=e.clearedStages[M.id],B=M.id===f.id,H=Math.round(M.durationSec/60),J=vn(M.order),Y=C?.clearedDifficulties?.length??(C?.cleared?1:0),me=z%2===1?"bend-right":"bend-left",ue=M.order===11,we=C?.cleared?_("check",13):w?String(M.order):_("lock",11);let D="";C?.cleared?D=`<span class="u1-path-pill cleared">${r(s("ui.common.cleared"))} ${$i(Y,3)}</span>`:w?D=`<span class="u1-path-pill u1-tier-stars" aria-label="위험도">${$i(J,3)}</span>`:D=`<span class="u1-path-pill">${r(s("ui.common.locked"))}</span>`;let V="";if(!w&&M.order>1){const ye=`ch${String(M.order-1).padStart(2,"0")}`,le=Qe(ye),ce=e.clearedStages[ye],at=d[M.order-2]?.durationSec??720,ie=ce&&ce.bestTimeSec>0?` (최고 ${ze(ce.bestTimeSec)} / ${ze(at)})`:"";V=`<div class="u1-path-lock-note">${r(`${le}에서 새벽까지 버티면 해금${ie}`)}</div>`}const Re=C&&C.bestTimeSec>0?`<div class="u1-path-best">${r(s("ui.common.bestRecord"))} ${ze(C.bestTimeSec)} · ${r(s("ui.hud.kills"))} ${W(C.bestKills)}</div>`:V,y=F?.boss,G=y&&t.enemies[y]?.name||M.bossName,qe=yn(M.order,y,w),Q=lt(`${M.id}_1`),fe=`<div class="u1-path-card-art${Q?" loaded":""}" data-story-art="${r(M.id)}"${Q?` style="background-image:url('${r(Q)}')"`:""} aria-hidden="true"></div>`,ve=ue?`<div class="u1-finale-crown-badge">${r(s("ui.stageSelect.finaleBadge"))}</div>`:"";return`
        <div class="u1-path-node-wrap ${me} ${ue?"finale":""} ${B?"selected":""} ${C?.cleared?"cleared":""} ${w?"":"locked"}">
          <div class="u1-path-dot">${we}</div>
          <button type="button" class="u1-path-card${Q?" has-story-art":""}" data-stage-id="${r(M.id)}" aria-current="${B?"true":"false"}">
            ${fe}
            ${ve}
            <div class="u1-path-card-body">
              ${qe}
              <div class="u1-path-card-copy">
                <div class="u1-path-card-head">
                  <span class="u1-path-title">${M.order}장 · ${r(M.name)}</span>
                  ${D}
                </div>
                <div class="u1-path-story">${r(M.storyLine)}</div>
                <div class="u1-path-meta">
                  <span>${r(s("ui.stageSelect.bossLabel"))} ${r(G)}</span>
                  <span>${H}${r(s("ui.common.minUnit"))}</span>
                  <span>${r(M.guardianSect)}</span>
                </div>
                ${Re}
              </div>
            </div>
          </button>
        </div>
      `}).join(""),E=S?`${f.order}장 · ${s("ui.stageSelect.startRun")}`:`${f.order-1}장에서 새벽까지 버티면 해금`,N=a.querySelector(".u1-scroll-body")?.scrollTop??0;a.innerHTML=`
    <div
      class="u1-screen u1-modern-bg"
      style="--sect-color:${r(u)};--sect-glow:${g};--sect-contrast:${p}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${r(s("ui.common.back"))}">
          ${_("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(s("ui.stageSelect.heading"))}</div>
          <div class="u1-topbar-sub">${r(b?"전 산문 개방 (11/11장)":s("ui.stageSelect.mapProgress",{cleared:L,total:d.length}))}</div>
        </div>
        ${h?`<span class="u1-silver-chip" style="color:${r(u)}">${r(h.name)}</span>`:'<span style="width:48px"></span>'}
      </header>

      <div class="u1-seg-pill" role="radiogroup" aria-label="${r(s("ui.stageSelect.difficultyLabel"))}">
        ${R}
      </div>
      <div class="u1-diff-caption">${r(s(`ui.stageSelect.diffDesc.${n}`))}</div>

      <div class="u1-scroll-body">
        <div class="u1-path-list u1-road-map">${I}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start" ${S?"":"disabled"}>
          ${_("play",18)}
          <span>${r(E)}</span>
        </button>
      </footer>
    </div>
  `;const T=a.querySelector(".u1-scroll-body");T&&(N>0?T.scrollTop=N:f.order>=5&&window.requestAnimationFrame(()=>{a.querySelector('[aria-current="true"]')?.scrollIntoView({block:"center"})})),a.querySelectorAll(".u1-stage-boss-img").forEach(M=>{const z=M.closest(".u1-stage-boss-chip"),F=()=>{M.classList.add("loaded"),z?.classList.add("has-real-portrait")};M.addEventListener("load",F),M.addEventListener("error",()=>M.remove()),M.complete&&M.naturalWidth>0&&F()}),xt(()=>{a.isConnected&&a.querySelectorAll("[data-story-art]").forEach(M=>{if(M.classList.contains("loaded"))return;const z=M.dataset.storyArt;if(!z)return;const F=lt(`${z}_1`);F&&(M.style.backgroundImage=`url("${F}")`,M.classList.add("loaded"),M.closest(".u1-path-card")?.classList.add("has-story-art"))})}),a.querySelectorAll("[data-diff-id]").forEach(M=>{M.addEventListener("click",()=>{const z=M.dataset.diffId;z&&c.onSelectDifficulty(z)})}),a.querySelectorAll("[data-stage-id]").forEach(M=>{M.addEventListener("click",()=>{const z=M.dataset.stageId;z&&c.onSelectStage(z)})}),a.querySelector('[data-action="back"]')?.addEventListener("click",c.onBack),a.querySelector('[data-action="start"]')?.addEventListener("click",()=>{S&&c.onStartRun(f.id,n)})}const wn=["full","reduced","off"],Sn=["auto","low","medium","high"],$n=["normal","large","xlarge"],Ii=[{id:"red",hex:"#e54840"},{id:"orange",hex:"#ff8c24"},{id:"cyan",hex:"#22d3ee"},{id:"yellow",hex:"#facc15"}];class Mn{el;t;callbacks;openState=!1;allowReset=!1;confirmReset=!1;importDrawerOpen=!1;statusNotice="";statusIsError=!1;settings=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="42",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t){this.openState=!0,this.allowReset=t,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.statusIsError=!1,this.settings={...e},this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.el.style.display="none",this.el.innerHTML="")}updateSetting(e){this.settings&&(this.settings={...this.settings,...e},this.callbacks.onChange({...this.settings}),this.render())}render(){if(!this.settings)return;const e=this.settings,t=this.t,i=wn.map(v=>`
        <button type="button" class="u1-mini-seg-btn ${e.screenShake===v?"active":""}" data-shake="${v}">
          ${r(t(`ui.settings.shake.${v}`))}
        </button>
      `).join(""),o=Sn.map(v=>`
        <button type="button" class="u1-mini-seg-btn ${e.quality===v?"active":""}" data-quality="${v}">
          ${r(t(`ui.settings.quality.${v}`))}
        </button>
      `).join(""),n=$n.map(v=>`
        <button type="button" class="u1-mini-seg-btn ${e.textScale===v?"active":""}" data-text-scale="${v}">
          ${r(t(`ui.settings.textScale.${v}`))}
        </button>
      `).join(""),s=Ii.map(v=>`
        <button
          type="button"
          class="u1-rim-swatch-btn ${e.colorblindEnemyRim===v.id?"active":""}"
          data-enemy-rim="${v.id}"
          aria-pressed="${e.colorblindEnemyRim===v.id}"
        >
          <span class="u1-rim-dot" style="background:${v.hex};box-shadow:0 0 8px ${v.hex}"></span>
          <span>${r(t(`ui.settings.rim.${v.id}`))}</span>
        </button>
      `).join(""),c=dn(),d=Ai(),f=Da(),h=this.callbacks.onOpenHelp?`
        <div class="u1-section-label">${r(t("ui.settings.helpSection"))}</div>
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-help">
            ${_("records",15)}
            <span>${r(t("ui.settings.openHelp"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-credits">
            ${_("trophy",15)}
            <span>${r(t("ui.settings.openCredits"))}</span>
          </button>
        </div>
      `:"",u=`
      <div class="u1-section-label">${r(t("ui.settings.pwaSection"))}</div>
      <div class="u1-save-btn-row">
        <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="fullscreen">
          ${_("fullscreen",16)}
          <span>${r(t(c?"ui.settings.exitFullscreen":"ui.settings.fullscreen"))}</span>
        </button>
        ${d?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-action="install-pwa">
                 ${_("download",16)}
                 <span>${r(t("ui.settings.installApp"))}</span>
               </button>`:""}
      </div>
      ${f?"":`<div class="u1-pwa-guide-line">${r(t(d?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</div>`}
    `,g=this.importDrawerOpen?`
        <div class="u1-import-drawer">
          <div class="u1-setting-desc" style="margin-bottom:6px">${r(t("ui.settings.importHint"))}</div>
          <div class="u1-save-btn-row" style="margin-bottom:6px">
            <label class="u1-btn u1-btn-glass u1-compact-btn" style="cursor:pointer">
              ${_("upload",15)}
              <span>${r(t("ui.settings.importFile"))}</span>
              <input type="file" accept=".json,application/json" data-ref="importFile" style="display:none"/>
            </label>
          </div>
          <textarea class="u1-save-textarea" data-ref="importText" rows="3" placeholder="내보낸 저장 기록을 여기에 붙여 넣으시오"></textarea>
          <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="width:100%;margin-top:6px" data-action="apply-import">
            <span>${r(t("ui.settings.importApply"))}</span>
          </button>
        </div>
      `:"",p=this.statusNotice?`<div class="u1-settings-notice ${this.statusIsError?"error":""}">${r(this.statusNotice)}</div>`:"",b=this.allowReset?`
        <div class="u1-section-label">${r(t("ui.settings.dataSection"))}</div>
        ${p}
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="export-save">
            ${_("download",15)}
            <span>${r(t("ui.settings.exportSave"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="toggle-import">
            ${_("upload",15)}
            <span>${r(t("ui.settings.importSave"))}</span>
          </button>
        </div>
        ${g}
        <button type="button" class="u1-btn ${this.confirmReset?"u1-btn-danger":"u1-btn-glass"} u1-compact-btn" style="width:100%;margin-top:6px" data-action="reset-save">
          <span>${r(this.confirmReset?t("ui.settings.resetConfirm"):t("ui.settings.resetSave"))}</span>
        </button>
      `:"";this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${r(t("ui.settings.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(t("ui.common.close"))}">
            ${_("close",18)}
          </button>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-section-label">${r(t("ui.settings.soundSection"))}</div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${r(t("ui.settings.mute"))}</span>
            <button type="button" class="u1-switch ${e.muted?"on":""}" data-toggle="muted" role="switch" aria-checked="${e.muted}" aria-label="${r(t("ui.settings.mute"))}"></button>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${r(t("ui.settings.sfx"))} (${Math.round(e.sfxVolume*100)}%)</span>
            <input type="range" class="u1-slider" min="0" max="100" value="${Math.round(e.sfxVolume*100)}" data-range="sfxVolume" ${e.muted?"disabled":""}/>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${r(t("ui.settings.music"))} (${Math.round(e.bgmVolume*100)}%)</span>
            <input type="range" class="u1-slider" min="0" max="100" value="${Math.round(e.bgmVolume*100)}" data-range="bgmVolume" ${e.muted?"disabled":""}/>
          </div>

          <div class="u1-section-label">${r(t("ui.settings.accessSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${r(t("ui.settings.textScale"))}</span>
            <div class="u1-mini-seg u1-mini-seg-full">${n}</div>
          </div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${r(t("ui.settings.colorblindRim"))}</span>
            <div class="u1-rim-swatches">${s}</div>
          </div>

          <div class="u1-section-label">${r(t("ui.settings.visualSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${r(t("ui.settings.quality"))}</span>
            <div class="u1-mini-seg u1-mini-seg-4">${o}</div>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${r(t("ui.settings.shake"))}</span>
            <div class="u1-mini-seg">${i}</div>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${r(t("ui.settings.reduceFlash"))}</span>
            <button type="button" class="u1-switch ${e.reduceFlash?"on":""}" data-toggle="reduceFlash" role="switch" aria-checked="${e.reduceFlash}" aria-label="${r(t("ui.settings.reduceFlash"))}"></button>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${r(t("ui.settings.vibration"))}</span>
            <button type="button" class="u1-switch ${e.vibration?"on":""}" data-toggle="vibration" role="switch" aria-checked="${e.vibration}" aria-label="${r(t("ui.settings.vibration"))}"></button>
          </div>

          <div class="u1-section-label">${r(t("ui.settings.controlSection"))}</div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${r(t("ui.settings.leftHandMode"))}</div>
              <div class="u1-setting-desc">${r(t("ui.settings.leftHandDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.leftHandMode?"on":""}" data-toggle="leftHandMode" role="switch" aria-checked="${e.leftHandMode}" aria-label="${r(t("ui.settings.leftHandMode"))}"></button>
          </div>

          ${Ra(t)}

          ${h}
          ${u}
          ${b}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(t("ui.common.confirm"))}</span>
          </button>
        </div>
      </div>
    `,this.el.querySelectorAll('[data-action="close"]').forEach(v=>{v.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-toggle]").forEach(v=>{v.addEventListener("click",()=>{const S=v.dataset.toggle;this.settings&&this.updateSetting({[S]:!this.settings[S]})})}),this.el.querySelectorAll("[data-range]").forEach(v=>{v.addEventListener("input",()=>{const S=v.dataset.range,R=Math.max(0,Math.min(1,Number(v.value)/100));if(!this.settings)return;this.settings={...this.settings,[S]:R},this.callbacks.onChange({...this.settings});const I=v.previousElementSibling;if(I){const E=t(S==="sfxVolume"?"ui.settings.sfx":"ui.settings.music");I.textContent=`${E} (${Math.round(R*100)}%)`}})}),this.el.querySelectorAll("[data-shake]").forEach(v=>{v.addEventListener("click",()=>{const S=v.dataset.shake;this.updateSetting({screenShake:S})})}),this.el.querySelectorAll("[data-quality]").forEach(v=>{v.addEventListener("click",()=>{const S=v.dataset.quality;this.updateSetting({quality:S})})}),this.el.querySelectorAll("[data-text-scale]").forEach(v=>{v.addEventListener("click",()=>{const S=v.dataset.textScale;this.updateSetting({textScale:S})})}),this.el.querySelectorAll("[data-enemy-rim]").forEach(v=>{v.addEventListener("click",()=>{const S=v.dataset.enemyRim;this.updateSetting({colorblindEnemyRim:S})})}),this.el.querySelector('[data-action="open-help"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("controls")}),this.el.querySelector('[data-action="open-credits"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("credits")}),this.el.querySelector('[data-action="fullscreen"]')?.addEventListener("click",()=>{un().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="install-pwa"]')?.addEventListener("click",()=>{_a().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="export-save"]')?.addEventListener("click",()=>{const v=this.callbacks.onExportSave();try{const S=new Blob([v],{type:"application/json"}),R=URL.createObjectURL(S),I=document.createElement("a");I.href=R,I.download="gupa-survivors-save.json",document.body.appendChild(I),I.click(),I.remove(),window.setTimeout(()=>URL.revokeObjectURL(R),1e3)}catch{}navigator.clipboard?.writeText&&navigator.clipboard.writeText(v).catch(()=>{}),this.statusNotice=t("ui.settings.exportDone"),this.statusIsError=!1,this.render()}),this.el.querySelector('[data-action="toggle-import"]')?.addEventListener("click",()=>{this.importDrawerOpen=!this.importDrawerOpen,this.statusNotice="",this.render()});const L=this.el.querySelector('[data-ref="importFile"]');L?.addEventListener("change",()=>{const v=L.files?.[0];v&&v.text().then(S=>{const R=this.el.querySelector('[data-ref="importText"]');R&&(R.value=S)})}),this.el.querySelector('[data-action="apply-import"]')?.addEventListener("click",()=>{const S=this.el.querySelector('[data-ref="importText"]')?.value.trim()??"";if(!S){this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render();return}this.callbacks.onImportSave(S)?(this.importDrawerOpen=!1,this.statusNotice=t("ui.settings.importSuccess"),this.statusIsError=!1,this.render()):(this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render())}),this.el.querySelector('[data-action="reset-save"]')?.addEventListener("click",()=>{this.confirmReset?(this.confirmReset=!1,this.callbacks.onResetSave()):(this.confirmReset=!0,this.render())})}}const ra=["검은 어둠이 깊을수록 새벽빛은 더욱 선명하다.","한 자루 검과 한 줄기 내공이면 백 리 밤길도 두렵지 않다.","무공 육성과 짝 심법이 어우러지면 오의가 깨어난다.","붉은 달이 기우는 그 순간까지, 산문의 봉인은 서 있어야 한다.","발걸음을 멈추지 마라. 경공 한 번이 생사를 가른다."];function Tn(){try{const a=new URLSearchParams(window.location.search);if(a.get("splash")==="1"||a.get("splash")==="true")return!0;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen"];for(const t of e)if(a.has(t))return!1;return!0}catch{return!0}}function En(a){const e=[];for(let o=1;o<=5;o+=1)for(const n of[`ui.loading.quote${o}`,`loading.quote${o}`]){const s=a(n);if(s&&s!==n){e.push(s);break}}const t=e.length>0?e:ra,i=Math.floor(Date.now()/1e3)%t.length;return t[i]??ra[0]}function Cn(a,e){if(!Tn())return{dismiss(){},destroy(){}};const t=(()=>{try{return new URLSearchParams(window.location.search).get("splash")==="1"}catch{return!1}})(),i=document.createElement("div");i.className="u1-splash-overlay",i.setAttribute("role","status"),i.setAttribute("aria-live","polite");const o=En(e);i.innerHTML=`
    <div class="u1-splash-moon" aria-hidden="true"></div>
    <div class="u1-splash-center">
      <div class="u1-splash-emblem" aria-hidden="true">
        <img src="./assets/pwa/icon-192.png" alt="" decoding="async" />
      </div>
      <div class="u1-splash-seal">${r(e("ui.game.sealText"))}</div>
      <div class="u1-splash-logo-main">${r(e("ui.game.titleMain"))}</div>
      <div class="u1-splash-logo-sub">${r(e("ui.game.titleSub"))}</div>
      <div class="u1-splash-bar-wrap">
        <div class="u1-splash-bar-track">
          <div class="u1-splash-bar-fill" data-ref="fill" style="width:24%"></div>
        </div>
        <div class="u1-splash-status" data-ref="status">${r(e("ui.loading.preparing"))}</div>
      </div>
    </div>
    <div class="u1-splash-quote">“${r(o)}”</div>
  `,a.appendChild(i);const n=i.querySelector('[data-ref="fill"]'),s=i.querySelector('[data-ref="status"]');let c=!1,d=null,f=null,h=null,u=null;const g=()=>{c||(c=!0,n&&(n.style.width="100%"),s&&(s.textContent=e("ui.loading.ready")),d=window.setTimeout(()=>{i.classList.add("fade-out"),f=window.setTimeout(()=>{i.remove()},260)},180))};u=window.setTimeout(()=>{!c&&n&&(n.style.width="68%")},160);const p=xt(()=>{n&&(n.style.width="92%"),t||window.setTimeout(g,260)}),b=Date.now();return i.addEventListener("click",()=>{!t&&Date.now()-b>=220&&g()}),h=window.setTimeout(g,t?4e3:1050),{dismiss(){g()},destroy(){c=!0,p(),u!==null&&window.clearTimeout(u),d!==null&&window.clearTimeout(d),f!==null&&window.clearTimeout(f),h!==null&&window.clearTimeout(h),i.remove()}}}function la(a,e){return a===0?`
      <svg class="u1-story-art-svg" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="st1Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#070a16"/>
            <stop offset="48%" stop-color="#211428"/>
            <stop offset="100%" stop-color="#0a0e1b"/>
          </linearGradient>
          <radialGradient id="st1Moon" cx="50%" cy="38%" r="44%">
            <stop offset="0%" stop-color="#ff7a60"/>
            <stop offset="42%" stop-color="#c93530"/>
            <stop offset="100%" stop-color="#1a1224" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="390" height="640" fill="url(#st1Sky)"/>
        <rect width="390" height="640" fill="url(#st1Moon)"/>
        <circle cx="195" cy="240" r="106" fill="#d43934"/>
        <circle cx="195" cy="240" r="106" fill="none" stroke="#ffd8c4" stroke-opacity="0.28" stroke-width="1.5"/>
        <path d="M-10 470 L82 328 L164 398 L244 302 L338 388 L405 342 L405 640 L-10 640 Z" fill="#101424"/>
      </svg>
    `:a===1?`
      <svg class="u1-story-art-svg" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="st2Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#130c18"/>
            <stop offset="52%" stop-color="#351621"/>
            <stop offset="100%" stop-color="#0a0e1b"/>
          </linearGradient>
        </defs>
        <rect width="390" height="640" fill="url(#st2Sky)"/>
        <circle cx="290" cy="140" r="56" fill="#c73532" opacity="0.72"/>
        <g fill="#0b0d17" transform="translate(88, 210) scale(1.35)">
          <path d="M10 44 Q80 22 150 44 L162 56 Q80 38 -2 56 Z"/>
          <path d="M26 22 Q80 4 134 22 L144 32 Q80 18 16 32 Z"/>
          <rect x="34" y="48" width="11" height="120"/>
          <rect x="115" y="48" width="11" height="120"/>
        </g>
        <path d="M-20 440 Q95 390 195 430 T410 405 L410 640 L-20 640 Z" fill="#8f2128" opacity="0.32"/>
        <path d="M-20 495 Q110 455 215 485 T410 470 L410 640 L-20 640 Z" fill="#0b0f1c" opacity="0.92"/>
      </svg>
    `:`
    <svg class="u1-story-art-svg" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="st3Glow" cx="50%" cy="42%" r="54%">
          <stop offset="0%" stop-color="${e}" stop-opacity="0.52"/>
          <stop offset="55%" stop-color="#17203a" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#090d1a"/>
        </radialGradient>
      </defs>
      <rect width="390" height="640" fill="#090d1a"/>
      <rect width="390" height="640" fill="url(#st3Glow)"/>
      <path d="M24 440 L366 196" stroke="${e}" stroke-width="3" stroke-opacity="0.55" stroke-linecap="round"/>
      <path d="M0 475 Q195 430 390 480 L390 640 L0 640 Z" fill="#0a0e1b"/>
    </svg>
  `}function Ln(a,e,t,i,o,n){const s=gt.find(S=>S.id===e)??gt[0],c=i.characters[t]??de[t]??de.huashan,d=c.color,f=At(d,.38),h=Lt(d),u=[1,2,3].map(S=>{const R=`story.${e}.cut${S}`,I=o(R);return I!==R?I:S===1?`${s.order}장 ${s.name}. 붉은 달빛이 산문을 덮쳤다.`:S===2?`마두 ${s.bossName}의 무리가 사방에서 밀려온다.`:`${c.sect} ${c.name}, 동이 틀 때까지 이 자리를 지켜 내라.`}),g=e==="ch01"||!!(lt(`${e}_2`)||lt(`${e}_3`));let p=0;function b(S,R,I){xt(()=>{if(!R||!R.isConnected)return;const N=lt(I);if(!N||R.querySelector("img"))return;const T=document.createElement("img");T.className="u1-story-photo",T.alt="",T.decoding="async",T.onload=()=>{T.classList.add("loaded"),S?.classList.add("has-story-photo")},T.onerror=()=>T.remove(),T.src=N,R.appendChild(T)})}function L(){const S=u.map((B,H)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${H===0?"active":""}" data-seg="${H}"></div></div>`).join("");a.innerHTML=`
      <div
        class="u1-screen u1-story-screen is-single-art"
        style="--sect-color:${r(d)};--sect-glow:${f};--sect-contrast:${h}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns single-art" data-ref="kenBurns">
            ${la(0,d)}
          </div>
          <div class="u1-story-disciple-wrap u1-story-disciple-hidden" data-ref="discipleWrap">
            ${Ee(c.id??t,d,c.secondaryColor,"hero",c.name,!1)}
          </div>
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${S}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${s.order}장 · ${r(s.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${r(o("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num" data-ref="stepNum">1 / ${u.length}</span>
            <span class="u1-story-tap-hint" data-ref="tapHint">${r(o("ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text" data-ref="storyText">${r(u[0])}</p>
          <div data-ref="beginSlot"></div>
        </footer>
      </div>
    `,Xe(a);const R=a.querySelector(".u1-story-stage"),I=a.querySelector('[data-ref="kenBurns"]');b(R,I,`${e}_1`);const E=a.querySelector('[data-ref="stepNum"]'),N=a.querySelector('[data-ref="tapHint"]'),T=a.querySelector('[data-ref="storyText"]'),M=a.querySelector('[data-ref="beginSlot"]'),z=a.querySelector('[data-ref="discipleWrap"]'),F=a.querySelectorAll("[data-seg]"),w=()=>{const B=p===u.length-1;F.forEach((H,J)=>{H.classList.toggle("done",J<p),H.classList.toggle("active",J===p)}),E&&(E.textContent=`${p+1} / ${u.length}`),N&&(N.textContent=o(B?"ui.story.begin":"ui.story.tapToNext")),T&&(T.classList.remove("u1-story-line-enter"),T.offsetWidth,T.textContent=u[p],T.classList.add("u1-story-line-enter")),z&&z.classList.toggle("u1-story-disciple-hidden",!B),M&&(M.innerHTML=B?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
               <span>${r(o("ui.story.begin"))}</span>
             </button>`:"",M.querySelector('[data-action="next"]')?.addEventListener("click",H=>{H.stopPropagation(),n.onComplete()}))},C=()=>{p<u.length-1?(p+=1,w()):n.onComplete()};a.querySelector('[data-action="skip"]')?.addEventListener("click",B=>{B.stopPropagation(),n.onSkip()}),a.querySelectorAll('[data-action="advance"]').forEach(B=>{B.addEventListener("click",C)})}function v(){const S=`${e}_${p+1}`,R=p===u.length-1,I=u.map((z,F)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${F<p?"done":F===p?"active":""}"></div></div>`).join(""),E=p===2?`<div class="u1-story-disciple-wrap">${Ee(c.id??t,d,c.secondaryColor,"hero",c.name,!1)}</div>`:"";a.innerHTML=`
      <div
        class="u1-screen u1-story-screen"
        style="--sect-color:${r(d)};--sect-glow:${f};--sect-contrast:${h}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns" data-ref="kenBurns">
            ${la(p,d)}
          </div>
          ${E}
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${I}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${s.order}장 · ${r(s.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${r(o("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num">${p+1} / ${u.length}</span>
            <span class="u1-story-tap-hint">${r(o(R?"ui.story.begin":"ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text">${r(u[p])}</p>
          ${R?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                   <span>${r(o("ui.story.begin"))}</span>
                 </button>`:""}
        </footer>
      </div>
    `,Xe(a);const N=a.querySelector(".u1-story-stage"),T=a.querySelector('[data-ref="kenBurns"]');b(N,T,S);const M=()=>{p<u.length-1?(p+=1,v()):n.onComplete()};a.querySelector('[data-action="skip"]')?.addEventListener("click",z=>{z.stopPropagation(),n.onSkip()}),a.querySelector('[data-action="next"]')?.addEventListener("click",z=>{z.stopPropagation(),M()}),a.querySelectorAll('[data-action="advance"]').forEach(z=>{z.addEventListener("click",M)})}g?v():L()}const ca="gupa-u1-styles",da="gupa-u1-fonts",ua="gupa-u1-pretendard";function An(){if(typeof document>"u")return;if(!document.getElementById(ua)){const t=document.createElement("link");t.id=ua,t.rel="stylesheet",t.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",document.head.appendChild(t)}if(!document.getElementById(da)){const t=document.createElement("link");t.id=da,t.rel="stylesheet",t.href="https://fonts.googleapis.com/css2?family=Yeon+Sung&display=swap",document.head.appendChild(t)}const a=document.getElementById(ca);if(a){a.textContent=pa;return}const e=document.createElement("style");e.id=ca,e.textContent=pa,document.head.appendChild(e)}const pa=`
.u1-root {
  --bg-deep: #0a0e1b;
  --bg-mid: #12192e;
  --surface-glass: rgba(20, 27, 48, 0.72);
  --surface-elevated: rgba(26, 35, 62, 0.86);
  --surface-sheet: rgba(16, 22, 38, 0.94);
  --surface-pill: rgba(255, 255, 255, 0.08);
  --hairline: rgba(255, 255, 255, 0.09);
  --text-primary: #f6f7fb;
  --text-secondary: rgba(226, 232, 246, 0.72);
  --text-muted: rgba(192, 203, 226, 0.48);
  --accent-crimson: #e04742;
  --accent-jade: #3cd4a8;
  --accent-silver: #f0c975;
  --sect-color: #e58aa5;
  --sect-glow: rgba(229, 138, 165, 0.36);
  --sect-contrast: #121622;
  --font-display: 'Yeon Sung', 'Gungsuh', 'Batang', serif;
  --font-body: 'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-left: env(safe-area-inset-left, 0px);
  --safe-right: env(safe-area-inset-right, 0px);

  position: absolute;
  inset: 0;
  font-family: var(--font-body);
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
  pointer-events: none;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
}

.u1-root *,
.u1-root *::before,
.u1-root *::after {
  box-sizing: border-box;
}

:where(.u1-root button) {
  font-family: inherit;
  color: inherit;
  cursor: pointer;
  border: none;
  background: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.u1-root button:focus-visible {
  outline: 2px solid var(--sect-color);
  outline-offset: 2px;
}

/* =====================================================================
   Opaque Modern Moonlit Backdrop + Whisper-Subtle Hanji Grain
   (100% opaque so Pixi canvas behind menus NEVER bleeds through!)
   ===================================================================== */
.u1-modern-bg {
  background-color: var(--bg-deep);
  background-image:
    radial-gradient(circle at 50% 10%, var(--sect-glow) 0%, transparent 56%),
    radial-gradient(circle at 85% 92%, rgba(44, 62, 114, 0.36) 0%, transparent 55%),
    repeating-linear-gradient(
      0deg,
      rgba(255, 248, 232, 0.014) 0px,
      rgba(255, 248, 232, 0.014) 1px,
      transparent 1px,
      transparent 4px
    ),
    linear-gradient(180deg, #0c1122 0%, #10172b 52%, #090d1a 100%);
}

.u1-glass {
  background: var(--surface-glass);
  backdrop-filter: blur(18px) saturate(135%);
  -webkit-backdrop-filter: blur(18px) saturate(135%);
  border: 1px solid var(--hairline);
  border-radius: 20px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.34);
}

/* Modern Tactile Buttons (>= 48px ~ 58px) */
.u1-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 54px;
  padding: 12px 20px;
  border-radius: 18px;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.01em;
  transition: transform 220ms var(--ease-spring), filter 180ms ease, opacity 180ms ease, background-color 180ms ease;
}

.u1-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.u1-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.u1-btn-cta {
  min-height: 58px;
  border-radius: 22px;
  background: linear-gradient(135deg, #e74c45 0%, #b82936 100%);
  color: #ffffff;
  font-size: 18px;
  font-weight: 800;
  box-shadow: 0 10px 28px rgba(224, 71, 66, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.28);
}

.u1-btn-sect {
  min-height: 56px;
  border-radius: 20px;
  background: var(--sect-color);
  color: var(--sect-contrast);
  box-shadow: 0 10px 26px var(--sect-glow), inset 0 1px 0 rgba(255, 255, 255, 0.34);
}

.u1-btn-glass {
  background: rgba(255, 255, 255, 0.09);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: var(--text-primary);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-btn-glass:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.14);
}

.u1-btn-danger {
  background: rgba(224, 71, 66, 0.18);
  color: #ff9c96;
  border: 1px solid rgba(224, 71, 66, 0.35);
}

.u1-btn-pill {
  min-height: 48px;
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
}

.u1-icon-circle-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.09);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: var(--text-primary);
  flex-shrink: 0;
  transition: transform 200ms var(--ease-spring), background-color 180ms ease;
}

.u1-icon-circle-btn:active {
  transform: scale(0.92);
}

/* =====================================================================
   Screen Transitions (220~280ms Spring / Smooth)
   ===================================================================== */
.u1-screen {
  position: absolute;
  inset: 0;
  z-index: 5;
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  animation: u1ScreenIn 240ms var(--ease-smooth) both;
}

@keyframes u1ScreenIn {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes u1SheetUp {
  from {
    opacity: 0;
    transform: translateY(36px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes u1CardBounceIn {
  0% {
    opacity: 0;
    transform: translateY(42px) scale(0.92);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes u1CardAbsorb {
  0% {
    opacity: 1;
    transform: translate(0, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(var(--absorb-x, 0px), -140px) scale(0.28);
  }
}

@keyframes u1FloatGentle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@keyframes u1LowHpPulse {
  0%, 100% { opacity: 0.42; }
  50% { opacity: 0.85; }
}

@keyframes u1UltReadyPulse {
  0%, 100% {
    box-shadow: 0 0 0 0 var(--sect-glow), 0 8px 24px rgba(0, 0, 0, 0.5);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(229, 138, 165, 0), 0 8px 28px var(--sect-glow);
  }
}

/* Shared Top Header & Scroll Body */
.u1-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: calc(12px + var(--safe-top)) 16px 8px;
  flex-shrink: 0;
}

.u1-topbar-center {
  flex: 1 1 auto;
  min-width: 0;
  text-align: center;
}

.u1-topbar-title {
  font-family: var(--font-display);
  font-size: 28px;
  line-height: 1.05;
  color: var(--text-primary);
  letter-spacing: 0.02em;
}

.u1-topbar-sub {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  margin-top: 2px;
}

.u1-silver-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 13px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
  backdrop-filter: blur(12px);
  color: var(--accent-silver);
  font-size: 14px;
  font-weight: 800;
  white-space: nowrap;
}

.u1-scroll-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px clamp(12px, 4vw, 18px) 24px;
  scrollbar-width: none;
}

.u1-scroll-body::-webkit-scrollbar {
  display: none;
}

.u1-sticky-bottom {
  padding: 12px 18px calc(16px + var(--safe-bottom));
  display: flex;
  gap: 10px;
  flex-shrink: 0;
  background: linear-gradient(180deg, rgba(10, 14, 27, 0) 0%, rgba(10, 14, 27, 0.92) 32%, rgba(10, 14, 27, 0.98) 100%);
}

.u1-grow {
  flex: 1 1 auto;
}

/* =====================================================================
   1. TITLE SCREEN — Full-Bleed Atmospheric Art + 1 Big Start CTA + 4-Icon Dock
   ===================================================================== */
.u1-title-screen {
  background: #080b16;
  justify-content: space-between;
}

.u1-title-bg-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}

.u1-title-hero {
  position: relative;
  z-index: 2;
  padding: calc(74px + var(--safe-top)) 24px 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.u1-title-seal-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(224, 71, 66, 0.24);
  backdrop-filter: blur(10px);
  color: #ffc5bd;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  margin-bottom: 14px;
}

.u1-title-logo-main {
  font-family: var(--font-display);
  font-size: 64px;
  line-height: 0.94;
  color: #fff9f0;
  letter-spacing: 0.05em;
  text-shadow: 0 6px 28px rgba(0, 0, 0, 0.78), 0 0 40px rgba(224, 71, 66, 0.32);
}

.u1-title-logo-sub {
  font-family: var(--font-display);
  font-size: 32px;
  line-height: 1.08;
  color: #f7c7a0;
  margin-top: 6px;
  letter-spacing: 0.1em;
  text-shadow: 0 4px 18px rgba(0, 0, 0, 0.85);
}

.u1-title-tagline {
  margin-top: 16px;
  font-size: 13px;
  font-weight: 500;
  color: rgba(244, 238, 228, 0.78);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
}

.u1-title-lower {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 0 20px calc(14px + var(--safe-bottom));
}

.u1-title-start-btn {
  width: 100%;
  min-height: 62px;
  border-radius: 24px;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.u1-dock {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  padding: 6px;
  border-radius: 24px;
  background: rgba(18, 24, 42, 0.78);
  backdrop-filter: blur(20px) saturate(140%);
  -webkit-backdrop-filter: blur(20px) saturate(140%);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.09);
}

.u1-dock-item {
  position: relative;
  min-height: 54px;
  border-radius: 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 700;
  transition: transform 200ms var(--ease-spring), background-color 180ms ease, color 180ms ease;
}

.u1-dock-item:active {
  transform: scale(0.92);
}

.u1-dock-item.active {
  background: rgba(255, 255, 255, 0.11);
  color: #ffffff;
}

.u1-dock-badge {
  position: absolute;
  top: 8px;
  right: 20px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-crimson);
  box-shadow: 0 0 8px var(--accent-crimson);
}

/* =====================================================================
   2. CHARACTER (SECT) SELECT — Full-Screen Horizontal Swipe Showcase
   ===================================================================== */
.u1-char-screen {
  justify-content: space-between;
  touch-action: pan-y;
}

.u1-char-stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0 22px 6px;
}

.u1-char-portrait-zone {
  position: relative;
  flex: 1 1 auto;
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.u1-char-portrait-art {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: u1FloatGentle 3.6s ease-in-out infinite;
}

.u1-char-portrait-art.locked {
  filter: grayscale(0.9) brightness(0.62) drop-shadow(0 14px 20px rgba(0, 0, 0, 0.5));
}

.u1-char-portrait-art img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.u1-swipe-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  color: rgba(255, 255, 255, 0.84);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 200ms var(--ease-spring), background-color 160ms ease;
}

.u1-swipe-arrow.prev { left: 10px; }
.u1-swipe-arrow.next { right: 10px; }
.u1-swipe-arrow:active { transform: translateY(-50%) scale(0.9); }

.u1-char-info-sheet {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 18px 16px;
  border-radius: 24px;
  background: rgba(16, 22, 40, 0.78);
  backdrop-filter: blur(20px) saturate(140%);
  -webkit-backdrop-filter: blur(20px) saturate(140%);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.09);
}

.u1-char-head-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
}

.u1-char-sect-big {
  font-family: var(--font-display);
  font-size: 36px;
  line-height: 0.98;
  color: #ffffff;
}

.u1-char-subname {
  font-size: 13px;
  font-weight: 600;
  color: var(--sect-color);
  margin-top: 3px;
}

.u1-char-meta-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.u1-rank-pill {
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
  font-size: 11px;
  font-weight: 700;
}

.u1-diff-stars {
  font-size: 13px;
  letter-spacing: 2px;
  color: var(--sect-color);
}

.u1-char-playstyle-line {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
}

.u1-stat-bars {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 2px;
}

.u1-stat-bar-row {
  display: grid;
  grid-template-columns: 50px 1fr 30px;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}

.u1-stat-bar-track {
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
  overflow: hidden;
}

.u1-stat-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--sect-color), rgba(255, 255, 255, 0.92));
  transition: width 280ms var(--ease-smooth);
}

.u1-kit-inline {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

.u1-kit-chip {
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
}

.u1-kit-chip strong {
  color: #ffffff;
  font-weight: 700;
  margin-left: 4px;
}

.u1-lock-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 12px;
  border-radius: 14px;
  background: rgba(224, 71, 66, 0.16);
  color: #ffb2ac;
  font-size: 12px;
  font-weight: 700;
}

.u1-dots-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 0 4px;
}

.u1-dot-btn {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.24);
  padding: 0;
  transition: width 220ms var(--ease-spring), background-color 200ms ease;
}

.u1-dot-btn.active {
  width: 24px;
  background: var(--sect-color);
}

.u1-dot-btn.locked {
  opacity: 0.45;
}

/* =====================================================================
   3. STAGE SELECT — Vertical Journey Path with Glowing Nodes
   ===================================================================== */
.u1-seg-pill {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 4px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.07);
  margin: 4px 18px 6px;
  flex-shrink: 0;
}

.u1-seg-pill-btn {
  min-height: 44px;
  border-radius: 13px;
  font-size: 13px;
  font-weight: 700;
  color: var(--text-secondary);
  transition: background-color 200ms ease, color 180ms ease, transform 180ms var(--ease-spring);
}

.u1-seg-pill-btn:active {
  transform: scale(0.95);
}

.u1-seg-pill-btn.active {
  background: var(--sect-color);
  color: var(--sect-contrast);
  box-shadow: 0 4px 14px var(--sect-glow);
}

.u1-diff-caption {
  text-align: center;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: 10px;
  flex-shrink: 0;
}

.u1-path-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-left: 34px;
}

.u1-path-list::before {
  content: '';
  position: absolute;
  left: 13px;
  top: 22px;
  bottom: 22px;
  width: 2px;
  background: linear-gradient(180deg, var(--sect-color) 0%, rgba(255, 255, 255, 0.12) 100%);
  border-radius: 2px;
}

.u1-path-node-wrap {
  position: relative;
}

.u1-path-dot {
  position: absolute;
  left: -32px;
  top: 20px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #1b243d;
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 4px var(--bg-deep);
  transition: transform 220ms var(--ease-spring), background-color 200ms ease, box-shadow 200ms ease;
}

.u1-path-node-wrap.selected .u1-path-dot {
  background: var(--sect-color);
  color: var(--sect-contrast);
  transform: scale(1.18);
  box-shadow: 0 0 0 4px var(--bg-deep), 0 0 18px var(--sect-glow);
}

.u1-path-node-wrap.cleared .u1-path-dot {
  background: var(--accent-jade);
  color: #091d17;
}

.u1-path-card {
  width: 100%;
  text-align: left;
  padding: 15px 16px;
  border-radius: 20px;
  background: rgba(22, 30, 52, 0.62);
  backdrop-filter: blur(14px);
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: transform 200ms var(--ease-spring), background-color 200ms ease, box-shadow 200ms ease;
}

.u1-path-card:active {
  transform: scale(0.98);
}

.u1-path-node-wrap.selected .u1-path-card {
  background: linear-gradient(135deg, rgba(36, 48, 84, 0.94) 0%, rgba(22, 30, 56, 0.92) 100%);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45), 0 0 28px -8px var(--sect-glow), inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.u1-path-node-wrap.locked .u1-path-card {
  opacity: 0.46;
}

.u1-path-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.u1-path-title {
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
}

.u1-path-pill {
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.09);
  color: var(--text-secondary);
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-path-pill.cleared {
  background: rgba(60, 212, 168, 0.2);
  color: #7df2ce;
}

.u1-path-story {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.4;
}

.u1-path-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
}

/* =====================================================================
   4. IN-GAME HUD — BOXLESS MODERN MOBILE OVERLAY
   ===================================================================== */
.u1-hud {
  position: absolute;
  inset: 0;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* Atmospheric edge tint shifting subtly from Blood Moon -> Dawn */
.u1-night-edge-tint {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: box-shadow 500ms ease;
}

/* Low-HP red edge pulse (only shown when HP <= 35%) */
.u1-low-hp-edge {
  position: absolute;
  inset: 0;
  pointer-events: none;
  box-shadow: inset 0 0 64px 16px rgba(224, 42, 42, 0.72);
  opacity: 0;
  transition: opacity 220ms ease;
}

.u1-low-hp-edge.active {
  animation: u1LowHpPulse 1.1s ease-in-out infinite;
}

/* Top Edge-to-Edge 4px XP Ribbon + Tiny Level Badge at Right End */
.u1-xp-ribbon-wrap {
  position: absolute;
  top: var(--safe-top);
  left: 0;
  right: 0;
  z-index: 6;
}

.u1-xp-ribbon-track {
  width: 100%;
  height: 4px;
  background: rgba(8, 12, 22, 0.55);
  overflow: hidden;
}

.u1-xp-ribbon-fill {
  height: 100%;
  background: linear-gradient(90deg, #35c4a0, #7ef5d4);
  box-shadow: 0 0 10px rgba(102, 240, 200, 0.7);
  transition: width 180ms var(--ease-smooth);
}

.u1-xp-lv-tag {
  position: absolute;
  top: 6px;
  right: 10px;
  font-size: 11px;
  font-weight: 800;
  color: #b7fff0;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.8);
  letter-spacing: 0.02em;
}

/* Top Floating Row — Zero Boxes! */
.u1-hud-top {
  position: relative;
  z-index: 5;
  padding: calc(14px + var(--safe-top)) 12px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-hud-header-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: start;
  gap: 6px;
}

.u1-hud-left-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  min-width: 0;
}

.u1-hud-pause-btn {
  pointer-events: auto;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(12, 16, 28, 0.44);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.36);
  transition: transform 200ms var(--ease-spring), background-color 160ms ease;
}

.u1-hud-pause-btn:active {
  transform: scale(0.9);
  background: rgba(12, 16, 28, 0.7);
}

/* Center Boxless Clock: Moon Icon + Large Numeric Time + Tiny 3/6/9/12 Dots */
.u1-hud-clock-float {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 2px;
}

.u1-hud-clock-main {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.u1-clock-moon-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.75));
  transition: color 350ms ease;
}

.u1-hud-clock-digits {
  font-size: 27px;
  font-weight: 900;
  line-height: 1;
  color: #ffffff;
  letter-spacing: -0.02em;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.92), 0 1px 2px rgba(0, 0, 0, 0.98);
}

.u1-clock-dots {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 5px;
}

.u1-clock-milestone {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.28);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
  transition: background-color 250ms ease, transform 250ms ease;
}

.u1-clock-milestone.passed {
  background: rgba(255, 232, 184, 0.92);
}

.u1-clock-milestone.boss {
  width: 6px;
  height: 6px;
  background: rgba(255, 107, 94, 0.65);
}

.u1-clock-milestone.boss.passed {
  background: #ffd166;
  transform: scale(1.25);
}

/* Right Floating Counters — Pure Icon + Number (No Background Box!) */
.u1-hud-right-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  padding-top: 20px;
}

.u1-float-stat {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.95), 0 0 2px rgba(0, 0, 0, 0.98);
}

.u1-float-stat.silver {
  color: #ffe094;
}

/* Compact Borderless Round Skill Icons (Top-Left, Dots for Stars) */
.u1-skill-rows {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: flex-start;
}

.u1-skill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  max-width: 100%;
}

.u1-mini-orb {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.u1-mini-circle {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: rgba(12, 16, 28, 0.56);
  backdrop-filter: blur(8px);
  color: #f4f7ff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
}

.u1-mini-circle.passive {
  background: rgba(20, 48, 44, 0.62);
  color: #9bf2da;
}

.u1-mini-circle.evolved {
  background: radial-gradient(circle at 35% 30%, #ff9d5c, #b72b2b);
  color: #fff8e6;
  box-shadow: 0 0 10px rgba(255, 134, 72, 0.72);
}

.u1-mini-dots {
  display: flex;
  gap: 2px;
}

.u1-mini-dot {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
}

.u1-mini-dot.evolved {
  width: 12px;
  border-radius: 999px;
  background: #ffd166;
}

/* Character-Feet Floating HP Bar (Centered below Player Anchor) */
.u1-feet-hp {
  position: absolute;
  left: 50%;
  top: calc(52% + 28px);
  transform: translateX(-50%);
  width: 58px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  pointer-events: none;
  z-index: 4;
}

.u1-feet-hp-track {
  position: relative;
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: rgba(10, 12, 20, 0.78);
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.75);
}

.u1-feet-hp-fill {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: 999px;
  background: linear-gradient(90deg, #e04242, #ff6b6b);
  transition: width 150ms ease;
}

.u1-feet-hp-fill.healthy {
  background: linear-gradient(90deg, #35c989, #6ef0b4);
}

.u1-feet-shield-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  background: #8be2ff;
  border-left: 1px solid #ffffff;
}

/* Contextual Floating Boss Bar (Sleek, Borderless Frosted Pill) */
.u1-boss-float {
  margin: 2px 4px 0;
  padding: 10px 14px;
  border-radius: 18px;
  background: rgba(28, 12, 18, 0.76);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45), 0 0 24px rgba(224, 68, 60, 0.24);
  animation: u1ScreenIn 240ms var(--ease-smooth) both;
}

.u1-boss-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.u1-boss-name {
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1;
  color: #ffe4dc;
}

.u1-boss-phase-tag {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(232, 69, 60, 0.34);
  color: #ffb8b0;
}

.u1-boss-hp-num {
  font-size: 11px;
  font-weight: 700;
  color: rgba(255, 224, 214, 0.8);
}

.u1-boss-track {
  height: 7px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.48);
  overflow: hidden;
}

.u1-boss-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #b82127, #ef5244, #ff8f6b);
  transition: width 160ms linear;
}

.u1-boss-quote {
  margin-top: 6px;
  font-size: 11px;
  font-weight: 500;
  color: rgba(255, 224, 214, 0.76);
  text-align: center;
}

/* Contextual Defense Event Floating Pill */
.u1-event-float {
  margin: 2px 4px 0;
  padding: 9px 13px;
  border-radius: 18px;
  background: rgba(14, 22, 38, 0.76);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.42);
  display: flex;
  align-items: center;
  gap: 10px;
  animation: u1ScreenIn 240ms var(--ease-smooth) both;
}

.u1-event-ico {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(60, 212, 168, 0.18);
  color: var(--accent-jade);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-event-body {
  flex: 1 1 auto;
  min-width: 0;
}

.u1-event-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 5px;
}

.u1-event-time {
  color: var(--accent-jade);
  font-weight: 800;
}

.u1-event-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.u1-event-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #3cd4a8, #88f7d6);
  transition: width 160ms linear;
}

.u1-event-dir {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 10px;
  font-weight: 800;
  color: #a6f7df;
}

.u1-perf-chip {
  align-self: flex-start;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(8, 12, 22, 0.62);
  color: #88f7be;
  font-size: 10px;
  font-weight: 700;
}

/* Bottom Glass Action Buttons with Circular SVG Ring Gauges */
.u1-hud-bottom {
  position: relative;
  z-index: 5;
  padding: 0 calc(18px + var(--safe-right)) calc(24px + var(--safe-bottom)) calc(18px + var(--safe-left));
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
}

.u1-hud.left-hand .u1-hud-bottom {
  justify-content: flex-start;
}

.u1-action-cluster {
  display: flex;
  align-items: flex-end;
  gap: 14px;
}

.u1-hud.left-hand .u1-action-cluster {
  flex-direction: row-reverse;
}

.u1-glass-orb-btn {
  pointer-events: auto;
  position: relative;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(14, 20, 36, 0.56);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  color: #ffffff;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.16);
  transition: transform 220ms var(--ease-spring), background-color 180ms ease;
}

.u1-glass-orb-btn:active:not(:disabled) {
  transform: scale(0.88);
}

.u1-dash-btn {
  width: 62px;
  height: 62px;
  min-width: 56px;
  min-height: 56px;
}

.u1-ult-btn {
  width: 78px;
  height: 78px;
  min-width: 56px;
  min-height: 56px;
}

.u1-ult-btn.ready {
  background: radial-gradient(circle at 35% 28%, var(--sect-color), rgba(22, 16, 30, 0.88) 92%);
  animation: u1UltReadyPulse 1.6s ease-in-out infinite;
}

.u1-ring-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  pointer-events: none;
}

.u1-ring-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.14);
  stroke-width: 3.5;
}

.u1-ring-progress {
  fill: none;
  stroke: var(--sect-color);
  stroke-width: 3.5;
  stroke-linecap: round;
  transition: stroke-dashoffset 140ms linear;
}

.u1-dash-btn .u1-ring-progress {
  stroke: #8ce4ff;
}

.u1-orb-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
}

.u1-orb-label {
  font-size: 11px;
  font-weight: 800;
  line-height: 1;
}

.u1-orb-sub {
  font-size: 10px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.1;
}

.u1-orb-cd-mask {
  position: absolute;
  inset: 4px;
  z-index: 2;
  border-radius: 50%;
  background: rgba(8, 12, 22, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
}

.u1-charge-pip {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 3;
  min-width: 20px;
  height: 20px;
  border-radius: 999px;
  background: var(--sect-color);
  color: var(--sect-contrast);
  font-size: 11px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
}

/* Transient Effects */
.u1-hurt-vignette {
  position: absolute;
  inset: 0;
  z-index: 20;
  pointer-events: none;
  box-shadow: inset 0 0 60px 20px rgba(224, 42, 42, 0.78);
  opacity: 0;
  transition: opacity 150ms ease;
}

.u1-hurt-vignette.active {
  opacity: 1;
}

.u1-cutin-banner {
  position: absolute;
  left: 0;
  right: 0;
  top: 34%;
  z-index: 45;
  pointer-events: none;
  padding: 20px 24px;
  background: linear-gradient(90deg, transparent, rgba(10, 14, 26, 0.92) 20%, rgba(10, 14, 26, 0.92) 80%, transparent);
  text-align: center;
  animation: u1ScreenIn 200ms var(--ease-spring) both;
}

.u1-cutin-tag {
  font-size: 12px;
  font-weight: 800;
  color: var(--sect-color);
  letter-spacing: 0.2em;
}

.u1-cutin-name {
  font-family: var(--font-display);
  font-size: 46px;
  line-height: 1.05;
  color: #ffffff;
  text-shadow: 0 4px 22px var(--sect-glow);
}

/* =====================================================================
   5. LEVEL-UP — Bottom-Rising 3 Tall Vertical Cards + Suction Animation
   ===================================================================== */
.u1-lu-backdrop {
  position: absolute;
  inset: 0;
  z-index: 30;
  pointer-events: auto;
  background: linear-gradient(180deg, rgba(8, 11, 22, 0.35) 0%, rgba(8, 11, 22, 0.88) 55%, rgba(8, 11, 22, 0.96) 100%);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: calc(16px + var(--safe-top)) 12px calc(22px + var(--safe-bottom));
  gap: 14px;
}

.u1-lu-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.u1-lu-title-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.u1-lu-title {
  font-family: var(--font-display);
  font-size: 34px;
  line-height: 1;
  color: #ffffff;
  text-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
}

.u1-lu-queue-pill {
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-size: 11px;
  font-weight: 800;
}

.u1-lu-sub {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
}

.u1-lu-banish-banner {
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(224, 71, 66, 0.24);
  color: #ffb4ae;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  align-self: center;
}

.u1-lu-cards-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(5px, 2vw, 9px);
  align-items: stretch;
  width: 100%;
}

.u1-lu-cards-row.count-4 {
  grid-template-columns: repeat(2, 1fr);
}

.u1-lu-vcard {
  --card-glow: rgba(124, 156, 255, 0.42);
  --card-accent: #7c9cff;

  position: relative;
  min-height: 296px;
  padding: 16px 10px 14px;
  border-radius: 22px;
  background: linear-gradient(180deg, rgba(28, 37, 66, 0.92) 0%, rgba(16, 22, 40, 0.96) 100%);
  box-shadow:
    0 16px 34px rgba(0, 0, 0, 0.52),
    0 0 26px -6px var(--card-glow),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  overflow: hidden;
  animation: u1CardBounceIn 260ms var(--ease-spring) backwards;
  transition: transform 200ms var(--ease-spring), opacity 180ms ease;
}

.u1-lu-vcard::before {
  content: '';
  position: absolute;
  top: 0;
  left: 14%;
  right: 14%;
  height: 3px;
  border-radius: 999px;
  background: var(--card-accent);
  box-shadow: 0 0 16px 2px var(--card-glow);
}

.u1-lu-vcard:active {
  transform: scale(0.95);
}

.u1-lu-vcard.grade-new {
  --card-accent: #3cd4a8;
  --card-glow: rgba(60, 212, 168, 0.46);
}

.u1-lu-vcard.grade-upgrade {
  --card-accent: #7da2ff;
  --card-glow: rgba(125, 162, 255, 0.42);
}

.u1-lu-vcard.grade-evolve {
  --card-accent: #ff7e54;
  --card-glow: rgba(255, 126, 84, 0.58);
}

.u1-lu-vcard.grade-sect {
  --card-accent: #b589ff;
  --card-glow: rgba(181, 137, 255, 0.52);
}

.u1-lu-vcard.banish-mode {
  box-shadow: 0 0 0 2px var(--accent-crimson), 0 12px 26px rgba(224, 71, 66, 0.35);
}

.u1-lu-vcard.absorbing {
  animation: u1CardAbsorb 230ms var(--ease-smooth) forwards;
  z-index: 5;
}

.u1-lu-vcard.dimmed {
  opacity: 0.25;
  transform: scale(0.94);
}

.u1-lu-grade-tag {
  font-size: 10px;
  font-weight: 800;
  color: var(--card-accent);
  letter-spacing: 0.04em;
}

.u1-lu-orb {
  width: 56px;
  height: 56px;
  border-radius: 18px;
  background: radial-gradient(circle at 30% 25%, var(--card-glow), rgba(10, 14, 26, 0.85) 88%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px -4px var(--card-glow);
  margin: 2px 0;
}

.u1-lu-name {
  font-size: 15px;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.2;
}

.u1-lu-star-dots {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.u1-lu-sdot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.16);
}

.u1-lu-sdot.filled {
  background: var(--card-accent);
}

.u1-lu-sdot.next {
  background: #ffffff;
  box-shadow: 0 0 8px #ffffff;
}

.u1-lu-desc {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: rgba(242, 245, 255, 0.9);
  line-height: 1.4;
  word-break: keep-all;
}

.u1-lu-partner {
  font-size: 10px;
  font-weight: 700;
  color: #ffb89c;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(255, 126, 84, 0.16);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u1-lu-utility-row {
  display: flex;
  justify-content: center;
  gap: 10px;
}

/* =====================================================================
   6. BOTTOM SHEETS (Pause, Settings, Records)
   ===================================================================== */
.u1-sheet-backdrop {
  position: absolute;
  inset: 0;
  z-index: 35;
  pointer-events: auto;
  background: rgba(6, 9, 18, 0.66);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.u1-sheet-panel {
  width: 100%;
  max-height: 86%;
  border-radius: 26px 26px 0 0;
  background: var(--surface-sheet);
  backdrop-filter: blur(24px) saturate(140%);
  -webkit-backdrop-filter: blur(24px) saturate(140%);
  box-shadow: 0 -16px 46px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: u1SheetUp 250ms var(--ease-smooth) both;
}

.u1-sheet-handle {
  width: 40px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.22);
  margin: 10px auto 4px;
  flex-shrink: 0;
}

.u1-sheet-head {
  padding: 6px 20px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.u1-sheet-title {
  font-family: var(--font-display);
  font-size: 28px;
  line-height: 1.05;
  color: #ffffff;
}

.u1-sheet-sub {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-top: 2px;
}

.u1-sheet-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 20px 14px;
  scrollbar-width: none;
}

.u1-sheet-body::-webkit-scrollbar {
  display: none;
}

.u1-sheet-foot {
  padding: 12px 20px calc(18px + var(--safe-bottom));
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.u1-sheet-foot-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

/* Pause Sheet Equipment & Stat Chips */
.u1-section-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-muted);
  margin: 12px 0 8px;
  letter-spacing: 0.02em;
}

.u1-equip-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.u1-equip-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.06);
  min-width: 0;
}

.u1-equip-chip.empty {
  opacity: 0.35;
}

.u1-equip-icon {
  width: 32px;
  height: 32px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-equip-icon.passive {
  background: rgba(60, 212, 168, 0.16);
  color: var(--accent-jade);
}

.u1-equip-name {
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-equip-meta {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
}

.u1-stat-pills {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7px;
  margin-top: 10px;
}

.u1-stat-pill {
  padding: 9px 6px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  text-align: center;
}

.u1-stat-pill-k {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
}

.u1-stat-pill-v {
  font-size: 14px;
  font-weight: 800;
  color: #ffffff;
  margin-top: 2px;
}

/* Settings Rows & Modern Switches */
.u1-setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.06);
  margin-bottom: 6px;
}

.u1-setting-name {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
}

.u1-setting-desc {
  font-size: 11px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.u1-switch {
  position: relative;
  width: 52px;
  height: 30px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  transition: background-color 200ms ease;
  flex-shrink: 0;
}

.u1-switch::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
  transition: transform 220ms var(--ease-spring);
}

.u1-switch.on {
  background: var(--accent-jade);
}

.u1-switch.on::after {
  transform: translateX(22px);
}

.u1-slider {
  width: 138px;
  accent-color: var(--sect-color);
  height: 28px;
}

.u1-mini-seg {
  display: inline-flex;
  padding: 3px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  gap: 2px;
}

.u1-mini-seg-btn {
  padding: 7px 11px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
  color: var(--text-secondary);
  transition: background-color 160ms ease, color 160ms ease;
}

.u1-mini-seg-btn.active {
  background: #ffffff;
  color: #0e1324;
}

/* =====================================================================
   7. TRAINING DOJO — Modern 2-Column Borderless Card Grid
   ===================================================================== */
.u1-training-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(7px, 2.4vw, 10px);
  width: 100%;
}

.u1-upg-card {
  width: 100%;
  text-align: left;
  padding: 13px 13px 12px;
  border-radius: 20px;
  background: rgba(24, 33, 58, 0.72);
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.07);
  transition: transform 200ms var(--ease-spring), background-color 180ms ease, box-shadow 180ms ease;
}

.u1-upg-card:active:not([aria-disabled="true"]) {
  transform: scale(0.95);
}

.u1-upg-card.affordable {
  background: linear-gradient(160deg, rgba(34, 46, 80, 0.92) 0%, rgba(22, 31, 56, 0.88) 100%);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.13);
}

.u1-upg-card.maxed {
  background: rgba(20, 38, 42, 0.56);
  opacity: 0.78;
}

.u1-upg-top {
  display: flex;
  align-items: center;
  gap: 9px;
}

.u1-upg-icon {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.09);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-upg-card.affordable .u1-upg-icon {
  background: var(--sect-glow);
  color: #ffffff;
}

.u1-upg-name {
  font-size: 14px;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.2;
}

.u1-upg-desc {
  font-size: 11px;
  font-weight: 500;
  color: var(--text-secondary);
  margin-top: 1px;
}

.u1-upg-bars {
  display: flex;
  gap: 4px;
}

.u1-upg-seg {
  flex: 1 1 0;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
}

.u1-upg-seg.filled {
  background: var(--sect-color);
}

.u1-upg-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 700;
}

.u1-upg-lv {
  color: var(--text-muted);
}

.u1-upg-price {
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(240, 201, 117, 0.16);
  color: var(--accent-silver);
  font-weight: 800;
}

.u1-upg-price.cant {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-muted);
}

.u1-upg-price.max {
  background: rgba(60, 212, 168, 0.16);
  color: var(--accent-jade);
}

/* =====================================================================
   8. RESULT SCREEN — Dramatic Full-Bleed Victory / Defeat Summary
   ===================================================================== */
.u1-result-screen.victory {
  background-image:
    radial-gradient(circle at 50% 0%, rgba(247, 183, 79, 0.34) 0%, transparent 52%),
    linear-gradient(180deg, #1a1e34 0%, #0d1222 48%, #080b16 100%);
}

.u1-result-screen.defeat {
  background-image:
    radial-gradient(circle at 50% 0%, rgba(214, 58, 58, 0.36) 0%, transparent 52%),
    linear-gradient(180deg, #21121d 0%, #0f1120 48%, #080b16 100%);
}

.u1-result-hero {
  padding: calc(28px + var(--safe-top)) 20px 14px;
  text-align: center;
  flex-shrink: 0;
}

.u1-result-tag {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.u1-result-title {
  font-family: var(--font-display);
  font-size: 46px;
  line-height: 1;
  color: #ffffff;
}

.u1-result-sub {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  margin-top: 6px;
}

.u1-result-celebrate {
  margin-bottom: 12px;
  padding: 11px 14px;
  border-radius: 16px;
  background: rgba(60, 212, 168, 0.14);
  color: #9bf7db;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.u1-result-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
  margin-bottom: 12px;
}

.u1-metric-card {
  padding: 13px 14px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.06);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.u1-metric-k {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
}

.u1-metric-v {
  font-size: 22px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
}

.u1-metric-v.silver {
  color: var(--accent-silver);
}

.u1-dmg-card {
  padding: 14px 15px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.05);
}

.u1-dmg-row {
  display: grid;
  grid-template-columns: 34px 1fr auto;
  gap: 10px;
  align-items: center;
  padding: 8px 0;
}

.u1-dmg-track {
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
  margin-top: 5px;
}

.u1-dmg-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--sect-color), #ff7b72);
}

.u1-dmg-right {
  text-align: right;
  font-size: 13px;
  font-weight: 800;
  color: #ffffff;
}

.u1-dmg-sub {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
}

/* Toast Notification — QA-003 Safe Zone BELOW Top HUD (never overlaps clock/kills/skills/boss!) */
.u1-toast {
  position: absolute;
  left: 16px;
  right: 16px;
  width: fit-content;
  margin-inline: auto;
  top: calc(134px + var(--safe-top));
  z-index: 60;
  max-width: calc(100% - 32px);
  padding: 9px 16px;
  border-radius: 999px;
  background: rgba(14, 19, 34, 0.90);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  pointer-events: none;
  animation: u1ScreenIn 200ms var(--ease-spring) both;
}

.u1-root.has-top-banner .u1-toast {
  top: calc(194px + var(--safe-top));
}

/* =====================================================================
   9. U1_3 ADDITIONS: Portraits, 3D HUD Scrim, Boss Entry, Onboarding, Story, Codex, 3-Size Responsive
   ===================================================================== */
/* Whisper-soft top gradient scrim for 3D bright floor & lantern glare readability (zero box!) */
.u1-hud-top-scrim {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: calc(106px + var(--safe-top));
  background: linear-gradient(180deg, rgba(8, 11, 22, 0.54) 0%, rgba(8, 11, 22, 0.18) 62%, rgba(8, 11, 22, 0) 100%);
  pointer-events: none;
  z-index: 2;
}

.u1-hud-clock-digits {
  -webkit-text-stroke: 0.45px rgba(8, 11, 22, 0.65);
}

.u1-float-stat {
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.98), 0 0 10px rgba(8, 11, 22, 0.85);
}

.u1-boss-float {
  padding: 8px 13px;
}

/* Dramatic One-Shot Boss Entry Banner */
.u1-boss-entry-banner {
  position: absolute;
  left: 16px;
  right: 16px;
  top: 23%;
  z-index: 44;
  pointer-events: none;
  padding: 16px 18px;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(36, 10, 16, 0.92), rgba(14, 12, 24, 0.88));
  backdrop-filter: blur(12px);
  text-align: center;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.58), 0 0 36px rgba(224, 68, 60, 0.36);
  animation: u1ScreenIn 240ms var(--ease-spring) both;
}

.u1-boss-entry-tag {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.22em;
  color: #ff8a80;
}

.u1-boss-entry-name {
  font-family: var(--font-display);
  font-size: 40px;
  line-height: 1.05;
  color: #fff6f2;
  text-shadow: 0 4px 18px rgba(224, 68, 60, 0.65);
  margin-top: 2px;
}

.u1-boss-entry-quote {
  margin-top: 6px;
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 226, 218, 0.9);
}

/* Portrait Slots (3:4 hero showcase + circular mini avatar) */
.u1-portrait-hero-box {
  position: relative;
  width: clamp(150px, 46vw, 206px);
  aspect-ratio: 3 / 4;
  max-height: 268px;
  border-radius: 24px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 42%, var(--sect-glow), rgba(14, 19, 34, 0.45) 75%);
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.5), 0 0 32px -6px var(--sect-glow);
}

.u1-portrait-hero-box.has-photo {
  background: #f5efe4;
}

.u1-portrait-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.u1-portrait-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 16%;
  opacity: 0;
  transition: opacity 220ms ease;
}

.u1-portrait-img.loaded {
  opacity: 1;
}

.u1-portrait-avatar {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  background: radial-gradient(circle at 40% 35%, var(--sect-glow), rgba(16, 22, 38, 0.92));
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4), inset 0 0 0 1.5px rgba(255, 255, 255, 0.18);
}

.u1-portrait-avatar .u1-portrait-img {
  object-position: 50% 50%;
}

.u1-result-head-flex {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  max-width: 100%;
}

.u1-result-avatar-wrap {
  width: 56px;
  height: 56px;
  flex-shrink: 0;
}

.u1-result-outro {
  margin-top: 8px;
  font-size: 12px;
  font-weight: 500;
  color: rgba(255, 240, 212, 0.86);
  line-height: 1.4;
}

.u1-result-rays {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.35;
}

.u1-result-screen.victory .u1-result-rays {
  background: conic-gradient(from 180deg at 50% -10%, transparent 0deg, rgba(255, 224, 150, 0.35) 16deg, transparent 34deg, rgba(255, 206, 120, 0.28) 54deg, transparent 74deg);
}

.u1-sheet-avatar-wrap {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
}

.u1-lu-avatar-wrap {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
}

.u1-lu-utility-hint {
  text-align: center;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  margin-top: -6px;
}

/* First-Run Onboarding Speech Bubbles */
.u1-coach-layer {
  position: absolute;
  inset: 0;
  z-index: 50;
  pointer-events: none;
}

.u1-coach-bubble {
  position: absolute;
  pointer-events: auto;
  width: min(296px, calc(100% - 28px));
  padding: 13px 15px 11px;
  border-radius: 18px;
  background: rgba(18, 25, 46, 0.94);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.56), 0 0 0 1.2px rgba(255, 255, 255, 0.14);
  animation: u1ScreenIn 220ms var(--ease-spring) both;
}

.u1-coach-bubble.pos-bottom-right {
  right: 14px;
  bottom: calc(114px + var(--safe-bottom));
}

.u1-coach-bubble.pos-bottom-left {
  left: 14px;
  bottom: calc(114px + var(--safe-bottom));
}

.u1-coach-bubble.pos-levelup {
  left: 0;
  right: 0;
  margin-inline: auto;
  top: calc(18px + var(--safe-top));
}

.u1-coach-bubble.pos-top {
  left: 0;
  right: 0;
  margin-inline: auto;
  top: calc(136px + var(--safe-top));
}

.u1-coach-title {
  font-size: 13px;
  font-weight: 800;
  color: var(--sect-color);
  margin-bottom: 4px;
}

.u1-coach-body {
  font-size: 12px;
  font-weight: 500;
  color: rgba(244, 246, 255, 0.92);
  line-height: 1.45;
  word-break: keep-all;
}

.u1-coach-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
}

.u1-coach-btn {
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.u1-coach-btn.muted {
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.06);
}

.u1-coach-btn.primary {
  background: var(--sect-color);
  color: var(--sect-contrast);
}

/* Pre-Run 3-Cut Story Screen */
.u1-story-screen {
  background: #080b16;
  justify-content: space-between;
}

.u1-story-stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  cursor: pointer;
}

.u1-story-art-svg,
.u1-story-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.u1-story-photo {
  opacity: 0;
  transition: opacity 240ms ease;
}

.u1-story-photo.loaded {
  opacity: 1;
}

.u1-story-disciple-wrap {
  position: absolute;
  left: 50%;
  top: 42%;
  transform: translate(-50%, -50%);
  z-index: 2;
}

.u1-story-vignette {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(8, 11, 22, 0.68) 0%, rgba(8, 11, 22, 0.08) 38%, rgba(8, 11, 22, 0.92) 78%, #080b16 100%);
  pointer-events: none;
}

.u1-story-top {
  position: relative;
  z-index: 4;
  padding: calc(12px + var(--safe-top)) 16px 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.u1-story-progress {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.u1-story-prog-seg {
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.22);
  overflow: hidden;
}

.u1-story-prog-fill {
  height: 100%;
  width: 0%;
  background: #ffffff;
  transition: width 260ms var(--ease-smooth);
}

.u1-story-prog-fill.done,
.u1-story-prog-fill.active {
  width: 100%;
}

.u1-story-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.u1-story-chapter-tag {
  font-size: 13px;
  font-weight: 700;
  color: rgba(255, 245, 232, 0.85);
}

.u1-story-skip {
  min-height: 40px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 12px;
}

.u1-story-bottom {
  position: relative;
  z-index: 4;
  padding: 0 20px calc(22px + var(--safe-bottom));
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.u1-story-caption-card {
  padding: 18px 18px 20px;
  border-radius: 22px;
  background: rgba(16, 22, 40, 0.84);
  backdrop-filter: blur(18px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.u1-story-step-num {
  font-size: 11px;
  font-weight: 800;
  color: var(--sect-color);
  margin-bottom: 6px;
  letter-spacing: 0.08em;
}

.u1-story-text {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.55;
  word-break: keep-all;
}

/* Codex & Achievements Hub */
.u1-hub-sheet {
  max-height: 90%;
}

.u1-codex-cats {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.u1-codex-pill {
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 700;
}

.u1-codex-pill.active {
  background: var(--sect-color);
  color: var(--sect-contrast);
}

.u1-codex-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-codex-card,
.u1-ach-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 12px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.06);
}

.u1-ach-card {
  flex-direction: column;
  align-items: stretch;
  gap: 0;
}

.u1-ach-card.done {
  background: rgba(60, 212, 168, 0.1);
}

/* =====================================================================
   10. 3-SIZE RESPONSIVE RULES (360x740 compact / 390x844 base / 430x932 large)
   ===================================================================== */
@media (max-height: 760px), (max-width: 370px) {
  .u1-title-hero {
    padding-top: calc(44px + var(--safe-top));
  }
  .u1-title-logo-main {
    font-size: 54px;
  }
  .u1-title-logo-sub {
    font-size: 27px;
  }
  .u1-title-lower {
    gap: 12px;
    padding-bottom: calc(10px + var(--safe-bottom));
  }
  .u1-char-portrait-zone {
    min-height: 156px;
  }
  .u1-portrait-hero-box {
    width: 136px;
    max-height: 182px;
  }
  .u1-char-info-sheet {
    padding: 13px 14px 12px;
    gap: 7px;
  }
  .u1-char-sect-big {
    font-size: 30px;
  }
  .u1-dots-row {
    padding: 8px 0 2px;
  }
  .u1-lu-vcard {
    min-height: 244px;
    padding: 12px 8px 11px;
    gap: 6px;
  }
  .u1-lu-orb {
    width: 46px;
    height: 46px;
  }
  .u1-lu-name {
    font-size: 13px;
  }
  .u1-lu-desc {
    font-size: 11.5px;
    line-height: 1.35;
  }
  .u1-lu-title {
    font-size: 28px;
  }
  .u1-result-hero {
    padding-top: calc(16px + var(--safe-top));
    padding-bottom: 10px;
  }
  .u1-result-title {
    font-size: 36px;
  }
  .u1-metric-card {
    padding: 10px 12px;
  }
  .u1-metric-v {
    font-size: 19px;
  }
  .u1-upg-card {
    padding: 10px 10px 9px;
  }
  .u1-upg-name {
    font-size: 13px;
  }
}

@media (min-width: 415px) and (min-height: 880px) {
  .u1-title-hero {
    padding-top: calc(92px + var(--safe-top));
  }
  .u1-portrait-hero-box {
    width: 224px;
    max-height: 298px;
  }
  .u1-lu-vcard {
    min-height: 320px;
    padding: 18px 12px 16px;
  }
}

/* =====================================================================
   11. U1_4 ADDITIONS: Full-Bleed Top-60% Sect Select, 4-Tab Hub, Skill Icons,
       Evo Guide, Result Big CTA & New Record, Training Buy Pop & Deficit,
       Accessibility (Text Scale + Colorblind Rim), Fluid 320~430 x 640~932
   ===================================================================== */

/* Title Screen Daily Challenge Top-Right Pill */
.u1-title-top-actions {
  position: relative;
  z-index: 4;
  display: flex;
  justify-content: flex-end;
  padding: calc(12px + var(--safe-top)) clamp(12px, 4vw, 18px) 0;
}

.u1-daily-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 38px;
  padding: 6px 13px;
  border-radius: 999px;
  background: rgba(224, 71, 66, 0.24);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: #ffe3de;
  font-size: 12px;
  font-weight: 800;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.16);
  transition: transform 200ms var(--ease-spring), background-color 180ms ease;
}

.u1-daily-pill-btn:active {
  transform: scale(0.94);
}

.u1-daily-pill-btn.done {
  background: rgba(60, 212, 168, 0.22);
  color: #a9f9e1;
}

/* Full-Bleed Top-60% Character Select Showcase */
.u1-char-fullbleed-screen {
  position: absolute;
  inset: 0;
  background: #080b16;
  overflow: hidden;
  touch-action: pan-y;
}

.u1-char-hero-layer {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 62%;
  z-index: 1;
  overflow: hidden;
  background: #080b16;
}

.u1-portrait-fullbleed {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 34%, var(--sect-glow), #090d1a 76%);
}

.u1-portrait-fullbleed .u1-portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 14%;
}

.u1-portrait-fullbleed.locked .u1-portrait-img,
.u1-portrait-fullbleed.locked .u1-portrait-fallback,
.u1-portrait-fullbleed.is-locked .u1-portrait-img,
.u1-portrait-fullbleed.is-locked .u1-portrait-fallback {
  filter: brightness(0.16) contrast(1.42) saturate(0.18);
  transform: scale(1.03);
}

.u1-char-hero-sect-wash {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 50% 8%, var(--sect-glow) 0%, transparent 58%),
    radial-gradient(ellipse at 50% 96%, var(--sect-glow) 0%, transparent 48%);
  opacity: 0.48;
  mix-blend-mode: screen;
}

.u1-char-hero-fade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(180deg,
      rgba(8, 11, 22, 0.78) 0%,
      rgba(8, 11, 22, 0.36) 15%,
      rgba(8, 11, 22, 0) 34%,
      rgba(8, 11, 22, 0) 48%,
      rgba(8, 11, 22, 0.56) 74%,
      rgba(8, 11, 22, 0.94) 90%,
      #080b16 100%);
}

.u1-char-silhouette-badge {
  position: absolute;
  left: 50%;
  top: 46%;
  transform: translate(-50%, -50%);
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  max-width: 80%;
  pointer-events: none;
}

.u1-char-lock-circle {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: rgba(12, 16, 28, 0.82);
  backdrop-filter: blur(12px);
  color: #ffb8b0;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.65), inset 0 0 0 1.5px rgba(255, 168, 160, 0.34);
}

.u1-char-lock-caption {
  padding: 6px 13px;
  border-radius: 999px;
  background: rgba(12, 16, 28, 0.84);
  backdrop-filter: blur(10px);
  color: #ffd3ce;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55);
}

.u1-char-topbar {
  position: relative;
  z-index: 6;
}

.u1-char-topbar .u1-topbar-title,
.u1-char-topbar .u1-topbar-sub {
  text-shadow: 0 2px 10px rgba(4, 7, 15, 0.95), 0 1px 3px rgba(4, 7, 15, 0.98);
}

.u1-char-topbar .u1-topbar-sub {
  color: rgba(246, 248, 255, 0.92);
  font-weight: 700;
}

.u1-char-top-btn {
  background: rgba(8, 11, 22, 0.54);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.u1-char-fullbleed-screen .u1-swipe-arrow {
  top: 31%;
  z-index: 7;
  background: rgba(8, 11, 22, 0.54);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.44);
}

.u1-char-lower-stack {
  position: relative;
  z-index: 5;
  margin-top: auto;
  padding: 0 clamp(10px, 3.6vw, 18px) calc(12px + var(--safe-bottom));
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 100%;
  overflow: hidden;
}

.u1-char-fullbleed-screen .u1-char-info-sheet {
  background: rgba(13, 18, 34, 0.84);
  padding: clamp(12px, 3.5vw, 16px) clamp(12px, 4vw, 16px);
  gap: 8px;
}

.u1-char-cta-bar {
  display: flex;
  width: 100%;
}

@keyframes u1SlideFromRight {
  from {
    opacity: 0.35;
    transform: translateX(34px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes u1SlideFromLeft {
  from {
    opacity: 0.35;
    transform: translateX(-34px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.slide-from-right {
  animation: u1SlideFromRight 240ms var(--ease-smooth) both;
}

.slide-from-left {
  animation: u1SlideFromLeft 240ms var(--ease-smooth) both;
}

/* Skill Icon WebP Slot (with instant SVG fallback) */
.u1-skill-icon-slot {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-skill-icon-fallback {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.u1-skill-icon-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0;
  transition: opacity 160ms ease;
}

.u1-skill-icon-img.loaded {
  opacity: 1;
}

/* 4-Tab Records / Codex / Achievements / Daily Hub */
.u1-seg-4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.u1-seg-4 .u1-seg-pill-btn {
  min-height: 40px;
  font-size: 12px;
  padding: 0 4px;
}

.u1-codex-card.unseen {
  opacity: 0.62;
  background: rgba(255, 255, 255, 0.035);
}

.u1-claim-btn {
  min-height: 34px;
  padding: 6px 11px;
  border-radius: 999px;
  background: linear-gradient(135deg, #3cd4a8 0%, #22a885 100%);
  color: #062119;
  font-size: 11px;
  font-weight: 800;
  white-space: nowrap;
  flex-shrink: 0;
  box-shadow: 0 4px 14px rgba(60, 212, 168, 0.36);
  transition: transform 180ms var(--ease-spring);
}

.u1-claim-btn:active {
  transform: scale(0.93);
}

.u1-daily-hero-card {
  padding: 15px;
  border-radius: 20px;
  background:
    radial-gradient(circle at 88% 12%, rgba(224, 71, 66, 0.22), transparent 55%),
    rgba(24, 32, 56, 0.78);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.u1-daily-rule-box {
  padding: 11px 13px;
  border-radius: 15px;
  background: rgba(8, 12, 24, 0.56);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* Pause Sheet Evolution Combination Guide */
.u1-evo-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-evo-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 11px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.05);
  font-size: 12px;
  color: var(--text-secondary);
}

.u1-evo-row.ready {
  background: rgba(60, 212, 168, 0.12);
  color: #e4fff6;
}

.u1-evo-row.awakened {
  background: rgba(255, 126, 84, 0.14);
  color: #ffe2d6;
}

.u1-evo-pair {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u1-evo-pair strong {
  color: #ffffff;
}

/* Result Screen Big '한 판 더' CTA + New Record + Bar Animation */
.u1-result-cta-stack {
  flex-direction: column;
  gap: 8px;
}

.u1-result-primary-cta {
  width: 100%;
  min-height: 58px;
  font-size: 19px;
  letter-spacing: 0.04em;
  border-radius: 22px;
}

.u1-result-secondary-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
}

.u1-result-secondary-row .u1-btn {
  min-height: 46px;
  font-size: 14px;
  padding: 10px 12px;
  border-radius: 16px;
}

.u1-metric-card.new-record {
  background: linear-gradient(145deg, rgba(60, 212, 168, 0.18), rgba(255, 255, 255, 0.06));
  box-shadow: inset 0 0 0 1px rgba(60, 212, 168, 0.34);
}

.u1-new-rec-chip {
  display: inline-block;
  font-style: normal;
  margin-left: 4px;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--accent-jade);
  color: #062119;
  font-size: 10px;
  font-weight: 800;
}

.u1-celebrate-line {
  line-height: 1.35;
}

@keyframes u1BarGrow {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

.u1-dmg-fill {
  transform-origin: left center;
  animation: u1BarGrow 420ms var(--ease-smooth) both;
}

.u1-dmg-row.top-skill .u1-dmg-fill {
  background: linear-gradient(90deg, var(--sect-color), #ffd166);
}

/* Training Dojo Purchase Flash & Silver Deficit */
@keyframes u1BuyPop {
  0% {
    transform: scale(0.94);
    box-shadow: 0 0 0 0 rgba(60, 212, 168, 0.85), 0 12px 28px rgba(0, 0, 0, 0.4);
  }
  45% {
    transform: scale(1.03);
    box-shadow: 0 0 0 10px rgba(60, 212, 168, 0), 0 14px 32px rgba(60, 212, 168, 0.45);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.38);
  }
}

.u1-upg-just-bought {
  animation: u1BuyPop 480ms var(--ease-spring) both;
}

.u1-upg-card.unaffordable {
  opacity: 0.72;
}

.u1-upg-price-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  min-width: 0;
}

.u1-upg-buy-tag {
  font-size: 10px;
  font-weight: 800;
  color: var(--accent-jade);
}

.u1-upg-deficit {
  font-size: 10px;
  font-weight: 700;
  color: #ff9c96;
  white-space: nowrap;
}

/* Accessibility Settings: Stacked Row, Full-Width Segmented, Colorblind Rim Swatches */
.u1-setting-col {
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
}

.u1-mini-seg-full {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
}

.u1-rim-swatches {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}

.u1-rim-swatch-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 6px 11px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.07);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 700;
  transition: transform 180ms var(--ease-spring), background-color 160ms ease, box-shadow 160ms ease;
}

.u1-rim-swatch-btn:active {
  transform: scale(0.95);
}

.u1-rim-swatch-btn.active {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, 0.65);
}

.u1-rim-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
}

/* Accessibility Text Scale Modes (보통 / 크게 / 매우 크게) — Fluid & Overflow-Safe */
.u1-root.u1-text-large .u1-setting-name,
.u1-root.u1-text-large .u1-upg-name,
.u1-root.u1-text-large .u1-equip-name,
.u1-root.u1-text-large .u1-char-playstyle-line {
  font-size: 15.5px;
}

.u1-root.u1-text-large .u1-setting-desc,
.u1-root.u1-text-large .u1-upg-desc,
.u1-root.u1-text-large .u1-equip-meta,
.u1-root.u1-text-large .u1-path-story,
.u1-root.u1-text-large .u1-lu-desc,
.u1-root.u1-text-large .u1-topbar-sub {
  font-size: 13px;
}

.u1-root.u1-text-large .u1-dock-item,
.u1-root.u1-text-large .u1-kit-chip {
  font-size: 12px;
}

.u1-root.u1-text-xlarge .u1-setting-name,
.u1-root.u1-text-xlarge .u1-upg-name,
.u1-root.u1-text-xlarge .u1-equip-name,
.u1-root.u1-text-xlarge .u1-char-playstyle-line,
.u1-root.u1-text-xlarge .u1-path-title {
  font-size: 17px;
}

.u1-root.u1-text-xlarge .u1-setting-desc,
.u1-root.u1-text-xlarge .u1-upg-desc,
.u1-root.u1-text-xlarge .u1-equip-meta,
.u1-root.u1-text-xlarge .u1-path-story,
.u1-root.u1-text-xlarge .u1-lu-desc,
.u1-root.u1-text-xlarge .u1-topbar-sub {
  font-size: 14px;
}

.u1-root.u1-text-xlarge .u1-dock-item,
.u1-root.u1-text-xlarge .u1-kit-chip {
  font-size: 12.5px;
}

/* =====================================================================
   12. STRICT FLUID SAFETY FOR 320x640 (shell ~295x640) THROUGH 430x932
   ===================================================================== */
.u1-slider {
  width: clamp(92px, 34vw, 138px);
  max-width: 46%;
}

.u1-sheet-body {
  overflow-x: hidden;
  padding: 4px clamp(12px, 4vw, 20px) 14px;
}

.u1-sheet-head {
  padding: 6px clamp(12px, 4vw, 20px) 10px;
}

.u1-sheet-foot {
  padding: 10px clamp(12px, 4vw, 20px) calc(14px + var(--safe-bottom));
}

@media (max-width: 350px) {
  .u1-topbar {
    padding: calc(8px + var(--safe-top)) 10px 6px;
    gap: 6px;
  }
  .u1-icon-circle-btn {
    width: 42px;
    height: 42px;
  }
  .u1-topbar-title {
    font-size: 22px;
  }
  .u1-silver-chip {
    padding: 5px 9px;
    font-size: 12px;
  }
  .u1-title-logo-main {
    font-size: 46px;
  }
  .u1-title-logo-sub {
    font-size: 23px;
  }
  .u1-title-lower {
    padding: 0 12px calc(10px + var(--safe-bottom));
    gap: 10px;
  }
  .u1-title-start-btn {
    min-height: 52px;
    font-size: 17px;
  }
  .u1-dock-item {
    min-height: 48px;
    font-size: 10px;
  }
  .u1-dock-badge {
    right: 12px;
  }
  .u1-swipe-arrow {
    width: 40px;
    height: 40px;
  }
  .u1-swipe-arrow.prev { left: 6px; }
  .u1-swipe-arrow.next { right: 6px; }
  .u1-seg-pill {
    margin: 4px 10px 6px;
  }
  .u1-path-list {
    padding-left: 26px;
  }
  .u1-path-list::before {
    left: 10px;
  }
  .u1-path-dot {
    left: -25px;
    width: 20px;
    height: 20px;
    font-size: 10px;
  }
  .u1-path-card {
    padding: 11px 12px;
  }
  .u1-sticky-bottom {
    padding: 8px 10px calc(10px + var(--safe-bottom));
  }
  .u1-btn {
    min-height: 46px;
    padding: 10px 12px;
    font-size: 14px;
  }
  .u1-btn-cta,
  .u1-btn-sect {
    min-height: 48px;
    font-size: 15px;
  }
  .u1-upg-card {
    padding: 9px 8px;
    gap: 6px;
  }
  .u1-upg-icon {
    width: 30px;
    height: 30px;
  }
  .u1-upg-name {
    font-size: 12px;
  }
  .u1-upg-desc {
    font-size: 10px;
  }
  .u1-upg-price {
    padding: 2px 7px;
    font-size: 10.5px;
  }
  .u1-lu-backdrop {
    padding: calc(10px + var(--safe-top)) 8px calc(12px + var(--safe-bottom));
    gap: 8px;
  }
  .u1-lu-vcard {
    min-height: 210px;
    padding: 10px 6px 9px;
    gap: 5px;
    border-radius: 16px;
  }
  .u1-lu-orb {
    width: 40px;
    height: 40px;
    border-radius: 13px;
  }
  .u1-lu-name {
    font-size: 12px;
  }
  .u1-lu-desc {
    font-size: 10.5px;
  }
  .u1-mini-seg-btn {
    padding: 6px 7px;
    font-size: 11px;
  }
  .u1-hud-clock-digits {
    font-size: 22px;
  }
  .u1-float-stat {
    font-size: 12px;
  }
  .u1-dash-btn {
    width: 56px;
    height: 56px;
  }
  .u1-ult-btn {
    width: 68px;
    height: 68px;
  }
}

@media (max-height: 690px) {
  .u1-title-hero {
    padding-top: calc(18px + var(--safe-top));
  }
  .u1-title-seal-mark {
    margin-bottom: 8px;
  }
  .u1-title-tagline {
    margin-top: 8px;
    font-size: 12px;
  }
  .u1-char-hero-layer {
    height: 52%;
  }
  .u1-char-fullbleed-screen .u1-swipe-arrow {
    top: 26%;
  }
  .u1-char-fullbleed-screen .u1-char-info-sheet {
    padding: 10px 12px;
    gap: 5px;
    border-radius: 18px;
  }
  .u1-char-sect-big {
    font-size: 26px;
  }
  .u1-char-subname {
    font-size: 11.5px;
    margin-top: 1px;
  }
  .u1-char-playstyle-line {
    font-size: 12px;
    line-height: 1.3;
  }
  .u1-stat-bars {
    gap: 4px;
    margin-top: 0;
  }
  .u1-stat-bar-row {
    font-size: 11px;
    grid-template-columns: 44px 1fr 24px;
    gap: 6px;
  }
  .u1-kit-inline {
    gap: 4px;
  }
  .u1-kit-chip {
    padding: 3px 7px;
    font-size: 10px;
  }
  .u1-dots-row {
    padding: 2px 0;
  }
  .u1-result-hero {
    padding: calc(10px + var(--safe-top)) 14px 8px;
  }
  .u1-result-avatar-wrap {
    width: 44px;
    height: 44px;
  }
  .u1-result-title {
    font-size: 32px;
  }
  .u1-result-outro {
    display: none;
  }
  .u1-result-primary-cta {
    min-height: 48px;
    font-size: 16px;
  }
  .u1-result-secondary-row .u1-btn {
    min-height: 40px;
    padding: 6px 10px;
    font-size: 13px;
  }
}

/* =====================================================================
   13. U1_5 ADDITIONS: QA-003/018/020 Fixes, Moon-Safe Vertical Skill Rail,
       Kill Streak, Off-Screen Arrows, Event Ring, Boss Phase Notches,
       <30% Heartbeat Pulse, Result Summary & Unlock Bar, Save Export/Import
   ===================================================================== */

/* QA-003: Keep combat toast strictly BELOW Pause/LevelUp sheets AND below ?perf=1 chip */
.u1-root.in-combat .u1-toast {
  z-index: 26;
}

.u1-root.has-perf-chip .u1-toast {
  top: calc(164px + var(--safe-top));
}

.u1-root.has-top-banner.has-perf-chip .u1-toast {
  top: calc(224px + var(--safe-top));
}

/* QA-018: Sleek 1-line mini speech bubble beside Dash/Ultimate button (never covers bottom 15%!) */
.u1-coach-mini {
  position: absolute;
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: min(210px, calc(100% - 178px));
  padding: 7px 10px 7px 12px;
  border-radius: 14px;
  background: rgba(16, 22, 42, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: #ffffff;
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.3;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.52), 0 0 0 1.2px var(--sect-color);
  animation: u1ScreenIn 200ms var(--ease-spring) both;
}

.u1-coach-mini.beside-right {
  right: calc(168px + var(--safe-right));
  bottom: calc(36px + var(--safe-bottom));
}

.u1-coach-mini.beside-left {
  left: calc(168px + var(--safe-left));
  bottom: calc(36px + var(--safe-bottom));
}

.u1-coach-mini-text {
  word-break: keep-all;
}

.u1-coach-mini-close {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.85);
  font-size: 11px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* QA-018: Vertical 2-Column Left-Edge Skill Rail (strictly x: 10..66, zero Blood Moon overlap!) */
.u1-skill-rail {
  position: absolute;
  top: calc(70px + var(--safe-top));
  left: 10px;
  z-index: 5;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 5px;
  pointer-events: none;
  transition: top 200ms var(--ease-smooth);
}

/* Glide below Boss HP bar or Defense Event banner so icons NEVER overlap banners! */
.u1-root.has-top-banner .u1-skill-rail {
  top: calc(186px + var(--safe-top));
}

.u1-skill-col {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.u1-mini-circle {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: transparent;
  backdrop-filter: none;
  padding: 0;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
}

.u1-mini-circle.passive {
  background: transparent;
}

.u1-mini-circle.evolved {
  background: transparent;
  box-shadow: 0 0 10px rgba(255, 198, 92, 0.8);
}

/* QA-020: Character index pill beside bottom pagination dots (zero overlap on portrait head!) */
.u1-dots-index {
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-secondary);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

/* U1_5 In-Run Kill Streak Edge Pill */
.u1-combo-pill {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  margin-top: 4px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(22, 16, 36, 0.72);
  backdrop-filter: blur(8px);
  color: #ffd88a;
  font-size: 11px;
  font-weight: 800;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45), inset 0 0 0 1px rgba(255, 216, 138, 0.32);
}

.u1-combo-pill strong {
  font-size: 15px;
  font-weight: 900;
  color: #ffffff;
}

.u1-combo-pill.hot {
  background: rgba(156, 44, 28, 0.78);
  color: #ffd0a0;
  box-shadow: 0 4px 16px rgba(255, 120, 60, 0.42), inset 0 0 0 1px rgba(255, 168, 96, 0.55);
}

.u1-combo-pill.blazing {
  background: linear-gradient(135deg, rgba(224, 54, 62, 0.9), rgba(145, 24, 88, 0.88));
  color: #fff3b0;
  box-shadow: 0 4px 20px rgba(235, 62, 74, 0.62), inset 0 0 0 1px rgba(255, 230, 138, 0.7);
}

/* U1_5 Boss HP Bar Phase Markers (25% / 50% Phase 2 Awakening / 75%) */
.u1-boss-track {
  position: relative;
}

.u1-boss-notch {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1.5px;
  background: rgba(255, 255, 255, 0.3);
  pointer-events: none;
}

.u1-boss-notch.major {
  width: 2.5px;
  background: #ffe08a;
  box-shadow: 0 0 6px rgba(255, 224, 138, 0.9);
}

.u1-boss-phase-tag.phase2 {
  background: rgba(255, 68, 56, 0.48);
  color: #ffe28a;
  box-shadow: 0 0 10px rgba(255, 68, 56, 0.45);
}

.u1-boss-fill.phase2 {
  background: linear-gradient(90deg, #91121c, #f03838, #ffbe55);
}

/* U1_5 Defense Event Circular Countdown Ring */
.u1-event-ring-wrap {
  position: relative;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-event-ring-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.u1-event-ring-bg {
  fill: none;
  stroke: rgba(255, 255, 255, 0.14);
  stroke-width: 2.6;
}

.u1-event-ring-fg {
  fill: none;
  stroke: var(--accent-jade);
  stroke-width: 2.6;
  stroke-linecap: round;
  transition: stroke-dashoffset 160ms linear;
}

.u1-event-ring-wrap .u1-event-ico {
  width: 28px;
  height: 28px;
}

/* U1_5 Off-Screen Elite / Chest / Event Perimeter Direction Arrows */
.u1-edge-ind-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 6;
}

.u1-edge-ind {
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  padding: 4px 6px;
  border-radius: 12px;
  background: rgba(12, 16, 30, 0.78);
  backdrop-filter: blur(8px);
  font-size: 9.5px;
  font-weight: 800;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
}

.u1-edge-ind.kind-elite {
  color: #ff8f88;
  box-shadow: 0 4px 16px rgba(224, 62, 58, 0.45), inset 0 0 0 1px rgba(255, 112, 102, 0.55);
}

.u1-edge-ind.kind-chest {
  color: #ffe082;
  box-shadow: 0 4px 16px rgba(240, 201, 117, 0.45), inset 0 0 0 1px rgba(255, 224, 130, 0.6);
}

.u1-edge-ind.kind-event {
  color: #7df2ce;
  box-shadow: 0 4px 16px rgba(60, 212, 168, 0.45), inset 0 0 0 1px rgba(60, 212, 168, 0.6);
}

.u1-edge-ind-arrow {
  display: inline-flex;
  line-height: 1;
}

.u1-edge-ind-ico {
  display: inline-flex;
  line-height: 1;
}

.u1-edge-ind-dist {
  line-height: 1;
  color: rgba(255, 255, 255, 0.9);
}

/* U1_5 Danger (< 30% HP) Rhythmic Heartbeat Double-Pulse Edge */
@keyframes u1HeartbeatPulse {
  0%, 100% { opacity: 0.25; }
  14% { opacity: 0.92; }
  28% { opacity: 0.42; }
  42% { opacity: 0.85; }
  62% { opacity: 0.28; }
}

.u1-low-hp-edge.active {
  animation: u1HeartbeatPulse 1.15s ease-in-out infinite;
}

/* U1_5 Result Screen Run Summary Strip + Unlock Progress Bar */
.u1-summary-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
  margin-bottom: 10px;
}

.u1-summary-cell {
  padding: 10px 8px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.055);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 2px;
  min-width: 0;
}

.u1-summary-k {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
  white-space: nowrap;
}

.u1-summary-v {
  font-size: 13px;
  font-weight: 800;
  color: #ffffff;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u1-summary-sub {
  font-size: 10px;
  font-weight: 700;
  color: var(--sect-color);
}

.u1-unlock-card {
  padding: 12px 14px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.055);
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.u1-unlock-card-title {
  font-size: 12px;
  font-weight: 800;
  color: #ffffff;
}

.u1-unlock-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.u1-unlock-row-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-primary);
}

.u1-unlock-meta {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  white-space: nowrap;
}

.u1-unlock-track {
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.u1-unlock-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--sect-color), #ffd166);
  transform-origin: left center;
  animation: u1BarGrow 450ms var(--ease-smooth) both;
}

.u1-unlock-fill.sect {
  background: linear-gradient(90deg, #3cd4a8, #7cf5d0);
}

.u1-unlock-hint {
  font-size: 10.5px;
  color: var(--text-muted);
}

/* U1_5 Settings PWA & Save Export/Import Controls */
.u1-save-btn-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
  width: 100%;
}

.u1-save-btn-row > :only-child {
  grid-column: 1 / -1;
}

.u1-compact-btn {
  min-height: 44px;
  padding: 8px 12px;
  border-radius: 14px;
  font-size: 13px;
  font-weight: 700;
}

.u1-import-drawer {
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: 15px;
  background: rgba(8, 12, 24, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-save-textarea {
  width: 100%;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #f6f7fb;
  font-family: monospace;
  font-size: 11px;
  resize: vertical;
}

.u1-settings-notice {
  margin-bottom: 8px;
  padding: 8px 12px;
  border-radius: 12px;
  background: rgba(60, 212, 168, 0.16);
  color: #9ff7dc;
  font-size: 12px;
  font-weight: 700;
}

.u1-settings-notice.error {
  background: rgba(224, 71, 66, 0.18);
  color: #ffa6a0;
}

/* Colored Skill Icon Clean Framing inside Level-Up & Equip Chips */
.u1-equip-icon {
  background: transparent;
  padding: 0;
}

.u1-equip-icon.passive {
  background: transparent;
}

.u1-lu-orb {
  background: transparent;
  box-shadow: 0 8px 22px -4px var(--card-glow);
}

@media (max-width: 350px) {
  .u1-coach-mini {
    max-width: calc(100% - 148px);
    font-size: 10.5px;
    padding: 6px 8px 6px 10px;
  }
  .u1-coach-mini.beside-right {
    right: 142px;
    bottom: 28px;
  }
  .u1-coach-mini.beside-left {
    left: 142px;
    bottom: 28px;
  }
}

/* =====================================================================
   14. U1_6 POLISH: Title Top-1/3 Logo Separation + title.webp Art Loader,
       Story Ken Burns Slow Zoom + Bottom Subtitle Band, 2-Tap Quick Play,
       Unified Typography/Buttons, Atmospheric Empty States
   ===================================================================== */

/* Title Screen: Float Daily Pill top-right without pushing Logo into Moon! */
.u1-title-top-actions {
  position: absolute;
  top: calc(12px + var(--safe-top));
  right: clamp(12px, 4vw, 18px);
  z-index: 6;
  padding: 0;
}

.u1-title-bg-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  opacity: 0;
  transition: opacity 280ms ease;
  pointer-events: none;
  z-index: 1;
}

.u1-title-bg-photo.loaded {
  opacity: 1;
}

.u1-title-scrim {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba(6, 9, 20, 0.52) 0%,
    rgba(6, 9, 20, 0.14) 28%,
    rgba(6, 9, 20, 0) 46%,
    rgba(6, 9, 20, 0.25) 68%,
    rgba(8, 11, 22, 0.92) 92%,
    #080b16 100%
  );
}

/* Keep Title Logo strictly in the upper 1/3 sky (ZERO overlap with Moon & Mountain Gate!) */
.u1-title-hero {
  position: relative;
  z-index: 4;
  padding: calc(54px + var(--safe-top)) 20px 0;
}

.u1-title-seal-mark {
  margin-bottom: 10px;
}

.u1-title-logo-main {
  font-size: clamp(46px, 14vw, 62px);
}

.u1-title-logo-sub {
  font-size: clamp(24px, 7.6vw, 31px);
  margin-top: 4px;
}

.u1-title-tagline {
  margin-top: 10px;
  font-size: clamp(12px, 3.4vw, 13.5px);
  color: rgba(244, 238, 228, 0.84);
}

.u1-title-lower {
  position: relative;
  z-index: 4;
}

/* Story Cuts: Cinematic Ken Burns Slow Zoom + Full-Width Bottom Subtitle Band */
@keyframes u1StoryKenBurns {
  0% {
    transform: scale(1) translate3d(0, 0, 0);
  }
  100% {
    transform: scale(1.09) translate3d(0, -1.5%, 0);
  }
}

.u1-story-kenburns {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform-origin: 50% 42%;
  animation: u1StoryKenBurns 8.5s ease-out forwards;
}

.u1-story-stage.has-story-photo .u1-story-disciple-wrap {
  display: none;
}

.u1-story-band {
  position: relative;
  z-index: 5;
  width: 100%;
  padding: 16px clamp(16px, 5vw, 22px) calc(22px + var(--safe-bottom));
  background: linear-gradient(180deg, rgba(10, 14, 27, 0.84) 0%, rgba(8, 11, 22, 0.97) 100%);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  cursor: pointer;
}

.u1-story-band-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.u1-story-band .u1-story-step-num {
  margin-bottom: 0;
}

.u1-story-tap-hint {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
  letter-spacing: 0.02em;
}

/* Character Select Streamlined 2-Tap CTA Bar */
.u1-char-cta-bar {
  display: flex;
  align-items: stretch;
  gap: 8px;
  width: 100%;
}

.u1-char-stage-btn {
  flex: 0 0 auto;
  min-width: 104px;
  max-width: 42%;
  padding: 8px 12px;
  border-radius: 18px;
  flex-direction: column;
  gap: 1px;
  line-height: 1.15;
}

.u1-char-stage-label {
  font-size: 12.5px;
  font-weight: 800;
  color: #ffffff;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u1-char-stage-sub {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--text-secondary);
  white-space: nowrap;
}

/* Atmospheric Empty State Card (Records / Codex / Achievements) */
.u1-empty-card {
  padding: 24px 18px 20px;
  border-radius: 20px;
  background:
    radial-gradient(circle at 50% 0%, rgba(229, 138, 165, 0.14), transparent 65%),
    rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
}

.u1-empty-ico {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  color: var(--accent-silver);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2px;
}

.u1-empty-title {
  font-size: 15px;
  font-weight: 800;
  color: #ffffff;
}

.u1-empty-sub {
  font-size: 12.5px;
  color: var(--text-secondary);
  line-height: 1.45;
  word-break: keep-all;
}

/* Unified Button Radii & Crisp Specular Framing */
.u1-btn-cta,
.u1-btn-sect {
  border-radius: 20px;
}

.u1-btn-glass {
  border-radius: 16px;
}

@media (max-height: 690px) {
  .u1-title-hero {
    padding-top: calc(44px + var(--safe-top));
  }
  .u1-title-logo-main {
    font-size: clamp(42px, 13vw, 48px);
  }
  .u1-title-logo-sub {
    font-size: clamp(21px, 6.8vw, 24px);
  }
  .u1-char-stage-btn {
    min-width: 90px;
    padding: 6px 9px;
  }
  .u1-char-stage-label {
    font-size: 11.5px;
  }
}

/* =====================================================================
   15. U1_7 ADDITIONS: Desktop Wide-Screen Frame, 11-Chapter Road Map,
       Sect Mastery Sheet (삼류 -> 현경), Settings 4-Way Quality, Title Slot
   ===================================================================== */

.u1-title-photo-slot {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

/* Desktop Wide-Screen Frame (flanks centered #game-shell at >= 860px; hidden on mobile) */
.u1-desktop-frame {
  display: none;
}

@media (min-width: 860px) {
  #game-shell {
    z-index: 2;
    box-shadow:
      0 26px 90px rgba(0, 0, 0, 0.78),
      0 0 0 1px rgba(255, 224, 198, 0.14);
  }

  .u1-desktop-frame {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
    background: radial-gradient(circle at 50% 24%, #261022 0%, #0b0f1e 56%, #05070f 100%);
    font-family: var(--font-body);
    color: var(--text-primary);
  }

  .u1-desktop-blur-bg {
    position: absolute;
    inset: -32px;
    background-size: cover;
    background-position: center;
    filter: blur(28px) saturate(1.15) brightness(0.46);
    opacity: 0;
    transform: scale(1.06);
    transition: opacity 420ms ease;
  }

  .u1-desktop-blur-bg.has-art {
    opacity: 1;
  }

  .u1-desktop-vignette {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse at 50% 45%, rgba(6, 9, 18, 0.18) 0%, rgba(5, 7, 15, 0.86) 82%),
      linear-gradient(90deg, rgba(6, 9, 18, 0.72) 0%, rgba(6, 9, 18, 0.15) 30%, rgba(6, 9, 18, 0.15) 70%, rgba(6, 9, 18, 0.72) 100%);
  }

  .u1-desktop-side {
    position: fixed;
    top: 50%;
    transform: translateY(-50%);
    width: clamp(180px, calc((100vw - min(100vw, 100vh * 390 / 844)) / 2 - 40px), 276px);
    display: flex;
    flex-direction: column;
    gap: 14px;
    z-index: 1;
  }

  .u1-desktop-side.left {
    left: clamp(18px, calc((100vw - min(100vw, 100vh * 390 / 844)) / 4 - 110px), 56px);
  }

  .u1-desktop-side.right {
    right: clamp(18px, calc((100vw - min(100vw, 100vh * 390 / 844)) / 4 - 110px), 56px);
  }

  .u1-desktop-brand {
    padding: 16px 18px;
    border-radius: 20px;
    background: rgba(12, 17, 32, 0.68);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.09);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.42);
  }

  .u1-desktop-seal {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 999px;
    background: rgba(224, 71, 66, 0.24);
    border: 1px solid rgba(255, 134, 124, 0.35);
    color: #ffd3cc;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.12em;
    margin-bottom: 8px;
  }

  .u1-desktop-title {
    font-family: var(--font-display);
    font-size: 32px;
    line-height: 1.05;
    color: #fff6ea;
    text-shadow: 0 4px 18px rgba(0, 0, 0, 0.65);
  }

  .u1-desktop-sub {
    font-family: var(--font-display);
    font-size: 18px;
    color: #f39a8e;
    margin-top: 3px;
  }

  .u1-desktop-card {
    padding: 15px 16px;
    border-radius: 20px;
    background: rgba(12, 17, 32, 0.72);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.09);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.42);
    display: flex;
    flex-direction: column;
    gap: 9px;
  }

  .u1-desktop-card-title {
    font-size: 12px;
    font-weight: 800;
    color: #f3d29b;
    letter-spacing: 0.06em;
    padding-bottom: 6px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .u1-key-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    color: rgba(242, 245, 252, 0.86);
  }

  .u1-key-row kbd {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    padding: 3px 8px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 2px 0 rgba(0, 0, 0, 0.45);
    color: #ffffff;
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 800;
    white-space: nowrap;
  }

  .u1-key-row span {
    text-align: right;
    word-break: keep-all;
  }

  .u1-desktop-tip {
    padding: 14px 16px;
    border-radius: 18px;
    background: linear-gradient(145deg, rgba(224, 71, 66, 0.16), rgba(14, 20, 38, 0.78));
    border: 1px solid rgba(255, 166, 154, 0.22);
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.36);
  }

  .u1-desktop-tip-k {
    font-size: 11.5px;
    font-weight: 800;
    color: #ffbeb6;
    margin-bottom: 5px;
  }

  .u1-desktop-tip-v {
    font-size: 12px;
    line-height: 1.48;
    color: rgba(244, 246, 252, 0.85);
    word-break: keep-all;
  }
}

/* 11-Chapter Winding Road Map Enhancements */
.u1-road-map {
  position: relative;
  padding-bottom: 10px;
}

.u1-path-node-wrap.finale .u1-path-dot {
  background: linear-gradient(145deg, #e04742, #ffd166);
  color: #19090c;
  box-shadow: 0 0 18px rgba(224, 71, 66, 0.55);
}

.u1-path-node-wrap.finale .u1-path-card {
  border: 1px solid rgba(255, 209, 102, 0.24);
  background: linear-gradient(155deg, rgba(224, 71, 66, 0.14), rgba(18, 24, 44, 0.78));
}

.u1-tier-stars {
  color: #ffd166;
  letter-spacing: 0.04em;
  background: rgba(255, 209, 102, 0.14);
}

.u1-path-best {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 11px;
  font-weight: 700;
  color: #93f5d6;
}

.u1-path-lock-note {
  margin-top: 5px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
}

@media (min-width: 365px) {
  .u1-road-map .u1-path-node-wrap.bend-right .u1-path-card {
    margin-left: 6px;
  }
}

/* Clickable Rank Pill (Character Select) & Mastery Metric (Records) */
.u1-rank-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.18);
  transition: transform 160ms var(--ease-spring), background-color 160ms ease;
}

.u1-rank-pill-btn:active {
  transform: scale(0.94);
}

.u1-metric-btn {
  cursor: pointer;
  text-align: left;
  border: 1px solid rgba(255, 255, 255, 0.14);
  transition: transform 160ms var(--ease-spring), border-color 160ms ease;
}

.u1-metric-btn:active {
  transform: scale(0.97);
}

/* Sect Mastery Sheet (문파 경지: 삼류 -> 현경) */
.u1-sheet-sub {
  word-break: keep-all;
}

.u1-mastery-strip {
  display: flex;
  gap: 7px;
  overflow-x: auto;
  padding: 2px 2px 10px;
  scrollbar-width: none;
  flex-shrink: 0;
}

.u1-mastery-strip::-webkit-scrollbar {
  display: none;
}

.u1-mastery-sect-chip {
  flex: 0 0 auto;
  width: 64px;
  padding: 6px 4px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.055);
  border: 1.5px solid transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  transition: transform 160ms var(--ease-spring), border-color 160ms ease, background-color 160ms ease;
}

.u1-mastery-sect-chip.active {
  background: rgba(255, 255, 255, 0.12);
  border-color: var(--chip-color, var(--sect-color));
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
}

.u1-mastery-sect-chip.locked {
  opacity: 0.6;
}

.u1-mastery-chip-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
}

.u1-mastery-chip-sect {
  font-size: 11px;
  font-weight: 800;
  color: #ffffff;
  white-space: nowrap;
}

.u1-mastery-chip-rank {
  font-size: 9.5px;
  font-weight: 700;
  color: var(--text-secondary);
  white-space: nowrap;
}

.u1-mastery-hero-card {
  padding: 14px;
  border-radius: 18px;
  background:
    radial-gradient(circle at 90% 0%, var(--sect-glow), transparent 60%),
    rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.u1-rank-ladder {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 3px;
  position: relative;
  padding-top: 6px;
}

.u1-rank-ladder::before {
  content: '';
  position: absolute;
  top: 12px;
  left: 7%;
  right: 7%;
  height: 2px;
  background: rgba(255, 255, 255, 0.14);
  z-index: 0;
}

.u1-rank-step {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.u1-rank-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #1a2138;
  border: 2px solid rgba(255, 255, 255, 0.24);
  transition: transform 220ms var(--ease-spring), background-color 220ms ease;
}

.u1-rank-step.reached .u1-rank-dot {
  background: var(--sect-color);
  border-color: #ffffff;
  box-shadow: 0 0 10px var(--sect-glow);
}

.u1-rank-step.current .u1-rank-dot {
  transform: scale(1.25);
  box-shadow: 0 0 14px var(--sect-color);
}

.u1-rank-lbl {
  font-size: 9.5px;
  font-weight: 700;
  color: var(--text-muted);
  white-space: nowrap;
  letter-spacing: -0.02em;
}

.u1-rank-step.reached .u1-rank-lbl {
  color: #ffffff;
}

.u1-trait-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

@keyframes u1TraitShimmer {
  0% {
    background-position: -140% 0;
  }
  100% {
    background-position: 240% 0;
  }
}

.u1-trait-card {
  position: relative;
  padding: 12px 13px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 5px;
  overflow: hidden;
}

.u1-trait-card.unlocked {
  background:
    linear-gradient(115deg, transparent 22%, rgba(255, 255, 255, 0.09) 48%, transparent 74%),
    linear-gradient(145deg, rgba(60, 212, 168, 0.14), rgba(255, 255, 255, 0.06));
  background-size: 220% 100%, 100% 100%;
  border-color: rgba(60, 212, 168, 0.34);
  animation: u1TraitShimmer 3.2s ease-in-out infinite;
}

.u1-trait-card.locked {
  opacity: 0.72;
}

.u1-trait-head {
  display: flex;
  align-items: center;
  gap: 7px;
}

.u1-trait-rank-pill {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-secondary);
  font-size: 10.5px;
  font-weight: 800;
  flex-shrink: 0;
}

.u1-trait-rank-pill.unlocked {
  background: var(--sect-color);
  color: var(--sect-contrast);
}

.u1-trait-name {
  font-size: 13.5px;
  font-weight: 800;
  color: #ffffff;
  flex: 1;
  min-width: 0;
}

.u1-trait-desc {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.45;
  word-break: keep-all;
}

/* Settings 4-Way Quality Segmented Control */
.u1-mini-seg-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  width: 100%;
}

.u1-mini-seg-4 .u1-mini-seg-btn {
  padding: 6px 4px;
  font-size: 12px;
}

/* =====================================================================
   16. U1_8 QA FIXES: QA-028 (4s Mini Onboarding), QA-025 (Single-Slot
       Height-Capped Banner Queue), QA-023 (Daily Rule HUD Pill),
       QA-030 (Passive Rail ?perf=1 Clearance + Evolution Partner Highlight)
   ===================================================================== */

/* QA-030: Prevent left 2-column passive icon rail from overlapping ?perf=1 debug chip */
.u1-root.has-perf-chip .u1-skill-rail {
  top: calc(138px + var(--safe-top));
}

.u1-root.has-top-banner.has-perf-chip .u1-skill-rail {
  top: calc(214px + var(--safe-top));
}

/* QA-023: Compact Daily Rule HUD pill tucked cleanly under the night clock */
.u1-daily-rule-pill {
  margin-top: 3px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(224, 71, 66, 0.24);
  border: 1px solid rgba(255, 198, 130, 0.42);
  color: #ffe3b8;
  font-size: 9.5px;
  font-weight: 800;
  line-height: 1.2;
  white-space: nowrap;
  max-width: 158px;
  overflow: hidden;
  text-overflow: ellipsis;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.36);
}

.u1-dash-btn.daily-locked {
  opacity: 0.56;
  filter: grayscale(0.45);
}

/* QA-025: Unified single-slot transient banner host (strict height cap <= 54px, never blocks playfield!) */
.u1-banner-slot {
  position: absolute;
  top: calc(110px + var(--safe-top));
  left: 50%;
  transform: translateX(-50%);
  width: min(320px, calc(100% - 28px));
  max-height: 54px;
  z-index: 26;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
}

.u1-root.has-top-banner .u1-banner-slot {
  top: calc(168px + var(--safe-top));
}

.u1-root.has-perf-chip .u1-banner-slot {
  top: calc(144px + var(--safe-top));
}

.u1-root.has-top-banner.has-perf-chip .u1-banner-slot {
  top: calc(202px + var(--safe-top));
}

.u1-banner-slot .u1-toast-queued {
  position: static;
  transform: none;
  max-width: 100%;
  max-height: 34px;
  padding: 7px 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 12px;
  line-height: 1.2;
  animation: u1ScreenIn 180ms var(--ease-spring) both;
}

.u1-banner-slot .u1-banner-capped {
  position: static;
  transform: none;
  width: 100%;
  max-height: 54px;
  padding: 6px 14px;
  overflow: hidden;
}

.u1-banner-slot .u1-cutin-name,
.u1-banner-slot .u1-boss-entry-name {
  font-size: 18px;
  line-height: 1.15;
}

.u1-banner-slot .u1-boss-entry-quote {
  display: none;
}

/* QA-028: Slim non-blocking mini onboarding bubble placements for 'chest' and 'levelUp' */
.u1-coach-mini.pos-bottom-edge {
  left: calc(12px + var(--safe-left));
  bottom: calc(14px + var(--safe-bottom));
  max-width: min(230px, calc(100% - 178px));
}

.u1-coach-mini.pos-levelup-mini {
  left: 12px;
  right: 12px;
  top: calc(14px + var(--safe-top));
  margin: 0 auto;
  width: fit-content;
  max-width: min(340px, calc(100% - 24px));
  z-index: 46;
}

/* QA-030: Evolution Partner Passive Highlight & Passive Slot Saturation Warning in Level-Up Modal */
.u1-lu-slot-warn {
  width: min(354px, calc(100% - 24px));
  margin: 0 auto 8px;
  padding: 6px 11px;
  border-radius: 12px;
  background: rgba(245, 158, 11, 0.18);
  border: 1px solid rgba(251, 191, 36, 0.48);
  color: #fde68a;
  font-size: 11.5px;
  font-weight: 800;
  text-align: center;
  line-height: 1.35;
  word-break: keep-all;
}

.u1-lu-vcard.is-evo-pair {
  border: 1.5px solid rgba(255, 214, 102, 0.85);
  box-shadow:
    0 12px 30px rgba(255, 196, 72, 0.28),
    inset 0 0 0 1px rgba(60, 212, 168, 0.45);
}

.u1-lu-vcard.is-evo-pair .u1-lu-grade-tag {
  background: linear-gradient(90deg, #f59e0b, #3cd4a8);
  color: #0b101d;
  font-weight: 900;
}

.u1-lu-partner.evo-pair-ribbon {
  background: linear-gradient(90deg, rgba(255, 209, 102, 0.24), rgba(60, 212, 168, 0.22));
  border: 1px solid rgba(255, 209, 102, 0.48);
  color: #ffe8a3;
  font-weight: 800;
}

.u1-lu-partner.last-slot-warn {
  background: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(248, 113, 113, 0.46);
  color: #fecaca;
  font-weight: 800;
}

/* =====================================================================
   17. U1_9 POLISH: Compact 2-Row x 6-Col Horizontal 24px Skill Strip
       (Left-Hand Mode Right-Aligned), Real WebP Skill Icon Clean Mask,
       QA-036 Ultimate Cooldown State, Cinematic Boss Intro Overlay,
       Actionable Result Next-Steps Card
   ===================================================================== */

/* Compact 2-Row x 6-Col Horizontal Skill Strip (Row 1 Weapons / Row 2 Passives) */
.u1-skill-rail {
  top: calc(64px + var(--safe-top));
  left: 10px;
  right: auto;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
}

.u1-hud.left-hand .u1-skill-rail {
  left: auto;
  right: 10px;
  align-items: flex-end;
}

.u1-skill-row {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 4px;
}

.u1-hud.left-hand .u1-skill-row {
  justify-content: flex-end;
}

.u1-root.has-perf-chip .u1-skill-rail {
  top: calc(134px + var(--safe-top));
}

.u1-root.has-top-banner .u1-skill-rail {
  top: calc(168px + var(--safe-top));
}

.u1-root.has-top-banner.has-perf-chip .u1-skill-rail {
  top: calc(206px + var(--safe-top));
}

.u1-mini-orb {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.u1-mini-circle {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.52);
}

.u1-mini-circle.passive {
  border-color: rgba(126, 224, 198, 0.32);
}

.u1-mini-circle.evolved {
  border: 1.5px solid #ffd166;
  box-shadow:
    0 0 10px rgba(255, 209, 102, 0.85),
    inset 0 0 0 1px rgba(255, 244, 198, 0.55);
}

.u1-mini-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5px;
  min-height: 3.5px;
}

.u1-mini-dot {
  width: 3px;
  height: 3px;
  border-radius: 999px;
}

.u1-mini-dot.evolved {
  width: 14px;
  height: 3px;
  background: linear-gradient(90deg, #ffd166, #ff9f43);
  box-shadow: 0 0 5px rgba(255, 209, 102, 0.8);
}

/* Real 72 WebP Skill Icons: Crisp Rounded Framing + Hide Fallback SVG Once Loaded */
.u1-skill-icon-slot {
  border-radius: 6px;
  overflow: hidden;
}

.u1-skill-icon-svg {
  display: inline-flex;
  width: 100%;
  height: 100%;
  transition: opacity 140ms ease;
}

.u1-skill-icon-slot.has-real-icon .u1-skill-icon-svg {
  opacity: 0;
}

.u1-skill-icon-img {
  object-fit: cover;
  border-radius: 6px;
}

/* QA-036 ③: Ultimate Cooldown Waiting Ring State (replaces confusing stuck '99%') */
.u1-ult-btn.on-cooldown {
  box-shadow:
    0 8px 22px rgba(0, 0, 0, 0.45),
    0 0 0 1.2px rgba(251, 191, 36, 0.52);
}

.u1-ult-btn.on-cooldown .u1-ring-progress {
  stroke: #fbbf24;
}

.u1-ult-btn.on-cooldown .u1-orb-sub {
  color: #fde68a;
  font-weight: 800;
}

/* U1_9 Cinematic Boss Entrance Overlay */
@keyframes u1BossSlashIn {
  0% {
    opacity: 0;
    transform: translateX(-28px) scale(0.96);
  }
  18% {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
  84% {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translateX(18px) scale(0.98);
  }
}

.u1-boss-intro-layer {
  position: absolute;
  inset: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 14px;
  pointer-events: none;
}

.u1-boss-intro-card {
  width: min(362px, 100%);
  padding: 12px 14px;
  border-radius: 20px;
  background:
    radial-gradient(circle at 12% 50%, rgba(224, 58, 52, 0.34), transparent 56%),
    linear-gradient(125deg, rgba(18, 9, 16, 0.94), rgba(10, 12, 24, 0.92));
  border: 1.5px solid rgba(255, 118, 104, 0.58);
  box-shadow:
    0 18px 44px rgba(0, 0, 0, 0.72),
    0 0 28px rgba(224, 58, 52, 0.28),
    inset 0 1px 0 rgba(255, 226, 214, 0.2);
  display: flex;
  align-items: center;
  gap: 13px;
  animation: u1BossSlashIn 2.6s var(--ease-smooth) forwards;
}

.u1-boss-intro-portrait {
  position: relative;
  width: 78px;
  height: 78px;
  border-radius: 16px;
  overflow: hidden;
  flex-shrink: 0;
  border: 1.5px solid rgba(255, 166, 140, 0.52);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55);
  background: #100914;
}

.u1-boss-crest-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.u1-boss-intro-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 180ms ease;
}

.u1-boss-intro-img.loaded {
  opacity: 1;
}

.u1-boss-intro-copy {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.u1-boss-intro-seal {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #ff9c90;
}

.u1-boss-intro-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ff4742;
  box-shadow: 0 0 8px #ff4742;
}

.u1-boss-intro-name {
  font-family: var(--font-display);
  font-size: clamp(24px, 7.2vw, 30px);
  line-height: 1.08;
  color: #fff3e4;
  text-shadow: 0 3px 14px rgba(224, 52, 46, 0.65);
}

.u1-boss-intro-quote {
  font-size: 11.5px;
  font-weight: 600;
  color: rgba(255, 236, 224, 0.88);
  line-height: 1.38;
  word-break: keep-all;
}

/* U1_9 Actionable Result Next-Steps Card */
.u1-next-steps-card {
  padding: 12px 13px;
  border-radius: 18px;
  background:
    radial-gradient(circle at 92% 0%, rgba(60, 212, 168, 0.14), transparent 58%),
    rgba(255, 255, 255, 0.065);
  border: 1px solid rgba(255, 255, 255, 0.12);
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.u1-next-steps-title {
  font-size: 12px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 0.02em;
}

.u1-next-row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 12px;
  background: rgba(10, 14, 28, 0.45);
  text-align: left;
  color: var(--text-primary);
}

.u1-next-row.actionable {
  background: rgba(60, 212, 168, 0.14);
  border: 1px solid rgba(60, 212, 168, 0.36);
  cursor: pointer;
  transition: transform 160ms var(--ease-spring), background-color 160ms ease;
}

.u1-next-row.actionable:active {
  transform: scale(0.98);
}

.u1-next-row.unlocked {
  background: rgba(255, 209, 102, 0.12);
  border: 1px solid rgba(255, 209, 102, 0.28);
}

.u1-next-badge {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  white-space: nowrap;
}

.u1-next-badge.unlock {
  background: rgba(255, 209, 102, 0.24);
  color: #ffe59c;
}

.u1-next-badge.ready {
  background: #3cd4a8;
  color: #071914;
}

.u1-next-badge.muted {
  background: rgba(255, 255, 255, 0.12);
  color: var(--text-secondary);
}

.u1-next-badge.goal {
  background: rgba(224, 71, 66, 0.24);
  color: #ffc5be;
}

.u1-next-text {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.35;
  color: #f4f6fc;
  word-break: keep-all;
}

.u1-next-cta {
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 800;
  color: #88f7d6;
  white-space: nowrap;
}

.u1-btn-badge-dot {
  position: absolute;
  top: 8px;
  right: 10px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3cd4a8;
  box-shadow: 0 0 8px rgba(60, 212, 168, 0.85);
}

/* =====================================================================
   18. U1_10 QA FIXES: QA-040 (Flex-Flow Zero-Overlap HUD Skill Strip),
       QA-042 (Single '금지' Label on Dash Lock), QA-043 (Result Scroll
       Bottom Breathing Space)
   ===================================================================== */

/* QA-040: .u1-skill-rail sits inside .u1-hud-top flex column -> MATHEMATICALLY ZERO overlap with Boss/Event/Perf! */
.u1-hud-top .u1-skill-rail {
  position: static;
  top: auto;
  left: auto;
  right: auto;
  align-self: flex-start;
  margin-top: 2px;
}

.u1-hud.left-hand .u1-hud-top .u1-skill-rail {
  align-self: flex-end;
}

/* Override any legacy absolute top offsets when inside .u1-hud-top */
.u1-root.has-perf-chip .u1-hud-top .u1-skill-rail,
.u1-root.has-top-banner .u1-hud-top .u1-skill-rail,
.u1-root.has-top-banner.has-perf-chip .u1-hud-top .u1-skill-rail {
  top: auto;
}

/* QA-042: Prevent duplicate '금지
금지' when E1's MutationObserver + U1 cd-mask both mark noDash */
.u1-dash-btn.daily-locked .u1-orb-inner {
  opacity: 0;
  visibility: hidden;
}

/* QA-043 ②: Extra bottom scroll clearance on Result screen so Unlock Progress / Damage cards never clip behind sticky footer */
.u1-result-screen .u1-scroll-body {
  padding-bottom: 28px;
}

/* =====================================================================
   19. U1_11 FINAL POLISH: First-Run Loading Splash, 11-Chapter Boss
       Silhouette & Ch11 Finale Crown, Ending & Credits, Help Modal,
       and Mobile Landscape (844x390) Responsive Layout
   ===================================================================== */

/* 19.1 First-Run Loading Splash Screen */
.u1-splash-overlay {
  position: absolute;
  inset: 0;
  z-index: 90;
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: calc(36px + var(--safe-top)) 22px calc(28px + var(--safe-bottom));
  background:
    radial-gradient(circle at 50% 34%, #401521 0%, #160c1b 50%, #070913 100%);
  opacity: 1;
  transition: opacity 250ms ease;
}

.u1-splash-overlay.fade-out {
  opacity: 0;
  pointer-events: none;
}

.u1-splash-moon {
  position: absolute;
  top: 14%;
  left: 50%;
  width: 210px;
  height: 210px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(circle at 42% 38%, #ff9378 0%, #c92d34 48%, rgba(140, 20, 32, 0.08) 76%, transparent 100%);
  box-shadow: 0 0 80px rgba(214, 52, 56, 0.44);
  pointer-events: none;
  opacity: 0.78;
}

.u1-splash-center {
  position: relative;
  z-index: 2;
  margin: auto 0;
  width: 100%;
  max-width: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.u1-splash-seal {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(224, 71, 66, 0.24);
  border: 1px solid rgba(255, 168, 152, 0.42);
  color: #ffe2d8;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  margin-bottom: 12px;
}

.u1-splash-logo-main {
  font-family: var(--font-display);
  font-size: clamp(44px, 13vw, 58px);
  line-height: 1.02;
  color: #fff6e8;
  text-shadow: 0 6px 26px rgba(0, 0, 0, 0.85), 0 0 28px rgba(224, 71, 66, 0.45);
}

.u1-splash-logo-sub {
  font-family: var(--font-display);
  font-size: clamp(22px, 6.8vw, 29px);
  color: #ffc5b8;
  margin-top: 4px;
  text-shadow: 0 4px 18px rgba(0, 0, 0, 0.85);
}

.u1-splash-bar-wrap {
  width: 100%;
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-splash-bar-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.65);
}

.u1-splash-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #e04742 0%, #f59e42 62%, #ffe09e 100%);
  box-shadow: 0 0 14px rgba(245, 158, 66, 0.65);
  transition: width 220ms var(--ease-smooth);
}

.u1-splash-status {
  font-size: 11.5px;
  font-weight: 700;
  color: rgba(240, 242, 252, 0.78);
  letter-spacing: 0.04em;
}

.u1-splash-quote {
  position: relative;
  z-index: 2;
  max-width: 316px;
  padding: 10px 14px;
  border-radius: 14px;
  background: rgba(12, 16, 30, 0.74);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(246, 238, 224, 0.9);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.48;
  text-align: center;
  word-break: keep-all;
}

/* 19.2 11-Chapter Boss Silhouette Badge & Chapter 11 Finale Crown */
.u1-path-card-body {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
}

.u1-path-card-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.u1-stage-boss-chip {
  position: relative;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  border: 1px solid rgba(255, 168, 154, 0.34);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.48);
  background: #0d101d;
  margin-top: 2px;
}

.u1-stage-boss-chip.finale {
  width: 46px;
  height: 46px;
  border: 1.5px solid rgba(255, 206, 118, 0.78);
  box-shadow: 0 0 18px rgba(224, 71, 66, 0.56), 0 4px 14px rgba(0, 0, 0, 0.55);
}

.u1-stage-boss-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.u1-stage-boss-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.u1-finale-crown-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 7px;
  padding: 3px 10px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(224, 58, 52, 0.88), rgba(245, 158, 66, 0.86));
  color: #fff9eb;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  box-shadow: 0 4px 14px rgba(224, 58, 52, 0.42);
}

.u1-path-node-wrap.finale .u1-path-card {
  background:
    radial-gradient(circle at 90% 10%, rgba(245, 158, 66, 0.2), transparent 54%),
    radial-gradient(circle at 10% 90%, rgba(224, 58, 52, 0.24), transparent 58%),
    rgba(28, 16, 26, 0.88);
  border: 1.5px solid rgba(255, 186, 108, 0.46);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.52), 0 0 22px rgba(224, 58, 52, 0.22);
}

/* 19.3 Chapter 11 Ending & Credits Screen */
.u1-credits-screen {
  background:
    radial-gradient(circle at 50% 12%, rgba(255, 206, 128, 0.18), transparent 44%),
    linear-gradient(180deg, #131829 0%, #0b0e19 100%);
}

.u1-credits-hero {
  padding: calc(22px + var(--safe-top)) 18px 14px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.u1-credits-seal {
  padding: 3px 11px;
  border-radius: 999px;
  background: rgba(255, 209, 102, 0.18);
  border: 1px solid rgba(255, 209, 102, 0.44);
  color: #ffe59c;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  margin-bottom: 4px;
}

.u1-credits-title {
  font-family: var(--font-display);
  font-size: clamp(32px, 10vw, 42px);
  line-height: 1.04;
  color: #fff6e6;
}

.u1-credits-sub {
  font-family: var(--font-display);
  font-size: 20px;
  color: #ffb8ac;
}

.u1-credits-lead {
  margin-top: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-secondary);
  line-height: 1.4;
  word-break: keep-all;
}

.u1-credits-block {
  padding: 12px 13px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.09);
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.u1-credits-group-title {
  font-size: 11.5px;
  font-weight: 800;
  color: #ffe299;
  letter-spacing: 0.04em;
  padding-bottom: 4px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-credits-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  line-height: 1.38;
}

.u1-credits-item strong {
  color: #ffffff;
  font-weight: 800;
}

.u1-credits-item span {
  color: var(--text-secondary);
  font-size: 11.5px;
  word-break: keep-all;
}

.u1-credits-foot {
  gap: 8px;
}

/* 19.4 Help & Reference Modal (Controls / 22-Recipe Evolution Chart / Events / Credits) */
.u1-help-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-help-card {
  padding: 11px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.u1-help-card-head {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}

.u1-help-kbd {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #ffe6a8;
  font-size: 10.5px;
  font-weight: 800;
  white-space: nowrap;
}

.u1-help-ev-ico {
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: rgba(255, 209, 102, 0.16);
  color: #ffd166;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-help-card-title {
  font-size: 13px;
  font-weight: 800;
  color: #ffffff;
}

.u1-help-card-body {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.45;
  word-break: keep-all;
}

.u1-help-intro {
  padding: 9px 11px;
  border-radius: 12px;
  background: rgba(255, 209, 102, 0.12);
  border: 1px solid rgba(255, 209, 102, 0.28);
  color: #ffe8ad;
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 9px;
  word-break: keep-all;
}

.u1-evo-chart-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-evo-chart-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px 10px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 11.5px;
}

.u1-evo-chart-row.awakened {
  background: rgba(255, 198, 92, 0.12);
  border-color: rgba(255, 198, 92, 0.4);
}

.u1-evo-pair-side,
.u1-evo-result-side {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  flex-wrap: wrap;
}

.u1-evo-pair-side span {
  color: #e4e9f7;
  font-weight: 700;
}

.u1-evo-result-side strong {
  color: #ffe18d;
  font-weight: 800;
  font-size: 12px;
}

.u1-evo-op,
.u1-evo-arrow {
  font-style: normal;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.56);
}

.u1-evo-arrow {
  color: #ffd166;
}

/* 19.5 Mobile Landscape Support (e.g. 844x390 rotated phone) */
@media (orientation: landscape) and (max-height: 520px) {
  #game-shell {
    width: min(100vw, 680px);
    height: 100vh;
    max-width: 100vw;
    max-height: 100vh;
  }

  .u1-desktop-frame {
    display: none;
  }

  .u1-title-hero {
    padding: calc(12px + var(--safe-top)) 16px 0;
  }

  .u1-title-seal-mark {
    margin-bottom: 4px;
    font-size: 10px;
    padding: 2px 9px;
  }

  .u1-title-logo-main {
    font-size: 38px;
  }

  .u1-title-logo-sub {
    font-size: 20px;
    margin-top: 2px;
  }

  .u1-title-tagline {
    margin-top: 4px;
    font-size: 11px;
  }

  .u1-title-lower {
    padding: 0 18px calc(8px + var(--safe-bottom));
    gap: 6px;
  }

  .u1-title-start-btn {
    min-height: 44px;
    font-size: 16px;
  }

  .u1-dock {
    padding: 4px;
    border-radius: 18px;
  }

  .u1-dock-item {
    min-height: 40px;
    font-size: 10.5px;
    gap: 2px;
  }

  .u1-topbar {
    padding: calc(6px + var(--safe-top)) 12px 4px;
  }

  .u1-topbar-title {
    font-size: 20px;
  }

  .u1-icon-circle-btn {
    width: 38px;
    height: 38px;
  }

  .u1-sticky-bottom {
    padding: 6px 14px calc(8px + var(--safe-bottom));
  }

  .u1-btn {
    min-height: 42px;
    padding: 8px 14px;
    font-size: 14px;
  }

  .u1-hud-top {
    padding: calc(6px + var(--safe-top)) 12px 0;
    gap: 4px;
  }

  .u1-hud-clock-digits {
    font-size: 20px;
  }

  .u1-hud-bottom {
    padding: 0 14px calc(10px + var(--safe-bottom));
  }

  .u1-dash-btn {
    width: 56px;
    height: 56px;
  }

  .u1-ult-btn {
    width: 66px;
    height: 66px;
  }

  .u1-sheet-panel {
    max-height: 94vh;
  }

  .u1-credits-hero {
    padding: calc(10px + var(--safe-top)) 14px 6px;
  }

  .u1-credits-title {
    font-size: 28px;
  }

  .u1-credits-sub {
    font-size: 16px;
  }

  .u1-splash-overlay {
    padding: 14px 18px;
  }

  .u1-splash-moon {
    width: 140px;
    height: 140px;
    top: 8%;
  }

  .u1-splash-logo-main {
    font-size: 38px;
  }

  .u1-splash-logo-sub {
    font-size: 19px;
  }

  .u1-splash-bar-wrap {
    margin-top: 14px;
  }

  .u1-story-band {
    padding: 10px 16px calc(12px + var(--safe-bottom));
  }
}

/* =====================================================================
   20. U1_12 POLISH: QA-046 (Delayed Result Bottom-Up Rise + HUD Fade),
       QA-047 (Hide Fallback Silhouette Behind Real Boss Portrait),
       Half-Height Slim Defense Event Banner + Perimeter Objective Arrow
   ===================================================================== */

/* QA-046: Gently fade HUD during defeat/victory cinematics, then glide Result Screen up from bottom */
.u1-hud {
  transition: opacity 280ms ease;
}

.u1-hud.cinematic-hide {
  opacity: 0;
  pointer-events: none;
}

@keyframes u1ResultRise {
  0% {
    opacity: 0;
    transform: translateY(88px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.u1-result-screen {
  animation: u1ResultRise 620ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* U1_12(5): Keep '혈월에 쓰러짐' / '동이 텄다' cleanly on one calligraphy line (no orphan syllable wrap!) */
.u1-result-title {
  font-size: clamp(28px, 8.4vw, 35px);
  white-space: nowrap;
}

/* QA-047: Completely hide red fallback crest/silhouette SVG once real transparent boss portrait loads! */
.u1-boss-intro-portrait.has-real-portrait {
  background: radial-gradient(circle at 50% 44%, rgba(190, 44, 38, 0.34) 0%, #160c18 68%, #0b0812 100%);
}

.u1-boss-intro-portrait.has-real-portrait .u1-boss-crest-svg,
.u1-stage-boss-chip.has-real-portrait .u1-stage-boss-svg {
  display: none;
}

.u1-boss-intro-img {
  object-fit: contain;
  padding: 2px;
}

/* U1_12(3): Half-Height Ultra-Slim Defense Event Strip (~28px vs previous ~56px) + Thin Progress Bar */
.u1-event-float {
  width: min(292px, calc(100% - 12px));
  align-self: center;
  margin: 0;
  padding: 4px 10px 5px;
  border-radius: 12px;
  gap: 7px;
  background: rgba(12, 19, 34, 0.78);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.38), inset 0 0 0 1px rgba(60, 212, 168, 0.24);
}

.u1-event-ring-wrap {
  width: 22px;
  height: 22px;
}

.u1-event-ring-bg,
.u1-event-ring-fg {
  stroke-width: 2.2;
}

.u1-event-ring-wrap .u1-event-ico {
  width: 16px;
  height: 16px;
  background: rgba(60, 212, 168, 0.16);
}

.u1-event-top {
  font-size: 11px;
  line-height: 1.15;
  margin-bottom: 3px;
}

.u1-event-time {
  font-size: 11px;
}

.u1-event-track {
  height: 3px;
}

.u1-event-dir {
  display: none !important;
}

/* Crisp Screen-Edge Objective Direction Arrow */
.u1-edge-ind {
  padding: 4px 6px;
  border-radius: 11px;
  font-size: 10px;
  font-weight: 800;
}

.u1-edge-ind.kind-event {
  background: rgba(10, 22, 32, 0.86);
  box-shadow:
    0 4px 16px rgba(60, 212, 168, 0.42),
    inset 0 0 0 1.2px rgba(96, 232, 192, 0.72);
}

/* =====================================================================
   21. U1_13 QA-049 (7-Rank Mastery Alignment & Current Position Highlight)
   ===================================================================== */
.u1-trait-card.current {
  background:
    radial-gradient(circle at 8% 20%, var(--sect-glow, rgba(229, 138, 165, 0.24)), transparent 58%),
    rgba(255, 255, 255, 0.08);
  border: 1.5px solid var(--sect-color, #e58aa5);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.36);
}

.u1-trait-rank-pill.current {
  background: var(--sect-color, #e58aa5);
  color: var(--sect-contrast, #121622);
}

.u1-trait-now-pill {
  background: var(--sect-color, #e58aa5) !important;
  color: var(--sect-contrast, #121622) !important;
  font-weight: 800;
}

.u1-trait-req {
  margin-top: 5px;
  font-size: 10.5px;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.01em;
}

.u1-trait-card.current .u1-trait-req {
  color: rgba(255, 240, 226, 0.88);
}

/* U1_13(3) Unified Bottom-Sheet Height & Pause Stat Visibility Polish */
.u1-hub-sheet {
  min-height: min(76vh, 640px);
}

.u1-hub-sheet .u1-sheet-body {
  flex: 1 1 auto;
}

.u1-equip-grid {
  gap: 6px;
}

.u1-equip-slot {
  padding: 6px 8px;
  min-height: 44px;
}

.u1-equip-slot.empty {
  min-height: 36px;
  padding: 5px 8px;
}

/* =====================================================================
   22. U1_14 RELEASE FIRST IMPRESSION: Splash Blood-Moon Emblem,
       1-Line '홈 화면에 추가' Install Hint Pill (Title & Settings)
   ===================================================================== */
.u1-splash-emblem {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 14px;
  border: 2px solid rgba(255, 168, 146, 0.52);
  box-shadow:
    0 12px 34px rgba(0, 0, 0, 0.72),
    0 0 36px rgba(214, 52, 56, 0.45);
  background: #1b0c18;
}

.u1-splash-emblem img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.u1-install-hint-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px 4px 10px;
  border-radius: 999px;
  background: rgba(12, 16, 30, 0.76);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.34);
  max-width: 100%;
}

.u1-install-hint-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  color: rgba(242, 245, 255, 0.88);
  font-size: 11px;
  font-weight: 700;
  text-align: left;
  padding: 3px 0;
  cursor: pointer;
}

.u1-install-hint-main span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u1-install-hint-pill {
  flex-shrink: 0;
  font-style: normal;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(224, 71, 66, 0.88);
  color: #ffffff;
  font-size: 10.5px;
  font-weight: 800;
}

.u1-install-hint-close {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.76);
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.u1-pwa-guide-line {
  margin-top: 6px;
  padding: 7px 10px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--text-secondary);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.4;
  word-break: keep-all;
}

@media (orientation: landscape) and (max-height: 520px) {
  .u1-install-hint-bar {
    display: none;
  }
  .u1-splash-emblem {
    width: 64px;
    height: 64px;
    margin-bottom: 6px;
  }
}

/* =====================================================================
   23. U1_15 KEYBOARD KEYCAPS, CONTROLS TABLE, FIRST-ULT PULSE,
       CH2-11 STORY ARTWORK & STAGE CARD BG, COMPANION SELECT & ALERT
   ===================================================================== */
.u1-key-cap {
  display: none;
  align-items: center;
  justify-content: center;
  font-family: ui-monospace, 'Cascadia Mono', 'Noto Sans KR', monospace;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.02em;
  color: #f8fafc;
  background: rgba(8, 12, 24, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.32);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  pointer-events: none;
  user-select: none;
}

.u1-root.u1-kbd-mode .u1-key-cap {
  display: inline-flex;
}

.u1-glass-orb-btn {
  overflow: visible;
}

.u1-orb-keycap {
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  min-width: 24px;
  height: 17px;
  padding: 0 6px;
  border-radius: 6px;
  font-size: 9.5px;
  z-index: 4;
}

.u1-orb-keycap.ult {
  min-width: 22px;
  height: 18px;
  font-size: 10.5px;
  border-color: rgba(255, 214, 128, 0.56);
  color: #ffe8a3;
}

.u1-ult-btn.ready .u1-orb-keycap.ult {
  background: rgba(44, 16, 22, 0.94);
  border-color: #ffd166;
  color: #fff3c4;
  box-shadow: 0 0 10px rgba(255, 209, 102, 0.55);
}

@keyframes u1FirstUltBeacon {
  0%, 100% {
    transform: scale(1);
    box-shadow:
      0 0 0 2px rgba(255, 214, 102, 0.86),
      0 0 24px rgba(255, 209, 102, 0.65),
      0 0 42px var(--sect-glow, rgba(229, 138, 165, 0.55));
  }
  50% {
    transform: scale(1.13);
    box-shadow:
      0 0 0 4px rgba(255, 232, 148, 0.98),
      0 0 38px rgba(255, 209, 102, 0.92),
      0 0 62px var(--sect-glow, rgba(229, 138, 165, 0.82));
  }
}

.u1-ult-btn.first-ready-pulse {
  animation: u1FirstUltBeacon 0.95s ease-in-out infinite !important;
  z-index: 5;
}

.u1-lu-keycap {
  position: absolute;
  top: 8px;
  left: 8px;
  width: 20px;
  height: 20px;
  border-radius: 6px;
  font-size: 11px;
  z-index: 3;
}

.u1-btn-keycap {
  margin-left: 4px;
  padding: 2px 5px;
  border-radius: 5px;
  font-size: 10px;
}

/* First-run 3-second bottom controls bar (PC keyboard mode only) */
.u1-opening-ctrl-bar {
  position: absolute;
  left: 50%;
  bottom: 106px;
  transform: translateX(-50%);
  z-index: 19;
  max-width: calc(100% - 24px);
  padding: 6px 13px;
  border-radius: 999px;
  background: rgba(10, 14, 27, 0.84);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
  color: rgba(244, 247, 255, 0.94);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  transition: opacity 240ms ease, transform 240ms ease;
}

.u1-opening-ctrl-bar.fading {
  opacity: 0;
  transform: translateX(-50%) translateY(6px);
}

.u1-root.u1-touch-mode .u1-opening-ctrl-bar {
  display: none !important;
}

/* Compact Controls Table (Pause Modal & Settings Modal) */
.u1-controls-table {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  margin-bottom: 6px;
}

.u1-ctrl-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 10px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 255, 255, 0.09);
  min-width: 0;
}

.u1-ctrl-item:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

.u1-ctrl-label {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-secondary);
  white-space: nowrap;
}

.u1-ctrl-kbd {
  font-family: ui-monospace, 'Cascadia Mono', 'Noto Sans KR', monospace;
  font-size: 10.5px;
  font-weight: 800;
  color: #f8fafc;
  background: rgba(8, 12, 24, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.22);
  padding: 2px 7px;
  border-radius: 6px;
  white-space: nowrap;
}

/* Ch2-11 Single-Art Continuous Slow Zoom & Sequential Line Fade */
@keyframes u1StorySlowZoom {
  0% {
    transform: scale(1.0) translate3d(0, 0, 0);
  }
  100% {
    transform: scale(1.16) translate3d(0, -1.5%, 0);
  }
}

.u1-story-kenburns.single-art {
  animation: u1StorySlowZoom 18s ease-out forwards;
}

@keyframes u1StoryLineFade {
  0% {
    opacity: 0;
    transform: translateY(8px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.u1-story-text.u1-story-line-enter {
  animation: u1StoryLineFade 240ms ease-out;
}

.u1-story-disciple-wrap {
  transition: opacity 280ms ease, transform 280ms ease;
}

.u1-story-disciple-wrap.u1-story-disciple-hidden {
  opacity: 0;
  transform: translateY(18px);
  pointer-events: none;
}

/* Stage Select Chapter Card Subtle Story Art Background */
.u1-path-card {
  position: relative;
  overflow: hidden;
}

.u1-path-card > :not(.u1-path-card-art) {
  position: relative;
  z-index: 1;
}

.u1-path-card-art {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 32%;
  opacity: 0;
  pointer-events: none;
  z-index: 0;
  transition: opacity 260ms ease;
}

.u1-path-card-art.loaded {
  opacity: 0.42;
}

.u1-path-card-art::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    95deg,
    rgba(13, 18, 34, 0.92) 0%,
    rgba(13, 18, 34, 0.72) 56%,
    rgba(13, 18, 34, 0.48) 100%
  );
}

.u1-path-node-wrap.selected .u1-path-card-art.loaded {
  opacity: 0.56;
}

.u1-path-node-wrap.locked .u1-path-card-art.loaded {
  opacity: 0.24;
  filter: grayscale(0.75);
}

/* Companion Select Screen ('동행 고르기') */
.u1-companion-screen {
  display: flex;
  flex-direction: column;
}

.u1-comp-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 6px 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.u1-comp-pair-card {
  border-radius: 20px;
  padding: 16px 14px 14px;
  background:
    radial-gradient(circle at 80% 18%, var(--sect-glow, rgba(229, 138, 165, 0.24)), transparent 58%),
    linear-gradient(180deg, rgba(24, 32, 56, 0.88) 0%, rgba(13, 18, 34, 0.94) 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.42);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.u1-comp-pair-visual {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.u1-comp-pair-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 92px;
}

.u1-comp-big-avatar {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  overflow: hidden;
  border: 2.5px solid var(--ring-color, var(--sect-color));
  box-shadow: 0 0 22px -4px var(--ring-color, var(--sect-color)), 0 6px 16px rgba(0, 0, 0, 0.45);
  background: rgba(12, 16, 30, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
}

.u1-comp-big-avatar.empty {
  border-style: dashed;
  border-color: rgba(255, 255, 255, 0.28);
  box-shadow: none;
  color: rgba(255, 255, 255, 0.45);
}

.u1-comp-big-avatar .u1-portrait-frame {
  width: 100%;
  height: 100%;
}

.u1-comp-slot-label {
  font-size: 11px;
  font-weight: 700;
  color: rgba(244, 247, 255, 0.88);
  white-space: nowrap;
}

.u1-comp-pair-link {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 18px;
}

.u1-comp-link-line {
  width: 18px;
  height: 1.5px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.14), var(--sect-color), rgba(255, 255, 255, 0.14));
}

.u1-comp-link-mark {
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(10, 14, 27, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: var(--sect-color);
  font-size: 11px;
  font-weight: 800;
}

.u1-comp-detail {
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-comp-detail-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.u1-comp-detail-title {
  font-size: 17px;
  font-weight: 900;
  color: #ffffff;
}

.u1-comp-detail-sub {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-comp-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.u1-comp-skill-pill,
.u1-comp-joint-pill {
  font-size: 11px;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 999px;
  line-height: 1.2;
}

.u1-comp-skill-pill {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #f4f7ff;
}

.u1-comp-skill-pill strong {
  color: var(--sect-color);
}

.u1-comp-joint-pill {
  background: rgba(255, 209, 102, 0.14);
  border: 1px solid rgba(255, 209, 102, 0.34);
  color: #ffe299;
}

.u1-comp-detail-desc {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
  color: rgba(240, 244, 255, 0.92);
  word-break: keep-all;
}

.u1-comp-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.u1-comp-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 6px 9px;
  border-radius: 16px;
  background: rgba(20, 27, 48, 0.72);
  border: 1.5px solid rgba(255, 255, 255, 0.09);
  color: #f4f7ff;
  cursor: pointer;
  transition: transform 140ms ease, border-color 140ms ease, background 140ms ease, box-shadow 140ms ease;
}

.u1-comp-tile:active {
  transform: scale(0.96);
}

.u1-comp-tile.active {
  background: linear-gradient(180deg, rgba(36, 48, 84, 0.95) 0%, rgba(18, 24, 46, 0.96) 100%);
  border-color: var(--tile-color, var(--sect-color));
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4), 0 0 0 1px var(--tile-color, var(--sect-color));
}

.u1-comp-tile-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--tile-color, rgba(255, 255, 255, 0.22));
  background: rgba(10, 14, 26, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
}

.u1-comp-tile-avatar.solo {
  border-style: dashed;
  color: rgba(255, 255, 255, 0.65);
}

.u1-comp-tile-avatar .u1-portrait-frame {
  width: 100%;
  height: 100%;
}

.u1-comp-tile-sect {
  font-size: 12px;
  font-weight: 800;
  color: #ffffff;
  white-space: nowrap;
}

.u1-comp-tile-name {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--text-muted);
  margin-top: -2px;
}

.u1-comp-tile-skill {
  font-size: 10px;
  font-weight: 700;
  color: var(--tile-color, rgba(226, 232, 248, 0.72));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.u1-comp-lock-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-muted);
  font-size: 11px;
  font-weight: 600;
}

.u1-comp-cta-bar {
  padding: 10px 14px calc(14px + env(safe-area-inset-bottom, 0px));
}

/* In-Game Small Companion Portrait Appear Notification */
@keyframes u1CompAlertIn {
  0% {
    opacity: 0;
    transform: translateX(22px) scale(0.95);
  }
  100% {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

.u1-companion-alert {
  position: absolute;
  top: 106px;
  right: 12px;
  z-index: 23;
  max-width: 222px;
  padding: 7px 11px 7px 8px;
  border-radius: 16px;
  background: rgba(11, 16, 30, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1.5px solid var(--ally-color, #ffe299);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55), 0 0 18px -4px var(--ally-color, #ffe299);
  display: flex;
  align-items: center;
  gap: 9px;
  pointer-events: none;
  animation: u1CompAlertIn 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
  transition: opacity 220ms ease, transform 220ms ease;
}

.u1-companion-alert.leaving {
  opacity: 0;
  transform: translateX(18px);
}

.u1-comp-alert-avatar {
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--ally-color, #ffe299);
  background: #0d1222;
}

.u1-comp-alert-avatar .u1-portrait-frame {
  width: 100%;
  height: 100%;
}

.u1-comp-alert-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.u1-comp-alert-tag {
  font-size: 9.5px;
  font-weight: 900;
  letter-spacing: 0.04em;
  color: var(--ally-color, #ffe299);
}

.u1-comp-alert-name {
  font-size: 12.5px;
  font-weight: 900;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-comp-alert-skill {
  font-size: 10.5px;
  font-weight: 700;
  color: rgba(235, 241, 255, 0.82);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (orientation: landscape) and (max-height: 520px) {
  .u1-opening-ctrl-bar {
    bottom: 12px;
    font-size: 10px;
  }
  .u1-comp-strip {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  .u1-comp-big-avatar {
    width: 50px;
    height: 50px;
  }
  .u1-companion-alert {
    top: 72px;
  }
}

.u1-root.reduce-motion *,
.u1-root.reduce-motion *::before,
.u1-root.reduce-motion *::after {
  animation-duration: 0.01ms !important;
  transition-duration: 0.01ms !important;
}

@media (prefers-reduced-motion: reduce) {
  .u1-root *,
  .u1-root *::before,
  .u1-root *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`;function In(a,e,t,i,o){const n=vs(e,t),s=Kt(),c=!!e.dailyRecords[s.dateKey]?.cleared,d=!Da()&&!cn(),f=Ai(),h=d?`
      <div class="u1-install-hint-bar" data-ref="installHint">
        <button type="button" class="u1-install-hint-main" data-action="install-hint" ${f?"":'aria-label="홈 화면에 추가 안내"'}>
          ${_("download",13)}
          <span>${r(i(f?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</span>
          ${f?`<em class="u1-install-hint-pill">${r(i("ui.pwa.installNow"))}</em>`:""}
        </button>
        <button type="button" class="u1-install-hint-close" data-action="dismiss-install" aria-label="${r(i("ui.common.close"))}">×</button>
      </div>
    `:"";a.innerHTML=`
    <div class="u1-screen u1-title-screen">
      ${Ns()}
      <div class="u1-title-photo-slot" data-ref="titlePhotoSlot"></div>
      <div class="u1-title-scrim" aria-hidden="true"></div>

      <div class="u1-title-top-actions">
        <button type="button" class="u1-daily-pill-btn ${c?"done":""}" data-action="daily">
          ${_(c?"check":"ultimate",14)}
          <span>${r(i("ui.daily.titleChip"))}</span>
        </button>
      </div>

      <div class="u1-title-hero">
        <div class="u1-title-seal-mark">${r(i("ui.game.sealText"))}</div>
        <h1 class="u1-title-logo-main">${r(i("ui.game.titleMain"))}</h1>
        <div class="u1-title-logo-sub">${r(i("ui.game.titleSub"))}</div>
        <p class="u1-title-tagline">${r(i("ui.game.tagline"))}</p>
      </div>

      <div class="u1-title-lower">
        ${h}
        <button type="button" class="u1-btn u1-btn-cta u1-title-start-btn" data-action="start">
          ${_("play",20)}
          <span>${r(i("ui.title.start"))}</span>
        </button>

        <nav class="u1-dock" aria-label="주 메뉴">
          <button type="button" class="u1-dock-item active" data-action="start">
            ${_("plumSword",20)}
            <span>${r(i("ui.title.tabPlay"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="training">
            ${_("training",20)}
            <span>${r(i("ui.title.training"))}</span>
            ${n?'<span class="u1-dock-badge" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-dock-item" data-action="records">
            ${_("records",20)}
            <span>${r(i("ui.title.records"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="settings">
            ${_("settings",20)}
            <span>${r(i("ui.title.settings"))}</span>
          </button>
        </nav>
      </div>
    </div>
  `;const u=a.querySelector('[data-ref="titlePhotoSlot"]');xt(()=>{if(!u||!u.isConnected)return;const p=lt("title");if(!p||u.querySelector("img"))return;const b=document.createElement("img");b.className="u1-title-bg-photo",b.alt="",b.decoding="async",b.onload=()=>b.classList.add("loaded"),b.onerror=()=>b.remove(),b.src=p,u.appendChild(b)}),a.querySelectorAll('[data-action="start"]').forEach(p=>{p.addEventListener("click",o.onStart)}),a.querySelector('[data-action="training"]')?.addEventListener("click",o.onTraining),a.querySelector('[data-action="records"]')?.addEventListener("click",o.onRecords),a.querySelector('[data-action="daily"]')?.addEventListener("click",o.onDaily),a.querySelector('[data-action="settings"]')?.addEventListener("click",o.onSettings),a.querySelector('[data-action="dismiss-install"]')?.addEventListener("click",()=>{Li(),a.querySelector('[data-ref="installHint"]')?.remove()}),a.querySelector('[data-action="install-hint"]')?.addEventListener("click",()=>{Ai()?_a().then(p=>{p==="accepted"&&(Li(),a.querySelector('[data-ref="installHint"]')?.remove())}):o.onSettings()})}function Rn(a,e,t,i,o,n,s){const c=Ct(t),d=Ma(e,t),f=c.map(h=>{const u=bt(e,h.id),g=u>=h.maxLevel,p=Xt(h,u),b=$a(e,h),L=o===h.id,v=!g&&!b&&p!==null?Math.max(1,p-e.silver):0;let S="";for(let N=0;N<h.maxLevel;N+=1)S+=`<span class="u1-upg-seg ${N<u?"filled":""}"></span>`;const R=g?"max":b?"ready":"cant",I=g?n("ui.common.max"):`${W(p??0)}${n("ui.common.silverUnit")}`,E=g?"":b?`<span class="u1-upg-buy-tag">+${r(n("ui.training.buy"))}</span>`:`<span class="u1-upg-deficit">${r(n("ui.training.shortBy",{diff:W(v)}))}</span>`;return`
        <button
          type="button"
          class="u1-upg-card ${g?"maxed":b?"affordable":"unaffordable"} ${L?"u1-upg-just-bought":""}"
          data-upgrade-id="${r(h.id)}"
          ${g||!b?'aria-disabled="true"':""}
        >
          <div class="u1-upg-top">
            <div class="u1-upg-icon">${_(h.id,18)}</div>
            <div style="min-width:0;flex:1">
              <div class="u1-upg-name">${r(h.name)}</div>
              <div class="u1-upg-desc">${r(Qt(h.desc??""))}</div>
            </div>
          </div>
          <div class="u1-upg-bars">${S}</div>
          <div class="u1-upg-foot">
            <span class="u1-upg-lv">${u}/${h.maxLevel}</span>
            <div class="u1-upg-price-col">
              <span class="u1-upg-price ${R}">${r(I)}</span>
              ${E}
            </div>
          </div>
        </button>
      `}).join("");a.innerHTML=`
    <div class="u1-screen u1-modern-bg">
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${r(n("ui.common.back"))}">
          ${_("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(n("ui.training.heading"))}</div>
          <div class="u1-topbar-sub">${r(n("ui.training.subheading"))}</div>
        </div>
        <span class="u1-silver-chip">${_("silver",14)} ${W(e.silver)}${r(n("ui.common.silverUnit"))}</span>
      </header>

      <div class="u1-scroll-body">
        <div class="u1-training-grid">${f}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button
          type="button"
          class="u1-btn ${i?"u1-btn-danger":"u1-btn-glass"} u1-grow"
          data-action="refund"
          ${d<=0?"disabled":""}
        >
          ${_("reroll",16)}
          <span>${r(i?n("ui.training.refundConfirm"):`${n("ui.training.refund")} (${W(d)}${n("ui.common.silverUnit")})`)}</span>
        </button>
      </footer>
    </div>
  `,a.querySelectorAll("[data-upgrade-id]").forEach(h=>{h.addEventListener("click",()=>{const u=h.dataset.upgradeId,g=c.find(p=>p.id===u);g&&s.onPurchase(g)})}),a.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack),a.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{d>0&&s.onRefundAll()})}const Bn=[{sec:1,id:"grunt"},{sec:30,id:"wolf"},{sec:90,id:"jiangshi"},{sec:180,id:"archer"},{sec:240,id:"bomber"},{sec:300,id:"shield"},{sec:390,id:"assassin"},{sec:480,id:"shaman"}];function Dn(a,e){An(),ln(),Ls();const t=e.getData(),i=js(t.texts),o=Hs(a,i),n=Tt();let s=n.data,c="title",d=!1,f=e.getRunState(),h=null,u="",g=!1,p=0,b=null,L=null,v="",S=null,R=null,I=null,E=null,N=null,T="",M=!1,z=0,F=0,w=null;try{const l=new URLSearchParams(window.location.search).get("input");(l==="touch"||l==="keyboard")&&(w=l)}catch{w=null}function C(){return w==="touch"?!1:w==="keyboard"?!0:!(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(pointer: fine)").matches)}let B=C();function H(){N!==null&&(window.clearTimeout(N),N=null),T="",G.el.classList.remove("cinematic-hide")}function J(l){return typeof l.resultRevealDelayMs=="number"?Math.max(0,l.resultRevealDelayMs):0}const Y=[];let me=null;const ue=new Map;function we(){return!!window.__game}const D=document.createElement("div");D.className="u1-root",a.innerHTML="",a.appendChild(D),D.addEventListener("pointerdown",l=>{l.pointerType==="touch"&&w!=="keyboard"&&st(!1);const x=l.target;x&&x.closest("button:not(:disabled)")&&Zi(s.settings.vibration,10)});const V=document.createElement("div");V.style.cssText="position:absolute;inset:0;pointer-events:none;",D.appendChild(V);const Re=document.createElement("div");Re.className="u1-hurt-vignette",D.appendChild(Re);function y(){let l="";try{l=new URLSearchParams(window.location.search).get("rule")??""}catch{l=""}const x=L?.ruleId||f?.dailyRuleId||l;return x==="noDash"||x==="no_dash"||f!==null&&f.dash.maxCharges<=0}const G=new en(i,{onPause:()=>e.setPaused(!0),onDash:()=>{y()||(Q.getActiveTip()==="dash"&&Fe("dash"),e.triggerDash())},onUltimate:()=>{G.setFirstUltHighlight(!1),Q.getActiveTip()==="ultimate"&&Fe("ultimate"),e.triggerUltimate()},onBossAppear:l=>Rt(l)});G.el.style.display="none",D.appendChild(G.el);const qe=new tn(i,{onChoose:l=>{Q.getActiveTip()==="levelUp"&&Fe("levelUp"),e.chooseLevelUp(l)},onReroll:()=>e.rerollLevelUp(),onBanish:l=>e.banishLevelUp(l)});D.appendChild(qe.el);const Q=new nn(i,{onDismissTip:l=>Fe(l),onDismissAll:()=>{s={...s,onboarding:{...s.onboarding,dismissedAll:!0}},re(s)}});D.appendChild(Q.el);const fe=new on(i,{onResume:()=>e.setPaused(!1),onOpenSettings:()=>ce.open(s.settings,!1),onAbandon:()=>{fe.hide(),Q.hide(),Se(),L=null,G.setDailyRule(null),e.endRun("abandon")}});D.appendChild(fe.el);const ve=new pn(i,{onClose:()=>ve.close(),onClaimAchievement:l=>{const x=Ts(s,l);return x?(s=x,re(s),Be(`${l.name} 보상 수령!`),s):null},onStartDaily:l=>{L=l,je(l.characterId,l.stageId,l.difficultyId,l.seed)},onQuickPlay:()=>{p=0,c="characters",K()},onOpenMastery:()=>{ye.open(s,t,s.selectedCharacterId)}});D.appendChild(ve.el);const ye=new an(i,()=>ye.close());D.appendChild(ye.el);const le=new Xs(i,()=>le.close());D.appendChild(le.el);const ce=new Mn(i,{onChange:l=>{s={...s,settings:l},re(s),be(l),e.applySettings(l)},onExportSave:()=>gs(s),onImportSave:l=>{const x=ms(l);return x?(s=x,be(s.settings),e.applySettings(s.settings),K(),!0):!1},onResetSave:()=>{s=fs(),be(s.settings),e.applySettings(s.settings),Be(i("ui.settings.resetDone")),ce.close(),K()},onOpenHelp:l=>{ce.close(),le.open(s,t,l)},onClose:()=>ce.close()});D.appendChild(ce.el);const at=Cn(D,i),ie=document.createElement("div");ie.className="u1-banner-slot",ie.style.display="none",D.appendChild(ie);const He=new Rs(i);D.appendChild(He.el);function st(l){B=l,D.classList.toggle("u1-kbd-mode",l),D.classList.toggle("u1-touch-mode",!l),Q.setKeyboardMode(l)}function dt(l){const x=s.selectedCompanionId??null;if(!x||x===l)return null;const $=t.characters[x]??de[x];return $&&(ct()||Ke(s,x,$))?x:null}function vt(l,x){const $=Date.now();if($-F<3200)return;const U=window.__game?.stats?.();let P=l||U?.companionId||null;if(!P&&x){for(const[Je,Ne]of Object.entries({...de,...t.characters}))if(Ne.name&&x.includes(Ne.name)||Ne.sect&&x.includes(Ne.sect)){P=Je;break}}if(!P)try{const Je=new URLSearchParams(window.location.search);P=Je.get("companion")||Je.get("ally")||s.selectedCompanionId||null}catch{P=s.selectedCompanionId||null}if(!P)return;const Z=t.characters[P]??de[P];if(!Z)return;F=$;const ae=t.skills[Z.ultimate]?.name||Yt[Z.ultimate]||"합격 지원",Le=i("ui.companion.alertJoined",{name:ae});G.showCompanionAlert(P,Z.sect,Z.name,Z.color,Z.secondaryColor??"#1a1e2e",Le,3400)}function Fe(l){l==="ultimate"&&G.setFirstUltHighlight(!1),Q.hide(),!s.onboarding.seenTips.includes(l)&&(s={...s,onboarding:{...s.onboarding,seenTips:[...s.onboarding.seenTips,l]}},re(s))}function Ue(l){s.onboarding.seenTips.includes(l)||(s={...s,onboarding:{...s.onboarding,seenTips:[...s.onboarding.seenTips,l]}},re(s))}function be(l){G.setLeftHandMode(l.leftHandMode),Q.setLeftHandMode(l.leftHandMode),D.classList.toggle("reduce-motion",l.reduceFlash),D.classList.toggle("u1-text-large",l.textScale==="large"),D.classList.toggle("u1-text-xlarge",l.textScale==="xlarge");const x=Ii.find($=>$.id===l.colorblindEnemyRim)??Ii[0];D.style.setProperty("--enemy-rim-color",x.hex),document.documentElement.dataset.enemyRim=x.id,document.documentElement.dataset.quality=l.quality,document.documentElement.style.setProperty("--enemy-rim-color",x.hex)}function nt(){R!==null&&(window.clearTimeout(R),R=null),I!==null&&(window.clearTimeout(I),I=null)}function Ce(){Se()}function Se(){nt(),Y.length=0,me=null,ie.innerHTML="",ie.style.display="none",He.hide()}function ot(){if(me!==null||I!==null)return;const l=Y.shift();if(!l){ie.innerHTML="",ie.style.display="none";return}if(c==="playing"&&(f?.phase==="paused"||f?.phase==="levelUp")){Y.length=0,ie.innerHTML="",ie.style.display="none";return}if(me=l.key,D.classList.toggle("in-combat",c==="playing"),D.classList.toggle("has-top-banner",G.hasTopBanner()),D.classList.toggle("has-perf-chip",G.hasPerfChip()),l.kind==="bossEntry"){const x=l.boss.introLine?`<div class="u1-boss-entry-quote">“${r(l.boss.introLine)}”</div>`:"";ie.innerHTML=`
        <div class="u1-boss-entry-banner u1-banner-capped" role="status">
          <div class="u1-boss-entry-tag">${r(i("ui.hud.bossTag"))}</div>
          <div class="u1-boss-entry-name">${r(l.boss.name)}</div>
          ${x}
        </div>
      `}else l.kind==="cutin"?(l.sectColor&&De(l.sectColor),ie.innerHTML=`
        <div class="u1-cutin-banner u1-banner-capped" role="status">
          <div class="u1-cutin-tag">${r(l.tag)}</div>
          <div class="u1-cutin-name">${r(l.name)}</div>
        </div>
      `):ie.innerHTML=`
        <div class="u1-toast u1-toast-queued" role="status">${r(l.text)}</div>
      `;ie.style.display="flex",R=window.setTimeout(()=>{R=null,me=null,ie.innerHTML="",ie.style.display="none",Y.length>0&&(I=window.setTimeout(()=>{I=null,ot()},120))},l.durationMs)}function It(l){const x=Date.now(),$=ue.get(l.key)??0;if(x-$<2500||me===l.key||Y.some(P=>P.key===l.key))return;if(ue.set(l.key,x),Y.length>=3){let P=Y.findIndex(Z=>Z.priority<=l.priority);if(P<0)return;Y.splice(P,1)}let U=Y.length;for(let P=0;P<Y.length;P+=1)if(l.priority>Y[P].priority){U=P;break}Y.splice(U,0,l),ot()}function Be(l){const x=l.trim();if(x&&!x.startsWith("마두 출현")&&!(we()&&x.startsWith("정예 등장"))){if(c==="playing"&&(x.includes("동행 합격")||x.includes("합격 지원"))){vt(void 0,x);return}c==="playing"&&f?.defenseEvent&&(x.includes("봉화대")||x.includes("사형제")||x.includes("현판")||x.includes("결계석"))&&!x.includes("성공")&&!x.includes("실패")||c==="playing"&&(f?.phase==="paused"||f?.phase==="levelUp")||(x.includes("비급 상자")&&Q.maybeShow("chest",s.onboarding)&&Ue("chest"),It({kind:"toast",priority:1,key:`toast:${x}`,durationMs:2e3,text:x}))}}function Rt(l){nt(),Y.length=0,me=null,ie.innerHTML="",ie.style.display="none",He.show(l)}function Bt(l,x,$){$&&De($),!we()&&It({kind:"cutin",priority:2,key:`cutin:${l}:${x}`,durationMs:950,tag:l,name:x,sectColor:$})}function Ye(){s.settings.reduceFlash||(Re.classList.add("active"),E!==null&&window.clearTimeout(E),E=window.setTimeout(()=>{Re.classList.remove("active"),E=null},150),Zi(s.settings.vibration,28))}function De(l){D.style.setProperty("--sect-color",l),D.style.setProperty("--sect-glow",At(l,.36)),D.style.setProperty("--sect-contrast",Lt(l))}function je(l,x,$,U){H(),u="",h=null,v="",M=!1,z=0,F=0,G.resetRunTracking(),G.setDailyRule(L?{id:L.ruleId,title:L.ruleTitle}:null),Se(),Q.hide();const P=dt(l);s={...s,selectedCharacterId:l,selectedCompanionId:P,selectedStageId:x,selectedDifficultyId:$},re(s);const Z=Ta(s,t.meta);c="playing",V.innerHTML="",G.el.style.display="flex",e.startRun({characterId:l,companionId:P,stageId:x,difficultyId:$,metaBonuses:Z,seed:U,dailyRuleId:L?.ruleId,dailyRuleTitle:L?.ruleTitle,dailyRuleDesc:L?.ruleDesc})}function yt(l,x,$){L=null,s={...s,selectedCharacterId:l,selectedStageId:x,selectedDifficultyId:$},re(s),s.onboarding.seenStories.includes(x)?je(l,x,$):(c="story",K())}function kt(l){s.onboarding.seenStories.includes(l)||(s={...s,onboarding:{...s.onboarding,seenStories:[...s.onboarding.seenStories,l]}},re(s))}function Dt(l){let x=!1,$=s.discoveredSkills,U=s.discoveredEvolutions,P=s.discoveredEnemies,Z=s.stats.eventSuccessCounts;for(const ae of l.weapons)ae.id&&!$.includes(ae.id)&&($===s.discoveredSkills&&($=[...$]),$.push(ae.id),x=!0),ae.evolved&&ae.id&&!U.includes(ae.id)&&(U===s.discoveredEvolutions&&(U=[...U]),U.push(ae.id),x=!0);for(const ae of l.passives)ae.id&&!$.includes(ae.id)&&($===s.discoveredSkills&&($=[...$]),$.push(ae.id),x=!0);l.boss?.id&&!P.includes(l.boss.id)&&(P===s.discoveredEnemies&&(P=[...P]),P.push(l.boss.id),x=!0);for(const ae of Bn)l.elapsedSec>=ae.sec&&t.enemies[ae.id]&&!P.includes(ae.id)&&(P===s.discoveredEnemies&&(P=[...P]),P.push(ae.id),x=!0);if(l.defenseEvent&&l.defenseEvent.status==="success"){const ae=`${l.defenseEvent.type}:${Math.floor(l.elapsedSec/30)}`;ae!==v&&(v=ae,Z={...Z,[l.defenseEvent.type]:(Z[l.defenseEvent.type]??0)+1},x=!0)}x&&(s={...s,discoveredSkills:$,discoveredEvolutions:U,discoveredEnemies:P,stats:{...s.stats,eventSuccessCounts:Z}},re(s))}function K(){if(g=!1,ve.close(),le.close(),Ce(),Se(),c==="playing"){V.innerHTML="",G.el.style.display="flex";return}if(G.el.style.display="none",qe.update(null),fe.hide(),Q.hide(),c==="title")p=0,In(V,s,t.meta,i,{onStart:()=>{p=0,c="characters",K()},onTraining:()=>{b=null,c="training",K()},onRecords:()=>{Ce(),ve.open(s,t,"history")},onDaily:()=>{Ce(),ve.open(s,t,"daily")},onSettings:()=>{Ce(),ce.open(s.settings,!0)}});else if(c==="characters")fn(V,s,t,s.selectedCharacterId,p,i,{onSelectCharacter:(l,x)=>{p=x,s={...s,selectedCharacterId:l},re(s),K()},onBack:()=>{p=0,c="title",K()},onConfirm:l=>{p=0;const x=s.selectedCompanionId===l?null:s.selectedCompanionId??null;s={...s,selectedCharacterId:l,selectedCompanionId:x},re(s),c="stages",K()},onQuickStart:l=>{p=0;const x=s.selectedCompanionId===l?null:s.selectedCompanionId??null;s={...s,selectedCharacterId:l,selectedCompanionId:x},re(s),c="companion",K()},onOpenMastery:l=>{ye.open(s,t,l)}});else if(c==="companion"){const l=s.selectedCharacterId,x=dt(l);qs(V,s,t,l,x,i,{onSelectCompanion:$=>{s={...s,selectedCompanionId:$},re(s),K()},onBack:()=>{p=0,c="characters",K()},onPickStage:()=>{c="stages",K()},onStartRun:$=>{s={...s,selectedCompanionId:$},re(s),yt(l,s.selectedStageId,s.selectedDifficultyId)}})}else if(c==="stages")kn(V,s,t,s.selectedCharacterId,s.selectedStageId,s.selectedDifficultyId,i,{onSelectStage:l=>{s={...s,selectedStageId:l},re(s),K()},onSelectDifficulty:l=>{s={...s,selectedDifficultyId:l},re(s),K()},onBack:()=>{p=0,c="companion",K()},onStartRun:(l,x)=>{yt(s.selectedCharacterId,l,x)}});else if(c==="story"){const l=s.selectedStageId,x=s.selectedCharacterId,$=s.selectedDifficultyId;Ln(V,l,x,t,i,{onComplete:()=>{kt(l),je(x,l,$)},onSkip:()=>{kt(l),je(x,l,$)}})}else if(c==="training")wt();else if(c==="result"){const l=f?.result??null;if(!l){c="title",K();return}const x=G.getRunTelemetry(),$={...l,maxCombo:l.maxCombo??x.maxCombo,damageTaken:l.damageTaken??x.damageTaken};bn(V,$,h,s,t,i,{onRetry:()=>{H(),u="",h=null,v="",M=!1,z=0,F=0,G.resetRunTracking(),c="playing",V.innerHTML="",G.el.style.display="flex",e.retryRun()},onTraining:()=>{L=null,G.setDailyRule(null),e.endRun("returnToTitle"),b=null,c="training",K()},onTitle:()=>{L=null,G.setDailyRule(null),e.endRun("returnToTitle"),c="title",K()}})}else if(c==="ending"){const l=!!f?.result;Vs(V,i,{onGoResult:l?()=>{c="result",K()}:void 0,onGoTitle:()=>{L=null,G.setDailyRule(null),l&&e.endRun("returnToTitle"),c="title",K()}},d),d=!1}}function wt(){Rn(V,s,t.meta,g,b,i,{onPurchase:l=>{const x=ys(s,l);if(!x){Be(i("ui.training.needSilver"));return}s=x,g=!1,b=l.id,re(s),Be(i("ui.training.purchased",{name:l.name})),wt(),S!==null&&window.clearTimeout(S),S=window.setTimeout(()=>{b=null,S=null},620)},onRefundAll:()=>{if(!g){g=!0,wt();return}s=ks(s,t.meta),g=!1,b=null,re(s),Be(i("ui.training.refundDone")),wt()},onBack:()=>{b=null,c="title",K()}})}function ke(l){const x=Q.getActiveTip();if(x==="ultimate"&&(!l.ultimate.ready||l.ultimate.gauge<100)?(G.setFirstUltHighlight(!1),Q.dismissIfActive("ultimate",!0)):x==="dash"&&l.dash.charges<=0?Q.dismissIfActive("dash",!0):x==="levelUp"&&l.phase!=="levelUp"&&Q.dismissIfActive("levelUp",!0),s.onboarding.dismissedAll)return;if(l.phase==="levelUp"&&l.levelUp){Q.maybeShow("levelUp",s.onboarding)&&Ue("levelUp");return}if(l.phase!=="playing"){G.setFirstUltHighlight(!1),Q.hide();return}if(!M&&l.elapsedSec<4.5&&!s.onboarding.seenTips.includes("controlsBar")&&(M=!0,G.showOpeningControlBar(3e3),Ue("controlsBar")),l.ultimate.ready&&l.ultimate.gauge>=100&&!s.onboarding.seenTips.includes("ultimate")){Q.getActiveTip()&&Q.getActiveTip()!=="ultimate"&&Q.hide(),Q.maybeShow("ultimate",s.onboarding)&&(G.setFirstUltHighlight(!0),Ue("ultimate"));return}if(Q.getActiveTip())return;!y()&&l.dash.charges>0&&l.elapsedSec>=4&&l.elapsedSec<=25&&Q.maybeShow("dash",s.onboarding)&&Ue("dash")}function _e(l){const x=l!==void 0?l:e.getRunState();if(f=x,!x)return;if(De(x.sectColor),x.phase==="victory"||x.phase==="defeat"){Q.hide(),qe.update(null),fe.hide(),Se();let U=!1,P=u;if(x.result){const Le=`${x.result.characterId}:${x.result.stageId}:${Math.round(x.result.elapsedSec)}:${x.result.kills}:${x.result.silverEarned}:${x.result.victory}`;if(P=Le,Le!==u){u=Le,U=!0;const Je=L!==null,Ne=Je?Math.round(x.result.silverEarned*(L.silverBonusPct/100)):0,Bi=x.result.silverEarned+Ne,Zt=Ea(s,{characterId:x.result.characterId,stageId:x.result.stageId,difficultyId:x.result.difficultyId,victory:x.result.victory,elapsedSec:x.result.elapsedSec,kills:x.result.kills,silverEarned:Bi,level:x.result.level,weaponIds:x.result.weapons.map(et=>et.id),passiveIds:x.result.passives.map(et=>et.id),evolvedIds:x.result.weapons.filter(et=>et.evolved).map(et=>et.id),isDaily:Je,dailyDateKey:L?.dateKey},t.characters,t.meta);s=Zt.save,h=Zt,re(s)}}const Z=x.phase==="victory"&&x.result?.stageId==="ch11",ae=()=>{N=null,T="",G.el.classList.remove("cinematic-hide"),Z?(d=!1,c="ending"):c="result",K()};if(U){const Le=J(x);if(Le>0&&c==="playing"){H(),T=P,G.el.classList.add("cinematic-hide"),N=window.setTimeout(()=>{T===P&&ae()},Le);return}H(),ae();return}if(N!==null)return;c!=="result"&&c!=="ending"&&ae();return}if(x.phase==="idle"){c==="playing"&&(c="title",K());return}c!=="playing"&&(c="playing",V.innerHTML="",G.el.style.display="flex"),Dt(x),G.update(x);const $=window.__game?.stats?.();$&&typeof $.companionStrikeCount=="number"&&($.companionStrikeCount>z&&$.companionId?(z=$.companionStrikeCount,vt($.companionId)):$.companionStrikeCount<z&&(z=$.companionStrikeCount)),G.el.classList.toggle("cinematic-hide",x.hp<=0),D.classList.toggle("in-combat",!0),D.classList.toggle("has-top-banner",G.hasTopBanner()),D.classList.toggle("has-perf-chip",G.hasPerfChip()),x.phase==="levelUp"&&x.levelUp?(Se(),fe.hide(),qe.update(x.levelUp,x.characterId,x.sectColor,x.weapons,x.passives,t.skills)):qe.update(null),x.phase==="paused"?(Ce(),Se(),fe.show(x,t.skills)):fe.hide(),ke(x)}function oe(l,x){if(l.length===0)return;const $=document.activeElement,U=$?l.indexOf($):-1,P=U<0?0:(U+x+l.length)%l.length,Z=l[P];Z.focus(),Z.scrollIntoView({block:"nearest",behavior:"smooth"})}function _t(l){w!=="touch"&&st(!0);const x=document.activeElement?.tagName;if(x==="TEXTAREA"||x==="INPUT"){l.key==="Escape"&&ce.isOpenModal()&&(l.preventDefault(),ce.close());return}if(le.isOpenModal()){if(l.key==="Escape")l.preventDefault(),le.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const $=Array.from(le.el.querySelectorAll("[data-help-tab]")),U=$.findIndex(P=>P.classList.contains("active"));$.length>0&&$[(Math.max(0,U)+(l.key==="ArrowRight"?1:-1)+$.length)%$.length].click()}return}if(ye.isOpenModal()){if(l.key==="Escape")l.preventDefault(),ye.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const $=Array.from(ye.el.querySelectorAll("[data-mastery-char]")),U=$.findIndex(P=>P.classList.contains("active"));$.length>0&&$[(Math.max(0,U)+(l.key==="ArrowRight"?1:-1)+$.length)%$.length].click()}return}if(ce.isOpenModal()){l.key==="Escape"&&(l.preventDefault(),ce.close());return}if(ve.isOpenModal()){if(l.key==="Escape")l.preventDefault(),ve.close();else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const $=Array.from(ve.el.querySelectorAll("[data-hub-tab]")),U=$.findIndex(P=>P.classList.contains("active"));$.length>0&&$[(Math.max(0,U)+(l.key==="ArrowRight"?1:-1)+$.length)%$.length].click()}return}if(c==="title"){const $=Array.from(V.querySelectorAll(".u1-title-start-btn, .u1-dock-item, .u1-daily-pill-btn"));if(l.key==="ArrowRight"||l.key==="ArrowDown")l.preventDefault(),oe($,1);else if(l.key==="ArrowLeft"||l.key==="ArrowUp")l.preventDefault(),oe($,-1);else if(l.key==="Enter"||l.code==="Space"){l.preventDefault();const U=document.activeElement;U&&$.includes(U)?U.click():V.querySelector(".u1-title-start-btn")?.click()}return}if(c==="story"){l.code==="Space"||l.key==="Enter"||l.key==="ArrowRight"?(l.preventDefault(),V.querySelector('[data-action="next"], [data-action="advance"]')?.click()):l.key==="Escape"&&(l.preventDefault(),V.querySelector('[data-action="skip"]')?.click());return}if(c==="ending"){l.code==="Space"||l.key==="Enter"||l.key==="ArrowRight"?(l.preventDefault(),V.querySelector('[data-action="next"], [data-action="advance"], [data-action="result"], [data-action="title"]')?.click()):l.key==="Escape"&&(l.preventDefault(),V.querySelector('[data-action="skip"], [data-action="title"]')?.click());return}if(c==="characters"){if(l.key==="ArrowLeft")l.preventDefault(),V.querySelector('[data-action="prev"]')?.click();else if(l.key==="ArrowRight")l.preventDefault(),V.querySelector('[data-action="next"]')?.click();else if(l.key==="Enter"||l.code==="Space"){l.preventDefault();const $=document.activeElement;$&&V.contains($)&&$.tagName==="BUTTON"?$.click():V.querySelector('[data-action="confirm"]')?.click()}else l.key==="ArrowDown"?(l.preventDefault(),V.querySelector('[data-action="stage-pick"]')?.focus()):l.key==="m"||l.key==="M"?(l.preventDefault(),V.querySelector('[data-action="mastery"]')?.click()):l.key==="Escape"&&(l.preventDefault(),V.querySelector('[data-action="back"]')?.click());return}if(c==="companion"){const $=Array.from(V.querySelectorAll("[data-companion-id]"));if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const U=$.findIndex(P=>P.classList.contains("active"));if($.length>0){const P=$[(Math.max(0,U)+(l.key==="ArrowRight"?1:-1)+$.length)%$.length];P.click(),P.scrollIntoView({inline:"nearest",block:"nearest"})}}else l.key==="Enter"||l.code==="Space"?(l.preventDefault(),V.querySelector('[data-action="start"]')?.click()):l.key==="Escape"&&(l.preventDefault(),V.querySelector('[data-action="back"]')?.click());return}if(c==="stages"){const $=Array.from(V.querySelectorAll("[data-stage-id]")),U=Array.from(V.querySelectorAll("[data-diff-id]"));if(l.key==="ArrowDown"||l.key==="ArrowUp"){l.preventDefault();const P=$.findIndex(Z=>Z.getAttribute("aria-current")==="true");$.length>0&&($[(Math.max(0,P)+(l.key==="ArrowDown"?1:-1)+$.length)%$.length].click(),window.requestAnimationFrame(()=>{V.querySelector('[aria-current="true"]')?.scrollIntoView({block:"nearest"})}))}else if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();const P=U.findIndex(Z=>Z.classList.contains("active"));U.length>0&&U[(Math.max(0,P)+(l.key==="ArrowRight"?1:-1)+U.length)%U.length].click()}else l.key==="Enter"||l.code==="Space"?(l.preventDefault(),V.querySelector('[data-action="start"]')?.click()):l.key==="Escape"&&(l.preventDefault(),V.querySelector('[data-action="back"]')?.click());return}if(c==="training"){const $=Array.from(V.querySelectorAll("[data-upgrade-id]"));if(l.key==="ArrowRight")l.preventDefault(),oe($,1);else if(l.key==="ArrowLeft")l.preventDefault(),oe($,-1);else if(l.key==="ArrowDown")l.preventDefault(),oe($,2);else if(l.key==="ArrowUp")l.preventDefault(),oe($,-2);else if(l.key==="Enter"||l.code==="Space"){const U=document.activeElement;U&&$.includes(U)&&(l.preventDefault(),U.click())}else l.key==="Escape"&&(l.preventDefault(),V.querySelector('[data-action="back"]')?.click());return}if(c==="result"){l.key==="Enter"||l.code==="Space"?(l.preventDefault(),V.querySelector('[data-action="retry"]')?.click()):l.key==="Escape"&&(l.preventDefault(),V.querySelector('[data-action="title"]')?.click());return}if(!(c!=="playing"||!f)){if(qe.isOpen()&&f.levelUp){const $=Number(l.key);if($>=1&&$<=f.levelUp.choices.length){const U=f.levelUp.choices[$-1];U&&(l.preventDefault(),Q.getActiveTip()==="levelUp"&&Fe("levelUp"),e.chooseLevelUp(U.id))}else(l.key==="r"||l.key==="R")&&f.levelUp.rerollsLeft>0&&(l.preventDefault(),e.rerollLevelUp());return}if(l.key==="Escape"||l.key==="p"||l.key==="P")l.preventDefault(),f.phase==="paused"?(ce.close(),e.setPaused(!1)):f.phase==="playing"&&e.setPaused(!0);else if(f.phase==="playing")if(l.code==="Space"){if(l.preventDefault(),y())return;Q.getActiveTip()==="dash"&&Fe("dash"),e.triggerDash()}else(l.key==="e"||l.key==="E")&&(l.preventDefault(),G.setFirstUltHighlight(!1),Q.getActiveTip()==="ultimate"&&Fe("ultimate"),e.triggerUltimate())}}function Ze(l){l.preventDefault()}function Oe(l){const x=l.target,$=ce.isOpenModal()||ve.isOpenModal()||ye.isOpenModal()||le.isOpenModal();if(c==="playing"&&!$&&f?.phase==="playing"){l.preventDefault();return}(!x||!x.closest(".u1-scroll-body, .u1-sheet-body, .u1-mastery-strip"))&&l.preventDefault()}window.addEventListener("keydown",_t),window.addEventListener("contextmenu",Ze),window.addEventListener("wheel",Oe,{passive:!1}),st(B),be(s.settings),e.applySettings(s.settings),n.recoveredFromCorruption&&Be(i("ui.settings.recoveredToast"));let rt=null;if(e.subscribe&&(rt=e.subscribe(l=>_e(l))),f&&f.phase!=="idle")_e(f);else{try{const l=new URLSearchParams(window.location.search).get("screen");l==="ending"?(d=!1,c="ending"):l==="credits"?(d=!0,c="ending"):(l==="stages"||l==="characters"||l==="companion"||l==="training"||l==="story")&&(c=l)}catch{}K()}return{render(l){_e(l)},openScreen(l){H(),p=0,c=l,l==="playing"&&f?_e(f):K()},openSettings(l){l?ce.open(s.settings,c!=="playing"):ce.close()},openRecords(l="history"){ve.open(s,t,l)},notify(l){l.type==="playerHurt"?Ye():l.type==="ultimateCast"?Bt(i("ui.hud.ultimate"),l.name,l.sectColor):l.type==="evolutionAwaken"?Bt(i("ui.hud.evolutionAwaken"),l.name,l.sectColor):l.type==="companionAppear"?vt(l.companionId,l.skillName||l.name):l.type==="toast"&&Be(l.text)},destroy(){window.removeEventListener("keydown",_t),window.removeEventListener("contextmenu",Ze),window.removeEventListener("wheel",Oe),o.destroy(),He.destroy(),at.destroy(),rt&&rt(),S!==null&&window.clearTimeout(S),nt(),H(),E!==null&&window.clearTimeout(E),D.remove()}}}const _n={active:!1,originX:0,originY:0,knobX:0,knobY:0};function Nn(){const a=new URLSearchParams(window.location.search),e=Number(a.get("seed")),t=Number(a.get("speed")),i=Number(a.get("t")),o=(a.get("quality")??"auto").toLowerCase(),n=o==="low"||o==="medium"||o==="high"?o:"auto",s=(a.get("dmg")??"").toLowerCase(),c=s==="all"||s==="crit"||s==="off"?s:null,d=(a.get("bot")??"off").toLowerCase(),f=d==="beginner"||d==="normal"||d==="pro"?d:"off";return{autoStart:a.has("char")||a.has("stage")||a.has("bot")||a.has("t")||a.has("god")||a.has("speed"),seed:Number.isFinite(e)&&a.has("seed")?e:12345,charId:a.get("char")??"huashan",companionId:a.get("companion")??a.get("ally")??null,stageId:a.get("stage")??"ch01",difficultyId:a.get("diff")??"normal",dailyRuleId:a.get("rule")??null,speed:Number.isFinite(t)&&t>0?Math.min(32,t):1,godMode:a.get("god")==="1"||a.get("god")==="true",noTrain:a.get("notrain")==="1"||a.get("notrain")==="true",botMode:f,skipTime:Number.isFinite(i)&&i>0?i:0,perf:a.get("perf")==="1"||a.get("perf")==="true",postProcess:a.get("post")!=="0"&&a.get("post")!=="false",tiltShift:a.get("tilt")!=="0"&&a.get("tilt")!=="false",quality:n,damageNumbers:c}}function ha(a,e,t,i,o,n=!1){const s=a.getStatsSnapshot();let c="idle";e&&(!n&&s.status==="victory"?c="victory":!n&&s.status==="defeat"?c="defeat":t?c="paused":s.status==="levelup"?c="levelUp":c="playing");const d=s.weapons.map(b=>({id:b.id,name:b.name,icon:b.icon,level:b.level,maxLevel:b.maxLevel,evolved:b.evolved,totalDamage:b.damage})),f=s.passives.map(b=>({id:b.id,name:b.name,icon:b.icon,level:b.level,maxLevel:b.maxLevel,summary:b.summary})),h=a.data.skills[a.charDef.ultimate];let u=null;if(s.defenseEvent){const b=s.defenseEvent,L=b.x-a.playerX,v=b.y-a.playerY,S=Math.hypot(L,v);u={type:b.type,title:b.type==="ward"?`${b.title} (${b.step}/${b.totalSteps})`:b.title,remainingSec:Math.max(0,b.timeLeft),durationSec:b.duration,progress:Math.max(0,Math.min(1,b.progress)),hp:b.type==="beacon"||b.type==="plaque"?Math.ceil(b.hp):void 0,maxHp:b.type==="beacon"||b.type==="plaque"?Math.ceil(b.maxHp):void 0,dirX:S>.1?L/S:0,dirY:S>.1?v/S:0,distanceMeters:S,status:b.status}}let g=null;c==="levelUp"&&a.currentChoices.length>0&&(g={offerId:s.levelUpOfferId,newLevel:s.level,queuedCount:Math.max(0,a.pendingLevelUps-1),rerollsLeft:s.rerollsLeft,banishesLeft:s.banishesLeft,choices:a.currentChoices.map(b=>({id:b.id,skillId:b.skillId,kind:b.kind==="fallback"?"consumable":b.kind,name:b.name,icon:b.icon,currentLevel:b.currentLevel,nextLevel:b.nextLevel,maxLevel:b.maxLevel,deltaText:b.deltaText,isNew:b.isNew,canEvolve:b.canEvolve,evolvePartnerName:b.evolveHint,canBanish:b.kind==="weapon"||b.kind==="passive"}))});let p=null;if(c==="victory"||c==="defeat"){const b=Math.max(1,s.elapsed),L=s.weapons.map(v=>({skillId:v.id,name:v.name,icon:v.icon,kind:v.evolved?"evolution":"weapon",level:v.level,evolved:v.evolved,totalDamage:v.damage,dps:Math.round(v.damage/b)}));if(s.ultimateDamage>0&&h&&L.push({skillId:a.charDef.ultimate,name:h.name,icon:h.icon??a.charDef.ultimate,kind:"ultimate",level:1,totalDamage:s.ultimateDamage,dps:Math.round(s.ultimateDamage/b)}),s.sectDamage>0){const v=a.data.skills[a.charDef.sectSkill];L.push({skillId:a.charDef.sectSkill,name:v?.name??a.charDef.sectSkill,icon:v?.icon??a.charDef.sectSkill,kind:"sect",level:1,totalDamage:s.sectDamage,dps:Math.round(s.sectDamage/b)})}L.sort((v,S)=>S.totalDamage-v.totalDamage),p={victory:c==="victory",characterId:s.charId,stageId:s.stageId,difficultyId:s.difficultyId,elapsedSec:s.elapsed,kills:s.kills,silverEarned:s.gold,silverBonusText:a.plaqueGoldMult>1?"현판 보너스 +30%":void 0,level:s.level,weapons:d,passives:f,damageBreakdown:L}}return{phase:c,characterId:s.charId,stageId:s.stageId,difficultyId:s.difficultyId,sectColor:a.charDef.color,elapsedSec:s.elapsed,stageDurationSec:s.duration,hp:s.hp,maxHp:s.maxHp,shield:s.shield,xp:s.xp,xpToNext:s.xpNeed,level:s.level,kills:s.kills,silver:s.gold,weapons:d,passives:f,dash:{cooldownRemaining:s.dashCooldown,cooldownMax:s.dashMaxCooldown,charges:s.dashCharges,maxCharges:s.dashMaxCharges},ultimate:{id:a.charDef.ultimate,name:h?.name??"절초",gauge:s.ultGauge,ready:s.ultGauge>=(a.data.meta.ultGauge?.maxGauge??100)&&a.ultCooldownTimer<=0,activeRemaining:s.ultActiveRemaining},boss:s.bossActive?{id:s.bossId,name:s.bossName,hp:s.bossHp,maxHp:s.bossMaxHp,phase:s.bossPhase>=2?2:1,introLine:s.bossIntroLine}:null,defenseEvent:u,levelUp:g,result:p,stats:{...a.stats},perf:i?{fps:Math.round(o),enemies:s.enemyCount,projectiles:s.projectileCount,orbs:s.orbCount}:void 0}}function Pn(a){const e=document.createElement("div");e.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:8;";const t=document.createElement("div");t.style.cssText="position:absolute;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;border:2px solid rgba(255,235,244,0.52);background:rgba(255,235,244,0.1);box-shadow:0 0 12px rgba(0,0,0,0.28);display:none;";const i=document.createElement("div");i.style.cssText="position:absolute;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:rgba(255,240,246,0.72);box-shadow:0 2px 8px rgba(0,0,0,0.35);display:none;",e.appendChild(t),e.appendChild(i),a.appendChild(e);let o=!1;return{update(n){n.active?(o||(t.style.display="block",i.style.display="block",o=!0),t.style.left=`${n.originX}px`,t.style.top=`${n.originY}px`,i.style.left=`${n.knobX}px`,i.style.top=`${n.knobY}px`):o&&(t.style.display="none",i.style.display="none",o=!1)}}}function zn(a,e){const t=document.createElement("div");t.id="move-guide-overlay",t.style.cssText="position:absolute;left:50%;bottom:112px;transform:translateX(-50%);z-index:9;pointer-events:none;display:none;flex-direction:column;align-items:center;gap:8px;transition:opacity 0.35s ease;";const i=document.createElement("div");i.style.cssText="position:relative;width:88px;height:88px;border-radius:50%;border:2px dashed rgba(255,232,240,0.68);background:rgba(20,24,38,0.38);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(0,0,0,0.35);";const o=document.createElement("div");o.className="gupa-guide-finger",o.style.cssText="width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,#fff5f9 0%,#f5b2c9 75%,rgba(245,178,201,0.2) 100%);border:2px solid #ffffff;box-shadow:0 2px 10px rgba(229,138,165,0.6);display:flex;align-items:center;justify-content:center;",o.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1620" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',i.appendChild(o);const n=document.createElement("div");n.textContent=e,n.style.cssText="padding:5px 12px;border-radius:999px;background:rgba(16,18,28,0.78);border:1px solid rgba(255,224,236,0.35);color:#fff5f8;font-size:13px;font-weight:700;letter-spacing:-0.01em;white-space:nowrap;text-shadow:0 1px 3px rgba(0,0,0,0.8);";const s=document.createElement("div");s.textContent="WASD / 방향키로도 이동할 수 있습니다",s.style.cssText="padding:3px 10px;border-radius:999px;background:rgba(16,18,28,0.66);color:#d7e2f5;font-size:11px;white-space:nowrap;",t.appendChild(i),t.appendChild(n),t.appendChild(s),a.appendChild(t);let c=!1,d=!1;return{setVisible(f,h){f!==c&&(t.style.display=f?"flex":"none",c=f),h!==d&&(s.style.display=h?"block":"none",d=h)}}}function qn(a,e){const t=document.createElement("div");t.id="auto-pause-overlay",t.setAttribute("data-ui-interactive","true"),t.style.cssText="position:absolute;inset:0;z-index:25;background:rgba(14,16,26,0.72);backdrop-filter:blur(4px);display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:pointer;pointer-events:auto;";const i=document.createElement("div");i.style.cssText="padding:20px 26px;border-radius:14px;background:rgba(28,30,44,0.94);border:1.5px solid rgba(240,214,174,0.55);box-shadow:0 12px 32px rgba(0,0,0,0.55);text-align:center;";const o=document.createElement("div");o.textContent="일시정지됨 — 눌러서 계속",o.style.cssText="font-size:17px;font-weight:800;color:#fbf3e6;letter-spacing:-0.01em;";const n=document.createElement("div");return n.textContent="화면을 누르거나 이동 키를 누르면 이어집니다",n.style.cssText="margin-top:6px;font-size:12px;color:#c7cedf;",i.appendChild(o),i.appendChild(n),t.appendChild(i),a.appendChild(t),t.addEventListener("pointerdown",s=>{s.stopPropagation(),e()}),{setVisible(s){t.style.display=s?"flex":"none"}}}async function Hn(){if(typeof navigator<"u"&&typeof navigator.vibrate=="function"){let m=!1;const A=()=>{m=!0};window.addEventListener("pointerdown",A,{capture:!0,once:!0,passive:!0}),window.addEventListener("keydown",A,{capture:!0,once:!0,passive:!0}),window.addEventListener("touchstart",A,{capture:!0,once:!0,passive:!0});const k=navigator.vibrate.bind(navigator);try{Object.defineProperty(navigator,"vibrate",{configurable:!0,value:q=>m?k(q):!1})}catch{}}const a=document.getElementById("game-canvas-host"),e=document.getElementById("hud-root"),t=document.getElementById("game-shell"),i=document.getElementById("menu-backdrop"),o=performance.now();let n=Nn(),s,c=null;if(n.autoStart){c=Fi(()=>import("./renderer-Dha3H8ph.js"),__vite__mapDeps([0,1,2,3]),import.meta.url);const[m]=await Promise.all([ui(n.stageId),Gi()]);s=m}else{const[m]=await Promise.all([ui(n.stageId),Gi()]);s=m}let d=null,f=null;const h=()=>{try{const m=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,A=typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:8,k=navigator.deviceMemory;if(m&&(typeof k=="number"&&k<=2||A<=2))return"low";if(m&&(typeof k=="number"&&k<=4||A<=4))return"medium"}catch{}return"high"};let u=n.quality==="auto"?h():n.quality,g=n.quality==="auto";const p="gupa_e1_damage_numbers",b=()=>{if(n.damageNumbers)return n.damageNumbers;try{const m=window.localStorage.getItem(p);if(m==="all"||m==="crit"||m==="off")return m}catch{}return"all"};let L="full",v=!1,S=b();const R=m=>{S=m,d&&d.applyStimulusSettings(L,v,m);try{window.localStorage.setItem(p,m)}catch{}},I=async m=>d||f||(f=(async()=>{const A=await(c??Fi(()=>import("./renderer-Dha3H8ph.js"),__vite__mapDeps([0,1,2,3]),import.meta.url)),k=new A.GameRenderer;return k.postProcessEnabled=n.postProcess,k.tiltShiftEnabled=n.tiltShift,k.qualityTier=u,k.shakeMode=L,k.reduceFlash=v,k.damageNumberMode=S,k.skipIntro=n.skipTime>0||n.botMode!=="off",await k.init(a,m),d=k,k})(),f),E=new es,N=Pn(t),T=zn(t,s.texts["hud.moveHint"]??s.texts.moveHint??"화면을 누른 채 끌어 이동");let M=!0,z=0,F=(()=>{try{const m=window.localStorage.getItem("gupa_e1_hitstop_v1");if(m==="0"||m==="false")return!1}catch{}return!0})();const w=m=>{F=m,y&&(y.hitstopEnabled=m);try{window.localStorage.setItem("gupa_e1_hitstop_v1",m?"1":"0")}catch{}},C=m=>{if(M&&!(typeof navigator>"u"||typeof navigator.vibrate!="function"))try{navigator.vibrate(m)}catch{}};let B=n.autoStart,H=!1,J=!1,Y=0,me=performance.now(),ue=n.speed;const we=n.noTrain?{stats:{},rerolls:0,banishes:0,startLevel:0}:Ta(Tt().data,s.meta);let D={characterId:n.charId,stageId:n.stageId,difficultyId:n.difficultyId,metaBonuses:{stats:we.stats,rerolls:we.rerolls,banishes:we.banishes,startLevel:1+we.startLevel},seed:n.seed};const V=(m,A)=>!m||m===A||!s.characters[m]?null:ct()||Ke(Tt().data,m,s.characters[m])?m:null,Re=V(n.companionId,n.charId);let y=new zi(s,{seed:n.seed,charId:n.charId,companionId:Re,stageId:n.stageId,difficulty:n.difficultyId,dailyRuleId:n.dailyRuleId,godMode:n.godMode,metaStats:we.stats,startLevel:1+we.startLevel,rerolls:we.rerolls,banishes:we.banishes});y.hitstopEnabled=F;let G=new qi(n.botMode);B&&n.skipTime>0&&y.skipToTime(n.skipTime),B&&await I(y);const qe=Number((performance.now()-o).toFixed(1)),Q=()=>{B?i.classList.add("hidden"):i.classList.remove("hidden")};Q();let fe=0,ve=performance.now(),ye=0,le=60,ce=0,at=999,ie=0,He=0,st=0;const dt=240,vt=new Float32Array(dt),Fe=new Float32Array(dt);let Ue=0,be=0,nt=0,Ce=0,Se=0,ot=0;const It=()=>{ce=0,at=999,ie=0,He=0,st=0,Ue=0,be=0,nt=0,Ce=0,Se=0,ot=0},Be={moveX:0,moveY:0,dash:!1,ultimate:!1};let Rt=0,Bt="",Ye=null,De=null,je=0,yt="",kt="",Dt="",K;if(!document.getElementById("e1-xp-ribbon-style")){const m=document.createElement("style");m.id="e1-xp-ribbon-style",m.textContent=`
      .u1-xp-ribbon-track { height: 6px !important; background: rgba(12, 16, 26, 0.68) !important; }
      .u1-xp-ribbon-fill { transition: width 0.15s cubic-bezier(0.22, 1, 0.36, 1), filter 0.14s ease, box-shadow 0.14s ease !important; box-shadow: 0 0 8px rgba(116, 220, 255, 0.65); }
      .u1-xp-ribbon-fill.e1-xp-surge { filter: brightness(1.75) !important; box-shadow: 0 0 14px rgba(145, 240, 255, 0.98), 0 0 24px rgba(255, 224, 110, 0.8) !important; }
    `,document.head.appendChild(m)}const wt=()=>{const m=y.defenseEvent,A=y.bossEnemyIdx>=0&&y.enemies.alive[y.bossEnemyIdx]?Math.ceil(y.enemies.hp[y.bossEnemyIdx]):0,k=`${B?1:0}|${H?1:0}|${y.status}|${ke>0?1:0}|${Math.floor(y.elapsed)}|${Math.ceil(y.hp)}|${Math.ceil(y.playerShield)}|${y.xp}|${y.level}|${y.kills}|${y.gold}|${y.weapons.length}|${y.passives.length}|${Math.floor(y.ultGauge)}|${y.dashCharges}|${Math.ceil(y.dashCooldown*4)}|${A}|${m?.active?`${Math.ceil(m.timeLeft)}:${Math.ceil(m.hp)}`:0}`;return n.perf?`${k}|${Math.round(le)}|${y.enemies.activeCount}`:k};let ke=0,_e=!1;const oe=(m=!0)=>{const A=wt();if(!m&&A===Bt)return;Bt=A;const k=performance.now(),q=ke>0;if(K?.render(ha(y,B,H,n.perf,le,q)),y.bossEnemyIdx>=0&&y.enemies.alive[y.bossEnemyIdx]&&y.enemies.enraged[y.bossEnemyIdx]>=2){const j=e.querySelector(".u1-boss-phase-tag");j&&j.textContent!=="3단계"&&(j.textContent="3단계")}Rt=performance.now()-k},_t=()=>{J&&(J=!1,H=!1,Ze.setVisible(!1),x(),oe(!0))},Ze=qn(t,_t),Oe=new ts(t,{handleActionKeys:!1,isPlayingActive:()=>B&&!H&&y.status==="playing",isRunActive:()=>B&&(y.status==="playing"||H),onPauseToggle:()=>{B&&(H?(J=!1,H=!1,Ze.setVisible(!1)):y.status==="playing"&&(H=!0),x(),oe(!0))},onFirstGesture:()=>E.unlock(),onFirstMove:()=>{J&&_t()},onTapRipple:(m,A)=>{B&&!H&&y.status==="playing"&&d?.spawnTapRipple(m,A)}});if(typeof navigator<"u"&&"serviceWorker"in navigator){if(new URLSearchParams(window.location.search).has("nosw"))navigator.serviceWorker.getRegistrations().then(A=>{const k=new URL("./",window.location.href).href;for(const q of A)(q.scope.startsWith(k)||k.startsWith(q.scope))&&q.unregister()}).catch(()=>{});else if(window.location.protocol==="https:"||window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"){const A=()=>{window.setTimeout(()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})},1500)};document.readyState==="complete"?A():window.addEventListener("load",A,{once:!0})}}const rt=()=>{E.unlock()};window.addEventListener("pointerdown",rt,{passive:!0}),window.addEventListener("touchstart",rt,{passive:!0}),window.addEventListener("touchend",rt,{passive:!0}),window.addEventListener("keydown",rt,{passive:!0});let l=null;const x=()=>{const m=B&&!H&&!document.hidden&&y.status==="playing",A=navigator.wakeLock;if(!(!A||typeof A.request!="function")){if(m){if(l&&!l.released)return;A.request("screen").then(k=>{l=k}).catch(()=>{})}else if(l){const k=l;l=null,k.release().catch(()=>{})}}};e.addEventListener("click",m=>{const k=m.target?.closest("button");if(!k||k.disabled)return;E.unlock();const q=(k.textContent??"").trim();/출진|한판 더|구매|강화|확정|제작 표시|결과 보기/.test(q)||k.classList.contains("u1-btn-cta")?E.playUiSfx("sfx_ui_confirm"):/뒤로|닫기|취소|나가기|건너뛰기/.test(q)?E.playUiSfx("sfx_ui_cancel"):E.playUiSfx("sfx_ui_click")});const $=()=>{!B||H||y.status!=="playing"||G.mode!=="off"||(J=!0,H=!0,Ze.setVisible(!0),oe(!0))};document.addEventListener("visibilitychange",()=>{E.setTabHidden(document.hidden),document.hidden&&$(),x()}),window.addEventListener("blur",()=>{$(),x()});let U=!1;const P=(m=!1)=>{if(U||!B||!y)return!1;if(y.status==="victory"||y.status==="defeat")return U=!0,!1;if(!m&&(G.mode!=="off"||y.elapsed<5&&y.kills===0&&y.gold===0))return!1;try{const A=y.getStatsSnapshot(),k=Tt(),q=Ea(k.data,{characterId:A.charId,stageId:A.stageId,difficultyId:A.difficultyId,victory:!1,elapsedSec:A.elapsed,kills:A.kills,silverEarned:A.gold,level:A.level,weaponIds:A.weapons.map(j=>j.id),passiveIds:A.passives.map(j=>j.id),evolvedIds:A.weapons.filter(j=>j.evolved).map(j=>j.id),isDaily:!1},s.characters);return re(q.save),U=!0,!0}catch{return!1}};window.addEventListener("pagehide",()=>{P(!1)}),window.addEventListener("beforeunload",()=>{P(!1)});const Z=async m=>{D=m,s.stages[m.stageId]||(s=await ui(m.stageId));const A=m.seed??Date.now()&2147483647,k=m,q="companionId"in k&&k.companionId!==void 0?k.companionId:"allyId"in k&&k.allyId!==void 0?k.allyId:n.companionId??Tt().data.selectedCompanionId??null,j=V(q,m.characterId);let se=k.dailyRuleId??k.ruleId??n.dailyRuleId??null;if(!se&&typeof m.seed=="number"){const $e=Kt();m.seed===$e.seed&&m.stageId===$e.stageId&&m.characterId===$e.characterId&&(se=$e.ruleId)}y=new zi(s,{seed:A,charId:m.characterId,companionId:j,stageId:m.stageId,difficulty:m.difficultyId,dailyRuleId:se,godMode:n.godMode,metaStats:m.metaBonuses?.stats,startLevel:m.metaBonuses?.startLevel??1,rerolls:m.metaBonuses?.rerolls??0,banishes:m.metaBonuses?.banishes??0}),y.hitstopEnabled=F,G=new qi(n.botMode),Oe.resetRunMovement(),H=!1,J=!1,Ze.setVisible(!1),fe=0,It();const pe=!d;E.preloadBattleSfx(),E.playRunStartAccent();const X=await I(y);pe||await X.attachSim(y),B=!0,U=!1,ke=0,_e=!1,me=performance.now(),Q(),x(),window.__game&&(window.__game.sim=y),oe(!0)};K=Dn(e,{getData:()=>s,getRunState:()=>B?ha(y,B,H,n.perf,le,ke>0):null,startRun:m=>{E.unlock(),Z(m)},endRun:()=>{B&&!U&&y&&y.status==="playing"&&G.mode==="off"&&P(!1),B=!1,H=!1,J=!1,ke=0,_e=!1,Ze.setVisible(!1),Q(),x(),oe()},retryRun:()=>{E.unlock();const m=(D.seed??n.seed)+1>>>0;Z({...D,seed:m})},setPaused:m=>{B&&(H=m,m||(J=!1,Ze.setVisible(!1)),x(),oe())},chooseLevelUp:m=>{B&&(E.playUiSfx("sfx_ui_confirm"),y.chooseLevelUpById(m),oe())},rerollLevelUp:()=>{if(!B)return!1;const m=y.rerollLevelUp();return m&&oe(),m},banishLevelUp:m=>{if(!B)return!1;const A=y.banishLevelUp(m);return A&&oe(),A},triggerDash:()=>{!B||H||Oe.triggerDash()},triggerUltimate:()=>{!B||H||Oe.triggerUltimate()},applySettings:m=>{E.applyVolume(m.muted,m.masterVolume,m.sfxVolume,m.bgmVolume),M=m.vibration!==!1,L=m.screenShake,v=m.reduceFlash;const A=m.damageNumbers;(A==="all"||A==="crit"||A==="off")&&R(A),d&&d.applyStimulusSettings(m.screenShake,m.reduceFlash,S)}});const Le=()=>L==="off"&&v&&!F&&!M&&S==="off",Je=m=>{const A="gupa_e1_prev_stimulus_v1";if(m){try{const se={screenShake:L,reduceFlash:v,vibration:M,hitstop:F,damageNumbers:S};window.localStorage.setItem(A,JSON.stringify(se))}catch{}const k=e.querySelector('[data-shake="off"]');k&&!k.classList.contains("active")&&k.click();const q=e.querySelector('[data-toggle="reduceFlash"]');q&&!q.classList.contains("on")&&q.click();const j=e.querySelector('[data-toggle="vibration"]');j&&j.classList.contains("on")&&j.click(),w(!1),R("off")}else{let k={screenShake:"full",reduceFlash:!1,vibration:!0,hitstop:!0,damageNumbers:"all"};try{const pe=window.localStorage.getItem(A);if(pe){const X=JSON.parse(pe);(X.screenShake==="full"||X.screenShake==="reduced"||X.screenShake==="off")&&(k.screenShake=X.screenShake==="off"?"full":X.screenShake),typeof X.reduceFlash=="boolean"&&(k.reduceFlash=X.reduceFlash),typeof X.vibration=="boolean"&&(k.vibration=X.vibration),typeof X.hitstop=="boolean"&&(k.hitstop=X.hitstop),(X.damageNumbers==="all"||X.damageNumbers==="crit"||X.damageNumbers==="off")&&(k.damageNumbers=X.damageNumbers==="off"?"all":X.damageNumbers)}}catch{}const q=e.querySelector(`[data-shake="${k.screenShake}"]`);q&&!q.classList.contains("active")&&q.click();const j=e.querySelector('[data-toggle="reduceFlash"]');j&&j.classList.contains("on")!==k.reduceFlash&&j.click();const se=e.querySelector('[data-toggle="vibration"]');se&&se.classList.contains("on")!==k.vibration&&se.click(),w(k.hitstop),R(k.damageNumbers)}d&&d.applyStimulusSettings(L,v,S),Ne()},Ne=()=>{const m=e.querySelector('[data-toggle="reduceFlash"]');if(!m)return;const A=m.closest(".u1-setting-row"),k=A?.parentElement;if(!A||!k)return;const q=Le();let j=k.querySelector("[data-e1-low-stimulus]");if(j)j.classList.toggle("on",q),j.setAttribute("aria-checked",String(q));else{const ee=document.createElement("div");ee.className="u1-setting-row",ee.setAttribute("data-e1-low-stimulus-row","1");const xe=document.createElement("div");xe.style.cssText="min-width:0;flex:1";const he=document.createElement("div");he.className="u1-setting-name",he.textContent="자극 줄이기";const Me=document.createElement("div");Me.className="u1-setting-desc",Me.textContent="흔들림·번쩍임·멈칫·진동·숫자 한 번에 끄기",xe.append(he,Me),j=document.createElement("button"),j.type="button",j.className=`u1-switch${q?" on":""}`,j.setAttribute("role","switch"),j.setAttribute("aria-checked",String(q)),j.setAttribute("aria-label","자극 줄이기"),j.dataset.e1LowStimulus="1",j.addEventListener("click",()=>{Je(!Le())}),ee.append(xe,j),(k.querySelector("[data-shake]")?.closest(".u1-setting-row")??A).insertAdjacentElement("beforebegin",ee)}const se=k.querySelectorAll("[data-e1-dmg]");se.length>0&&se.forEach(ee=>ee.classList.toggle("active",ee.dataset.e1Dmg===S));const pe=k.querySelectorAll("[data-e1-hitstop]");if(pe.length>0&&pe.forEach(ee=>ee.classList.toggle("active",ee.dataset.e1Hitstop===(F?"1":"0"))),k.querySelector("[data-damage-numbers]")||k.querySelector("[data-e1-damage-row]"))return;const X=document.createElement("div");X.className="u1-setting-row",X.setAttribute("data-e1-damage-row","1");const $e=document.createElement("span");$e.className="u1-setting-name",$e.textContent="피해 숫자";const $t=document.createElement("div");$t.className="u1-mini-seg";const di=[["off","끄기"],["crit","치명타만"],["all","전부"]],ne=[];for(const[ee,xe]of di){const he=document.createElement("button");he.type="button",he.className=`u1-mini-seg-btn${S===ee?" active":""}`,he.textContent=xe,he.dataset.e1Dmg=ee,he.addEventListener("click",()=>{R(ee);for(const Me of ne)Me.classList.toggle("active",Me.dataset.e1Dmg===ee);Ne()}),ne.push(he),$t.appendChild(he)}if(X.append($e,$t),A.insertAdjacentElement("afterend",X),!k.querySelector("[data-e1-hitstop-row]")){const ee=document.createElement("div");ee.className="u1-setting-row",ee.setAttribute("data-e1-hitstop-row","1");const xe=document.createElement("span");xe.className="u1-setting-name",xe.textContent="타격 멈칫";const he=document.createElement("div");he.className="u1-mini-seg";const Me=[];for(const[Nt,Na]of[[!0,"켜기"],[!1,"끄기"]]){const ut=document.createElement("button");ut.type="button",ut.className=`u1-mini-seg-btn${F===Nt?" active":""}`,ut.textContent=Na,ut.dataset.e1Hitstop=Nt?"1":"0",ut.addEventListener("click",()=>{w(Nt);for(const _i of Me)_i.classList.toggle("active",_i.dataset.e1Hitstop===(Nt?"1":"0"));Ne()}),Me.push(ut),he.appendChild(ut)}ee.append(xe,he),X.insertAdjacentElement("afterend",ee)}};new MutationObserver(()=>{if(Ne(),y&&y.dashMaxCharges===0){const m=e.querySelector('button[aria-label*="경공"], .u1-dash-btn');if(m&&m.dataset.e1NoDash!=="1"&&(m.dataset.e1NoDash="1",m.classList.contains("daily-locked")||(m.style.opacity="0.38",m.style.filter="grayscale(0.9)",m.style.pointerEvents="none"),!(m.textContent??"").includes("금지"))){const A=m.querySelector("span:last-child");A&&(A.textContent="금지")}}}).observe(e,{childList:!0,subtree:!0});const Zt={lantern:{source:"unloaded",file:"",triangles:0,parts:0,widthM:0,heightM:0},gate:{source:"unloaded",file:"",triangles:0,parts:0,widthM:0,heightM:0}},et=()=>{let m=1e3/Math.max(1,le),A=m,k=m;if(be>0){let j=0;for(let pe=0;pe<be;pe++){const X=vt[pe];Fe[pe]=X,j+=X}m=j/be;const se=Fe.subarray(0,be);se.sort(),A=se[Math.min(be-1,Math.floor(be*.95))],k=se[Math.min(be-1,Math.floor(be*.99))]}const q=d;return{fps:le,avgFps:ie>0?ce/ie:le,minFps:ie>0?at:le,frameSamples:ie,avgFrameMs:Number(m.toFixed(2)),p95FrameMs:Number(A.toFixed(2)),p99FrameMs:Number(k.toFixed(2)),maxFrameMs:Number(nt.toFixed(2)),qualityTier:q?q.qualityTier:u,autoQuality:g,timings:{envMs:Number((q?.lastTimings.envMs??0).toFixed(2)),updateMs:Number((q?.lastTimings.updateMs??0).toFixed(2)),webglMs:Number((q?.lastTimings.webglMs??0).toFixed(2)),overlayMs:Number((q?.lastTimings.overlayMs??0).toFixed(2)),uiMs:Number(Rt.toFixed(2))},lastStepMs:y.lastStepMs,avgStepMs:y.getStatsSnapshot().avgStepMs,enemyCount:y.enemies.activeCount,projectileCount:y.projectiles.activeCount,orbCount:y.orbs.activeCount,drawCalls:q?.drawCalls??0,dataSource:s.source,loadedSprites:q?q.sprites.getLoadedIds():[],bootMs:qe,jsHeapMB:(()=>{const j=performance.memory;return j&&typeof j.usedJSHeapSize=="number"?Number((j.usedJSHeapSize/(1024*1024)).toFixed(1)):null})(),gpuMemory:q?q.getGpuMemoryStats():{textures:0,geometries:0,estGpuMB:0,enemyMegaSize:0,packedEnemySprites:[]},bakedFxCount:q?.pixelFx.bakedCount??0,floorAvgLuminance:q?.floorAvgLuminance??96,stageExposures:q?q.getStageExposures():{},meshProps:q?.meshRenderer.activePropCount??0,meshAssets:q?q.meshRenderer.getAssetInfo():Zt}};window.__game={sim:y,ui:K,stats:()=>y.getStatsSnapshot(),setSpeed:m=>{ue=Math.max(.25,Math.min(32,m))},grantLevel:(m=1)=>{y.grantLevel(m),oe(!0)},spawn:(m,A=1)=>y.spawn(m,A),spawnBoss:m=>{const A=y.spawnBossNow(m);return St(),oe(!0),A},triggerUlt:()=>{y.ultGauge=100,y.step({moveX:0,moveY:0,dash:!1,ultimate:!0},pt),St(),oe(!0)},triggerJointStrike:m=>{const A=y.triggerJointStrikeNow(m);return St(),oe(!0),A},triggerCompanionStrike:()=>{const m=y.triggerCompanionJointStrike();return St(),oe(!0),m},getAvailableCompanions:m=>{const A=m??y.charId,k=Tt().data,q=ct();return Object.keys(s.characters).filter(j=>j!==A&&(q||Ke(k,j,s.characters[j])))},triggerHazard:()=>{const m=y.triggerStageHazardNow();return St(),m},triggerEvent:m=>{y.startDefenseEvent(m),oe(!0)},settleInterruptedRun:()=>P(!0),audioState:()=>E.getDebugState(),setQuality:m=>{m==="auto"?(g=!0,Ce=0,Se=0):(g=!1,u=m,d?.setQualityTier(m))},setDamageNumbers:m=>{R(m)},getDamageNumbers:()=>S,getStimulusState:()=>({screenShake:L,reduceFlash:v,hitstopEnabled:F,vibrationEnabled:M,damageNumbers:S,lowStimulus:Le()}),triggerInkBanner:(m,A="오의 각성",k=16770155,q=1.2,j=!0)=>{d?.triggerInkBanner(m,A,k,q,j)},resetPerf:It,perf:et,renderDiag:()=>d?.getRenderDiagnostics()??null,restart:async(m={})=>{n={...n,...m},ue=n.speed,d&&(d.postProcessEnabled=n.postProcess,d.tiltShiftEnabled=n.tiltShift),await Z({characterId:n.charId,stageId:n.stageId,difficultyId:n.difficultyId,metaBonuses:D.metaBonuses,seed:n.seed}),n.skipTime>0&&(y.skipToTime(n.skipTime),oe(!0))}};function St(){d?.ingestEvents(y.events,y),E.processEvents(y.events,y.charId);let m=!1;for(let A=0;A<y.events.count;A++){const k=y.events.items[A];if(k.type===O.Hit&&(k.flag&1)===1){const q=performance.now();q-z>=120&&(z=q,C(12))}else if(k.type===O.GuardBreak)C(k.value===pi.Boss?[24,18,42]:[16,14,28]);else if(k.type===O.BossSlam)C(k.flag>=2?[18,12,26]:14);else if(k.type===O.BossKill)C([30,22,30,22,65]);else if(k.type===O.Kill&&k.value===pi.Elite)C([18,22,34]);else if(k.type===O.PlayerHit)C([24,18,36]),K.notify({type:"playerHurt"});else if(k.type===O.Ultimate)C([22,16,42]),K.notify({type:"ultimateCast",name:k.text,sectColor:y.charDef.color}),m=!0;else if(k.type===O.Evolve)C([18,14,18,14,45]),K.notify({type:"evolutionAwaken",name:k.text,sectColor:y.charDef.color}),m=!0;else if(k.type===O.BossSpawn)C([28,18,40]),K.notify({type:"toast",text:`마두 출현 — ${k.text}`}),m=!0;else if(k.type===O.BossEnrage)C([28,20,44]),K.notify({type:"toast",text:k.text}),m=!0;else if(k.type===O.EliteSpawn)C([18,14,24]),K.notify({type:"toast",text:`정예 등장: ${k.text}`});else if(k.type===O.EventStart||k.type===O.EventEnd)C(k.type===O.EventStart?16:k.flag===1?[18,12,28]:[30,18]),K.notify({type:"toast",text:k.text}),m=!0;else if(k.type===O.ChestOpen)C([16,12,24]),K.notify({type:"toast",text:`비급 상자: ${k.text}`}),m=!0;else if(k.type===O.JointStrike){const q=(k.text||"협객 합격 지원").split("|"),j=q[0]||"협객 합격 지원",se=q[1]||void 0,pe=q[2]||y.jointStrikeAllyId||y.companionId||"",X=pe?s.characters[pe]:void 0;pe?K.notify({type:"companionAppear",companionId:pe,name:X?`${X.sect} ${X.name}`:j,skillName:se,sectColor:X?.color}):K.notify({type:"toast",text:`${j}!`}),m=!0}else k.type===O.Revive?(K.notify({type:"toast",text:s.texts.reviveBanner??"기사회생으로 다시 일어섰습니다!"}),m=!0):k.type===O.Pickup&&k.flag===10?((!De||!De.isConnected)&&(De=e.querySelector(".u1-xp-ribbon-fill")),De&&(De.classList.add("e1-xp-surge"),je=.22),y.level<=2&&(m=!0)):k.type===O.LevelUp?(C([14,12,22]),m=!0):(k.type===O.Victory||k.type===O.Defeat)&&(C(k.type===O.Victory?[20,16,20,16,50]:[45,25,65]),U=!0,_e||(_e=!0,ke=ue>=8?0:2.5,ke>0&&(k.type===O.Victory?d?.triggerInkBanner("혈월을 베고 동이 튼다",y.stageDef.name,16770155,2.35,!0):d?.triggerInkBanner("쓰러지다","붉은 달이 산문을 덮는다",14235720,2.35,!1))),m=!0)}return m}function Di(m){const A=performance.now();Rt=0;const k=Math.max(.001,(m-ve)/1e3),q=Math.min(.1,k);if(ve=m,He+=k,st++,He>=.25&&(le=st/He,He=0,st=0,B&&y.tick>30&&(ce+=le,ie++,le<at&&(at=le))),g&&d!==null&&B&&!H&&y.tick>30&&d&&(Ce+=k,Se++,Ce>=.35)){const ne=Se/Ce;Ce=0,Se=0,ne<48?(ot++,ot>=2&&(ot=0,d.qualityTier==="high"&&ne<38?d.setQualityTier("low"):d.qualityTier==="high"&&ne<48?d.setQualityTier("medium"):d.qualityTier==="medium"&&ne<46&&d.setQualityTier("low"))):ot=0}let se=!1;if(B&&!H&&(y.status==="levelup"&&G.mode!=="off"&&(y.chooseLevelUp(G.chooseLevelUp(y)),se=!0),y.status==="playing")){const ne=y.bossVictoryDelay>0?.25:ue===1&&y.massKillSlowMoTimer>0?.38:ue;fe+=q*ne;const ee=ne<=1?2:Math.max(4,Math.ceil(ne*2));let xe=0;for(;fe>=pt&&xe<ee&&y.status==="playing";)G.mode!=="off"?G.decideInput(y,Be):Oe.sample(Be,pt),y.step(Be,pt),St()&&(se=!0),G.mode!=="off"&&y.pendingLevelUps>0&&(y.chooseLevelUp(G.chooseLevelUp(y)),se=!0),fe-=pt,xe++;fe>pt*4&&(fe=0)}B&&H&&Oe.pollGamepadPauseOnly(),B&&(y.status==="victory"||y.status==="defeat")&&(_e||(_e=!0,ke=ue>=8?0:2.5,ke>0&&(y.status==="victory"?d?.triggerInkBanner("혈월을 베고 동이 튼다",y.stageDef.name,16770155,2.35,!0):d?.triggerInkBanner("쓰러지다","붉은 달이 산문을 덮는다",14235720,2.35,!1))),ke>0&&(ke=Math.max(0,ke-k),ke<=0&&(se=!0)));const pe=Math.max(0,Math.min(1,fe/pt));if(je>0&&(je=Math.max(0,je-q),je<=0&&De&&De.classList.remove("e1-xp-surge")),B&&d){const ne=y.hitstopTimer>0?0:y.bossVictoryDelay>0?.25:y.massKillSlowMoTimer>0?.28:Math.min(1,ue);if(d.render(y,pe,q,ne),(!Ye||!Ye.isConnected)&&(Ye=e.querySelector(".u1-feet-hp"),yt="",kt="",Dt=""),Ye){const ee=d.getPlayerFootScreenPct(),xe=`${ee.xPct.toFixed(1)}%`,he=`calc(${ee.yPct.toFixed(1)}% + 8px)`,Me=ee.visible?"1":"0";xe!==yt&&(Ye.style.left=xe,yt=xe),he!==kt&&(Ye.style.top=he,kt=he),Me!==Dt&&(Ye.style.opacity=Me,Dt=Me)}}const X=B&&!H&&y.status==="playing";let $e="normal";if(y.bossEnemyIdx>=0&&y.enemies.alive[y.bossEnemyIdx])$e="boss";else if(y.defenseEvent?.active||y.enemies.activeCount>=120)$e="elite";else if(y.enemies.activeCount>0){for(let ne=0;ne<y.enemies.capacity;ne++)if(y.enemies.alive[ne]&&y.enemies.tier[ne]===pi.Elite){$e="elite";break}}X&&y.telegraphs.activeCount>Y&&E.playSfx("sfx_danger_warn",{pitchSpread:.04,volume:.5,priority:!0,fallback:()=>E.playUiSfx("sfx_ui_cancel")}),Y=y.telegraphs.activeCount;const $t=B?y.status==="victory"||y.status==="defeat"?"result":"playing":"title";if(E.update(q,{stageId:y.stageId,charId:y.charId,intensity:$e,moving:Math.abs(y.playerVx)>.2||Math.abs(y.playerVy)>.2,blizzardActive:y.blizzardActiveTimer>0,runActive:B,paused:H||$t==="playing"&&y.status!=="playing",screenMode:$t}),X){N.update(Oe.getJoystickVisual());const ne=G.mode==="off"&&!Oe.hasMoved,ee=ne&&m-me<3200;T.setVisible(ne,ee)}else N.update(_n),T.setVisible(!1,!1);ye+=k;const di=d?.qualityTier==="low"?.2:.1;if(B&&(se||ye>=di)&&(ye=0,oe(se)),B&&y.tick>30){const ne=performance.now()-A;vt[Ue]=ne,Ue=(Ue+1)%dt,be<dt&&be++,ne>nt&&(nt=ne)}requestAnimationFrame(Di)}requestAnimationFrame(Di)}Hn();export{Un as h,Gi as l};
