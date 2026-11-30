const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./renderer-BeHE7d5T.js","./three-vendor-DtvY9IJa.js","./sim-core-YXZt_xNW.js","./pixelfx-9s_GFqZk.js"])))=>i.map(i=>d[i]);
import{a as Xt,B as Le,W as Ve,S as W,A as zt,C as lt,b as Et,g as Qt,r as La,c as Ca,i as pi,d as mt,D as Os,e as _a,M as za,f as Fa,h as Li,j as ys,k as js,l as qa,s as Tt,m as Us,n as Gs,o as Vs,p as It,q as Te,t as Ks,u as Ws,v as Qs,w as ks,x as Ys,y as ws,z as Xs,E as Zs,F as ta,L as Js,G as Ha,H as Oa,I as ja,J as ri,K as Ut,N as ia,O as en,P as tn,Q as an}from"./sim-core-YXZt_xNW.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const sn="modulepreload",nn=function(o,e){return new URL(o,e).href},Ua={},Ga=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let n=function(p){return Promise.all(p.map(h=>Promise.resolve(h).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const c=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=n(t.map(p=>{if(p=nn(p,i),p in Ua)return;Ua[p]=!0;const h=p.endsWith(".css"),v=h?'[rel="stylesheet"]':"";if(!!i)for(let f=c.length-1;f>=0;f--){const k=c[f];if(k.href===p&&(!h||k.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${v}`))return;const b=document.createElement("link");if(b.rel=h?"stylesheet":sn,h||(b.as="script"),b.crossOrigin="",b.href=p,u&&b.setAttribute("nonce",u),document.head.appendChild(b),h)return new Promise((f,k)=>{b.addEventListener("load",f),b.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${p}`)))})}))}function a(n){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=n,window.dispatchEvent(c),!c.defaultPrevented)throw n}return s.then(n=>{for(const c of n||[])c.status==="rejected"&&a(c.reason);return e().catch(a)})};let Mi=null,vi=null;async function on(o="./data/audio.json"){return Mi||vi||(vi=(async()=>{try{const e=await fetch(Xt(o),{cache:"no-store"});if(!e.ok)return null;const t=await e.json();return!t||typeof t!="object"?null:(Mi={version:typeof t.version=="number"?t.version:1,mix:t.mix&&typeof t.mix=="object"?t.mix:void 0,bgm:t.bgm&&typeof t.bgm=="object"?t.bgm:void 0,sfx:t.sfx&&typeof t.sfx=="object"?t.sfx:void 0,skills:t.skills&&typeof t.skills=="object"?t.skills:void 0},Mi)}catch{return null}finally{vi=null}})(),vi)}function rn(){return Mi}const Va={version:1,sfx:{},bgm:{}};let qe=null,yi=null,li=null;function ln(){if(li!==null)return li;if(typeof document>"u")return li=!1,!1;try{const o=document.createElement("audio");li=!!(o.canPlayType&&o.canPlayType('audio/ogg; codecs="vorbis"')!=="")}catch{li=!1}return li}async function Fi(){return qe||yi||(yi=(async()=>{try{const o=await fetch(Xt("./assets/audio/manifest.json"),{cache:"no-store"});if(!o.ok)return qe=Va,qe;const e=await o.json();return qe={version:typeof e.version=="number"?e.version:1,buildId:typeof e.buildId=="string"?e.buildId:Le,sfx:e.sfx&&typeof e.sfx=="object"?e.sfx:{},bgm:e.bgm&&typeof e.bgm=="object"?e.bgm:{},fileHashes:e.fileHashes&&typeof e.fileHashes=="object"?e.fileHashes:void 0},qe}catch{return qe=Va,qe}finally{yi=null}})(),yi)}function cn(){return qe}function Ss(o){if(!o||o.length===0)return null;const e=ln(),t=e?".ogg":".mp3",i=e?".mp3":".ogg",s=o.find(n=>n.toLowerCase().endsWith(t));return s||(o.find(n=>n.toLowerCase().endsWith(i))??o[0]??null)}function aa(o){if(!qe)return null;const e=Ss(qe.sfx[o]);if(!e)return null;const t=qe.fileHashes?.[`sfx/${e}`]||qe.buildId||Le;return Xt(`./assets/audio/sfx/${e}`,t)}function dn(o){if(!qe)return null;const e=Ss(qe.bgm[o]);if(!e)return null;const t=qe.fileHashes?.[`bgm/${e}`]||qe.buildId||Le;return Xt(`./assets/audio/bgm/${e}`,t)}const qi={ch01:{scale:[293.66,349.23,392,440,523.25,587.33],bassRoot:146.83,bpm:112,melodyPattern:[0,2,3,-1,4,3,2,0,1,2,3,5,4,3,2,-1],ambientKind:"wind",footstepFreq:420,bgmBattleId:"bgm_battle_a"},ch02:{scale:[329.63,392,440,493.88,587.33,659.25],bassRoot:164.81,bpm:124,melodyPattern:[0,3,2,4,3,1,2,0,5,4,3,2,4,2,1,0],ambientKind:"market",footstepFreq:560,bgmBattleId:"bgm_battle_b"},ch03:{scale:[261.63,293.66,329.63,392,440,523.25],bassRoot:130.81,bpm:104,melodyPattern:[0,-1,3,4,5,-1,4,3,2,3,1,0,3,-1,2,0],ambientKind:"temple",footstepFreq:380,bgmBattleId:"bgm_battle_a"},ch04:{scale:[440,523.25,587.33,659.25,783.99,880],bassRoot:110,bpm:108,melodyPattern:[0,2,3,5,4,3,2,-1,3,4,5,3,2,1,0,-1],ambientKind:"pond",footstepFreq:480,bgmBattleId:"bgm_battle_a"},ch05:{scale:[392,440,523.25,587.33,659.25,783.99],bassRoot:196,bpm:116,melodyPattern:[0,1,3,2,4,3,1,0,5,4,2,3,1,0,2,-1],ambientKind:"wind",footstepFreq:320,bgmBattleId:"bgm_battle_a"},ch06:{scale:[277.18,329.63,369.99,415.3,493.88,554.37],bassRoot:138.59,bpm:108,melodyPattern:[0,-1,1,3,2,1,0,-1,4,3,1,2,0,-1,1,0],ambientKind:"wind",footstepFreq:300,bgmBattleId:"bgm_battle_b"},ch07:{scale:[311.13,369.99,415.3,466.16,554.37,622.25],bassRoot:155.56,bpm:120,melodyPattern:[0,2,4,3,2,0,1,2,5,3,4,2,1,0,2,-1],ambientKind:"wind",footstepFreq:340,bgmBattleId:"bgm_battle_a"},ch08:{scale:[349.23,392,440,523.25,587.33,698.46],bassRoot:174.61,bpm:118,melodyPattern:[0,3,4,5,4,2,3,1,0,2,4,3,5,4,2,0],ambientKind:"pond",footstepFreq:440,bgmBattleId:"bgm_battle_a"},ch09:{scale:[293.66,329.63,392,440,523.25,587.33],bassRoot:146.83,bpm:122,melodyPattern:[0,0,2,3,4,3,2,0,5,3,4,2,3,1,0,0],ambientKind:"wind",footstepFreq:360,bgmBattleId:"bgm_battle_b"},ch10:{scale:[349.23,415.3,466.16,523.25,622.25,698.46],bassRoot:174.61,bpm:114,melodyPattern:[5,4,3,-1,2,3,4,2,1,0,2,3,4,5,3,-1],ambientKind:"snow",footstepFreq:950,bgmBattleId:"bgm_battle_b"},ch11:{scale:[277.18,329.63,369.99,415.3,493.88,554.37],bassRoot:138.59,bpm:132,melodyPattern:[0,3,4,3,5,4,3,2,0,4,5,4,3,2,1,0],ambientKind:"blood",footstepFreq:460,bgmBattleId:"bgm_battle_b"}},un={huashan:{rate:1.05,filterHz:3400,filterType:"highshelf"},shaolin:{rate:.85,filterHz:1100,filterType:"lowpass"},gaibang:{rate:.9,filterHz:1500,filterType:"lowpass"},wudang:{rate:1.08,filterHz:2600,filterType:"peaking"},emei:{rate:1.12,filterHz:3600,filterType:"highshelf"},zhongnan:{rate:.96,filterHz:2200,filterType:"peaking"},qingcheng:{rate:1.09,filterHz:3e3,filterType:"highshelf"},diancang:{rate:1.03,filterHz:2800,filterType:"peaking"},kongtong:{rate:.88,filterHz:1300,filterType:"lowpass"},kunlun:{rate:1.14,filterHz:3800,filterType:"highshelf"}},Ka=7,pn=9,hn=2,fn=1.78,Hi=.8,gn=.78,mn=["sfx_ui_click","sfx_ui_confirm","sfx_ui_cancel"];function Wa(o,e,t=1e-4){const s=new Float32Array(new ArrayBuffer(128));for(let a=0;a<32;a++){const n=a/31;o?s[a]=Math.max(1e-4,t+(e-t)*Math.sin(n*Math.PI*.5)):s[a]=Math.max(1e-4,e*Math.cos(n*Math.PI*.5))}return s}function Qa(o=.74,e=.84){const i=new Float32Array(new ArrayBuffer(8196)),s=Math.max(.02,e-o);for(let a=0;a<2049;a++){const n=a/2048*2-1,c=Math.abs(n);let l;c<=o?l=c:l=o+s*Math.tanh((c-o)/s),i[a]=n<0?-l:l}return i}const bn={sfx_hit_blade:.72,sfx_hit_blunt:.78,sfx_hit_fist:.92,sfx_hit_throw:1.05,sfx_hit_fire:.72,sfx_hit_ice:1.15,sfx_hit_crit:.76,sfx_swing_blade:.56,sfx_swing_blunt:.54,sfx_swing_throw:.82,sfx_kill_normal:.64,sfx_kill_elite:.85,sfx_pickup_xp:.76,sfx_pickup_silver:.92,sfx_pickup_heal:.9,sfx_dash:.72,sfx_ultimate_cast:.84,sfx_evolve_awaken:.92,sfx_level_up:.82,sfx_player_hit:.92,sfx_revive:1.05,sfx_danger_warn:1.32,sfx_elite_spawn:.88,sfx_boss_spawn:.72,sfx_boss_enrage:.78,sfx_boss_kill:1.05,sfx_chest_open:1.15,sfx_event_start:.82,sfx_event_success:1.15,sfx_event_fail:.62,sfx_joint_strike:.92,sfx_mass_kill:.66,sfx_victory:.85,sfx_defeat:.72,sfx_ui_click:.78,sfx_ui_confirm:1.25,sfx_ui_cancel:1.35,sfx_thunder_strike:.72,sfx_poison_hiss:.26,sfx_wind_blade:.62,sfx_lion_roar:.74,sfx_fire_explode:.72,sfx_metal_graze:.64,sfx_qi_hum:.24,sfx_palm_blast:.78,sfx_heartbeat_low:.72},xn=["sfx_hit_blade","sfx_hit_blunt","sfx_hit_fist","sfx_hit_throw","sfx_hit_fire","sfx_hit_ice","sfx_hit_crit","sfx_swing_blade","sfx_swing_blunt","sfx_swing_throw","sfx_thunder_strike","sfx_poison_hiss","sfx_wind_blade","sfx_lion_roar","sfx_fire_explode","sfx_metal_graze","sfx_qi_hum","sfx_palm_blast","sfx_heartbeat_low","sfx_kill_normal","sfx_kill_elite","sfx_pickup_xp","sfx_pickup_silver","sfx_pickup_heal","sfx_dash","sfx_level_up","sfx_player_hit","sfx_danger_warn","sfx_chest_open","sfx_ultimate_cast","sfx_evolve_awaken","sfx_elite_spawn","sfx_boss_spawn","sfx_boss_enrage","sfx_boss_kill","sfx_event_start","sfx_event_success","sfx_event_fail","sfx_mass_kill","sfx_joint_strike","sfx_revive","sfx_victory","sfx_defeat"],vn={sfx_hit_blade:72,sfx_hit_blunt:78,sfx_hit_fist:74,sfx_hit_throw:68,sfx_hit_fire:88,sfx_hit_ice:88,sfx_hit_crit:78,sfx_swing_blade:118,sfx_swing_blunt:125,sfx_swing_throw:105,sfx_kill_normal:96,sfx_pickup_xp:56,sfx_pickup_silver:64,sfx_pickup_heal:75,sfx_danger_warn:300,sfx_ui_click:45,sfx_thunder_strike:140,sfx_poison_hiss:550,sfx_wind_blade:120,sfx_lion_roar:240,sfx_fire_explode:180,sfx_metal_graze:135,sfx_qi_hum:700,sfx_palm_blast:130,sfx_heartbeat_low:520},j=(o,e,t=.52,i=1,s=110,a=!1)=>({cast:o,hit:e,volume:t,perFrameLimit:i,cooldownMs:s,isDot:a}),yn={plumSword:j("sfx_swing_blade","sfx_hit_blade",.54,1,110),arhatStaff:j("sfx_swing_blunt","sfx_hit_blunt",.6,1,120),drunkStaff:j("sfx_swing_blunt","sfx_hit_blunt",.58,1,115),taijiSword:j(null,"sfx_metal_graze",.42,1,145),goldenNeedle:j("sfx_swing_throw","sfx_hit_throw",.48,1,95),swordArray:j("sfx_metal_graze","sfx_metal_graze",.46,1,160),azureWindBlade:j("sfx_wind_blade","sfx_wind_blade",.52,1,125),sunPiercer:j("sfx_swing_blade","sfx_hit_blade",.56,1,120),heartBreakerFist:j("sfx_swing_blunt","sfx_hit_fist",.58,1,105),lightningSlash:j("sfx_thunder_strike","sfx_hit_ice",.56,1,120),fallingPetals:j(null,"sfx_wind_blade",.34,1,200),goldenBell:j("sfx_qi_hum",null,.3,1,700,!0),begging:j(null,null,0,0,0),yinYangField:j("sfx_qi_hum",null,.28,1,700,!0),buddhaLight:j(null,null,0,0,0),arrayEye:j(null,null,0,0,0),whirlwind:j("sfx_wind_blade",null,.3,1,550,!0),weakpointSight:j(null,null,0,0,0),reverseBlood:j(null,null,0,0,0),cloudDragonStep:j("sfx_thunder_strike",null,.32,1,520,!0),flyingDagger:j("sfx_swing_throw","sfx_hit_throw",.46,1,95),palmWind:j("sfx_palm_blast","sfx_hit_fire",.54,1,130),guardAura:j("sfx_qi_hum",null,.28,1,700,!0),swordOrbit:j(null,"sfx_metal_graze",.42,1,145),thunderTalisman:j("sfx_thunder_strike","sfx_thunder_strike",.58,1,150),fireBomb:j("sfx_fire_explode","sfx_hit_fire",.56,1,220,!0),chainDart:j("sfx_swing_throw","sfx_hit_throw",.48,1,85),frostPalm:j("sfx_hit_ice","sfx_hit_ice",.52,1,130),poisonMist:j("sfx_poison_hiss",null,.22,1,550,!0),lionRoar:j("sfx_lion_roar","sfx_hit_blunt",.62,1,240),fistGale:j("sfx_hit_fist","sfx_hit_fist",.56,1,110),afterimage:j("sfx_wind_blade","sfx_wind_blade",.38,1,150),innerPower:j(null,null,0,0,0),lightStep:j(null,null,0,0,0),ironShirt:j(null,null,0,0,0),meditation:j(null,null,0,0,0),absorb:j(null,null,0,0,0),swiftBlade:j(null,null,0,0,0),heavyBlade:j(null,null,0,0,0),chain:j(null,null,0,0,0),longevity:j(null,null,0,0,0),fate:j(null,null,0,0,0),plum24:j("sfx_swing_blade","sfx_hit_blade",.58,1,105),dharma18:j("sfx_swing_blunt","sfx_hit_blunt",.64,1,120),drunk8:j("sfx_swing_blunt","sfx_hit_blunt",.62,1,115),taijiComet:j(null,"sfx_metal_graze",.46,1,135),thousandNeedles:j("sfx_swing_throw","sfx_hit_throw",.5,1,90),bigDipperArray:j("sfx_metal_graze","sfx_metal_graze",.5,1,150),greatTyphoon:j("sfx_wind_blade","sfx_wind_blade",.56,1,125),nineSunsPierce:j("sfx_swing_blade","sfx_hit_blade",.6,1,115),sevenInjuriesShatter:j("sfx_swing_blunt","sfx_hit_fist",.64,1,105),thunderDragon:j("sfx_thunder_strike","sfx_hit_ice",.62,1,120),thousandDaggers:j("sfx_swing_throw","sfx_hit_throw",.5,1,90),thunderPalm:j("sfx_palm_blast","sfx_thunder_strike",.6,1,130),diamondBody:j("sfx_qi_hum",null,.3,1,680,!0),flyingSwordTenK:j(null,"sfx_metal_graze",.46,1,135),nineHeavenThunder:j("sfx_thunder_strike","sfx_thunder_strike",.64,1,150),karmaFire:j("sfx_fire_explode","sfx_hit_fire",.6,1,220,!0),skyNet:j("sfx_swing_throw","sfx_hit_throw",.52,1,85),glacierPalm:j("sfx_hit_ice","sfx_hit_ice",.58,1,130),miasmaCloud:j("sfx_poison_hiss",null,.24,1,550,!0),heavenDragonRoar:j("sfx_lion_roar","sfx_hit_blunt",.66,1,240),hundredStepFist:j("sfx_hit_fist","sfx_hit_fist",.62,1,110),splitShadow:j("sfx_wind_blade","sfx_wind_blade",.42,1,140),petalStorm:j("sfx_ultimate_cast","sfx_wind_blade",.58,1,200),goldenPalm:j("sfx_ultimate_cast","sfx_hit_blunt",.64,1,220),dragonRoarPalm:j("sfx_ultimate_cast","sfx_lion_roar",.66,1,220),wujiVortex:j("sfx_ultimate_cast","sfx_qi_hum",.46,1,500,!0),buddhaRadiance:j("sfx_ultimate_cast","sfx_qi_hum",.52,1,260),myriadSwords:j("sfx_ultimate_cast","sfx_metal_graze",.54,1,180),windThunderRing:j("sfx_ultimate_cast","sfx_wind_blade",.56,1,220,!0),settingSunBeam:j("sfx_ultimate_cast","sfx_fire_explode",.62,1,220),bloodFrenzy:j("sfx_ultimate_cast","sfx_hit_fist",.62,1,200),eightDragonFlash:j("sfx_ultimate_cast","sfx_thunder_strike",.64,1,180)};class kn{ctx=null;masterGainNode=null;sfxBusInputNode=null;sfxCompressor=null;sfxCeilingNode=null;sfxGainNode=null;bgmGainNode=null;bgmDuckNode=null;bgmDuckHoldUntil=0;bgmDuckCurrent=1;limiter=null;masterCeilingNode=null;noiseBuf=null;muted=!1;masterVolume=.8;sfxVolume=.85;bgmVolume=.65;manifestReady=!1;tuning=null;iosSilentPrimed=!1;wantBattleSfxPreload=!1;battleSfxPreloaded=!1;tabHidden=!1;sfxBuffers=new Map;sfxAutoTrimStart=new Map;loadingSfx=new Set;failedSfx=new Set;playedFileSfx=new Set;activeSfxVoices=0;activePerId=new Map;lastPlayedMs=new Map;lastSkillHitMs=new Map;lastPitchById=new Map;pitchRngSeed=1369949137;sfxLogEnabled=!1;dryRunLogging=!1;dryRunClockSec=0;sfxLog=[];currentBgmStream=null;fadingOutBgm=null;activeBgmId=null;bgmMode="idle";failedBgm=new Set;bgmEnabled=!0;sfxEnabled=!0;lastXpOrbTime=0;xpOrbStreak=0;lastKillSoundTime=0;killPitchStreak=0;bgmStepAccum=0;bgmStepIndex=0;footstepAccum=0;qiHumAccum=.25;ambientAccum=1.6;currentStageId="ch01";currentIntensity="normal";constructor(){Fi().then(()=>{this.manifestReady=!0,this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.ctx&&this.preloadBattleSfx()}),on().then(e=>{e&&(this.tuning=e,this.applyMixTuningToNodes())})}setTuningConfig(e){this.tuning=e,this.applyMixTuningToNodes()}enableSfxLog(e,t=!1){this.sfxLogEnabled=e,this.dryRunLogging=e&&t,e||(this.dryRunLogging=!1)}clearSfxLog(){this.sfxLog.length=0,this.lastPlayedMs.clear(),this.lastSkillHitMs.clear()}getSfxLog(){return this.sfxLog}recordSfxLog(e,t,i,s,a){if(!this.sfxLogEnabled)return;this.sfxLog.length>=12e3&&this.sfxLog.shift();const n=this.dryRunLogging?this.dryRunClockSec:this.ctx?this.ctx.currentTime:performance.now()/1e3;this.sfxLog.push({t:Number(n.toFixed(3)),eventType:e,skillId:t,soundId:i,reason:s,isHeroAttack:a})}getSkillAudioEntry(e){return e?this.tuning?.skills?.[e]??yn[e]??null:null}playNamedSynthFallback(e,t=1,i=1){const s=Math.max(.5,Math.min(2,t)),a=Math.max(.15,Math.min(1.5,i));switch(e){case"sfx_thunder_strike":this.playTone(98*s,34*s,.16,"sine",.14*a,0,"sfx"),this.playFilteredNoise(.14,2600*s,1.4,.095*a,"sfx"),this.playTone(760*s,150*s,.12,"sawtooth",.058*a,0,"sfx");break;case"sfx_poison_hiss":this.playFilteredNoise(.18,1480*s,2.8,.032*a,"sfx"),this.playTone(260*s,185*s,.12,"sine",.018*a,0,"sfx");break;case"sfx_wind_blade":this.playFilteredNoise(.085,2400*s,1.8,.052*a,"sfx"),this.playTone(540*s,860*s,.07,"sine",.038*a,0,"sfx");break;case"sfx_lion_roar":this.playTone(112*s,44*s,.34,"sine",.18*a,0,"sfx"),this.playTone(224*s,92*s,.28,"sawtooth",.078*a,0,"sfx"),this.playTone(440*s,330*s,.24,"triangle",.07*a,.03,"sfx"),this.playFilteredNoise(.22,820*s,1,.085*a,"sfx");break;case"sfx_fire_explode":this.playTone(122*s,40*s,.2,"sine",.15*a,0,"sfx"),this.playFilteredNoise(.18,680*s,.9,.092*a,"sfx"),this.playTone(260*s,95*s,.14,"triangle",.062*a,.02,"sfx");break;case"sfx_metal_graze":this.playTone(1620*s,2120*s,.055,"triangle",.044*a,0,"sfx"),this.playFilteredNoise(.035,4200*s,3.2,.028*a,"sfx");break;case"sfx_qi_hum":this.playTone(196*s,208*s,.22,"sine",.048*a,0,"sfx"),this.playTone(392*s,415*s,.16,"triangle",.024*a,.02,"sfx");break;case"sfx_palm_blast":this.playTone(152*s,58*s,.14,"sine",.115*a,0,"sfx"),this.playFilteredNoise(.13,1020*s,1.15,.072*a,"sfx");break;case"sfx_heartbeat_low":this.playTone(72*s,34*s,.12,"sine",.16*a,0,"sfx"),this.playTone(62*s,30*s,.15,"sine",.13*a,.15,"sfx");break;case"sfx_swing_blade":this.playFilteredNoise(.075,2400*s,1.8,.052*a,"sfx"),this.playTone(1040*s,440*s,.06,"triangle",.036*a,0,"sfx");break;case"sfx_swing_blunt":this.playTone(185*s,72*s,.085,"sine",.068*a,0,"sfx"),this.playFilteredNoise(.055,560*s,1.4,.044*a,"sfx");break;case"sfx_swing_throw":this.playTone(1420*s,1920*s,.05,"sine",.038*a,0,"sfx"),this.playFilteredNoise(.045,3400*s,2.2,.042*a,"sfx");break;case"sfx_hit_ice":this.playFilteredNoise(.11,4200*s,2.8,.068*a,"sfx"),this.playTone(1560*s,2340*s,.09,"sine",.055*a,0,"sfx");break;case"sfx_hit_fist":this.playPunchySynthHit(Ve.Fist,!1,s);break;case"sfx_hit_blunt":this.playPunchySynthHit(Ve.Blunt,!1,s);break;case"sfx_hit_throw":this.playPunchySynthHit(Ve.Throw,!1,s);break;case"sfx_hit_fire":this.playPunchySynthHit(Ve.Palm,!1,s);break;case"sfx_hit_crit":this.playPunchySynthHit(Ve.Blade,!0,s);break;case"sfx_hit_blade":default:this.playPunchySynthHit(Ve.Blade,!1,s);break}}playHeartbeatLow(e=1){const t=Math.max(.25,Math.min(.85,.55*e));this.playSfx("sfx_heartbeat_low",{pitchSpread:.02,volume:t,priority:!0,fallback:()=>this.playNamedSynthFallback("sfx_heartbeat_low",1,e)})}getMixNumber(e,t){const i=this.tuning?.mix?.[e];return typeof i=="number"&&Number.isFinite(i)?i:t}applyMixTuningToNodes(){if(!this.ctx)return;const e=this.ctx.currentTime;this.sfxBusInputNode&&this.sfxBusInputNode.gain.setTargetAtTime(this.getMixNumber("sfxBusGain",2.3),e,.02),this.sfxCompressor&&this.sfxCompressor.threshold.setValueAtTime(this.getMixNumber("sfxCompThresholdDb",-10.5),e),this.limiter&&this.limiter.threshold.setValueAtTime(this.getMixNumber("limiterThresholdDb",-3.5),e)}primeIosAudio(){if(!(!this.ctx||this.iosSilentPrimed))try{const e=this.ctx.createBuffer(1,1,22050),t=this.ctx.createBufferSource();t.buffer=e,t.connect(this.ctx.destination),t.start(0),this.iosSilentPrimed=!0}catch{}}unlock(){if(this.manifestReady||Fi().then(()=>{this.manifestReady=!0,this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.preloadBattleSfx()}),this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.primeIosAudio(),this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.preloadBattleSfx();return}const e=window.AudioContext??window.webkitAudioContext;if(e){this.ctx=new e;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-3.5,t.knee.value=3,t.ratio.value=12,t.attack.value=.001,t.release.value=.08;const i=this.ctx.createWaveShaper();i.curve=Qa(.84,.94),i.oversample="2x",t.connect(i),i.connect(this.ctx.destination);const s=this.ctx.createGain(),a=this.ctx.createGain(),n=this.ctx.createGain(),c=this.ctx.createGain();c.gain.setValueAtTime(1,this.ctx.currentTime);const l=this.ctx.createDynamicsCompressor();l.threshold.value=-10.5,l.knee.value=8,l.ratio.value=5,l.attack.value=.002,l.release.value=.085;const u=this.ctx.createWaveShaper();u.curve=Qa(.54,.64),u.oversample="2x";const p=this.ctx.createGain();p.gain.setValueAtTime(2.3,this.ctx.currentTime),p.connect(l),l.connect(u),u.connect(a),a.connect(s),n.connect(c),c.connect(s),s.connect(t),this.limiter=t,this.masterCeilingNode=i,this.masterGainNode=s,this.sfxBusInputNode=p,this.sfxCompressor=l,this.sfxCeilingNode=u,this.sfxGainNode=a,this.bgmGainNode=n,this.bgmDuckNode=c,this.applyMixTuningToNodes(),this.syncBusGains(!0),this.primeIosAudio(),this.buildNoiseBuffer(),this.preloadUiSfx(),this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.preloadBattleSfx()}}preloadUiSfx(){const e=()=>{if(!(!this.ctx||!this.manifestReady))for(const t of mn){if(this.sfxBuffers.has(t)||this.loadingSfx.has(t)||this.failedSfx.has(t))continue;const i=aa(t);i&&this.preloadSfxBuffer(t,i)}};this.manifestReady?e():Fi().then(()=>{this.manifestReady=!0,e()})}setBgmEnabled(e){const t=!!e;if(this.bgmEnabled!==t){if(this.bgmEnabled=t,this.syncBusGains(!1),!t)this.currentBgmStream&&!this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.pause(),this.fadingOutBgm&&!this.fadingOutBgm.audioEl.paused&&this.fadingOutBgm.audioEl.pause(),this.bgmMode="idle";else if(!this.muted&&!this.tabHidden&&this.currentBgmStream&&this.ctx){const i=this.ctx.currentTime;this.currentBgmStream.fadeGain.gain.cancelScheduledValues(i),this.currentBgmStream.fadeGain.gain.setValueAtTime(1e-4,i),this.currentBgmStream.fadeGain.gain.linearRampToValueAtTime(1,i+.45),this.currentBgmStream.audioEl.play().catch(()=>{})}}}setSfxEnabled(e){this.sfxEnabled=!!e,this.syncBusGains(!0)}setMasterMuted(e){if(this.muted=!!e,this.syncBusGains(!0),this.muted)this.currentBgmStream&&!this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.pause();else if(this.bgmEnabled&&!this.tabHidden&&this.currentBgmStream&&this.ctx){const t=this.ctx.currentTime;this.currentBgmStream.fadeGain.gain.cancelScheduledValues(t),this.currentBgmStream.fadeGain.gain.setValueAtTime(1e-4,t),this.currentBgmStream.fadeGain.gain.linearRampToValueAtTime(1,t+.45),this.currentBgmStream.audioEl.play().catch(()=>{})}}isBgmEnabled(){return this.bgmEnabled}isSfxEnabled(){return this.sfxEnabled}isMasterMuted(){return this.muted}getAudioToggleState(){return{bgmEnabled:this.bgmEnabled,sfxEnabled:this.sfxEnabled,masterMuted:this.muted}}syncBusGains(e=!1){if(!this.ctx||!this.masterGainNode||!this.sfxGainNode||!this.bgmGainNode)return;const t=this.ctx.currentTime,i=this.muted?0:this.masterVolume,s=this.sfxEnabled?this.sfxVolume:0,a=this.bgmEnabled?this.bgmVolume:0;e?(this.masterGainNode.gain.setValueAtTime(i,t),this.sfxGainNode.gain.setValueAtTime(s,t),this.bgmGainNode.gain.setValueAtTime(a,t)):(this.masterGainNode.gain.setTargetAtTime(i,t,.02),this.sfxGainNode.gain.setTargetAtTime(s,t,.02),this.bgmGainNode.gain.setTargetAtTime(a,t,.025))}buildNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate||44100,t=Math.floor(e*.45),i=this.ctx.createBuffer(1,t,e),s=i.getChannelData(0);let a=918273645;for(let n=0;n<t;n++)a=Math.imul(a,1664525)+1013904223>>>0,s[n]=a/4294967296*2-1;this.noiseBuf=i}preloadBattleSfx(){if(this.wantBattleSfxPreload=!0,this.battleSfxPreloaded)return;const e=()=>{if(!(!this.ctx||!this.manifestReady||this.battleSfxPreloaded)){this.battleSfxPreloaded=!0;for(const t of xn){if(this.sfxBuffers.has(t)||this.loadingSfx.has(t)||this.failedSfx.has(t))continue;const i=aa(t);i&&this.preloadSfxBuffer(t,i)}}};this.manifestReady?e():Fi().then(()=>{this.manifestReady=!0,e()})}setTabHidden(e){this.tabHidden=e,e?(this.currentBgmStream&&!this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.pause(),this.fadingOutBgm&&!this.fadingOutBgm.audioEl.paused&&this.fadingOutBgm.audioEl.pause(),this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})):(this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.currentBgmStream&&!this.muted&&this.bgmVolume>.001&&this.masterVolume>.001&&this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.play().catch(()=>{}))}applyVolume(e,t,i,s){this.muted=e,this.masterVolume=Math.max(0,Math.min(1,t)),this.sfxVolume=Math.max(0,Math.min(1,i)),typeof s=="number"&&(this.bgmVolume=Math.max(0,Math.min(1,s))),this.syncBusGains(!1),this.currentBgmStream&&(this.tabHidden||this.muted||this.bgmVolume<=.001||this.masterVolume<=.001?this.currentBgmStream.audioEl.pause():this.ctx&&this.ctx.state==="running"&&this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.play().catch(()=>{}))}getDebugState(){const e=cn();return{unlocked:!!(this.ctx&&this.ctx.state==="running"),stageId:this.currentStageId,intensity:this.currentIntensity,bgmStep:this.bgmStepIndex,muted:this.muted,masterVolume:this.masterVolume,sfxVolume:this.sfxVolume,bgmVolume:this.bgmVolume,tabHidden:this.tabHidden,manifestLoaded:!!e,tuningLoaded:!!(this.tuning??rn()),availableSfxCount:e?Object.keys(e.sfx).length:0,availableBgmCount:e?Object.keys(e.bgm).length:0,decodedSfxCount:this.sfxBuffers.size,playedFileSfxCount:this.playedFileSfx.size,playedFileSfxIds:Array.from(this.playedFileSfx),failedSfxCount:this.failedSfx.size,failedBgmCount:this.failedBgm.size,activeSfxVoices:this.activeSfxVoices,maxSfxVoices:Ka,activeBgmId:this.activeBgmId,bgmMode:this.bgmMode}}nextPitchUnit(){return this.pitchRngSeed=Math.imul(this.pitchRngSeed,1664525)+1013904223>>>0,this.pitchRngSeed/4294967296}computeVariedPitch(e,t,i){if(i<=1e-4)return t;const s=this.lastPitchById.get(e);let a=t+(this.nextPitchUnit()*2-1)*i;return s!==void 0&&Math.abs(a-s)<i*.35&&(a=a>=s?Math.min(t+i,s+i*.55):Math.max(t-i,s-i*.55)),this.lastPitchById.set(e,a),Math.max(.5,Math.min(2,a))}preloadSfxBuffer(e,t){if(!this.ctx||this.loadingSfx.has(e)||this.sfxBuffers.has(e)||this.failedSfx.has(e))return;this.loadingSfx.add(e);const i=this.ctx;fetch(t).then(s=>{if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.arrayBuffer()}).then(s=>i.decodeAudioData(s)).then(s=>{if(this.ctx===i){this.sfxBuffers.set(e,s);try{const a=s.getChannelData(0),n=Math.min(a.length,Math.floor(s.sampleRate*.12));let c=0;for(let u=0;u<n;u++)if(Math.abs(a[u])>=.015){c=u;break}const l=Math.max(0,c/s.sampleRate-.002);l>.004&&this.sfxAutoTrimStart.set(e,l)}catch{}}}).catch(()=>{this.failedSfx.add(e)}).finally(()=>{this.loadingSfx.delete(e)})}triggerBgmDuck(e,t,i=.35){if(!this.ctx||!this.bgmDuckNode)return;const s=this.ctx.currentTime,a=Math.max(.32,Math.min(.95,e));if(s<this.bgmDuckHoldUntil&&a>this.bgmDuckCurrent+.04)return;this.bgmDuckCurrent=a,this.bgmDuckHoldUntil=s+t;const n=this.bgmDuckNode.gain;try{n.cancelScheduledValues(s),n.setValueAtTime(Math.max(.05,n.value),s),n.linearRampToValueAtTime(a,s+.022),n.setValueAtTime(a,s+t),n.exponentialRampToValueAtTime(1,s+t+Math.max(.08,i))}catch{}}playSfx(e,t){if(this.muted||!this.sfxEnabled||this.masterVolume*this.sfxVolume<=.001||!this.dryRunLogging&&(!this.ctx||this.ctx.state!=="running"))return!1;const i=!!t?.priority,s=this.dryRunLogging?this.dryRunClockSec*1e3:performance.now(),a=this.tuning?.sfx?.[e],n=typeof t?.cooldownMs=="number"&&Number.isFinite(t.cooldownMs)?t.cooldownMs:typeof a?.cooldownMs=="number"&&Number.isFinite(a.cooldownMs)?a.cooldownMs:vn[e]??0,c=this.lastPlayedMs.get(e)??-9999;if(!i&&n>0&&s-c<n)return!1;const l=Math.max(1,Math.round(this.getMixNumber("maxConcurrentSfx",Ka))),u=Math.max(l,Math.round(this.getMixNumber("maxPrioritySfx",pn))),p=typeof a?.maxSimultaneous=="number"&&Number.isFinite(a.maxSimultaneous)?Math.max(1,Math.round(a.maxSimultaneous)):Math.max(1,Math.round(this.getMixNumber("defaultMaxPerId",hn))),h=this.activePerId.get(e)??0;if(i){if(this.activeSfxVoices>=u)return!1}else if(this.activeSfxVoices>=l||h>=p)return!1;if(this.lastPlayedMs.set(e,s),this.dryRunLogging&&(!this.ctx||this.ctx.state!=="running"))return!0;const v=this.failedSfx.has(e)?null:aa(e),x=this.sfxBuffers.get(e);v&&!x&&this.preloadSfxBuffer(e,v);const b=typeof a?.pitchBase=="number"&&Number.isFinite(a.pitchBase)?a.pitchBase:1,f=(t?.pitchBase??1)*b,k=t?.pitchSpread??(typeof a?.pitchSpread=="number"&&Number.isFinite(a.pitchSpread)?a.pitchSpread:.055),$=this.computeVariedPitch(e,f,k),C=this.sfxBusInputNode??this.sfxGainNode;if(x&&C&&this.ctx){const _=this.ctx.createBufferSource();_.buffer=x,_.playbackRate.setValueAtTime($,this.ctx.currentTime);const M=typeof a?.volume=="number"&&Number.isFinite(a.volume)?a.volume:bn[e]??.8,A=this.getMixNumber("polyphonyExponent",.56),E=this.getMixNumber("sfxVoiceMaxGain",gn),T=i?1/Math.sqrt(1+this.activeSfxVoices*.2):1/Math.pow(1+this.activeSfxVoices,A),D=Math.max(.01,Math.min(E,(t?.volume??.48)*M*T)),q=this.ctx.createGain(),N=this.ctx.currentTime,w=typeof a?.trimStartSec=="number"&&Number.isFinite(a.trimStartSec)?Math.max(0,a.trimStartSec):this.sfxAutoTrimStart.get(e)??0,B=Math.max(.04,x.duration-w),H=typeof a?.maxDurationSec=="number"&&Number.isFinite(a.maxDurationSec)?Math.min(B,Math.max(.06,a.maxDurationSec)):B,z=H/Math.max(.5,$),K=typeof a?.fadeOutSec=="number"&&Number.isFinite(a.fadeOutSec)?Math.min(z*.65,Math.max(.01,a.fadeOutSec)):H<B-.02?Math.min(.08,z*.35):0;if(q.gain.setValueAtTime(D,N),K>.005){const le=Math.max(N+.01,N+z-K);q.gain.setValueAtTime(D,le),q.gain.linearRampToValueAtTime(1e-4,N+z)}if(t?.filterHz&&t?.filterType){const le=this.ctx.createBiquadFilter();le.type=t.filterType,le.frequency.setValueAtTime(t.filterHz,N),_.connect(le),le.connect(q)}else _.connect(q);return q.connect(C),this.playedFileSfx.add(e),this.activeSfxVoices++,this.activePerId.set(e,h+1),_.onended=()=>{this.activeSfxVoices=Math.max(0,this.activeSfxVoices-1);const le=this.activePerId.get(e)??1;le<=1?this.activePerId.delete(e):this.activePerId.set(e,le-1)},w>.001||H<B-.01?_.start(N,w,H):_.start(N),!0}return t?.fallback?(t.fallback(),!0):!1}playUiSfx(e="sfx_ui_click"){this.playSfx(e,{pitchSpread:.04,volume:.34,fallback:()=>{e==="sfx_ui_confirm"?this.playTone(587.33,880,.09,"triangle",.05,0,"sfx"):e==="sfx_ui_cancel"?this.playTone(420,260,.075,"sine",.045,0,"sfx"):this.playTone(720,620,.036,"triangle",.032,0,"sfx")}})}playRunStartAccent(){this.playSfx("sfx_event_start",{pitchBase:.96,pitchSpread:.02,volume:.42,fallback:()=>{this.playTone(130.8,65.4,.24,"sine",.14,0,"sfx"),this.playTone(392,523.25,.2,"triangle",.075,.03,"sfx")}})}resolveDesiredBgmId(e){return e.screenMode==="title"||!e.runActive?"bgm_title":e.screenMode==="result"?"bgm_result":e.stageId==="ch11"?"bgm_final":e.intensity==="boss"||e.intensity==="elite"?"bgm_boss":(qi[e.stageId]??qi.ch01).bgmBattleId}startBgmStream(e,t,i,s=Hi){if(!this.ctx||!this.bgmGainNode)return;this.currentBgmStream&&(this.stopBgmStream(this.currentBgmStream,s),this.currentBgmStream=null);const a=new Audio(t);a.loop=!1,a.preload="auto",a.crossOrigin="anonymous",a.addEventListener("error",()=>{this.failedBgm.add(e),this.currentBgmStream?.audioEl===a&&(this.stopBgmStream(this.currentBgmStream,.05),this.currentBgmStream=null)}),a.addEventListener("ended",()=>{this.currentBgmStream?.audioEl===a&&!this.tabHidden&&!this.muted&&this.startBgmStream(e,t,!1,.25)});const n=this.ctx.createMediaElementSource(a),c=this.ctx.createGain(),l=this.ctx.currentTime,u=Math.max(.05,s),p=this.getMixNumber("bgmNominalGain",fn),h=this.tuning?.bgm?.[e]?.volume,v=typeof h=="number"&&Number.isFinite(h)?h:1,x=Math.max(.05,p*v);try{c.gain.setValueCurveAtTime(Wa(!0,x,1e-4),l,u)}catch{c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(x,l+u)}n.connect(c),c.connect(this.bgmGainNode),this.currentBgmStream={id:e,url:t,audioEl:a,sourceNode:n,fadeGain:c,loopCrossfadeTriggered:!1},this.activeBgmId=e,this.bgmMode="file",!i&&!this.tabHidden&&a.play().catch(()=>{})}syncFileBgm(e,t){if(!this.ctx||!this.bgmGainNode)return!1;const i=this.failedBgm.has(e)?null:dn(e);if(!i)return this.currentBgmStream&&(this.stopBgmStream(this.currentBgmStream,.35),this.currentBgmStream=null),!1;if(this.currentBgmStream&&this.currentBgmStream.id===e){const s=this.currentBgmStream,a=s.audioEl;if(t||this.tabHidden)a.paused||a.pause();else{a.paused&&a.play().catch(()=>{});const n=a.duration;!s.loopCrossfadeTriggered&&Number.isFinite(n)&&n>3&&a.currentTime>=n-Hi-.05&&(s.loopCrossfadeTriggered=!0,this.startBgmStream(e,i,!1,Hi))}return this.activeBgmId=e,this.bgmMode="file",!0}return this.startBgmStream(e,i,t,Hi),!0}stopBgmStream(e,t){if(this.fadingOutBgm&&this.fadingOutBgm!==e)try{this.fadingOutBgm.audioEl.pause(),this.fadingOutBgm.sourceNode.disconnect(),this.fadingOutBgm.fadeGain.disconnect()}catch{}if(this.fadingOutBgm=e,this.ctx){const i=this.ctx.currentTime,s=Math.max(.05,t);try{const a=Math.max(1e-4,e.fadeGain.gain.value);e.fadeGain.gain.cancelScheduledValues(i),e.fadeGain.gain.setValueCurveAtTime(Wa(!1,a),i,s)}catch{try{e.fadeGain.gain.cancelScheduledValues(i),e.fadeGain.gain.setValueAtTime(Math.max(1e-4,e.fadeGain.gain.value),i),e.fadeGain.gain.linearRampToValueAtTime(1e-4,i+s)}catch{}}}window.setTimeout(()=>{try{e.audioEl.pause(),e.sourceNode.disconnect(),e.fadeGain.disconnect()}catch{}this.fadingOutBgm===e&&(this.fadingOutBgm=null)},Math.ceil(t*1e3)+60)}update(e,t){if(this.currentStageId=t.stageId,this.currentIntensity=t.intensity,!this.ctx||this.ctx.state!=="running"){this.bgmMode="idle";return}t.runActive&&!this.battleSfxPreloaded&&this.preloadBattleSfx();const i=this.resolveDesiredBgmId(t),s=this.muted||!this.bgmEnabled||t.paused||this.masterVolume*this.bgmVolume<=.002,a=this.syncFileBgm(i,s);if(!t.runActive||t.paused||this.muted){a||(this.bgmMode="idle");return}const n=qi[t.stageId]??qi.ch01;if(!a&&this.bgmEnabled&&this.masterVolume*this.bgmVolume>.002){this.activeBgmId=i,this.bgmMode="synth";const l=t.intensity==="boss"?1.16:t.intensity==="elite"?1.08:1,u=60/(n.bpm*l*2);this.bgmStepAccum+=e,this.bgmStepAccum>=u&&(this.bgmStepAccum=Math.min(u*.5,this.bgmStepAccum-u),this.playBgmStep(n,this.bgmStepIndex,t.intensity),this.bgmStepIndex=(this.bgmStepIndex+1)%64)}if(t.moving&&this.sfxEnabled&&this.masterVolume*this.sfxVolume>.002){if(this.footstepAccum+=e,this.footstepAccum>=.34){this.footstepAccum=0;const l=.9+this.bgmStepIndex%3*.08;this.playFilteredNoise(.032,n.footstepFreq*l,2.2,.024,"sfx")}}else this.footstepAccum=.22;const c=typeof t.qiChargeLevel=="number"?t.qiChargeLevel:0;if(c>.08&&!t.moving&&this.sfxEnabled&&this.masterVolume*this.sfxVolume>.002){this.qiHumAccum+=e;const l=c>=1?.28:.36;if(this.qiHumAccum>=l){this.qiHumAccum=0;const u=.78+Math.min(2,c)*.4,p=.16+Math.min(2,c)*.09;this.playSfx("sfx_qi_hum",{pitchBase:u,pitchSpread:.015,volume:p,fallback:()=>this.playTone(170*u,195*u,.24,"sine",.045,0,"sfx")})}}else this.qiHumAccum=.26;this.sfxEnabled&&this.masterVolume*this.sfxVolume>.002&&(this.ambientAccum-=e*(t.blizzardActive?2.2:1),this.ambientAccum<=0&&(this.ambientAccum=t.blizzardActive?1.8:3.6+this.bgmStepIndex%4*.7,this.playAmbientAccent(t.blizzardActive?"snow":n.ambientKind)))}playBgmStep(e,t,i){const s=t>>4&3,a=t&15,n=e.melodyPattern.length,c=s===2?n-1-a:a,l=e.melodyPattern[c%n],u=e.scale.length,p=l<0?-1:s===0?l:s===1?(l+(a>=8?1:0))%u:s===2?(l+2)%u:u-1-l%u;if(p>=0){const h=e.scale[p%u],v=s===2?"sine":"triangle";if(this.playTone(h,h*.998,s===2?.34:.26,v,.068,0,"bgm"),a%4===0||s===1&&a%4===2){const x=e.scale[(p+2)%u]*(s===2?2:1);this.playTone(x,x*.996,.18,"sine",.026,0,"bgm")}}if(a===0||a===8){const h=[1,1.122,1.335,1.189,1.498,1.335,1.122,.891],v=s*2+(a===8?1:0),x=e.bassRoot*h[v%h.length];this.playTone(x,x*.995,.78,"sine",.075,0,"bgm")}if((i==="elite"||i==="boss")&&(a%4===0?this.playTone(108,46,.15,"sine",.095,0,"bgm"):a%4===2&&this.playFilteredNoise(.035,1150,3,.038,"bgm"),p>=0&&a%2===1)){const h=e.scale[p%u]*.5;this.playTone(h,h,.18,"triangle",.042,0,"bgm")}if(i==="boss"){a%2===0&&this.playTone(124,52,.11,"sine",.08,0,"bgm");const h=a%8<4?e.bassRoot:e.bassRoot*(s>=2?1.335:1.189);this.playTone(h,h*1.004,.14,"sawtooth",.03,0,"bgm"),a===0&&this.playTone(e.scale[4]*2,e.scale[4]*1.99,.34,"sine",.036,0,"bgm")}}playAmbientAccent(e){e==="temple"?(this.playTone(196,194,1.35,"sine",.032,0,"sfx"),this.playTone(392,389,.95,"triangle",.014,0,"sfx")):e==="pond"?(this.playTone(880,878,.45,"sine",.022,0,"sfx"),this.playTone(1318.5,1315,.38,"sine",.015,.12,"sfx")):e==="market"?(this.playFilteredNoise(.025,1450,4.5,.025,"sfx"),this.playTone(659.25,656,.24,"triangle",.018,.09,"sfx")):e==="snow"?this.playFilteredNoise(.42,760,1.8,.042,"sfx"):e==="blood"?this.playTone(73.4,65.4,.85,"sine",.045,0,"sfx"):this.playFilteredNoise(.36,480,1.4,.024,"sfx")}playPunchySynthHit(e,t,i){if(t){this.playTone(155*i,44*i,.085,"sine",.14,0,"sfx"),this.playTone(1240*i,2180*i,.06,"triangle",.09,0,"sfx"),this.playFilteredNoise(.036,3600*i,2.2,.085,"sfx");return}switch(e){case Ve.Blade:this.playTone(148*i,54*i,.065,"sine",.105,0,"sfx"),this.playFilteredNoise(.038,3200*i,2.4,.072,"sfx"),this.playTone(960*i,520*i,.042,"triangle",.048,0,"sfx");break;case Ve.Thrust:this.playTone(172*i,64*i,.055,"sine",.1,0,"sfx"),this.playTone(2100*i,840*i,.048,"sawtooth",.044,0,"sfx"),this.playFilteredNoise(.028,4100*i,3,.065,"sfx");break;case Ve.Blunt:this.playTone(118*i,40*i,.09,"sine",.135,0,"sfx"),this.playFilteredNoise(.032,740*i,3.2,.085,"sfx");break;case Ve.Fist:this.playTone(134*i,44*i,.078,"triangle",.125,0,"sfx"),this.playFilteredNoise(.026,1150*i,2,.08,"sfx");break;case Ve.Palm:this.playTone(104*i,36*i,.1,"sine",.13,0,"sfx"),this.playFilteredNoise(.055,1650*i,1.4,.07,"sfx");break;case Ve.Throw:this.playTone(215*i,86*i,.042,"sine",.085,0,"sfx"),this.playTone(1860*i,1320*i,.036,"sine",.058,0,"sfx"),this.playFilteredNoise(.02,3900*i,3.5,.058,"sfx");break}}processEvents(e,t="huashan",i){if(typeof i=="number"&&(this.dryRunClockSec=i),this.muted||this.masterVolume*this.sfxVolume<=.001||!this.dryRunLogging&&(!this.ctx||this.ctx.state!=="running"))return;const s=this.dryRunLogging?this.dryRunClockSec:this.ctx.currentTime,a=this.dryRunLogging?this.dryRunClockSec*1e3:performance.now();let n=0,c=!1,l=!1,u=!1,p=-1,h=Ve.Blunt,v="";for(let x=0;x<e.count;x++){const b=e.items[x];if(b.type===W.Hit){const f=(b.flag&64)!==0,k=b.text||"",$=this.getSkillAudioEntry(k);if(k.startsWith("__dot")||$&&$.hit===null)continue;n++;const C=(b.flag&1)===1,_=(b.flag&32)!==0,M=b.flag>>1&7;(p<0||!f&&u||f===u&&(C&&!c||C===c&&b.value>p))&&(c=C,l=_,u=f,p=b.value,h=M,v=k);continue}switch(b.type){case W.GuardBreak:{const f=b.value===2;this.playTone(f?98:125,32,f?.36:.16,"sine",f?.24:.19,0,"sfx"),this.playTone(1480,420,.16,"sawtooth",.085,0,"sfx"),this.playTone(980,310,.14,"triangle",.08,.02,"sfx"),f&&this.playTone(293.6,286,.45,"triangle",.11,.02,"sfx"),this.playFilteredNoise(.1,2900,1.8,.12,"sfx");break}case W.BossSlam:this.playTone(86,24,.3,"sine",b.flag>=2?.24:.17,0,"sfx"),this.playTone(150,42,.22,"triangle",.12,.01,"sfx"),this.playFilteredNoise(.18,480,1.1,b.flag>=2?.14:.095,"sfx");break;case W.SectFeel:{switch(b.value){case Et.HuashanPetalSlash:this.playFilteredNoise(.048,b.flag?3900:3300,2.5,.068,"sfx"),this.playTone(b.flag?1180:980,540,.045,"triangle",.042,0,"sfx");break;case Et.ShaolinHeavySweep:this.playTone(108,38,.16,"sine",.15,0,"sfx"),this.playTone(220,165,.18,"triangle",.075,.01,"sfx"),this.playFilteredNoise(.075,620,1.8,.085,"sfx");break;case Et.GaibangStaffWine:b.flag>=3?(this.playTone(135,42,.14,"sine",.155,0,"sfx"),this.playFilteredNoise(.11,1450,1.4,.095,"sfx"),this.playTone(540,920,.07,"sine",.055,.02,"sfx")):(this.playTone(b.flag===2?175:145,58,.065,"triangle",.095,0,"sfx"),this.playFilteredNoise(.03,920,3,.065,"sfx"));break;case Et.WudangJadeChime:{const k=[587.33,659.25,783.99,880,1046.5,1174.66],$=k[Math.abs(b.flag+Math.floor(s*5))%k.length];this.playTone($,$*1.015,.18,"sine",.058,0,"sfx"),this.playTone($*2,$*1.98,.1,"triangle",.025,0,"sfx");break}case Et.EmeiBounceFlash:{const $=1480+Math.min(5,Math.max(0,b.flag))*210;this.playTone($,$*.78,.065,"sine",.068,0,"sfx"),this.playFilteredNoise(.022,4600,3.5,.045,"sfx");break}case Et.ZhongnanPlantShock:this.playTone(130,44,.14,"sine",.14,0,"sfx"),this.playTone(880,620,.22,"triangle",.065,.01,"sfx"),this.playFilteredNoise(.06,2100,2.2,.068,"sfx");break;case Et.QingchengWindTurn:this.playFilteredNoise(.09,2600,1.9,.072,"sfx"),this.playTone(460,740,.075,"sine",.042,0,"sfx");break;case Et.DiancangPierceFlash:b.flag===1?(this.playTone(195,58,.12,"sine",.135,0,"sfx"),this.playTone(2350,960,.095,"sawtooth",.062,0,"sfx")):this.playTone(1650,720,.08,"triangle",.052,0,"sfx");break;case Et.KongtongSevenBurst:if(b.flag>=7)this.playTone(95,28,.24,"sine",.21,0,"sfx"),this.playTone(210,52,.18,"sawtooth",.11,0,"sfx"),this.playFilteredNoise(.14,1250,1.2,.12,"sfx");else{const k=.92+b.flag*.055;this.playTone(138*k,48*k,.065,"triangle",.095,0,"sfx")}break;case Et.KunlunLightningCleave:this.playFilteredNoise(.065,b.flag===1?4800:3800,2.8,.088,"sfx"),this.playTone(b.flag===1?1920:1420,320,.075,"sawtooth",.058,0,"sfx"),b.flag===1&&this.playTone(122,42,.09,"sine",.11,0,"sfx");break}break}case W.PlayerAttack:{const f=b.text||"",k=this.getSkillAudioEntry(f),$=k?k.cast:null;if(!$)break;const C=Math.min(.62,(k?.volume??.5)*.65);this.playSfx($,{pitchSpread:.06,volume:C,cooldownMs:k?.cooldownMs,fallback:()=>{const M=this.computeVariedPitch($,1,.05);this.playNamedSynthFallback($,M,.85)}})&&this.recordSfxLog("PlayerAttack",f,$,"hero_primary_attack_cast",!0);break}case W.SlashVfx:case W.LineVfx:case W.StrikeVfx:break;case W.CommonFeel:{const f=b.value,k=b.text||"",$=this.getSkillAudioEntry(k),C=.96+this.nextPitchUnit()*.08,_=(M,A,E=1,T=.06,D=.46,q)=>{const N=$?.volume??D,w=q??$?.cooldownMs;this.playSfx(M,{pitchBase:E,pitchSpread:T,volume:N,cooldownMs:w,fallback:()=>this.playNamedSynthFallback(M,E*C,N/.52)})&&this.recordSfxLog("CommonFeel",k||`common_${f}`,M,A,!1)};switch(f){case lt.FlyingDagger:b.flag===1?_("sfx_hit_throw","common_flyingDagger_hit",1.06,.06,.42):_("sfx_swing_throw","common_flyingDagger_cast",1.04,.06,.38);break;case lt.PalmWind:_("sfx_palm_blast","common_palmWind_cast",.96,.06,.52);break;case lt.GuardAura:_("sfx_qi_hum","common_guardAura_hum",1,.03,.28,Math.max(650,$?.cooldownMs??700));break;case lt.SwordOrbit:_("sfx_metal_graze","common_swordOrbit_graze",1.08,.06,.42);break;case lt.ThunderTalisman:_("sfx_thunder_strike","common_thunderTalisman_strike",1,.06,.56);break;case lt.FireBomb:_("sfx_fire_explode","common_fireBomb_explode",.96,.06,.56);break;case lt.ChainDart:if(b.flag>=1){const M=1+Math.min(5,b.flag)*.055;_("sfx_hit_throw","common_chainDart_bounce",M,.04,.44)}else _("sfx_swing_throw","common_chainDart_cast",.94,.06,.38);break;case lt.FrostPalm:_("sfx_hit_ice","common_frostPalm_cast",1,.06,.5);break;case lt.PoisonMist:_("sfx_poison_hiss","common_poisonMist_hiss",1,.05,.22,Math.max(550,$?.cooldownMs??550));break;case lt.LionRoar:_("sfx_lion_roar","common_lionRoar_cast",1,.04,.62);break;case lt.FistGale:_("sfx_hit_fist","common_fistGale_cast",.94,.06,.54);break;case lt.Afterimage:_("sfx_wind_blade",b.flag===1?"common_afterimage_burst":"common_afterimage_dash",b.flag===1?1.12:.96,.05,.38);break}break}case W.Kill:if(b.value===1)this.triggerBgmDuck(.55,.36,.35),this.playSfx("sfx_kill_elite",{pitchSpread:.03,volume:.62,priority:!0,fallback:()=>{this.playTone(125,42,.18,"sine",.16,0,"sfx"),this.playTone(523.25,659.25,.16,"triangle",.11,0,"sfx"),this.playTone(783.99,1046.5,.24,"sine",.105,.06,"sfx"),this.playTone(1318.5,1567.98,.28,"sine",.085,.13,"sfx")}});else{s-this.lastKillSoundTime>.75&&(this.killPitchStreak=0);const f=1+Math.min(10,this.killPitchStreak)*.024;this.killPitchStreak=Math.min(10,this.killPitchStreak+1),this.lastKillSoundTime=s;const k=b.value2===1;k&&this.triggerBgmDuck(.68,.22,.28),this.playSfx("sfx_kill_normal",{pitchBase:k?1.05:f,pitchSpread:.02,volume:k?.72:.42,priority:k,fallback:()=>{this.playTone(165*f,72*f,.055,"sine",k?.14:.085,0,"sfx"),this.playTone(340*f,580*f,.052,"triangle",k?.11:.072,0,"sfx")}}),k&&(this.playTone(126,44,.14,"sine",.16,0,"sfx"),this.playTone(784,1174.66,.12,"triangle",.085,.015,"sfx"))}break;case W.PlayerHit:this.triggerBgmDuck(.52,.28,.3),this.playSfx("sfx_player_hit",{pitchSpread:.035,volume:.72,priority:!0,fallback:()=>{this.playTone(155,58,.18,"sawtooth",.16,0,"sfx"),this.playTone(92,42,.16,"sine",.14,0,"sfx")}}),this.playTone(138,52,.12,"sine",.11,0,"sfx");break;case W.ActionCue:if(b.flag===zt.NearMiss)this.playSfx("sfx_wind_blade",{pitchBase:1.28,pitchSpread:.02,volume:.52,priority:!0});else if(b.flag===zt.DashStrike)this.playSfx("sfx_metal_graze",{pitchBase:1.12,pitchSpread:.03,volume:.5});else if(b.flag===zt.ChargeReady)this.playSfx("sfx_qi_hum",{pitchBase:1.28,pitchSpread:.01,volume:.38,priority:!0});else if(b.flag===zt.ChargeAnticipate)this.playSfx("sfx_qi_hum",{pitchBase:1.48,pitchSpread:.01,volume:.42,priority:!0});else if(b.flag===zt.ChargeBurst||b.flag===zt.ChargeBurst2){const f=b.flag===zt.ChargeBurst2;this.playSfx("sfx_palm_blast",{pitchBase:f?.84:.96,pitchSpread:.02,volume:f?.68:.56,priority:!0,fallback:()=>this.playTone(f?120:155,42,f?.34:.24,"sine",.14,0,"sfx")}),f&&this.playSfx("sfx_fire_explode",{pitchBase:.92,pitchSpread:.02,volume:.52,priority:!0})}else b.flag===zt.ChargeRelease&&this.playSfx("sfx_hit_crit",{pitchBase:1.06,pitchSpread:.02,volume:.48});break;case W.Dash:this.playSfx("sfx_dash",{pitchSpread:.05,volume:.44,fallback:()=>{this.playFilteredNoise(.09,1500,1.4,.048,"sfx"),this.playTone(420,820,.095,"sine",.068,0,"sfx")}});break;case W.LevelUp:this.triggerBgmDuck(.46,.42,.4),this.playSfx("sfx_level_up",{pitchSpread:.02,volume:.58,priority:!0,fallback:()=>{this.playTone(523,554,.14,"triangle",.09,0,"sfx"),this.playTone(659,698,.16,"triangle",.095,.055,"sfx"),this.playTone(784,1046,.24,"sine",.09,.11,"sfx")}});break;case W.Evolve:this.triggerBgmDuck(.4,.72,.5),this.playSfx("sfx_evolve_awaken",{pitchSpread:.015,volume:.68,priority:!0,fallback:()=>{this.playTone(110,62,.55,"sine",.16,0,"sfx"),this.playTone(220,587,.42,"sawtooth",.09,.02,"sfx"),this.playTone(587,880,.45,"triangle",.1,.12,"sfx"),this.playTone(880,1175,.48,"sine",.085,.22,"sfx")}});break;case W.Ultimate:{this.triggerBgmDuck(.4,.72,.48);const f=un[t]??{rate:1};this.playSfx("sfx_ultimate_cast",{pitchBase:f.rate,pitchSpread:.02,filterHz:f.filterHz,filterType:f.filterType,volume:.68,priority:!0,fallback:()=>this.playSectUltimateFanfare(t)});break}case W.BossSpawn:case W.MidBossSpawn:this.triggerBgmDuck(.42,.75,.45),this.playSfx("sfx_boss_spawn",{pitchSpread:.02,volume:b.type===W.MidBossSpawn?.62:.7,priority:!0,fallback:()=>{this.playTone(95,42,.62,"sine",.18,0,"sfx"),this.playTone(112,68,.58,"sawtooth",.13,.06,"sfx")}});break;case W.MidBossKill:this.playSfx("sfx_chest_open",{pitchBase:.86,pitchSpread:.02,volume:.65,priority:!0,fallback:()=>{this.playTone(440,660,.28,"triangle",.12,0,"sfx")}});break;case W.BossEnrage:this.triggerBgmDuck(.48,.45,.35),this.playSfx("sfx_boss_enrage",{pitchSpread:.03,volume:.64,priority:!0,fallback:()=>{this.playTone(180,95,.22,"sawtooth",.13,0,"sfx"),this.playTone(220,110,.32,"sawtooth",.14,.14,"sfx")}});break;case W.BossKill:this.triggerBgmDuck(.38,.85,.55),this.playSfx("sfx_boss_kill",{pitchSpread:.015,volume:.72,priority:!0,fallback:()=>{this.playTone(130.8,65.4,.72,"sine",.18,0,"sfx"),this.playTone(392,523.25,.34,"triangle",.1,.08,"sfx"),this.playTone(523.25,783.99,.52,"sine",.11,.2,"sfx")}});break;case W.EliteSpawn:this.playSfx("sfx_elite_spawn",{pitchSpread:.03,volume:.5,fallback:()=>{this.playTone(330,220,.24,"triangle",.09,0,"sfx"),this.playTone(165,110,.28,"sine",.1,.04,"sfx")}});break;case W.MassKill:this.playSfx("sfx_mass_kill",{pitchSpread:.04,volume:.6,fallback:()=>{this.playTone(118,38,.36,"sine",.2,0,"sfx"),this.playTone(440,660,.18,"triangle",.06,.04,"sfx")}});break;case W.Pickup:if(b.flag===10){if(s-this.lastXpOrbTime>.45&&(this.xpOrbStreak=0),s-this.lastXpOrbTime>.036){this.lastXpOrbTime=s;const f=Math.min(15,this.xpOrbStreak);this.xpOrbStreak=Math.min(15,this.xpOrbStreak+1);const k=.88+f*.045;this.playSfx("sfx_pickup_xp",{pitchBase:k,pitchSpread:.012,volume:.36,fallback:()=>{const C=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760,2093,2349.32,2637.02,3135.96,3520,4186.01][f];this.playTone(C,C*1.04,.065,"sine",.048,0,"sfx")}})}}else if(b.flag===3)this.playSfx("sfx_mass_kill",{pitchBase:1.08,pitchSpread:.03,volume:.62,fallback:()=>this.playTone(130,42,.28,"sine",.18,0,"sfx")});else{const f=b.flag===1||b.flag===2?"sfx_pickup_heal":"sfx_pickup_silver";this.playSfx(f,{pitchBase:b.flag===2?1.18:1,pitchSpread:.05,volume:.44,fallback:()=>{this.playTone(740,1020,.058,"sine",.052,0,"sfx")}})}break;case W.ChestOpen:this.playSfx("sfx_chest_open",{pitchSpread:.02,volume:.56,fallback:()=>{this.playTone(523.25,659.25,.14,"triangle",.1,0,"sfx"),this.playTone(659.25,783.99,.16,"triangle",.1,.07,"sfx"),this.playTone(783.99,1046.5,.22,"sine",.105,.14,"sfx"),this.playTone(1046.5,1567.98,.34,"sine",.095,.22,"sfx")}});break;case W.EventStart:this.playSfx("sfx_event_start",{pitchSpread:.02,volume:.52,fallback:()=>{this.playTone(392,523,.24,"triangle",.09,0,"sfx"),this.playTone(523,659,.28,"sine",.08,.12,"sfx")}});break;case W.EventEnd:{const f=b.flag===0&&(b.text??"").includes("실패");this.playSfx(f?"sfx_event_fail":"sfx_event_success",{pitchSpread:.02,volume:.52,fallback:()=>{f?this.playTone(280,165,.3,"triangle",.095,0,"sfx"):this.playTone(523,784,.24,"triangle",.095,0,"sfx")}});break}case W.JointStrike:this.playSfx("sfx_joint_strike",{pitchSpread:.03,volume:.56,fallback:()=>{this.playTone(392,587.33,.22,"triangle",.11,0,"sfx"),this.playTone(587.33,880,.34,"sine",.1,.08,"sfx")}});break;case W.Revive:this.playSfx("sfx_revive",{pitchSpread:.02,volume:.56,fallback:()=>{this.playTone(261,523,.32,"triangle",.11,0,"sfx"),this.playTone(523,1046,.42,"sine",.1,.14,"sfx")}});break;case W.Victory:this.playSfx("sfx_victory",{pitchSpread:0,volume:.6,fallback:()=>{this.playTone(523,523,.22,"triangle",.1,0,"sfx"),this.playTone(659,659,.22,"triangle",.1,.14,"sfx"),this.playTone(784,1046,.48,"sine",.11,.28,"sfx")}});break;case W.Defeat:this.playSfx("sfx_defeat",{pitchSpread:0,volume:.6,fallback:()=>{this.playTone(246,185,.35,"triangle",.11,0,"sfx"),this.playTone(185,110,.55,"sine",.12,.22,"sfx")}});break}}if(n>0){const x=this.getSkillAudioEntry(v),b=u||!!x?.isDot,f=v||"__unclassified_dot";if(b){const k=this.lastSkillHitMs.get(f)??-9999;a-k<500?n=0:this.lastSkillHitMs.set(f,a)}if(n>0){let k=null;if(c&&!b?k="sfx_hit_crit":x?k=x.hit:b||(k=h===Ve.Fist?"sfx_hit_fist":h===Ve.Throw?"sfx_hit_throw":h===Ve.Palm?"sfx_hit_fire":"sfx_hit_blunt"),k){const $=c&&!b?.66:x?.volume??.42,C=b?Math.min(.24,$*.36):$;if(b||this.triggerBgmDuck(c?.8:.91,c?.14:.08,.2),this.playSfx(k,{pitchSpread:.06,volume:C,cooldownMs:b?500:x?.cooldownMs,fallback:()=>{const M=this.computeVariedPitch(k,1,.06);c&&!b?this.playPunchySynthHit(h,!0,M):this.playNamedSynthFallback(k,M,b?.4:1)}})&&this.recordSfxLog("Hit",v||"unclassified",k,b?"skill_dot_throttled":c?"skill_hit_crit":"skill_hit",!1),l&&!b&&!this.dryRunLogging){const M=.95+this.nextPitchUnit()*.1;this.playTone(1640*M,920*M,.07,"triangle",.072,0,"sfx"),this.playFilteredNoise(.025,4200*M,3.2,.05,"sfx")}if(n>=2&&!b&&!this.dryRunLogging){const M=Math.min(.14,.055+Math.log2(n)*.024);this.playTone(112,38,.095,"sine",M,0,"sfx")}}}}}playSectUltimateFanfare(e){switch(e){case"huashan":this.playFilteredNoise(.26,2800,1.5,.095,"sfx"),this.playTone(130,52,.38,"sine",.15,0,"sfx"),this.playTone(587.3,880,.32,"triangle",.095,.04,"sfx"),this.playTone(880,1318.5,.42,"sine",.095,.11,"sfx");break;case"shaolin":this.playTone(98,42,.85,"sine",.22,0,"sfx"),this.playTone(196,192,.72,"triangle",.12,.01,"sfx"),this.playTone(392,384,.52,"sine",.08,.03,"sfx");break;case"gaibang":this.playTone(88,38,.58,"sawtooth",.16,0,"sfx"),this.playTone(176,392,.4,"sawtooth",.11,.05,"sfx"),this.playTone(293.6,587.3,.44,"triangle",.1,.12,"sfx"),this.playFilteredNoise(.28,950,1.2,.11,"sfx");break;case"wudang":this.playTone(220,440,.52,"sine",.12,0,"sfx"),this.playTone(659.25,880,.54,"sine",.1,.06,"sfx"),this.playTone(987.7,1318.5,.56,"triangle",.075,.14,"sfx");break;case"emei":this.playTone(523.25,659.25,.36,"sine",.1,0,"sfx"),this.playTone(783.99,1046.5,.42,"sine",.1,.07,"sfx"),this.playTone(1318.5,1567.98,.48,"triangle",.085,.15,"sfx");break;case"zhongnan":this.playTone(145,48,.42,"sine",.16,0,"sfx"),this.playTone(1174.6,784,.24,"triangle",.085,.02,"sfx"),this.playTone(1568,988,.26,"triangle",.08,.08,"sfx"),this.playTone(1975,1175,.32,"sine",.075,.14,"sfx");break;case"qingcheng":this.playFilteredNoise(.36,2200,1.4,.11,"sfx"),this.playTone(115,36,.42,"sine",.17,.06,"sfx"),this.playTone(1680,340,.18,"sawtooth",.075,.08,"sfx");break;case"diancang":this.playTone(110,44,.52,"sawtooth",.14,0,"sfx"),this.playTone(440,1760,.36,"triangle",.095,.03,"sfx"),this.playFilteredNoise(.32,3100,1.3,.1,"sfx");break;case"kongtong":this.playTone(96,30,.24,"sine",.22,0,"sfx"),this.playTone(108,32,.36,"sine",.24,.12,"sfx"),this.playTone(192,480,.34,"sawtooth",.11,.14,"sfx");break;case"kunlun":this.playFilteredNoise(.28,4400,2.2,.115,"sfx"),this.playTone(140,42,.44,"sine",.18,0,"sfx"),this.playTone(2100,420,.16,"sawtooth",.085,.04,"sfx"),this.playTone(2480,520,.2,"sawtooth",.08,.12,"sfx");break;default:this.playTone(125,44,.42,"sine",.17,0,"sfx"),this.playTone(240,720,.36,"sawtooth",.11,.02,"sfx"),this.playTone(520,1040,.34,"triangle",.08,.08,"sfx");break}}playFilteredNoise(e,t,i,s,a){if(!this.ctx||!this.noiseBuf||s<=2e-4||this.muted||a==="sfx"&&!this.sfxEnabled||a==="bgm"&&!this.bgmEnabled)return;const n=this.ctx.currentTime,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(t,n),l.Q.setValueAtTime(i,n);const u=a==="sfx"?s*(.72/Math.sqrt(1+this.activeSfxVoices*.35)):s,p=this.ctx.createGain();p.gain.setValueAtTime(1e-4,n),p.gain.linearRampToValueAtTime(u,n+.003),p.gain.exponentialRampToValueAtTime(1e-4,n+Math.max(.01,e));const h=a==="bgm"?this.bgmGainNode:this.sfxBusInputNode??this.sfxGainNode;c.connect(l),l.connect(p),p.connect(h??this.masterGainNode??this.ctx.destination),c.start(n),c.stop(n+e+.015)}playTone(e,t,i,s,a,n=0,c="sfx"){if(!this.ctx||a<=2e-4||this.muted||c==="sfx"&&!this.sfxEnabled||c==="bgm"&&!this.bgmEnabled)return;const l=this.ctx.currentTime+n,u=this.ctx.createOscillator(),p=this.ctx.createGain();u.type=s,u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+i);const h=c==="sfx"?a*(.72/Math.sqrt(1+this.activeSfxVoices*.35)):a;p.gain.setValueAtTime(1e-4,l),p.gain.linearRampToValueAtTime(h,l+.003),p.gain.exponentialRampToValueAtTime(1e-4,l+Math.max(.012,i));const v=c==="bgm"?this.bgmGainNode:this.sfxBusInputNode??this.sfxGainNode;u.connect(p),p.connect(v??this.masterGainNode??this.ctx.destination),u.start(l),u.stop(l+i+.015)}destroy(){this.currentBgmStream&&(this.stopBgmStream(this.currentBgmStream,.05),this.currentBgmStream=null),this.ctx&&(this.sfxBusInputNode?.disconnect(),this.sfxCompressor?.disconnect(),this.sfxCeilingNode?.disconnect(),this.sfxGainNode?.disconnect(),this.bgmGainNode?.disconnect(),this.bgmDuckNode?.disconnect(),this.masterGainNode?.disconnect(),this.limiter?.disconnect(),this.masterCeilingNode?.disconnect(),this.sfxBusInputNode=null,this.sfxCompressor=null,this.sfxCeilingNode=null,this.sfxGainNode=null,this.bgmGainNode=null,this.bgmDuckNode=null,this.masterGainNode=null,this.limiter=null,this.masterCeilingNode=null,this.ctx.close(),this.ctx=null,this.noiseBuf=null,this.sfxBuffers.clear())}}const Ya={minDistanceShortSideRatio:.08,maxDurationMs:250,joystickFlickEnabled:!0,joystickFlickDistanceRatio:.11,joystickFlickMaxDurationMs:170,rightClickMaxMovePx:14,sensitivityMultipliers:{low:1.35,normal:1,high:.72},pcLeftDrag:!0,pcRightDrag:!0};class wn{keys=new Set;dashQueued=!1;dashDirX=0;dashDirY=0;ultQueued=!1;pointerId=null;joyOriginX=0;joyOriginY=0;joyDx=0;joyDy=0;maxJoyRadius=54;joyDeadzoneRatio=.08;swipeTrackers=new Map;swipeDashEnabled=!0;swipeDashSensitivity="normal";swipeCfg={...Ya,sensitivityMultipliers:{...Ya.sensitivityMultipliers}};gpPrevDash=!1;gpPrevUlt=!1;gpPrevPause=!1;targetEl;handleActionKeys;isPlayingActive;isRunActive;onPauseToggle;onQuickChoice;onFirstGesture;onFirstMove;onTapRipple;onSwipeDash;gestureFired=!1;hasMoved=!1;constructor(e,t={}){this.targetEl=e,this.handleActionKeys=t.handleActionKeys??!0,this.isPlayingActive=t.isPlayingActive,this.isRunActive=t.isRunActive,this.onPauseToggle=t.onPauseToggle,this.onQuickChoice=t.onQuickChoice,this.onFirstGesture=t.onFirstGesture,this.onFirstMove=t.onFirstMove,this.onTapRipple=t.onTapRipple,this.onSwipeDash=t.onSwipeDash,e.style.touchAction="none",e.style.overscrollBehavior="none",window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),document.addEventListener("visibilitychange",this.handleVisibilityChange),e.addEventListener("pointerdown",this.handlePointerDown),e.addEventListener("auxclick",this.handleAuxClick),e.addEventListener("contextmenu",this.handleContextMenu),e.addEventListener("dragstart",this.handleDragStart),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerCancel)}setSwipeDashSettings(e,t="normal"){this.swipeDashEnabled=!!e,this.swipeDashSensitivity=t==="low"||t==="high"?t:"normal"}applySwipeConfig(e){!e||typeof e!="object"||(typeof e.minDistanceShortSideRatio=="number"&&e.minDistanceShortSideRatio>.02&&(this.swipeCfg.minDistanceShortSideRatio=e.minDistanceShortSideRatio),typeof e.maxDurationMs=="number"&&e.maxDurationMs>=80&&(this.swipeCfg.maxDurationMs=e.maxDurationMs),typeof e.joystickFlickEnabled=="boolean"&&(this.swipeCfg.joystickFlickEnabled=e.joystickFlickEnabled),typeof e.joystickFlickDistanceRatio=="number"&&e.joystickFlickDistanceRatio>.03&&(this.swipeCfg.joystickFlickDistanceRatio=e.joystickFlickDistanceRatio),typeof e.joystickFlickMaxDurationMs=="number"&&e.joystickFlickMaxDurationMs>=60&&(this.swipeCfg.joystickFlickMaxDurationMs=e.joystickFlickMaxDurationMs),typeof e.rightClickMaxMovePx=="number"&&e.rightClickMaxMovePx>=4&&(this.swipeCfg.rightClickMaxMovePx=e.rightClickMaxMovePx),e.sensitivityMultipliers&&typeof e.sensitivityMultipliers=="object"&&(this.swipeCfg.sensitivityMultipliers={...this.swipeCfg.sensitivityMultipliers,...e.sensitivityMultipliers}),typeof e.pcLeftDrag=="boolean"&&(this.swipeCfg.pcLeftDrag=e.pcLeftDrag),typeof e.pcRightDrag=="boolean"&&(this.swipeCfg.pcRightDrag=e.pcRightDrag))}resetRunMovement(){this.hasMoved=!1,this.joyDx=0,this.joyDy=0,this.pointerId=null,this.swipeTrackers.clear(),this.dashQueued=!1,this.dashDirX=0,this.dashDirY=0,this.ultQueued=!1}fireGesture(){this.gestureFired||(this.gestureFired=!0,this.onFirstGesture?.())}markMoved(){this.hasMoved||(this.hasMoved=!0,this.onFirstMove?.())}isEditableTarget(e){const t=e;if(!t)return!1;const i=t.tagName;return i==="INPUT"||i==="TEXTAREA"||i==="SELECT"||!!t.isContentEditable}isBlockedUiTarget(e){const t=e;return!t||typeof t.closest!="function"?!1:!!t.closest('button, a, input, select, [data-ui-interactive="true"], [role="dialog"], .u1-modal, .u1-sheet, .u1-card, .u1-levelup-card, .u1-levelup-backdrop, .u1-hud-top, .u1-action-cluster')}canTriggerCombatAction(){return this.isPlayingActive?this.isPlayingActive():this.handleActionKeys}getShortSidePx(e){const t=e.width||window.innerWidth||390,i=e.height||window.innerHeight||844;return Math.max(200,Math.min(t,i))}getSensitivityMult(){const e=this.swipeCfg.sensitivityMultipliers[this.swipeDashSensitivity];return typeof e=="number"&&Number.isFinite(e)?e:1}queueSwipeDash(e,t,i,s){const a=i-e,n=s-t,c=Math.hypot(a,n);if(c<1)return;const l=a/c,u=n/c;this.dashQueued=!0,this.dashDirX=l,this.dashDirY=u,this.markMoved(),this.onSwipeDash?.(e,t,i,s,l,u)}handleKeyDown=e=>{if(this.fireGesture(),this.isEditableTarget(e.target))return;const t=e.code;if(this.keys.add(t),t==="KeyW"||t==="KeyA"||t==="KeyS"||t==="KeyD"||t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){this.markMoved();return}if(t==="KeyP"&&!e.repeat){(this.isRunActive?this.isRunActive():this.handleActionKeys)&&(e.preventDefault(),this.onPauseToggle?.());return}if(this.canTriggerCombatAction()){if(t==="Space"||t==="ShiftLeft"||t==="ShiftRight"){e.repeat||(e.preventDefault(),this.dashQueued=!0,this.dashDirX=0,this.dashDirY=0);return}if(t==="KeyE"||t==="KeyQ"){e.repeat||(e.preventDefault(),this.ultQueued=!0);return}if((t==="Enter"||t==="NumpadEnter")&&!e.repeat){const i=document.activeElement?.tagName;i!=="BUTTON"&&i!=="A"&&(e.preventDefault(),this.ultQueued=!0);return}}this.handleActionKeys&&(t==="Escape"&&!e.repeat?this.onPauseToggle?.():t==="Digit1"?this.onQuickChoice?.(0):t==="Digit2"?this.onQuickChoice?.(1):t==="Digit3"?this.onQuickChoice?.(2):t==="Digit4"&&this.onQuickChoice?.(3))};handleKeyUp=e=>{this.keys.delete(e.code)};handleBlur=()=>{this.keys.clear(),this.pointerId=null,this.joyDx=0,this.joyDy=0,this.swipeTrackers.clear()};handleVisibilityChange=()=>{document.hidden&&this.handleBlur()};handleContextMenu=e=>{this.canTriggerCombatAction()&&e.preventDefault()};handleDragStart=e=>{this.canTriggerCombatAction()&&e.preventDefault()};handleAuxClick=e=>{e.button===1&&this.canTriggerCombatAction()&&e.preventDefault()};handlePointerDown=e=>{if(this.fireGesture(),e.pointerType!=="touch")try{window.focus()}catch{}if(this.isBlockedUiTarget(e.target))return;const t=this.canTriggerCombatAction(),i=this.targetEl.getBoundingClientRect(),s=e.clientX-i.left,a=e.clientY-i.top,n=e.timeStamp||performance.now();if(e.pointerType==="mouse"){if(e.button===1&&t){e.preventDefault(),this.dashQueued=!0,this.dashDirX=0,this.dashDirY=0;return}if(e.button===2){if(!t)return;e.preventDefault(),this.swipeDashEnabled&&this.swipeCfg.pcRightDrag?this.swipeTrackers.set(e.pointerId,{pointerId:e.pointerId,pointerType:"mouse",button:2,startX:s,startY:a,lastX:s,lastY:a,startTimeMs:n,isPrimaryJoy:!1}):this.ultQueued=!0;return}if(e.button!==0)return;this.pointerId===null&&(this.pointerId=e.pointerId,this.joyOriginX=s,this.joyOriginY=a,this.joyDx=0,this.joyDy=0,this.onTapRipple?.(s,a),t&&this.swipeDashEnabled&&this.swipeCfg.pcLeftDrag&&this.swipeTrackers.set(e.pointerId,{pointerId:e.pointerId,pointerType:"mouse",button:0,startX:s,startY:a,lastX:s,lastY:a,startTimeMs:n,isPrimaryJoy:!0}));return}e.pointerType==="touch"&&e.cancelable&&t&&e.preventDefault(),this.pointerId===null?(this.pointerId=e.pointerId,this.joyOriginX=s,this.joyOriginY=a,this.joyDx=0,this.joyDy=0,this.onTapRipple?.(s,a),t&&this.swipeDashEnabled&&this.swipeCfg.joystickFlickEnabled&&this.swipeTrackers.set(e.pointerId,{pointerId:e.pointerId,pointerType:e.pointerType,button:0,startX:s,startY:a,lastX:s,lastY:a,startTimeMs:n,isPrimaryJoy:!0})):t&&this.swipeDashEnabled&&!this.swipeTrackers.has(e.pointerId)&&this.swipeTrackers.set(e.pointerId,{pointerId:e.pointerId,pointerType:e.pointerType,button:0,startX:s,startY:a,lastX:s,lastY:a,startTimeMs:n,isPrimaryJoy:!1})};handlePointerMove=e=>{const t=this.pointerId===e.pointerId,i=this.swipeTrackers.get(e.pointerId);if(!t&&!i)return;const s=this.targetEl.getBoundingClientRect(),a=e.clientX-s.left,n=e.clientY-s.top;if(i&&(i.lastX=a,i.lastY=n,!i.isPrimaryJoy&&i.pointerType!=="mouse"&&this.canTriggerCombatAction()&&this.swipeDashEnabled)){const c=(e.timeStamp||performance.now())-i.startTimeMs,l=Math.hypot(a-i.startX,n-i.startY),u=this.getShortSidePx(s)*this.swipeCfg.minDistanceShortSideRatio*this.getSensitivityMult();c<=this.swipeCfg.maxDurationMs&&l>=u&&(this.swipeTrackers.delete(e.pointerId),this.queueSwipeDash(i.startX,i.startY,a,n))}if(t){const c=a-this.joyOriginX,l=n-this.joyOriginY,u=Math.hypot(c,l);u>=this.maxJoyRadius*this.joyDeadzoneRatio&&this.markMoved(),u>this.maxJoyRadius?(this.joyDx=c/u*this.maxJoyRadius,this.joyDy=l/u*this.maxJoyRadius):(this.joyDx=c,this.joyDy=l)}};handlePointerUp=e=>{const t=this.swipeTrackers.get(e.pointerId);if(t){this.swipeTrackers.delete(e.pointerId);const i=this.targetEl.getBoundingClientRect(),s=e.clientX-i.left,a=e.clientY-i.top,n=Math.max(0,(e.timeStamp||performance.now())-t.startTimeMs),c=Math.hypot(s-t.startX,a-t.startY);if(this.canTriggerCombatAction()){const l=this.getShortSidePx(i),u=this.getSensitivityMult();if(t.pointerType==="mouse"&&t.button===2){const p=l*this.swipeCfg.minDistanceShortSideRatio*u;this.swipeDashEnabled&&n<=this.swipeCfg.maxDurationMs&&c>=p?this.queueSwipeDash(t.startX,t.startY,s,a):c<=this.swipeCfg.rightClickMaxMovePx&&n<=300&&(this.ultQueued=!0)}else if(this.swipeDashEnabled){const p=t.isPrimaryJoy&&t.pointerType!=="mouse",h=p?this.swipeCfg.joystickFlickMaxDurationMs:this.swipeCfg.maxDurationMs,v=p?this.swipeCfg.joystickFlickDistanceRatio:this.swipeCfg.minDistanceShortSideRatio,x=l*v*u;n<=h&&c>=x&&this.queueSwipeDash(t.startX,t.startY,s,a)}}}this.pointerId===e.pointerId&&(this.pointerId=null,this.joyDx=0,this.joyDy=0)};handlePointerCancel=e=>{this.swipeTrackers.delete(e.pointerId),this.pointerId===e.pointerId&&(this.pointerId=null,this.joyDx=0,this.joyDy=0)};triggerDash(){this.fireGesture(),this.dashQueued=!0,this.dashDirX=0,this.dashDirY=0}triggerUltimate(){this.fireGesture(),this.ultQueued=!0}pollGamepad(e){if(e.gx=0,e.gy=0,typeof navigator>"u"||typeof navigator.getGamepads!="function")return;let t;try{t=navigator.getGamepads()}catch{return}let i=null;for(let h=0;h<t.length;h++)if(t[h]&&t[h].connected){i=t[h];break}if(!i){this.gpPrevDash=!1,this.gpPrevUlt=!1,this.gpPrevPause=!1;return}const s=i.axes[0]??0,a=i.axes[1]??0,n=Math.hypot(s,a),c=.18;if(n>c){const h=Math.min(1,(n-c)/(1-c));e.gx=s/n*h,e.gy=a/n*h,this.fireGesture(),this.markMoved()}else{let h=0,v=0;if(i.buttons[14]?.pressed&&(h-=1),i.buttons[15]?.pressed&&(h+=1),i.buttons[12]?.pressed&&(v-=1),i.buttons[13]?.pressed&&(v+=1),h!==0||v!==0){const x=Math.hypot(h,v);e.gx=h/x,e.gy=v/x,this.fireGesture(),this.markMoved()}}const l=!!i.buttons[0]?.pressed,u=!!(i.buttons[2]?.pressed||i.buttons[3]?.pressed),p=!!i.buttons[9]?.pressed;l&&!this.gpPrevDash&&this.canTriggerCombatAction()&&(this.fireGesture(),this.dashQueued=!0,this.dashDirX=0,this.dashDirY=0),u&&!this.gpPrevUlt&&this.canTriggerCombatAction()&&(this.fireGesture(),this.ultQueued=!0),p&&!this.gpPrevPause&&(this.isRunActive?this.isRunActive():this.handleActionKeys)&&(this.fireGesture(),this.onPauseToggle?.()),this.gpPrevDash=l,this.gpPrevUlt=u,this.gpPrevPause=p}gpScratch={gx:0,gy:0};pollGamepadPauseOnly(){this.pollGamepad(this.gpScratch)}sample(e,t=1/60){let i=0,s=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(i-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(i+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s+=1);const a=Math.hypot(i,s);if(a>1&&(i/=a,s/=a),i===0&&s===0&&this.pointerId!==null){const n=Math.hypot(this.joyDx,this.joyDy),c=Math.min(1,n/this.maxJoyRadius);if(c>this.joyDeadzoneRatio&&n>1e-4){const l=(c-this.joyDeadzoneRatio)/(1-this.joyDeadzoneRatio);i=this.joyDx/n*l,s=this.joyDy/n*l,this.markMoved()}}return this.pollGamepad(this.gpScratch),i===0&&s===0&&(this.gpScratch.gx!==0||this.gpScratch.gy!==0)&&(i=this.gpScratch.gx,s=this.gpScratch.gy),e.moveX=i,e.moveY=s,e.dash=this.dashQueued,e.dashDirX=this.dashQueued?this.dashDirX:0,e.dashDirY=this.dashQueued?this.dashDirY:0,e.ultimate=this.ultQueued,this.dashQueued=!1,this.dashDirX=0,this.dashDirY=0,this.ultQueued=!1,e}getJoystickVisual(){return this.pointerId===null?{active:!1,originX:0,originY:0,knobX:0,knobY:0}:{active:!0,originX:this.joyOriginX,originY:this.joyOriginY,knobX:this.joyOriginX+this.joyDx,knobY:this.joyOriginY+this.joyDy}}destroy(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.targetEl.removeEventListener("pointerdown",this.handlePointerDown),this.targetEl.removeEventListener("auxclick",this.handleAuxClick),this.targetEl.removeEventListener("contextmenu",this.handleContextMenu),this.targetEl.removeEventListener("dragstart",this.handleDragStart),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerCancel)}}let ft=null,Oi=null;function Wi(o){let e=o.trim().replace(/\\/g,"/").split("?")[0];return e.startsWith("./")&&(e=e.slice(2)),e.startsWith("/")&&(e=e.slice(1)),e.startsWith("assets/")&&(e=e.slice(7)),e}async function Xa(){return ft||Oi||(Oi=(async()=>{try{const o=await fetch(Xt("./assets/manifest.json"),{cache:"no-store"});if(o.ok){const e=await o.json(),t=new Set(Array.isArray(e.files)?e.files.map(Wi):[]),i=new Set(Array.isArray(e.sprites)?e.sprites:[]),s=new Map;if(e.fileHashes&&typeof e.fileHashes=="object")for(const[l,u]of Object.entries(e.fileHashes))typeof u=="string"&&u.length>0&&s.set(Wi(l),u);const a=typeof e.buildId=="string"&&e.buildId.trim().length>0?e.buildId.trim():Le;ft={version:e.version??1,buildId:a,files:t,sprites:i,fileHashes:s,loaded:!0};const n=window,c={buildId:a,files:Array.from(t),sprites:Array.from(i),fileHashes:Object.fromEntries(s)};if(n.__assetManifest=c,n.__GUPA_ASSET_MANIFEST__=c,typeof n.__GUPA_REGISTER_ASSETS__=="function")try{n.__GUPA_REGISTER_ASSETS__(c)}catch{}return ft}}catch{}return ft={version:0,buildId:Le,files:new Set,sprites:new Set,fileHashes:new Map,loaded:!1},ft})(),Oi)}function Er(o){return!ft||!ft.loaded?!0:ft.files.has(Wi(o))}function Tr(o){const e=Wi(o),t=`./assets/${e}`,s=ft?.fileHashes.get(e)||ft?.buildId||Le;return Xt(t,s)}const Za=2,gt=8,sa=["취권","매화","청풍","혈월","태극","금강","낙화","백운","천뢰","빙백","비도","적월","운무","자하","흑풍","설매","옥봉","화경","청명","일섬","만천","칠성","현빙","무극","호신","신검","유성","벽력","창공","송풍"],na=["소협","낭자","검객","도사","행자","무승","협객","검수","산인","거사","유협","방랑","수사","낭인","고수","제자","검선","풍객","달인","무인","수호","기협","선객","장로","초수","영웅","맹주","신수","의협","화객"],Sn=["운영자","관리자","어드민","시스템","공지","개발자","테스트서버","시발","씨발","씨팔","시팔","병신","븅신","개새","개세","지랄","존나","좆","미친놈","미친년","닥쳐","꺼져","창녀","걸레","섹스","야동","자지","보지","느금","니애미","엠창","한남","한녀","admin","gm","staff","moderator","system","fuck","shit","bitch","asshole","bastard","dick","pussy","porn","sex","nazi","slut"],Mn=/^[가-힣a-zA-Z0-9]+$/;function Ci(o){return Array.from(o).length}function di(o){if(o){let t=2166136261;for(let s=0;s<o.length;s+=1)t^=o.charCodeAt(s),t=Math.imul(t,16777619);return`무명객${1e3+(t>>>0)%9e3}`}return`무명객${Math.floor(1e3+Math.random()*9e3)}`}function Ms(o){for(let e=0;e<8;e+=1){const t=sa[Math.floor(Math.random()*sa.length)]??"매화",i=na[Math.floor(Math.random()*na.length)]??"소협",s=`${t}${i}`;if(s!==o)return s}return`${sa[0]}${na[0]}`}function Rt(o){const e=typeof o=="string"?o:"",t=Ci(e);if(t===0)return{valid:!1,cleaned:e,length:t,error:"닉네임을 입력하시오"};if(/\s/.test(e))return{valid:!1,cleaned:e,length:t,error:"공백은 넣을 수 없다"};if(t<Za)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${Za}~${gt}자로 입력하시오`};if(t>gt)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${gt}자 이하로 입력하시오`};if(!Mn.test(e))return{valid:!1,cleaned:e,length:t,error:"한글·영문·숫자만 사용할 수 있다"};const i=e.toLowerCase();for(const s of Sn)if(i.includes(s))return{valid:!1,cleaned:e,length:t,error:"사용할 수 없는 낱말이 포함되어 있다"};return{valid:!0,cleaned:e,length:t}}const oa="gupa_survivors_account_v1",Gi={googleEnabled:!1,serverLabel:"TEST 서버",buildVersion:"v0.1"};function $n(o){const e=o??{},t=e.config&&typeof e.config=="object"?e.config:null,i=t?.auth&&typeof t.auth=="object"?t.auth:null;return{googleEnabled:typeof i?.googleEnabled=="boolean"?i.googleEnabled:Gi.googleEnabled,serverLabel:typeof i?.serverLabel=="string"&&i.serverLabel.trim().length>0?i.serverLabel.trim():Gi.serverLabel,buildVersion:typeof i?.buildVersion=="string"&&i.buildVersion.trim().length>0?i.buildVersion.trim():Gi.buildVersion}}function ki(){return`guest_${Math.floor(1e3+Math.random()*9e3)}`}class En{config;listeners=new Set;session;constructor(e,t){this.config={...Gi,...e},this.session=this.readStoredSession(t)}getConfig(){return{...this.config}}getSession(){return{...this.session}}hasEnteredOnce(){return this.session.mode!=="none"}async signInGoogle(){return{ok:!1,code:"NOT_ENABLED",session:this.getSession(),message:"준비 중입니다"}}async signInGuest(e){const t=this.session.guestId||ki();let i=this.session.displayName||di(t);if(typeof e=="string"&&e.length>0){const a=Rt(e);a.valid&&(i=a.cleaned)}const s={mode:"guest",displayName:i,guestId:t,signedInAt:Date.now()};return this.session=s,this.persistSession(s),this.emit(),{ok:!0,session:this.getSession()}}async signOut(){const e=ki();this.session={mode:"none",displayName:di(e),guestId:e};try{window.localStorage.removeItem(oa)}catch{}this.emit()}async linkGuestToGoogle(){return{ok:!1,code:"NOT_ENABLED",session:this.getSession(),message:"준비 중입니다"}}async checkNicknameAvailability(e){const t=Rt(e);return t.valid?{available:!0}:{available:!1,reason:t.error}}async setNickname(e){const t=Rt(e);if(!t.valid)return{ok:!1,error:t.error};const i=await this.checkNicknameAvailability(t.cleaned);if(!i.available)return{ok:!1,error:i.reason||"이미 사용 중인 닉네임이다"};const s=this.session.guestId||ki(),a={...this.session,guestId:s,displayName:t.cleaned};return this.session=a,a.mode!=="none"&&this.persistSession(a),this.emit(),{ok:!0,nickname:t.cleaned}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){const e=this.getSession();this.listeners.forEach(t=>{try{t(e)}catch{}})}readStoredSession(e){try{const s=window.localStorage.getItem(oa);if(s){const a=JSON.parse(s);if(a&&a.mode==="guest"){const n=typeof a.guestId=="string"&&a.guestId?a.guestId:ki();return{mode:"guest",displayName:typeof a.displayName=="string"&&a.displayName!=="게스트"&&Rt(a.displayName).valid?a.displayName:e&&Rt(e).valid?e:di(n),guestId:n,signedInAt:typeof a.signedInAt=="number"?a.signedInAt:Date.now()}}}}catch{}const t=ki();return{mode:"none",displayName:e&&Rt(e).valid?e:di(t),guestId:t}}persistSession(e){try{window.localStorage.setItem(oa,JSON.stringify(e))}catch{}}}function ra(o,e){if(!o||typeof o!="object")return null;const t=o;if(typeof t.characterId!="string"||typeof t.stageId!="string")return null;const i=typeof t.elapsedSec=="number"?t.elapsedSec:typeof t.survivalSec=="number"?t.survivalSec:typeof t.clearTimeSec=="number"?t.clearTimeSec:0,s=typeof t.trainingLevels=="number"?Math.max(0,Math.floor(t.trainingLevels)):typeof t.trainingLevelSum=="number"?Math.max(0,Math.floor(t.trainingLevelSum)):void 0;return{id:typeof t.id=="string"&&t.id?t.id:`e1_${e}`,timestamp:typeof t.timestamp=="number"&&Number.isFinite(t.timestamp)?t.timestamp:Date.now(),characterId:t.characterId,companionId:typeof t.companionId=="string"&&t.companionId?t.companionId:null,stageId:t.stageId,difficultyId:typeof t.difficultyId=="string"&&t.difficultyId?t.difficultyId:"normal",victory:!!t.victory,elapsedSec:Math.max(0,i),kills:typeof t.kills=="number"&&Number.isFinite(t.kills)?Math.max(0,Math.floor(t.kills)):0,silverEarned:typeof t.silverEarned=="number"&&Number.isFinite(t.silverEarned)?Math.max(0,Math.floor(t.silverEarned)):0,level:typeof t.level=="number"&&Number.isFinite(t.level)?Math.max(1,Math.floor(t.level)):1,trainingLevels:s,isDaily:!!t.isDaily,isLegacyBuild:!!t.isLegacyBuild,versionUnverified:!!t.versionUnverified,versionNote:typeof t.versionNote=="string"?t.versionNote:void 0}}function Tn(){const o=[];try{const e=window,t=e.__game?.leaderboard?.recent?.(100);if(Array.isArray(t))for(const s of t){const a=ra(s,o.length);a&&o.push(a)}const i=e.__game?.getLocalRecords?.();if(Array.isArray(i))for(const s of i){const a=ra(s,o.length);a&&o.push(a)}if(typeof window<"u"&&window.localStorage){const s=window.localStorage.getItem("gupa_survivors_leaderboard_v1");if(s){const a=JSON.parse(s),n=Array.isArray(a)?a:a&&typeof a=="object"&&Array.isArray(a.entries)?a.entries:[];for(const c of n){const l=ra(c,o.length);l&&o.push(l)}}}}catch{}return o}function Ln(o){const e=new Set,t=new Set,i=[],s=[...Tn(),...o.bestRecords??[]],a=Object.values(o.upgrades??{}).reduce((n,c)=>n+Math.max(0,Math.floor(c||0)),0);for(const n of s){const c=`${n.characterId}:${n.stageId}:${Math.round(n.elapsedSec)}:${n.kills}:${n.victory?1:0}`;n.id&&e.has(n.id)||t.has(c)||(n.id&&e.add(n.id),t.add(c),i.push({...n,companionId:n.companionId??null,trainingLevels:typeof n.trainingLevels=="number"?n.trainingLevels:a}))}return i}function $i(o,e,t){let s=Ln(o).slice();return t.category==="fastestClear"?(s=s.filter(a=>a.victory),t.stageId&&t.stageId!=="all"&&(s=s.filter(a=>a.stageId===t.stageId)),s.sort((a,n)=>a.elapsedSec-n.elapsedSec||n.kills-a.kills||n.timestamp-a.timestamp)):t.category==="bestTime"?(t.stageId&&t.stageId!=="all"&&(s=s.filter(a=>a.stageId===t.stageId)),s.sort((a,n)=>n.elapsedSec-a.elapsedSec||Number(n.victory)-Number(a.victory)||n.kills-a.kills||n.timestamp-a.timestamp)):t.category==="mostKills"?(t.stageId&&t.stageId!=="all"&&(s=s.filter(a=>a.stageId===t.stageId)),s.sort((a,n)=>n.kills-a.kills||n.elapsedSec-a.elapsedSec||n.timestamp-a.timestamp)):(t.characterId&&t.characterId!=="all"&&(s=s.filter(a=>a.characterId===t.characterId)),s.sort((a,n)=>Number(n.victory)-Number(a.victory)||n.elapsedSec-a.elapsedSec||n.kills-a.kills||n.timestamp-a.timestamp)),s.map((a,n)=>({rank:n+1,id:a.id,nickname:e,characterId:a.characterId,companionId:a.companionId??null,stageId:a.stageId,difficultyId:a.difficultyId,victory:a.victory,elapsedSec:a.elapsedSec,kills:a.kills,level:a.level,trainingLevels:a.trainingLevels??0,timestamp:a.timestamp,isMe:!0,isLegacyBuild:!!a.isLegacyBuild,versionUnverified:!!a.versionUnverified,versionNote:a.versionNote||""}))}function Cn(o,e,t){const i=$i(o,e,{category:"bestTime",stageId:"all"}),s=$i(o,e,{category:"mostKills",stageId:"all"}),a=t.victory?$i(o,e,{category:"fastestClear",stageId:t.stageId}):[],n=h=>h.characterId===t.characterId&&h.stageId===t.stageId&&h.victory===t.victory&&Math.abs(h.elapsedSec-t.elapsedSec)<1.5&&h.kills===t.kills,c=h=>{const v=h.find(n);return v?v.rank:null},l=c(i),u=c(s),p=t.victory?c(a):null;return{totalLocalRuns:i.length,bestTimeRank:l,mostKillsRank:u,fastestClearRank:p,isNewPersonalBest:l===1||u===1||p===1}}const _n=[{id:"all",label:"전체"},{id:"survival",label:"생존"},{id:"combat",label:"전투"},{id:"stage",label:"장"},{id:"sect",label:"문파"},{id:"build",label:"빌드"},{id:"event",label:"사건"},{id:"meta",label:"수련"},{id:"challenge",label:"도전"}];let ci=null,la=null;async function Ja(){return ci||(la||(la=fetch("./data/achievements.json",{cache:"no-store"}).then(o=>o.ok?o.json():[]).then(o=>(ci=Array.isArray(o)?o:[],ci)).catch(()=>(ci=[],[]))),la)}function An(){return ci??[]}const es={rank1:1,rank2:2,rank3:3,rank4:4,rank5:5,rank6:6,rank7:7};function Bn(o,e,t){const i=o.condition,s=Math.max(1,i.target??1);let a=0;switch(i.type){case"totalRuns":a=e.stats.totalRuns;break;case"surviveSec":a=Math.floor(e.stats.bestSurvivalSec);break;case"totalClears":a=e.stats.totalClears;break;case"runKills":a=e.stats.bestKills;break;case"totalKills":a=e.stats.totalKills;break;case"clearStage":a=i.stage&&e.clearedStages[i.stage]?.cleared?1:0;break;case"clearStageDifficulty":a=i.stage&&i.difficulty&&e.clearedStages[i.stage]?.clearedDifficulties.includes(i.difficulty)?1:0;break;case"clearDifficulty":a=Object.values(e.clearedStages).some(l=>i.difficulty?l.clearedDifficulties.includes(i.difficulty):!1)?1:0;break;case"clearStagesDifficultyCount":a=Object.values(e.clearedStages).filter(l=>i.difficulty?l.clearedDifficulties.includes(i.difficulty):!1).length;break;case"clearChar":a=i.char&&(e.characterMastery[i.char]?.clears??0)>0?1:0;break;case"uniqueCharClears":a=Object.values(e.characterMastery).filter(l=>l.clears>0).length;break;case"totalEvolutions":a=e.stats.totalEvolutions;break;case"runEvolutions":a=e.stats.bestRunEvolutions;break;case"uniqueEvolutions":a=e.discoveredEvolutions.length;break;case"runLevel":a=e.stats.bestLevel;break;case"eventSuccess":a=i.event?e.stats.eventSuccessCounts[i.event]??0:0;break;case"eventSuccessTotal":a=Object.values(e.stats.eventSuccessCounts).reduce((l,u)=>l+u,0);break;case"trainingLevelsTotal":a=Object.values(e.upgrades).reduce((l,u)=>l+u,0);break;case"trainingMaxedCount":{a=La(t).filter(u=>Ca(e,u.id)>=u.maxLevel).length;break}case"totalGoldEarned":a=e.stats.totalSilverEarned;break;case"anyMasteryRank":{const l=es[i.rank??"rank4"]??4;a=Math.max(1,...Object.values(e.characterMastery).map(p=>es[Qt(p.score).id]??1))>=l?1:0;break}case"dailyClears":a=e.stats.dailyClears;break;default:a=e.claimedAchievements.includes(o.id)?s:0;break}const n=a>=s,c=e.claimedAchievements.includes(o.id);return{def:o,current:Math.min(s,Math.max(0,a)),target:s,completed:n,claimed:c}}function In(o,e){if(o.claimedAchievements.includes(e.id))return null;let t=o.silver;const i=[...o.unlockedCharacters];return e.reward.type==="gold"&&typeof e.reward.amount=="number"?t+=Math.max(0,Math.floor(e.reward.amount)):e.reward.type==="unlockCharacter"&&e.reward.id&&(i.includes(e.reward.id)||i.push(e.reward.id)),{...o,updatedAt:Date.now(),silver:t,unlockedCharacters:i,claimedAchievements:[...o.claimedAchievements,e.id]}}const _i=new Map,Ei=new Map,Ti=new Map,ha=new Set,fa=new Set;let ga=!1,Zi=!1,Qi={completed:0,total:3,ratio:0,failed:!1,label:"문파를 깨우는 중…"};function Rn(o){const e=o.replace(/\\/g,"/").replace(/^\/?assets\//,"");if(e.startsWith("story/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(6),i=t.replace(/\.[^.]+$/,"");_i.set(i,`./assets/story/${t}`)}else if(e.startsWith("icons/")&&/\.(webp|png)$/i.test(e)){const t=e.slice(6),i=t.replace(/\.[^.]+$/,"");Ei.set(i,`./assets/icons/${t}`)}else if(e.startsWith("portraits/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(10),i=t.replace(/\.[^.]+$/,"");Ti.set(i,`./assets/portraits/${t}`)}}function $s(o){if(!(!o||typeof o!="object")){for(const[e,t]of Object.entries(o))if(typeof t=="string")_i.set(e,t.startsWith("/")?t:`./assets/story/${t}`);else if(t&&typeof t=="object"&&typeof t.file=="string"){const i=t.file;_i.set(e,i.startsWith("/")?i:`./assets/story/${i}`)}}}function Vi(o){if(!o||typeof o!="object")return;const e=o;if(Array.isArray(e.files))for(const t of e.files)typeof t=="string"&&Rn(t);if(Array.isArray(e.story)){for(const t of e.story)if(typeof t=="string"){const i=t.includes(".")?t:`${t}.webp`,s=i.replace(/^.*\/|\.[^.]+$/g,"");_i.set(s,i.startsWith("/")?i:`./assets/story/${i.replace(/^story\//,"")}`)}}else e.story&&typeof e.story=="object"&&$s(e.story);if(Array.isArray(e.icons)){for(const t of e.icons)if(typeof t=="string"){const i=t.includes(".")?t:`${t}.webp`,s=i.replace(/^.*\/|\.[^.]+$/g,"");Ei.set(s,i.startsWith("/")?i:`./assets/icons/${i.replace(/^icons\//,"")}`)}}else if(e.icons&&typeof e.icons=="object"){for(const[t,i]of Object.entries(e.icons))if(typeof i=="string")Ei.set(t,i.startsWith("/")?i:`./assets/icons/${i}`);else if(i&&typeof i=="object"&&typeof i.file=="string"){const s=i.file;Ei.set(t,s.startsWith("/")?s:`./assets/icons/${s}`)}}if(Array.isArray(e.portraits)){for(const t of e.portraits)if(typeof t=="string"){const i=t.includes(".")?t:`${t}.webp`,s=i.replace(/^.*\/|\.[^.]+$/g,"");Ti.set(s,i.startsWith("/")?i:`./assets/portraits/${i.replace(/^portraits\//,"")}`)}}else if(e.portraits&&typeof e.portraits=="object"){for(const[t,i]of Object.entries(e.portraits))if(typeof i=="string")Ti.set(t,i.startsWith("/")?i:`./assets/portraits/${i}`);else if(i&&typeof i=="object"&&typeof i.file=="string"){const s=i.file;Ti.set(t,s.startsWith("/")?s:`./assets/portraits/${s}`)}}}async function Dn(o){try{const e=await fetch(o,{cache:"no-store"});return e.ok?await e.json():null}catch{return null}}function Es(){ha.forEach(o=>{try{o()}catch{}})}function ca(o,e,t,i=!1){Qi={completed:o,total:Math.max(1,e),ratio:Math.max(0,Math.min(1,o/Math.max(1,e))),failed:i,label:t},fa.forEach(s=>{try{s(Qi)}catch{}})}function Pn(o){return o(Qi),fa.add(o),()=>fa.delete(o)}function Nn(){return Qi}function zn(){ga=!1,Zi=!1,Ts()}function Fn(o){Vi(o),Zi&&Es()}function Ts(){if(ga||typeof fetch>"u")return;ga=!0;const o=window;o.__GUPA_REGISTER_ASSETS__=Fn;const e=o.__GUPA_ASSET_MANIFEST__;e&&Vi(e);const t=[{url:"./assets/story/story.json",label:"강호를 그리는 중…",ingest:l=>$s(l)},{url:"./assets/icons/icons.json",label:"산문과 비급을 불러오는 중…",ingest:l=>Vi(l)},{url:"./assets/sprites/manifest.json",label:"열 문파를 깨우는 중…",ingest:()=>{}}],i=typeof o.__GUPA_ASSET_MANIFEST_URL__=="string"?o.__GUPA_ASSET_MANIFEST_URL__:"";i&&t.push({url:i,label:"전장 기운을 가다듬는 중…",ingest:l=>Vi(l)});let s=0,a=0;const n=t.length;ca(0,n,"문파를 깨우는 중…",!1);const c=t.map(l=>Dn(l.url).then(u=>{u!==null&&(a+=1,l.ingest(u)),s+=1,ca(s,n,l.label,!1)}));Promise.all(c).then(()=>{Zi=!0,ca(n,n,"혈월의 밤이 열린다",a===0),Es()})}function Zt(o){return Zi?(o(),()=>{}):(ha.add(o),()=>ha.delete(o))}function ct(o){return _i.get(o)??null}function Ls(o){return Ei.get(o)??null}function ui(o){return Ti.get(o)??null}function r(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ie(o){const e=Math.max(0,Math.floor(o)),t=Math.floor(e/60),i=e%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Y(o){return Math.round(o).toLocaleString("ko-KR")}function Vt(o){const e=Math.max(0,Math.round(o));return e>=1e6?`${(e/1e6).toFixed(1)}백만`:e>=1e4?`${(e/1e4).toFixed(1)}만`:e.toLocaleString("ko-KR")}function ma(o,e){const t=Math.max(0,Math.min(e,o));return`${"★".repeat(t)}${"☆".repeat(Math.max(0,e-t))}`}function hi(o){const e=o.replace("#","");if(e.length!==6)return"#ffffff";const t=parseInt(e.slice(0,2),16),i=parseInt(e.slice(2,4),16),s=parseInt(e.slice(4,6),16);return(.299*t+.587*i+.114*s)/255>.62?"#121622":"#ffffff"}function Jt(o,e){const t=o.replace("#","");if(t.length!==6)return`rgba(229, 138, 165, ${e})`;const i=parseInt(t.slice(0,2),16),s=parseInt(t.slice(2,4),16),a=parseInt(t.slice(4,6),16);return`rgba(${i}, ${s}, ${a}, ${e})`}function Ai(o){return o&&o.replace(/고정 시드/g,"오늘 판 번호").replace(/쿨다운/g,"재사용 대기")}function ts(o,e=12){if(o&&typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(e)}catch{}}const qn={heukpung:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",blackWind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",boss_blackwind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",cheonmyeon:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",boss_thousandface:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",cheolhyeol:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",boss_ironrakshasa:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",eumyang:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_yinyangtwins:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_poisoncrone:"독안개가 금정을 덮기 전에 숨을 거두게 해 주마.",boss_corpseking:"천 년 무덤의 주인을 깨운 대가를 치르거라.",boss_bloodbutterfly:"대숲의 안개 속에서 붉은 날개에 베여 보아라.",boss_ghostbow:"호수 위에서 내 화살비를 피할 곳은 없다.",boss_mountainbear:"협곡째로 무너뜨려 짓이겨 주마.",boss_leftenvoy:"교주 앞을 지나가려면 내 시체를 넘어라.",boss_bloodlord:"백 년의 봉인은 끝났다. 구파일방의 모든 산문을 피로 물들이리라."};function Hn(){return`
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
  `}class On{el;t;timer=null;unsubManifest=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-boss-intro-layer",this.el.style.display="none",this.el.setAttribute("aria-live","assertive")}show(e){this.hide();const t=e.id.startsWith("miniboss_")||e.id.includes("midboss")||e.id.startsWith("elite_"),i=e.introLine&&e.introLine.trim()||qn[e.id]||(t?this.t("ui.bossIntro.midBossQuote"):this.t("ui.bossIntro.defaultQuote")),s=t||e.id.startsWith("boss_")?e.id:`boss_${e.id}`,a=t?this.t("ui.hud.midBossTag"):this.t("ui.hud.bossTag");this.el.classList.toggle("is-midboss",t),this.el.innerHTML=`
      <div class="u1-boss-intro-card ${t?"midboss":""}" role="status" data-boss-id="${r(e.id)}">
        <div class="u1-boss-intro-portrait" data-ref="bossPortrait">
          ${Hn()}
        </div>
        <div class="u1-boss-intro-copy">
          <div class="u1-boss-intro-seal">
            <span class="u1-boss-intro-dot"></span>
            <span>${r(a)}</span>
          </div>
          <div class="u1-boss-intro-name">${r(e.name)}</div>
          <div class="u1-boss-intro-quote">“${r(i)}”</div>
        </div>
      </div>
    `,this.el.style.display="flex";const n=this.el.querySelector('[data-ref="bossPortrait"]'),c=()=>{if(!n||!n.isConnected)return;const l=ui(`${s}_face`)??ui(s)??ui(e.id);if(!l||n.querySelector("img"))return;const u=document.createElement("img");u.className="u1-boss-intro-img",u.alt=e.name,u.decoding="async";const p=()=>{u.classList.add("loaded"),n.classList.add("has-real-portrait"),n.querySelector(".u1-boss-crest-svg")?.remove()};u.onload=p,u.onerror=()=>{n.classList.remove("has-real-portrait"),u.remove()},u.src=l,n.appendChild(u),u.complete&&u.naturalWidth>0&&p()};this.unsubManifest=Zt(c),this.timer=window.setTimeout(()=>{this.hide()},t?2200:2600)}hide(){this.timer!==null&&(window.clearTimeout(this.timer),this.timer=null),this.unsubManifest&&(this.unsubManifest(),this.unsubManifest=null),this.el.style.display="none",this.el.innerHTML=""}destroy(){this.hide(),this.el.remove()}}const jn=["huashan","shaolin","gaibang","wudang","emei","zhongnan","qingcheng","diancang","kongtong","kunlun"],de={huashan:{id:"huashan",name:"서하",sect:"화산파",title:"매화검수",gender:"f",weaponName:"장검",playstyle:"쾌검·출혈 중첩·치명타",difficulty:1,color:"#e58aa5",secondaryColor:"#2a2427",stats:{maxHp:90,moveSpeed:3.2,critChance:.15},startSkill:"plumSword",sectSkill:"fallingPetals",ultimate:"petalStorm",sprite:"huashan",unlock:{type:"default"}},shaolin:{id:"shaolin",name:"혜강",sect:"소림사",title:"무승",gender:"m",weaponName:"봉",playstyle:"360도 휩쓸기·밀쳐내기·단단함",difficulty:1,color:"#d98a3c",secondaryColor:"#4c2c16",stats:{maxHp:130,moveSpeed:3,damageTakenMult:.9},startSkill:"arhatStaff",sectSkill:"ironBell",ultimate:"buddhaPalm",sprite:"shaolin",unlock:{type:"default"}},gaibang:{id:"gaibang",name:"막동",sect:"개방",title:"취걸",gender:"m",weaponName:"타구봉·술병",playstyle:"불 장판·행운·은자",difficulty:1,color:"#6b9952",secondaryColor:"#5a4431",stats:{maxHp:110,moveSpeed:3.2,luck:1.2,greed:1.15},startSkill:"drunkenStaff",sectSkill:"begging",ultimate:"dragonPalm",sprite:"gaibang",unlock:{type:"default"}},wudang:{id:"wudang",name:"청허",sect:"무당파",title:"도사",gender:"m",weaponName:"송문검",playstyle:"도는 검기·태극 장판(느려짐·반사)",difficulty:2,color:"#4e6b9c",secondaryColor:"#eceae4",stats:{maxHp:100,moveSpeed:3.2,cooldown:.92,duration:1.15},startSkill:"taijiSword",sectSkill:"yinYangZone",ultimate:"wuji",sprite:"wudang",unlock:{type:"clearStage",stage:"ch01"}},emei:{id:"emei",name:"연화",sect:"아미파",title:"검객",gender:"f",weaponName:"세검·아미자",playstyle:"적 사이를 튀는 연쇄·회복",difficulty:2,color:"#a884c9",secondaryColor:"#d9d8e2",stats:{maxHp:95,moveSpeed:3.2,regen:.3},startSkill:"goldenNeedle",sectSkill:"buddhaLight",ultimate:"radiantLight",sprite:"emei",unlock:{type:"clearStage",stage:"ch02"}},zhongnan:{id:"zhongnan",name:"윤도",sect:"종남파",title:"검진사",gender:"m",weaponName:"쌍검",playstyle:"땅에 꽂는 검진(설치)·진 안에서 강함",difficulty:2,color:"#348c84",secondaryColor:"#1f2326",stats:{maxHp:100,moveSpeed:3.1,summonDurationMult:1.25},startSkill:"swordArray",sectSkill:"arrayEye",ultimate:"myriadSwords",sprite:"zhongnan",unlock:{type:"clearStage",stage:"ch03"}},qingcheng:{id:"qingcheng",name:"소율",sect:"청성파",title:"풍검",gender:"f",weaponName:"연검",playstyle:"돌아오는 바람 칼날·적 모으기",difficulty:2,color:"#46a88a",secondaryColor:"#eef3f1",stats:{maxHp:100,moveSpeed:3.2,projSpeed:1.15,pickup:1.44},startSkill:"windBlade",sectSkill:"whirlwind",ultimate:"stormThunder",sprite:"qingcheng",unlock:{type:"clearStage",stage:"ch04"}},diancang:{id:"diancang",name:"위진",sect:"점창파",title:"사일검",gender:"m",weaponName:"세장검",playstyle:"먼 적·정예 저격, 일직선 관통",difficulty:3,color:"#d48238",secondaryColor:"#25314d",stats:{maxHp:90,moveSpeed:3.2,eliteDamageMult:1.25},startSkill:"sunPiercer",sectSkill:"weakSpot",ultimate:"settingSun",sprite:"diancang",unlock:{type:"clearStage",stage:"ch05"}},kongtong:{id:"kongtong",name:"철우",sect:"공동파",title:"권사",gender:"m",weaponName:"맨주먹(철 팔찌)",playstyle:"체력을 깎아 폭발, 맞을수록 강함",difficulty:3,color:"#a63a35",secondaryColor:"#8d5b3e",stats:{maxHp:140,moveSpeed:3.1,armor:2},startSkill:"heartbreakerFist",sectSkill:"reverseBlood",ultimate:"bloodRampage",sprite:"kongtong",unlock:{type:"clearStage",stage:"ch06"}},kunlun:{id:"kunlun",name:"설아",sect:"곤륜파",title:"운룡객",gender:"f",weaponName:"한광검",playstyle:"질주할수록 강함·번개 직선 베기",difficulty:3,color:"#5faee3",secondaryColor:"#e6eff7",stats:{maxHp:85,moveSpeed:3.6,stillDamagePenalty:.2},startSkill:"lightningSlash",sectSkill:"cloudDragonStep",ultimate:"eightFoldDragon",sprite:"kunlun",unlock:{type:"clearStage",stage:"ch07"}}},fi={plumSword:"매화검",fallingPetals:"낙화",petalStorm:"만천화우",arhatStaff:"나한봉",ironBell:"금종조",buddhaPalm:"금강 여래장",drunkenStaff:"취타봉",begging:"동냥",dragonPalm:"용음 파천장",taijiSword:"태극검",yinYangZone:"양의진",wuji:"무극",goldenNeedle:"금정자",buddhaLight:"불광",radiantLight:"불광 보조",swordArray:"검진",arrayEye:"진안",myriadSwords:"만검귀종",windBlade:"청풍인",whirlwind:"선풍",stormThunder:"풍뢰",sunPiercer:"사일검",weakSpot:"약점 간파",settingSun:"낙일",heartbreakerFist:"파심권",reverseBlood:"역혈",bloodRampage:"혈기 폭주",lightningSlash:"섬전참",cloudDragonStep:"운룡보",eightFoldDragon:"운룡 팔전"},Un={ch01:["혈풍 선봉장","흑도 부관"],ch02:["백면 암살두목","화약 총관"],ch03:["철갑 파문승","혈철 수문장"],ch04:["음기 주술장","양염 호법"],ch05:["녹독 약사","만독 총독"],ch06:["석관 강시장","음혼 부적사"],ch07:["대숲 배신자","적접 호위장"],ch08:["창산 저격장","철시 총대장"],ch09:["황토 철권장","균열 거한"],ch10:["한빙 마검장","설풍 호법장"],ch11:["적월 제단장","혈천 친위총장"]},at=[{id:"ch01",order:1,name:"화산 매화림",guardianSect:"화산파",bossName:"흑풍도객",storyLine:"붉은 달이 뜨고 첫 습격. 산문 앞 매화림을 지켜라.",durationSec:600,playableInCurrentBuild:!0},{id:"ch02",order:2,name:"낙양 밤 저잣거리",guardianSect:"개방",bossName:"천면귀",storyLine:"거지들 소문으로 열 곳이 동시에 당했음을 안다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch03",order:3,name:"숭산 소림 산문",guardianSect:"소림사",bossName:"철혈나찰",storyLine:"장경각을 노리는 무리. 봉인의 정체가 드러난다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch04",order:4,name:"무당 해검지",guardianSect:"무당파",bossName:"음양쌍귀",storyLine:"봉인은 열 산문의 기운으로 서 있었다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch05",order:5,name:"아미 금정",guardianSect:"아미파",bossName:"독수모모",storyLine:"독안개 속 다친 제자들을 지키는 밤.",durationSec:600,playableInCurrentBuild:!0},{id:"ch06",order:6,name:"종남 옛 능 숲",guardianSect:"종남파",bossName:"시해왕",storyLine:"강시의 근원인 옛 무덤을 봉쇄하라.",durationSec:600,playableInCurrentBuild:!0},{id:"ch07",order:7,name:"청성 대숲",guardianSect:"청성파",bossName:"혈접부인",storyLine:"안개 낀 대숲과 문파 안의 배신자.",durationSec:600,playableInCurrentBuild:!0},{id:"ch08",order:8,name:"점창 창산 호숫가",guardianSect:"점창파",bossName:"귀궁",storyLine:"물 위의 싸움과 쏟아지는 화살비.",durationSec:600,playableInCurrentBuild:!0},{id:"ch09",order:9,name:"공동 황토 협곡",guardianSect:"공동파",bossName:"파산거웅",storyLine:"무너지는 협곡, 봉인이 반쯤 깨진다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch10",order:10,name:"곤륜 설산",guardianSect:"곤륜파",bossName:"혈천 좌사",storyLine:"봉인지 바로 앞. 열 제자가 모인다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch11",order:11,name:"혈월 봉인지",guardianSect:"구파일방 전원",bossName:"혈천교주",storyLine:"마지막 밤. 20분 특별 결전.",durationSec:1200,playableInCurrentBuild:!0}];function Aa(o,e,t){const i=at.find(v=>v.id===o)??at[0],s=e?.[o],a=s?.duration||i.durationSec||600,n=s?.bossAt||a,c=s?.boss||`boss_${o}`,l=s?.boss&&t?.[s.boss]?.name||i.bossName,u=[],p=s?.midBosses,h=Un[o]??["첫 소두목","둘째 소두목"];return Array.isArray(p)&&p.length>0?p.forEach((v,x)=>{const b=t?.[v.enemy]?.name||h[x]||`소두목 ${x+1}`;u.push({atSec:Math.max(1,Math.round(v.at)),enemyId:v.enemy,name:b,kind:"midboss",ordinal:x+1})}):(u.push({atSec:180,enemyId:`miniboss_${o}_a`,name:t?.[`miniboss_${o}_a`]?.name||h[0],kind:"midboss",ordinal:1}),u.push({atSec:390,enemyId:`miniboss_${o}_b`,name:t?.[`miniboss_${o}_b`]?.name||h[1],kind:"midboss",ordinal:2})),u.push({atSec:Math.max(1,Math.round(n)),enemyId:c,name:l,kind:"boss",ordinal:0}),u.sort((v,x)=>v.atSec-x.atSec),u}function Gn(o){const e=Math.max(1,Math.round(o)),t=Math.floor(e/60),i=e%60;return t<=0?`${i}초`:i===0?`${t}분`:`${t}분 ${i}초`}function gi(o){const e=[];for(const t of jn){const i=de[t],s=o?.[t];e.push({...i,...s??{},id:t,stats:s?.stats?{...s.stats}:{...i.stats},unlock:s?.unlock??i.unlock})}return e}function Vn(o){return at.map(e=>{const t=o?.[e.id];return t?{...e,name:t.name||e.name,durationSec:t.duration||e.durationSec,playableInCurrentBuild:!0}:e})}function bt(o){const e=at.find(t=>t.id===o);return e?`${e.order}장 ${e.name}`:o}function F(o,e=20){const t=`width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;switch(o){case"pause":return`<svg ${t}><rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/></svg>`;case"play":return`<svg ${t}><path d="M7.5 4.8L19.5 12L7.5 19.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;case"back":return`<svg ${t}><path d="M15 5l-7 7 7 7"/></svg>`;case"chevronLeft":return`<svg ${t}><path d="M15 6l-6 6 6 6"/></svg>`;case"chevronRight":return`<svg ${t}><path d="M9 6l6 6-6 6"/></svg>`;case"check":return`<svg ${t}><path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/></svg>`;case"close":return`<svg ${t}><path d="M6 6l12 12M18 6L6 18"/></svg>`;case"settings":return`<svg ${t}><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.2M12 19v2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M2.8 12H5M19 12h2.2M5.2 18.8l1.6-1.6M17.2 6.8l1.6-1.6"/></svg>`;case"records":return`<svg ${t}><path d="M6 4h9a3 3 0 0 1 3 3v13l-6-3-6 3V7a3 3 0 0 1 3-3z"/><path d="M9.5 9h5M9.5 12.5h3.5"/></svg>`;case"dash":return`<svg ${t}><path d="M4 15c3-5 7-8 14-9-2 5-4 8-8 10"/><path d="M5 19c4-1 8-2 13-1"/><path d="M3 10h5"/></svg>`;case"ultimate":return`<svg ${t}><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z" fill="currentColor" opacity="0.22"/><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z"/></svg>`;case"moon":return`<svg ${t}><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7z" fill="currentColor" stroke="none"/></svg>`;case"sun":return`<svg ${t}><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.5v2.6M12 18.9v2.6M5.2 5.2l1.8 1.8M17 17l1.8 1.8M2.5 12h2.6M18.9 12h2.6M5.2 18.8L7 17M17 7l1.8-1.8"/></svg>`;case"skull":return`<svg ${t}><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z" fill="currentColor" opacity="0.16"/><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z"/><circle cx="9.2" cy="11.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11.5" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"silver":return`<svg ${t}><circle cx="12" cy="12" r="8.2" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8.2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;case"lock":return`<svg ${t}><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;case"reroll":return`<svg ${t}><path d="M20 11a8 8 0 1 0-2.1 5.4"/><path d="M20 4v7h-7"/></svg>`;case"banish":return`<svg ${t}><circle cx="12" cy="12" r="8.5"/><path d="M6.5 6.5l11 11"/></svg>`;case"beacon":return`<svg ${t}><path d="M8 20h8M9.5 20l1-8h3l1 8"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z" fill="currentColor" opacity="0.3"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z"/></svg>`;case"ally":return`<svg ${t}><circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 19.5c.8-3.6 3.2-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/></svg>`;case"plaque":return`<svg ${t}><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 10h8M9 14h6"/></svg>`;case"ward":return`<svg ${t}><polygon points="12,3 20,12 12,21 4,12"/><circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none"/></svg>`;case"training":return`<svg ${t}><path d="M5 19L19 5M14 5h5v5"/><path d="M7.5 13.5l3 3M4.5 16.5l3 3"/></svg>`;case"arrow":return`<svg ${t}><path d="M12 4l6 8h-4v8h-4v-8H6z" fill="currentColor" stroke="none"/></svg>`;case"chest":return`<svg ${t}><rect x="3.5" y="7" width="17" height="12" rx="2.2" fill="currentColor" opacity="0.2"/><rect x="3.5" y="7" width="17" height="12" rx="2.2"/><path d="M3.5 11.5h17M10.5 11.5v2.5h3v-2.5"/></svg>`;case"download":return`<svg ${t}><path d="M12 4v11M8 11l4 4 4-4M5 19h14"/></svg>`;case"upload":return`<svg ${t}><path d="M12 15V4M8 8l4-4 4 4M5 19h14"/></svg>`;case"fullscreen":return`<svg ${t}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;case"musicOn":return`<svg ${t}><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor" opacity="0.28"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5" fill="currentColor" opacity="0.28"/><circle cx="17.5" cy="16" r="2.5"/></svg>`;case"musicOff":return`<svg ${t}><path d="M9 18V9.5M9 6l11-2v9.5" opacity="0.6"/><circle cx="6.5" cy="18" r="2.5" opacity="0.6"/><circle cx="17.5" cy="16" r="2.5" opacity="0.6"/><path d="M3.5 3.5l17 17" stroke-width="2.3"/></svg>`;case"sfxOn":return`<svg ${t}><path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" opacity="0.25"/><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>`;case"sfxOff":return`<svg ${t}><path d="M11 5L6 9H3v6h3l5 4V5z" opacity="0.6"/><path d="M3.5 3.5l17 17" stroke-width="2.3"/></svg>`;case"plumSword":case"plum24":case"petalStorm":case"fallingPetals":return`<svg ${t}><path d="M4 20L19 5M14 5h5v5"/><circle cx="16.5" cy="14.5" r="2.2" fill="currentColor" opacity="0.4"/><circle cx="9" cy="8" r="1.8" fill="currentColor" opacity="0.4"/></svg>`;case"arhatStaff":case"shaolinStaff":case"buddhaPalm":case"ironBell":case"staff":return`<svg ${t}><path d="M5 19L19 5" stroke-width="2.5"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="4 3"/></svg>`;case"drunkenStaff":case"fireBomb":case"flame":return`<svg ${t}><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z" fill="currentColor" opacity="0.28"/><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z"/></svg>`;case"taijiSword":case"swordOrbit":case"orbit":return`<svg ${t}><circle cx="12" cy="12" r="8"/><path d="M12 4a4 4 0 0 1 0 8 4 4 0 0 0 0 8"/><circle cx="12" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"flyingDagger":case"chainDart":case"projSpeed":return`<svg ${t}><path d="M4 18l5-5m0 0l9-7-7 9m-2-2l4 4"/></svg>`;case"palmWind":case"fistGale":case"lionRoar":case"heavyBlade":case"area":return`<svg ${t}><path d="M4 12h8M12 6c4 1.5 6 4 6 6s-2 4.5-6 6"/><path d="M15 4c3.5 2 5 4.7 5 8s-1.5 6-5 8" opacity="0.55"/></svg>`;case"guardAura":case"ironShirt":case"armor":return`<svg ${t}><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z" fill="currentColor" opacity="0.2"/><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z"/></svg>`;case"thunderTalisman":case"lightningSlash":case"crit":return`<svg ${t}><path d="M13 2L5 13h6l-1 9 9-12h-6z" fill="currentColor" opacity="0.24"/><path d="M13 2L5 13h6l-1 9 9-12h-6z"/></svg>`;case"frostPalm":return`<svg ${t}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><circle cx="12" cy="12" r="2.4"/></svg>`;case"poisonMist":return`<svg ${t}><circle cx="9" cy="14" r="4" fill="currentColor" opacity="0.22"/><circle cx="15" cy="13" r="4.5" fill="currentColor" opacity="0.22"/><path d="M6 16a3.5 3.5 0 0 1 2-6.5 4.5 4.5 0 0 1 8.5 1A3.2 3.2 0 0 1 18 16.5H6z"/></svg>`;case"afterimage":case"lightStep":case"speed":case"swiftBlade":case"cooldown":return`<svg ${t}><path d="M3 8h10M5 12h13M7 16h11"/><path d="M16 9l4 3-4 3"/></svg>`;case"innerPower":case"might":return`<svg ${t}><circle cx="12" cy="12" r="3.5" fill="currentColor" opacity="0.3"/><circle cx="12" cy="12" r="7.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22"/></svg>`;case"meditation":case"regen":case"longevity":case"hp":case"revival":return`<svg ${t}><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" opacity="0.22"/><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;case"absorb":case"pickup":return`<svg ${t}><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><path d="M5 12a7 7 0 0 1 7-7M19 12a7 7 0 0 1-7 7M8 12a4 4 0 0 1 4-4M16 12a4 4 0 0 1-4 4"/></svg>`;case"chain":case"fate":case"growth":case"startLevel":return`<svg ${t}><path d="M12 3l2.2 4.8L19 9l-3.6 3.5.9 5-4.3-2.4-4.3 2.4.9-5L5 9l4.8-1.2z"/></svg>`;case"greed":return`<svg ${t}><circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;default:return`<svg ${t}><path d="M5 19L18 6M14 5l5 5M6 14l4 4"/></svg>`}}function Kn(o,e,t="#e6ecf8"){const i={huashan:`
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
    `},s=i[o]??i.huashan;return`
    <svg viewBox="0 0 220 220" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="halo_${o}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${e}" stop-opacity="0.48"/>
          <stop offset="60%" stop-color="${e}" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="112" r="102" fill="url(#halo_${o})"/>
      <circle cx="110" cy="112" r="82" fill="none" stroke="${t}" stroke-opacity="0.12" stroke-width="1.5"/>
      ${s}
    </svg>
  `}function Wn(){return`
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
  `}const Ki=new Map;function Qn(o,e="hero"){const t=e==="avatar"?"_face":"";return`./assets/portraits/${encodeURIComponent(o)}${t}.webp`}function He(o,e,t,i,s,a=!1){const n=Qn(o,i),c=Ki.get(n);let l="u1-portrait-avatar";i==="fullbleed"?l="u1-portrait-fullbleed":i==="hero"&&(l="u1-portrait-hero-box"),a&&(l+=" locked");const u=c==="missing"?"":`<img class="u1-portrait-img ${c==="loaded"?"loaded":""}" data-portrait-src="${r(n)}" alt="${r(s)}" decoding="async" />`;return`
    <div class="${l}" style="--p-color:${r(e)}">
      <div class="u1-portrait-fallback">${Kn(o,e,t)}</div>
      ${u}
    </div>
  `}function dt(o){o.querySelectorAll("img[data-portrait-src]").forEach(t=>{const i=t.dataset.portraitSrc;if(!i)return;const s=Ki.get(i);if(s==="missing"){t.remove();return}if(s==="loaded"){t.src=i,t.classList.add("loaded"),t.parentElement?.classList.add("has-photo");return}const a=()=>{Ki.set(i,"loaded"),t.isConnected&&(t.classList.add("loaded"),t.parentElement?.classList.add("has-photo"))};t.onload=a,t.onerror=()=>{Ki.set(i,"missing"),t.isConnected&&t.remove()},t.src=i,t.complete&&t.naturalWidth>0&&a()})}const Yn=["ui.guide.dash","ui.guide.move.pc","ui.guide.autoAttack","ui.guide.ultimate","ui.guide.levelUp","ui.guide.evolution","ui.guide.telegraph","ui.guide.qiCharge","ui.guide.postDash","ui.guide.event.beacon","ui.guide.event.ally","ui.guide.event.plaque","ui.guide.event.ward"],is=["빠르게 쓸어넘겨 경공으로 회피하고, 절초가 차면 E 키로 펼치시오.","무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","잠시 멈춰 서면 기운이 모여 다음 공격이 한층 강해진다.","경공 회피 직후 이어지는 첫 타격에 강한 일격이 실린다.","동행 없이 독행으로 출진하면 은자·경험·절초 충전 보너스를 얻는다.","동행 문파를 데려가면 절기 60%를 공유하고 3분마다 합격기로 돕는다.","화산파는 빠른 쾌검과 출혈 매화 폭발로 몰려드는 적을 베어 넘긴다.","소림사는 묵직한 봉술과 금종조 방어로 버티기에 능하다.","바닥에 붉은 예고선이 뜨면 곧 강한 공격이 떨어진다. 경공으로 피하시오.","봉화대·사형제·현판·결계석 사건을 지켜 내면 은자와 비급 상자를 얻는다."];function Cs(o){const e=new Set,t=[];for(const i of Yn){let s=o(i);i==="ui.guide.dash"&&s.includes("경공 단추로")&&(s=is[0]),s&&s!==i&&!e.has(s)&&(e.add(s),t.push(s))}for(const i of is)e.has(i)||(e.add(i),t.push(i));return t}function as(o,e){return o>=100?"혈월의 밤이 열린다":e&&o>8&&o<98?e:o<28?"문파를 깨우는 중…":o<58?"강호를 그리는 중…":o<86?"산문과 비급을 불러오는 중…":"혈월 아래 결전을 준비하는 중…"}function Xn(){try{const o=new URLSearchParams(window.location.search);if(o.get("splash")==="1"||o.get("splash")==="true")return!0;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen"];for(const t of e)if(o.has(t))return!1;return!0}catch{return!0}}function Zn(o,e,t=!1){const i=document.getElementById("boot-loader");if(!Xn())return i&&(i.classList.add("boot-hidden"),i.remove()),{setReduceMotion(){},setExternalProgress(){},showError(){},dismiss(){},destroy(){}};let s=!1,a=null,n=!1;try{const re=new URLSearchParams(window.location.search);s=re.get("splash")==="1"||re.get("splash")==="true";const m=re.get("splashPct");if(s&&m!==null&&m!==""){const V=Number(m);Number.isFinite(V)&&(a=Math.max(0,Math.min(100,V)))}n=re.get("loaderError")==="1"}catch{}const c=i??document.createElement("div");i||(c.id="boot-loader",c.setAttribute("role","status"),c.setAttribute("aria-live","polite"),c.innerHTML=`
      <div class="boot-bg-art" aria-hidden="true"></div>
      <div class="boot-bg-vignette" aria-hidden="true"></div>
      <div class="boot-top-spacer">구파일방 · 무협 생존 액션</div>
      <div class="boot-center">
        <div class="boot-emblem" aria-hidden="true">
          <img src="./assets/pwa/icon-192.png" alt="" decoding="async" />
        </div>
        <div class="boot-seal">혈월의 밤</div>
        <div class="boot-title">구파일방</div>
        <div class="boot-sub">해가 뜰 때까지만 버텨라</div>
        <div class="boot-progress-box">
          <div class="boot-progress-head">
            <span class="boot-stage-label" id="boot-stage">문파를 깨우는 중…</span>
            <span class="boot-pct" id="boot-pct">0%</span>
          </div>
          <div class="boot-bar-shell">
            <span class="boot-bar-cap" aria-hidden="true"></span>
            <div class="boot-bar-track"><div class="boot-bar-fill" id="boot-fill"></div></div>
            <span class="boot-bar-cap" aria-hidden="true"></span>
          </div>
          <div class="boot-slow-msg" id="boot-slow">조금만 더 기다려 주세요…</div>
          <button type="button" class="boot-retry-btn" id="boot-retry">다시 시도</button>
        </div>
      </div>
      <div class="boot-tip-card">
        <span class="boot-tip-tag">도움말</span>
        <span class="boot-tip-text" id="boot-tip"></span>
      </div>
    `,document.body.appendChild(c)),c.classList.remove("boot-hidden"),c.classList.toggle("reduce-motion",t);const l=c.querySelector("#boot-fill"),u=c.querySelector("#boot-pct"),p=c.querySelector("#boot-stage"),h=c.querySelector("#boot-slow"),v=c.querySelector("#boot-retry"),x=c.querySelector("#boot-tip"),b=Cs(e);let f=Math.floor(Date.now()/3200)%b.length;x&&b[f]&&(x.textContent=b[f]);let k=!1,$=!1,C=!1,_=a!==null?a:12,M=a!==null?a:22,A=as(_),E=null,T=null,D=null,q=null,N=null,w=null;const B=window,H=B.__GUPA_BOOT_START_MS__??Date.now();typeof B.__GUPA_BOOT_SLOW_TIMER__=="number"&&(window.clearTimeout(B.__GUPA_BOOT_SLOW_TIMER__),B.__GUPA_BOOT_SLOW_TIMER__=void 0);const z=()=>{const re=Math.max(0,Math.min(100,_)),m=Math.round(re);l&&(l.style.width=`${re.toFixed(1)}%`),u&&(u.textContent=`${m}%`),p&&!$&&(p.textContent=as(m,A))},K=re=>{$=!0,p&&(p.textContent=re||"불러오기에 실패했습니다. 통신 상태를 확인해 주세요."),h&&h.classList.remove("visible"),v&&v.classList.add("visible")},le=()=>{k||$||(k=!0,M=100,_=100,A="혈월의 밤이 열린다",z(),E!==null&&(window.cancelAnimationFrame(E),E=null),q!==null&&(window.clearTimeout(q),q=null),N!==null&&(window.clearInterval(N),N=null),T=window.setTimeout(()=>{c.classList.add("boot-fade-out"),D=window.setTimeout(()=>{c.remove()},310)},180))},Re=()=>{if(k||$)return;if(a!==null){_=a,z();return}const re=C?100:Math.min(96,Math.max(M,_+.08)),m=re-_;if(Math.abs(m)>.05?_+=m*(C?.24:.12):_=re,z(),C&&_>=99.4&&!s){le();return}E=window.requestAnimationFrame(Re)},De=Math.max(50,8e3-(Date.now()-H));q=window.setTimeout(()=>{!k&&!$&&h&&h.classList.add("visible")},De),b.length>1&&x&&(N=window.setInterval(()=>{k||!x.isConnected||(x.classList.add("swapping"),window.setTimeout(()=>{f=(f+1)%b.length,x.textContent=b[f],x.classList.remove("swapping")},210))},3200));const ue=re=>{if(k||a!==null)return;if(re.failed){K();return}const m=20+re.ratio*75;M=Math.max(M,m),A=re.label};ue(Nn());const pe=Pn(ue),xe=Zt(()=>{$||(C=!0,a===null&&(M=100,s||(w=window.setTimeout(le,260))))}),Pe=re=>{if(k||a!==null)return;const m=re.detail;if(m){if(m.error){K(m.error);return}typeof m.ratio=="number"&&Number.isFinite(m.ratio)&&(M=Math.max(M,Math.max(0,Math.min(100,m.ratio*100)))),m.stage&&(A=m.stage)}};return window.addEventListener("gupa:load-progress",Pe),v?.addEventListener("click",re=>{re.stopPropagation(),$=!1,v.classList.remove("visible"),h&&h.classList.remove("visible"),M=20,_=15,A="다시 불러오는 중…",z(),zn(),E=window.requestAnimationFrame(Re)}),z(),n?K():E=window.requestAnimationFrame(Re),{setReduceMotion(re){c.classList.toggle("reduce-motion",re)},setExternalProgress(re,m){k||a!==null||(M=Math.max(M,Math.max(0,Math.min(100,re*100))),m&&(A=m))},showError(re){K(re)},dismiss(){le()},destroy(){k=!0,pe(),xe(),window.removeEventListener("gupa:load-progress",Pe),E!==null&&window.cancelAnimationFrame(E),T!==null&&window.clearTimeout(T),D!==null&&window.clearTimeout(D),q!==null&&window.clearTimeout(q),N!==null&&window.clearInterval(N),w!==null&&window.clearTimeout(w),c.remove()}}}class Jn{el;t;active=!1;displayedPct=0;targetPct=0;shownAt=0;readyPending=!1;rafId=null;slowTimer=null;fadeTimer=null;maxSafetyTimer=null;fillEl=null;pctEl=null;stageEl=null;slowEl=null;retryBtn=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-chap-loader",this.el.style.display="none",this.el.setAttribute("role","status"),this.el.setAttribute("aria-live","polite")}isActive(){return this.active}show(e){this.clearTimers(),this.active=!0,this.readyPending=!1,this.displayedPct=10,this.targetPct=42,this.shownAt=Date.now();const t=at.find(v=>v.id===e.stageId)??at[0],i=e.data.characters[e.characterId]??de[e.characterId]??de.huashan,s=e.companionId?e.data.characters[e.companionId]??de[e.companionId]??null:null,a=this.t(`ui.stageSelect.diff.${e.difficultyId}`),n=ct(`${e.stageId}_1`)??ct(`${e.stageId}_thumb`),c=Cs(this.t),l=c[Math.floor(Date.now()/1e3)%c.length]??c[0],u=He(e.characterId,i.color,i.secondaryColor,"avatar",i.name),p=s&&e.companionId?`<div class="u1-chap-ally-chip" style="--ally-color:${r(s.color)}">
           <span class="u1-chap-ally-avatar">${He(e.companionId,s.color,s.secondaryColor,"avatar",s.name)}</span>
           <span>동행 · ${r(s.sect)} ${r(s.name)}</span>
         </div>`:'<div class="u1-chap-ally-chip solo"><span>독행 출진</span></div>';this.el.innerHTML=`
      <div class="u1-chap-loader-bg"${n?` style="background-image:url('${r(n)}')"`:""} aria-hidden="true"></div>
      <div class="u1-chap-loader-vignette" aria-hidden="true"></div>
      <div class="u1-chap-loader-center">
        <div class="u1-chap-portrait-ring" style="--sect-color:${r(i.color)}">
          ${u}
        </div>
        <div class="u1-chap-order-pill">제 ${t.order} 장 · ${r(a)}</div>
        <div class="u1-chap-title">${r(t.name)}</div>
        <div class="u1-chap-sect-sub">${r(i.sect)} ${r(i.name)}</div>
        ${p}

        <div class="boot-progress-box u1-chap-progress-box">
          <div class="boot-progress-head">
            <span class="boot-stage-label" data-ref="stage">전장으로 향하는 중…</span>
            <span class="boot-pct" data-ref="pct">10%</span>
          </div>
          <div class="boot-bar-shell">
            <span class="boot-bar-cap" aria-hidden="true"></span>
            <div class="boot-bar-track">
              <div class="boot-bar-fill" data-ref="fill" style="width:10%"></div>
            </div>
            <span class="boot-bar-cap" aria-hidden="true"></span>
          </div>
          <div class="boot-slow-msg" data-ref="slow">조금만 더 기다려 주세요…</div>
          <button type="button" class="boot-retry-btn" data-ref="retry">다시 시도</button>
        </div>
      </div>
      <div class="boot-tip-card u1-chap-tip">
        <span class="boot-tip-tag">도움말</span>
        <span class="boot-tip-text">${r(l)}</span>
      </div>
    `,dt(this.el),this.fillEl=this.el.querySelector('[data-ref="fill"]'),this.pctEl=this.el.querySelector('[data-ref="pct"]'),this.stageEl=this.el.querySelector('[data-ref="stage"]'),this.slowEl=this.el.querySelector('[data-ref="slow"]'),this.retryBtn=this.el.querySelector('[data-ref="retry"]'),this.retryBtn?.addEventListener("click",()=>{e.onRetry?e.onRetry():window.location.reload()}),this.el.classList.remove("visible","leaving"),this.el.style.display="flex",window.requestAnimationFrame(()=>{this.active&&this.el.classList.add("visible")}),this.slowTimer=window.setTimeout(()=>{this.active&&this.slowEl&&this.slowEl.classList.add("visible")},8e3),this.maxSafetyTimer=window.setTimeout(()=>{this.active&&this.markReady()},12e3);const h=()=>{if(!this.active)return;const x=(this.readyPending?100:Math.min(92,Math.max(this.targetPct,this.displayedPct+.45)))-this.displayedPct;this.displayedPct+=Math.abs(x)>.1?x*(this.readyPending?.28:.14):x;const b=Math.max(0,Math.min(100,Math.round(this.displayedPct)));if(this.fillEl&&(this.fillEl.style.width=`${this.displayedPct.toFixed(1)}%`),this.pctEl&&(this.pctEl.textContent=`${b}%`),this.stageEl&&(b>=100?this.stageEl.textContent="출진 준비 완료":b>=65?this.stageEl.textContent="강호와 적 무리를 배치하는 중…":this.stageEl.textContent="전장으로 향하는 중…"),this.readyPending&&this.displayedPct>=99.2&&Date.now()-this.shownAt>=320){this.fadeOutAndHide();return}this.rafId=window.requestAnimationFrame(h)};this.rafId=window.requestAnimationFrame(h)}markReady(){!this.active||this.readyPending||(this.readyPending=!0,this.targetPct=100)}showError(e){this.active&&(this.stageEl&&(this.stageEl.textContent=e||"전장을 불러오지 못했습니다."),this.slowEl&&this.slowEl.classList.remove("visible"),this.retryBtn&&this.retryBtn.classList.add("visible"))}hideImmediate(){this.clearTimers(),this.active=!1,this.readyPending=!1,this.el.classList.remove("visible","leaving"),this.el.style.display="none",this.el.innerHTML=""}fadeOutAndHide(){this.clearTimers(),this.active=!1,this.fillEl&&(this.fillEl.style.width="100%"),this.pctEl&&(this.pctEl.textContent="100%"),this.stageEl&&(this.stageEl.textContent="출진 준비 완료"),this.el.classList.remove("visible"),this.el.classList.add("leaving"),this.fadeTimer=window.setTimeout(()=>{this.el.style.display="none",this.el.classList.remove("leaving"),this.el.innerHTML=""},310)}clearTimers(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null),this.slowTimer!==null&&(window.clearTimeout(this.slowTimer),this.slowTimer=null),this.fadeTimer!==null&&(window.clearTimeout(this.fadeTimer),this.fadeTimer=null),this.maxSafetyTimer!==null&&(window.clearTimeout(this.maxSafetyTimer),this.maxSafetyTimer=null)}destroy(){this.hideImmediate(),this.el.remove()}}function da(o,e){return typeof o!="number"||!Number.isFinite(o)?e:o>1&&o<4?Math.round((o-1)*100):o>0&&o<=1?Math.round(o*100):o>=4?Math.round(o):e}function _s(o){const e=o??{},t=e.companion&&typeof e.companion=="object"?e.companion:null,i=(e.soloBonus&&typeof e.soloBonus=="object"?e.soloBonus:null)??(e.solo&&typeof e.solo=="object"?e.solo:null)??(t?.soloBonus&&typeof t.soloBonus=="object"?t.soloBonus:null),s=i?.silverPct??i?.goldBonus??i?.silverBonus??i?.greedBonus??i?.goldMult??i?.silverMult,a=i?.xpPct??i?.xpBonus??i?.growthBonus??i?.xpMult??i?.growthMult,n=i?.ultPct??i?.ultChargeBonus??i?.ultBonus??i?.ultChargeMult??i?.ultGaugeMult??i?.ultMult,c=typeof t?.intervalSec=="number"&&t.intervalSec>0?t.intervalSec:180,l=typeof t?.skillScale=="number"&&t.skillScale>0?t.skillScale:.6;return{silverPct:da(s,25),xpPct:da(a,10),ultPct:da(n,15),intervalMin:Math.max(1,Math.round(c/60)),skillScalePct:Math.round(l*100)}}const eo={huashan:"처치 시 60% 위력 매화 꽃잎 폭발 연쇄",shaolin:"주기적으로 피격 1회 방어와 60% 충격파",gaibang:"은자와 회복 만두 획득량 +12%",wudang:"주기적 60% 태극 감속과 투사체 반사 장판",emei:"65처치마다 60% 체력 회복과 보호막",zhongnan:"진영·합격 중 60% 피해와 방어 강화",qingcheng:"주기적으로 적을 모으는 60% 회오리 장판",diancang:"연속 적중 시 60% 약점 피해 누적",kongtong:"잃은 체력 비례 60% 공격력·공격 속도 상승",kunlun:"경공 경로에 60% 빙결·뇌전 장판 생성"};function ba(o,e){const t=o.id??"",i=o.sectSkill,s=e.skills[i],a=s?.name||fi[i]||i,n=typeof o.companionDesc=="string"&&o.companionDesc.trim()||eo[t]||s?.desc||"문파 절기를 60% 위력으로 함께 시전한다";return{skillName:a,desc:n}}function to(o,e,t,i,s,a,n){const c=gi(t.characters),l=c.find(w=>w.id===i)??c[0],u=pi(),p=_s(t.meta),h=c.filter(w=>w.id!==l.id),v=h.filter(w=>u||mt(e,w.id,w)),x=Math.max(0,h.length-v.length),b=s&&v.some(w=>w.id===s)?v.find(w=>w.id===s)??null:null,f=b?b.color:"#f5b95b",k=Jt(f,.36),$=hi(f),C=He(l.id,l.color,l.secondaryColor,"avatar",l.name),_=b?He(b.id,b.color,b.secondaryColor,"avatar",b.name):`<div class="u1-comp-solo-emblem" aria-hidden="true">${F("ultimate",26)}</div>`;let M=a("ui.companion.noneName"),A=a("ui.companion.noneSub"),E=`
    <div class="u1-solo-perks-grid" aria-label="독행 혜택">
      <div class="u1-solo-perk silver">
        <span class="u1-solo-perk-k">은자</span>
        <strong class="u1-solo-perk-v">+${p.silverPct}%</strong>
      </div>
      <div class="u1-solo-perk xp">
        <span class="u1-solo-perk-k">경험</span>
        <strong class="u1-solo-perk-v">+${p.xpPct}%</strong>
      </div>
      <div class="u1-solo-perk ult">
        <span class="u1-solo-perk-k">절초 충전</span>
        <strong class="u1-solo-perk-v">+${p.ultPct}%</strong>
      </div>
    </div>
  `,T=a("ui.companion.noneDesc");if(b){const w=ba(b,t),B=t.skills[b.ultimate]?.name||fi[b.ultimate]||"합격기";M=`${b.sect} ${b.name}`,A=`${b.title??""} · 절초 ${B}`,E=`
      <div class="u1-comp-badges">
        <span class="u1-comp-skill-pill">${r(a("ui.companion.sharedSkillLabel"))} (${p.skillScalePct}%) · <strong>${r(w.skillName)}</strong></span>
        <span class="u1-comp-joint-pill">${p.intervalMin}분마다 합격기</span>
      </div>
    `,T=w.desc}const D=b===null,q=[`
      <button
        type="button"
        class="u1-comp-tile u1-comp-tile-solo ${D?"active":""}"
        style="--tile-color:#f5b95b"
        data-companion-id=""
        aria-pressed="${D}"
      >
        <div class="u1-comp-tile-avatar solo">${F("ultimate",20)}</div>
        <div class="u1-comp-tile-sect">${r(a("ui.companion.noneName"))}</div>
        <div class="u1-comp-tile-solo-stats">은자+${p.silverPct}% · 경험+${p.xpPct}%</div>
        <div class="u1-comp-tile-joint solo">절초 충전 +${p.ultPct}%</div>
      </button>
    `,...v.map(w=>{const B=b?.id===w.id,H=ba(w,t);return`
        <button
          type="button"
          class="u1-comp-tile ${B?"active":""}"
          style="--tile-color:${r(w.color)}"
          data-companion-id="${r(w.id)}"
          aria-pressed="${B}"
        >
          <div class="u1-comp-tile-avatar">
            ${He(w.id,w.color,w.secondaryColor,"avatar",w.name)}
          </div>
          <div class="u1-comp-tile-sect">${r(w.sect)} ${r(w.name)}</div>
          <div class="u1-comp-tile-skill">절기 · ${r(H.skillName)}</div>
          <div class="u1-comp-tile-joint">${p.intervalMin}분마다 합격기</div>
        </button>
      `})].join(""),N=x>0?`<div class="u1-comp-lock-hint">${F("lock",12)} <span>미해금 ${x}문파 · ${r(a("ui.companion.unlockHint"))}</span></div>`:"";o.innerHTML=`
    <div
      class="u1-screen u1-modern-bg u1-companion-screen"
      style="--sect-color:${r(f)};--sect-glow:${k};--sect-contrast:${$}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${r(a("ui.common.back"))}">
          ${F("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(a("ui.companion.heading"))}</div>
          <div class="u1-topbar-sub">${r(a("ui.companion.sub"))}</div>
        </div>
        <span class="u1-silver-chip" style="color:${r(l.color)}">${r(l.name)}</span>
      </header>

      <div class="u1-comp-body">
        <section class="u1-comp-pair-card ${b?"has-ally":"solo"}">
          <div class="u1-comp-pair-visual">
            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar" style="--ring-color:${r(l.color)}">${C}</div>
              <span class="u1-comp-slot-label">${r(l.sect)} ${r(l.name)}</span>
            </div>

            <div class="u1-comp-pair-link" aria-hidden="true">
              <span class="u1-comp-link-line"></span>
              <span class="u1-comp-link-mark">${b?"동행":"독행"}</span>
              <span class="u1-comp-link-line"></span>
            </div>

            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar ${b?"":"solo-crest"}" style="--ring-color:${r(f)}">${_}</div>
              <span class="u1-comp-slot-label">${r(b?`${b.sect} ${b.name}`:a("ui.companion.noneName"))}</span>
            </div>
          </div>

          <div class="u1-comp-detail">
            <div class="u1-comp-detail-head">
              <div class="u1-comp-detail-title">${r(M)}</div>
              <div class="u1-comp-detail-sub">${r(A)}</div>
            </div>
            ${E}
            <p class="u1-comp-detail-desc">${r(T)}</p>
          </div>
        </section>

        <div class="u1-section-label" style="margin:6px 4px 2px">
          ${r(a("ui.companion.listLabel"))} (독행 + ${v.length}/${h.length})
        </div>

        <div class="u1-comp-strip" role="radiogroup" aria-label="${r(a("ui.companion.listLabel"))}">
          ${q}
        </div>

        ${N}
      </div>

      <footer class="u1-char-cta-bar u1-comp-cta-bar">
        <button type="button" class="u1-btn u1-btn-glass u1-char-stage-btn" data-action="stage-pick">
          <span class="u1-char-stage-label">${r(bt(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
          <span class="u1-char-stage-sub">${r(a(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
        </button>
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start">
          ${F("play",18)}
          <span>${r(a("ui.companion.startRun"))}</span>
        </button>
      </footer>
    </div>
  `,dt(o),o.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),o.querySelector('[data-action="stage-pick"]')?.addEventListener("click",n.onPickStage),o.querySelector('[data-action="start"]')?.addEventListener("click",()=>{n.onStartRun(b?.id??null)}),o.querySelectorAll("[data-companion-id]").forEach(w=>{w.addEventListener("click",()=>{const B=w.dataset.companionId??"";n.onSelectCompanion(B.length>0?B:null)})})}function io(o,e){const t=o.closest("#app");if(!t)return{destroy(){}};t.querySelector(".u1-desktop-frame")?.remove();const i=document.createElement("div");i.className="u1-desktop-frame",i.setAttribute("aria-hidden","true"),i.innerHTML=`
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
        <div class="u1-key-row"><kbd>빠르게 끌기 · Space</kbd><span>${r(e("ui.controls.dash"))}</span></div>
        <div class="u1-key-row"><kbd>E</kbd><span>${r(e("ui.desktop.keyUltimate"))}</span></div>
        <div class="u1-key-row"><kbd>Esc / P</kbd><span>${r(e("ui.desktop.keyPause"))}</span></div>
        <div class="u1-key-row"><kbd>M</kbd><span>${r(e("ui.controls.mute"))}</span></div>
        <div class="u1-key-row"><kbd>정지</kbd><span>${r(e("ui.controls.qiChargeLabel"))}</span></div>
        <div class="u1-key-row"><kbd>회피 직후</kbd><span>${r(e("ui.controls.postDashLabel"))}</span></div>
      </div>

      <div class="u1-desktop-tip">
        <div class="u1-desktop-tip-k">${r(e("ui.desktop.tipTitle"))}</div>
        <div class="u1-desktop-tip-v">${r(e("ui.desktop.tipBody"))}</div>
      </div>
    </aside>
  `,t.insertBefore(i,t.firstChild);const s=i.querySelector('[data-ref="blurBg"]'),a=Zt(()=>{if(!s||!s.isConnected)return;const n=ct("title")??ct("ch01_1");n&&(s.style.backgroundImage=`url("${n}")`,s.classList.add("has-art"))});return{destroy(){a(),i.remove()}}}const ao={"ui.game.titleMain":"구파일방","ui.game.titleSub":"혈월의 밤","ui.game.tagline":"해가 뜰 때까지만 버텨라. 그러면 봉인이 선다.","ui.game.sealText":"혈월","ui.common.back":"뒤로","ui.common.close":"닫기","ui.common.confirm":"확인","ui.common.cancel":"취소","ui.common.max":"최고","ui.common.locked":"잠김","ui.common.silverUnit":"냥","ui.common.countUnit":"회","ui.common.secUnit":"초","ui.common.minUnit":"분","ui.common.levelPrefix":"레벨","ui.common.starSuffix":"성","ui.common.cleared":"수호 완료","ui.common.bestRecord":"최고 기록","ui.title.start":"시작","ui.title.training":"수련장","ui.title.settings":"설정","ui.title.records":"기록","ui.title.tabPlay":"출전","ui.title.unlockedSects":"해금 문파","ui.title.silverOwned":"보유 은자","ui.title.bestTime":"최고 생존","ui.title.canUpgrade":"강화 가능","ui.records.title":"강호 기록","ui.records.tabHistory":"전적","ui.records.tabCodex":"도감","ui.records.tabAchieve":"업적","ui.records.tabDaily":"일일","ui.records.totalRuns":"총 출전","ui.records.totalClears":"수호 성공","ui.records.totalKills":"누적 처치","ui.records.bestSurvival":"최고 생존","ui.records.recentRuns":"최근 전적","ui.records.empty":"아직 기록된 밤이 없다. 첫 산문을 지켜 보시오.","ui.records.emptyTitle":"아직 지켜 낸 밤이 없다","ui.records.emptySub":"첫 산문을 지켜 내면 전적과 최고 기록이 여기에 쌓인다.","ui.records.emptyCta":"첫 출전 하러 가기","ui.records.victory":"수호 성공","ui.records.defeat":"패배","ui.codex.weapons":"무공","ui.codex.passives":"심법","ui.codex.evolutions":"오의","ui.codex.enemies":"적·마두","ui.codex.foundLabel":"발견 {found} / {total}","ui.codex.unknownEnemy":"전투에서 만나면 기록된다","ui.codex.unknownSkill":"레벨업에서 익히면 기록된다","ui.codex.unknownEvo":"6성 무공과 짝 심법 각성 시 기록된다","ui.achieve.progress":"{done} / {total} 달성","ui.achieve.done":"달성","ui.achieve.claimed":"수령 완료","ui.achieve.claimBtn":"보상 받기","ui.daily.heading":"오늘의 일일 도전","ui.daily.seedLabel":"오늘 판 번호","ui.daily.ruleLabel":"오늘의 규칙","ui.daily.startBtn":"오늘의 도전 출전","ui.daily.clearedTag":"오늘 완료","ui.daily.bestToday":"오늘 최고 기록","ui.daily.notTried":"아직 도전 전","ui.daily.titleChip":"일일 도전","ui.pause.evoGuideTitle":"오의 가능 조합","ui.pause.evoReady":"짝 보유","ui.pause.evoAwakened":"각성 완료","ui.pause.evoMissing":"필요: {partner}","ui.result.oneMore":"한 판 더","ui.result.newRecordTime":"최고 생존 신기록!","ui.result.newRecordKills":"최다 처치 신기록!","ui.result.summaryTitle":"이번 판 요약","ui.result.bestSkill":"가장 센 무공","ui.result.maxCombo":"최대 연속 처치","ui.result.damageTaken":"받은 피해","ui.result.unlockProgressTitle":"해금·경지 진행","ui.result.masteryNext":"{cur} → {next}","ui.result.masteryMax":"{cur} (최고 경지)","ui.result.nextSectUnlock":"다음 문파 · {sect}","ui.hud.comboUnit":"연참","ui.hud.bossPhase1Tag":"1단계","ui.hud.bossPhase2Tag":"2단계 · 분노 각성","ui.hud.dailyRuleBadge":"오늘 규칙 · {title}","ui.hud.dashLocked":"금지","ui.hud.ultimateCooldown":"대기","ui.bossIntro.defaultQuote":"붉은 달 아래, 오늘 밤 이 산문은 무너진다.","ui.result.nextStepsTitle":"다음 할 일","ui.result.nextUnlockedLabel":"새로 열림","ui.result.nextTrainReady":"수련 가능","ui.result.nextTrainWait":"다음 수련","ui.result.nextGoalLabel":"다음 목표","ui.result.goTrainingShort":"수련장 ›","ui.tip.dash.short":"경공(Space)으로 짧은 무적 회피!","ui.tip.ultimate.short":"절초(E) 준비 완료! 눌러 필살기 발동","ui.tip.levelUp.short":"카드 1장을 골라 익히시오 · 6성 무공+짝 심법으로 오의 각성","ui.tip.chest.short":"비급 상자 획득! 조건이 맞으면 오의로 각성한다","ui.levelup.evoPartnerBadge":"오의 짝","ui.levelup.evoPartnerLine":"짝 · {weapon}","ui.levelup.evoPartnerLineSimple":"짝 · {weapon}","ui.levelup.passiveSlotWarn":"심법 {used}/6칸 · 오의 짝 미보유: {missing}","ui.levelup.lastPassiveSlot":"마지막 심법 칸!","ui.settings.pwaSection":"화면·앱","ui.settings.fullscreen":"전체 화면","ui.settings.exitFullscreen":"전체 화면 끝","ui.settings.installApp":"홈 화면에 설치","ui.settings.exportSave":"저장 내보내기","ui.settings.importSave":"저장 가져오기","ui.settings.exportDone":"저장 파일을 내려받고 복사했다","ui.settings.importHint":"내보낸 저장 파일을 고르거나 아래에 붙여 넣으시오","ui.settings.importFile":"저장 파일 고르기","ui.settings.importApply":"가져오기 적용","ui.settings.importSuccess":"저장 기록을 불러왔다","ui.settings.importError":"올바른 저장 파일이 아니다","ui.training.shortBy":"{diff}냥 부족","ui.settings.accessSection":"접근성","ui.settings.textScale":"글자 크기","ui.settings.textScale.normal":"보통","ui.settings.textScale.large":"크게","ui.settings.textScale.xlarge":"매우 크게","ui.settings.colorblindRim":"적 테두리 색 (색약 보조)","ui.settings.rim.red":"붉은색","ui.settings.rim.orange":"주황","ui.settings.rim.cyan":"청록","ui.settings.rim.yellow":"노랑","ui.tip.skip":"확인","ui.tip.never":"다시 보지 않기","ui.tip.dash.title":"경공 (Space)","ui.tip.dash.body":"짧게 질주하며 0.25초 무적이 된다. 적에게 둘러싸였을 때 눌러 빠져나가시오.","ui.tip.ultimate.title":"절초 준비 완료 (E)","ui.tip.ultimate.body":"내공이 가득 찼다! 절초 단추를 눌러 문파 필살기로 적을 쓸어 버리시오.","ui.tip.levelUp.title":"무공 선택","ui.tip.levelUp.body":"카드 하나를 눌러 익히시오. 6성 무공과 짝 심법이 모이면 오의로 각성한다. 재추첨·제외는 수련장에서 열린다.","ui.tip.chest.title":"비급 상자","ui.tip.chest.body":"정예를 쓰러뜨려 얻은 상자다. 오의 조건이 맞으면 여기서 오의로 각성한다.","ui.story.skip":"건너뛰기","ui.story.next":"다음","ui.story.tapToNext":"화면을 눌러 넘기기 ›","ui.story.begin":"산문으로 출전","ui.story.replay":"이야기","story.ch01.cut1":"백 년 만에 가장 붉은 달이 화산 위로 떠올랐다.","story.ch01.cut2":"장문인과 장로들이 봉인을 붙잡으려 폐관에 든 사이, 혈천교 무리가 산문으로 밀려온다.","story.ch01.cut3":"매화검을 쥔 제자만 산문 앞에 남았다. 해가 뜰 때까지만 버텨야 한다.","story.ch01.outro":"흑풍도객이 쓰러지자 매화림 너머로 붉은 달이 기울고 첫 새벽빛이 스며들었다.","ui.charSelect.heading":"문파 고르기","ui.charSelect.subheading":"좌우로 넘겨 제자를 고르시오","ui.charSelect.difficulty":"난이도","ui.charSelect.weapon":"무기","ui.charSelect.mastery":"경지","ui.charSelect.startSkill":"시작 무공","ui.charSelect.sectSkill":"문파 절기","ui.charSelect.ultimate":"절초","ui.charSelect.statAttack":"공격력","ui.charSelect.statSurvive":"생존력","ui.charSelect.statMobility":"기동력","ui.charSelect.nextStage":"장 고르기","ui.charSelect.quickPlay":"바로 출전","ui.charSelect.changeStage":"장·난이도","ui.charSelect.lockedBtn":"아직 해금되지 않음","ui.charSelect.unlockDefault":"기본 해금","ui.charSelect.unlockStage":"{stage} 수호 완료 시 해금","ui.charSelect.portraitPlaceholder":"초상 준비 중","ui.stageSelect.heading":"장 고르기","ui.stageSelect.subheading":"붉은 달이 덮친 산문을 향해","ui.stageSelect.mapProgress":"산문 수호 {cleared} / {total}장","ui.mastery.title":"문파 경지","ui.mastery.sub":"삼류에서 현경까지 문파 비전을 깨우시오","ui.mastery.traitsTitle":"경지별 문파 특성","ui.mastery.traitOpen":"열림","ui.mastery.traitLocked":"잠김","ui.result.traitUnlockBanner":"경지 특성 열림 · {name} ({desc})","ui.desktop.menuKeysTitle":"메뉴 조작","ui.desktop.keyNav":"이동 · 선택","ui.desktop.keyConfirm":"확인 · 출전","ui.desktop.keyBack":"뒤로 · 닫기","ui.desktop.keyLevelUp":"레벨업 선택","ui.desktop.keyReroll":"재추첨","ui.desktop.combatKeysTitle":"전투 조작","ui.desktop.keyMove":"이동 (방향키 가능)","ui.desktop.keyDash":"경공 (짧은 무적)","ui.desktop.keyUltimate":"문파 절초","ui.desktop.keyPause":"일시정지","ui.desktop.tipTitle":"오의 각성 비결","ui.desktop.tipBody":"무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","ui.stageSelect.difficultyLabel":"난이도","ui.stageSelect.diff.normal":"보통","ui.stageSelect.diff.master":"고수","ui.stageSelect.diff.lethal":"생사","ui.stageSelect.diffDesc.normal":"표준 혈천교 무리 · 은자 ×1.0","ui.stageSelect.diffDesc.master":"강한 적 · 빠른 몰림 · 은자 ×1.4","ui.stageSelect.diffDesc.lethal":"마두 2페이즈 각성 · 은자 ×2.0","ui.stageSelect.bossLabel":"마두","ui.stageSelect.guardianLabel":"산문 제자","ui.stageSelect.durationLabel":"하룻밤","ui.stageSelect.startRun":"밤을 지키러 가기","ui.stageSelect.stageLockedHint":"이전 장을 먼저 지켜 내야 열린다","ui.stageSelect.preparingHint":"준비 중","ui.hud.pause":"일시정지","ui.hud.kills":"처치","ui.hud.silver":"은자","ui.hud.dash":"경공","ui.hud.ultimate":"절초","ui.hud.ultimateReady":"발동","ui.hud.watch.haesi":"해시","ui.hud.watch.jasi":"자시","ui.hud.watch.chuksi":"축시","ui.hud.watch.insi":"인시","ui.hud.watch.myosi":"묘시","ui.hud.bossPhase2":"분노 각성","ui.hud.bossTag":"마두 출현","ui.hud.eventTag":"수호 사건","ui.hud.event.beacon":"봉화대 지키기","ui.hud.event.ally":"사형제 구하기","ui.hud.event.plaque":"현판 되찾기","ui.hud.event.ward":"결계석 세우기","ui.hud.eventSuccess":"수호 성공!","ui.hud.eventFailed":"수호 실패","ui.hud.weaponsLabel":"무공","ui.hud.passivesLabel":"심법","ui.hud.evolutionAwaken":"오의 각성","ui.levelup.title":"무공 수련","ui.levelup.subtitle":"레벨 {level} 도달","ui.levelup.queueMore":"연속 +{count}","ui.levelup.badgeNew":"새 무공","ui.levelup.badgeNewPassive":"새 심법","ui.levelup.badgeUpgrade":"강화","ui.levelup.badgeEvolve":"오의 가능","ui.levelup.badgeAwaken":"오의 각성","ui.levelup.badgeSect":"문파 절기","ui.levelup.evolvePair":"짝 · {partner}","ui.levelup.reroll":"재추첨","ui.levelup.banish":"제외","ui.levelup.banishActiveHint":"제외할 카드를 누르시오","ui.levelup.banishCardBtn":"제외","ui.levelup.selectHint":"카드를 눌러 바로 선택","ui.pause.title":"잠시 숨 고르기","ui.pause.resume":"이어하기","ui.pause.settings":"설정","ui.pause.abandon":"포기하기","ui.pause.abandonConfirm":"정말 포기할까요?","ui.pause.equippedWeapons":"지닌 무공","ui.pause.equippedPassives":"지닌 심법","ui.pause.emptySlot":"비어 있음","ui.pause.statMight":"내공","ui.pause.statCooldown":"재사용 대기","ui.pause.statArea":"범위","ui.pause.statMove":"이동","ui.pause.statCrit":"치명","ui.pause.statArmor":"방어","ui.result.victoryTitle":"동이 텄다","ui.result.victorySub":"붉은 달이 물러나고 산문의 봉인이 섰다","ui.result.defeatTitle":"혈월에 쓰러짐","ui.result.defeatSub":"거둔 은자는 수련장에 남는다","ui.result.survivalTime":"생존 시간","ui.result.kills":"처치 수","ui.result.silver":"획득 은자","ui.result.levelReached":"도달 레벨","ui.result.damageTableTitle":"무공별 피해","ui.result.damageColSkill":"무공","ui.result.damageColTotal":"총 피해","ui.result.damageColShare":"비중","ui.result.retry":"다시 도전","ui.result.goTraining":"수련장","ui.result.goTitle":"타이틀","ui.result.newUnlockBanner":"새 문파 해금: {names}","ui.result.rankUpBanner":"경지 돌파 · {rank}","ui.result.costumeUnlockBanner":"문파 복장 2번 해금","ui.training.heading":"수련장","ui.training.subheading":"은자로 영구 기량을 쌓으시오","ui.training.refund":"초기화","ui.training.refundConfirm":"전액 돌려받을까요?","ui.training.refundDone":"수련 은자를 전액 돌려받았다","ui.training.invested":"투자 은자","ui.training.buy":"수련","ui.training.needSilver":"은자가 부족하다","ui.training.purchased":"{name} 수련 완료","ui.training.levelProgress":"{cur} / {max}단계","ui.settings.title":"환경 설정","ui.settings.soundSection":"소리","ui.settings.mute":"전체 음소거","ui.settings.sfx":"효과음","ui.settings.bgm":"음악","ui.settings.music":"음악","ui.settings.visualSection":"화면과 손맛","ui.settings.quality":"화질","ui.settings.quality.auto":"자동","ui.settings.quality.low":"낮음","ui.settings.quality.medium":"보통","ui.settings.quality.high":"높음","ui.settings.shake":"화면 흔들림","ui.settings.shake.full":"강함","ui.settings.shake.reduced":"줄임","ui.settings.shake.off":"끔","ui.settings.reduceFlash":"번쩍임 줄이기","ui.settings.vibration":"진동","ui.settings.controlSection":"조작","ui.settings.leftHandMode":"왼손 모드","ui.settings.leftHandDesc":"경공·절초 단추를 왼쪽 아래로 옮긴다","ui.settings.dataSection":"저장 기록","ui.settings.resetSave":"저장 초기화","ui.settings.resetConfirm":"정말 모든 기록을 지울까요?","ui.settings.resetDone":"저장 기록을 초기화했다","ui.settings.recoveredToast":"손상된 저장을 감지해 새 기록으로 안전 복구했다","ui.settings.helpSection":"도움말과 정보","ui.settings.openHelp":"도움말","ui.settings.openCredits":"제작 표시","ui.pwa.installHintPrompt":"홈 화면에 추가하면 전체 화면으로 바로 즐길 수 있다","ui.pwa.installHintManual":"브라우저 메뉴에서 '홈 화면에 추가'하면 앱처럼 바로 열린다","ui.pwa.installNow":"설치","ui.pwa.installedToast":"홈 화면에 추가했다","ui.controls.heading":"조작 표","ui.controls.move":"이동","ui.controls.dash":"경공 회피","ui.controls.dashSub":"빠르게 쓸어넘겨 회피(경공) · PC 마우스 끌기·Space / 모바일 화면 쓸기","ui.controls.ultimate":"절초","ui.controls.cards":"카드 선택","ui.controls.pause":"일시정지","ui.controls.qiChargeLabel":"기 게이지 (기 모으기)","ui.controls.qiChargeDesc":"잠시 멈추거나 적을 베면 기 게이지가 차올라 다음 공격이 강해진다","ui.controls.postDashLabel":"경공 뒤 일격","ui.controls.postDashDesc":"빠르게 쓸어넘겨 경공 회피 직후 첫 타격이 강해진다","ui.controls.openingBar":"이동 WASD·방향키 · 빠르게 쓸기/Space 경공 · 절초 E · 일시정지 Esc/P","ui.swipeGuide.title":"빠르게 쓸어넘겨 회피(경공)","ui.swipeGuide.subKbd":"PC: 마우스로 빠르게 끌기 또는 Space","ui.swipeGuide.subTouch":"모바일: 화면을 빠르게 쓸어 회피","ui.settings.swipeDash":"쓸어넘겨 경공","ui.settings.swipeDashDesc":"화면이나 마우스를 빠르게 쓸어 경공 회피한다","ui.settings.swipeSens":"쓸어넘기기 민감도","ui.settings.swipeSens.low":"낮음","ui.settings.swipeSens.normal":"보통","ui.settings.swipeSens.high":"높음","ui.auth.heading":"들어가기","ui.auth.sub":"기록을 남기고 혈월의 밤으로 들어서시오","ui.auth.googleBtn":"Google 계정으로 로그인","ui.auth.guestBtn":"게스트로 시작","ui.auth.googleSoon":"준비 중입니다","ui.auth.serverLabel":"TEST 서버","ui.auth.testNotice":"시험 운영 중 — 기록이 초기화될 수 있습니다","ui.settings.accountSection":"계정","ui.settings.accountGuest":"게스트","ui.settings.accountLinkSoon":"연결 준비 중 · 기기 저장 사용 중","ui.settings.accountLinkBtn":"Google 연결","ui.tip.dash.kbd":"마우스 쓸기·Space로 빠르게 회피(경공)","ui.tip.dash.touch":"화면을 빠르게 쓸어 회피(경공)","ui.tip.ultimate.kbd":"E 를 눌러 절초","ui.tip.ultimate.touch":"눌러서 절초 발동","ui.charSelect.nextCompanion":"동행 고르기","ui.companion.heading":"동행 고르기","ui.companion.sub":"독행 보상 강화 또는 동행 절기·합격기 선택","ui.companion.noneName":"독행","ui.companion.noneSub":"홀로 가는 길 · 보상과 성장 강화","ui.companion.noneDesc":"혼자 산문을 지키는 대신 은자·경험·절초 충전이 크게 늘어난다.","ui.companion.soloTileTag":"독행 혜택","ui.companion.sharedSkillLabel":"얻는 절기","ui.companion.jointStrikeBadge":"3분마다 합격기","ui.companion.listLabel":"독행 또는 해금된 동행 문파","ui.companion.unlockHint":"다른 장을 지켜 해금한 문파도 동행으로 부를 수 있다","ui.companion.startRun":"출진","ui.companion.alertTag":"동행 합격","ui.companion.alertJoined":"{name} 합류!","ui.result.modeSolo":"독행","ui.result.modeCompanion":"동행","ui.loading.preparing":"산문의 기운을 불러오는 중...","ui.loading.ready":"혈월의 밤이 열린다","ui.stageSelect.finaleBadge":"최종 결전 · 20분 특별전","ui.ending.epilogueTag":"제11장 결말 · 새벽의 종소리","ui.ending.toCredits":"제작 표시 보기","ui.ending.dawnSeal":"혈월의 밤 완결","ui.ending.viewResult":"전투 결과 보기","ui.credits.openSourceTitle":"오픈소스 도구 및 그래픽 파이프라인","ui.credits.fontsTitle":"글꼴 라이선스","ui.credits.engineTitle":"엔진 및 웹 기술","ui.credits.thanksLine":"구파일방의 밤을 끝까지 지켜 주셔서 감사합니다","ui.help.title":"무림 지침서","ui.help.sub":"조작 · 오의 조합표 · 수호 사건 · 제작 표시","ui.help.tabControls":"조작","ui.help.tabEvolutions":"오의 조합","ui.help.tabEvents":"수호 사건","ui.help.tabCredits":"제작 표시","ui.guide.move.pc":"방향키 또는 WASD 로 이동합니다.","ui.guide.move.mobile":"화면 아무 곳이나 눌러 끌면 이동합니다.","ui.guide.autoAttack":"무공은 자동으로 시전됩니다. 이동과 회피에 집중하십시오.","ui.guide.dash":"빠르게 쓸어넘겨 회피(경공)합니다. PC는 마우스로 빠르게 끌기 또는 Space, 모바일은 화면을 빠르게 씁니다.","ui.guide.qiCharge":"전투 중 잠시 멈추거나 적을 베면 기 게이지가 차올라 다음 공격 위력이 높아집니다.","ui.guide.postDash":"경공 회피 직후 이어지는 첫 타격에 강한 일격이 실립니다.","ui.guide.ultimate":"게이지가 가득 차면 E 키 또는 절초 단추로 문파 필살기를 발동합니다.","ui.guide.levelUp":"레벨업 시 무공·심법 3장 중 하나를 고릅니다. 숫자키 1·2·3, R 로 재추첨합니다.","ui.guide.evolution":"무공을 6성까지 올리고 짝 심법을 지니면 오의로 각성합니다.","ui.guide.telegraph":"바닥의 붉은 선은 마두의 위험한 공격 예고입니다. 경공으로 피하십시오.","ui.guide.event.beacon":"봉화대가 무너지지 않게 적을 막아내면 은자와 비급 상자를 얻습니다.","ui.guide.event.ally":"빛나는 원 안에 머물러 다친 사형제를 구출하면 함께 싸워 줍니다.","ui.guide.event.plaque":"현판을 훔쳐 달아나는 도적을 쓰러뜨려 되찾으면 은자가 늘어납니다.","ui.guide.event.ward":"결계석 옆에 머물러 세우면 잠시 무적 보호막이 켜집니다.","ui.nickname.heading":"닉네임 정하기","ui.nickname.sub":"강호 순위와 전투 결과에 표시할 닉네임을 정해 주세요","ui.nickname.label":"닉네임","ui.nickname.placeholder":"2~8자 한글·영문·숫자","ui.nickname.randomBtn":"무작위","ui.nickname.ruleHint":"한글·영문·숫자 2~8자 (공백·특수문자 불가)","ui.nickname.confirmStart":"확인하고 시작","ui.nickname.laterHint":"설정 › 계정에서 언제든 닉네임을 바꿀 수 있습니다","ui.nickname.editLabel":"닉네임 변경","ui.nickname.saveBtn":"변경","ui.nickname.savedDone":'닉네임이 "{name}"(으)로 바뀌었습니다',"ui.nickname.invalidFallback":"올바른 닉네임을 입력해 주세요","ui.nickname.duplicateError":"이미 쓰이고 있는 닉네임입니다","ui.ranking.title":"강호 순위","ui.ranking.scopeLocal":"내 기록","ui.ranking.scopeGlobal":"전체 순위","ui.ranking.tabFastest":"장별 최단 돌파","ui.ranking.tabSurvival":"최고 생존 시간","ui.ranking.tabKills":"최다 처치","ui.ranking.tabSect":"문파별","ui.ranking.globalLockedTitle":"TEST 서버 — 계정 연결 뒤 열립니다","ui.ranking.globalLockedDesc":"지금은 이 기기의 내 기록만 집계됩니다. 계정 연결이 열리면 강호 전체 순위에 도전할 수 있습니다.","ui.ranking.viewMyRecords":"내 기록 보기","ui.ranking.emptyLocal":"아직 남긴 전투 기록이 없습니다. 첫 출정을 마쳐 기록을 세워 보십시오.","ui.ranking.emptyClear":"아직 돌파한 장 기록이 없습니다. 밤을 끝까지 버텨 마두를 꺾어 보십시오.","ui.ranking.startRunBtn":"출정하러 가기","ui.ranking.myPinnedLabel":"내 최고 기록","ui.result.personalBestBanner":"내 최고 기록 갱신!","ui.result.localRankLabel":"내 기록 순위","ui.controls.mute":"전체 음소거","ui.audio.bgmLabel":"배경음악","ui.audio.sfxLabel":"효과음","ui.audio.bgmOnToast":"배경음악 켬","ui.audio.bgmOffToast":"배경음악 끔","ui.audio.sfxOnToast":"효과음 켬","ui.audio.sfxOffToast":"효과음 끔","ui.audio.muteOnToast":"전체 소리 끔 (M)","ui.audio.muteOffToast":"전체 소리 켬 (M)","ui.audio.stateOn":"켬","ui.audio.stateOff":"끔","ui.hud.midBossTag":"소두목 출현","ui.bossIntro.midBossQuote":"앞길을 가로막는 자, 한 걸음도 나아가지 못한다.","ui.hud.nextMidBoss":"다음 소두목 {time}","ui.hud.nextBoss":"다음 보스 {time}","ui.settings.bloodEffect":"피 표현","ui.settings.bloodEffectDesc":"끄면 붉은 피 대신 담백한 먹물 표현으로 바뀝니다","ui.levelup.ownSectBadge":"본문 절기 +50%","ui.levelup.otherSectBadge":"타문 절기","ui.levelup.resonanceLine":"공명: {name}","ui.levelup.chestTitle":"비급 상자","ui.levelup.chestSub":"보물 하나를 골라 무공을 더하십시오","ui.levelup.refreshBtn":"새로고침 남은 횟수 {count}","ui.levelup.orbAvailable":"새로고침 가능","ui.levelup.orbUsed":"사용함","ui.levelup.orbLockedAria":"잠긴 새로고침 칸","ui.levelup.orbLockedHint":"수련장 혜안·업적으로 열 수 있습니다","ui.charSelect.ownSectBonusLine":"본문 절기({skill})는 위력 150% (+50% 추가) · 타문 절기는 위력 100%","ui.codex.sectSkills":"절기","ui.codex.unlockedTag":"해금됨","ui.codex.sectPowerLine":"본문 위력 150% · 타문 위력 100% (합연산)","ui.tip.qiGauge.short":"기 게이지가 가득 차면 다음 공격 위력이 크게 오릅니다","meta.rank.rank1":"삼류","meta.rank.rank2":"이류","meta.rank.rank3":"일류","meta.rank.rank4":"절정","meta.rank.rank5":"초절정","meta.rank.rank6":"화경","meta.rank.rank7":"현경"},so={"ui.game.tagline":"subtitle","ui.common.back":"menu.back","ui.common.confirm":"menu.confirm","ui.common.cancel":"menu.cancel","ui.common.locked":"menu.locked","ui.common.starSuffix":"levelUp.starUnit","ui.title.training":"menu.training","ui.title.settings":"menu.settings","ui.title.silverOwned":"training.silverOwned","ui.charSelect.heading":"menu.selectCharacter","ui.charSelect.difficulty":"charSelect.difficulty","ui.charSelect.startSkill":"charSelect.startSkill","ui.charSelect.sectSkill":"charSelect.sectSkill","ui.charSelect.ultimate":"charSelect.ultimate","ui.stageSelect.heading":"menu.selectStage","ui.stageSelect.diff.normal":"difficulty.normal","ui.stageSelect.diff.master":"difficulty.master","ui.stageSelect.diff.lethal":"difficulty.lethal","ui.stageSelect.diffDesc.normal":"difficulty.normalDesc","ui.stageSelect.diffDesc.master":"difficulty.masterDesc","ui.stageSelect.diffDesc.lethal":"difficulty.lethalDesc","ui.hud.kills":"kills","ui.hud.silver":"gold","ui.hud.dash":"dash","ui.hud.ultimate":"ultimate","ui.hud.watch.haesi":"nightStart","ui.hud.watch.jasi":"nightMid","ui.hud.watch.chuksi":"nightLate","ui.hud.watch.insi":"nightPreDawn","ui.hud.watch.myosi":"nightDawn","ui.hud.bossTag":"bossBanner","ui.hud.event.beacon":"beaconTitle","ui.hud.event.ally":"allyTitle","ui.hud.event.plaque":"plaqueTitle","ui.hud.event.ward":"wardTitle","ui.hud.evolutionAwaken":"evolveBanner","ui.levelup.badgeNew":"newBadge","ui.levelup.badgeAwaken":"evolveBanner","ui.levelup.reroll":"levelUp.reroll","ui.levelup.banish":"levelUp.banish","ui.result.survivalTime":"result.surviveTime","ui.result.kills":"result.kills","ui.result.silver":"result.silverEarned","ui.result.levelReached":"result.levelReached","ui.result.damageTableTitle":"result.damageBreakdown","ui.result.retry":"restart","ui.result.goTraining":"result.toTraining","ui.result.goTitle":"result.toMenu","ui.training.heading":"training.title","ui.training.buy":"training.upgrade","ui.training.needSilver":"training.notEnoughSilver","ui.settings.title":"settings.title","ui.settings.sfx":"settings.sfx","ui.settings.bgm":"settings.bgm","ui.settings.shake":"settings.screenShake","ui.settings.reduceFlash":"settings.reduceFlash","ui.settings.vibration":"settings.vibration"};function no(o){return(e,t)=>{const i=so[e],s=Ai(o&&o[e]||o&&i&&o[i]||ao[e]||e);return t?s.replace(/\{(\w+)\}/g,(a,n)=>{const c=t[n];return c!==void 0?String(c):`{${n}}`}):s}}function oo(o){return o===0?`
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
    `:o===1?`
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
  `}function ua(o,e){const t=[`ending.cut${e}`,`story.ending.cut${e}`,`ui.ending.cut${e}`];e===1&&t.push("story.ch11.outro");for(const i of t){const s=o(i);if(s&&s!==i)return s}return e===1?"혈천교주가 쓰러지자 하늘을 덮던 붉은 달이 산산이 흩어지고, 구파일방 열 산문 위로 찬란한 아침 해가 떠올랐다.":e===2?"폐관에 들었던 장문인과 장로들이 문을 열고 나와, 밤새 산문을 지켜 낸 젊은 제자들 앞에 깊이 고개를 숙였다.":"백 년의 봉인은 다시 굳건히 섰다. 강호의 아침 바람 속에 매화 향기가 고요히 퍼져 나간다."}function As(o){return`
    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${r(o("ui.credits.openSourceTitle"))}</div>
      <div class="u1-credits-item"><strong>pixelfx</strong><span>도트 검기·불꽃·번개 전투 이펙트 시트 생성 (MIT)</span></div>
      <div class="u1-credits-item"><strong>PixelOE</strong><span>외곽선 보존 도트화 변환 파이프라인 (Apache-2.0)</span></div>
      <div class="u1-credits-item"><strong>sprite-gen</strong><span>문파 제자·적·소품 스프라이트 제작 도구</span></div>
      <div class="u1-credits-item"><strong>2dimg2motion</strong><span>원화 기반 걷기·공격 2D 동작 프레임 생성</span></div>
      <div class="u1-credits-item"><strong>sprite-stacking</strong><span>2D 적층 기반 3D 입체 석등·기둥 표현</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${r(o("ui.credits.fontsTitle"))}</div>
      <div class="u1-credits-item"><strong>Pretendard Variable</strong><span>본문·HUD·표 글꼴 · SIL Open Font License 1.1</span></div>
      <div class="u1-credits-item"><strong>Yeon Sung (연성)</strong><span>붓글씨 타이틀·마두 이름 · SIL Open Font License 1.1</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${r(o("ui.credits.engineTitle"))}</div>
      <div class="u1-credits-item"><strong>Three.js · Vite · TypeScript</strong><span>WebGL2 HD-2D 렌더러 및 빌드 (MIT / Apache-2.0)</span></div>
    </div>
  `}function ro(o,e,t,i=!1){const s=[ua(e,1),ua(e,2),ua(e,3)];let a=0,n=i;function c(){if(!n){const l=a===s.length-1,u=s.map((h,v)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${v<a?"done":v===a?"active":""}"></div></div>`).join("");o.innerHTML=`
        <div class="u1-screen u1-story-screen u1-ending-screen">
          <div class="u1-story-stage" data-action="advance">
            <div class="u1-story-kenburns">
              ${oo(a)}
            </div>
            <div class="u1-story-vignette"></div>
          </div>

          <header class="u1-story-top">
            <div class="u1-story-progress">${u}</div>
            <div class="u1-story-top-row">
              <span class="u1-story-chapter-tag">${r(e("ui.ending.epilogueTag"))}</span>
              <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
                ${r(e("ui.story.skip"))}
              </button>
            </div>
          </header>

          <footer class="u1-story-band" data-action="advance">
            <div class="u1-story-band-meta">
              <span class="u1-story-step-num">${a+1} / ${s.length}</span>
              <span class="u1-story-tap-hint">${r(e(l?"ui.ending.toCredits":"ui.story.tapToNext"))}</span>
            </div>
            <p class="u1-story-text">${r(s[a])}</p>
            ${l?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                     <span>${r(e("ui.ending.toCredits"))}</span>
                   </button>`:""}
          </footer>
        </div>
      `;const p=()=>{a<s.length-1?(a+=1,c()):(n=!0,c())};o.querySelector('[data-action="skip"]')?.addEventListener("click",h=>{h.stopPropagation(),n=!0,c()}),o.querySelector('[data-action="next"]')?.addEventListener("click",h=>{h.stopPropagation(),p()}),o.querySelectorAll('[data-action="advance"]').forEach(h=>{h.addEventListener("click",p)});return}o.innerHTML=`
      <div class="u1-screen u1-modern-bg u1-credits-screen">
        <header class="u1-credits-hero">
          <div class="u1-credits-seal">${r(e("ui.ending.dawnSeal"))}</div>
          <h2 class="u1-credits-title">${r(e("ui.game.titleMain"))}</h2>
          <div class="u1-credits-sub">${r(e("ui.game.titleSub"))}</div>
          <p class="u1-credits-lead">${r(e("ui.credits.thanksLine"))}</p>
        </header>

        <div class="u1-scroll-body">
          ${As(e)}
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
    `,o.querySelector('[data-action="result"]')?.addEventListener("click",()=>{t.onGoResult?.()}),o.querySelector('[data-action="title"]')?.addEventListener("click",t.onGoTitle)}c()}const lo={plumSword:{bg1:"#e58aa5",bg2:"#6e2340",kind:"weapon",glyph:'<path d="M5 19L18 6M14 5l5 1-1 5M7 14l3 3"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17.5" cy="15.5" r="1.6" fill="#ffd9e6" stroke="none"/>'},arhatStaff:{bg1:"#e09a42",bg2:"#6b3810",kind:"weapon",glyph:'<path d="M5 19L19 5"/><circle cx="12" cy="12" r="8" stroke-dasharray="10 4"/><circle cx="17.5" cy="6.5" r="2" fill="#fff"/>'},drunkStaff:{bg1:"#7ab356",bg2:"#2d4f1d",kind:"weapon",glyph:'<path d="M4 19L13 5"/><path d="M16 9a2.5 2.5 0 0 1 2 4.2 3.2 3.2 0 1 1-4.2 0A2.5 2.5 0 0 1 16 9Z" fill="rgba(255,255,255,0.22)"/>'},taijiSword:{bg1:"#5982ba",bg2:"#1b2f52",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a3.75 3.75 0 0 1 0 7.5 3.75 3.75 0 0 0 0 7.5"/><circle cx="12" cy="8.2" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="15.8" r="1.2" fill="#1b2f52" stroke="#fff"/>'},goldenNeedle:{bg1:"#c59be8",bg2:"#4d2775",kind:"weapon",glyph:'<path d="M4 18L11 11L9 7L20 5"/><path d="M6 20l4-4M14 14l6-6"/><circle cx="19" cy="6" r="1.5" fill="#ffe899" stroke="none"/>'},swordArray:{bg1:"#2fa89c",bg2:"#0f4742",kind:"weapon",glyph:'<ellipse cx="12" cy="18" rx="8" ry="2.8"/><path d="M9 4v13M15 5v12M7 8h4M13 9h4"/>'},azureWindBlade:{bg1:"#4fd1a5",bg2:"#125943",kind:"weapon",glyph:'<path d="M5 15c2-7 10-10 15-7-4 2-6 6-5 11-4-1-8-2-10-4Z" fill="rgba(255,255,255,0.22)"/><path d="M4 9c3-3 8-4 12-3"/>'},sunPiercer:{bg1:"#e8703c",bg2:"#6e230d",kind:"weapon",glyph:'<circle cx="12" cy="12" r="5" fill="rgba(255,255,255,0.18)"/><path d="M3 12h18M17 8l4 4-4 4"/>'},heartBreakerFist:{bg1:"#bd3333",bg2:"#4d0e12",kind:"weapon",glyph:'<path d="M7 13V8a1.5 1.5 0 0 1 3 0v2M10 10V7a1.5 1.5 0 0 1 3 0v3M13 10V8a1.5 1.5 0 0 1 3 0v5c0 4-2.5 6-5.5 6S6 17 6 13Z" fill="rgba(255,255,255,0.2)"/><path d="M17 5l3-1M18 10l3 1"/>'},lightningSlash:{bg1:"#4dbef0",bg2:"#104970",kind:"weapon",glyph:'<path d="M15 3L6 13h5l-2 8 9-10h-5l2-8Z" fill="rgba(255,255,255,0.24)"/>'},fallingPetals:{bg1:"#f082a8",bg2:"#7a1f45",kind:"sect",glyph:'<circle cx="12" cy="7" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="16.8" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="15" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="9" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="7.2" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="12" r="1.8" fill="#fff" stroke="none"/>'},goldenBell:{bg1:"#e6a53e",bg2:"#70410b",kind:"sect",glyph:'<path d="M7 16c0-5 2-9 5-9s5 4 5 9H7Z" fill="rgba(255,255,255,0.24)"/><path d="M5 16h14M10 19h4M12 5v2"/>'},begging:{bg1:"#72b851",bg2:"#274d18",kind:"sect",glyph:'<path d="M7 11c-2 2-2 8 5 8s7-6 5-8l-2-3H9l-2 3Z" fill="rgba(255,255,255,0.22)"/><path d="M9 6l3 2 3-2"/><circle cx="12" cy="14" r="2"/>'},yinYangField:{bg1:"#5b88c9",bg2:"#1a2e52",kind:"sect",glyph:'<ellipse cx="12" cy="14" rx="8.5" ry="5"/><path d="M12 9c2 1.8-2 8.2 0 10M8 5l2 3M16 5l-2 3"/>'},buddhaLight:{bg1:"#c799f0",bg2:"#4f247a",kind:"sect",glyph:'<path d="M12 5c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10Z" fill="rgba(255,255,255,0.28)"/><path d="M12 15c3-2 7-2 8 1-3 2-6 2-8 1-2 1-5 1-8-1 1-3 5-3 8-1Z" fill="rgba(255,255,255,0.18)"/>'},arrayEye:{bg1:"#2db5a7",bg2:"#0c4743",kind:"sect",glyph:'<path d="M3 12c2.5-4.2 5.8-6 9-6s6.5 1.8 9 6c-2.5 4.2-5.8 6-9 6s-6.5-1.8-9-6Z"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},whirlwind:{bg1:"#44cf9e",bg2:"#10543e",kind:"sect",glyph:'<path d="M4 7h15M6 11h12M8 15h8M10 19h4"/>'},weakpointSight:{bg1:"#e36934",bg2:"#6b200a",kind:"sect",glyph:'<circle cx="12" cy="12" r="7"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="2" fill="#fff" stroke="none"/>'},reverseBlood:{bg1:"#b82828",bg2:"#47090d",kind:"sect",glyph:'<path d="M12 19.5s-7-4.4-7-9.3A4.1 4.1 0 0 1 12 7.5a4.1 4.1 0 0 1 7 2.7c0 4.9-7 9.3-7 9.3Z" fill="rgba(255,255,255,0.22)"/><path d="M8 12h2l1.5-2.5L13 14l1.5-2H16"/>'},cloudDragonStep:{bg1:"#54c2f2",bg2:"#13476b",kind:"sect",glyph:'<path d="M5 17c3 0 4-3 7-3h7l-2 4H6"/><path d="M7 10l4-4 2 2 5-3"/>'},flyingDagger:{bg1:"#6fa6eb",bg2:"#1f3b6e",kind:"weapon",glyph:'<path d="M4 20l5-5M9 15l10-10-4 10-6 0Z" fill="rgba(255,255,255,0.28)"/>'},palmWind:{bg1:"#50b8f0",bg2:"#16446e",kind:"weapon",glyph:'<path d="M6 14v-5M9 13V7M12 13V7M15 14V9"/><path d="M6 14c0 3 2.5 5 5.5 5s5-2 5.5-5"/><path d="M18 8c1.6 2 1.6 6 0 8"/>'},guardAura:{bg1:"#49c79b",bg2:"#124d3b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="8" stroke-dasharray="8 3"/><circle cx="12" cy="12" r="4.5" fill="rgba(255,255,255,0.22)"/>'},swordOrbit:{bg1:"#5ec9f2",bg2:"#16456b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7" stroke-dasharray="5 3"/><path d="M12 3v5M19 15l-4-2M5 15l4-2"/>'},thunderTalisman:{bg1:"#e6c235",bg2:"#63490b",kind:"weapon",glyph:'<rect x="7" y="4" width="10" height="16" rx="2" fill="rgba(255,255,255,0.16)"/><path d="M13 7l-3 5h3l-2 5"/>'},fireBomb:{bg1:"#f26538",bg2:"#6e1c0a",kind:"weapon",glyph:'<circle cx="11" cy="14" r="5.5" fill="rgba(255,255,255,0.24)"/><path d="M14.5 9.5c1-2.5 3-3.5 4.5-3.5"/><circle cx="19" cy="6" r="1.4" fill="#ffe680" stroke="none"/>'},chainDart:{bg1:"#8598b8",bg2:"#29354d",kind:"weapon",glyph:'<path d="M5 18c3-1 5-3 6-6s3-5 6-6"/><path d="M15 5l5 1-3 4-2-5Z" fill="#fff"/><circle cx="6" cy="18" r="2"/>'},frostPalm:{bg1:"#47ccf0",bg2:"#114a6b",kind:"weapon",glyph:'<path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11"/><circle cx="12" cy="12" r="2.2" fill="#fff"/>'},poisonMist:{bg1:"#65c445",bg2:"#1f4f14",kind:"weapon",glyph:'<path d="M7 17h10a3.5 3.5 0 0 0 .5-6.9A4.8 4.8 0 0 0 8.2 9 3.6 3.6 0 0 0 7 17Z" fill="rgba(255,255,255,0.22)"/><circle cx="10.5" cy="13" r="1" fill="#fff" stroke="none"/><circle cx="13.5" cy="13" r="1" fill="#fff" stroke="none"/>'},lionRoar:{bg1:"#e8b941",bg2:"#6b450c",kind:"weapon",glyph:'<circle cx="9" cy="12" r="4" fill="rgba(255,255,255,0.24)"/><path d="M15 8.5c2 2 2 5 0 7M18 6c3 3.5 3 8.5 0 12"/>'},fistGale:{bg1:"#f09446",bg2:"#6e320c",kind:"weapon",glyph:'<rect x="4" y="8" width="9" height="8" rx="3" fill="rgba(255,255,255,0.24)"/><path d="M14 9h6M14 12h7M14 15h5"/>'},afterimage:{bg1:"#9b74e8",bg2:"#371d6e",kind:"weapon",glyph:'<circle cx="8" cy="8" r="2.2" opacity="0.55"/><path d="M5 18c0-3 2-5 4-5" opacity="0.55"/><circle cx="14" cy="8" r="2.4" fill="rgba(255,255,255,0.3)"/><path d="M10 19c0-3.5 2.5-5.5 5-5.5s4 2 4 5.5"/>'},innerPower:{bg1:"#d95773",bg2:"#5c172b",kind:"passive",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><circle cx="12" cy="12" r="8" stroke-dasharray="4 3"/>'},lightStep:{bg1:"#42c4b4",bg2:"#104a46",kind:"passive",glyph:'<path d="M19 5C12 6 7 11 5 19c5-2 10-5 14-14Z" fill="rgba(255,255,255,0.26)"/><path d="M5 19l8-8"/>'},ironShirt:{bg1:"#7d98bd",bg2:"#24354f",kind:"passive",glyph:'<path d="M12 4l7 3v5c0 4.5-3 7.2-7 8.5C8 19.2 5 16.5 5 12V7l7-3Z" fill="rgba(255,255,255,0.22)"/><path d="M12 7v10"/>'},meditation:{bg1:"#3ec77e",bg2:"#0f4d2e",kind:"passive",glyph:'<circle cx="12" cy="7" r="2.2" fill="#fff"/><path d="M6 18c2-2 4-3 6-3s4 1 6 3M8 14c1-2 2.5-3 4-3s3 1 4 3"/>'},absorb:{bg1:"#8e63e8",bg2:"#33196b",kind:"passive",glyph:'<path d="M12 12m-7 0a7 7 0 1 0 14 0a5 5 0 1 0-10 0a3 3 0 1 0 6 0"/>'},swiftBlade:{bg1:"#4fa8f0",bg2:"#153d6e",kind:"passive",glyph:'<path d="M5 18L17 6M7 10L15 18M4 7h5M15 17h5"/>'},heavyBlade:{bg1:"#de8c3e",bg2:"#63340c",kind:"passive",glyph:'<path d="M12 4v16M5 12h14M8 7l4-3 4 3M8 17l4 3 4-3"/>'},chain:{bg1:"#e6ae3c",bg2:"#63430c",kind:"passive",glyph:'<path d="M4 12h16M13 6l6 6-6 6M9 7l5 5-5 5"/>'},longevity:{bg1:"#38bd80",bg2:"#0e4a31",kind:"passive",glyph:'<path d="M8 5h8M8 19h8M9 5c0 4 3 5 3 7s-3 3-3 7M15 5c0 4-3 5-3 7s3 3 3 7"/>'},fate:{bg1:"#b882f0",bg2:"#461e73",kind:"passive",glyph:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z" fill="rgba(255,255,255,0.28)"/>'},plum24:{bg1:"#ff6fa5",bg2:"#7a1743",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" stroke-dasharray="4 2"/><path d="M5 19L19 5M5 5l14 14"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},dharma18:{bg1:"#ffc642",bg2:"#7a3f06",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M6 18L18 6"/>'},drunk8:{bg1:"#ff8a33",bg2:"#6b2508",kind:"evolution",glyph:'<path d="M12 4c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9Z" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="14" r="2.2" fill="#ffe880" stroke="none"/>'},taijiComet:{bg1:"#69a6ff",bg2:"#1a366b",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 7a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 0 0 5"/><path d="M12 2v3M21 12h-3M12 22v-3M3 12h3M18.5 5.5l-2 2M5.5 18.5l2-2"/>'},thousandNeedles:{bg1:"#d99eff",bg2:"#551e85",kind:"evolution",glyph:'<path d="M12 19L5 6M12 19L9 4M12 19l3-15M12 19l7-13M12 19l8-7M12 19L4 12"/>'},bigDipperArray:{bg1:"#3ae3d2",bg2:"#0b4f4d",kind:"evolution",glyph:'<path d="M4 10l4-2 4 2 3 4 4-1 1 4-4 1-1-4"/><circle cx="4" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="8" cy="8" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="15" cy="14" r="1.2" fill="#fff" stroke="none"/><circle cx="19" cy="13" r="1.2" fill="#fff" stroke="none"/><circle cx="20" cy="17" r="1.2" fill="#fff" stroke="none"/>'},greatTyphoon:{bg1:"#42f0be",bg2:"#0d5945",kind:"evolution",glyph:'<path d="M12 4c5 0 8 3 8 7s-4 7-9 7c-4 0-7-2.5-7-6 0-3 2.5-5 6-5 2.5 0 4.5 1.5 4.5 3.5"/>'},nineSunsPierce:{bg1:"#ff7e38",bg2:"#731e08",kind:"evolution",glyph:'<circle cx="12" cy="12" r="4.5" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},sevenInjuriesShatter:{bg1:"#ff3b3b",bg2:"#5e0a0e",kind:"evolution",glyph:'<path d="M12 3l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2 2-5Z" fill="rgba(255,255,255,0.24)"/>'},thunderDragon:{bg1:"#5cd8ff",bg2:"#0e4975",kind:"evolution",glyph:'<path d="M4 16l5-6 3 3 7-8-2 7 3 2-7 6-2-4-7 0Z" fill="rgba(255,255,255,0.26)"/>'},thousandDaggers:{bg1:"#a8ccf5",bg2:"#244573",kind:"evolution",glyph:'<path d="M12 19L5 5M12 19L12 3M12 19l7-14M12 19l9-8M12 19L3 11"/>'},thunderPalm:{bg1:"#4db8ff",bg2:"#113f73",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" fill="rgba(255,255,255,0.16)"/><path d="M13 5l-4 7h4l-2 7 5-8h-4l1-6Z" fill="#fff"/>'},diamondBody:{bg1:"#ffda59",bg2:"#754b08",kind:"evolution",glyph:'<path d="M12 3l8 6-8 12L4 9l8-6Z" fill="rgba(255,255,255,0.28)"/><path d="M4 9h16M12 3v18"/>'},flyingSwordTenK:{bg1:"#54e8ff",bg2:"#114d6e",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19"/>'},nineHeavenThunder:{bg1:"#ffe647",bg2:"#6e5008",kind:"evolution",glyph:'<path d="M9 3L5 12h4l-2 9M17 4l-4 8h4l-2 8"/>'},karmaFire:{bg1:"#ff4921",bg2:"#691206",kind:"evolution",glyph:'<path d="M12 3c4 4 7 7 7 11a7 7 0 0 1-14 0c0-4 3-7 7-11Z" fill="rgba(255,255,255,0.22)"/><path d="M12 9c2 2 3 4 3 6a3 3 0 0 1-6 0c0-2 1-4 3-6Z" fill="#fff"/>'},skyNet:{bg1:"#a6c0e8",bg2:"#233859",kind:"evolution",glyph:'<path d="M4 4l16 16M20 4L4 20M12 3v18M3 12h18"/><circle cx="12" cy="12" r="6" fill="none"/>'},glacierPalm:{bg1:"#70eeff",bg2:"#0f4c6e",kind:"evolution",glyph:'<path d="M12 3l3 6 6-1-4 5 3 6-6-2-2 4-2-4-6 2 3-6-4-5 6 1 3-6Z" fill="rgba(255,255,255,0.26)"/>'},miasmaCloud:{bg1:"#4fd936",bg2:"#174f0e",kind:"evolution",glyph:'<circle cx="9" cy="13" r="4.5" fill="rgba(255,255,255,0.24)"/><circle cx="15" cy="12" r="5" fill="rgba(255,255,255,0.24)"/><circle cx="12" cy="8.5" r="4" fill="rgba(255,255,255,0.28)"/><path d="M9 17v3M15 17v2"/>'},heavenDragonRoar:{bg1:"#ffe059",bg2:"#704908",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="5 2"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2" fill="#fff"/>'},hundredStepFist:{bg1:"#ff8526",bg2:"#6e2806",kind:"evolution",glyph:'<path d="M3 7h15l-3-3M3 12h18l-3-3M3 17h15l-3 3"/>'},splitShadow:{bg1:"#c48cff",bg2:"#421975",kind:"evolution",glyph:'<path d="M12 3v18M4 12h16M6 6l12 12M18 6L6 18"/><circle cx="12" cy="12" r="3" fill="#fff"/>'},petalStorm:{bg1:"#ff6ba8",bg2:"#6b0f37",kind:"ultimate",glyph:'<path d="M4 18c5-2 11-8 16-14"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17" cy="15" r="2.2" fill="#fff" stroke="none"/><circle cx="14" cy="7" r="1.6" fill="#ffd6e8" stroke="none"/><circle cx="7" cy="14" r="1.6" fill="#ffd6e8" stroke="none"/>'},goldenPalm:{bg1:"#ffcc33",bg2:"#6e3a06",kind:"ultimate",glyph:'<path d="M8 12V6M11 11V4.5M14 11V5.5M17 13V8M6 12c0 5 3 8 6.5 8s6-3 6-7.5" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="15" r="2" fill="#fff" stroke="none"/>'},dragonRoarPalm:{bg1:"#ff962e",bg2:"#5e2908",kind:"ultimate",glyph:'<path d="M4 16c3-6 7-8 12-8l4-3-1 6c-3 4-8 6-15 5Z" fill="rgba(255,255,255,0.28)"/><path d="M6 19h12"/>'},wujiVortex:{bg1:"#8abfff",bg2:"#162d5e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c4.5 2 4.5 6.5 0 8.5s-4.5 6.5 0 8.5"/><circle cx="12" cy="8" r="1.5" fill="#fff" stroke="none"/><circle cx="12" cy="16" r="1.5" fill="#fff" stroke="none"/>'},buddhaRadiance:{bg1:"#e0b5ff",bg2:"#4d1b78",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},myriadSwords:{bg1:"#35ebda",bg2:"#094a48",kind:"ultimate",glyph:'<path d="M6 4v12M10 3v15M14 3v15M18 4v12M4 15l8 5 8-5"/>'},windThunderRing:{bg1:"#52f5c4",bg2:"#0c4f3e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8"/><path d="M13 6l-4 6h4l-2 6"/>'},settingSunBeam:{bg1:"#ff6e30",bg2:"#6b1606",kind:"ultimate",glyph:'<circle cx="12" cy="8" r="4.5" fill="rgba(255,255,255,0.28)"/><path d="M4 16h16M7 19h10M12 12v8"/>'},bloodFrenzy:{bg1:"#ff2e2e",bg2:"#54060a",kind:"ultimate",glyph:'<path d="M12 3c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-6 3-8 0 2 1.5 3 2.5 2C11.5 5 11.5 4 12 3Z" fill="rgba(255,255,255,0.3)"/>'},eightDragonFlash:{bg1:"#6ee0ff",bg2:"#0d446e",kind:"ultimate",glyph:'<path d="M4 6l8 3-5 4 10 2-6 5 9-1M16 4l4 4"/>'}},co={bg1:"#6e8cff",bg2:"#1f2d59",kind:"weapon",glyph:'<path d="M12 4l2.4 5.6L20 12l-5.6 2.4L12 20l-2.4-5.6L4 12l5.6-2.4L12 4Z" fill="rgba(255,255,255,0.26)"/>'};function uo(o,e=24){const t=lo[o]??co,i=`sg_${o.replace(/[^a-zA-Z0-9]/g,"")}_${e}`,s=t.kind==="evolution"||t.kind==="ultimate",a=t.kind==="ultimate"?"#ff8578":t.kind==="evolution"?"#ffd978":"rgba(255,255,255,0.28)";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="${i}" cx="32%" cy="24%" r="82%">
        <stop offset="0%" stop-color="${t.bg1}"/>
        <stop offset="100%" stop-color="${t.bg2}"/>
      </radialGradient>
    </defs>
    <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="6.2" fill="url(#${i})" stroke="${a}" stroke-width="${s?1.5:1}"/>
    <g stroke="#ffffff" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
      ${t.glyph}
    </g>
  </svg>`}function xt(o,e=24){const t=Ls(o),i=t?`<img class="u1-skill-icon-img" data-skill-icon-src="${r(t)}" alt="" decoding="async" />`:"";return`
    <span class="u1-skill-icon-slot" data-skill-icon-id="${r(o)}" style="width:${e}px;height:${e}px">
      <span class="u1-skill-icon-svg">${uo(o,e)}</span>
      ${i}
    </span>
  `}function po(o,e){let t=o.querySelector("img.u1-skill-icon-img");t||(t=document.createElement("img"),t.className="u1-skill-icon-img",t.alt="",t.decoding="async",o.appendChild(t)),t.dataset.boundSrc!==e&&(t.dataset.boundSrc=e,t.onload=()=>{t.classList.add("loaded"),o.classList.add("has-real-icon")},t.onerror=()=>{t.remove(),o.classList.remove("has-real-icon")},t.src=e)}function Yt(o){const e=()=>{if(!o.isConnected)return;o.querySelectorAll("[data-skill-icon-id]").forEach(i=>{const s=i.dataset.skillIconId;if(!s)return;const a=Ls(s);a&&po(i,a)})};e(),Zt(e)}class ho{el;t;onClose;openState=!1;activeTab="controls";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="44",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,i="controls"){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeTab=i,this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}renderControlsTab(){const e=this.t;return`
      <div class="u1-help-list">
        ${[{key:"WASD · ↑↓←→",title:"PC 이동",bodyKey:"ui.guide.move.pc"},{key:"드래그",title:"모바일 이동",bodyKey:"ui.guide.move.mobile"},{key:"자동 공격",title:"무공 시전",bodyKey:"ui.guide.autoAttack"},{key:"빠르게 쓸기 · Space",title:"빠르게 쓸어넘겨 회피(경공)",bodyKey:"ui.guide.dash"},{key:"멈춰서 기 모으기",title:"기운 응축",bodyKey:"ui.guide.qiCharge"},{key:"경공 뒤 일격",title:"회피 반격",bodyKey:"ui.guide.postDash"},{key:"E · 절초",title:"문파 필살기",bodyKey:"ui.guide.ultimate"},{key:"1 · 2 · 3 / R",title:"레벨업 선택",bodyKey:"ui.guide.levelUp"},{key:"6성 + 짝 심법",title:"오의 각성",bodyKey:"ui.guide.evolution"},{key:"붉은 예고선",title:"위험 회피",bodyKey:"ui.guide.telegraph"}].map(i=>`
              <div class="u1-help-card">
                <div class="u1-help-card-head">
                  <span class="u1-help-kbd">${r(i.key)}</span>
                  <strong class="u1-help-card-title">${r(i.title)}</strong>
                </div>
                <p class="u1-help-card-body">${r(e(i.bodyKey))}</p>
              </div>
            `).join("")}
      </div>
    `}renderEvolutionsTab(){if(!this.lastData||!this.lastSave)return"";const e=this.lastData.skills,t=new Set(this.lastSave.discoveredEvolutions??[]),i=[];for(const[s,a]of Object.entries(e)){if(a.kind!=="weapon"||!a.evolve?.needs||!a.evolve?.into)continue;const n=e[a.evolve.needs],c=e[a.evolve.into];i.push({wId:s,wName:a.name,wIcon:a.icon||s,pName:n?.name??a.evolve.needs,pIcon:n?.icon||a.evolve.needs,eId:a.evolve.into,eName:c?.name??a.evolve.into,eIcon:c?.icon||a.evolve.into,awakened:t.has(a.evolve.into)})}return`
      <div class="u1-help-intro">${r(this.t("ui.guide.evolution"))}</div>
      <div class="u1-evo-chart-list">
        ${i.map(s=>`
              <div class="u1-evo-chart-row ${s.awakened?"awakened":""}">
                <div class="u1-evo-pair-side">
                  ${xt(s.wIcon,24)}
                  <span>${r(s.wName)}</span>
                  <em class="u1-evo-op">+</em>
                  ${xt(s.pIcon,24)}
                  <span>${r(s.pName)}</span>
                </div>
                <div class="u1-evo-result-side">
                  <em class="u1-evo-arrow">→</em>
                  ${xt(s.eIcon,26)}
                  <strong>${r(s.eName)}</strong>
                </div>
              </div>
            `).join("")}
      </div>
    `}renderEventsTab(){const e=this.t;return`
      <div class="u1-help-list">
        ${[{ico:"beacon",titleKey:"ui.hud.event.beacon",descKey:"ui.guide.event.beacon",reward:"은자 · 비급 상자 보상"},{ico:"ally",titleKey:"ui.hud.event.ally",descKey:"ui.guide.event.ally",reward:"사형 60초 합동 전투"},{ico:"plaque",titleKey:"ui.hud.event.plaque",descKey:"ui.guide.event.plaque",reward:"이번 판 은자 +30%"},{ico:"ward",titleKey:"ui.hud.event.ward",descKey:"ui.guide.event.ward",reward:"12초 무적 결계 발동"}].map(i=>`
              <div class="u1-help-card">
                <div class="u1-help-card-head">
                  <span class="u1-help-ev-ico">${F(i.ico,16)}</span>
                  <strong class="u1-help-card-title">${r(e(i.titleKey))}</strong>
                  <span class="u1-path-pill cleared" style="margin-left:auto">${r(i.reward)}</span>
                </div>
                <p class="u1-help-card-body">${r(e(i.descKey))}</p>
              </div>
            `).join("")}
      </div>
    `}render(){const e=this.t,t=[{id:"controls",label:e("ui.help.tabControls")},{id:"evolutions",label:e("ui.help.tabEvolutions")},{id:"events",label:e("ui.help.tabEvents")},{id:"credits",label:e("ui.help.tabCredits")}],i=this.activeTab==="controls"?this.renderControlsTab():this.activeTab==="evolutions"?this.renderEvolutionsTab():this.activeTab==="events"?this.renderEventsTab():As(e);this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">${r(e("ui.help.title"))}</div>
            <div class="u1-sheet-sub">${r(e("ui.help.sub"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(e("ui.common.close"))}">
            ${F("close",18)}
          </button>
        </div>

        <div class="u1-seg-pill u1-seg-4" role="tablist">
          ${t.map(s=>`
                <button type="button" class="u1-seg-pill-btn ${this.activeTab===s.id?"active":""}" data-help-tab="${s.id}">
                  ${r(s.label)}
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
    `,Yt(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(s=>{s.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-help-tab]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.helpTab;a&&a!==this.activeTab&&(this.activeTab=a,this.render())})})}}const fo=50,go=300;let Oe={reduceMotion:!1,lowSpec:!1,muted:!1,sfxVolume:.8};function mo(o){const e=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;Oe={...Oe,...o,reduceMotion:!!((o.reduceMotion??Oe.reduceMotion)||e)}}function Ba(){return Oe}function xa(o){const e=Math.max(0,Math.min(1,o));return 1-Math.pow(1-e,4)}let wi=null,va=null,ss=!1,ns=0,os=0;function Ia(){if(typeof window>"u")return null;const o=window.AudioContext||window.webkitAudioContext;if(!o)return null;if(!wi)try{wi=new o}catch{return null}return wi.state==="suspended"&&wi.resume().catch(()=>{}),wi}function bo(){ss||typeof fetch!="function"||(ss=!0,fetch("./assets/audio/manifest.json").then(o=>o.ok?o.json():null).then(o=>{const e=o?.sfx?.sfx_ui_confirm;if(!Array.isArray(e)||e.length===0)return null;const t=e.find(i=>i.endsWith(".mp3"))??e[0];return t?fetch(`./assets/audio/sfx/${t}`):null}).then(o=>o&&o.ok?o.arrayBuffer():null).then(o=>{if(!o)return null;const e=Ia();return e?e.decodeAudioData(o):null}).then(o=>{o&&(va=o)}).catch(()=>{}))}function xo(o=performance.now()){if(Oe.muted||Oe.sfxVolume<=.01||o-ns<fo)return;ns=o;const e=Ia();if(!(!e||e.state!=="running"))try{const t=e.currentTime,i=e.createOscillator(),s=e.createGain();i.type="triangle",i.frequency.setValueAtTime(340,t),i.frequency.exponentialRampToValueAtTime(220,t+.022);const a=Math.min(.06,.045*Oe.sfxVolume);s.gain.setValueAtTime(a,t),s.gain.exponentialRampToValueAtTime(8e-4,t+.026),i.connect(s),s.connect(e.destination),i.start(t),i.stop(t+.028)}catch{}}function vo(o=performance.now()){if(Oe.muted||Oe.sfxVolume<=.01||o-os<65)return;os=o,bo();const e=Ia();if(!(!e||e.state!=="running"))try{const t=Math.min(.2,.16*Oe.sfxVolume);if(va){const n=e.createBufferSource(),c=e.createGain();n.buffer=va,c.gain.setValueAtTime(t,e.currentTime),n.connect(c),c.connect(e.destination),n.start(e.currentTime);return}const i=e.currentTime,s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(660,i),s.frequency.exponentialRampToValueAtTime(310,i+.055),a.gain.setValueAtTime(t,i),a.gain.exponentialRampToValueAtTime(8e-4,i+.068),s.connect(a),a.connect(e.destination),s.start(i),s.stop(i+.072)}catch{}}let yo=1;const tt=new Map,Yi=new Map;let Wt=null;function ko(){Wt!==null||tt.size===0||(Wt=window.requestAnimationFrame(Bs))}function Xi(){tt.size===0&&Wt!==null&&(window.cancelAnimationFrame(Wt),Wt=null)}function Bs(o){Wt=null;const e=[];for(const t of tt.values()){const i=o-t.startTime-t.delayMs;if(i<0)continue;const s=t.durationMs<=0?1:Math.min(1,i/t.durationMs);try{t.onStep(s,o)}catch{}s>=1&&e.push(t)}for(const t of e){tt.delete(t.id);try{t.onFinish(!1)}catch{}}tt.size>0&&(Wt=window.requestAnimationFrame(Bs))}function Bi(o){const e=yo++,t={id:e,scope:o.scope,startTime:performance.now(),durationMs:Math.max(0,o.durationMs),delayMs:Math.max(0,o.delayMs??0),onStep:o.onStep,onFinish:o.onFinish??(()=>{})};return tt.set(e,t),ko(),{cancel:()=>{tt.delete(e),Xi()},finishNow:()=>{if(tt.has(e)){tt.delete(e);try{t.onStep(1,performance.now()),t.onFinish(!0)}catch{}Xi()}}}}function Ii(o,e){let t=Yi.get(o);return t||(t=new Set,Yi.set(o,t)),t.add(e),()=>{t?.delete(e)}}function Is(o){for(const e of tt.values())if(e.scope===o)return!0;return!1}function ya(o){const e=[];for(const s of tt.values())s.scope===o&&e.push(s);const t=Yi.get(o),i=e.length>0||!!(t&&t.size>0);for(const s of e){tt.delete(s.id);try{s.onStep(1,performance.now()),s.onFinish(!0)}catch{}}if(t){const s=Array.from(t);t.clear();for(const a of s)try{a()}catch{}}return Xi(),i}function ye(o){for(const[e,t]of tt.entries())t.scope===o&&tt.delete(e);Yi.delete(o),Xi()}function wo(o){Oe.reduceMotion||!o.isConnected||(o.classList.remove("u1-num-pop"),o.offsetWidth,o.classList.add("u1-num-pop"))}function Ke(o){const e=o.el;e.classList.add("u1-tabular-num");const t=Number.isFinite(o.from)?o.from:0,i=Number.isFinite(o.to)?o.to:0,s=o.format??(v=>Math.round(v).toLocaleString("ko-KR")),a=o.scope??"global",n=o.popOnFinish!==!1,c=o.sound??"tickAndConfirm",l=Oe.reduceMotion,u=l?go:Math.max(120,o.durationMs??950),p=l?0:Math.max(0,o.delayMs??0);if(t===i)return e.textContent=s(i),o.onUpdate?.(i,1),o.onComplete?.(),{cancel:()=>{},finishNow:()=>{}};e.textContent=s(t);let h=e.textContent;return Bi({scope:a,durationMs:u,delayMs:p,onStep:(v,x)=>{if(!e.isConnected)return;const b=xa(v),f=v>=1?i:t+(i-t)*b,k=s(f);k!==h&&(h=k,e.textContent=k,v<1&&(c==="tickOnly"||c==="tickAndConfirm")&&xo(x)),o.onUpdate?.(f,v)},onFinish:v=>{e.isConnected&&(e.textContent=s(i),n&&!v&&wo(e)),!v&&(c==="confirmOnly"||c==="tickAndConfirm")&&vo(),o.onComplete?.()}})}function So(o){const{el:e,baseTo:t,finalTo:i,badgeEl:s,format:a}=o,n=o.scope??"result",c=Oe.reduceMotion;if(i<=t)return s&&s.classList.add("shown"),Ke({el:e,from:0,to:i,durationMs:o.baseDurationMs??900,delayMs:o.delayMs??0,format:a,scope:n,sound:"tickAndConfirm",onComplete:o.onComplete});let l=null,u=!1,p=!1;const h=()=>{p||(p=!0,x.cancel(),l?.cancel(),e.isConnected&&(e.textContent=a(i)),s&&s.isConnected&&s.classList.add("shown"),o.onComplete?.())},v=Ii(n,h),x=Ke({el:e,from:0,to:t,durationMs:c?160:o.baseDurationMs??780,delayMs:o.delayMs??0,format:a,scope:n,popOnFinish:!1,sound:"tickOnly",onComplete:()=>{u||p||(o.onBaseReach?.(),s&&s.isConnected&&(s.classList.add("shown"),c||(s.classList.remove("u1-bonus-pop"),s.offsetWidth,s.classList.add("u1-bonus-pop"))),l=Ke({el:e,from:t,to:i,durationMs:c?140:o.bonusDurationMs??500,delayMs:c?0:140,format:a,scope:n,popOnFinish:!0,sound:"tickAndConfirm",onComplete:()=>{p||(p=!0,v(),o.onComplete?.())}}))}});return{cancel:()=>{u=!0,v(),x.cancel(),l?.cancel()},finishNow:h}}function Mo(o,e,t=9,i="result"){if(Oe.reduceMotion||Oe.lowSpec||!e||!o.isConnected)return;const s=o.getBoundingClientRect(),a=e.getBoundingClientRect();if(s.width<=0||a.width<=0)return;const n=document.createElement("div");n.className="u1-fx-layer",n.setAttribute("aria-hidden","true"),o.appendChild(n);const c=a.left-s.left+a.width*.52,l=a.top-s.top+a.height*.48,u=s.width*.5,p=Math.min(s.height*.28,Math.max(80,l-120));for(let v=0;v<t;v+=1){const x=document.createElement("span");x.className="u1-coin-particle";const b=(Math.random()-.5)*140,f=(Math.random()-.5)*44,k=u+b,$=p+f,C=c-k,_=l-$,M=v*58;x.style.left=`${k.toFixed(1)}px`,x.style.top=`${$.toFixed(1)}px`,x.style.setProperty("--coin-dx",`${C.toFixed(1)}px`),x.style.setProperty("--coin-dy",`${_.toFixed(1)}px`),x.style.animationDelay=`${M}ms`,n.appendChild(x)}const h=()=>{n.remove()};Ii(i,h),Bi({scope:i,durationMs:1150+t*58,onStep:()=>{},onFinish:h})}function $o(o,e=18,t="result"){if(Oe.reduceMotion||Oe.lowSpec||!o.isConnected)return;const i=document.createElement("div");i.className="u1-fx-layer",i.setAttribute("aria-hidden","true"),o.appendChild(i);const s=["#f5c66c","#ffe8a3","#e58aa5","#fff4e0","#e04742"];for(let n=0;n<e;n+=1){const c=document.createElement("span");c.className="u1-confetti-piece";const l=6+n/Math.max(1,e-1)*88+(Math.random()-.5)*6,u=(Math.random()-.5)*70,p=Math.round((Math.random()-.5)*540),h=Math.round(Math.random()*480),v=1600+Math.round(Math.random()*700);c.style.left=`${Math.max(2,Math.min(98,l)).toFixed(1)}%`,c.style.background=s[n%s.length],c.style.setProperty("--cf-x",`${u.toFixed(1)}px`),c.style.setProperty("--cf-rot",`${p}deg`),c.style.animationDelay=`${h}ms`,c.style.animationDuration=`${v}ms`,i.appendChild(c)}const a=()=>{i.remove()};Ii(t,a),Bi({scope:t,durationMs:2600,onStep:()=>{},onFinish:a})}const ka=20.5,rs=2*Math.PI*ka,wa=35,Si=2*Math.PI*wa,Sa=9.5,ls=2*Math.PI*Sa,ji=4,cs=3,Eo=10,Gt=64,To={noDash:"경공 금지",no_dash:"경공 금지",threeWeapons:"무공 3칸 제한",three_weapons:"무공 3칸 제한",glassCannon:"배수의 진",glass_cannon:"배수의 진",eliteSwarm:"정예 강습",elite_hunt:"정예 강습",ironNight:"혈월 폭주",blood_moon_surge:"혈월 폭주",no_ult:"절초 봉인"};function ds(){try{const o=new URLSearchParams(window.location.search).get("rule");return o?o.trim():null}catch{return null}}function Lo(o){const e=Os.find(t=>t.id===o);return e?e.title:To[o]??o}class Co{el;t;callbacks;nightEdgeEl;lowHpEdgeEl;xpFillEl;lvTagEl;moonIconEl;clockDigitsEl;nextBossCountdownEl;milestoneEls;dailyRuleBadgeEl;killsValEl;silverValEl;comboWrapEl;comboNumEl;weaponRowEl;passiveRowEl;feetHpEl;feetHpFillEl;feetShieldEl;perfEl;bossBannerEl;bossNameEl;bossPhaseEl;bossHpNumEl;bossFillEl;eventBannerEl;eventIcoEl;eventRingEl;eventTitleEl;eventTimeEl;eventFillEl;eventDirWrapEl;eventDirArrowEl;eventDirDistEl;edgeIndicators=[];dashBtnEl;dashRingEl;dashCdEl;dashChargeEl;ultBtnEl;ultRingEl;ultSubEl;openingCtrlBarEl;swipeGuideEl;companionAlertEl;openingCtrlTimer=null;swipeGuideTimer=null;companionAlertTimer=null;lastWeaponSig="";lastPassiveSig="";lastIsDawn=!1;lastEventType="";lastBossIdShown="";bossVisible=!1;eventVisible=!1;perfVisible=!1;lastKills=0;lastSilver=0;lastKillAtSec=-99;killRingTimes=new Float64Array(Gt);killRingDeltas=new Int32Array(Gt);killRingHead=0;killRingCount=0;maxCombo=0;lastHp=null;damageTaken=0;activeDailyRuleId=null;activeDailyRuleTitle="";gameData=null;cachedStageId="";cachedSchedule=[];setGameData(e){this.gameData=e,this.cachedStageId="",this.cachedSchedule=[]}constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-hud",this.buildDom()}setDailyRule(e){this.activeDailyRuleId=e?.id??null,this.activeDailyRuleTitle=e?.title??"",this.activeDailyRuleTitle?(this.dailyRuleBadgeEl.textContent=this.t("ui.hud.dailyRuleBadge",{title:this.activeDailyRuleTitle}),this.dailyRuleBadgeEl.style.display="inline-flex"):(this.dailyRuleBadgeEl.style.display="none",this.dailyRuleBadgeEl.textContent="")}hasTopBanner(){return this.bossVisible||this.eventVisible}hasPerfChip(){return this.perfVisible}getRunTelemetry(){return{maxCombo:this.maxCombo,damageTaken:Math.round(this.damageTaken)}}resetRunTracking(){this.lastBossIdShown="",this.lastWeaponSig="",this.lastPassiveSig="",this.bossVisible=!1,this.eventVisible=!1,this.perfVisible=!1,this.lastKills=0,this.lastSilver=0,ye("hud-silver"),this.lastKillAtSec=-99,this.killRingHead=0,this.killRingCount=0,this.maxCombo=0,this.lastHp=null,this.damageTaken=0,this.bossBannerEl.style.display="none",this.eventBannerEl.style.display="none",this.comboWrapEl.style.display="none",this.feetHpEl?.classList.remove("low-hp-pulse"),this.ultBtnEl.classList.remove("first-ready-pulse"),this.hideOpeningControlBar(),this.hideSwipeDashGuide(),this.hideCompanionAlert();for(const e of this.edgeIndicators)e.root.style.display="none"}setFirstUltHighlight(e){this.ultBtnEl.classList.toggle("first-ready-pulse",e)}showOpeningControlBar(e=3e3){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl.textContent=this.t("ui.controls.openingBar"),this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlBarEl.style.display="inline-flex",this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.classList.add("fading"),this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlTimer=null},260)},Math.max(400,e-260))}hideOpeningControlBar(){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl&&(this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"))}showSwipeDashGuide(e,t=3e3){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null);const i=this.t("ui.swipeGuide.title"),s=e?this.t("ui.swipeGuide.subKbd"):this.t("ui.swipeGuide.subTouch");this.swipeGuideEl.innerHTML=`
      <div class="u1-swipe-guide-anim" aria-hidden="true">
        <svg viewBox="0 0 96 42" class="u1-swipe-svg">
          <defs>
            <linearGradient id="u1SwipeTrail" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#60e8c0" stop-opacity="0"/>
              <stop offset="55%" stop-color="#60e8c0" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#ffe08a" stop-opacity="0.98"/>
            </linearGradient>
          </defs>
          <path class="u1-swipe-trail" d="M12 24 Q44 12 78 22" fill="none" stroke="url(#u1SwipeTrail)" stroke-width="4" stroke-linecap="round"/>
          <path class="u1-swipe-chev" d="M72 15 L81 22 L72 28" fill="none" stroke="#ffe08a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <g class="u1-swipe-finger">
            <circle cx="22" cy="24" r="8" fill="rgba(96,232,192,0.24)" stroke="#60e8c0" stroke-width="1.6"/>
            <path d="M22 18 C24.6 18 26 20 26 23 L26 32 C26 35 24 37 21.5 37 L18.5 37 C16.5 37 15 35.4 15 33.4 L15 26.5 C15 24.8 16.3 23.8 17.8 24.4 L18.5 24.7 L18.5 21.5 C18.5 19.4 20 18 22 18 Z" fill="#f8fafc" stroke="#0d1324" stroke-width="1.4" stroke-linejoin="round"/>
          </g>
        </svg>
      </div>
      <div class="u1-swipe-guide-copy">
        <div class="u1-swipe-guide-title">${r(i)}</div>
        <div class="u1-swipe-guide-sub">${r(s)}</div>
      </div>
    `,this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.style.display="flex",this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.classList.add("fading"),this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="",this.swipeGuideTimer=null},260)},Math.max(500,t-260))}hideSwipeDashGuide(){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null),this.swipeGuideEl&&(this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="")}showCompanionAlert(e,t,i,s,a,n,c=3400){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null);const l=He(e,s,a,"avatar",i);this.companionAlertEl.style.setProperty("--ally-color",s),this.companionAlertEl.innerHTML=`
      <div class="u1-comp-alert-avatar">${l}</div>
      <div class="u1-comp-alert-copy">
        <div class="u1-comp-alert-tag">${r(this.t("ui.companion.alertTag"))}</div>
        <div class="u1-comp-alert-name">${r(t)} ${r(i)}</div>
        <div class="u1-comp-alert-skill">${r(n)}</div>
      </div>
    `,dt(this.companionAlertEl),this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.style.display="flex",this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.classList.add("leaving"),this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="",this.companionAlertTimer=null},240)},Math.max(800,c-240))}hideCompanionAlert(){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null),this.companionAlertEl&&(this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="")}buildDom(){const e=this.t,t=Array.from({length:ji},(s,a)=>`
      <div class="u1-edge-ind" data-edge-idx="${a}" style="display:none" aria-hidden="true">
        <span class="u1-edge-ind-arrow" data-edge-arrow>${F("arrow",12)}</span>
        <span class="u1-edge-ind-ico" data-edge-ico>${F("skull",13)}</span>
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
              ${F("pause",18)}
            </button>
          </div>

          <div class="u1-hud-clock-float" aria-label="밤 시계">
            <div class="u1-hud-clock-main">
              <span class="u1-clock-moon-icon" data-ref="moonIcon">${F("moon",18)}</span>
              <span class="u1-hud-clock-digits" data-ref="clockDigits">00:00</span>
            </div>
            <div class="u1-clock-next-boss u1-tabular-num" data-ref="nextBossCountdown" style="display:none"></div>
            <div class="u1-clock-dots" aria-hidden="true">
              <span class="u1-clock-milestone" data-ms="0.30" title="3:00 소두목"></span>
              <span class="u1-clock-milestone" data-ms="0.65" title="6:30 소두목"></span>
              <span class="u1-clock-milestone boss" data-ms="0.99" title="10:00 마두"></span>
            </div>
            <div class="u1-daily-rule-pill" data-ref="dailyRuleBadge" style="display:none"></div>
          </div>

          <div class="u1-hud-right-col">
            <div class="u1-float-stat" title="${r(e("ui.hud.kills"))}">
              ${F("skull",14)}
              <span data-ref="kills">0</span>
            </div>
            <div class="u1-float-stat silver" title="${r(e("ui.hud.silver"))}">
              ${F("silver",14)}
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
              <circle class="u1-event-ring-bg" cx="12" cy="12" r="${Sa}"/>
              <circle class="u1-event-ring-fg" data-ref="eventRing" cx="12" cy="12" r="${Sa}"
                stroke-dasharray="${ls.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-event-ico" data-ref="eventIco">${F("beacon",11)}</div>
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
            <span data-ref="eventDirArrow" style="display:inline-flex">${F("arrow",12)}</span>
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

      <!-- U1_17 First-Run 3-Second Animated Swipe-to-Dash Gesture Guide (shown once) -->
      <div class="u1-swipe-guide" data-ref="swipeGuide" style="display:none" role="status" aria-live="polite"></div>

      <!-- U1_15 First-Run 3-Second Keyboard Controls Strip (hidden on touch devices) -->
      <div class="u1-opening-ctrl-bar" data-ref="openingCtrlBar" style="display:none" aria-live="polite"></div>

      <div class="u1-hud-bottom">
        <div class="u1-action-cluster">
          <button type="button" class="u1-glass-orb-btn u1-dash-btn u1-dash-compact" data-action="dash" aria-label="${r(e("ui.hud.dash"))}">
            <svg class="u1-ring-svg" viewBox="0 0 48 48" aria-hidden="true">
              <circle class="u1-ring-track" cx="24" cy="24" r="${ka}"/>
              <circle class="u1-ring-progress" data-ref="dashRing" cx="24" cy="24" r="${ka}"
                stroke-dasharray="${rs.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-orb-inner">
              ${F("dash",16)}
              <span class="u1-orb-label u1-dash-compact-label">${r(e("ui.hud.dash"))}</span>
            </div>
            <div class="u1-orb-cd-mask" data-ref="dashCd" style="display:none"></div>
            <span class="u1-charge-pip" data-ref="dashCharge" style="display:none">1</span>
            <kbd class="u1-key-cap u1-orb-keycap dash-compact" aria-hidden="true">Space</kbd>
          </button>

          <button type="button" class="u1-glass-orb-btn u1-ult-btn" data-action="ultimate" aria-label="${r(e("ui.hud.ultimate"))}">
            <svg class="u1-ring-svg" viewBox="0 0 78 78" aria-hidden="true">
              <circle class="u1-ring-track" cx="39" cy="39" r="${wa}"/>
              <circle class="u1-ring-progress" data-ref="ultRing" cx="39" cy="39" r="${wa}"
                stroke-dasharray="${Si.toFixed(1)}" stroke-dashoffset="${Si.toFixed(1)}"/>
            </svg>
            <div class="u1-orb-inner">
              ${F("ultimate",24)}
              <span class="u1-orb-label">${r(e("ui.hud.ultimate"))}</span>
              <span class="u1-orb-sub" data-ref="ultSub">0%</span>
            </div>
            <kbd class="u1-key-cap u1-orb-keycap ult" aria-hidden="true">E</kbd>
          </button>
        </div>
      </div>
    `,this.nightEdgeEl=this.el.querySelector('[data-ref="nightEdge"]'),this.lowHpEdgeEl=this.el.querySelector('[data-ref="lowHpEdge"]'),this.xpFillEl=this.el.querySelector('[data-ref="xpFill"]'),this.lvTagEl=this.el.querySelector('[data-ref="lvTag"]'),this.moonIconEl=this.el.querySelector('[data-ref="moonIcon"]'),this.clockDigitsEl=this.el.querySelector('[data-ref="clockDigits"]'),this.nextBossCountdownEl=this.el.querySelector('[data-ref="nextBossCountdown"]'),this.milestoneEls=this.el.querySelectorAll(".u1-clock-milestone"),this.dailyRuleBadgeEl=this.el.querySelector('[data-ref="dailyRuleBadge"]'),this.killsValEl=this.el.querySelector('[data-ref="kills"]'),this.silverValEl=this.el.querySelector('[data-ref="silver"]'),this.comboWrapEl=this.el.querySelector('[data-ref="comboWrap"]'),this.comboNumEl=this.el.querySelector('[data-ref="comboNum"]'),this.weaponRowEl=this.el.querySelector('[data-ref="weapons"]'),this.passiveRowEl=this.el.querySelector('[data-ref="passives"]'),this.feetHpEl=this.el.querySelector(".u1-feet-hp"),this.feetHpFillEl=this.el.querySelector('[data-ref="feetHpFill"]'),this.feetShieldEl=this.el.querySelector('[data-ref="feetShield"]'),this.perfEl=this.el.querySelector('[data-ref="perf"]'),this.bossBannerEl=this.el.querySelector('[data-ref="bossBanner"]'),this.bossNameEl=this.el.querySelector('[data-ref="bossName"]'),this.bossPhaseEl=this.el.querySelector('[data-ref="bossPhase"]'),this.bossHpNumEl=this.el.querySelector('[data-ref="bossHpNum"]'),this.bossFillEl=this.el.querySelector('[data-ref="bossFill"]'),this.eventBannerEl=this.el.querySelector('[data-ref="eventBanner"]'),this.eventIcoEl=this.el.querySelector('[data-ref="eventIco"]'),this.eventRingEl=this.el.querySelector('[data-ref="eventRing"]'),this.eventTitleEl=this.el.querySelector('[data-ref="eventTitle"]'),this.eventTimeEl=this.el.querySelector('[data-ref="eventTime"]'),this.eventFillEl=this.el.querySelector('[data-ref="eventFill"]'),this.eventDirWrapEl=this.el.querySelector('[data-ref="eventDirWrap"]'),this.eventDirArrowEl=this.el.querySelector('[data-ref="eventDirArrow"]'),this.eventDirDistEl=this.el.querySelector('[data-ref="eventDirDist"]'),this.edgeIndicators=Array.from(this.el.querySelectorAll("[data-edge-idx]")).map(s=>({root:s,arrow:s.querySelector("[data-edge-arrow]"),ico:s.querySelector("[data-edge-ico]"),dist:s.querySelector("[data-edge-dist]"),lastKind:"elite"})),this.dashBtnEl=this.el.querySelector('[data-action="dash"]'),this.dashRingEl=this.el.querySelector('[data-ref="dashRing"]'),this.dashCdEl=this.el.querySelector('[data-ref="dashCd"]'),this.dashChargeEl=this.el.querySelector('[data-ref="dashCharge"]'),this.ultBtnEl=this.el.querySelector('[data-action="ultimate"]'),this.ultRingEl=this.el.querySelector('[data-ref="ultRing"]'),this.ultSubEl=this.el.querySelector('[data-ref="ultSub"]'),this.openingCtrlBarEl=this.el.querySelector('[data-ref="openingCtrlBar"]'),this.swipeGuideEl=this.el.querySelector('[data-ref="swipeGuide"]'),this.companionAlertEl=this.el.querySelector('[data-ref="companionAlert"]'),this.el.querySelector('[data-action="pause"]').addEventListener("click",()=>this.callbacks.onPause()),this.dashBtnEl.addEventListener("click",()=>this.callbacks.onDash()),this.ultBtnEl.addEventListener("click",()=>this.callbacks.onUltimate())}setLeftHandMode(e){this.el.classList.toggle("left-hand",e)}update(e){const t=Math.max(1,e.stageDurationSec||600),i=Math.max(0,Math.min(1,e.elapsedSec/t));e.stageId&&e.stageId!==this.cachedStageId&&(this.cachedStageId=e.stageId,this.cachedSchedule=Aa(e.stageId,this.gameData?.stages,this.gameData?.enemies),this.milestoneEls.forEach((x,b)=>{const f=this.cachedSchedule[b];f&&(x.dataset.ms=Math.min(.99,f.atSec/t).toFixed(2),x.title=`${Ie(f.atSec)} ${f.name}`)}));const s=Math.max(0,Math.min(100,e.xp/Math.max(1,e.xpToNext)*100));if(this.xpFillEl.style.width=`${s.toFixed(1)}%`,this.lvTagEl.textContent=`${this.t("ui.common.levelPrefix")} ${Math.max(1,Math.floor(e.level))}`,this.clockDigitsEl.textContent=Ie(e.elapsedSec),this.nextBossCountdownEl){const b=!!(e.boss&&e.boss.hp>0)?null:this.cachedSchedule.find(f=>f.atSec>e.elapsedSec+.5);if(b){const f=Math.max(0,Math.ceil(b.atSec-e.elapsedSec)),k=b.kind==="midboss"?this.t("ui.hud.nextMidBoss",{time:Ie(f)}):this.t("ui.hud.nextBoss",{time:Ie(f)});this.nextBossCountdownEl.textContent!==k&&(this.nextBossCountdownEl.textContent=k),this.nextBossCountdownEl.classList.toggle("soon",f<=15),this.nextBossCountdownEl.style.display="inline-flex"}else this.nextBossCountdownEl.style.display="none"}const a=i>=.92;a!==this.lastIsDawn&&(this.lastIsDawn=a,this.moonIconEl.innerHTML=F(a?"sun":"moon",18)),i<.45?(this.moonIconEl.style.color="#ef5a52",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(176, 36, 44, 0.20)"):i<.85?(this.moonIconEl.style.color="#f29563",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(188, 86, 54, 0.14)"):(this.moonIconEl.style.color="#ffd479",this.nightEdgeEl.style.boxShadow="inset 0 0 54px rgba(250, 198, 108, 0.26)"),this.milestoneEls.forEach(x=>{const b=Number(x.dataset.ms??1);x.classList.toggle("passed",i>=b)}),this.killsValEl.textContent=Y(e.kills);const n=Math.max(0,Math.round(e.silver));if(n!==this.lastSilver){const x=this.lastSilver;this.lastSilver=n,n-x>=15?(ye("hud-silver"),Ke({el:this.silverValEl,from:x,to:n,durationMs:380,format:b=>Y(Math.round(b)),scope:"hud-silver",popOnFinish:!0,sound:"none"})):(ye("hud-silver"),this.silverValEl.textContent=Y(n))}const c=e.dailyRuleId||this.activeDailyRuleId||ds();e.dailyRuleTitle&&e.dailyRuleTitle!==this.activeDailyRuleTitle?this.setDailyRule({id:c??"custom",title:e.dailyRuleTitle}):c&&!this.activeDailyRuleTitle&&this.setDailyRule({id:c,title:Lo(c)}),this.updateComboAndTelemetry(e);const l=Math.max(1,e.maxHp),p=Math.max(0,Math.min(l,e.hp))/l*100,h=Math.min(100,Math.max(0,e.shield)/l*100);if(this.feetHpFillEl.style.width=`${p.toFixed(1)}%`,this.feetHpFillEl.classList.toggle("healthy",p>45),h>0){const x=Math.max(0,Math.min(p,100-h));this.feetShieldEl.style.display="block",this.feetShieldEl.style.left=`${x.toFixed(1)}%`,this.feetShieldEl.style.width=`${h.toFixed(1)}%`}else this.feetShieldEl.style.display="none";const v=p>0&&p<30;this.lowHpEdgeEl.classList.toggle("active",v),this.feetHpEl.classList.toggle("low-hp-pulse",v),this.updateWeaponRow(e.weapons),this.updatePassiveRow(e.passives),this.updateBossInPlace(e.boss),this.updateEventInPlace(e.defenseEvent),this.updateOffscreenIndicatorsInPlace(e),this.updateActionButtons(e),e.perf?(this.perfVisible=!0,this.perfEl.style.display="block",this.perfEl.textContent=`FPS ${Math.round(e.perf.fps)} · 적 ${e.perf.enemies} · 투사체 ${e.perf.projectiles} · 구슬 ${e.perf.orbs}`):(this.perfVisible=!1,this.perfEl.style.display="none")}updateComboAndTelemetry(e){this.lastHp!==null&&e.hp<this.lastHp&&(this.damageTaken+=this.lastHp-e.hp),this.lastHp=e.hp;let t=0;if(typeof e.killStreak=="number")t=Math.max(0,Math.floor(e.killStreak));else{const s=e.elapsedSec;if(e.kills<this.lastKills)this.lastKills=e.kills,this.killRingHead=0,this.killRingCount=0,this.lastKillAtSec=-99;else if(e.kills>this.lastKills){const a=e.kills-this.lastKills,n=s-this.lastKillAtSec;if(this.lastKills=e.kills,this.lastKillAtSec=s,!(n>5&&a>80)){const c=(this.killRingHead+this.killRingCount)%Gt;this.killRingCount<Gt?(this.killRingTimes[c]=s,this.killRingDeltas[c]=a,this.killRingCount+=1):(this.killRingTimes[this.killRingHead]=s,this.killRingDeltas[this.killRingHead]=a,this.killRingHead=(this.killRingHead+1)%Gt)}}for(;this.killRingCount>0&&s-this.killRingTimes[this.killRingHead]>cs;)this.killRingHead=(this.killRingHead+1)%Gt,this.killRingCount-=1;if(s-this.lastKillAtSec<=cs)for(let a=0;a<this.killRingCount;a+=1)t+=this.killRingDeltas[(this.killRingHead+a)%Gt]}t>this.maxCombo&&(this.maxCombo=t),t>=Eo&&(t<e.kills||e.elapsedSec<=4)?(this.comboWrapEl.style.display="inline-flex",this.comboNumEl.textContent=Y(t),this.comboWrapEl.classList.toggle("hot",t>=20&&t<45),this.comboWrapEl.classList.toggle("blazing",t>=45)):this.comboWrapEl.style.display="none"}updateWeaponRow(e){const t=e.map(i=>`${i.id}:${i.level}:${i.evolved?1:0}`).join("|");t!==this.lastWeaponSig&&(this.lastWeaponSig=t,this.weaponRowEl.innerHTML=e.slice(0,6).map(i=>{const s=i.evolved?'<span class="u1-mini-dot evolved"></span>':Array.from({length:Math.min(6,i.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${r(i.name||i.id||"")}">
            <div class="u1-mini-circle ${i.evolved?"evolved":""}">${xt(i.icon||i.id,24)}</div>
            <div class="u1-mini-dots">${s}</div>
          </div>
        `}).join(""),Yt(this.weaponRowEl))}updatePassiveRow(e){const t=e.map(i=>`${i.id}:${i.level}`).join("|");t!==this.lastPassiveSig&&(this.lastPassiveSig=t,this.passiveRowEl.innerHTML=e.slice(0,6).map(i=>{const s=Array.from({length:Math.min(5,i.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${r(i.name||i.id||"")}">
            <div class="u1-mini-circle passive">${xt(i.icon||i.id,24)}</div>
            <div class="u1-mini-dots">${s}</div>
          </div>
        `}).join(""),Yt(this.passiveRowEl))}updateBossInPlace(e){if(!e){this.bossVisible&&(this.bossVisible=!1,this.bossBannerEl.style.display="none");return}this.bossVisible||(this.bossVisible=!0,this.bossBannerEl.style.display="block"),e.id!==this.lastBossIdShown&&(this.lastBossIdShown=e.id,this.callbacks.onBossAppear?.(e));const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),i=e.phase===3,s=e.phase===2||!i&&t<=50;this.bossNameEl.textContent=e.name,this.bossPhaseEl.textContent=i?"3단계":s?this.t("ui.hud.bossPhase2Tag"):this.t("ui.hud.bossPhase1Tag"),this.bossPhaseEl.classList.toggle("phase2",s||i),this.bossFillEl.classList.toggle("phase2",s||i),this.bossHpNumEl.textContent=`${Y(e.hp)} / ${Y(e.maxHp)}`,this.bossFillEl.style.width=`${t.toFixed(1)}%`}updateEventInPlace(e){if(!e){this.eventVisible&&(this.eventVisible=!1,this.eventBannerEl.style.display="none");return}this.eventVisible||(this.eventVisible=!0,this.eventBannerEl.style.display="flex");const t=e.type==="beacon"||e.type==="ally"||e.type==="plaque"||e.type==="ward"?e.type:"beacon";t!==this.lastEventType&&(this.lastEventType=t,this.eventIcoEl.innerHTML=F(t,11));const i=e.title||this.t(`ui.hud.event.${e.type}`),s=Math.max(0,Math.min(100,e.progress*100)),a=Math.max(0,Math.min(1,e.remainingSec/Math.max(1,e.durationSec||30)));this.eventRingEl.style.strokeDashoffset=(ls*(1-a)).toFixed(1);let n=`${Math.max(0,Math.ceil(e.remainingSec))}${this.t("ui.common.secUnit")}`;e.status==="success"&&(n=this.t("ui.hud.eventSuccess")),e.status==="failed"&&(n=this.t("ui.hud.eventFailed")),this.eventTitleEl.textContent=i,this.eventTimeEl.textContent=n,this.eventFillEl.style.width=`${s.toFixed(1)}%`,this.eventDirWrapEl.style.display="none",this.eventDirArrowEl.style.transform="",this.eventDirDistEl.textContent=""}updateOffscreenIndicatorsInPlace(e){const t=[];if(Array.isArray(e.offscreenIndicators)){for(const s of e.offscreenIndicators)if(t.push(s),t.length>=ji)break}const i=e.defenseEvent;i&&i.status!=="success"&&i.status!=="failed"&&typeof i.dirX=="number"&&typeof i.dirY=="number"&&(i.distanceMeters===void 0||i.distanceMeters>=2)&&t.length<ji&&!t.some(s=>s.kind==="event")&&t.push({id:`event_${i.type}`,kind:"event",eventType:i.type,dirX:i.dirX,dirY:i.dirY,distanceMeters:i.distanceMeters});for(let s=0;s<ji;s+=1){const a=this.edgeIndicators[s],n=t[s];if(!n){a.root.style.display="none";continue}const c=Math.hypot(n.dirX,n.dirY)||1,l=n.dirX/c,u=n.dirY/c,p=Math.max(7,Math.min(93,50+l*44)),h=Math.max(19,Math.min(81,50+u*34)),v=Math.atan2(u,l)*180/Math.PI+90;a.root.style.display="flex",a.root.style.left=`${p.toFixed(1)}%`,a.root.style.top=`${h.toFixed(1)}%`,a.root.className=`u1-edge-ind kind-${n.kind}`,a.arrow.style.transform=`rotate(${v.toFixed(0)}deg)`,a.dist.textContent=typeof n.distanceMeters=="number"?`${Math.round(n.distanceMeters)}m`:"";const x=n.kind==="chest"?"chest":n.kind==="event"?n.eventType==="ally"||n.eventType==="plaque"||n.eventType==="ward"?n.eventType:"beacon":"skull";a.lastKind!==`${n.kind}:${x}`&&(a.lastKind=`${n.kind}:${x}`,a.ico.innerHTML=F(x,12))}}updateActionButtons(e){const t=this.activeDailyRuleId||e.dailyRuleId||ds(),i=t==="noDash"||t==="no_dash"||e.dash.maxCharges<=0,s=!i&&e.dash.charges>0,a=Math.max(0,e.dash.cooldownRemaining),n=Math.max(.1,e.dash.cooldownMax||4),c=i?0:s?1:Math.max(0,Math.min(1,1-a/n));this.dashRingEl.style.strokeDashoffset=(rs*(1-c)).toFixed(1),this.dashBtnEl.disabled=i||!s&&a>0,this.dashBtnEl.classList.toggle("daily-locked",i),i?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=this.t("ui.hud.dashLocked")):!s&&a>0?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=a.toFixed(1)):this.dashCdEl.style.display="none",!i&&e.dash.maxCharges>1?(this.dashChargeEl.style.display="flex",this.dashChargeEl.textContent=String(e.dash.charges)):this.dashChargeEl.style.display="none";const l=Math.max(0,Math.min(100,e.ultimate.gauge)),u=!!e.ultimate.ready,p=Math.max(0,e.ultimate.cooldownRemaining??0),h=Math.max(1,e.ultimate.cooldownMax??25),v=!u&&(p>0||l>=99);if(p>0&&!u){const x=Math.max(0,Math.min(1,1-p/h));this.ultRingEl.style.strokeDashoffset=(Si*(1-x)).toFixed(1),this.ultSubEl.textContent=`${Math.ceil(p)}${this.t("ui.common.secUnit")}`}else v?(this.ultRingEl.style.strokeDashoffset=(Si*.04).toFixed(1),this.ultSubEl.textContent=this.t("ui.hud.ultimateCooldown")):(this.ultRingEl.style.strokeDashoffset=(Si*(1-l/100)).toFixed(1),this.ultSubEl.textContent=u?this.t("ui.hud.ultimateReady"):`${Math.floor(l)}%`);this.ultBtnEl.disabled=!u,this.ultBtnEl.classList.toggle("ready",u),this.ultBtnEl.classList.toggle("on-cooldown",v)}}class _o{el;t;callbacks;currentOffer=null;characterId="huashan";sectColor="#e58aa5";equippedWeapons=[];equippedPassives=[];skillsData={};banishMode=!1;choosing=!1;rerolling=!1;flipEntrancePending=!1;lockedOrbNotice="";lastSignature="";maxObservedRerolls=1;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-lu-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}isOpen(){return this.currentOffer!==null}triggerRerollWithFlip(){if(!this.currentOffer||this.choosing||this.rerolling||this.currentOffer.rerollsLeft<=0)return!1;if(Ba().reduceMotion)return this.lockedOrbNotice="",this.lastSignature="",this.callbacks.onReroll();this.rerolling=!0,this.lockedOrbNotice="";const t=this.el.querySelectorAll(".u1-lu-vcard");return t.forEach(i=>{i.classList.remove("flip-in"),i.classList.add("flip-out")}),window.setTimeout(()=>{this.rerolling=!1,this.flipEntrancePending=!0,this.lastSignature="",this.callbacks.onReroll()||(this.flipEntrancePending=!1,t.forEach(s=>s.classList.remove("flip-out")))},175),!0}update(e,t,i,s,a,n){if(t&&(this.characterId=t),i&&(this.sectColor=i),s&&(this.equippedWeapons=s),a&&(this.equippedPassives=a),n&&(this.skillsData=n),!e){this.currentOffer!==null&&(ye("levelup"),this.currentOffer=null,this.banishMode=!1,this.choosing=!1,this.rerolling=!1,this.flipEntrancePending=!1,this.lockedOrbNotice="",this.lastSignature="",this.el.style.display="none",this.el.innerHTML="");return}const c=`${this.equippedWeapons.map(p=>`${p.id}${p.evolved?"E":""}`).join(",")}|${this.equippedPassives.map(p=>p.id).join(",")}`,l=`${e.offerId}:${e.newLevel}:${e.queuedCount}:${e.rerollsLeft}:${e.rerollsMax??""}:${e.otherSectOwned??""}:${e.banishesLeft}:${e.choices.map(p=>`${p.id}:${p.nextLevel}:${p.resonanceName??""}`).join(",")}:${this.banishMode?1:0}:${this.lockedOrbNotice}:${c}`;if(l===this.lastSignature)return;this.currentOffer?.offerId!==e.offerId?(this.banishMode=!1,this.choosing=!1,this.rerolling=!1,this.lockedOrbNotice="",this.maxObservedRerolls=Math.max(1,e.rerollsMax??Math.max(1,e.rerollsLeft))):e.rerollsMax&&e.rerollsMax>this.maxObservedRerolls?this.maxObservedRerolls=e.rerollsMax:e.rerollsLeft>this.maxObservedRerolls&&(this.maxObservedRerolls=e.rerollsLeft),this.currentOffer=e,this.lastSignature=l,this.el.style.display="flex",this.renderOffer(e),this.flipEntrancePending=!1}resolveSectSkillMeta(e){const t=this.skillsData[e.skillId];let i=e.sectOwnerId||t?.owner||t?.sect||"";if(!i&&(e.kind==="sect"||t?.kind==="sect")){for(const[l,u]of Object.entries(de))if(u.sectSkill===e.skillId){i=l;break}}if(!(e.kind==="sect"||t?.kind==="sect"||!!e.sectOwnerId)||!i)return null;const a=de[i],n=typeof e.isOwnSectSkill=="boolean"?e.isOwnSectSkill:i===this.characterId,c=typeof e.basePowerPct=="number"?Math.round(e.basePowerPct):n?150:100;return{ownerId:i,sectName:a?.sect??i,sectColor:a?.color??this.sectColor,isOwnSect:n,basePowerPct:c}}renderPowerBreakdownHtml(e,t,i){if(!(!!t||!!(e.powerBreakdown&&e.powerBreakdown.length>0)||typeof e.powerTotalPct=="number"||e.kind==="weapon"||e.kind==="evolution"))return"";const a=[];if(e.powerBreakdown&&e.powerBreakdown.length>0)for(const u of e.powerBreakdown)Number.isFinite(u.pct)&&u.pct!==0&&a.push({label:u.label,pct:Math.round(u.pct)});else{const u=t?t.basePowerPct:Math.round(e.basePowerPct??100);a.push({label:t?.isOwnSect?"본문":"기본",pct:u}),typeof e.trainingBonusPct=="number"&&e.trainingBonusPct>0&&a.push({label:"수련",pct:Math.round(e.trainingBonusPct)}),typeof e.resonanceBonusPct=="number"&&e.resonanceBonusPct>0?a.push({label:"공명",pct:Math.round(e.resonanceBonusPct)}):i&&a.push({label:"공명",pct:10})}const n=a.reduce((u,p)=>u+p.pct,0),c=typeof e.powerTotalPct=="number"?Math.round(e.powerTotalPct):n,l=a.length>1?`<span class="u1-lu-pwr-detail">${a.map((u,p)=>p===0?`${r(u.label)} ${u.pct}%`:`+ ${r(u.label)} ${u.pct}%`).join(" ")}</span>`:"";return`
      <div class="u1-lu-power-box ${t?.isOwnSect?"own":""}">
        <strong class="u1-lu-pwr-total u1-tabular-num">위력 ${c}%</strong>
        ${l}
      </div>
    `}resolveResonanceLabel(e){if(e.resonanceName&&e.resonanceName.trim())return e.resonanceName.trim();const t=this.skillsData[e.skillId];if(!t)return null;const i=new Set([...this.equippedWeapons.map(a=>a.id),...this.equippedPassives.map(a=>a.id)]),s=Array.isArray(t.resonances)?t.resonances:t.resonance&&typeof t.resonance=="object"?[t.resonance]:[];for(const a of s){const n=typeof a.with=="string"?a.with:typeof a.requires=="string"?a.requires:"",c=typeof a.name=="string"?a.name:"";if(c&&(!n||i.has(n)||n===this.characterId))return c}return null}buildPartnerLookup(){const e=new Map,t=new Set(this.equippedPassives.map(s=>s.id)),i=[];for(const s of this.equippedWeapons){if(s.evolved)continue;const a=this.skillsData[s.id],n=a?.evolve?.needs;if(!n)continue;const c=a.evolve?.into?this.skillsData[a.evolve.into]:void 0;if(e.has(n)||e.set(n,{weaponId:s.id,weaponName:s.name||a.name||s.id,evoName:c?.name}),!t.has(n)){const l=this.skillsData[n];i.push({passiveId:n,passiveName:l?.name??n,weaponName:s.name||a.name||s.id})}}return{byPassiveId:e,missingPartners:i}}resolvePassivePartnerMatch(e,t){if(e.kind!=="passive")return null;const i=t.get(e.skillId);if(i)return i;if(e.evolvesWeaponName)return{weaponId:e.evolvesWeaponId??"",weaponName:e.evolvesWeaponName,evoName:e.evolveResultName};const s=this.skillsData[e.skillId];if(Array.isArray(s?.evolvesWith))for(const n of s.evolvesWith){if(typeof n!="string")continue;if(this.equippedWeapons.some(l=>l.id===n&&!l.evolved)){const l=this.skillsData[n],u=l?.evolve?.into?this.skillsData[l.evolve.into]:void 0;return{weaponId:n,weaponName:l?.name??n,evoName:u?.name}}}const a=typeof s?.evolvesWeapon=="string"&&s.evolvesWeapon||typeof s?.evolveWeapon=="string"&&s.evolveWeapon||typeof s?.evolvePartner=="string"&&s.evolvePartner||"";if(a&&this.equippedWeapons.some(c=>c.id===a&&!c.evolved)){const c=this.skillsData[a],l=c?.evolve?.into?this.skillsData[c.evolve.into]:void 0;return{weaponId:a,weaponName:c?.name??a,evoName:l?.name}}return null}renderRerollOrbsHtml(e){const t=this.t,i=Math.max(3,e.rerollCap??3),s=Math.min(i,Math.max(1,e.rerollsMax??this.maxObservedRerolls)),a=Math.max(0,Math.min(s,e.rerollsLeft)),n=[];for(let c=0;c<i;c+=1)c<a?n.push(`<span class="u1-reroll-orb filled" title="${r(t("ui.levelup.orbAvailable"))}" aria-label="${r(t("ui.levelup.orbAvailable"))}"></span>`):c<s?n.push(`<span class="u1-reroll-orb used" title="${r(t("ui.levelup.orbUsed"))}" aria-label="${r(t("ui.levelup.orbUsed"))}"></span>`):n.push(`<button type="button" class="u1-reroll-orb locked" data-action="locked-orb" title="${r(t("ui.levelup.orbLockedHint"))}" aria-label="${r(t("ui.levelup.orbLockedAria"))}">${F("lock",10)}</button>`);return`<div class="u1-reroll-orb-row" aria-label="새로고침 구슬">${n.join("")}</div>`}renderOffer(e){const t=this.t,{byPassiveId:i,missingPartners:s}=this.buildPartnerLookup(),a=this.equippedPassives.length,n=a>=4&&a<6&&s.length>0,c=e.queuedCount>0?`<span class="u1-lu-queue-pill">${r(t("ui.levelup.queueMore",{count:e.queuedCount}))}</span>`:"",l=n?`<div class="u1-lu-slot-warn" role="alert">
           ${r(t("ui.levelup.passiveSlotWarn",{used:a,missing:s.slice(0,2).map(k=>`${k.passiveName}(${k.weaponName})`).join(", ")}))}
         </div>`:"",u=e.choices.map((k,$)=>this.renderCard(k,$,e,i,a,n)).join(""),p=de[this.characterId]??de.huashan,h=He(this.characterId,this.sectColor||p.color,p.secondaryColor,"avatar",p.name),v=e.isChest?t("ui.levelup.chestTitle"):t("ui.levelup.title"),x=e.isChest?t("ui.levelup.chestSub"):t("ui.levelup.subtitle",{level:e.newLevel}),b=this.lockedOrbNotice?`<div class="u1-reroll-locked-toast" role="status" aria-live="polite">${r(this.lockedOrbNotice)}</div>`:"";this.el.innerHTML=`
      <div class="u1-lu-header">
        <div class="u1-lu-title-row">
          <div class="u1-lu-avatar-wrap">${h}</div>
          <div style="text-align:left">
            <div style="display:flex;align-items:center;gap:8px">
              <div class="u1-lu-title">${r(v)}</div>
              ${c}
            </div>
            <div class="u1-lu-sub u1-tabular-num" data-ref="luSub">${r(x)}</div>
          </div>
        </div>
      </div>

      ${l}
      ${this.banishMode?`<div class="u1-lu-banish-banner">${r(t("ui.levelup.banishActiveHint"))}</div>`:""}

      <div class="u1-lu-cards-row ${e.choices.length>=4?"count-4":""}">
        ${u}
      </div>

      <div class="u1-lu-refresh-bar">
        ${this.renderRerollOrbsHtml(e)}
        <div class="u1-lu-utility-row">
          <button type="button" class="u1-btn u1-btn-glass u1-btn-pill u1-lu-refresh-btn ${e.rerollsLeft<=0?"depleted":""}" data-action="reroll" ${e.rerollsLeft<=0?"disabled":""}>
            ${F("reroll",15)}
            <span>${r(t("ui.levelup.refreshBtn",{count:e.rerollsLeft}))}</span>
            <kbd class="u1-key-cap u1-btn-keycap" aria-hidden="true">R</kbd>
          </button>
          <button type="button" class="u1-btn ${this.banishMode?"u1-btn-danger":"u1-btn-glass"} u1-btn-pill" data-action="toggle-banish" ${e.banishesLeft<=0?"disabled":""}>
            ${F("banish",15)}
            <span>${r(t("ui.levelup.banish"))} ${e.banishesLeft}</span>
          </button>
        </div>
        ${b}
      </div>
    `,dt(this.el),Yt(this.el);const f=this.el.querySelector('[data-ref="luSub"]');!e.isChest&&f&&e.newLevel>1&&(ye("levelup"),Ke({el:f,from:Math.max(1,e.newLevel-1),to:e.newLevel,durationMs:360,format:k=>t("ui.levelup.subtitle",{level:Math.max(1,Math.round(k))}),scope:"levelup",popOnFinish:!0,sound:"none"})),this.bindEvents()}renderCard(e,t,i,s,a,n){const c=this.t,l=i.choices.length,u=this.resolvePassivePartnerMatch(e,s),p=u!==null,h=this.resolveSectSkillMeta(e),v=this.resolveResonanceLabel(e);let x="grade-upgrade",b=c("ui.levelup.badgeUpgrade");e.isEvolutionAwaken?(x="grade-evolve",b=c("ui.levelup.badgeAwaken")):p?(x="grade-evolve",b=c("ui.levelup.evoPartnerBadge")):e.canEvolve?(x="grade-evolve",b=c("ui.levelup.badgeEvolve")):h?(x=h.isOwnSect?"grade-own-sect":"grade-other-sect",b=h.isOwnSect?c("ui.levelup.ownSectBadge"):c("ui.levelup.otherSectBadge")):e.kind==="sect"?(x="grade-sect",b=c("ui.levelup.badgeSect")):e.isNew&&(x="grade-new",b=e.kind==="passive"?c("ui.levelup.badgeNewPassive"):c("ui.levelup.badgeNew"));const f=["u1-lu-vcard",x];p&&f.push("is-evo-pair"),h&&f.push(h.isOwnSect?"is-own-sect":"is-other-sect"),this.flipEntrancePending&&f.push("flip-in"),this.banishMode&&e.canBanish!==!1&&f.push("banish-mode");let k="";if(e.maxLevel>0){const D=[];for(let q=1;q<=e.maxLevel;q+=1)q<e.nextLevel?D.push('<span class="u1-lu-sdot filled"></span>'):q===e.nextLevel?D.push('<span class="u1-lu-sdot next"></span>'):D.push('<span class="u1-lu-sdot"></span>');k=`<div class="u1-lu-star-dots" aria-label="${e.nextLevel}${r(c("ui.common.starSuffix"))}">${D.join("")}</div>`}const $=(l-1)/2,C=Math.round(($-t)*110),_=this.flipEntrancePending?t*25:t*55;let M="",A=`animation-delay:${_}ms;--absorb-x:${C}px`;if(h){const D=Math.max(0,i.otherSectOwned??0),q=Math.max(1,i.otherSectMax??2),N=h.isOwnSect?"":`<span class="u1-lu-other-slots">${D}/${q}</span>`;A+=`;--card-sect-color:${r(h.sectColor)};--card-sect-glow:${Jt(h.sectColor,.32)}`,M=`
        <div class="u1-lu-sect-band ${h.isOwnSect?"own":"other"}">
          <span class="u1-lu-sect-crest" aria-hidden="true"></span>
          <span class="u1-lu-sect-owner">${r(h.sectName)}</span>
          ${N}
        </div>
      `}let E="";if(v)E=`<div class="u1-lu-resonance-line">${r(c("ui.levelup.resonanceLine",{name:v}))}</div>`;else if(u){const D=u.evoName?c("ui.levelup.evoPartnerLine",{weapon:u.weaponName,evo:u.evoName}):c("ui.levelup.evoPartnerLineSimple",{weapon:u.weaponName});E=`<div class="u1-lu-partner evo-pair-ribbon">${r(D)}</div>`}else e.canEvolve&&e.evolvePartnerName?E=`<div class="u1-lu-partner">${r(e.evolvePartnerName.split("→")[0]?.trim()||e.evolvePartnerName)}</div>`:e.kind==="passive"&&e.isNew&&a===5&&n&&(E=`<div class="u1-lu-partner last-slot-warn">${r(c("ui.levelup.lastPassiveSlot"))}</div>`);const T=this.renderPowerBreakdownHtml(e,h,v);return`
      <button
        type="button"
        class="${f.join(" ")}"
        style="${A}"
        data-choice-id="${r(e.id)}"
        data-idx="${t}"
      >
        ${M}
        <kbd class="u1-key-cap u1-lu-keycap" aria-hidden="true">${t+1}</kbd>
        <span class="u1-lu-grade-tag">${r(this.banishMode&&e.canBanish!==!1?c("ui.levelup.banishCardBtn"):b)}</span>
        <div class="u1-lu-orb">${xt(e.icon,44)}</div>
        <div class="u1-lu-name">${r(e.name)}</div>
        ${k}
        ${T}
        <div class="u1-lu-desc">${r(Ai(e.deltaText))}</div>
        ${E}
      </button>
    `}bindEvents(){const e=this.el.querySelectorAll("[data-choice-id]");e.forEach(t=>{t.addEventListener("click",()=>{if(this.choosing||this.rerolling)return;const i=t.dataset.choiceId;if(i){if(this.banishMode){this.callbacks.onBanish(i)&&(this.banishMode=!1,this.lastSignature="");return}this.choosing=!0,e.forEach(s=>{s===t?s.classList.add("absorbing"):s.classList.add("dimmed")}),window.setTimeout(()=>{this.choosing=!1,this.callbacks.onChoose(i)},200)}})}),this.el.querySelector('[data-action="reroll"]')?.addEventListener("click",()=>{this.triggerRerollWithFlip()}),this.el.querySelectorAll('[data-action="locked-orb"]').forEach(t=>{t.addEventListener("click",()=>{this.lockedOrbNotice=this.t("ui.levelup.orbLockedHint"),this.currentOffer&&(this.lastSignature="",this.renderOffer(this.currentOffer))})}),this.el.querySelector('[data-action="toggle-banish"]')?.addEventListener("click",()=>{this.choosing||this.rerolling||!this.currentOffer||this.currentOffer.banishesLeft<=0||(this.banishMode=!this.banishMode,this.lastSignature="",this.renderOffer(this.currentOffer))})}}const Ao=`
  <svg class="u1-google-g-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
    <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"/>
    <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"/>
    <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
  </svg>
`;function Bo(){try{const o=new URLSearchParams(window.location.search);return o.get("login")==="1"||o.get("login")==="true"||o.get("login")==="nickname"}catch{return!1}}function Io(){try{return new URLSearchParams(window.location.search).get("login")==="nickname"}catch{return!1}}function Ro(){try{const o=new URLSearchParams(window.location.search);if(o.get("login")==="1"||o.get("login")==="true"||o.get("login")==="nickname")return!1;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen","splash","ranking"];for(const t of e)if(o.has(t))return!0;return!1}catch{return!1}}class Do{el;auth;t;callbacks;openState=!1;step="choose";inlineMsg="";nicknameDraft="";nicknameError="";isComposing=!1;vvHandler=null;constructor(e,t,i){this.auth=e,this.t=t,this.callbacks=i,this.el=document.createElement("div"),this.el.className="u1-login-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",t("ui.auth.heading"))}isOpenModal(){return this.openState}open(e="choose"){this.openState=!0,this.step=e,this.inlineMsg="",this.nicknameError="";const t=this.auth.getSession().displayName;this.nicknameDraft=t&&t.trim()?t.trim():di(),this.el.style.display="flex",this.attachVisualViewport(),this.render()}close(){this.openState&&(this.openState=!1,this.step="choose",this.inlineMsg="",this.nicknameError="",this.detachVisualViewport(),this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"),this.el.style.display="none",this.el.innerHTML="")}attachVisualViewport(){this.detachVisualViewport();const e=window.visualViewport;if(!e)return;const t=()=>{if(!this.openState)return;const i=Math.max(0,window.innerHeight-e.height-e.offsetTop);i>80?(this.el.classList.add("kb-open"),this.el.style.setProperty("--u1-kb-pad",`${Math.round(i+16)}px`)):(this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"))};this.vvHandler=t,e.addEventListener("resize",t),e.addEventListener("scroll",t)}detachVisualViewport(){const e=window.visualViewport;e&&this.vvHandler&&(e.removeEventListener("resize",this.vvHandler),e.removeEventListener("scroll",this.vvHandler)),this.vvHandler=null}render(){this.step==="nickname"?this.renderNicknameStep():this.renderChooseStep()}renderChooseStep(){const e=this.t,i=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel");this.el.innerHTML=`
      <div class="u1-login-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${r(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${r(e("ui.auth.heading"))}</h2>
          <p class="u1-login-sub">${r(e("ui.auth.sub"))}</p>
        </div>

        <div class="u1-login-actions">
          <button type="button" class="u1-google-signin-btn" data-action="google">
            ${Ao}
            <span class="u1-google-signin-label">${r(e("ui.auth.googleBtn"))}</span>
          </button>

          <button type="button" class="u1-btn u1-btn-cta u1-guest-signin-btn" data-action="guest">
            <span>${r(e("ui.auth.guestBtn"))}</span>
          </button>
        </div>

        ${this.inlineMsg?`<div class="u1-login-inline-msg" role="status" aria-live="polite">${r(this.inlineMsg)}</div>`:""}

        <div class="u1-login-server-box" role="note">
          <span class="u1-test-server-badge">${r(i)}</span>
          <p class="u1-login-server-note">${r(e("ui.auth.testNotice"))}</p>
        </div>
      </div>
    `,this.el.querySelector('[data-action="google"]')?.addEventListener("click",()=>{this.auth.signInGoogle().then(s=>{const a=s.message||e("ui.auth.googleSoon");this.inlineMsg=a,this.render(),this.callbacks.onNotice(a)})}),this.el.querySelector('[data-action="guest"]')?.addEventListener("click",()=>{this.step="nickname",this.nicknameError="",this.nicknameDraft.trim()||(this.nicknameDraft=di()),this.render()})}renderNicknameStep(){const e=this.t,i=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel"),s=Ci(this.nicknameDraft);this.el.innerHTML=`
      <div class="u1-login-card u1-nick-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${r(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${r(e("ui.nickname.heading"))}</h2>
          <p class="u1-login-sub">${r(e("ui.nickname.sub"))}</p>
        </div>

        <form class="u1-nick-form" data-ref="nickForm" novalidate>
          <div class="u1-nick-input-row">
            <input
              type="text"
              class="u1-nick-input"
              data-ref="nickInput"
              value="${r(this.nicknameDraft)}"
              placeholder="${r(e("ui.nickname.placeholder"))}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              inputmode="text"
              enterkeyhint="done"
              aria-label="${r(e("ui.nickname.label"))}"
            />
            <button type="button" class="u1-btn u1-btn-glass u1-nick-random-btn" data-action="random-nick">
              <span>${r(e("ui.nickname.randomBtn"))}</span>
            </button>
          </div>

          <div class="u1-nick-meta-row">
            <span class="u1-nick-hint">${r(e("ui.nickname.ruleHint"))}</span>
            <span class="u1-nick-count ${s>gt?"over":""}" data-ref="nickCount">${s} / ${gt}자</span>
          </div>

          <div class="u1-nick-error" data-ref="nickError" role="alert" aria-live="polite" style="display:${this.nicknameError?"block":"none"}">
            ${r(this.nicknameError)}
          </div>

          <div class="u1-nick-btn-row">
            <button type="button" class="u1-btn u1-btn-glass u1-nick-back-btn" data-action="back-choose">
              <span>${r(e("ui.common.back"))}</span>
            </button>
            <button type="submit" class="u1-btn u1-btn-cta u1-nick-confirm-btn" data-action="confirm-nick">
              <span>${r(e("ui.nickname.confirmStart"))}</span>
            </button>
          </div>
        </form>

        <div class="u1-login-server-box" role="note">
          <span class="u1-test-server-badge">${r(i)}</span>
          <p class="u1-login-server-note">${r(e("ui.nickname.laterHint"))}</p>
        </div>
      </div>
    `;const a=this.el.querySelector('[data-ref="nickInput"]'),n=this.el.querySelector('[data-ref="nickCount"]'),c=this.el.querySelector('[data-ref="nickError"]'),l=this.el.querySelector('[data-ref="nickForm"]'),u=this.el.querySelector('[data-action="confirm-nick"]'),p=(h,v)=>{this.nicknameDraft=h;const x=Ci(h);n&&(n.textContent=`${x} / ${gt}자`,n.classList.toggle("over",x>gt)),c&&this.nicknameError&&Rt(h).valid&&(this.nicknameError="",c.textContent="",c.style.display="none")};a&&(a.addEventListener("compositionstart",()=>{this.isComposing=!0}),a.addEventListener("compositionend",()=>{this.isComposing=!1,p(a.value)}),a.addEventListener("input",()=>{p(a.value)}),a.addEventListener("focus",()=>{window.setTimeout(()=>{u?.scrollIntoView({behavior:"smooth",block:"nearest"})},180)})),this.el.querySelector('[data-action="random-nick"]')?.addEventListener("click",()=>{const h=Ms(this.nicknameDraft);this.nicknameDraft=h,this.nicknameError="",a&&(a.value=h,p(h)),c&&(c.textContent="",c.style.display="none")}),this.el.querySelector('[data-action="back-choose"]')?.addEventListener("click",()=>{this.step="choose",this.nicknameError="",this.render()}),l?.addEventListener("submit",h=>{if(h.preventDefault(),this.isComposing)return;const v=a?a.value:this.nicknameDraft,x=Rt(v);if(!x.valid||!x.cleaned){this.nicknameError=x.error||e("ui.nickname.invalidFallback"),c&&(c.textContent=this.nicknameError,c.style.display="block"),a?.focus();return}const b=x.cleaned;this.auth.checkNicknameAvailability(b).then(f=>{if(!f.available){this.nicknameError=f.reason||e("ui.nickname.duplicateError"),c&&(c.textContent=this.nicknameError,c.style.display="block");return}this.auth.signInGuest(b).then(k=>{k.ok&&(this.close(),this.callbacks.onEnteredAsGuest(k.session.displayName))})})})}}class Po{el;t;onClose;openState=!1;activeCharId="huashan";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,i){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeCharId=i||e.selectedCharacterId||"huashan",this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,i=this.t,s=_a(t.meta),a=gi(t.characters),n=a.find(E=>E.id===this.activeCharId)??a[0],c=mt(e,n.id,n),l=e.characterMastery[n.id]??{kills:0,survivalSec:0,runs:0,clears:0,score:0},u=Qt(l.score,t.meta),p=Math.max(0,s.findIndex(E=>E.id===u.id)),h=p<s.length-1?s[p+1]:null,v=i(u.nameKey)||u.fallbackName,x=h?Math.max(0,Math.min(100,Math.round((l.score-u.reqScore)/Math.max(1,h.reqScore-u.reqScore)*100))):100,b=n.color,f=Jt(b,.36),k=hi(b),$=E=>t.skills[E]?.name||fi[E]||E,C=a.map(E=>{const T=e.characterMastery[E.id],D=Qt(T?.score??0,t.meta),q=i(D.nameKey)||D.fallbackName,N=E.id===n.id,w=mt(e,E.id,E);return`
          <button
            type="button"
            class="u1-mastery-sect-chip ${N?"active":""} ${w?"":"locked"}"
            data-mastery-char="${r(E.id)}"
            style="--chip-color:${r(E.color)}"
          >
            <div class="u1-mastery-chip-avatar">${He(E.id,E.color,E.secondaryColor,"avatar",E.name,!w)}</div>
            <div class="u1-mastery-chip-sect">${r(E.sect.replace(/파$|사$/,""))}</div>
            <div class="u1-mastery-chip-rank">${r(q)}</div>
          </button>
        `}).join(""),_=s.map((E,T)=>{const D=i(E.nameKey)||E.fallbackName;return`
          <div class="u1-rank-step ${T<=p?"reached":""} ${T===p?"current":""}">
            <span class="u1-rank-dot"></span>
            <span class="u1-rank-lbl">${r(D)}</span>
          </div>
        `}).join(""),M=s.map((E,T)=>{const D=i(E.nameKey)||E.fallbackName,q=n.masteryTraits?.[E.id],N=T===0,w=T===p,B=T<=p,H=Math.max(0,E.reqScore-l.score),z=Ai(q?.name||(N?`${n.sect} 입문`:`${D} 비전 특성`)),K=Ai(q?.desc||(N?`시작 무공 ${$(n.startSkill)} · 절기 ${$(n.sectSkill)} · 절초 ${$(n.ultimate)}`:"문파 숙련이 쌓이면 고유 효과가 열린다.")),le=E.reqScore<=0?"기본 경지":`필요 숙련 ${Y(E.reqScore)}점`,Re=w?'<span class="u1-path-pill u1-trait-now-pill">현재 위치</span>':B?`<span class="u1-path-pill cleared">${r(i("ui.mastery.traitOpen"))}</span>`:`<span class="u1-path-pill">${r(`${Y(H)}점 남음`)}</span>`;return`
          <div class="u1-trait-card ${B?"unlocked":"locked"} ${w?"current":""}" data-rank-id="${r(E.id)}">
            <div class="u1-trait-head">
              <span class="u1-trait-rank-pill ${B?"unlocked":""} ${w?"current":""}">${T+1}단 · ${r(D)}</span>
              <span class="u1-trait-name">${r(z)}</span>
              ${Re}
            </div>
            <div class="u1-trait-desc">${r(K)}</div>
            <div class="u1-trait-req">${r(le)}</div>
          </div>
        `}).join(""),A=h?`${Y(l.score)} / ${Y(h.reqScore)}점 · ${i(h.nameKey)||h.fallbackName}까지`:`${Y(l.score)}점 · 최고 경지 달성`;this.el.innerHTML=`
      <div
        class="u1-sheet-panel u1-hub-sheet"
        style="--sect-color:${r(b)};--sect-glow:${f};--sect-contrast:${k}"
      >
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">${r(i("ui.mastery.title"))}</div>
            <div class="u1-sheet-sub">${r(i("ui.mastery.sub"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(i("ui.common.close"))}">
            ${F("close",18)}
          </button>
        </div>

        <div class="u1-mastery-strip">${C}</div>

        <div class="u1-sheet-body">
          <section class="u1-mastery-hero-card">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="width:54px;height:54px;flex-shrink:0">
                ${He(n.id,n.color,n.secondaryColor,"avatar",n.name,!c)}
              </div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;gap:7px">
                  <span style="font-size:18px;font-weight:800;color:#fff">${r(n.sect)} ${r(n.name)}</span>
                  <span class="u1-path-pill cleared">${r(v)}</span>
                </div>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px">
                  출전 ${Y(l.runs)}회 · 수호 ${Y(l.clears)}회 · 처치 ${Y(l.kills)} · 누적 ${Ie(l.survivalSec)}
                </div>
              </div>
            </div>

            <div class="u1-rank-ladder">${_}</div>

            <div class="u1-unlock-row" style="margin-top:6px">
              <div class="u1-unlock-row-head">
                <span>${r(A)}</span>
                <span class="u1-unlock-meta">${x}%</span>
              </div>
              <div class="u1-unlock-track">
                <div class="u1-unlock-fill" style="width:${x}%"></div>
              </div>
            </div>
          </section>

          <div class="u1-section-label">${r(i("ui.mastery.traitsTitle"))} (${s.length}단)</div>
          <div class="u1-trait-list">${M}</div>
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(i("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,dt(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(E=>{E.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-mastery-char]").forEach(E=>{E.addEventListener("click",()=>{const T=E.dataset.masteryChar;T&&T!==this.activeCharId&&(this.activeCharId=T,this.render())})})}}const No=4e3;class zo{el;t;callbacks;activeTip=null;leftHandMode=!1;keyboardMode=!0;autoHideTimer=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-coach-layer",this.el.style.display="none"}setLeftHandMode(e){this.leftHandMode=e,this.activeTip&&this.render(this.activeTip)}setKeyboardMode(e){this.keyboardMode!==e&&(this.keyboardMode=e,this.activeTip&&this.render(this.activeTip))}getActiveTip(){return this.activeTip}maybeShow(e,t){return t.dismissedAll||t.seenTips.includes(e)||this.activeTip===e?!1:(this.clearTimer(),this.activeTip=e,this.el.style.display="block",this.render(e),this.autoHideTimer=window.setTimeout(()=>{const i=this.activeTip;this.hide(),i&&this.callbacks.onDismissTip(i)},No),!0)}dismissIfActive(e,t=!1){this.activeTip===e&&(this.hide(),t&&this.callbacks.onDismissTip(e))}hide(){this.clearTimer(),this.activeTip&&(this.activeTip=null,this.el.style.display="none",this.el.innerHTML="")}clearTimer(){this.autoHideTimer!==null&&(window.clearTimeout(this.autoHideTimer),this.autoHideTimer=null)}render(e){const t=this.t,i=this.leftHandMode?"beside-left":"beside-right";let s=this.keyboardMode?t("ui.tip.dash.kbd"):t("ui.tip.dash.touch"),a=`${i} tip-dash`;e==="ultimate"?(s=this.keyboardMode?t("ui.tip.ultimate.kbd"):t("ui.tip.ultimate.touch"),a=`${i} tip-ultimate`):e==="chest"?(s=t("ui.tip.chest.short"),a="pos-bottom-edge tip-chest"):e==="levelUp"?(s=t("ui.tip.levelUp.short"),a="pos-levelup-mini tip-levelUp"):e==="qiGauge"&&(s=t("ui.tip.qiGauge.short"),a="pos-bottom-edge tip-qi"),this.el.innerHTML=`
      <div class="u1-coach-mini ${a}" role="status" aria-live="polite" data-tip-id="${e}">
        <span class="u1-coach-mini-text">${r(s)}</span>
        <button type="button" class="u1-coach-mini-close" data-action="ok" aria-label="${r(t("ui.common.close"))}">✕</button>
      </div>
    `,this.el.querySelector('[data-action="ok"]')?.addEventListener("click",()=>{const n=this.activeTip;this.hide(),n&&this.callbacks.onDismissTip(n)})}}function Rs(o){const t=[{label:o("ui.controls.move"),keys:"WASD · 방향키 / 끌기",wide:!0},{label:o("ui.controls.dash"),keys:"빠르게 쓸기 · Space",wide:!0,sub:o("ui.controls.dashSub")},{label:o("ui.controls.ultimate"),keys:"E"},{label:o("ui.controls.cards"),keys:"1 · 2 · 3"},{label:o("ui.controls.pause"),keys:"Esc / P"},{label:o("ui.controls.mute"),keys:"M"}].map(s=>`
        <div class="u1-ctrl-item ${s.wide?"wide":""}">
          <div class="u1-ctrl-main-row">
            <span class="u1-ctrl-label">${r(s.label)}</span>
            <kbd class="u1-ctrl-kbd">${r(s.keys)}</kbd>
          </div>
          ${s.sub?`<div class="u1-ctrl-sub">${r(s.sub)}</div>`:""}
        </div>
      `).join(""),i=`
    <div class="u1-ctrl-tech-list">
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${r(o("ui.controls.qiChargeLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${r(o("ui.controls.qiChargeDesc"))}</span>
      </div>
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${r(o("ui.controls.postDashLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${r(o("ui.controls.postDashDesc"))}</span>
      </div>
    </div>
  `;return`
    <div class="u1-section-label">${r(o("ui.controls.heading"))}</div>
    <div class="u1-controls-table" role="region" aria-label="${r(o("ui.controls.heading"))}">
      ${t}
    </div>
    ${i}
  `}class Fo{el;t;callbacks;open=!1;confirmAbandon=!1;lastSnap=null;lastSkills=null;lastSettings=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}show(e,t,i){this.lastSnap=e,this.lastSkills=t,i&&(this.lastSettings=i),!this.open&&(this.open=!0,this.confirmAbandon=!1,this.el.style.display="flex",this.render(e,t))}refreshAudio(e){if(this.lastSettings=e,!this.open||!this.lastSnap||!this.lastSkills)return;const t=!e.muted&&e.bgmEnabled!==!1,i=!e.muted&&e.sfxEnabled!==!1,s=this.el.querySelector('[data-action="pause-toggle-bgm"]'),a=this.el.querySelector('[data-action="pause-toggle-sfx"]');s&&(s.classList.toggle("off",!t),s.setAttribute("aria-pressed",String(t)),s.innerHTML=F(t?"musicOn":"musicOff",16)),a&&(a.classList.toggle("off",!i),a.setAttribute("aria-pressed",String(i)),a.innerHTML=F(i?"sfxOn":"sfxOff",16))}hide(){this.open&&(this.open=!1,this.confirmAbandon=!1,this.el.style.display="none",this.el.innerHTML="")}renderEvoGuide(e,t){const i=this.t,s=new Set(e.passives.map(n=>n.id)),a=[];for(const n of e.weapons){if(n.evolved){a.push(`
          <div class="u1-evo-row awakened">
            <span class="u1-evo-pair">${r(n.name)}</span>
            <span class="u1-path-pill cleared">${r(i("ui.pause.evoAwakened"))}</span>
          </div>
        `);continue}const c=t[n.id];if(!c?.evolve)continue;const l=c.evolve.needs,u=c.evolve.into,p=t[l]?.name??l,h=t[u]?.name??u,v=s.has(l);a.push(`
        <div class="u1-evo-row ${v?"ready":""}">
          <span class="u1-evo-pair">${r(n.name)} + ${r(p)} → <strong>${r(h)}</strong></span>
          <span class="u1-path-pill ${v?"cleared":""}">${r(v?i("ui.pause.evoReady"):i("ui.pause.evoMissing",{partner:p}))}</span>
        </div>
      `)}return a.length===0?"":`
      <div class="u1-section-label">${r(i("ui.pause.evoGuideTitle"))}</div>
      <div class="u1-evo-list">${a.join("")}</div>
    `}render(e,t){const i=this.t,s=Math.max(0,Math.round(((e.stats?.might??1)-1)*100));let a="";for(let b=0;b<za;b+=1){const f=e.weapons[b];if(!f)a+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${r(i("ui.pause.emptySlot"))}</div></div>`;else{const k=f.evolved?`${i("ui.levelup.badgeAwaken")}${f.totalDamage?` · ${Vt(f.totalDamage)}`:""}`:`${f.level}${i("ui.common.starSuffix")}${f.totalDamage?` · ${Vt(f.totalDamage)}`:""}`;let $=[];if(f.powerBreakdown&&f.powerBreakdown.length>0)$=f.powerBreakdown.map(M=>({label:M.label,pct:Math.round(M.pct)}));else{const M=typeof f.isOwnSectSkill=="boolean"?f.isOwnSectSkill:!!(f.isSectSkill&&(!f.sectOwnerId||f.sectOwnerId===e.characterId)),A=M?150:100;$.push({label:M?"본문":"기본",pct:A}),s>0&&$.push({label:"수련·내공",pct:s})}const C=typeof f.powerTotalPct=="number"?Math.round(f.powerTotalPct):$.reduce((M,A)=>M+A.pct,0),_=$.length>1?$.map((M,A)=>A===0?`${M.label} ${M.pct}%`:`+ ${M.label} ${M.pct}%`).join(" "):"";a+=`
          <div class="u1-equip-chip">
            <div class="u1-equip-icon">${xt(f.icon,28)}</div>
            <div style="min-width:0;flex:1">
              <div class="u1-equip-name-row">
                <span class="u1-equip-name">${r(f.name)}</span>
                <span class="u1-equip-pwr-total u1-tabular-num">위력 ${C}%</span>
              </div>
              <div class="u1-equip-meta">${r(k)}</div>
              ${_?`<div class="u1-equip-pwr-detail u1-tabular-num">${r(_)}</div>`:""}
            </div>
          </div>
        `}}let n="";for(let b=0;b<Fa;b+=1){const f=e.passives[b];f?n+=`
          <div class="u1-equip-chip">
            <div class="u1-equip-icon passive">${xt(f.icon,28)}</div>
            <div style="min-width:0">
              <div class="u1-equip-name">${r(f.name)}</div>
              <div class="u1-equip-meta">${f.level}${r(i("ui.common.starSuffix"))}${f.summary?` · ${r(f.summary)}`:""}</div>
            </div>
          </div>
        `:n+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${r(i("ui.pause.emptySlot"))}</div></div>`}const c=e.stats,l=`
      <div class="u1-stat-pills">
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statMight"))}</div>
          <div class="u1-stat-pill-v">${Math.round((c?.might??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statCooldown"))}</div>
          <div class="u1-stat-pill-v">${Math.round((c?.cooldown??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statArea"))}</div>
          <div class="u1-stat-pill-v">${Math.round((c?.area??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statMove"))}</div>
          <div class="u1-stat-pill-v">${(c?.moveSpeed??3.2).toFixed(1)}</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statCrit"))}</div>
          <div class="u1-stat-pill-v">${Math.round((c?.critChance??.05)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statArmor"))}</div>
          <div class="u1-stat-pill-v">${Math.round(c?.armor??0)}</div>
        </div>
      </div>
    `,u=de[e.characterId]??de.huashan,p=He(e.characterId,e.sectColor||u.color,u.secondaryColor,"avatar",u.name),h=this.renderEvoGuide(e,t),v=!this.lastSettings?.muted&&this.lastSettings?.bgmEnabled!==!1,x=!this.lastSettings?.muted&&this.lastSettings?.sfxEnabled!==!1;this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <div class="u1-sheet-avatar-wrap">${p}</div>
            <div style="min-width:0">
              <div class="u1-sheet-title">${r(i("ui.pause.title"))}</div>
              <div class="u1-sheet-sub">${Ie(e.elapsedSec)} · ${r(i("ui.common.levelPrefix"))} ${e.level} · ${r(i("ui.hud.kills"))} ${Y(e.kills)}</div>
            </div>
          </div>
          <div class="u1-pause-head-right">
            <div class="u1-quick-audio-row compact" role="group" aria-label="빠른 소리 켬 끔">
              <button
                type="button"
                class="u1-quick-audio-btn ${v?"":"off"}"
                data-action="pause-toggle-bgm"
                aria-pressed="${v}"
                aria-label="${r(`${i("ui.audio.bgmLabel")} ${i(v?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
                title="${r(i("ui.audio.bgmLabel"))}"
              >${F(v?"musicOn":"musicOff",16)}</button>
              <button
                type="button"
                class="u1-quick-audio-btn ${x?"":"off"}"
                data-action="pause-toggle-sfx"
                aria-pressed="${x}"
                aria-label="${r(`${i("ui.audio.sfxLabel")} ${i(x?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
                title="${r(i("ui.audio.sfxLabel"))}"
              >${F(x?"sfxOn":"sfxOff",16)}</button>
            </div>
            <span class="u1-silver-chip">${F("silver",14)} ${Y(e.silver)}</span>
          </div>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-section-label">${r(i("ui.pause.equippedWeapons"))} (${e.weapons.length}/${za})</div>
          <div class="u1-equip-grid">${a}</div>

          <div class="u1-section-label">${r(i("ui.pause.equippedPassives"))} (${e.passives.length}/${Fa})</div>
          <div class="u1-equip-grid">${n}</div>

          ${h}

          ${l}

          ${Rs(i)}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-cta" data-action="resume">
            ${F("play",18)}
            <span>${r(i("ui.pause.resume"))}</span>
          </button>
          <div class="u1-sheet-foot-row">
            <button type="button" class="u1-btn u1-btn-glass" data-action="settings">
              ${F("settings",17)}
              <span>${r(i("ui.pause.settings"))}</span>
            </button>
            <button type="button" class="u1-btn ${this.confirmAbandon?"u1-btn-danger":"u1-btn-glass"}" data-action="abandon">
              <span>${r(this.confirmAbandon?i("ui.pause.abandonConfirm"):i("ui.pause.abandon"))}</span>
            </button>
          </div>
        </div>
      </div>
    `,dt(this.el),Yt(this.el),this.el.querySelector('[data-action="pause-toggle-bgm"]')?.addEventListener("click",()=>this.callbacks.onToggleBgm?.()),this.el.querySelector('[data-action="pause-toggle-sfx"]')?.addEventListener("click",()=>this.callbacks.onToggleSfx?.()),this.el.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.callbacks.onResume()),this.el.querySelector('[data-action="settings"]')?.addEventListener("click",()=>this.callbacks.onOpenSettings()),this.el.querySelector('[data-action="abandon"]')?.addEventListener("click",()=>{this.confirmAbandon?this.callbacks.onAbandon():(this.confirmAbandon=!0,this.render(e,t))})}}const Ds="gupa_pwa_hint_dismissed_v1",qo="구파일방: 혈월의 밤 — 무협 생존 액션",us="구파일방: 혈월의 밤",pa="붉은 달 아래 열 문파의 산문을 지켜 내는 무협 생존 액션. 해가 뜰 때까지만 버텨라.",ps="./assets/pwa/og-image.png";let Kt=null,hs=!1;const Ma=new Set;function Ui(o,e){typeof document>"u"||document.head.querySelector(o)||document.head.appendChild(e())}function Fe(o,e,t){if(typeof document>"u")return;let i=document.head.querySelector(`meta[${o}="${e}"]`);i||(i=document.createElement("meta"),i.setAttribute(o,e),document.head.appendChild(i)),i.content=t}function Ho(){if(typeof document>"u"||hs)return;hs=!0,document.title=qo;const o=document.head.querySelector('link[rel="icon"]');if(o)o.type="image/png",o.sizes.value="32x32",o.href="./assets/pwa/favicon-32.png";else{const e=document.createElement("link");e.rel="icon",e.type="image/png",e.setAttribute("sizes","32x32"),e.href="./assets/pwa/favicon-32.png",document.head.appendChild(e)}Ui('link[rel="icon"][sizes="64x64"]',()=>{const e=document.createElement("link");return e.rel="icon",e.type="image/png",e.setAttribute("sizes","64x64"),e.href="./assets/pwa/favicon-64.png",e}),Fe("name","description",pa),Fe("property","og:type","website"),Fe("property","og:locale","ko_KR"),Fe("property","og:title",us),Fe("property","og:description",pa),Fe("property","og:image",ps),Fe("property","og:image:width","1200"),Fe("property","og:image:height","630"),Fe("name","twitter:card","summary_large_image"),Fe("name","twitter:title",us),Fe("name","twitter:description",pa),Fe("name","twitter:image",ps),Ui('link[rel="manifest"]',()=>{const e=document.createElement("link");return e.rel="manifest",e.href="./manifest.webmanifest",e}),Fe("name","theme-color","#0a0e1b"),Fe("name","apple-mobile-web-app-capable","yes"),Fe("name","apple-mobile-web-app-status-bar-style","black-translucent"),Fe("name","mobile-web-app-capable","yes"),Fe("name","apple-mobile-web-app-title","구파일방"),Ui('link[rel="apple-touch-icon"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-icon",e.href="./assets/pwa/apple-touch-icon.png",e}),Ui('link[rel="apple-touch-startup-image"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-startup-image",e.href="./assets/pwa/splash-portrait.png",e}),window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Kt=e,Ma.forEach(t=>t())}),window.addEventListener("appinstalled",()=>{Kt=null,$a(),Ma.forEach(e=>e())})}function Ps(){if(typeof window>"u")return!1;try{return window.matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches?!0:!!navigator.standalone}catch{return!1}}function Oo(){try{return sessionStorage.getItem(Ds)==="1"}catch{return!1}}function $a(){try{sessionStorage.setItem(Ds,"1")}catch{}}function Ea(){return Kt!==null}async function Ns(){if(!Kt)return"unavailable";try{await Kt.prompt();const o=await Kt.userChoice;return Kt=null,Ma.forEach(e=>e()),o.outcome}catch{return"unavailable"}}function jo(){return typeof document<"u"&&!!document.fullscreenElement}async function Uo(){if(typeof document>"u")return!1;try{if(document.fullscreenElement)return await document.exitFullscreen(),!1;const o=document.documentElement;if(o.requestFullscreen){await o.requestFullscreen();try{const e=screen.orientation;e&&typeof e.lock=="function"&&await e.lock("portrait")}catch{}return!0}}catch{}return!1}const Go=[{id:"fastestClear",labelKey:"ui.ranking.tabFastest"},{id:"bestTime",labelKey:"ui.ranking.tabSurvival"},{id:"mostKills",labelKey:"ui.ranking.tabKills"},{id:"bySect",labelKey:"ui.ranking.tabSect"}];function Vo(o){try{const e=new Date(o),t=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${t}.${i}`}catch{return"--.--"}}function Ko(){try{const o=new URLSearchParams(window.location.search);return o.get("ranking")==="1"||o.get("ranking")==="true"||o.get("ranking")==="global"}catch{return!1}}function Wo(){try{return new URLSearchParams(window.location.search).get("ranking")==="global"?"global":"local"}catch{return"local"}}class Qo{el;t;callbacks;openState=!1;scope="local";category="bestTime";stageFilter="all";sectFilter="all";save=null;data=null;nickname="";authConfig=null;highlightRunId=null;prevBestRank=null;isTabCrossFade=!1;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-rank-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",e("ui.ranking.title")),this.el.addEventListener("click",i=>{i.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t,i,s,a){ye("ranking"),this.openState=!0,this.save=e,this.data=t,this.nickname=i,this.authConfig=s??null,a?.scope&&(this.scope=a.scope),a?.category&&(this.category=a.category),this.highlightRunId=a?.highlightRunId??null,this.prevBestRank=a?.prevBestRank??null,this.isTabCrossFade=!1,this.el.style.display="flex",this.render()}refresh(e,t){this.save=e,this.nickname=t,this.openState&&(this.isTabCrossFade=!1,this.render())}close(){this.openState&&(ye("ranking"),this.openState=!1,this.highlightRunId=null,this.prevBestRank=null,this.isTabCrossFade=!1,this.el.style.display="none",this.el.innerHTML="")}renderMetricPrimary(e){return this.category==="mostKills"?`${Y(e.kills)}명`:Ie(e.elapsedSec)}renderMetricSub(e){const t=at.find(s=>s.id===e.stageId),i=t?`${t.order}장`:e.stageId;return this.category==="mostKills"?`${i} · ${Ie(e.elapsedSec)}`:this.category==="fastestClear"?`${i} 돌파 · ${Y(e.kills)}처치`:`${i}${e.victory?" 돌파":""} · ${Y(e.kills)}처치`}renderRowHtml(e,t,i={}){const s=this.data,a=s?.characters[e.characterId]??de[e.characterId]??de.huashan,n=e.companionId?s?.characters[e.companionId]??de[e.companionId]??null:null,c=e.rank===1?"rank-1":e.rank===2?"rank-2":e.rank===3?"rank-3":"rank-n",l=!i.reduceMotion&&e.rank<=3&&!i.isPinned?"has-medal-sheen":"",u=[!i.isPinned&&!i.reduceMotion?"u1-rank-row-enter":"",i.isNewRise&&!i.reduceMotion?"u1-rank-row-rise":"",i.isPushedDown&&!i.reduceMotion?"u1-rank-row-pushed":"",l].filter(Boolean).join(" "),p=[`--u1-rank-idx:${Math.min(t,12)}`];i.isNewRise&&i.riseFromPx&&p.push(`--u1-rise-from:${Math.round(i.riseFromPx)}px`);const h=i.isPinned?"":`data-rank-num="${e.rank}"`,v=`<div class="u1-rank-badge u1-tabular-num ${c}" ${h}>${e.rank}</div>`,x=He(e.characterId,a.color,a.secondaryColor,"avatar",a.name),b=n?`<span class="u1-rank-tag ally">동행·${r(n.sect)}</span>`:'<span class="u1-rank-tag solo">독행</span>',f=`<span class="u1-rank-tag train">수련 ${e.trainingLevels}단계</span>`,k=Vo(e.timestamp),$=e.versionUnverified?`<span class="u1-rank-ver-tag unverified">${r(e.versionNote||"판본 미확인")}</span>`:e.isLegacyBuild?`<span class="u1-rank-ver-tag legacy">${r(e.versionNote||"이전 판")}</span>`:"",C=e.isLegacyBuild&&!i.isPinned?"is-legacy":"";let _="";if(i.isNewRise){const T=i.rankDelta??0,D=T>0?`▲${T}`:"신규";_=`<span class="u1-rank-delta-chip" role="status">${r(D)}</span>`}const M=this.category==="mostKills"?"kills":"time",A=this.category==="mostKills"?e.kills:e.elapsedSec,E=i.isPinned?"":`data-rank-score="${Math.round(A)}" data-score-type="${M}"`;return`
      <div class="u1-rank-row ${c} ${e.isMe?"is-me":""} ${C} ${i.isPinned?"pinned":""} ${u}" style="${p.join(";")}">
        ${v}
        <div class="u1-rank-avatar" style="--sect-color:${r(a.color)}">${x}</div>
        <div class="u1-rank-main">
          <div class="u1-rank-top-line">
            <div class="u1-rank-name-line">
              <strong class="u1-rank-nick">${r(e.nickname)}</strong>
              <span class="u1-rank-sect">${r(a.sect)}</span>
              ${_}
              ${$}
              ${i.isPinned?'<span class="u1-rank-my-chip">내 최고</span>':""}
            </div>
            <div class="u1-rank-score-val u1-tabular-num" ${E}>${r(this.renderMetricPrimary(e))}</div>
          </div>
          <div class="u1-rank-bottom-line">
            <div class="u1-rank-meta-line">
              ${f}
              ${b}
              <span class="u1-rank-date">${r(k)}</span>
            </div>
            <div class="u1-rank-score-sub">${r(this.renderMetricSub(e))}</div>
          </div>
        </div>
      </div>
    `}render(){if(!this.save||!this.data)return;ye("ranking");const e=this.t,t=Ba(),i=this.authConfig?.serverLabel||e("ui.auth.serverLabel"),s=Go.map(h=>`
        <button
          type="button"
          class="u1-rank-cat-btn ${this.category===h.id?"active":""}"
          data-cat="${h.id}"
        >
          <span>${r(e(h.labelKey))}</span>
        </button>
      `).join("");let a="";if(this.scope==="local")if(this.category==="bySect"){const h=gi(this.data.characters);a=`<div class="u1-rank-filter-bar" role="tablist" aria-label="문파 걸러보기">${[`<button type="button" class="u1-rank-filter-pill ${this.sectFilter==="all"?"active":""}" data-sect-filter="all">전체 문파</button>`,...h.map(x=>`
              <button
                type="button"
                class="u1-rank-filter-pill ${this.sectFilter===x.id?"active":""}"
                data-sect-filter="${r(x.id)}"
              >${r(x.sect)}</button>
            `)].join("")}</div>`}else a=`<div class="u1-rank-filter-bar" role="tablist" aria-label="장 걸러보기">${[`<button type="button" class="u1-rank-filter-pill ${this.stageFilter==="all"?"active":""}" data-stage-filter="all">전체 장</button>`,...at.map(v=>`
              <button
                type="button"
                class="u1-rank-filter-pill ${this.stageFilter===v.id?"active":""}"
                data-stage-filter="${r(v.id)}"
              >${v.order}장</button>
            `)].join("")}</div>`;let n="",c="",l=[];if(this.scope==="global")n=`
        <div class="u1-rank-locked-card" role="status">
          <div class="u1-rank-locked-icon">${F("lock",28)}</div>
          <span class="u1-test-server-badge">${r(i)}</span>
          <h3 class="u1-rank-locked-title">${r(e("ui.ranking.globalLockedTitle"))}</h3>
          <p class="u1-rank-locked-desc">${r(e("ui.ranking.globalLockedDesc"))}</p>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="switch-local">
            <span>${r(e("ui.ranking.viewMyRecords"))}</span>
          </button>
        </div>
      `;else if(l=$i(this.save,this.nickname,{category:this.category,stageId:this.stageFilter,characterId:this.sectFilter}),l.length===0){const h=this.category==="fastestClear"?e("ui.ranking.emptyClear"):e("ui.ranking.emptyLocal");n=`
          <div class="u1-rank-empty">
            <div class="u1-rank-empty-icon">${F("trophy",26)}</div>
            <p class="u1-rank-empty-text">${r(h)}</p>
            ${this.callbacks.onStartPlay?`<button type="button" class="u1-btn u1-btn-cta u1-compact-btn" data-action="start-play">${r(e("ui.ranking.startRunBtn"))}</button>`:""}
          </div>
        `}else{const h=this.highlightRunId?l.findIndex(k=>k.id===this.highlightRunId):-1,v=h>=0?Math.max(0,l.length-1-h):0,x=h>=0?this.prevBestRank&&this.prevBestRank>l[h].rank?this.prevBestRank-l[h].rank:v:0,b=Math.min(260,Math.max(64,v*66));n=`
          <div class="u1-rank-list" role="list">
            ${l.map((k,$)=>this.renderRowHtml(k,$,{isPinned:!1,isNewRise:$===h,isPushedDown:h>=0&&$>h,riseFromPx:b,rankDelta:x,reduceMotion:t.reduceMotion})).join("")}
          </div>
        `;const f=l[0];c=`
          <div class="u1-rank-my-pinned" aria-label="내 최고 기록 고정">
            <div class="u1-rank-pinned-label">${r(e("ui.ranking.myPinnedLabel"))}</div>
            ${this.renderRowHtml(f,0,{isPinned:!0,isNewRise:h===0,rankDelta:h===0?x:0,reduceMotion:t.reduceMotion})}
          </div>
        `}const u=this.isTabCrossFade&&!t.reduceMotion?"u1-rank-crossfade":"";this.el.innerHTML=`
      <div class="u1-sheet-panel u1-rank-panel ${t.reduceMotion?"u1-motion-reduced":""}" data-ref="rankPanel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head u1-rank-head">
          <div class="u1-rank-head-title-wrap">
            <div class="u1-sheet-title">${r(e("ui.ranking.title"))}</div>
            <span class="u1-rank-head-nick">${r(this.nickname)}</span>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(e("ui.common.close"))}">
            ${F("close",18)}
          </button>
        </div>

        <div class="u1-rank-controls">
          <div class="u1-rank-scope-seg" role="tablist" aria-label="순위 범위">
            <button type="button" class="u1-rank-scope-btn ${this.scope==="local"?"active":""}" data-scope="local">
              <span>${r(e("ui.ranking.scopeLocal"))}</span>
            </button>
            <button type="button" class="u1-rank-scope-btn ${this.scope==="global"?"active":""}" data-scope="global">
              ${F("lock",13)}
              <span>${r(e("ui.ranking.scopeGlobal"))}</span>
            </button>
          </div>

          <div class="u1-rank-cat-tabs" role="tablist" aria-label="순위 분류">
            ${s}
          </div>

          ${a}
        </div>

        <div class="u1-sheet-body u1-rank-body ${u}">
          ${n}
        </div>

        ${c}
      </div>
    `,dt(this.el);const p=this.el.querySelector('[data-ref="rankPanel"]');if(this.scope==="local"&&l.length>0){const h=l.length;this.el.querySelectorAll("[data-rank-num]").forEach((b,f)=>{const k=Number(b.dataset.rankNum||"1"),$=Math.max(k+3,Math.min(h+2,k+6));Ke({el:b,from:$,to:k,durationMs:500,delayMs:Math.min(f,10)*40,format:C=>String(Math.max(1,Math.round(C))),scope:"ranking",popOnFinish:k<=3,sound:f===0?"confirmOnly":"none"})}),this.el.querySelectorAll("[data-rank-score]").forEach((b,f)=>{const k=Number(b.dataset.rankScore||"0"),$=b.dataset.scoreType||"time";k>0&&Ke({el:b,from:0,to:k,durationMs:500,delayMs:Math.min(f,10)*40,format:C=>$==="kills"?`${Y(Math.round(C))}명`:Ie(C),scope:"ranking",popOnFinish:f===0,sound:f===0?"tickAndConfirm":"none"})})}p&&(Ii("ranking",()=>{p.classList.add("u1-motion-skipped")}),p.addEventListener("pointerdown",h=>{if(!Is("ranking"))return;const v=h.target;ya("ranking"),(!v||!v.closest("button"))&&h.stopPropagation()},{capture:!0})),this.el.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.callbacks.onClose()),this.el.querySelector('[data-action="switch-local"]')?.addEventListener("click",()=>{this.scope="local",this.isTabCrossFade=!0,this.render()}),this.el.querySelector('[data-action="start-play"]')?.addEventListener("click",()=>{this.callbacks.onClose(),this.callbacks.onStartPlay?.()}),this.el.querySelectorAll("[data-scope]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.scope;v&&v!==this.scope&&(this.scope=v,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-cat]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.cat;v&&v!==this.category&&(this.category=v,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-stage-filter]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.stageFilter||"all";v!==this.stageFilter&&(this.stageFilter=v,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-sect-filter]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.sectFilter||"all";v!==this.sectFilter&&(this.sectFilter=v,this.isTabCrossFade=!0,this.render())})})}}class Yo{el;t;callbacks;isOpen=!1;activeTab="history";codexCat="weapons";achieveCat="all";lastSave=null;lastData=null;achievements=An();constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="41",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.callbacks.onClose()})}open(e,t,i="history"){this.isOpen=!0,this.activeTab=i,this.lastSave=e,this.lastData=t,this.el.style.display="flex",this.render(),this.achievements.length===0&&Ja().then(s=>{this.achievements=s,this.isOpen&&this.activeTab==="achievements"&&this.render()})}isOpenModal(){return this.isOpen}close(){this.isOpen&&(this.isOpen=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,i=this.t,s=[["history",i("ui.records.tabHistory")],["codex",i("ui.records.tabCodex")],["achievements",i("ui.records.tabAchieve")],["daily",i("ui.records.tabDaily")]].map(([n,c])=>`<button type="button" class="u1-seg-pill-btn ${this.activeTab===n?"active":""}" data-hub-tab="${n}">${r(c)}</button>`).join("");let a="";this.activeTab==="history"?a=this.renderHistoryBody(e,t):this.activeTab==="codex"?a=this.renderCodexBody(e,t):this.activeTab==="achievements"?a=this.renderAchievementsBody(e,t):a=this.renderDailyBody(e,t),this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${r(i("ui.records.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(i("ui.common.close"))}">
            ${F("close",18)}
          </button>
        </div>

        <div class="u1-seg-pill u1-seg-4" style="margin:0 16px 10px">${s}</div>

        <div class="u1-sheet-body">${a}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(i("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,dt(this.el),Yt(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(n=>{n.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-hub-tab]").forEach(n=>{n.addEventListener("click",()=>{this.activeTab=n.dataset.hubTab,this.activeTab==="achievements"&&this.achievements.length===0&&Ja().then(c=>{this.achievements=c,this.isOpen&&this.render()}),this.render()})}),this.el.querySelectorAll("[data-codex-cat]").forEach(n=>{n.addEventListener("click",()=>{this.codexCat=n.dataset.codexCat,this.render()})}),this.el.querySelectorAll("[data-ach-cat]").forEach(n=>{n.addEventListener("click",()=>{this.achieveCat=n.dataset.achCat||"all",this.render()})}),this.el.querySelectorAll("[data-claim-ach]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.claimAch,l=this.achievements.find(p=>p.id===c);if(!l)return;const u=this.callbacks.onClaimAchievement(l);u&&(this.lastSave=u,this.render())})}),this.el.querySelector('[data-action="start-daily"]')?.addEventListener("click",()=>{const n=Li();this.close(),this.callbacks.onStartDaily(n)}),this.el.querySelector('[data-action="empty-play"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onQuickPlay?.()}),this.el.querySelector('[data-action="open-mastery"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onOpenMastery?.()})}renderHistoryBody(e,t){const i=this.t,s=e.stats.bestSurvivalSec>0?Ie(e.stats.bestSurvivalSec):"--:--",a=Math.max(0,...Object.values(e.characterMastery).map(l=>l.score)),n=Qt(a,t.meta),c=e.bestRecords.length===0?`
          <div class="u1-empty-card">
            <div class="u1-empty-ico">${F("moon",26)}</div>
            <div class="u1-empty-title">${r(i("ui.records.emptyTitle"))}</div>
            <div class="u1-empty-sub">${r(i("ui.records.emptySub"))}</div>
            ${this.callbacks.onQuickPlay?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="margin-top:6px" data-action="empty-play">
                     ${F("play",15)}
                     <span>${r(i("ui.records.emptyCta"))}</span>
                   </button>`:""}
          </div>
        `:e.bestRecords.slice(0,10).map(l=>{const u=t.characters[l.characterId]??de[l.characterId],p=u?`${u.sect} ${u.name}`:l.characterId,h=bt(l.stageId),v=l.isDaily?" · 일일":"";return`
                <div class="u1-setting-row">
                  <div style="min-width:0">
                    <div class="u1-setting-name">${r(p)} · ${r(h)}${v}</div>
                    <div class="u1-setting-desc">${Ie(l.elapsedSec)} · ${r(i("ui.hud.kills"))} ${Y(l.kills)} · ${r(i("ui.common.levelPrefix"))} ${l.level}</div>
                  </div>
                  <span class="u1-path-pill ${l.victory?"cleared":""}">${r(l.victory?i("ui.records.victory"):i("ui.records.defeat"))}</span>
                </div>
              `}).join("");return`
      <div class="u1-result-metrics">
        <div class="u1-metric-card">
          <span class="u1-metric-k">${r(i("ui.records.bestSurvival"))}</span>
          <span class="u1-metric-v">${s}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${r(i("ui.records.totalKills"))}</span>
          <span class="u1-metric-v">${Y(e.stats.totalKills)}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${r(i("ui.records.totalClears"))}</span>
          <span class="u1-metric-v">${Y(e.stats.totalClears)} / ${Y(e.stats.totalRuns)}</span>
        </div>
        <button type="button" class="u1-metric-card u1-metric-btn" data-action="open-mastery">
          <span class="u1-metric-k">${r(i("ui.charSelect.mastery"))} · 보기 ›</span>
          <span class="u1-metric-v">${r(i(n.nameKey)||n.fallbackName)}</span>
        </button>
      </div>

      <div class="u1-section-label">${r(i("ui.records.recentRuns"))}</div>
      ${c}
    `}renderCodexBody(e,t){const i=this.t,s=[["weapons",i("ui.codex.weapons")],["passives",i("ui.codex.passives")],["sect",i("ui.codex.sectSkills")],["evolutions",i("ui.codex.evolutions")],["enemies",i("ui.codex.enemies")]].map(([l,u])=>`<button type="button" class="u1-codex-pill ${this.codexCat===l?"active":""}" data-codex-cat="${l}">${r(u)}</button>`).join("");let a="",n=0,c=0;if(this.codexCat==="sect"){const l=gi(t.characters);c=l.length,a=l.map(u=>{const p=mt(e,u.id,u);p&&(n+=1);const h=u.sectSkill,v=t.skills[h],x=v?.name||fi[h]||h,b=u.unlock.type==="clearStage"&&u.unlock.stage?`${bt(u.unlock.stage)} 돌파 해금`:i("ui.common.locked"),f=v?.desc||`${u.sect} 문파 고유 절기`;return`
            <div class="u1-codex-card ${p?"":"unseen"}" style="--codex-sect-color:${r(u.color)}">
              <div class="u1-equip-icon ${p?"":"locked-sect"}">${p?xt(v?.icon||h,28):F("lock",15)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${r(x)}</span>
                  <div style="display:flex;align-items:center;gap:4px;flex-shrink:0">
                    <span class="u1-codex-sect-tag"><i aria-hidden="true"></i>${r(u.sect)}</span>
                    <span class="u1-path-pill ${p?"cleared":""}">${r(i(p?"ui.codex.unlockedTag":"ui.common.locked"))}</span>
                  </div>
                </div>
                <div class="u1-equip-meta">${r(p?f:b)}</div>
                <div class="u1-codex-power-pill">${r(i("ui.codex.sectPowerLine"))}</div>
              </div>
            </div>
          `}).join("")}else if(this.codexCat==="enemies"){const l=Object.entries(t.enemies);c=l.length,a=l.map(([u,p])=>{const h=e.discoveredEnemies.includes(u);h&&(n+=1);const v=p.tier==="boss"?"마두":p.tier==="elite"?"정예":"무리";return h?`
            <div class="u1-codex-card">
              <div class="u1-equip-icon" style="${p.tier==="boss"?"background:rgba(224,71,66,0.22);color:#ff9b95":""}">${F("skull",16)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${r(p.name)}</span>
                  <span class="u1-path-pill">${v}</span>
                </div>
                <div class="u1-equip-meta">체력 ${Y(p.hp)} · 공격 ${p.damage} · 이동 ${p.speed}</div>
              </div>
            </div>
          `:`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${F("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${v}</span>
                  </div>
                  <div class="u1-equip-meta">${r(i("ui.codex.unknownEnemy"))}</div>
                </div>
              </div>
            `}).join("")}else{const l=this.codexCat==="weapons"?"weapon":this.codexCat==="passives"?"passive":"evolution",u=Object.entries(t.skills).filter(([,p])=>p.kind===l);c=u.length,a=u.map(([p,h])=>{const v=l==="evolution"&&e.discoveredEvolutions.includes(p)||e.discoveredSkills.includes(p);v&&(n+=1);const x=h.owner?t.characters[h.owner]?.sect??de[h.owner]?.sect??"":"공용";if(!v){const f=i(l==="evolution"?"ui.codex.unknownEvo":"ui.codex.unknownSkill");return`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${F("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${r(x)}</span>
                  </div>
                  <div class="u1-equip-meta">${r(f)}</div>
                </div>
              </div>
            `}const b=h.evolve&&t.skills[h.evolve.into]?`오의: ${t.skills[h.evolve.into].name}`:h.desc||(h.maxLevel?`최대 ${h.maxLevel}성`:"");return`
            <div class="u1-codex-card">
              <div class="u1-equip-icon ${l==="passive"?"passive":""}">${xt(h.icon||p,28)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${r(h.name)}</span>
                  <span class="u1-path-pill">${r(x)}</span>
                </div>
                <div class="u1-equip-meta">${r(b)}</div>
              </div>
            </div>
          `}).join("")}return`
      <div class="u1-codex-cats">${s}</div>
      <div class="u1-section-label">${r(i("ui.codex.foundLabel",{found:n,total:c}))}</div>
      <div class="u1-codex-list">${a}</div>
    `}renderAchievementsBody(e,t){const i=this.t,s=this.achievements.map(p=>Bn(p,e,t.meta)),a=s.filter(p=>p.completed).length,n=_n.map(p=>`<button type="button" class="u1-codex-pill ${this.achieveCat===p.id?"active":""}" data-ach-cat="${p.id}">${r(p.label)}</button>`).join(""),l=[...this.achieveCat==="all"?s:s.filter(p=>p.def.category===this.achieveCat)].sort((p,h)=>{const v=p.completed&&!p.claimed?0:p.completed?2:1,x=h.completed&&!h.claimed?0:h.completed?2:1;return v-x}),u=l.length===0?'<div class="u1-setting-row" style="justify-content:center;color:var(--text-secondary)">업적 데이터를 불러오는 중...</div>':l.map(p=>{const h=Math.round(p.current/Math.max(1,p.target)*100),v=p.def.reward.type==="gold"&&p.def.reward.amount?`+${Y(p.def.reward.amount)}${i("ui.common.silverUnit")}`:p.def.reward.type==="unlockCharacter"&&p.def.reward.id?`${t.characters[p.def.reward.id]?.sect??p.def.reward.id} 해금`:"";let x=`<span class="u1-path-pill">${Y(p.current)}/${Y(p.target)}</span>`;return p.completed&&!p.claimed?x=`<button type="button" class="u1-claim-btn" data-claim-ach="${r(p.def.id)}">${r(i("ui.achieve.claimBtn"))} ${r(v)}</button>`:p.claimed&&(x=`<span class="u1-path-pill cleared">${r(i("ui.achieve.claimed"))}</span>`),`
                <div class="u1-ach-card ${p.completed?"done":""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                    <div style="min-width:0;flex:1">
                      <div class="u1-setting-name">${r(p.def.name)}</div>
                      <div class="u1-setting-desc">${r(p.def.desc)}${v&&!p.completed?` · 보상 ${r(v)}`:""}</div>
                    </div>
                    ${x}
                  </div>
                  <div class="u1-dmg-track" style="margin-top:8px">
                    <div class="u1-dmg-fill" style="width:${h}%;${p.completed?"background:var(--accent-jade)":""}"></div>
                  </div>
                </div>
              `}).join("");return`
      <div class="u1-codex-cats">${n}</div>
      <div class="u1-section-label">${r(i("ui.achieve.progress",{done:a,total:s.length}))}</div>
      <div class="u1-codex-list">${u}</div>
    `}renderDailyBody(e,t){const i=this.t,s=Li(),a=t.characters[s.characterId]??de[s.characterId]??de.huashan,n=bt(s.stageId),c=e.dailyRecords[s.dateKey],l=He(s.characterId,a.color,a.secondaryColor,"avatar",a.name),u=c?`${Ie(c.bestTimeSec)} · ${i("ui.hud.kills")} ${Y(c.bestKills)} (${c.attempts}회 도전)`:i("ui.daily.notTried");return`
      <div class="u1-daily-hero-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
          <span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${r(s.dateKey)}</span>
          <span class="u1-path-pill">${r(i("ui.daily.seedLabel"))} #${s.seed}</span>
        </div>

        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <div style="width:52px;height:52px;flex-shrink:0">${l}</div>
          <div style="min-width:0">
            <div style="font-size:17px;font-weight:800;color:#fff">${r(n)}</div>
            <div style="font-size:12px;font-weight:600;color:var(--text-secondary)">${r(a.sect)} ${r(a.name)} · 은자 보상 +${s.silverBonusPct}%</div>
          </div>
          ${c?.cleared?`<span class="u1-path-pill cleared">${r(i("ui.daily.clearedTag"))}</span>`:""}
        </div>

        <div class="u1-daily-rule-box">
          <div style="font-size:11px;font-weight:700;color:var(--accent-silver)">${r(i("ui.daily.ruleLabel"))}</div>
          <div style="font-size:15px;font-weight:800;color:#fff;margin-top:2px">${r(s.ruleTitle)}</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;line-height:1.4">${r(s.ruleDesc)}</div>
        </div>

        <div class="u1-setting-row" style="margin-top:10px;margin-bottom:12px">
          <span class="u1-setting-desc" style="margin:0">${r(i("ui.daily.bestToday"))}</span>
          <span class="u1-setting-name" style="font-size:13px">${r(u)}</span>
        </div>

        <button type="button" class="u1-btn u1-btn-cta" style="width:100%" data-action="start-daily">
          ${F("play",18)}
          <span>${r(i("ui.daily.startBtn"))}</span>
        </button>
      </div>
    `}}function Xo(o,e,t){const i=k=>{const $=k.stats.maxHp??100,C=Math.max(.5,k.stats.damageTakenMult??1),_=k.stats.armor??0,M=k.stats.regen??0,A=k.stats.stillDamagePenalty??0;return $/C+_*16+M*38-A*35},s=k=>{const $=t[k.startSkill],C=Number($?.base?.damage??12),_=Math.max(.2,Number($?.base?.cooldown??1)),M=Math.max(1,Number($?.base?.count??1)),A=C*M/_,E=k.stats.critChance??.05,T=1/Math.max(.5,k.stats.cooldown??1),D=k.stats.might??1,q=k.stats.eliteDamageMult??1,N=k.stats.summonDurationMult??1;return A*D*T*(1+E*.9)*(.7+.3*q)*(.8+.2*N)},a=k=>k.stats.moveSpeed??3.2,n=(k,$,C,_,M)=>{if(C<=$+.001)return Math.round((_+M)/2);const A=Math.max(0,Math.min(1,(k-$)/(C-$)));return Math.round(_+A*(M-_))},c=e.map(i),l=e.map(s),u=e.map(a),p=Math.min(70,...c),h=Math.max(162,...c),v=Math.min(...l),x=Math.max(...l),b=Math.min(2.9,...u),f=Math.max(3.6,...u);return{attack:n(s(o),v,x,42,96),survive:n(i(o),p,h,24,96),mobility:n(a(o),b,f,40,96)}}function Zo(o,e,t,i,s,a,n){const c=gi(t.characters),l=Math.max(0,c.findIndex(N=>N.id===i)),u=c[l]??c[0],p=mt(e,u.id,u),h=pi()?c.length:c.filter(N=>mt(e,N.id,N)).length,v=e.characterMastery[u.id],x=Qt(v?.score??0,t.meta),b=a(x.nameKey)||x.fallbackName,f=N=>t.skills[N]?.name||fi[N]||N,k=Xo(u,c,t.skills),$=Math.round(u.stats.maxHp??100),C=u.unlock.type==="default"?a("ui.charSelect.unlockDefault"):u.unlock.type==="clearStage"&&u.unlock.stage?a("ui.charSelect.unlockStage",{stage:bt(u.unlock.stage)}):a("ui.common.locked"),_=u.color,M=Jt(_,.42),A=hi(_),E=s>0?"slide-from-right":s<0?"slide-from-left":"",T=c.map((N,w)=>{const B=w===l,H=mt(e,N.id,N);return`<button type="button" class="u1-dot-btn ${B?"active":""} ${H?"":"locked"}" data-char-id="${r(N.id)}" aria-label="${r(N.sect)}"></button>`}).join("");o.innerHTML=`
    <div
      class="u1-screen u1-char-fullbleed-screen"
      style="--sect-color:${r(_)};--sect-glow:${M};--sect-contrast:${A}"
    >
      <!-- Full-bleed top ~62% hero portrait with seamless dark fade into info card -->
      <div class="u1-char-hero-layer ${E}" data-ref="swipeZone">
        ${He(u.id,_,u.secondaryColor,"fullbleed",`${u.sect} ${u.name}`,!p)}
        <div class="u1-char-hero-sect-wash"></div>
        <div class="u1-char-hero-fade"></div>
        ${p?"":`
              <div class="u1-char-silhouette-badge">
                <div class="u1-char-lock-circle">${F("lock",26)}</div>
                <div class="u1-char-lock-caption">${r(C)}</div>
              </div>
            `}
      </div>

      <!-- Floating Top Navigation (QA-020: single-line title, no '1 / 10' overlapping portrait head!) -->
      <header class="u1-topbar u1-char-topbar">
        <button type="button" class="u1-icon-circle-btn u1-char-top-btn" data-action="back" aria-label="${r(a("ui.common.back"))}">
          ${F("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(a("ui.charSelect.heading"))}</div>
        </div>
        <span class="u1-silver-chip u1-char-top-btn">해금 ${h}/${c.length}</span>
      </header>

      <!-- Inset Swipe Chevrons (always inside viewport bounds, zero right clipping!) -->
      <button type="button" class="u1-swipe-arrow prev" data-action="prev" aria-label="이전 문파">
        ${F("chevronLeft",22)}
      </button>
      <button type="button" class="u1-swipe-arrow next" data-action="next" aria-label="다음 문파">
        ${F("chevronRight",22)}
      </button>

      <!-- Lower Anchored Info Card + Dots + Always-Visible CTA -->
      <div class="u1-char-lower-stack" data-ref="swipeLower">
        <section class="u1-char-info-sheet ${E}">
          <div class="u1-char-head-row">
            <div style="min-width:0;flex:1 1 auto">
              <div class="u1-char-sect-big">${r(u.sect)}</div>
              <div class="u1-char-subname">${r(u.title??"")} ${r(u.name)} · ${r(u.weaponName??"")} · 체력 ${$}</div>
            </div>
            <div class="u1-char-meta-right">
              <button type="button" class="u1-rank-pill u1-rank-pill-btn" data-action="mastery" aria-label="문파 경지 보기">
                ${r(b)} · 경지 ›
              </button>
              <span class="u1-diff-stars" aria-label="${r(a("ui.charSelect.difficulty"))}">${ma(u.difficulty??1,3)}</span>
            </div>
          </div>

          <div class="u1-char-playstyle-line">${r(u.playstyle??"")}</div>

          <div class="u1-stat-bars">
            <div class="u1-stat-bar-row">
              <span>${r(a("ui.charSelect.statAttack"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill" style="width:${k.attack}%"></div></div>
              <span class="u1-stat-bar-val">${k.attack}</span>
            </div>
            <div class="u1-stat-bar-row">
              <span>${r(a("ui.charSelect.statSurvive"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill" style="width:${k.survive}%"></div></div>
              <span class="u1-stat-bar-val">${k.survive}</span>
            </div>
            <div class="u1-stat-bar-row">
              <span>${r(a("ui.charSelect.statMobility"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill" style="width:${k.mobility}%"></div></div>
              <span class="u1-stat-bar-val">${k.mobility}</span>
            </div>
          </div>

          <div class="u1-kit-inline">
            <span class="u1-kit-chip">${r(a("ui.charSelect.startSkill"))}<strong>${r(f(u.startSkill))}</strong></span>
            <span class="u1-kit-chip own-sect">${r(a("ui.charSelect.sectSkill"))}<strong>${r(f(u.sectSkill))}</strong></span>
            <span class="u1-kit-chip">${r(a("ui.charSelect.ultimate"))}<strong>${r(f(u.ultimate))}</strong></span>
          </div>
          <div class="u1-char-sect-bonus-line">${r(a("ui.charSelect.ownSectBonusLine",{skill:f(u.sectSkill)}))}</div>
        </section>

        <div class="u1-dots-row" role="tablist" aria-label="문파 목록">
          ${T}
          <span class="u1-dots-index" aria-live="polite">${l+1}/${c.length}</span>
        </div>

        <footer class="u1-char-cta-bar">
          <button
            type="button"
            class="u1-btn u1-btn-glass u1-char-stage-btn"
            data-action="stage-pick"
            ${p?"":"disabled"}
          >
            <span class="u1-char-stage-label">${r(bt(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
            <span class="u1-char-stage-sub">${r(a(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
          </button>
          <button
            type="button"
            class="u1-btn u1-btn-sect u1-grow"
            data-action="confirm"
            ${p?"":"disabled"}
          >
            ${p?F("play",18):F("lock",16)}
            <span>${r(a(p?"ui.charSelect.nextCompanion":"ui.charSelect.lockedBtn"))}</span>
          </button>
        </footer>
      </div>
    </div>
  `,dt(o);const D=N=>{const w=(l+N+c.length)%c.length;n.onSelectCharacter(c[w].id,N)};o.querySelector('[data-action="prev"]')?.addEventListener("click",()=>D(-1)),o.querySelector('[data-action="next"]')?.addEventListener("click",()=>D(1)),o.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),o.querySelector('[data-action="mastery"]')?.addEventListener("click",()=>{n.onOpenMastery(u.id)}),o.querySelector('[data-action="stage-pick"]')?.addEventListener("click",()=>{p&&n.onConfirm(u.id)}),o.querySelector('[data-action="confirm"]')?.addEventListener("click",()=>{p&&n.onQuickStart(u.id)}),o.querySelectorAll("[data-char-id]").forEach(N=>{N.addEventListener("click",()=>{const w=N.dataset.charId;if(!w||w===u.id)return;const H=c.findIndex(z=>z.id===w)>=l?1:-1;n.onSelectCharacter(w,H)})});const q=N=>{if(!N)return;let w=null;N.addEventListener("pointerdown",B=>{B.target?.closest("button")||(w=B.clientX)}),N.addEventListener("pointerup",B=>{if(w===null)return;const H=B.clientX-w;w=null,Math.abs(H)>=40&&D(H<0?1:-1)})};q(o.querySelector('[data-ref="swipeZone"]')),q(o.querySelector('[data-ref="swipeLower"]'))}function Jo(o,e,t,i,s){const a=i.characters[o.characterId]??de[o.characterId]??de.huashan,n=at.find(M=>M.id===o.stageId)??at[0],c=Aa(o.stageId,i.stages,i.enemies),l=[];if(e&&e.newlyUnlockedStages.length>0){const M=e.newlyUnlockedStages.map(A=>bt(A)).join(", ");l.push(`${M} 해금`)}if(e&&e.newlyUnlockedCharacters.length>0){const M=e.newlyUnlockedCharacters.map(A=>i.characters[A]?.sect??de[A]?.sect??A).join(", ");l.push(`새 문파 ${M}`)}if(e&&e.rankedUp){const M=s(`meta.rank.${e.newRankId}`),A=a.masteryTraits?.[e.newRankId];l.push(A?.name?`${M} 돌파 (${A.name})`:`${M} 경지 돌파`)}e&&e.newlyUnlockedCostume2.length>0&&l.push("문파 복장 2번"),o.victory&&l.length===0&&l.push(`${n.order}장 수호 완료`),e?.isNewBestTime&&l.length===0&&l.push(`최고 생존 ${Ie(o.elapsedSec)}`);const u=La(i.meta),p=[];let h=null;for(const M of u){const A=Ca(t,M.id),E=ys(M,A);if(E!==null)if(t.silver>=E)p.push({name:M.name,cost:E});else{const T=E-t.silver;(!h||T<h.diff)&&(h={name:M.name,diff:T})}}p.sort((M,A)=>M.cost-A.cost);let v="";if(p.length>0){const M=p[0],A=p.length===1?`${M.name} 강화 가능 (보유 ${Y(t.silver)}냥)`:`${M.name} 등 ${p.length}종 강화 가능 (보유 ${Y(t.silver)}냥)`;v=`
      <button type="button" class="u1-next-row actionable" data-action="training">
        <span class="u1-next-badge ready">${r(s("ui.result.nextTrainReady"))}</span>
        <span class="u1-next-text">${r(A)}</span>
        <span class="u1-next-cta">${r(s("ui.result.goTrainingShort"))}</span>
      </button>
    `}else h&&(v=`
      <div class="u1-next-row">
        <span class="u1-next-badge muted">${r(s("ui.result.nextTrainWait"))}</span>
        <span class="u1-next-text">${r(`${h.name}까지 ${Y(h.diff)}냥 남음`)}</span>
      </div>
    `);let x="";const b=t.clearedStages[o.stageId],f=js[o.stageId],k=f?i.characters[f]?.sect??de[f]?.sect??"":"",$=n.order<11?n.order+1:null;if(!o.victory&&!b?.cleared){const M=$?k?`${$}장·${k} 해금`:`${$}장 해금`:`${n.order}장 수호 완료`,A=c.find(D=>D.atSec>o.elapsedSec+1),T=c[c.length-1]?.name||n.bossName;if(!A)x=`${T} 격파 시 ${M}`;else{const D=Math.max(1,Math.round(A.atSec-o.elapsedSec)),q=Gn(D);A.kind==="midboss"?x=`${A.ordinal===1?"첫 소두목":"둘째 소두목"}(${A.name})까지 ${q} 남았었다`:x=`마두 ${A.name}까지 ${q} 남았었다 (${M})`}}else{const M=$?at.find(K=>K.order===$):null,A=M&&!t.clearedStages[M.id]?.cleared,E=_a(i.meta),D=t.characterMastery[o.characterId]?.score??0,q=Qt(D,i.meta),N=E.findIndex(K=>K.id===q.id),w=N>=0&&N<E.length-1?E[N+1]:null,B=b?.clearedDifficulties??[],H=Li(),z=!!t.dailyRecords[H.dateKey]?.cleared;if(A&&M)x=`${M.order}장 ${M.name} 도전하기 (장 고르기에서 선택)`;else if(w&&w.reqScore-D<=800){const K=s(w.nameKey)||w.fallbackName;x=`${a.sect} ${K} 경지까지 ${Y(Math.max(1,w.reqScore-D))}점 남음`}else if(!B.includes("master"))x=`${n.order}장 고수 난이도 도전 (은자 ×1.4)`;else if(!z)x=`오늘의 일일 도전(${H.ruleTitle}) 완료 (+${H.silverBonusPct}% 은자)`;else if(w){const K=s(w.nameKey)||w.fallbackName;x=`${a.sect} ${K} 경지 돌파 도전`}else x=`${n.order}장 생사 난이도 완주 도전 (은자 ×2.0)`}const C=l.length>0?`
        <div class="u1-next-row unlocked">
          <span class="u1-next-badge unlock">${r(s("ui.result.nextUnlockedLabel"))}</span>
          <span class="u1-next-text">${r(l.join(" · "))}</span>
        </div>
      `:"",_=`
    <div class="u1-next-row goal">
      <span class="u1-next-badge goal">${r(s("ui.result.nextGoalLabel"))}</span>
      <span class="u1-next-text">${r(x)}</span>
    </div>
  `;return{html:`
      <section class="u1-next-steps-card" aria-label="${r(s("ui.result.nextStepsTitle"))}">
        <div class="u1-next-steps-title">${r(s("ui.result.nextStepsTitle"))}</div>
        ${C}
        ${v}
        ${_}
      </section>
    `,affordableCount:p.length}}function er(o,e,t,i){const s=_a(t.meta),n=o.characterMastery[e]?.score??0,c=Qt(n,t.meta),l=s.findIndex($=>$.id===c.id),u=l>=0&&l<s.length-1?s[l+1]:null,p=i(c.nameKey)||c.fallbackName;let h=100,v=i("ui.result.masteryMax",{cur:p}),x=`${Y(n)}점`;if(u){const $=Math.max(1,u.reqScore-c.reqScore);h=Math.max(0,Math.min(100,Math.round((n-c.reqScore)/$*100)));const C=i(u.nameKey)||u.fallbackName;v=i("ui.result.masteryNext",{cur:p,next:C}),x=`${Y(n)} / ${Y(u.reqScore)}점`}const b=gi(t.characters),f=b.find($=>!mt(o,$.id));let k="";if(f){const $=f.unlock.type==="clearStage"&&f.unlock.stage?i("ui.charSelect.unlockStage",{stage:bt(f.unlock.stage)}):i("ui.common.locked"),C=o.unlockedCharacters.length,_=Math.round(C/Math.max(1,b.length)*100);k=`
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${r(i("ui.result.nextSectUnlock",{sect:f.sect}))}</span>
          <span class="u1-unlock-meta">${C} / ${b.length} 문파</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill sect" style="width:${_}%"></div>
        </div>
        <div class="u1-unlock-hint">${r($)}</div>
      </div>
    `}return`
    <section class="u1-unlock-card">
      <div class="u1-unlock-card-title">${r(i("ui.result.unlockProgressTitle"))}</div>
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${r(v)}</span>
          <span class="u1-unlock-meta">${r(x)} (${h}%)</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill" style="width:${h}%"></div>
        </div>
      </div>
      ${k}
    </section>
  `}function tr(o,e,t,i,s,a,n,c,l){ye("result");const u=Ba(),p=s.characters[e.characterId]??de[e.characterId]??de.huashan,h=bt(e.stageId),v=a(`ui.stageSelect.diff.${e.difficultyId}`),x=c||i.profile?.nickname||"",b=Cn(i,x,{characterId:e.characterId,stageId:e.stageId,victory:e.victory,elapsedSec:e.elapsedSec,kills:e.kills}),f=!!(t?.isNewBestTime||t?.isNewBestKills||b.isNewPersonalBest),k=`story.${e.stageId}.outro`,$=a(k),C=e.victory&&$!==k?$:"",_=e.damageBreakdown.reduce((U,ie)=>U+Math.max(0,ie.totalDamage),0),M=[...e.damageBreakdown].sort((U,ie)=>ie.totalDamage-U.totalDamage),A=Math.max(1,M[0]?.totalDamage??1),E=M[0]??null,T=E&&_>0?Math.round(E.totalDamage/_*100):0,D=M.map((U,ie)=>{const $e=_>0?Math.round(U.totalDamage/_*100):0,je=Math.max(5,Math.round(U.totalDamage/A*100)),Ct=U.evolved?`<span class="u1-path-pill" style="background:rgba(255,126,84,0.22);color:#ffb89c">${r(a("ui.levelup.badgeAwaken"))}</span>`:U.kind==="ultimate"?`<span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${r(a("ui.hud.ultimate"))}</span>`:`<span style="font-size:11px;color:var(--text-muted)">${U.level}${r(a("ui.common.starSuffix"))}</span>`;return`
        <div class="u1-dmg-row ${ie===0?"top-skill":""}">
          <div class="u1-equip-icon">${xt(U.icon,24)}</div>
          <div style="min-width:0">
            <div style="display:flex;align-items:center;gap:6px">
              <span style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r(U.name)}</span>
              ${Ct}
            </div>
            <div class="u1-dmg-track">
              <div class="u1-dmg-fill" data-dmg-bar-pct="${je}" style="width:${u.reduceMotion?je:0}%"></div>
            </div>
          </div>
          <div class="u1-dmg-right">
            <div class="u1-tabular-num" data-dmg-val="${Math.round(U.totalDamage)}">${Vt(U.totalDamage)}</div>
            <div class="u1-dmg-sub">${$e}% · 초당 ${Vt(U.dps)}</div>
          </div>
        </div>
      `}).join(""),q=[];if(t?.isNewBestTime&&q.push(a("ui.result.newRecordTime")),t?.isNewBestKills&&q.push(a("ui.result.newRecordKills")),t&&t.newlyUnlockedStages.length>0){const U=t.newlyUnlockedStages.map(ie=>bt(ie)).join(", ");q.push(`새 장 해금: ${U}`)}if(t&&t.newlyUnlockedCharacters.length>0){const U=t.newlyUnlockedCharacters.map(ie=>s.characters[ie]?.sect??de[ie]?.sect??ie).join(", ");q.push(a("ui.result.newUnlockBanner",{names:U}))}if(t&&t.newlyUnlockedCostume2.length>0&&q.push(a("ui.result.costumeUnlockBanner")),t&&t.rankedUp){const U=a(`meta.rank.${t.newRankId}`);q.push(a("ui.result.rankUpBanner",{rank:U}));const ie=p.masteryTraits?.[t.newRankId];ie?.name&&q.push(a("ui.result.traitUnlockBanner",{name:ie.name,desc:ie.desc??""}))}const N=q.length>0?`<div class="u1-result-celebrate">${q.map(U=>`<div class="u1-celebrate-line">✦ ${r(U)}</div>`).join("")}</div>`:"",w=He(e.characterId,p.color,p.secondaryColor,"avatar",p.name),B=_s(s.meta),H=e.companionId??null,z=H?s.characters[H]??de[H]??null:null;let K="";if(z&&H){const U=ba({...z,id:H},s),ie=He(H,z.color,z.secondaryColor,"avatar",z.name);K=`
      <div class="u1-result-mode-badge ally" style="--ally-color:${r(z.color)}">
        <span class="u1-result-mode-avatar">${ie}</span>
        <span class="u1-result-mode-pill">${r(a("ui.result.modeCompanion"))}</span>
        <strong class="u1-result-mode-name">${r(z.sect)} ${r(z.name)}</strong>
        <span class="u1-result-mode-meta">${r(U.skillName)} · ${B.intervalMin}분마다 합격기</span>
      </div>
    `}else K=`
      <div class="u1-result-mode-badge solo">
        <span class="u1-result-mode-pill solo">${r(a("ui.result.modeSolo"))}</span>
        <span class="u1-result-mode-meta">은자 +${B.silverPct}% · 경험 +${B.xpPct}% · 절초 충전 +${B.ultPct}%</span>
      </div>
    `;const le=[];b.fastestClearRank!==null&&le.push(`장 최단 돌파 ${b.fastestClearRank}위`),b.bestTimeRank!==null&&le.push(`최고 생존 ${b.bestTimeRank}위`),b.mostKillsRank!==null&&le.push(`최다 처치 ${b.mostKillsRank}위`);const Re=f||le.length>0?`
      <div class="u1-result-rank-card u1-res-stagger ${f?"is-best":""}" style="--u1-stagger-i:1">
        ${f?`<div class="u1-result-pb-banner ${u.reduceMotion?"":"has-sheen"}">${F("trophy",15)}<span>${r(a("ui.result.personalBestBanner"))}</span></div>`:""}
        <div class="u1-result-rank-row">
          <div class="u1-result-rank-info">
            <span class="u1-result-rank-label">${r(a("ui.result.localRankLabel"))}</span>
            <strong class="u1-result-rank-values">${r(le.length>0?le.join(" · "):`총 ${b.totalLocalRuns}판 기록`)}</strong>
          </div>
          ${n.onRanking?`<button type="button" class="u1-btn u1-btn-glass u1-result-rank-btn" data-action="ranking">${F("trophy",13)}<span>${r(a("ui.ranking.title"))}</span></button>`:""}
        </div>
      </div>
    `:"",De=!e.victory&&l&&Number.isFinite(l.hpPct)&&l.hpPct>0&&l.hpPct<100,ue=De?Math.max(1,Math.min(99,Math.round(l.hpPct))):0,pe=De?`
      <div class="u1-boss-closecall u1-res-stagger" style="--u1-stagger-i:1" role="status">
        <div class="u1-boss-closecall-head">
          <span class="u1-boss-closecall-name">${r(l.name)} 남은 체력</span>
          <strong class="u1-boss-closecall-pct u1-tabular-num" data-ref="bossClosePct">아깝다 ${ue}%</strong>
        </div>
        <div class="u1-boss-closecall-track">
          <div class="u1-boss-closecall-fill" data-ref="bossCloseFill" style="width:${u.reduceMotion?ue:100}%"></div>
        </div>
      </div>
    `:"",xe=Math.max(0,Math.round(e.silverEarned)),Pe=!H&&B.silverPct>0?B.silverPct:0,re=Pe>0&&xe>0?Math.max(1,Math.round(xe/(1+Pe/100))):xe,m=Pe>0&&xe>0?`<em class="u1-silver-bonus-chip" data-ref="silverBonusChip">+${Pe}%</em>`:"",V=Math.max(0,Math.round(t?.masteryGained??0)),vt=V>0?`<span class="u1-metric-sub-xp u1-tabular-num" data-ref="metricMasteryGain">+${Y(V)} 숙련</span>`:"",st=e.victory?"승":"패",ee=`<div class="u1-result-stamp ${e.victory?"win":"lose"}" aria-hidden="true">${st}</div>`,it=e.victory?"":'<div class="u1-ink-splatter-bg" aria-hidden="true"></div>',ne=Math.max(0,Math.floor(e.maxCombo??0)),ce=Math.max(0,Math.round(e.damageTaken??0)),Ce=Jo(e,t,i,s,a),_e=er(i,e.characterId,s,a);o.innerHTML=`
    <div class="u1-screen u1-modern-bg u1-result-screen ${e.victory?"victory":"defeat"} ${u.reduceMotion?"u1-motion-reduced":""}" data-ref="resultRoot">
      <div class="u1-result-rays" aria-hidden="true"></div>
      ${it}

      <header class="u1-result-hero u1-res-stagger" style="--u1-stagger-i:0">
        ${ee}
        <span class="u1-result-tag">${r(h)} · ${r(v)}${x?` · ${r(x)}`:""}</span>
        <div class="u1-result-head-flex">
          <div class="u1-result-avatar-wrap">${w}</div>
          <div style="text-align:left;min-width:0">
            <h2 class="u1-result-title">${r(e.victory?a("ui.result.victoryTitle"):a("ui.result.defeatTitle"))}</h2>
            <div class="u1-result-sub">${r(`${p.sect} ${p.name} · `)}${r(e.victory?a("ui.result.victorySub"):a("ui.result.defeatSub"))}</div>
          </div>
        </div>
        ${K}
        ${C?`<p class="u1-result-outro">“${r(C)}”</p>`:""}
      </header>

      <div class="u1-scroll-body">
        ${pe}
        ${Re}
        ${N}

        <div class="u1-result-metrics u1-res-stagger" style="--u1-stagger-i:2">
          <div class="u1-metric-card ${t?.isNewBestTime?"new-record":""}">
            <span class="u1-metric-k">${r(a("ui.result.survivalTime"))}${t?.isNewBestTime?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricTime">${Ie(e.elapsedSec)}</span>
          </div>
          <div class="u1-metric-card ${t?.isNewBestKills?"new-record":""}">
            <span class="u1-metric-k">${r(a("ui.result.kills"))}${t?.isNewBestKills?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricKills">${Y(e.kills)}</span>
          </div>
          <div class="u1-metric-card u1-silver-wallet-card" data-ref="silverWalletCard">
            <span class="u1-metric-k">${r(a("ui.result.silver"))} ${m}</span>
            <span class="u1-metric-v silver u1-tabular-num" data-ref="metricSilver">+${Y(xe)}${r(a("ui.common.silverUnit"))}</span>
          </div>
          <div class="u1-metric-card">
            <span class="u1-metric-k">${r(a("ui.result.levelReached"))}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricLevel">${r(a("ui.common.levelPrefix"))} ${e.level}</span>
            ${vt}
          </div>
        </div>

        <div class="u1-res-stagger" style="--u1-stagger-i:3">${Ce.html}</div>

        <!-- U1_5 Run Summary Card: Top Skill / Max Combo / Damage Taken -->
        <section class="u1-summary-strip u1-res-stagger" style="--u1-stagger-i:4" aria-label="${r(a("ui.result.summaryTitle"))}">
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${r(a("ui.result.bestSkill"))}</span>
            <span class="u1-summary-v">${E?r(E.name):"-"}</span>
            <span class="u1-summary-sub">${E?`${T}%`:""}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${r(a("ui.result.maxCombo"))}</span>
            <span class="u1-summary-v u1-tabular-num" data-ref="metricCombo">${Y(ne)}</span>
            <span class="u1-summary-sub">${r(a("ui.hud.comboUnit"))}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${r(a("ui.result.damageTaken"))}</span>
            <span class="u1-summary-v u1-tabular-num" data-ref="metricDmgTaken">${Y(ce)}</span>
            <span class="u1-summary-sub">체력</span>
          </div>
        </section>

        <div class="u1-res-stagger" style="--u1-stagger-i:5">${_e}</div>

        <section class="u1-dmg-card u1-res-stagger" style="--u1-stagger-i:6">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span style="font-size:13px;font-weight:800;color:#fff">${r(a("ui.result.damageTableTitle"))}</span>
            <span class="u1-tabular-num" data-ref="metricTotalDmg" style="font-size:11px;font-weight:700;color:var(--text-muted)">총 ${Vt(_)}</span>
          </div>
          ${D}
        </section>
      </div>

      <footer class="u1-sticky-bottom u1-result-cta-stack u1-res-stagger" style="--u1-stagger-i:7">
        <button type="button" class="u1-btn u1-btn-cta u1-result-primary-cta" data-action="retry">
          ${F("play",20)}
          <span>${r(a("ui.result.oneMore"))}</span>
        </button>
        <div class="u1-result-secondary-row">
          <button type="button" class="u1-btn u1-btn-glass" data-action="training" style="position:relative">
            ${F("training",16)}
            <span>${r(a("ui.result.goTraining"))}</span>
            ${Ce.affordableCount>0?'<span class="u1-btn-badge-dot" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-btn u1-btn-glass" data-action="title">
            <span>${r(a("ui.result.goTitle"))}</span>
          </button>
        </div>
      </footer>
    </div>
  `,dt(o),Yt(o);const he=o.querySelector('[data-ref="resultRoot"]'),Me=o.querySelector('[data-ref="metricTime"]'),Ye=o.querySelector('[data-ref="metricKills"]'),yt=o.querySelector('[data-ref="metricSilver"]'),ut=o.querySelector('[data-ref="silverWalletCard"]'),kt=o.querySelector('[data-ref="silverBonusChip"]'),wt=o.querySelector('[data-ref="metricLevel"]'),Ne=o.querySelector('[data-ref="metricMasteryGain"]'),Lt=o.querySelector('[data-ref="metricCombo"]'),fe=o.querySelector('[data-ref="metricDmgTaken"]'),Xe=o.querySelector('[data-ref="metricTotalDmg"]'),Ze=o.querySelector('[data-ref="bossCloseFill"]'),Je=o.querySelector('[data-ref="bossClosePct"]'),ke=a("ui.common.silverUnit"),St=a("ui.common.levelPrefix");Me&&e.elapsedSec>0&&Ke({el:Me,from:0,to:e.elapsedSec,durationMs:920,delayMs:180,format:U=>Ie(U),scope:"result",sound:"tickAndConfirm"}),Ye&&e.kills>0&&Ke({el:Ye,from:0,to:e.kills,durationMs:1050,delayMs:260,format:U=>Y(Math.round(U)),scope:"result",sound:"tickAndConfirm"}),yt&&xe>0?(So({el:yt,baseTo:re,finalTo:xe,badgeEl:kt,baseDurationMs:820,bonusDurationMs:480,delayMs:320,format:U=>`+${Y(Math.round(U))}${ke}`,scope:"result"}),he&&ut&&Mo(he,ut,Math.min(11,Math.max(6,Math.round(xe/45))),"result")):kt&&kt.classList.add("shown"),wt&&e.level>1&&Ke({el:wt,from:1,to:e.level,durationMs:820,delayMs:360,format:U=>`${St} ${Math.max(1,Math.round(U))}`,scope:"result",sound:"confirmOnly"}),Ne&&V>0&&Ke({el:Ne,from:0,to:V,durationMs:860,delayMs:420,format:U=>`+${Y(Math.round(U))} 숙련`,scope:"result",popOnFinish:!1,sound:"none"}),Lt&&ne>0&&Ke({el:Lt,from:0,to:ne,durationMs:900,delayMs:440,format:U=>Y(Math.round(U)),scope:"result",sound:"confirmOnly"}),fe&&ce>0&&Ke({el:fe,from:0,to:ce,durationMs:940,delayMs:480,format:U=>Y(Math.round(U)),scope:"result",sound:"none"}),Xe&&_>0&&Ke({el:Xe,from:0,to:_,durationMs:960,delayMs:520,format:U=>`총 ${Vt(Math.round(U))}`,scope:"result",popOnFinish:!1,sound:"none"}),o.querySelectorAll("[data-dmg-val]").forEach((U,ie)=>{const $e=Number(U.dataset.dmgVal||"0");$e>0&&Ke({el:U,from:0,to:$e,durationMs:880,delayMs:520+ie*55,format:je=>Vt(Math.round(je)),scope:"result",popOnFinish:!1,sound:"none"})});const We=o.querySelectorAll("[data-dmg-bar-pct]");!u.reduceMotion&&We.length>0&&Bi({scope:"result",durationMs:780,delayMs:520,onStep:U=>{const ie=xa(U);We.forEach($e=>{const je=Number($e.dataset.dmgBarPct||"0");$e.style.width=`${(je*ie).toFixed(1)}%`})},onFinish:()=>{We.forEach(U=>{U.style.width=`${U.dataset.dmgBarPct||"0"}%`})}}),De&&Ze&&Je&&!u.reduceMotion&&Bi({scope:"result",durationMs:980,delayMs:240,onStep:U=>{const ie=xa(U),$e=100-(100-ue)*ie;Ze.style.width=`${$e.toFixed(1)}%`,Je.textContent=`아깝다 ${Math.max(ue,Math.round($e))}%`},onFinish:()=>{Ze.style.width=`${ue}%`,Je.textContent=`아깝다 ${ue}%`}}),e.victory&&he&&$o(he,18,"result"),he&&(Ii("result",()=>{he.classList.add("u1-motion-skipped"),We.forEach(U=>{U.style.width=`${U.dataset.dmgBarPct||"0"}%`}),Ze&&(Ze.style.width=`${ue}%`),Je&&(Je.textContent=`아깝다 ${ue}%`)}),he.addEventListener("pointerdown",U=>{if(!Is("result"))return;const ie=U.target;ya("result"),(!ie||!ie.closest("button"))&&U.stopPropagation()},{capture:!0})),o.querySelector('[data-action="retry"]')?.addEventListener("click",()=>{ye("result"),n.onRetry()}),o.querySelectorAll('[data-action="training"]').forEach(U=>{U.addEventListener("click",()=>{ye("result"),n.onTraining()})}),o.querySelector('[data-action="title"]')?.addEventListener("click",()=>{ye("result"),n.onTitle()}),o.querySelector('[data-action="ranking"]')?.addEventListener("click",()=>{ya("result"),n.onRanking?.()})}const ir=["normal","master","lethal"];function ar(o){return o<=3?1:o<=7?2:3}function sr(o,e,t){const i=e?e.startsWith("boss_")?e:`boss_${e}`:null,s=i?ui(`${i}_face`)??ui(i)??(e?ui(e):null):null,a=o===11?"#ff4a42":t?"#e56b60":"#7b87a8";let n="";switch(o){case 1:n=`<path d="M5 17 Q20 8 35 17 Q20 20 5 17 Z" fill="#0d0f1a"/><path d="M13 19 L27 19 L29 36 L11 36 Z" fill="#0d0f1a"/><path d="M28 14 L36 30" stroke="${a}" stroke-width="2.2" stroke-linecap="round"/>`;break;case 2:n=`<path d="M11 9 Q20 6 29 9 L31 24 Q20 35 9 24 Z" fill="#0d0f1a"/><path d="M14 17 Q16.5 15 19 17 M21 17 Q23.5 15 26 17" stroke="${a}" stroke-width="1.8" fill="none"/><path d="M15 25 Q20 28 25 25" stroke="${a}" stroke-width="1.6" fill="none"/>`;break;case 3:n=`<path d="M11 8 L15 15 L25 15 L29 8 L28 19 L34 36 L6 36 L12 19 Z" fill="#0d0f1a"/><circle cx="16.5" cy="20" r="1.7" fill="${a}"/><circle cx="23.5" cy="20" r="1.7" fill="${a}"/>`;break;case 4:n=`<circle cx="14" cy="14" r="4.5" fill="#0d0f1a"/><path d="M7 36 L10 20 L18 20 L20 36 Z" fill="#0d0f1a"/><circle cx="26" cy="14" r="4.5" fill="#171b2d"/><path d="M20 36 L22 20 L30 20 L33 36 Z" fill="#171b2d"/><path d="M20 8 L20 35" stroke="${a}" stroke-width="1.4" stroke-dasharray="2 2"/>`;break;case 5:n='<path d="M20 7 Q30 10 30 23 L33 36 L7 36 L10 23 Q10 10 20 7 Z" fill="#0d0f1a"/><circle cx="20" cy="21" r="3.2" fill="#4ade80" opacity="0.88"/>';break;case 6:n='<rect x="10" y="9" width="20" height="4.5" rx="1.5" fill="#0d0f1a"/><path d="M13 13.5 L27 13.5 L31 36 L9 36 Z" fill="#0d0f1a"/><rect x="18.2" y="13.5" width="3.6" height="10" rx="1" fill="#fbbf24"/>';break;case 7:n=`<path d="M20 20 C13 9 4 11 7 20 C9 25 14 25 20 23 C26 25 31 25 33 20 C36 11 27 9 20 20 Z" fill="#0d0f1a"/><path d="M17 24 L11 35 L20 30 L29 35 L23 24 Z" fill="#0d0f1a"/><circle cx="20" cy="18" r="2.2" fill="${a}"/>`;break;case 8:n=`<path d="M15 8 Q28 20 15 32" stroke="#0d0f1a" stroke-width="3.2" fill="none" stroke-linecap="round"/><line x1="15" y1="9" x2="15" y2="31" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/><line x1="8" y1="20" x2="33" y2="20" stroke="${a}" stroke-width="2"/><polygon points="35,20 30,17 30,23" fill="${a}"/>`;break;case 9:n=`<circle cx="20" cy="11" r="4.5" fill="#0d0f1a"/><path d="M4 22 Q20 14 36 22 L33 36 L7 36 Z" fill="#0d0f1a"/><path d="M15 24 L25 24" stroke="${a}" stroke-width="2" stroke-linecap="round"/>`;break;case 10:n=`<path d="M12 11 L20 16 L28 11 L32 36 L8 36 Z" fill="#0d0f1a"/><circle cx="20" cy="12" r="3.8" fill="#0d0f1a"/><line x1="31" y1="6" x2="31" y2="36" stroke="${a}" stroke-width="2"/>`;break;default:n='<circle cx="20" cy="18" r="13" fill="#e03a34" opacity="0.45"/><path d="M9 14 L14 9 L20 13 L26 9 L31 14 L29 22 L35 36 L5 36 L11 22 Z" fill="#0b0812"/><circle cx="16.5" cy="19.5" r="1.8" fill="#ffe08a"/><circle cx="23.5" cy="19.5" r="1.8" fill="#ffe08a"/>';break}const c=s?`<img class="u1-stage-boss-img" src="${r(s)}" alt="" decoding="async" loading="lazy"/>`:"";return`
    <div class="u1-stage-boss-chip ${o===11?"finale":""}" aria-hidden="true">
      <svg viewBox="0 0 40 40" class="u1-stage-boss-svg">
        <defs>
          <radialGradient id="sbBg${o}" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stop-color="${a}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#0b0e1a" stop-opacity="0.96"/>
          </radialGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#sbBg${o})"/>
        ${n}
      </svg>
      ${c}
    </div>
  `}function nr(o,e,t,i,s,a,n,c){const l=Vn(t.stages),u=l.find(T=>T.id===s)??l[0],p=t.characters[i]??de[i],h=p?.color??"#e58aa5",v=Jt(h,.34),x=hi(h),b=pi(),f=l.filter(T=>e.clearedStages[T.id]?.cleared).length,$=qa(e,u.order,t.stages[u.id]),C=ir.map(T=>`
      <button type="button" class="u1-seg-pill-btn ${T===a?"active":""}" data-diff-id="${T}">
        ${r(n(`ui.stageSelect.diff.${T}`))}
      </button>
    `).join(""),_=l.map((T,D)=>{const q=t.stages[T.id],N=qa(e,T.order,q),w=e.clearedStages[T.id],B=T.id===u.id,H=Math.round(T.durationSec/60),z=ar(T.order),K=w?.clearedDifficulties?.length??(w?.cleared?1:0),le=D%2===1?"bend-right":"bend-left",Re=T.order===11,De=w?.cleared?F("check",13):N?String(T.order):F("lock",11);let ue="";w?.cleared?ue=`<span class="u1-path-pill cleared">${r(n("ui.common.cleared"))} ${ma(K,3)}</span>`:N?ue=`<span class="u1-path-pill u1-tier-stars" aria-label="위험도">${ma(z,3)}</span>`:ue=`<span class="u1-path-pill">${r(n("ui.common.locked"))}</span>`;let pe="";if(!N&&T.order>1){const ce=`ch${String(T.order-1).padStart(2,"0")}`,Ce=bt(ce),_e=e.clearedStages[ce],he=l[T.order-2]?.durationSec??600,Me=_e&&_e.bestTimeSec>0?` (최고 ${Ie(_e.bestTimeSec)} / ${Ie(he)})`:"";pe=`<div class="u1-path-lock-note">${r(`${Ce}에서 새벽까지 버티면 해금${Me}`)}</div>`}const xe=w&&w.bestTimeSec>0?`<div class="u1-path-best">${r(n("ui.common.bestRecord"))} ${Ie(w.bestTimeSec)} · ${r(n("ui.hud.kills"))} ${Y(w.bestKills)}</div>`:pe,Pe=q?.boss,re=Pe&&t.enemies[Pe]?.name||T.bossName,m=sr(T.order,Pe,N),V=ct(`${T.id}_thumb`)??ct(`${T.id}_1`),vt=`<div class="u1-path-card-art${V?" loaded":""}" data-story-art="${r(T.id)}"${V?` style="background-image:url('${r(V)}')"`:""} aria-hidden="true"></div>`,st=Re?`<div class="u1-finale-crown-badge">${r(n("ui.stageSelect.finaleBadge"))}</div>`:"",ne=`<div class="u1-path-schedule" aria-label="등장 시간표">${Aa(T.id,t.stages,t.enemies).map(ce=>{const Ce=Math.floor(ce.atSec/60),_e=String(ce.atSec%60).padStart(2,"0"),he=ce.kind==="boss"?"마두":"소두목";return`<span class="u1-sched-item ${ce.kind==="boss"?"boss":"mid"}"><em>${Ce}:${_e}</em> ${he} ${r(ce.name)}</span>`}).join('<span class="u1-sched-sep" aria-hidden="true">·</span>')}</div>`;return`
        <div class="u1-path-node-wrap ${le} ${Re?"finale":""} ${B?"selected":""} ${w?.cleared?"cleared":""} ${N?"":"locked"}">
          <div class="u1-path-dot">${De}</div>
          <button type="button" class="u1-path-card${V?" has-story-art":""}" data-stage-id="${r(T.id)}" aria-current="${B?"true":"false"}">
            ${vt}
            ${st}
            <div class="u1-path-card-body">
              ${m}
              <div class="u1-path-card-copy">
                <div class="u1-path-card-head">
                  <span class="u1-path-title">${T.order}장 · ${r(T.name)}</span>
                  ${ue}
                </div>
                <div class="u1-path-story">${r(T.storyLine)}</div>
                <div class="u1-path-meta">
                  <span>${r(n("ui.stageSelect.bossLabel"))} ${r(re)}</span>
                  <span>${H}${r(n("ui.common.minUnit"))}</span>
                  <span>${r(T.guardianSect)}</span>
                </div>
                ${ne}
                ${xe}
              </div>
            </div>
          </button>
        </div>
      `}).join(""),M=$?`${u.order}장 · ${n("ui.stageSelect.startRun")}`:`${u.order-1}장에서 새벽까지 버티면 해금`,A=o.querySelector(".u1-scroll-body")?.scrollTop??0;o.innerHTML=`
    <div
      class="u1-screen u1-modern-bg"
      style="--sect-color:${r(h)};--sect-glow:${v};--sect-contrast:${x}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${r(n("ui.common.back"))}">
          ${F("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(n("ui.stageSelect.heading"))}</div>
          <div class="u1-topbar-sub">${r(b?"전 산문 개방 (11/11장)":n("ui.stageSelect.mapProgress",{cleared:f,total:l.length}))}</div>
        </div>
        ${p?`<span class="u1-silver-chip" style="color:${r(h)}">${r(p.name)}</span>`:'<span style="width:48px"></span>'}
      </header>

      <div class="u1-seg-pill" role="radiogroup" aria-label="${r(n("ui.stageSelect.difficultyLabel"))}">
        ${C}
      </div>
      <div class="u1-diff-caption">${r(n(`ui.stageSelect.diffDesc.${a}`))}</div>

      <div class="u1-scroll-body">
        <div class="u1-path-list u1-road-map">${_}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start" ${$?"":"disabled"}>
          ${F("play",18)}
          <span>${r(M)}</span>
        </button>
      </footer>
    </div>
  `;const E=o.querySelector(".u1-scroll-body");E&&(A>0?E.scrollTop=A:u.order>=5&&window.requestAnimationFrame(()=>{o.querySelector('[aria-current="true"]')?.scrollIntoView({block:"center"})})),o.querySelectorAll(".u1-stage-boss-img").forEach(T=>{const D=T.closest(".u1-stage-boss-chip"),q=()=>{T.classList.add("loaded"),D?.classList.add("has-real-portrait")};T.addEventListener("load",q),T.addEventListener("error",()=>T.remove()),T.complete&&T.naturalWidth>0&&q()}),Zt(()=>{o.isConnected&&o.querySelectorAll("[data-story-art]").forEach(T=>{if(T.classList.contains("loaded"))return;const D=T.dataset.storyArt;if(!D)return;const q=ct(`${D}_thumb`)??ct(`${D}_1`);q&&(T.style.backgroundImage=`url("${q}")`,T.classList.add("loaded"),T.closest(".u1-path-card")?.classList.add("has-story-art"))})}),o.querySelectorAll("[data-diff-id]").forEach(T=>{T.addEventListener("click",()=>{const D=T.dataset.diffId;D&&c.onSelectDifficulty(D)})}),o.querySelectorAll("[data-stage-id]").forEach(T=>{T.addEventListener("click",()=>{const D=T.dataset.stageId;D&&c.onSelectStage(D)})}),o.querySelector('[data-action="back"]')?.addEventListener("click",c.onBack),o.querySelector('[data-action="start"]')?.addEventListener("click",()=>{$&&c.onStartRun(u.id,a)})}const or=["full","reduced","off"],rr=["auto","low","medium","high"],lr=["normal","large","xlarge"],cr=["low","normal","high"],Ta=[{id:"red",hex:"#e54840"},{id:"orange",hex:"#ff8c24"},{id:"cyan",hex:"#22d3ee"},{id:"yellow",hex:"#facc15"}];class dr{el;t;callbacks;openState=!1;allowReset=!1;confirmReset=!1;importDrawerOpen=!1;statusNotice="";statusIsError=!1;nicknameNotice="";nicknameNoticeErr=!1;nicknameDraft="";nicknameComposing=!1;settings=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="42",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t){this.openState=!0,this.allowReset=t,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.statusIsError=!1,this.nicknameNotice="",this.nicknameNoticeErr=!1,this.nicknameDraft=this.callbacks.getAuthInfo?.().session.displayName||"",this.settings=Tt({...e}),this.el.style.display="flex",this.render()}syncSettings(e){this.settings=Tt({...e}),this.openState&&this.render()}close(){this.openState&&(this.openState=!1,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.el.style.display="none",this.el.innerHTML="")}updateSetting(e){this.settings&&(this.settings=Tt({...this.settings,...e}),this.callbacks.onChange({...this.settings}),this.render())}render(){if(!this.settings)return;const e=this.settings,t=this.t,i=or.map(w=>`
        <button type="button" class="u1-mini-seg-btn ${e.screenShake===w?"active":""}" data-shake="${w}">
          ${r(t(`ui.settings.shake.${w}`))}
        </button>
      `).join(""),s=rr.map(w=>`
        <button type="button" class="u1-mini-seg-btn ${e.quality===w?"active":""}" data-quality="${w}">
          ${r(t(`ui.settings.quality.${w}`))}
        </button>
      `).join(""),a=lr.map(w=>`
        <button type="button" class="u1-mini-seg-btn ${e.textScale===w?"active":""}" data-text-scale="${w}">
          ${r(t(`ui.settings.textScale.${w}`))}
        </button>
      `).join(""),n=cr.map(w=>`
        <button type="button" class="u1-mini-seg-btn ${e.swipeDashSensitivity===w?"active":""}" data-swipe-sens="${w}" ${e.swipeDashEnabled?"":"disabled"}>
          ${r(t(`ui.settings.swipeSens.${w}`))}
        </button>
      `).join(""),c=Ta.map(w=>`
        <button
          type="button"
          class="u1-rim-swatch-btn ${e.colorblindEnemyRim===w.id?"active":""}"
          data-enemy-rim="${w.id}"
          aria-pressed="${e.colorblindEnemyRim===w.id}"
        >
          <span class="u1-rim-dot" style="background:${w.hex};box-shadow:0 0 8px ${w.hex}"></span>
          <span>${r(t(`ui.settings.rim.${w.id}`))}</span>
        </button>
      `).join(""),l=jo(),u=Ea(),p=Ps(),h=this.callbacks.onOpenHelp?`
        <div class="u1-section-label">${r(t("ui.settings.helpSection"))}</div>
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-help">
            ${F("records",15)}
            <span>${r(t("ui.settings.openHelp"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-credits">
            ${F("trophy",15)}
            <span>${r(t("ui.settings.openCredits"))}</span>
          </button>
        </div>
      `:"",v=`
      <div class="u1-section-label">${r(t("ui.settings.pwaSection"))}</div>
      <div class="u1-save-btn-row">
        <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="fullscreen">
          ${F("fullscreen",16)}
          <span>${r(t(l?"ui.settings.exitFullscreen":"ui.settings.fullscreen"))}</span>
        </button>
        ${u?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-action="install-pwa">
                 ${F("download",16)}
                 <span>${r(t("ui.settings.installApp"))}</span>
               </button>`:""}
      </div>
      ${p?"":`<div class="u1-pwa-guide-line">${r(t(u?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</div>`}
    `,x=this.importDrawerOpen?`
        <div class="u1-import-drawer">
          <div class="u1-setting-desc" style="margin-bottom:6px">${r(t("ui.settings.importHint"))}</div>
          <div class="u1-save-btn-row" style="margin-bottom:6px">
            <label class="u1-btn u1-btn-glass u1-compact-btn" style="cursor:pointer">
              ${F("upload",15)}
              <span>${r(t("ui.settings.importFile"))}</span>
              <input type="file" accept=".json,application/json" data-ref="importFile" style="display:none"/>
            </label>
          </div>
          <textarea class="u1-save-textarea" data-ref="importText" rows="3" placeholder="내보낸 저장 기록을 여기에 붙여 넣으시오"></textarea>
          <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="width:100%;margin-top:6px" data-action="apply-import">
            <span>${r(t("ui.settings.importApply"))}</span>
          </button>
        </div>
      `:"",b=this.callbacks.getAuthInfo?.(),f=b?.session.displayName||t("ui.settings.accountGuest"),k=b?.config.serverLabel||t("ui.auth.serverLabel"),$=this.nicknameDraft||f,C=Ci($),_=this.nicknameNotice?`<div class="u1-settings-notice ${this.nicknameNoticeErr?"error":""}" data-ref="nickNotice">${r(this.nicknameNotice)}</div>`:"",M=`
      <div class="u1-section-label">${r(t("ui.settings.accountSection"))}</div>
      <div class="u1-account-card">
        <div class="u1-account-info">
          <div class="u1-account-name-row">
            <strong class="u1-account-name">${r(f)}</strong>
            ${k?`<span class="u1-test-server-badge compact">${r(k)}</span>`:""}
          </div>
          <div class="u1-setting-desc">${r(t("ui.settings.accountLinkSoon"))}</div>
        </div>
        <button type="button" class="u1-btn u1-btn-glass u1-account-link-btn" data-action="link-google">
          <span>${r(t("ui.settings.accountLinkBtn"))}</span>
        </button>
      </div>
      ${this.callbacks.onChangeNickname?`
        <div class="u1-settings-nick-box">
          <div class="u1-settings-nick-head">
            <span class="u1-setting-name">${r(t("ui.nickname.editLabel"))}</span>
            <span class="u1-nick-count ${C>gt?"over":""}" data-ref="settingsNickCount">${C} / ${gt}자</span>
          </div>
          <div class="u1-settings-nick-row">
            <input
              type="text"
              class="u1-nick-input u1-settings-nick-input"
              data-ref="settingsNickInput"
              value="${r($)}"
              placeholder="${r(t("ui.nickname.placeholder"))}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              aria-label="${r(t("ui.nickname.label"))}"
            />
            <button type="button" class="u1-btn u1-btn-glass u1-compact-btn u1-settings-nick-rand" data-action="settings-nick-random">
              <span>${r(t("ui.nickname.randomBtn"))}</span>
            </button>
            <button type="button" class="u1-btn u1-btn-sect u1-compact-btn u1-settings-nick-save" data-action="settings-nick-save">
              <span>${r(t("ui.nickname.saveBtn"))}</span>
            </button>
          </div>
          <div class="u1-setting-desc">${r(t("ui.nickname.ruleHint"))}</div>
          ${_}
        </div>
      `:""}
    `,A=this.statusNotice?`<div class="u1-settings-notice ${this.statusIsError?"error":""}">${r(this.statusNotice)}</div>`:"",E=this.allowReset?`
        <div class="u1-section-label">${r(t("ui.settings.dataSection"))}</div>
        ${A}
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="export-save">
            ${F("download",15)}
            <span>${r(t("ui.settings.exportSave"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="toggle-import">
            ${F("upload",15)}
            <span>${r(t("ui.settings.importSave"))}</span>
          </button>
        </div>
        ${x}
        <button type="button" class="u1-btn ${this.confirmReset?"u1-btn-danger":"u1-btn-glass"} u1-compact-btn" style="width:100%;margin-top:6px" data-action="reset-save">
          <span>${r(this.confirmReset?t("ui.settings.resetConfirm"):t("ui.settings.resetSave"))}</span>
        </button>
      `:"";this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${r(t("ui.settings.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(t("ui.common.close"))}">
            ${F("close",18)}
          </button>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-section-label">${r(t("ui.settings.soundSection"))}</div>

          <div class="u1-audio-bus-card ${e.bgmEnabled&&!e.muted?"":"is-off"}">
            <div class="u1-audio-bus-top">
              <div class="u1-audio-bus-label-wrap">
                <span class="u1-audio-bus-ico">${F(e.bgmEnabled&&!e.muted?"musicOn":"musicOff",18)}</span>
                <div>
                  <div class="u1-setting-name">${r(t("ui.audio.bgmLabel"))}</div>
                  <div class="u1-audio-bus-pct u1-tabular-num" data-ref="bgmPctLabel">${Math.round(e.bgmVolume*100)}%${e.bgmEnabled&&!e.muted?"":` · ${r(t("ui.audio.stateOff"))}`}</div>
                </div>
              </div>
              <button type="button" class="u1-switch u1-switch-lg ${e.bgmEnabled&&!e.muted?"on":""}" data-toggle="bgmEnabled" role="switch" aria-checked="${e.bgmEnabled&&!e.muted}" aria-label="${r(t("ui.audio.bgmLabel"))}"></button>
            </div>
            <input type="range" class="u1-slider u1-audio-bus-slider" min="0" max="100" value="${Math.round(e.bgmVolume*100)}" data-range="bgmVolume" ${e.muted||!e.bgmEnabled?"disabled":""}/>
          </div>

          <div class="u1-audio-bus-card ${e.sfxEnabled&&!e.muted?"":"is-off"}">
            <div class="u1-audio-bus-top">
              <div class="u1-audio-bus-label-wrap">
                <span class="u1-audio-bus-ico">${F(e.sfxEnabled&&!e.muted?"sfxOn":"sfxOff",18)}</span>
                <div>
                  <div class="u1-setting-name">${r(t("ui.audio.sfxLabel"))}</div>
                  <div class="u1-audio-bus-pct u1-tabular-num" data-ref="sfxPctLabel">${Math.round(e.sfxVolume*100)}%${e.sfxEnabled&&!e.muted?"":` · ${r(t("ui.audio.stateOff"))}`}</div>
                </div>
              </div>
              <button type="button" class="u1-switch u1-switch-lg ${e.sfxEnabled&&!e.muted?"on":""}" data-toggle="sfxEnabled" role="switch" aria-checked="${e.sfxEnabled&&!e.muted}" aria-label="${r(t("ui.audio.sfxLabel"))}"></button>
            </div>
            <input type="range" class="u1-slider u1-audio-bus-slider" min="0" max="100" value="${Math.round(e.sfxVolume*100)}" data-range="sfxVolume" ${e.muted||!e.sfxEnabled?"disabled":""}/>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${r(t("ui.settings.mute"))} <kbd class="u1-inline-kbd">M</kbd></span>
            <button type="button" class="u1-switch ${e.muted?"on":""}" data-toggle="muted" role="switch" aria-checked="${e.muted}" aria-label="${r(t("ui.settings.mute"))}"></button>
          </div>

          <div class="u1-section-label">${r(t("ui.settings.accessSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${r(t("ui.settings.textScale"))}</span>
            <div class="u1-mini-seg u1-mini-seg-full">${a}</div>
          </div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${r(t("ui.settings.colorblindRim"))}</span>
            <div class="u1-rim-swatches">${c}</div>
          </div>

          <div class="u1-section-label">${r(t("ui.settings.visualSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${r(t("ui.settings.quality"))}</span>
            <div class="u1-mini-seg u1-mini-seg-4">${s}</div>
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
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${r(t("ui.settings.bloodEffect"))}</div>
              <div class="u1-setting-desc">${r(t("ui.settings.bloodEffectDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.bloodEffect!==!1?"on":""}" data-toggle="bloodEffect" role="switch" aria-checked="${e.bloodEffect!==!1}" aria-label="${r(t("ui.settings.bloodEffect"))}"></button>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${r(t("ui.settings.vibration"))}</span>
            <button type="button" class="u1-switch ${e.vibration?"on":""}" data-toggle="vibration" role="switch" aria-checked="${e.vibration}" aria-label="${r(t("ui.settings.vibration"))}"></button>
          </div>

          <div class="u1-section-label">${r(t("ui.settings.controlSection"))}</div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${r(t("ui.settings.swipeDash"))}</div>
              <div class="u1-setting-desc">${r(t("ui.settings.swipeDashDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.swipeDashEnabled?"on":""}" data-toggle="swipeDashEnabled" role="switch" aria-checked="${e.swipeDashEnabled}" aria-label="${r(t("ui.settings.swipeDash"))}"></button>
          </div>

          <div class="u1-setting-row ${e.swipeDashEnabled?"":"u1-setting-disabled"}">
            <span class="u1-setting-name">${r(t("ui.settings.swipeSens"))}</span>
            <div class="u1-mini-seg">${n}</div>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${r(t("ui.settings.leftHandMode"))}</div>
              <div class="u1-setting-desc">${r(t("ui.settings.leftHandDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.leftHandMode?"on":""}" data-toggle="leftHandMode" role="switch" aria-checked="${e.leftHandMode}" aria-label="${r(t("ui.settings.leftHandMode"))}"></button>
          </div>

          ${Rs(t)}

          ${h}
          ${v}
          ${M}
          ${E}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(t("ui.common.confirm"))}</span>
          </button>
        </div>
      </div>
    `,this.el.querySelectorAll('[data-action="close"]').forEach(w=>{w.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-toggle]").forEach(w=>{w.addEventListener("click",()=>{const B=w.dataset.toggle;if(this.settings){if((B==="bgmEnabled"||B==="sfxEnabled")&&this.settings.muted){this.updateSetting({muted:!1,[B]:!0});return}this.updateSetting({[B]:!this.settings[B]})}})}),this.el.querySelectorAll("[data-swipe-sens]").forEach(w=>{w.addEventListener("click",()=>{const B=w.dataset.swipeSens;this.updateSetting({swipeDashSensitivity:B})})}),this.el.querySelectorAll("[data-range]").forEach(w=>{w.addEventListener("input",()=>{const B=w.dataset.range,H=Math.max(0,Math.min(1,Number(w.value)/100));if(!this.settings)return;this.settings=Tt({...this.settings,[B]:H}),this.callbacks.onChange({...this.settings});const z=B==="sfxVolume"?"sfxPctLabel":"bgmPctLabel",K=this.el.querySelector(`[data-ref="${z}"]`);K&&(K.textContent=`${Math.round(H*100)}%`)})}),this.el.querySelectorAll("[data-shake]").forEach(w=>{w.addEventListener("click",()=>{const B=w.dataset.shake;this.updateSetting({screenShake:B})})}),this.el.querySelectorAll("[data-quality]").forEach(w=>{w.addEventListener("click",()=>{const B=w.dataset.quality;this.updateSetting({quality:B})})}),this.el.querySelectorAll("[data-text-scale]").forEach(w=>{w.addEventListener("click",()=>{const B=w.dataset.textScale;this.updateSetting({textScale:B})})}),this.el.querySelectorAll("[data-enemy-rim]").forEach(w=>{w.addEventListener("click",()=>{const B=w.dataset.enemyRim;this.updateSetting({colorblindEnemyRim:B})})}),this.el.querySelector('[data-action="open-help"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("controls")}),this.el.querySelector('[data-action="open-credits"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("credits")}),this.el.querySelector('[data-action="link-google"]')?.addEventListener("click",()=>{Promise.resolve(this.callbacks.onLinkGoogle?.()??t("ui.auth.googleSoon")).then(w=>{this.statusNotice=w||t("ui.auth.googleSoon"),this.statusIsError=!1,this.openState&&this.render()})});const T=this.el.querySelector('[data-ref="settingsNickInput"]'),D=this.el.querySelector('[data-ref="settingsNickCount"]'),q=w=>{this.nicknameDraft=w;const B=Ci(w);D&&(D.textContent=`${B} / ${gt}자`,D.classList.toggle("over",B>gt))};T&&(T.addEventListener("compositionstart",()=>{this.nicknameComposing=!0}),T.addEventListener("compositionend",()=>{this.nicknameComposing=!1,q(T.value)}),T.addEventListener("input",()=>{q(T.value)}),T.addEventListener("keydown",w=>{w.key==="Enter"&&!this.nicknameComposing&&(w.preventDefault(),this.el.querySelector('[data-action="settings-nick-save"]')?.click())})),this.el.querySelector('[data-action="settings-nick-random"]')?.addEventListener("click",()=>{const w=Ms(this.nicknameDraft);this.nicknameDraft=w,T&&(T.value=w,q(w))}),this.el.querySelector('[data-action="settings-nick-save"]')?.addEventListener("click",()=>{if(this.nicknameComposing)return;const w=T?T.value:this.nicknameDraft,B=Rt(w);if(!B.valid||!B.cleaned){this.nicknameNotice=B.error||t("ui.nickname.invalidFallback"),this.nicknameNoticeErr=!0,this.render();return}Promise.resolve(this.callbacks.onChangeNickname?.(B.cleaned)).then(H=>{H&&H.ok?(this.nicknameDraft=H.nickname||B.cleaned||this.nicknameDraft,this.nicknameNotice=t("ui.nickname.savedDone",{name:this.nicknameDraft}),this.nicknameNoticeErr=!1):(this.nicknameNotice=H?.error||t("ui.nickname.invalidFallback"),this.nicknameNoticeErr=!0),this.openState&&this.render()})}),this.el.querySelector('[data-action="fullscreen"]')?.addEventListener("click",()=>{Uo().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="install-pwa"]')?.addEventListener("click",()=>{Ns().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="export-save"]')?.addEventListener("click",()=>{const w=this.callbacks.onExportSave();try{const B=new Blob([w],{type:"application/json"}),H=URL.createObjectURL(B),z=document.createElement("a");z.href=H,z.download="gupa-survivors-save.json",document.body.appendChild(z),z.click(),z.remove(),window.setTimeout(()=>URL.revokeObjectURL(H),1e3)}catch{}navigator.clipboard?.writeText&&navigator.clipboard.writeText(w).catch(()=>{}),this.statusNotice=t("ui.settings.exportDone"),this.statusIsError=!1,this.render()}),this.el.querySelector('[data-action="toggle-import"]')?.addEventListener("click",()=>{this.importDrawerOpen=!this.importDrawerOpen,this.statusNotice="",this.render()});const N=this.el.querySelector('[data-ref="importFile"]');N?.addEventListener("change",()=>{const w=N.files?.[0];w&&w.text().then(B=>{const H=this.el.querySelector('[data-ref="importText"]');H&&(H.value=B)})}),this.el.querySelector('[data-action="apply-import"]')?.addEventListener("click",()=>{const B=this.el.querySelector('[data-ref="importText"]')?.value.trim()??"";if(!B){this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render();return}this.callbacks.onImportSave(B)?(this.importDrawerOpen=!1,this.statusNotice=t("ui.settings.importSuccess"),this.statusIsError=!1,this.render()):(this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render())}),this.el.querySelector('[data-action="reset-save"]')?.addEventListener("click",()=>{this.confirmReset?(this.confirmReset=!1,this.callbacks.onResetSave()):(this.confirmReset=!0,this.render())})}}function fs(o,e){return o===0?`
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
    `:o===1?`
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
  `}function ur(o,e,t,i,s,a){const n=at.find($=>$.id===e)??at[0],c=i.characters[t]??de[t]??de.huashan,l=c.color,u=Jt(l,.38),p=hi(l),h=[1,2,3].map($=>{const C=`story.${e}.cut${$}`,_=s(C);return _!==C?_:$===1?`${n.order}장 ${n.name}. 붉은 달빛이 산문을 덮쳤다.`:$===2?`마두 ${n.bossName}의 무리가 사방에서 밀려온다.`:`${c.sect} ${c.name}, 동이 틀 때까지 이 자리를 지켜 내라.`}),v=e==="ch01"||!!(ct(`${e}_2`)||ct(`${e}_3`));let x=0;function b($,C,_){Zt(()=>{if(!C||!C.isConnected)return;const A=ct(_);if(!A||C.querySelector("img"))return;const E=document.createElement("img");E.className="u1-story-photo",E.alt="",E.decoding="async",E.onload=()=>{E.classList.add("loaded"),$?.classList.add("has-story-photo")},E.onerror=()=>E.remove(),E.src=A,C.appendChild(E)})}function f(){const $=h.map((B,H)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${H===0?"active":""}" data-seg="${H}"></div></div>`).join("");o.innerHTML=`
      <div
        class="u1-screen u1-story-screen is-single-art"
        style="--sect-color:${r(l)};--sect-glow:${u};--sect-contrast:${p}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns single-art" data-ref="kenBurns">
            ${fs(0,l)}
          </div>
          <div class="u1-story-disciple-wrap u1-story-disciple-hidden" data-ref="discipleWrap">
            ${He(c.id??t,l,c.secondaryColor,"hero",c.name,!1)}
          </div>
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${$}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${n.order}장 · ${r(n.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${r(s("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num" data-ref="stepNum">1 / ${h.length}</span>
            <span class="u1-story-tap-hint" data-ref="tapHint">${r(s("ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text" data-ref="storyText">${r(h[0])}</p>
          <div data-ref="beginSlot"></div>
        </footer>
      </div>
    `,dt(o);const C=o.querySelector(".u1-story-stage"),_=o.querySelector('[data-ref="kenBurns"]');b(C,_,`${e}_1`);const M=o.querySelector('[data-ref="stepNum"]'),A=o.querySelector('[data-ref="tapHint"]'),E=o.querySelector('[data-ref="storyText"]'),T=o.querySelector('[data-ref="beginSlot"]'),D=o.querySelector('[data-ref="discipleWrap"]'),q=o.querySelectorAll("[data-seg]"),N=()=>{const B=x===h.length-1;q.forEach((H,z)=>{H.classList.toggle("done",z<x),H.classList.toggle("active",z===x)}),M&&(M.textContent=`${x+1} / ${h.length}`),A&&(A.textContent=s(B?"ui.story.begin":"ui.story.tapToNext")),E&&(E.classList.remove("u1-story-line-enter"),E.offsetWidth,E.textContent=h[x],E.classList.add("u1-story-line-enter")),D&&D.classList.toggle("u1-story-disciple-hidden",!B),T&&(T.innerHTML=B?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
               <span>${r(s("ui.story.begin"))}</span>
             </button>`:"",T.querySelector('[data-action="next"]')?.addEventListener("click",H=>{H.stopPropagation(),a.onComplete()}))},w=()=>{x<h.length-1?(x+=1,N()):a.onComplete()};o.querySelector('[data-action="skip"]')?.addEventListener("click",B=>{B.stopPropagation(),a.onSkip()}),o.querySelectorAll('[data-action="advance"]').forEach(B=>{B.addEventListener("click",w)})}function k(){const $=`${e}_${x+1}`,C=x===h.length-1,_=h.map((D,q)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${q<x?"done":q===x?"active":""}"></div></div>`).join(""),M=x===2?`<div class="u1-story-disciple-wrap">${He(c.id??t,l,c.secondaryColor,"hero",c.name,!1)}</div>`:"";o.innerHTML=`
      <div
        class="u1-screen u1-story-screen"
        style="--sect-color:${r(l)};--sect-glow:${u};--sect-contrast:${p}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns" data-ref="kenBurns">
            ${fs(x,l)}
          </div>
          ${M}
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${_}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${n.order}장 · ${r(n.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${r(s("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num">${x+1} / ${h.length}</span>
            <span class="u1-story-tap-hint">${r(s(C?"ui.story.begin":"ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text">${r(h[x])}</p>
          ${C?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                   <span>${r(s("ui.story.begin"))}</span>
                 </button>`:""}
        </footer>
      </div>
    `,dt(o);const A=o.querySelector(".u1-story-stage"),E=o.querySelector('[data-ref="kenBurns"]');b(A,E,$);const T=()=>{x<h.length-1?(x+=1,k()):a.onComplete()};o.querySelector('[data-action="skip"]')?.addEventListener("click",D=>{D.stopPropagation(),a.onSkip()}),o.querySelector('[data-action="next"]')?.addEventListener("click",D=>{D.stopPropagation(),T()}),o.querySelectorAll('[data-action="advance"]').forEach(D=>{D.addEventListener("click",T)})}v?k():f()}const gs="gupa-u1-styles",ms="gupa-u1-fonts",bs="gupa-u1-pretendard";function pr(){if(typeof document>"u")return;if(!document.getElementById(bs)){const t=document.createElement("link");t.id=bs,t.rel="stylesheet",t.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",document.head.appendChild(t)}if(!document.getElementById(ms)){const t=document.createElement("link");t.id=ms,t.rel="stylesheet",t.href="https://fonts.googleapis.com/css2?family=Yeon+Sung&display=swap",document.head.appendChild(t)}const o=document.getElementById(gs);if(o){o.textContent=xs;return}const e=document.createElement("style");e.id=gs,e.textContent=xs,document.head.appendChild(e)}const xs=`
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

/* =====================================================================
   24. U1_16 SOLO ('독행') PERKS CARD, COMPANION CADENCE TAG,
       RESULT SOLO/COMPANION BADGE & LOW-HP (<30%) RED FEET BAR PULSE
   ===================================================================== */
.u1-comp-big-avatar.solo-crest {
  border-color: #f5b95b;
  background: radial-gradient(circle at 35% 28%, rgba(245, 185, 91, 0.34), rgba(20, 14, 24, 0.96) 78%);
  color: #ffe299;
  box-shadow: 0 0 24px -4px rgba(245, 185, 91, 0.72), 0 6px 16px rgba(0, 0, 0, 0.45);
}

.u1-solo-perks-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
}

.u1-solo-perk {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 8px 6px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.u1-solo-perk.silver {
  background: rgba(245, 185, 91, 0.13);
  border-color: rgba(245, 185, 91, 0.4);
}

.u1-solo-perk.xp {
  background: rgba(60, 212, 168, 0.12);
  border-color: rgba(60, 212, 168, 0.36);
}

.u1-solo-perk.ult {
  background: rgba(229, 98, 92, 0.14);
  border-color: rgba(229, 98, 92, 0.42);
}

.u1-solo-perk-k {
  font-size: 10.5px;
  font-weight: 700;
  color: rgba(235, 240, 255, 0.78);
}

.u1-solo-perk-v {
  font-size: 15px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: -0.01em;
}

.u1-solo-perk.silver .u1-solo-perk-v {
  color: #ffe08a;
}

.u1-solo-perk.xp .u1-solo-perk-v {
  color: #7df0cc;
}

.u1-solo-perk.ult .u1-solo-perk-v {
  color: #ff9c96;
}

.u1-comp-tile-avatar.solo {
  border-style: solid;
  border-color: rgba(245, 185, 91, 0.65);
  background: radial-gradient(circle at 35% 30%, rgba(245, 185, 91, 0.28), rgba(14, 16, 28, 0.94));
  color: #ffe08a;
}

.u1-comp-tile-solo-stats {
  font-size: 9.5px;
  font-weight: 800;
  color: #ffe08a;
  white-space: nowrap;
}

.u1-comp-tile-joint {
  margin-top: 1px;
  padding: 2px 6px;
  border-radius: 999px;
  background: rgba(255, 209, 102, 0.13);
  border: 1px solid rgba(255, 209, 102, 0.28);
  color: #ffe4a1;
  font-size: 9px;
  font-weight: 800;
  white-space: nowrap;
}

.u1-comp-tile-joint.solo {
  background: rgba(229, 98, 92, 0.18);
  border-color: rgba(229, 98, 92, 0.36);
  color: #ffb2ad;
}

/* Result Screen Solo / Companion Mode Badge */
.u1-result-mode-badge {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  max-width: 100%;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(12, 16, 30, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
}

.u1-result-mode-badge.solo {
  border-color: rgba(245, 185, 91, 0.45);
  background: linear-gradient(90deg, rgba(46, 32, 18, 0.84), rgba(18, 20, 34, 0.84));
}

.u1-result-mode-badge.ally {
  border-color: var(--ally-color, rgba(255, 209, 102, 0.45));
  background: linear-gradient(90deg, rgba(20, 26, 44, 0.88), rgba(14, 18, 32, 0.86));
}

.u1-result-mode-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  overflow: hidden;
  border: 1.5px solid var(--ally-color, #ffe08a);
  flex-shrink: 0;
}

.u1-result-mode-avatar .u1-portrait-frame {
  width: 100%;
  height: 100%;
}

.u1-result-mode-pill {
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--ally-color, #e58aa5);
  color: #0d111e;
  font-size: 10px;
  font-weight: 900;
  line-height: 1.2;
}

.u1-result-mode-pill.solo {
  background: linear-gradient(90deg, #f5b95b, #ffcf7d);
  color: #1a1208;
}

.u1-result-mode-name {
  font-size: 11.5px;
  font-weight: 800;
  color: #ffffff;
}

.u1-result-mode-meta {
  font-size: 10.5px;
  font-weight: 700;
  color: rgba(235, 240, 255, 0.86);
}

/* Low-HP (< 30%) Crimson Pulse on Hero Feet HP Bar */
@keyframes u1FeetHpDangerPulse {
  0%, 100% {
    transform: scaleY(1);
    box-shadow:
      0 0 0 1px rgba(255, 76, 76, 0.72),
      0 0 10px rgba(224, 38, 44, 0.75);
  }
  50% {
    transform: scaleY(1.36);
    box-shadow:
      0 0 0 1.5px rgba(255, 132, 128, 0.96),
      0 0 18px rgba(255, 46, 54, 0.98);
  }
}

.u1-feet-hp.low-hp-pulse .u1-feet-hp-track {
  background: rgba(48, 8, 14, 0.9);
  animation: u1FeetHpDangerPulse 0.72s ease-in-out infinite;
}

.u1-feet-hp.low-hp-pulse .u1-feet-hp-fill {
  background: linear-gradient(90deg, #c91828, #ff474c, #ff8585);
}

/* =====================================================================
   25. U1_17 SWIPE-DASH GESTURE GUIDE (3s ONCE), COMPACT COOLDOWN DASH ORB,
       CONTROLS TABLE TECHNIQUES (E1_59) & SWIPE SETTINGS
   ===================================================================== */
.u1-dash-btn.u1-dash-compact {
  width: 48px;
  height: 48px;
  min-width: 44px;
  min-height: 44px;
  background: rgba(12, 18, 34, 0.72);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.u1-dash-btn.u1-dash-compact .u1-orb-inner {
  gap: 1px;
}

.u1-dash-btn.u1-dash-compact .u1-dash-compact-label {
  font-size: 9px;
  letter-spacing: -0.02em;
  opacity: 0.88;
}

.u1-dash-btn.u1-dash-compact .u1-orb-cd-mask {
  font-size: 13px;
  font-weight: 900;
}

.u1-orb-keycap.dash-compact {
  bottom: -7px;
  height: 15px;
  padding: 0 5px;
  font-size: 8.5px;
}

/* First-run 3-second animated finger swipe-to-dash guide */
@keyframes u1SwipeFingerFlick {
  0% {
    transform: translate(0px, 2px) scale(0.96);
    opacity: 0;
  }
  16% {
    transform: translate(4px, 0px) scale(1);
    opacity: 1;
  }
  64% {
    transform: translate(52px, -4px) scale(0.94);
    opacity: 1;
  }
  84% {
    transform: translate(58px, -3px) scale(0.9);
    opacity: 0;
  }
  100% {
    transform: translate(0px, 2px) scale(0.96);
    opacity: 0;
  }
}

@keyframes u1SwipeTrailGlow {
  0%, 100% {
    opacity: 0.3;
  }
  45%, 70% {
    opacity: 1;
  }
}

.u1-swipe-guide {
  position: absolute;
  left: 50%;
  bottom: 144px;
  transform: translateX(-50%);
  z-index: 20;
  max-width: calc(100% - 28px);
  padding: 8px 13px 8px 10px;
  border-radius: 16px;
  background: rgba(10, 15, 29, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1.5px solid rgba(96, 232, 192, 0.46);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.52), 0 0 22px -6px rgba(96, 232, 192, 0.45);
  display: flex;
  align-items: center;
  gap: 10px;
  pointer-events: none;
  transition: opacity 240ms ease, transform 240ms ease;
}

.u1-swipe-guide.fading {
  opacity: 0;
  transform: translateX(-50%) translateY(8px);
}

.u1-swipe-guide-anim {
  flex-shrink: 0;
  width: 78px;
  height: 36px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(96, 232, 192, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.u1-swipe-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.u1-swipe-finger {
  animation: u1SwipeFingerFlick 1.18s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

.u1-swipe-trail,
.u1-swipe-chev {
  animation: u1SwipeTrailGlow 1.18s ease-in-out infinite;
}

.u1-swipe-guide-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.u1-swipe-guide-title {
  font-size: 12.5px;
  font-weight: 900;
  color: #ffffff;
  white-space: nowrap;
}

.u1-swipe-guide-sub {
  font-size: 10.5px;
  font-weight: 700;
  color: #8bf2d2;
  white-space: nowrap;
}

/* Updated Controls Table (wide swipe-dash row + E1_59 2-row techniques) */
.u1-ctrl-item {
  flex-direction: column;
  align-items: stretch;
  gap: 3px;
}

.u1-ctrl-item.wide {
  grid-column: 1 / -1;
}

.u1-ctrl-main-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.u1-ctrl-sub {
  font-size: 10px;
  font-weight: 600;
  color: rgba(186, 236, 218, 0.86);
  line-height: 1.3;
  word-break: keep-all;
}

.u1-ctrl-tech-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 8px;
}

.u1-ctrl-tech-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(255, 209, 102, 0.065);
  border: 1px solid rgba(255, 209, 102, 0.18);
}

.u1-ctrl-tech-tag {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(255, 209, 102, 0.18);
  color: #ffe299;
  font-size: 10px;
  font-weight: 800;
  white-space: nowrap;
}

.u1-ctrl-tech-desc {
  font-size: 11px;
  font-weight: 600;
  color: rgba(238, 242, 255, 0.88);
  line-height: 1.3;
  word-break: keep-all;
}

.u1-setting-row.u1-setting-disabled {
  opacity: 0.45;
  pointer-events: none;
}

@media (orientation: landscape) and (max-height: 520px) {
  .u1-swipe-guide {
    bottom: 46px;
    padding: 6px 10px;
  }
  .u1-dash-btn.u1-dash-compact {
    width: 44px;
    height: 44px;
  }
}

/* =====================================================================
   26. U1_18 CHAPTER / RUN ENTRY TRANSITION LOADER (0.3s FADE, ZERO FLASH)
   ===================================================================== */
.u1-chap-loader {
  position: absolute;
  inset: 0;
  z-index: 56;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding:
    calc(30px + env(safe-area-inset-top, 0px))
    calc(20px + env(safe-area-inset-right, 0px))
    calc(24px + env(safe-area-inset-bottom, 0px))
    calc(20px + env(safe-area-inset-left, 0px));
  background: #080b14;
  color: #f4efe6;
  overflow: hidden;
  pointer-events: auto;
  opacity: 0;
  transition: opacity 300ms ease;
}

.u1-chap-loader.visible {
  opacity: 1;
}

.u1-chap-loader.leaving {
  opacity: 0;
  pointer-events: none;
}

.u1-chap-loader-bg {
  position: absolute;
  inset: -6%;
  background:
    radial-gradient(circle at 50% 24%, rgba(196, 44, 48, 0.34), rgba(10, 14, 26, 0.96) 72%);
  background-size: cover;
  background-position: center 28%;
  filter: blur(5px) brightness(0.42) saturate(1.06);
  transform: scale(1.06);
  pointer-events: none;
}

.u1-chap-loader-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 34%, rgba(214, 54, 56, 0.18), transparent 52%),
    linear-gradient(180deg, rgba(7, 10, 18, 0.72) 0%, rgba(7, 10, 18, 0.36) 44%, rgba(7, 10, 18, 0.92) 100%);
  pointer-events: none;
}

.u1-chap-loader-center {
  position: relative;
  z-index: 2;
  margin: auto 0;
  width: 100%;
  max-width: 332px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.u1-chap-portrait-ring {
  width: 78px;
  height: 78px;
  border-radius: 50%;
  overflow: hidden;
  border: 2.5px solid var(--sect-color, #f5c66c);
  box-shadow: 0 0 28px -4px var(--sect-color, #f5c66c), 0 8px 24px rgba(0, 0, 0, 0.65);
  background: #101526;
  margin-bottom: 12px;
}

.u1-chap-portrait-ring .u1-portrait-frame {
  width: 100%;
  height: 100%;
}

.u1-chap-order-pill {
  padding: 3px 12px;
  border-radius: 999px;
  border: 1px solid rgba(245, 198, 108, 0.45);
  background: rgba(12, 16, 28, 0.76);
  color: #f5c66c;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  margin-bottom: 6px;
}

.u1-chap-title {
  font-family: var(--font-title, 'Nanum Brush Script', 'Gungsuh', serif);
  font-size: clamp(32px, 8vw, 42px);
  font-weight: 900;
  line-height: 1.08;
  color: #fff6e6;
  text-shadow: 0 4px 18px rgba(0, 0, 0, 0.85);
}

.u1-chap-sect-sub {
  margin-top: 4px;
  font-size: 12.5px;
  font-weight: 700;
  color: rgba(240, 244, 255, 0.86);
}

.u1-chap-ally-chip {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(12, 16, 28, 0.76);
  border: 1px solid var(--ally-color, rgba(245, 198, 108, 0.4));
  color: #f5e6c8;
  font-size: 11px;
  font-weight: 700;
}

.u1-chap-ally-chip.solo {
  border-color: rgba(245, 185, 91, 0.45);
  color: #ffe08a;
}

.u1-chap-ally-avatar {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.u1-chap-ally-avatar .u1-portrait-frame {
  width: 100%;
  height: 100%;
}

.u1-chap-progress-box {
  margin-top: 22px;
}

.u1-chap-tip {
  max-width: 344px;
}

/* =====================================================================
   27. U1_19 ENTRY LOGIN GATE ('들어가기' 창), GOOGLE BRAND BUTTON,
       'TEST 서버' BADGE (MODAL & TITLE CORNER) & SETTINGS ACCOUNT CARD
   ===================================================================== */
.u1-title-top-actions {
  justify-content: space-between;
  align-items: center;
  width: 100%;
  left: 0;
  right: 0;
  padding: 0 14px;
}

.u1-title-ver-corner {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(10, 14, 26, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  pointer-events: auto;
}

.u1-title-ver-num {
  font-size: 10.5px;
  font-weight: 800;
  color: rgba(235, 240, 255, 0.72);
  letter-spacing: 0.02em;
}

.u1-test-server-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(239, 78, 74, 0.82);
  background: rgba(168, 28, 34, 0.22);
  color: #ff9c96;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.05em;
  line-height: 1.25;
  white-space: nowrap;
}

.u1-test-server-badge.compact {
  padding: 1.5px 6px;
  font-size: 9.5px;
}

.u1-login-backdrop {
  position: fixed;
  inset: 0;
  z-index: 48;
  display: flex;
  align-items: center;
  justify-content: center;
  padding:
    calc(20px + env(safe-area-inset-top, 0px))
    calc(18px + env(safe-area-inset-right, 0px))
    calc(20px + env(safe-area-inset-bottom, 0px))
    calc(18px + env(safe-area-inset-left, 0px));
  background: rgba(6, 9, 18, 0.76);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  pointer-events: auto;
  animation: u1FadeIn 220ms ease-out;
}

.u1-login-card {
  width: 100%;
  max-width: 344px;
  padding: 24px 20px 20px;
  border-radius: 22px;
  background:
    radial-gradient(circle at 50% 0%, rgba(214, 54, 56, 0.2), transparent 56%),
    linear-gradient(180deg, rgba(22, 28, 48, 0.96) 0%, rgba(12, 16, 30, 0.98) 100%);
  border: 1px solid rgba(245, 198, 108, 0.28);
  box-shadow: 0 24px 54px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: center;
}

.u1-login-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.u1-login-seal {
  padding: 2px 11px;
  border-radius: 999px;
  border: 1px solid rgba(245, 198, 108, 0.45);
  background: rgba(16, 14, 24, 0.74);
  color: #f5c66c;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.u1-login-title {
  margin: 0;
  font-family: var(--font-title, 'Nanum Brush Script', 'Gungsuh', serif);
  font-size: 32px;
  font-weight: 900;
  color: #fff6e6;
  line-height: 1.1;
}

.u1-login-sub {
  margin: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: rgba(235, 240, 255, 0.78);
  word-break: keep-all;
}

.u1-login-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Official Google Sign-In Brand Button (Light Theme: #FFFFFF bg, #747775 border, #1F1F1F text, 12px gap) */
.u1-google-signin-btn {
  width: 100%;
  min-height: 46px;
  padding: 10px 16px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #747775;
  color: #1f1f1f;
  font-family: 'Roboto', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.01em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.24);
  transition: background 140ms ease, transform 120ms ease, box-shadow 140ms ease;
}

.u1-google-signin-btn:hover {
  background: #f8f9fa;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.u1-google-signin-btn:active {
  background: #eeeeee;
  transform: scale(0.985);
}

.u1-google-g-icon {
  flex-shrink: 0;
  display: block;
}

.u1-google-signin-label {
  line-height: 1.2;
}

.u1-guest-signin-btn {
  width: 100%;
  min-height: 46px;
  border-radius: 12px;
  font-size: 14.5px;
}

.u1-login-inline-msg {
  padding: 7px 10px;
  border-radius: 10px;
  background: rgba(245, 198, 108, 0.14);
  border: 1px solid rgba(245, 198, 108, 0.36);
  color: #ffe299;
  font-size: 12px;
  font-weight: 700;
}

.u1-login-server-box {
  margin-top: 2px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.u1-login-server-note {
  margin: 0;
  font-size: 11px;
  font-weight: 600;
  color: rgba(235, 224, 224, 0.74);
  line-height: 1.35;
  word-break: keep-all;
}

/* Settings Modal Account Card */
.u1-account-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-account-info {
  min-width: 0;
  flex: 1 1 auto;
}

.u1-account-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
}

.u1-account-name {
  font-size: 13.5px;
  font-weight: 800;
  color: #ffffff;
}

.u1-account-link-btn {
  flex-shrink: 0;
  padding: 7px 11px !important;
  min-height: 34px !important;
  font-size: 11.5px !important;
}

/* =====================================================================
   28. U1_20 ADDITIONS: Nickname Setup/Edit ('닉네임') & Ranking Modal ('강호 순위')
   ===================================================================== */

/* Title corner: v0.1 + TEST 서버 + 닉네임 pill & top-right action pills */
.u1-title-ver-corner {
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
}

.u1-title-ver-line {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.u1-title-nick-pill {
  display: inline-flex;
  align-items: center;
  max-width: 152px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid rgba(245, 198, 108, 0.34);
  background: rgba(14, 18, 34, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #fff2d6;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: transform 140ms var(--ease-spring), border-color 160ms ease;
}

.u1-title-nick-pill:active {
  transform: scale(0.95);
}

.u1-title-top-right-btns {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  pointer-events: auto;
}

.u1-title-ranking-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 34px;
  padding: 0 11px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(245, 198, 108, 0.24), rgba(18, 24, 44, 0.78));
  border: 1px solid rgba(245, 198, 108, 0.5);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #ffe5a8;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.36);
  transition: transform 150ms var(--ease-spring), border-color 150ms ease;
}

.u1-title-ranking-btn:active {
  transform: scale(0.95);
}

/* Login Step 2 ('닉네임 정하기') + Mobile Virtual Keyboard Safety */
.u1-login-backdrop {
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.u1-login-backdrop.kb-open {
  align-items: flex-start;
  padding-top: calc(14px + env(safe-area-inset-top, 0px));
  padding-bottom: var(--u1-kb-pad, 240px);
}

.u1-nick-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-align: left;
}

.u1-nick-input-row {
  display: flex;
  align-items: stretch;
  gap: 8px;
}

.u1-nick-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 44px;
  padding: 0 13px;
  border-radius: 12px;
  border: 1.5px solid rgba(245, 198, 108, 0.42);
  background: rgba(8, 12, 24, 0.82);
  color: #ffffff;
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 700;
  outline: none;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.u1-nick-input:focus {
  border-color: #f5c66c;
  box-shadow: 0 0 0 3px rgba(245, 198, 108, 0.2);
}

.u1-nick-input::placeholder {
  color: rgba(210, 218, 238, 0.46);
  font-weight: 600;
  font-size: 13px;
}

.u1-nick-random-btn {
  flex-shrink: 0;
  min-width: 68px;
  min-height: 44px !important;
  padding: 0 12px !important;
  border-radius: 12px !important;
  font-size: 13px !important;
  font-weight: 800;
}

.u1-nick-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  line-height: 1.3;
}

.u1-nick-hint {
  color: rgba(218, 224, 242, 0.68);
  word-break: keep-all;
}

.u1-nick-count {
  flex-shrink: 0;
  font-weight: 800;
  color: #f5c66c;
  font-variant-numeric: tabular-nums;
}

.u1-nick-count.over {
  color: #ff8c86;
}

.u1-nick-error {
  padding: 7px 10px;
  border-radius: 10px;
  background: rgba(224, 71, 66, 0.18);
  border: 1px solid rgba(255, 120, 114, 0.45);
  color: #ffb8b3;
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.35;
}

.u1-nick-btn-row {
  display: grid;
  grid-template-columns: 82px minmax(0, 1fr);
  gap: 8px;
  margin-top: 2px;
}

.u1-nick-back-btn,
.u1-nick-confirm-btn {
  min-height: 46px !important;
  border-radius: 12px !important;
  font-size: 14px !important;
}

/* Settings Inline Nickname Editor */
.u1-settings-nick-box {
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.u1-settings-nick-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.u1-settings-nick-row {
  display: flex;
  align-items: stretch;
  gap: 6px;
}

.u1-settings-nick-input {
  height: 38px;
  padding: 0 10px;
  font-size: 13.5px;
  border-radius: 10px;
}

.u1-settings-nick-rand,
.u1-settings-nick-save {
  flex-shrink: 0;
  min-height: 38px !important;
  padding: 0 10px !important;
  border-radius: 10px !important;
  font-size: 12px !important;
}

/* Result Personal Best & Local Rank Card */
.u1-result-rank-card {
  padding: 11px 13px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 10px;
}

.u1-result-rank-card.is-best {
  background: linear-gradient(145deg, rgba(245, 198, 108, 0.2), rgba(224, 71, 66, 0.14), rgba(16, 22, 42, 0.86));
  border-color: rgba(245, 198, 108, 0.56);
  box-shadow: 0 8px 22px rgba(245, 198, 108, 0.14);
}

.u1-result-pb-banner {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  padding: 3px 10px;
  border-radius: 999px;
  background: linear-gradient(135deg, #f5c66c, #ff9f43);
  color: #1c1206;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.02em;
}

.u1-result-rank-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.u1-result-rank-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.u1-result-rank-label {
  font-size: 10.5px;
  font-weight: 700;
  color: var(--text-muted);
}

.u1-result-rank-values {
  font-size: 12.5px;
  font-weight: 800;
  color: #fff6e6;
  word-break: keep-all;
}

.u1-result-rank-btn {
  flex-shrink: 0;
  min-height: 32px !important;
  padding: 5px 10px !important;
  border-radius: 10px !important;
  font-size: 11.5px !important;
  gap: 4px !important;
}

/* Ranking Modal ('강호 순위') */
.u1-rank-panel {
  max-height: min(88dvh, 760px);
  display: flex;
  flex-direction: column;
}

.u1-rank-head-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.u1-rank-head-nick {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(245, 198, 108, 0.16);
  border: 1px solid rgba(245, 198, 108, 0.36);
  color: #ffe3a3;
  font-size: 11px;
  font-weight: 800;
  max-width: 130px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u1-rank-controls {
  padding: 0 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-rank-scope-seg {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  padding: 4px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.06);
}

.u1-rank-scope-btn {
  min-height: 36px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  transition: background 150ms ease, color 150ms ease, border-color 150ms ease;
}

.u1-rank-scope-btn.active {
  background: linear-gradient(135deg, rgba(245, 198, 108, 0.24), rgba(224, 71, 66, 0.22));
  border-color: rgba(245, 198, 108, 0.45);
  color: #ffffff;
}

.u1-rank-cat-tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
}

.u1-rank-cat-btn {
  min-height: 34px;
  padding: 4px 3px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 800;
  line-height: 1.2;
  cursor: pointer;
  word-break: keep-all;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;
}

.u1-rank-cat-btn.active {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(245, 198, 108, 0.52);
  color: #fff6e0;
}

.u1-rank-filter-bar {
  display: flex;
  align-items: center;
  gap: 5px;
  overflow-x: auto;
  padding-bottom: 2px;
  scrollbar-width: none;
}

.u1-rank-filter-bar::-webkit-scrollbar {
  display: none;
}

.u1-rank-filter-pill {
  flex: 0 0 auto;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

.u1-rank-filter-pill.active {
  background: rgba(245, 198, 108, 0.22);
  border-color: rgba(245, 198, 108, 0.56);
  color: #ffe8b0;
}

.u1-rank-body {
  flex: 1 1 auto;
  min-height: 180px;
  padding-top: 10px !important;
  padding-bottom: 12px !important;
}

.u1-rank-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.u1-rank-row {
  display: grid;
  grid-template-columns: 28px 36px minmax(0, 1fr);
  align-items: center;
  gap: 9px;
  padding: 9px 11px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.09);
}

.u1-rank-row.rank-1 {
  background: linear-gradient(135deg, rgba(255, 215, 92, 0.18), rgba(255, 255, 255, 0.05));
  border-color: rgba(255, 215, 92, 0.52);
}

.u1-rank-row.rank-2 {
  background: linear-gradient(135deg, rgba(210, 224, 245, 0.16), rgba(255, 255, 255, 0.04));
  border-color: rgba(210, 224, 245, 0.45);
}

.u1-rank-row.rank-3 {
  background: linear-gradient(135deg, rgba(218, 146, 94, 0.17), rgba(255, 255, 255, 0.04));
  border-color: rgba(218, 146, 94, 0.46);
}

.u1-rank-badge {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-secondary);
}

.u1-rank-badge.rank-1 {
  background: linear-gradient(145deg, #ffe680, #d4961a);
  color: #1f1302;
  box-shadow: 0 0 12px rgba(255, 215, 92, 0.48);
}

.u1-rank-badge.rank-2 {
  background: linear-gradient(145deg, #eef4ff, #96a8c4);
  color: #101828;
  box-shadow: 0 0 10px rgba(210, 224, 245, 0.36);
}

.u1-rank-badge.rank-3 {
  background: linear-gradient(145deg, #f0b282, #9b5526);
  color: #1c0c04;
  box-shadow: 0 0 10px rgba(218, 146, 94, 0.36);
}

.u1-rank-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  border: 1.5px solid var(--sect-color, rgba(255, 255, 255, 0.32));
  background: rgba(10, 14, 26, 0.8);
}

.u1-rank-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.u1-rank-top-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}

.u1-rank-bottom-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}

.u1-rank-name-line {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  flex: 1 1 auto;
}

.u1-rank-nick {
  font-size: 13.5px;
  font-weight: 800;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-rank-sect {
  font-size: 10.5px;
  font-weight: 700;
  color: rgba(235, 240, 255, 0.72);
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-rank-my-chip {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(245, 198, 108, 0.25);
  color: #ffe39b;
  font-size: 9.5px;
  font-weight: 900;
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-rank-meta-line {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
}

.u1-rank-tag {
  padding: 1px 5px;
  border-radius: 6px;
  font-size: 9.5px;
  font-weight: 700;
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-rank-tag.train {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(232, 238, 252, 0.82);
}

.u1-rank-tag.solo {
  background: rgba(224, 71, 66, 0.22);
  color: #ffb8b2;
}

.u1-rank-tag.ally {
  background: rgba(60, 212, 168, 0.2);
  color: #96f5d8;
}

.u1-rank-date {
  font-size: 9.5px;
  font-weight: 600;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-rank-score-val {
  font-size: 14.5px;
  font-weight: 900;
  color: #fff6e0;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-rank-score-sub {
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  white-space: nowrap;
  flex-shrink: 0;
}

/* Sticky Bottom My-Best Highlight Bar */
.u1-rank-my-pinned {
  flex-shrink: 0;
  padding: 9px 14px calc(10px + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(180deg, rgba(16, 22, 42, 0.96), rgba(10, 14, 28, 0.99));
  border-top: 1px solid rgba(245, 198, 108, 0.42);
  box-shadow: 0 -8px 24px rgba(0, 0, 0, 0.45);
}

.u1-rank-pinned-label {
  font-size: 10.5px;
  font-weight: 800;
  color: #f5c66c;
  letter-spacing: 0.04em;
  margin-bottom: 5px;
}

.u1-rank-row.pinned {
  background: linear-gradient(135deg, rgba(245, 198, 108, 0.22), rgba(224, 71, 66, 0.14));
  border-color: rgba(245, 198, 108, 0.56);
}

/* Locked Global Leaderboard Card (Zero Fake Records) */
.u1-rank-locked-card,
.u1-rank-empty {
  padding: 28px 18px;
  border-radius: 18px;
  background:
    radial-gradient(circle at 50% 0%, rgba(224, 71, 66, 0.16), transparent 62%),
    rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.u1-rank-locked-icon,
.u1-rank-empty-icon {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(245, 198, 108, 0.3);
  color: #f5c66c;
  display: flex;
  align-items: center;
  justify-content: center;
}

.u1-rank-locked-title {
  margin: 0;
  font-size: 15.5px;
  font-weight: 900;
  color: #fff6e6;
  word-break: keep-all;
}

.u1-rank-locked-desc,
.u1-rank-empty-text {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--text-secondary);
  word-break: keep-all;
  max-width: 300px;
}

/* PC Landscape wide ranking modal */
@media (min-width: 860px) {
  .u1-rank-backdrop {
    position: fixed;
    inset: 0;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .u1-rank-panel {
    width: 100%;
    max-width: 520px;
    border-radius: 24px;
    max-height: min(84vh, 720px);
  }

  .u1-rank-cat-btn {
    font-size: 12px;
  }
}

/* =====================================================================
   29. U1_21 ADDITIONS: Result & Ranking Motion Graphics (60fps GPU-Only)
   ===================================================================== */

.u1-tabular-num {
  font-variant-numeric: tabular-nums;
  font-feature-settings: 'tnum' 1;
}

@keyframes u1NumPop {
  0% {
    transform: scale(1);
  }
  42% {
    transform: scale(1.15);
  }
  100% {
    transform: scale(1);
  }
}

.u1-num-pop {
  animation: u1NumPop 200ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

/* Result screen staggered slide-in (0.12s intervals) */
@keyframes u1ResultStaggerIn {
  0% {
    opacity: 0;
    transform: translateY(-14px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.u1-res-stagger {
  animation: u1ResultStaggerIn 340ms cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--u1-stagger-i, 0) * 120ms);
}

/* Victory '승' / Defeat '패' brush-calligraphy seal stamp */
.u1-result-hero {
  position: relative;
}

@keyframes u1StampSlam {
  0% {
    opacity: 0;
    transform: scale(2.4) rotate(-18deg);
  }
  65% {
    opacity: 1;
    transform: scale(0.92) rotate(-8deg);
  }
  100% {
    opacity: 0.94;
    transform: scale(1) rotate(-10deg);
  }
}

.u1-result-stamp {
  position: absolute;
  top: calc(10px + var(--safe-top, 0px));
  right: 16px;
  width: 54px;
  height: 54px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display, var(--font-title, 'Yeon Sung', serif));
  font-size: 32px;
  font-weight: 900;
  line-height: 1;
  pointer-events: none;
  z-index: 3;
  animation: u1StampSlam 440ms cubic-bezier(0.18, 0.9, 0.32, 1.12) 180ms both;
}

.u1-result-stamp.win {
  color: #ffe89e;
  border: 2.5px solid rgba(255, 214, 102, 0.92);
  background: radial-gradient(circle at 30% 25%, rgba(255, 224, 128, 0.28), rgba(164, 102, 16, 0.42));
  box-shadow: 0 0 24px rgba(255, 210, 92, 0.48), inset 0 0 10px rgba(255, 232, 160, 0.32);
  text-shadow: 0 2px 10px rgba(255, 198, 72, 0.65);
}

.u1-result-stamp.lose {
  color: #ffb8b2;
  border: 2.5px solid rgba(214, 58, 54, 0.84);
  background: radial-gradient(circle at 50% 40%, rgba(168, 28, 32, 0.34), rgba(18, 12, 18, 0.72));
  box-shadow: 0 0 20px rgba(180, 32, 36, 0.38), inset 0 0 12px rgba(0, 0, 0, 0.55);
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
}

/* Defeat sumi-ink splatter bloom */
@keyframes u1InkBloom {
  0% {
    opacity: 0;
    transform: scale(0.62);
  }
  100% {
    opacity: 0.9;
    transform: scale(1);
  }
}

.u1-ink-splatter-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(circle at 82% 11%, rgba(8, 6, 12, 0.82) 0%, rgba(120, 22, 28, 0.22) 22%, transparent 50%),
    radial-gradient(circle at 18% 18%, rgba(6, 8, 16, 0.72) 0%, transparent 38%),
    radial-gradient(circle at 60% 4%, rgba(140, 26, 30, 0.2) 0%, transparent 45%);
  animation: u1InkBloom 680ms ease-out both;
}

/* Boss Close-Call Bar ('아깝다 12%') */
.u1-boss-closecall {
  padding: 10px 13px;
  border-radius: 15px;
  background: linear-gradient(135deg, rgba(224, 71, 66, 0.2), rgba(18, 22, 38, 0.88));
  border: 1px solid rgba(255, 118, 112, 0.45);
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-boss-closecall-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.u1-boss-closecall-name {
  font-size: 12px;
  font-weight: 800;
  color: #ffd5d0;
}

.u1-boss-closecall-pct {
  font-size: 13px;
  font-weight: 900;
  color: #ff9c94;
}

.u1-boss-closecall-track {
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.46);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-boss-closecall-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #e04742, #ff8b6b);
  box-shadow: 0 0 12px rgba(224, 71, 66, 0.65);
}

/* Silver 2-stage Bonus Chip ('+25%') */
.u1-silver-bonus-chip {
  display: inline-block;
  margin-left: 4px;
  padding: 1px 6px;
  border-radius: 999px;
  background: linear-gradient(135deg, #f5c66c, #ff9f43);
  color: #1c1206;
  font-style: normal;
  font-size: 10px;
  font-weight: 900;
  opacity: 0;
  transform: scale(0.5);
  transition: opacity 140ms ease, transform 220ms cubic-bezier(0.22, 1.4, 0.36, 1);
}

.u1-silver-bonus-chip.shown {
  opacity: 1;
  transform: scale(1);
}

@keyframes u1BonusPop {
  0% {
    opacity: 0;
    transform: scale(0.4) translateY(4px);
  }
  58% {
    opacity: 1;
    transform: scale(1.24) translateY(-2px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.u1-bonus-pop {
  animation: u1BonusPop 320ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

.u1-metric-sub-xp {
  margin-top: 2px;
  font-size: 10.5px;
  font-weight: 800;
  color: #93f5d6;
}

/* Personal Best Ribbon Light-Streak Sweep ('내 최고 기록 갱신!') */
.u1-result-pb-banner {
  position: relative;
  overflow: hidden;
}

@keyframes u1RibbonSheen {
  0% {
    transform: translateX(-140%) skewX(-24deg);
  }
  100% {
    transform: translateX(280%) skewX(-24deg);
  }
}

.u1-result-pb-banner.has-sheen::after {
  content: '';
  position: absolute;
  top: -20%;
  left: 0;
  width: 44%;
  height: 140%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.78), transparent);
  animation: u1RibbonSheen 1100ms ease-in-out 360ms 2;
  pointer-events: none;
}

/* Lightweight GPU-Only Coin & Confetti FX Layer */
.u1-fx-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 9;
}

@keyframes u1CoinFly {
  0% {
    opacity: 0;
    transform: translate3d(0, 0, 0) scale(0.5);
  }
  18% {
    opacity: 1;
    transform: translate3d(calc(var(--coin-dx) * 0.25), calc(var(--coin-dy) * 0.15 - 26px), 0) scale(1.1);
  }
  88% {
    opacity: 1;
    transform: translate3d(var(--coin-dx), var(--coin-dy), 0) scale(0.85);
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--coin-dx), var(--coin-dy), 0) scale(0.3);
  }
}

.u1-coin-particle {
  position: absolute;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 30%, #fff6cc 0%, #f5c66c 55%, #b87814 100%);
  border: 1px solid rgba(255, 245, 198, 0.9);
  box-shadow: 0 0 8px rgba(245, 198, 108, 0.75);
  will-change: transform, opacity;
  animation: u1CoinFly 720ms cubic-bezier(0.32, 0.08, 0.24, 1) both;
}

@keyframes u1ConfettiFall {
  0% {
    opacity: 0;
    transform: translate3d(0, -18px, 0) rotate(0deg);
  }
  14% {
    opacity: 0.95;
  }
  85% {
    opacity: 0.85;
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--cf-x, 12px), 340px, 0) rotate(var(--cf-rot, 240deg));
  }
}

.u1-confetti-piece {
  position: absolute;
  top: 0;
  width: 7px;
  height: 11px;
  border-radius: 2px;
  will-change: transform, opacity;
  animation: u1ConfettiFall 2000ms ease-out both;
}

/* Ranking Modal Motion: 0.04s stagger, 1~3등 metallic sheen, FLIP rank-rise, 0.2s cross-fade */
@keyframes u1RankRowEnter {
  0% {
    opacity: 0;
    transform: translateY(18px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.u1-rank-row {
  position: relative;
  overflow: hidden;
}

.u1-rank-row-enter {
  animation: u1RankRowEnter 300ms cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--u1-rank-idx, 0) * 40ms);
}

@keyframes u1RankRowRise {
  0% {
    opacity: 0.9;
    transform: translateY(var(--u1-rise-from, 120px)) scale(1.03);
    box-shadow: 0 12px 28px rgba(245, 198, 108, 0.36);
    z-index: 4;
  }
  70% {
    opacity: 1;
    transform: translateY(-4px) scale(1.015);
    box-shadow: 0 10px 24px rgba(245, 198, 108, 0.3);
    z-index: 4;
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    box-shadow: none;
    z-index: 1;
  }
}

.u1-rank-row-rise {
  animation: u1RankRowRise 680ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both;
}

@keyframes u1RankPushDown {
  0% {
    transform: translateY(-54px);
  }
  100% {
    transform: translateY(0);
  }
}

.u1-rank-row-pushed {
  animation: u1RankPushDown 540ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
}

.u1-rank-delta-chip {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(60, 212, 168, 0.28), rgba(245, 198, 108, 0.25));
  border: 1px solid rgba(92, 238, 192, 0.65);
  color: #8cfce0;
  font-size: 10px;
  font-weight: 900;
  white-space: nowrap;
  flex-shrink: 0;
}

@keyframes u1MedalSheenSweep {
  0% {
    transform: translateX(-160%) skewX(-22deg);
    opacity: 0;
  }
  20% {
    opacity: 0.9;
  }
  100% {
    transform: translateX(300%) skewX(-22deg);
    opacity: 0;
  }
}

.u1-rank-row.has-medal-sheen::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 36%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 248, 220, 0.42), transparent);
  pointer-events: none;
  animation: u1MedalSheenSweep 920ms ease-out 420ms 1 both;
}

@keyframes u1RankCrossFade {
  0% {
    opacity: 0;
    transform: translateY(4px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.u1-rank-crossfade {
  animation: u1RankCrossFade 200ms ease-out both;
}

/* Instant Skip & Reduce-Motion Overrides */
.u1-motion-skipped .u1-res-stagger,
.u1-motion-skipped .u1-result-stamp,
.u1-motion-skipped .u1-ink-splatter-bg,
.u1-motion-skipped .u1-rank-row-enter,
.u1-motion-skipped .u1-rank-row-rise,
.u1-motion-skipped .u1-rank-row-pushed,
.u1-motion-skipped .u1-rank-crossfade,
.u1-motion-reduced .u1-res-stagger,
.u1-motion-reduced .u1-result-stamp,
.u1-motion-reduced .u1-ink-splatter-bg,
.u1-motion-reduced .u1-rank-row-enter,
.u1-motion-reduced .u1-rank-row-rise,
.u1-motion-reduced .u1-rank-row-pushed,
.u1-motion-reduced .u1-rank-crossfade {
  animation: none !important;
  opacity: 1 !important;
  transform: none !important;
}

.u1-motion-skipped .u1-result-stamp,
.u1-motion-reduced .u1-result-stamp {
  transform: rotate(-10deg) !important;
}

.u1-motion-skipped .u1-result-pb-banner::after,
.u1-motion-reduced .u1-result-pb-banner::after,
.u1-motion-skipped .u1-rank-row.has-medal-sheen::after,
.u1-motion-reduced .u1-rank-row.has-medal-sheen::after {
  animation: none !important;
  display: none !important;
}

/* =====================================================================
   30. U1_22 ADDITIONS: Separate BGM/SFX Switches, Quick Audio Icons & M
   ===================================================================== */

.u1-title-top-right-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  pointer-events: auto;
}

.u1-quick-audio-row {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  pointer-events: auto;
}

.u1-quick-audio-row.compact {
  gap: 5px;
}

.u1-quick-audio-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(14, 20, 38, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #fff6e0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.36);
  transition: transform 140ms var(--ease-spring), background 160ms ease, border-color 160ms ease, color 160ms ease;
}

.u1-quick-audio-btn:active {
  transform: scale(0.92);
}

.u1-quick-audio-btn.off {
  background: rgba(24, 16, 26, 0.72);
  border-color: rgba(239, 78, 74, 0.52);
  color: rgba(255, 148, 144, 0.85);
}

.u1-pause-head-right {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
}

/* Settings Top Sound Section: Large BGM & SFX Bus Cards */
.u1-audio-bus-card {
  padding: 11px 13px;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 255, 255, 0.11);
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 8px;
  transition: opacity 180ms ease, border-color 180ms ease, background 180ms ease;
}

.u1-audio-bus-card.is-off {
  background: rgba(255, 255, 255, 0.025);
  border-color: rgba(255, 255, 255, 0.06);
}

.u1-audio-bus-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.u1-audio-bus-label-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.u1-audio-bus-ico {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  background: rgba(245, 198, 108, 0.16);
  border: 1px solid rgba(245, 198, 108, 0.34);
  color: #ffe3a0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-audio-bus-card.is-off .u1-audio-bus-ico {
  background: rgba(224, 71, 66, 0.14);
  border-color: rgba(239, 78, 74, 0.36);
  color: #ff9c96;
}

.u1-audio-bus-pct {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-secondary);
}

.u1-switch-lg {
  width: 56px;
  height: 31px;
  flex-shrink: 0;
}

.u1-switch-lg::after {
  width: 25px;
  height: 25px;
}

.u1-switch-lg.on::after {
  transform: translateX(25px);
}

.u1-audio-bus-slider {
  width: 100%;
  transition: opacity 160ms ease;
}

.u1-audio-bus-card.is-off .u1-audio-bus-slider {
  opacity: 0.32;
  pointer-events: none;
}

.u1-inline-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 18px;
  padding: 0 5px;
  margin-left: 4px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #ffe8b0;
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 800;
  vertical-align: middle;
}

/* =====================================================================
   31. U1_23 ADDITIONS: Stage Boss Schedule, HUD Next-Boss Countdown,
       Mid-Boss Top-Docked Banner (QA-060/061/062)
   ===================================================================== */

/* QA-062: Stage Card Boss / Mid-Boss Timeline */
.u1-path-schedule {
  margin-top: 5px;
  padding: 4px 7px;
  border-radius: 8px;
  background: rgba(8, 12, 24, 0.58);
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px 5px;
  font-size: 10px;
  line-height: 1.35;
  color: rgba(226, 232, 248, 0.86);
}

.u1-sched-item {
  white-space: nowrap;
}

.u1-sched-item em {
  font-style: normal;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: #f5c66c;
  margin-right: 2px;
}

.u1-sched-item.boss em {
  color: #ff9c94;
}

.u1-sched-sep {
  color: rgba(255, 255, 255, 0.34);
}

/* HUD Night Clock Next-Boss Countdown ('다음 소두목 mm:ss' / '다음 보스 mm:ss') */
.u1-clock-next-boss {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
  padding: 1.5px 8px;
  border-radius: 999px;
  background: rgba(12, 16, 30, 0.72);
  border: 1px solid rgba(245, 198, 108, 0.32);
  color: #ffe3a3;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.02em;
  white-space: nowrap;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.75);
}

.u1-clock-next-boss.soon {
  border-color: rgba(239, 78, 74, 0.75);
  background: rgba(132, 22, 26, 0.68);
  color: #ffd4cf;
}

/* QA-060(2): Mid-boss banner sits high above center so it NEVER overlaps E1's center ink title */
.u1-boss-intro-layer.is-midboss {
  align-items: flex-start;
  padding-top: calc(92px + var(--safe-top, 0px));
}

.u1-boss-intro-card.midboss {
  padding: 9px 13px;
  border-color: rgba(245, 180, 92, 0.56);
  background: linear-gradient(135deg, rgba(44, 24, 18, 0.94), rgba(14, 18, 34, 0.95));
}

.u1-boss-intro-card.midboss .u1-boss-intro-seal {
  color: #ffd480;
}

.u1-boss-intro-card.midboss .u1-boss-intro-dot {
  background: #f5b45c;
  box-shadow: 0 0 8px rgba(245, 180, 92, 0.75);
}

.u1-boss-intro-card.midboss .u1-boss-intro-portrait {
  width: 56px;
  height: 56px;
}

.u1-boss-intro-card.midboss .u1-boss-intro-name {
  font-size: 21px;
}

/* QA-061(1): Calm ink tint when '피 표현' is OFF */
.u1-root.blood-off .u1-low-hp-edge {
  box-shadow: inset 0 0 46px rgba(18, 24, 44, 0.58) !important;
}

/* =====================================================================
   32. U1_24 & U1_25 ADDITIONS: Own/Other Sect Cards, Additive Power %,
       Resonance, 0.35s Flip + 3-Orb Refresh Bar, Codex 10 Sect Skills,
       E1_66 Build Label & E1_67 Legacy Ranking Badges
   ===================================================================== */

.u1-lu-vcard {
  position: relative;
  transform-style: preserve-3d;
}

/* Sect emblem & color band across top of sect skill cards */
.u1-lu-sect-band {
  width: calc(100% + 16px);
  margin: -10px -8px 4px;
  padding: 4px 8px;
  border-radius: 14px 14px 0 0;
  background: linear-gradient(90deg, var(--card-sect-glow, rgba(245, 198, 108, 0.28)), rgba(14, 18, 34, 0.72));
  border-bottom: 1.5px solid var(--card-sect-color, #f5c66c);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 10px;
  font-weight: 800;
  color: #fff6e6;
}

.u1-lu-sect-crest {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--card-sect-color, #f5c66c);
  box-shadow: 0 0 8px var(--card-sect-color, #f5c66c);
  flex-shrink: 0;
}

.u1-lu-other-slots {
  padding: 0 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #dbe6ff;
  font-size: 9.5px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

/* Own-sect gold border & gentle luminous glow */
@keyframes u1OwnSectGlow {
  0%,
  100% {
    box-shadow: 0 0 18px rgba(245, 198, 108, 0.34), inset 0 0 14px rgba(255, 224, 138, 0.14);
  }
  50% {
    box-shadow: 0 0 28px rgba(245, 198, 108, 0.56), inset 0 0 20px rgba(255, 224, 138, 0.24);
  }
}

.u1-lu-vcard.is-own-sect {
  border: 2px solid rgba(245, 198, 108, 0.92) !important;
  background:
    radial-gradient(circle at 50% 18%, rgba(255, 218, 118, 0.22), transparent 62%),
    linear-gradient(180deg, rgba(32, 26, 20, 0.95), rgba(14, 18, 34, 0.98)) !important;
  animation: u1OwnSectGlow 2.4s ease-in-out infinite;
}

.u1-lu-vcard.is-own-sect .u1-lu-grade-tag {
  background: linear-gradient(135deg, #f5c66c, #ff9f43);
  color: #1c1206;
  font-weight: 900;
}

.u1-lu-vcard.is-other-sect {
  border: 1.5px solid var(--card-sect-color, rgba(255, 255, 255, 0.24)) !important;
}

.u1-lu-vcard.is-other-sect .u1-lu-grade-tag {
  background: rgba(255, 255, 255, 0.12);
  color: #e4ecff;
}

/* Additive Power % Summary (Big total, small breakdown) */
.u1-lu-power-box {
  margin: 2px 0 3px;
  padding: 3px 7px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  width: 100%;
}

.u1-lu-power-box.own {
  background: rgba(245, 198, 108, 0.15);
  border-color: rgba(245, 198, 108, 0.42);
}

.u1-lu-pwr-total {
  font-size: 12.5px;
  font-weight: 900;
  color: #fff6d6;
  line-height: 1.2;
}

.u1-lu-power-box.own .u1-lu-pwr-total {
  color: #ffe28a;
}

.u1-lu-pwr-detail {
  font-size: 9px;
  font-weight: 600;
  color: rgba(220, 228, 248, 0.78);
  line-height: 1.2;
  word-break: keep-all;
}

/* Resonance Line ('공명: ○○') */
.u1-lu-resonance-line {
  margin-top: 4px;
  padding: 3px 7px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(60, 212, 168, 0.24), rgba(245, 198, 108, 0.2));
  border: 1px solid rgba(92, 238, 192, 0.56);
  color: #9bfce2;
  font-size: 10px;
  font-weight: 800;
  white-space: nowrap;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* U1_25: 0.35s 3-Card Refresh Flip (175ms out + 175ms in) */
@keyframes u1CardFlipOut {
  0% {
    transform: perspective(700px) rotateY(0deg) scale(1);
    opacity: 1;
  }
  100% {
    transform: perspective(700px) rotateY(90deg) scale(0.94);
    opacity: 0.2;
  }
}

@keyframes u1CardFlipIn {
  0% {
    transform: perspective(700px) rotateY(-90deg) scale(0.94);
    opacity: 0.2;
  }
  100% {
    transform: perspective(700px) rotateY(0deg) scale(1);
    opacity: 1;
  }
}

.u1-lu-vcard.flip-out {
  animation: u1CardFlipOut 175ms ease-in forwards !important;
}

.u1-lu-vcard.flip-in {
  animation: u1CardFlipIn 175ms ease-out both !important;
}

/* U1_25: Refresh Bar + 3-Orb Slot Display (1 Filled + 2 Locked) */
.u1-lu-refresh-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin-top: 8px;
}

.u1-reroll-orb-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(12, 16, 30, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.u1-reroll-orb {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(220, 226, 244, 0.72);
  padding: 0;
  transition: transform 150ms var(--ease-spring), box-shadow 180ms ease;
}

.u1-reroll-orb.filled {
  border-color: #ffe38e;
  background: radial-gradient(circle at 32% 30%, #fff8d6 0%, #f5c66c 55%, #b87814 100%);
  box-shadow: 0 0 12px rgba(245, 198, 108, 0.72);
}

.u1-reroll-orb.used {
  opacity: 0.35;
}

.u1-reroll-orb.locked {
  border-style: dashed;
  border-color: rgba(255, 255, 255, 0.28);
  background: rgba(16, 20, 36, 0.85);
  color: rgba(225, 232, 248, 0.72);
  cursor: pointer;
}

.u1-reroll-orb.locked:active {
  transform: scale(0.92);
}

.u1-lu-refresh-btn.depleted {
  opacity: 0.42;
}

.u1-reroll-locked-toast {
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(245, 198, 108, 0.16);
  border: 1px solid rgba(245, 198, 108, 0.45);
  color: #ffe6a8;
  font-size: 11.5px;
  font-weight: 700;
  text-align: center;
}

/* Pause Equipped Weapon Additive Power Breakdown */
.u1-equip-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  min-width: 0;
}

.u1-equip-pwr-total {
  flex-shrink: 0;
  padding: 1px 5px;
  border-radius: 6px;
  background: rgba(245, 198, 108, 0.16);
  color: #ffe299;
  font-size: 10px;
  font-weight: 800;
}

.u1-equip-pwr-detail {
  margin-top: 2px;
  font-size: 9.5px;
  font-weight: 600;
  color: rgba(186, 198, 226, 0.76);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Character Select 1-line Own-Sect Power Note */
.u1-char-sect-bonus-line {
  margin-top: 6px;
  padding: 5px 9px;
  border-radius: 10px;
  background: rgba(245, 198, 108, 0.12);
  border: 1px solid rgba(245, 198, 108, 0.34);
  color: #ffe8ad;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.35;
  word-break: keep-all;
}

.u1-kit-chip.own-sect {
  border: 1px solid rgba(245, 198, 108, 0.45);
  background: rgba(245, 198, 108, 0.12);
}

/* Codex 10 Sect Skills Badges */
.u1-codex-sect-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #f0f4ff;
  font-size: 10px;
  font-weight: 800;
}

.u1-codex-sect-tag i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--codex-sect-color, #f5c66c);
  display: inline-block;
}

.u1-codex-power-pill {
  margin-top: 3px;
  font-size: 10px;
  font-weight: 700;
  color: #ffe39b;
}

/* E1_66 Title Build Label & E1_67 Ranking Legacy/Unverified Badges */
.u1-title-build-label {
  font-size: 9.5px;
  font-weight: 700;
  color: rgba(215, 224, 245, 0.65);
  letter-spacing: 0.01em;
}

.u1-rank-row.is-legacy {
  opacity: 0.68;
}

.u1-rank-ver-tag {
  padding: 1px 5px;
  border-radius: 6px;
  font-size: 9px;
  font-weight: 800;
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-rank-ver-tag.legacy {
  background: rgba(160, 172, 198, 0.16);
  color: rgba(210, 218, 238, 0.8);
}

.u1-rank-ver-tag.unverified {
  background: rgba(245, 180, 92, 0.2);
  color: #ffd992;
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
`;function hr(o,e,t,i,s,a,n){const c=Us(e,t),l=Li(),u=!!e.dailyRecords[l.dateKey]?.cleared,p=!Ps()&&!Oo(),h=Ea(),v=a?.serverLabel??i("ui.auth.serverLabel"),x=a?.buildVersion??"v0.1",b=window.__GUPA_BUILD_INFO__?.buildLabel||"",f=n||e.profile?.nickname||"",k=!e.settings.muted&&e.settings.bgmEnabled!==!1,$=!e.settings.muted&&e.settings.sfxEnabled!==!1,C=p?`
      <div class="u1-install-hint-bar" data-ref="installHint">
        <button type="button" class="u1-install-hint-main" data-action="install-hint" ${h?"":'aria-label="홈 화면에 추가 안내"'}>
          ${F("download",13)}
          <span>${r(i(h?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</span>
          ${h?`<em class="u1-install-hint-pill">${r(i("ui.pwa.installNow"))}</em>`:""}
        </button>
        <button type="button" class="u1-install-hint-close" data-action="dismiss-install" aria-label="${r(i("ui.common.close"))}">×</button>
      </div>
    `:"";o.innerHTML=`
    <div class="u1-screen u1-title-screen">
      ${Wn()}
      <div class="u1-title-photo-slot" data-ref="titlePhotoSlot"></div>
      <div class="u1-title-scrim" aria-hidden="true"></div>

      <div class="u1-title-top-actions">
        <div class="u1-title-ver-corner" aria-label="판본과 서버와 닉네임">
          <div class="u1-title-ver-line">
            <span class="u1-title-ver-num">${r(x)}</span>
            ${v?`<span class="u1-test-server-badge compact">${r(v)}</span>`:""}
            ${b?`<span class="u1-title-build-label u1-tabular-num">${r(b)}</span>`:""}
          </div>
          ${f?`<button type="button" class="u1-title-nick-pill" data-action="settings" aria-label="닉네임">${r(f)}</button>`:""}
        </div>
        <div class="u1-title-top-right-col">
          <div class="u1-title-top-right-btns">
            <button type="button" class="u1-title-ranking-btn" data-action="ranking">
              ${F("trophy",14)}
              <span>${r(i("ui.ranking.title"))}</span>
            </button>
            <button type="button" class="u1-daily-pill-btn ${u?"done":""}" data-action="daily">
              ${F(u?"check":"ultimate",14)}
              <span>${r(i("ui.daily.titleChip"))}</span>
            </button>
          </div>
          <div class="u1-quick-audio-row" role="group" aria-label="빠른 소리 켬 끔">
            <button
              type="button"
              class="u1-quick-audio-btn ${k?"":"off"}"
              data-action="toggle-bgm"
              aria-pressed="${k}"
              aria-label="${r(`${i("ui.audio.bgmLabel")} ${i(k?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
              title="${r(i("ui.audio.bgmLabel"))}"
            >${F(k?"musicOn":"musicOff",16)}</button>
            <button
              type="button"
              class="u1-quick-audio-btn ${$?"":"off"}"
              data-action="toggle-sfx"
              aria-pressed="${$}"
              aria-label="${r(`${i("ui.audio.sfxLabel")} ${i($?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
              title="${r(i("ui.audio.sfxLabel"))}"
            >${F($?"sfxOn":"sfxOff",16)}</button>
          </div>
        </div>
      </div>

      <div class="u1-title-hero">
        <div class="u1-title-seal-mark">${r(i("ui.game.sealText"))}</div>
        <h1 class="u1-title-logo-main">${r(i("ui.game.titleMain"))}</h1>
        <div class="u1-title-logo-sub">${r(i("ui.game.titleSub"))}</div>
        <p class="u1-title-tagline">${r(i("ui.game.tagline"))}</p>
      </div>

      <div class="u1-title-lower">
        ${C}
        <button type="button" class="u1-btn u1-btn-cta u1-title-start-btn" data-action="start">
          ${F("play",20)}
          <span>${r(i("ui.title.start"))}</span>
        </button>

        <nav class="u1-dock" aria-label="주 메뉴">
          <button type="button" class="u1-dock-item active" data-action="start">
            ${F("plumSword",20)}
            <span>${r(i("ui.title.tabPlay"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="training">
            ${F("training",20)}
            <span>${r(i("ui.title.training"))}</span>
            ${c?'<span class="u1-dock-badge" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-dock-item" data-action="records">
            ${F("records",20)}
            <span>${r(i("ui.title.records"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="settings">
            ${F("settings",20)}
            <span>${r(i("ui.title.settings"))}</span>
          </button>
        </nav>
      </div>
    </div>
  `;const _=o.querySelector('[data-ref="titlePhotoSlot"]');Zt(()=>{if(!_||!_.isConnected)return;const A=ct("title");if(!A||_.querySelector("img"))return;const E=document.createElement("img");E.className="u1-title-bg-photo",E.alt="",E.decoding="async",E.onload=()=>E.classList.add("loaded"),E.onerror=()=>E.remove(),E.src=A,_.appendChild(E)}),o.querySelectorAll('[data-action="start"]').forEach(A=>{A.addEventListener("click",s.onStart)}),o.querySelector('[data-action="training"]')?.addEventListener("click",s.onTraining),o.querySelector('[data-action="records"]')?.addEventListener("click",s.onRecords),o.querySelector('[data-action="ranking"]')?.addEventListener("click",s.onRanking),o.querySelector('[data-action="daily"]')?.addEventListener("click",s.onDaily),o.querySelector('[data-action="toggle-bgm"]')?.addEventListener("click",()=>s.onToggleBgm?.()),o.querySelector('[data-action="toggle-sfx"]')?.addEventListener("click",()=>s.onToggleSfx?.()),o.querySelectorAll('[data-action="settings"]').forEach(A=>{A.addEventListener("click",s.onSettings)}),o.querySelector('[data-action="dismiss-install"]')?.addEventListener("click",()=>{$a(),o.querySelector('[data-ref="installHint"]')?.remove()}),o.querySelector('[data-action="install-hint"]')?.addEventListener("click",()=>{Ea()?Ns().then(A=>{A==="accepted"&&($a(),o.querySelector('[data-ref="installHint"]')?.remove())}):s.onSettings()})}function fr(o,e,t,i,s,a,n,c){ye("training");const l=La(t),u=Gs(e,t),p=l.map(h=>{const v=Ca(e,h.id),x=v>=h.maxLevel,b=ys(h,v),f=Vs(e,h),k=s===h.id,$=!x&&!f&&b!==null?Math.max(1,b-e.silver):0;let C="";for(let E=0;E<h.maxLevel;E+=1)C+=`<span class="u1-upg-seg ${E<v?"filled":""}"></span>`;const _=x?"max":f?"ready":"cant",M=x?a("ui.common.max"):`${Y(b??0)}${a("ui.common.silverUnit")}`,A=x?"":f?`<span class="u1-upg-buy-tag">+${r(a("ui.training.buy"))}</span>`:`<span class="u1-upg-deficit">${r(a("ui.training.shortBy",{diff:Y($)}))}</span>`;return`
        <button
          type="button"
          class="u1-upg-card ${x?"maxed":f?"affordable":"unaffordable"} ${k?"u1-upg-just-bought":""}"
          data-upgrade-id="${r(h.id)}"
          ${x||!f?'aria-disabled="true"':""}
        >
          <div class="u1-upg-top">
            <div class="u1-upg-icon">${F(h.id,18)}</div>
            <div style="min-width:0;flex:1">
              <div class="u1-upg-name">${r(h.name)}</div>
              <div class="u1-upg-desc">${r(Ai(h.desc??""))}</div>
            </div>
          </div>
          <div class="u1-upg-bars">${C}</div>
          <div class="u1-upg-foot">
            <span class="u1-upg-lv">${v}/${h.maxLevel}</span>
            <div class="u1-upg-price-col">
              <span class="u1-upg-price ${_}">${r(M)}</span>
              ${A}
            </div>
          </div>
        </button>
      `}).join("");if(o.innerHTML=`
    <div class="u1-screen u1-modern-bg">
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${r(a("ui.common.back"))}">
          ${F("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(a("ui.training.heading"))}</div>
          <div class="u1-topbar-sub">${r(a("ui.training.subheading"))}</div>
        </div>
        <span class="u1-silver-chip">${F("silver",14)} <span class="u1-tabular-num" data-ref="trainingSilverVal">${Y(e.silver)}${r(a("ui.common.silverUnit"))}</span></span>
      </header>

      <div class="u1-scroll-body">
        <div class="u1-training-grid">${p}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button
          type="button"
          class="u1-btn ${i?"u1-btn-danger":"u1-btn-glass"} u1-grow"
          data-action="refund"
          ${u<=0?"disabled":""}
        >
          ${F("reroll",16)}
          <span>${r(i?a("ui.training.refundConfirm"):`${a("ui.training.refund")} (${Y(u)}${a("ui.common.silverUnit")})`)}</span>
        </button>
      </footer>
    </div>
  `,typeof c=="number"&&c!==e.silver){const h=o.querySelector('[data-ref="trainingSilverVal"]');if(h){const v=a("ui.common.silverUnit");Ke({el:h,from:c,to:e.silver,durationMs:420,format:x=>`${Y(Math.round(x))}${v}`,scope:"training",popOnFinish:!0,sound:"confirmOnly"})}}o.querySelectorAll("[data-upgrade-id]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.upgradeId,x=l.find(b=>b.id===v);x&&n.onPurchase(x)})}),o.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),o.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{u>0&&n.onRefundAll()})}const gr=[{sec:1,id:"grunt"},{sec:30,id:"wolf"},{sec:90,id:"jiangshi"},{sec:180,id:"archer"},{sec:240,id:"bomber"},{sec:300,id:"shield"},{sec:390,id:"assassin"},{sec:480,id:"shaman"}];function mr(o,e){pr(),Ho(),Ts();const t=e.getData(),i=no(t.texts),s=io(o,i),a=It();let n=a.data;const c=new En($n(t),n.profile?.nickname);let l="title",u=!1,p=e.getRunState(),h=null,v="",x=!1,b=0,f=null,k=null,$="",C=null,_=null,M=null,A=null,E=null,T="",D=!1,q=0,N=0,w=null,B=null,H=null,z,K=null;try{const d=new URLSearchParams(window.location.search).get("input");(d==="touch"||d==="keyboard")&&(K=d)}catch{K=null}function le(){return K==="touch"?!1:K==="keyboard"?!0:!(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(pointer: fine)").matches)}let Re=le();function De(){E!==null&&(window.clearTimeout(E),E=null),T="",ee.el.classList.remove("cinematic-hide")}function ue(d){return typeof d.resultRevealDelayMs=="number"?Math.max(0,d.resultRevealDelayMs):0}const pe=[];let xe=null;const Pe=new Map;function re(){return!!window.__game}const m=document.createElement("div");m.className="u1-root",o.innerHTML="",o.appendChild(m),m.addEventListener("pointerdown",d=>{d.pointerType==="touch"&&K!=="keyboard"&&Ft(!1);const y=d.target;y&&y.closest("button:not(:disabled)")&&ts(n.settings.vibration,10)});const V=document.createElement("div");V.style.cssText="position:absolute;inset:0;pointer-events:none;",m.appendChild(V);const vt=document.createElement("div");vt.className="u1-hurt-vignette",m.appendChild(vt);function st(){let d="";try{d=new URLSearchParams(window.location.search).get("rule")??""}catch{d=""}const y=k?.ruleId||p?.dailyRuleId||d;return y==="noDash"||y==="no_dash"||p!==null&&p.dash.maxCharges<=0}const ee=new Co(i,{onPause:()=>e.setPaused(!0),onDash:()=>{st()||(ne.getActiveTip()==="dash"&&ie("dash"),e.triggerDash())},onUltimate:()=>{ee.setFirstUltHighlight(!1),ne.getActiveTip()==="ultimate"&&ie("ultimate"),e.triggerUltimate()},onBossAppear:d=>Ae(d)});ee.setGameData(t),ee.el.style.display="none",m.appendChild(ee.el);const it=new _o(i,{onChoose:d=>{ne.getActiveTip()==="levelUp"&&ie("levelUp"),e.chooseLevelUp(d)},onReroll:()=>e.rerollLevelUp(),onBanish:d=>e.banishLevelUp(d)});m.appendChild(it.el);const ne=new zo(i,{onDismissTip:d=>ie(d),onDismissAll:()=>{n={...n,onboarding:{...n.onboarding,dismissedAll:!0}},Te(n)}});m.appendChild(ne.el);const ce=new Fo(i,{onResume:()=>e.setPaused(!1),onOpenSettings:()=>fe.open(n.settings,!1),onToggleBgm:()=>wt(),onToggleSfx:()=>Ne(),onAbandon:()=>{ce.hide(),ne.hide(),_t(),k=null,ee.setDailyRule(null),e.endRun("abandon")}});m.appendChild(ce.el);const Ce=new Yo(i,{onClose:()=>Ce.close(),onClaimAchievement:d=>{const y=In(n,d);return y?(n=y,Te(n),we(`${d.name} 보상 수령!`),n):null},onStartDaily:d=>{k=d,Pt(d.characterId,d.stageId,d.difficultyId,d.seed)},onQuickPlay:()=>{b=0,l="characters",se()},onOpenMastery:()=>{_e.open(n,t,n.selectedCharacterId)}});m.appendChild(Ce.el);const _e=new Po(i,()=>_e.close());m.appendChild(_e.el);const he=new ho(i,()=>he.close());m.appendChild(he.el);const Me=new Qo(i,{onClose:()=>Me.close(),onStartPlay:()=>{b=0,l="characters",se()}});m.appendChild(Me.el);function Ye(){return n.profile?.nickname||c.getSession().displayName}function yt(d){n={...n,profile:{nickname:d,updatedAt:Date.now()}},Te(n),Me.refresh(n,d),(l==="title"||l==="result")&&se()}function ut(d){const y=Tt(d),G=Ys(y);e.applySettings({...G,reduceFlash:y.reduceFlash||y.bloodEffect===!1});const I=window.__game,O=!y.muted&&y.bgmEnabled,J=!y.muted&&y.sfxEnabled;I?.setBgmEnabled?.(O),I?.setSfxEnabled?.(J),I?.audio?.setBgmEnabled?.(O),I?.audio?.setSfxEnabled?.(J)}function kt(d){const y=Tt(d);n={...n,settings:y},Te(n),je(y),ut(y),ce.refreshAudio(y),fe.isOpenModal()&&fe.syncSettings(y),l==="title"&&se()}function wt(){const d=Tt(n.settings),y=d.muted?!0:!d.bgmEnabled;kt({...d,muted:!1,bgmEnabled:y}),we(i(y?"ui.audio.bgmOnToast":"ui.audio.bgmOffToast"))}function Ne(){const d=Tt(n.settings),y=d.muted?!0:!d.sfxEnabled;kt({...d,muted:!1,sfxEnabled:y}),we(i(y?"ui.audio.sfxOnToast":"ui.audio.sfxOffToast"))}function Lt(){const d=Tt(n.settings),y=!d.muted;kt({...d,muted:y}),we(i(y?"ui.audio.muteOnToast":"ui.audio.muteOffToast"))}const fe=new dr(i,{onChange:d=>{const y=Tt(d);n={...n,settings:y},Te(n),je(y),ut(y),ce.refreshAudio(y),l==="title"&&se()},onExportSave:()=>Qs(n),onImportSave:d=>{const y=Ws(d);return y?(n=y,n.profile?.nickname&&c.setNickname(n.profile.nickname),je(n.settings),ut(n.settings),se(),!0):!1},onResetSave:()=>{n=Ks(),je(n.settings),ut(n.settings),we(i("ui.settings.resetDone")),fe.close(),se()},onOpenHelp:d=>{fe.close(),he.open(n,t,d)},onLinkGoogle:async()=>{const y=(await c.linkGuestToGoogle()).message||i("ui.auth.googleSoon");return we(y),y},onChangeNickname:async d=>{const y=await c.setNickname(d);return y.ok&&y.nickname&&yt(y.nickname),y},getAuthInfo:()=>({session:c.getSession(),config:c.getConfig()}),onClose:()=>fe.close()});m.appendChild(fe.el);const Xe=new Do(c,i,{onEnteredAsGuest:d=>{yt(d)},onNotice:d=>we(d)});m.appendChild(Xe.el);const Ze=Zn(m,i,n.settings.reduceFlash),Je=new Jn(i);m.appendChild(Je.el);const ke=document.createElement("div");ke.className="u1-banner-slot",ke.style.display="none",m.appendChild(ke);const St=new On(i);m.appendChild(St.el);function Ft(d){Re=d,m.classList.toggle("u1-kbd-mode",d),m.classList.toggle("u1-touch-mode",!d),ne.setKeyboardMode(d)}function We(d){const y=n.selectedCompanionId??null;if(!y||y===d)return null;const G=t.characters[y]??de[y];return G&&(pi()||mt(n,y,G))?y:null}function U(d,y){const G=Date.now();if(G-N<3200)return;const I=window.__game?.stats?.();let O=d||I?.companionId||null;if(!O&&y){for(const[ht,rt]of Object.entries({...de,...t.characters}))if(rt.name&&y.includes(rt.name)||rt.sect&&y.includes(rt.sect)){O=ht;break}}if(!O)try{const ht=new URLSearchParams(window.location.search);O=ht.get("companion")||ht.get("ally")||n.selectedCompanionId||null}catch{O=n.selectedCompanionId||null}if(!O)return;const J=t.characters[O]??de[O];if(!J)return;N=G;const ae=t.skills[J.ultimate]?.name||fi[J.ultimate]||"합격 지원",ot=i("ui.companion.alertJoined",{name:ae});ee.showCompanionAlert(O,J.sect,J.name,J.color,J.secondaryColor??"#1a1e2e",ot,3400)}function ie(d){d==="ultimate"&&ee.setFirstUltHighlight(!1),ne.hide(),!n.onboarding.seenTips.includes(d)&&(n={...n,onboarding:{...n.onboarding,seenTips:[...n.onboarding.seenTips,d]}},Te(n))}function $e(d){n.onboarding.seenTips.includes(d)||(n={...n,onboarding:{...n.onboarding,seenTips:[...n.onboarding.seenTips,d]}},Te(n))}function je(d){ee.setLeftHandMode(d.leftHandMode),ne.setLeftHandMode(d.leftHandMode),m.classList.toggle("reduce-motion",d.reduceFlash),m.classList.toggle("blood-off",d.bloodEffect===!1),document.documentElement.dataset.bloodEffect=d.bloodEffect===!1?"0":"1",Ze.setReduceMotion(d.reduceFlash),mo({reduceMotion:d.reduceFlash,lowSpec:d.quality==="low",muted:d.muted||d.sfxEnabled===!1,sfxVolume:Math.max(0,Math.min(1,d.sfxVolume*d.masterVolume))}),m.classList.toggle("u1-text-large",d.textScale==="large"),m.classList.toggle("u1-text-xlarge",d.textScale==="xlarge");const y=Ta.find(G=>G.id===d.colorblindEnemyRim)??Ta[0];m.style.setProperty("--enemy-rim-color",y.hex),document.documentElement.dataset.enemyRim=y.id,document.documentElement.dataset.quality=d.quality,document.documentElement.dataset.swipeDash=d.swipeDashEnabled?"1":"0",document.documentElement.dataset.swipeDashSensitivity=d.swipeDashSensitivity,document.documentElement.style.setProperty("--enemy-rim-color",y.hex)}function Ct(){_!==null&&(window.clearTimeout(_),_=null),M!==null&&(window.clearTimeout(M),M=null)}function Ee(){_t()}function _t(){Ct(),pe.length=0,xe=null,ke.innerHTML="",ke.style.display="none",St.hide()}function ze(){if(xe!==null||M!==null)return;const d=pe.shift();if(!d){ke.innerHTML="",ke.style.display="none";return}if(l==="playing"&&(p?.phase==="paused"||p?.phase==="levelUp")){pe.length=0,ke.innerHTML="",ke.style.display="none";return}if(xe=d.key,m.classList.toggle("in-combat",l==="playing"),m.classList.toggle("has-top-banner",ee.hasTopBanner()),m.classList.toggle("has-perf-chip",ee.hasPerfChip()),d.kind==="bossEntry"){const y=d.boss.introLine?`<div class="u1-boss-entry-quote">“${r(d.boss.introLine)}”</div>`:"";ke.innerHTML=`
        <div class="u1-boss-entry-banner u1-banner-capped" role="status">
          <div class="u1-boss-entry-tag">${r(i("ui.hud.bossTag"))}</div>
          <div class="u1-boss-entry-name">${r(d.boss.name)}</div>
          ${y}
        </div>
      `}else d.kind==="cutin"?(d.sectColor&&et(d.sectColor),ke.innerHTML=`
        <div class="u1-cutin-banner u1-banner-capped" role="status">
          <div class="u1-cutin-tag">${r(d.tag)}</div>
          <div class="u1-cutin-name">${r(d.name)}</div>
        </div>
      `):ke.innerHTML=`
        <div class="u1-toast u1-toast-queued" role="status">${r(d.text)}</div>
      `;ke.style.display="flex",_=window.setTimeout(()=>{_=null,xe=null,ke.innerHTML="",ke.style.display="none",pe.length>0&&(M=window.setTimeout(()=>{M=null,ze()},120))},d.durationMs)}function At(d){const y=Date.now(),G=Pe.get(d.key)??0;if(y-G<2500||xe===d.key||pe.some(O=>O.key===d.key))return;if(Pe.set(d.key,y),pe.length>=3){let O=pe.findIndex(J=>J.priority<=d.priority);if(O<0)return;pe.splice(O,1)}let I=pe.length;for(let O=0;O<pe.length;O+=1)if(d.priority>pe[O].priority){I=O;break}pe.splice(I,0,d),ze()}function we(d){const y=d.trim();if(y&&!y.startsWith("마두 출현")&&!(re()&&y.startsWith("정예 등장"))){if(l==="playing"&&(y.includes("동행 합격")||y.includes("합격 지원"))){U(void 0,y);return}l==="playing"&&p?.defenseEvent&&(y.includes("봉화대")||y.includes("사형제")||y.includes("현판")||y.includes("결계석"))&&!y.includes("성공")&&!y.includes("실패")||l==="playing"&&(p?.phase==="paused"||p?.phase==="levelUp")||(y.includes("비급 상자")&&ne.maybeShow("chest",n.onboarding)&&$e("chest"),At({kind:"toast",priority:1,key:`toast:${y}`,durationMs:2e3,text:y}))}}function Ae(d){Ct(),pe.length=0,xe=null,ke.innerHTML="",ke.style.display="none",St.show(d)}function mi(d,y,G){G&&et(G),!re()&&At({kind:"cutin",priority:2,key:`cutin:${d}:${y}`,durationMs:950,tag:d,name:y,sectColor:G})}function Dt(){n.settings.reduceFlash||n.settings.bloodEffect===!1||(vt.classList.add("active"),A!==null&&window.clearTimeout(A),A=window.setTimeout(()=>{vt.classList.remove("active"),A=null},150),ts(n.settings.vibration,28))}function et(d){m.style.setProperty("--sect-color",d),m.style.setProperty("--sect-glow",Jt(d,.36)),m.style.setProperty("--sect-contrast",hi(d))}function Pt(d,y,G,I){De(),v="",h=null,$="",D=!1,q=0,N=0,w=null,ye("result"),ye("training"),ye("hud-silver"),ee.resetRunTracking(),ee.setDailyRule(k?{id:k.ruleId,title:k.ruleTitle}:null),_t(),ne.hide();const O=We(d);n={...n,selectedCharacterId:d,selectedCompanionId:O,selectedStageId:y,selectedDifficultyId:G},Te(n);const J=ks(n,t.meta);Je.show({characterId:d,companionId:O,stageId:y,difficultyId:G,data:t,onRetry:()=>Pt(d,y,G,I)}),l="playing",V.innerHTML="",ee.el.style.display="flex",e.startRun({characterId:d,companionId:O,stageId:y,difficultyId:G,metaBonuses:J,seed:I,dailyRuleId:k?.ruleId,dailyRuleTitle:k?.ruleTitle,dailyRuleDesc:k?.ruleDesc})}function ei(d,y,G){k=null,n={...n,selectedCharacterId:d,selectedStageId:y,selectedDifficultyId:G},Te(n),n.onboarding.seenStories.includes(y)?Pt(d,y,G):(l="story",se())}function bi(d){n.onboarding.seenStories.includes(d)||(n={...n,onboarding:{...n.onboarding,seenStories:[...n.onboarding.seenStories,d]}},Te(n))}function ti(d){let y=!1,G=n.discoveredSkills,I=n.discoveredEvolutions,O=n.discoveredEnemies,J=n.stats.eventSuccessCounts;for(const ae of d.weapons)ae.id&&!G.includes(ae.id)&&(G===n.discoveredSkills&&(G=[...G]),G.push(ae.id),y=!0),ae.evolved&&ae.id&&!I.includes(ae.id)&&(I===n.discoveredEvolutions&&(I=[...I]),I.push(ae.id),y=!0);for(const ae of d.passives)ae.id&&!G.includes(ae.id)&&(G===n.discoveredSkills&&(G=[...G]),G.push(ae.id),y=!0);d.boss?.id&&!O.includes(d.boss.id)&&(O===n.discoveredEnemies&&(O=[...O]),O.push(d.boss.id),y=!0);for(const ae of gr)d.elapsedSec>=ae.sec&&t.enemies[ae.id]&&!O.includes(ae.id)&&(O===n.discoveredEnemies&&(O=[...O]),O.push(ae.id),y=!0);if(d.defenseEvent&&d.defenseEvent.status==="success"){const ae=`${d.defenseEvent.type}:${Math.floor(d.elapsedSec/30)}`;ae!==$&&($=ae,J={...J,[d.defenseEvent.type]:(J[d.defenseEvent.type]??0)+1},y=!0)}y&&(n={...n,discoveredSkills:G,discoveredEvolutions:I,discoveredEnemies:O,stats:{...n.stats,eventSuccessCounts:J}},Te(n))}function se(){if(x=!1,ye("result"),ye("training"),Ce.close(),Me.close(),he.close(),Ee(),_t(),l==="playing"){V.innerHTML="",ee.el.style.display="flex";return}if(ee.el.style.display="none",it.update(null),ce.hide(),ne.hide(),l==="title")b=0,hr(V,n,t.meta,i,{onStart:()=>{b=0,l="characters",se()},onTraining:()=>{f=null,l="training",se()},onRecords:()=>{Ee(),Ce.open(n,t,"history")},onRanking:()=>{Ee(),Me.open(n,t,Ye(),c.getConfig(),{highlightRunId:B,prevBestRank:H})},onDaily:()=>{Ee(),Ce.open(n,t,"daily")},onSettings:()=>{Ee(),fe.open(n.settings,!0)},onToggleBgm:()=>wt(),onToggleSfx:()=>Ne()},c.getConfig(),Ye());else if(l==="characters")Zo(V,n,t,n.selectedCharacterId,b,i,{onSelectCharacter:(d,y)=>{b=y,n={...n,selectedCharacterId:d},Te(n),se()},onBack:()=>{b=0,l="title",se()},onConfirm:d=>{b=0;const y=n.selectedCompanionId===d?null:n.selectedCompanionId??null;n={...n,selectedCharacterId:d,selectedCompanionId:y},Te(n),l="stages",se()},onQuickStart:d=>{b=0;const y=n.selectedCompanionId===d?null:n.selectedCompanionId??null;n={...n,selectedCharacterId:d,selectedCompanionId:y},Te(n),l="companion",se()},onOpenMastery:d=>{_e.open(n,t,d)}});else if(l==="companion"){const d=n.selectedCharacterId,y=We(d);to(V,n,t,d,y,i,{onSelectCompanion:G=>{n={...n,selectedCompanionId:G},Te(n),se()},onBack:()=>{b=0,l="characters",se()},onPickStage:()=>{l="stages",se()},onStartRun:G=>{n={...n,selectedCompanionId:G},Te(n),ei(d,n.selectedStageId,n.selectedDifficultyId)}})}else if(l==="stages")nr(V,n,t,n.selectedCharacterId,n.selectedStageId,n.selectedDifficultyId,i,{onSelectStage:d=>{n={...n,selectedStageId:d},Te(n),se()},onSelectDifficulty:d=>{n={...n,selectedDifficultyId:d},Te(n),se()},onBack:()=>{b=0,l="companion",se()},onStartRun:(d,y)=>{ei(n.selectedCharacterId,d,y)}});else if(l==="story"){const d=n.selectedStageId,y=n.selectedCharacterId,G=n.selectedDifficultyId;ur(V,d,y,t,i,{onComplete:()=>{bi(d),Pt(y,d,G)},onSkip:()=>{bi(d),Pt(y,d,G)}})}else if(l==="training")nt();else if(l==="result"){const d=p?.result??null;if(!d){l="title",se();return}const y=ee.getRunTelemetry(),G=window.__game?.stats?.(),I=d.companionId!==void 0?d.companionId:G&&"companionId"in G?G.companionId??null:n.selectedCompanionId??null,O={...d,companionId:I,maxCombo:d.maxCombo??y.maxCombo,damageTaken:d.damageTaken??y.damageTaken};tr(V,O,h,n,t,i,{onRetry:()=>{De(),v="",h=null,$="",D=!1,q=0,N=0,ee.resetRunTracking(),l="playing",V.innerHTML="",ee.el.style.display="flex",e.retryRun()},onTraining:()=>{k=null,ee.setDailyRule(null),e.endRun("returnToTitle"),f=null,l="training",se()},onTitle:()=>{k=null,ee.setDailyRule(null),e.endRun("returnToTitle"),l="title",se()},onRanking:()=>{Me.open(n,t,Ye(),c.getConfig(),{highlightRunId:B,prevBestRank:H})}},Ye(),w)}else if(l==="ending"){const d=!!p?.result;ro(V,i,{onGoResult:d?()=>{l="result",se()}:void 0,onGoTitle:()=>{k=null,ee.setDailyRule(null),d&&e.endRun("returnToTitle"),l="title",se()}},u),u=!1}}function nt(){const d=z;z=void 0,fr(V,n,t.meta,x,f,i,{onPurchase:y=>{const G=n.silver,I=Zs(n,y);if(!I){we(i("ui.training.needSilver"));return}n=I,z=G,x=!1,f=y.id,Te(n),we(i("ui.training.purchased",{name:y.name})),nt(),C!==null&&window.clearTimeout(C),C=window.setTimeout(()=>{f=null,C=null},620)},onRefundAll:()=>{if(!x){x=!0,nt();return}const y=n.silver;n=Xs(n,t.meta),z=y,x=!1,f=null,Te(n),we(i("ui.training.refundDone")),nt()},onBack:()=>{ye("training"),f=null,l="title",se()}},d)}function Bt(d){const y=ne.getActiveTip();if(y==="ultimate"&&(!d.ultimate.ready||d.ultimate.gauge<100)?(ee.setFirstUltHighlight(!1),ne.dismissIfActive("ultimate",!0)):y==="dash"&&d.dash.charges<=0?ne.dismissIfActive("dash",!0):y==="levelUp"&&d.phase!=="levelUp"&&ne.dismissIfActive("levelUp",!0),n.onboarding.dismissedAll)return;if(d.phase==="levelUp"&&d.levelUp){ne.maybeShow("levelUp",n.onboarding)&&$e("levelUp");return}if(d.phase!=="playing"){ee.setFirstUltHighlight(!1),ne.hide();return}if(!D&&d.elapsedSec<4.5&&(D=!0,n.onboarding.seenTips.includes("controlsBar")||(ee.showOpeningControlBar(3e3),$e("controlsBar")),!st()&&!n.onboarding.seenTips.includes("swipeDash")&&(ee.showSwipeDashGuide(Re,3e3),$e("swipeDash"))),d.ultimate.ready&&d.ultimate.gauge>=100&&!n.onboarding.seenTips.includes("ultimate")){ne.getActiveTip()&&ne.getActiveTip()!=="ultimate"&&ne.hide(),ne.maybeShow("ultimate",n.onboarding)&&(ee.setFirstUltHighlight(!0),$e("ultimate"));return}if(ne.getActiveTip())return;if(!n.onboarding.seenTips.includes("qiGauge")&&(d.qiReady||typeof d.qiGauge=="number"&&d.qiGauge>=85)){ne.maybeShow("qiGauge",n.onboarding)&&$e("qiGauge");return}!st()&&d.dash.charges>0&&d.elapsedSec>=4&&d.elapsedSec<=25&&ne.maybeShow("dash",n.onboarding)&&$e("dash")}function Qe(d){const y=d!==void 0?d:e.getRunState();if(p=y,!y)return;if(et(y.sectColor),y.phase==="victory"||y.phase==="defeat"){ne.hide(),it.update(null),ce.hide(),_t();let I=!1,O=v;if(y.result){const ot=`${y.result.characterId}:${y.result.stageId}:${Math.round(y.result.elapsedSec)}:${y.result.kills}:${y.result.silverEarned}:${y.result.victory}`;if(O=ot,ot!==v){v=ot,I=!0;const ht=k!==null,rt=ht?Math.round(y.result.silverEarned*(k.silverBonusPct/100)):0,Ht=y.result.silverEarned+rt,Ge=window.__game?.stats?.(),Mt=y.result.companionId!==void 0?y.result.companionId:Ge&&"companionId"in Ge?Ge.companionId??null:n.selectedCompanionId??null,Ri=$i(n,Ye(),{category:"bestTime",stageId:"all"});H=Ri.length>0?Ri.length+1:null;const Di=ws(n,{characterId:y.result.characterId,companionId:Mt,stageId:y.result.stageId,difficultyId:y.result.difficultyId,victory:y.result.victory,elapsedSec:y.result.elapsedSec,kills:y.result.kills,silverEarned:Ht,level:y.result.level,weaponIds:y.result.weapons.map($t=>$t.id),passiveIds:y.result.passives.map($t=>$t.id),evolvedIds:y.result.weapons.filter($t=>$t.evolved).map($t=>$t.id),isDaily:ht,dailyDateKey:k?.dateKey},t.characters,t.meta);n=Di.save,B=n.bestRecords[0]?.id??null,h=Di,Te(n)}}const J=y.phase==="victory"&&y.result?.stageId==="ch11",ae=()=>{E=null,T="",ee.el.classList.remove("cinematic-hide"),J?(u=!1,l="ending"):l="result",se()};if(I){const ot=ue(y);if(ot>0&&l==="playing"){De(),T=O,ee.el.classList.add("cinematic-hide"),E=window.setTimeout(()=>{T===O&&ae()},ot);return}De(),ae();return}if(E!==null)return;l!=="result"&&l!=="ending"&&ae();return}if(y.phase==="idle"){l==="playing"&&(l="title",se());return}l!=="playing"&&(l="playing",V.innerHTML="",ee.el.style.display="flex"),y.phase==="playing"&&Je.isActive()&&Je.markReady(),ti(y),y.boss&&y.boss.hp>0&&y.boss.maxHp>0?w={name:y.boss.name,hpPct:Math.max(1,Math.min(99,Math.round(y.boss.hp/y.boss.maxHp*100)))}:y.boss&&y.boss.hp<=0&&(w=null),ee.update(y);const G=window.__game?.stats?.();G&&typeof G.companionStrikeCount=="number"&&(G.companionStrikeCount>q&&G.companionId?(q=G.companionStrikeCount,U(G.companionId)):G.companionStrikeCount<q&&(q=G.companionStrikeCount)),ee.el.classList.toggle("cinematic-hide",y.hp<=0),m.classList.toggle("in-combat",!0),m.classList.toggle("has-top-banner",ee.hasTopBanner()),m.classList.toggle("has-perf-chip",ee.hasPerfChip()),y.phase==="levelUp"&&y.levelUp?(_t(),ce.hide(),it.update(y.levelUp,y.characterId,y.sectColor,y.weapons,y.passives,t.skills)):it.update(null),y.phase==="paused"?(Ee(),_t(),ce.show(y,t.skills,n.settings)):ce.hide(),Bt(y)}function Ue(d,y){if(d.length===0)return;const G=document.activeElement,I=G?d.indexOf(G):-1,O=I<0?0:(I+y+d.length)%d.length,J=d[O];J.focus(),J.scrollIntoView({block:"nearest",behavior:"smooth"})}function pt(d){K!=="touch"&&Ft(!0);const y=document.activeElement?.tagName;if(y==="TEXTAREA"||y==="INPUT"){d.key==="Escape"&&fe.isOpenModal()&&(d.preventDefault(),fe.close());return}if((d.code==="KeyM"||d.key==="m"||d.key==="M")&&!d.ctrlKey&&!d.metaKey&&!d.altKey){d.preventDefault(),Lt();return}if(Xe.isOpenModal()){const I=Xe.el.querySelector('[data-action="guest"]');I&&(d.key==="Enter"||d.code==="Space")&&(d.preventDefault(),I.click());return}if(Me.isOpenModal()){if(d.key==="Escape")d.preventDefault(),Me.close();else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const I=Array.from(Me.el.querySelectorAll("[data-cat]")),O=I.findIndex(J=>J.classList.contains("active"));I.length>0&&I[(Math.max(0,O)+(d.key==="ArrowRight"?1:-1)+I.length)%I.length].click()}return}if(he.isOpenModal()){if(d.key==="Escape")d.preventDefault(),he.close();else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const I=Array.from(he.el.querySelectorAll("[data-help-tab]")),O=I.findIndex(J=>J.classList.contains("active"));I.length>0&&I[(Math.max(0,O)+(d.key==="ArrowRight"?1:-1)+I.length)%I.length].click()}return}if(_e.isOpenModal()){if(d.key==="Escape")d.preventDefault(),_e.close();else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const I=Array.from(_e.el.querySelectorAll("[data-mastery-char]")),O=I.findIndex(J=>J.classList.contains("active"));I.length>0&&I[(Math.max(0,O)+(d.key==="ArrowRight"?1:-1)+I.length)%I.length].click()}return}if(fe.isOpenModal()){d.key==="Escape"&&(d.preventDefault(),fe.close());return}if(Ce.isOpenModal()){if(d.key==="Escape")d.preventDefault(),Ce.close();else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const I=Array.from(Ce.el.querySelectorAll("[data-hub-tab]")),O=I.findIndex(J=>J.classList.contains("active"));I.length>0&&I[(Math.max(0,O)+(d.key==="ArrowRight"?1:-1)+I.length)%I.length].click()}return}if(l==="title"){const I=Array.from(V.querySelectorAll(".u1-title-start-btn, .u1-dock-item, .u1-title-ranking-btn, .u1-daily-pill-btn"));if(d.key==="ArrowRight"||d.key==="ArrowDown")d.preventDefault(),Ue(I,1);else if(d.key==="ArrowLeft"||d.key==="ArrowUp")d.preventDefault(),Ue(I,-1);else if(d.key==="Enter"||d.code==="Space"){d.preventDefault();const O=document.activeElement;O&&I.includes(O)?O.click():V.querySelector(".u1-title-start-btn")?.click()}return}if(l==="story"){d.code==="Space"||d.key==="Enter"||d.key==="ArrowRight"?(d.preventDefault(),V.querySelector('[data-action="next"], [data-action="advance"]')?.click()):d.key==="Escape"&&(d.preventDefault(),V.querySelector('[data-action="skip"]')?.click());return}if(l==="ending"){d.code==="Space"||d.key==="Enter"||d.key==="ArrowRight"?(d.preventDefault(),V.querySelector('[data-action="next"], [data-action="advance"], [data-action="result"], [data-action="title"]')?.click()):d.key==="Escape"&&(d.preventDefault(),V.querySelector('[data-action="skip"], [data-action="title"]')?.click());return}if(l==="characters"){if(d.key==="ArrowLeft")d.preventDefault(),V.querySelector('[data-action="prev"]')?.click();else if(d.key==="ArrowRight")d.preventDefault(),V.querySelector('[data-action="next"]')?.click();else if(d.key==="Enter"||d.code==="Space"){d.preventDefault();const I=document.activeElement;I&&V.contains(I)&&I.tagName==="BUTTON"?I.click():V.querySelector('[data-action="confirm"]')?.click()}else d.key==="ArrowDown"?(d.preventDefault(),V.querySelector('[data-action="stage-pick"]')?.focus()):d.key==="m"||d.key==="M"?(d.preventDefault(),V.querySelector('[data-action="mastery"]')?.click()):d.key==="Escape"&&(d.preventDefault(),V.querySelector('[data-action="back"]')?.click());return}if(l==="companion"){const I=Array.from(V.querySelectorAll("[data-companion-id]"));if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const O=I.findIndex(J=>J.classList.contains("active"));if(I.length>0){const J=I[(Math.max(0,O)+(d.key==="ArrowRight"?1:-1)+I.length)%I.length];J.click(),J.scrollIntoView({inline:"nearest",block:"nearest"})}}else d.key==="Enter"||d.code==="Space"?(d.preventDefault(),V.querySelector('[data-action="start"]')?.click()):d.key==="Escape"&&(d.preventDefault(),V.querySelector('[data-action="back"]')?.click());return}if(l==="stages"){const I=Array.from(V.querySelectorAll("[data-stage-id]")),O=Array.from(V.querySelectorAll("[data-diff-id]"));if(d.key==="ArrowDown"||d.key==="ArrowUp"){d.preventDefault();const J=I.findIndex(ae=>ae.getAttribute("aria-current")==="true");I.length>0&&(I[(Math.max(0,J)+(d.key==="ArrowDown"?1:-1)+I.length)%I.length].click(),window.requestAnimationFrame(()=>{V.querySelector('[aria-current="true"]')?.scrollIntoView({block:"nearest"})}))}else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const J=O.findIndex(ae=>ae.classList.contains("active"));O.length>0&&O[(Math.max(0,J)+(d.key==="ArrowRight"?1:-1)+O.length)%O.length].click()}else d.key==="Enter"||d.code==="Space"?(d.preventDefault(),V.querySelector('[data-action="start"]')?.click()):d.key==="Escape"&&(d.preventDefault(),V.querySelector('[data-action="back"]')?.click());return}if(l==="training"){const I=Array.from(V.querySelectorAll("[data-upgrade-id]"));if(d.key==="ArrowRight")d.preventDefault(),Ue(I,1);else if(d.key==="ArrowLeft")d.preventDefault(),Ue(I,-1);else if(d.key==="ArrowDown")d.preventDefault(),Ue(I,2);else if(d.key==="ArrowUp")d.preventDefault(),Ue(I,-2);else if(d.key==="Enter"||d.code==="Space"){const O=document.activeElement;O&&I.includes(O)&&(d.preventDefault(),O.click())}else d.key==="Escape"&&(d.preventDefault(),V.querySelector('[data-action="back"]')?.click());return}if(l==="result"){d.key==="Enter"||d.code==="Space"?(d.preventDefault(),V.querySelector('[data-action="retry"]')?.click()):d.key==="Escape"&&(d.preventDefault(),V.querySelector('[data-action="title"]')?.click());return}if(l!=="playing"||!p)return;if(it.isOpen()&&p.levelUp){const I=Number(d.key);if(I>=1&&I<=p.levelUp.choices.length){const O=p.levelUp.choices[I-1];O&&(d.preventDefault(),ne.getActiveTip()==="levelUp"&&ie("levelUp"),e.chooseLevelUp(O.id))}else(d.key==="r"||d.key==="R")&&p.levelUp.rerollsLeft>0&&(d.preventDefault(),it.triggerRerollWithFlip());return}if(d.key==="Escape"||!re()&&(d.code==="KeyP"||d.key==="p"||d.key==="P"))d.preventDefault(),p.phase==="paused"?(fe.close(),e.setPaused(!1)):p.phase==="playing"&&e.setPaused(!0);else if(p.phase==="playing")if(d.code==="Space"){if(d.preventDefault(),st())return;ne.getActiveTip()==="dash"&&ie("dash"),e.triggerDash()}else(d.key==="e"||d.key==="E")&&(d.preventDefault(),ee.setFirstUltHighlight(!1),ne.getActiveTip()==="ultimate"&&ie("ultimate"),e.triggerUltimate())}function qt(d){d.preventDefault()}function ii(d){const y=d.target,G=fe.isOpenModal()||Ce.isOpenModal()||Me.isOpenModal()||_e.isOpenModal()||he.isOpenModal()||Xe.isOpenModal();if(l==="playing"&&!G&&p?.phase==="playing"){d.preventDefault();return}(!y||!y.closest(".u1-scroll-body, .u1-sheet-body, .u1-mastery-strip, .u1-rank-filter-bar, .u1-login-backdrop"))&&d.preventDefault()}window.addEventListener("keydown",pt),window.addEventListener("contextmenu",qt),window.addEventListener("wheel",ii,{passive:!1}),Ft(Re),je(n.settings),ut(n.settings),a.recoveredFromCorruption&&we(i("ui.settings.recoveredToast"));let Nt=null;if(e.subscribe&&(Nt=e.subscribe(d=>Qe(d))),p&&p.phase!=="idle")Qe(p);else{try{const d=new URLSearchParams(window.location.search).get("screen");d==="ending"?(u=!1,l="ending"):d==="credits"?(u=!0,l="ending"):(d==="stages"||d==="characters"||d==="companion"||d==="training"||d==="story")&&(l=d)}catch{}se(),l==="title"&&(Bo()||!c.hasEnteredOnce()&&!Ro())?Xe.open(Io()?"nickname":"choose"):l==="title"&&Ko()&&Me.open(n,t,Ye(),c.getConfig(),{scope:Wo()})}return{render(d){Qe(d)},openScreen(d){De(),b=0,l=d,d==="playing"&&p?Qe(p):se()},openSettings(d){d?fe.open(n.settings,l!=="playing"):fe.close()},openRecords(d="history"){Ce.open(n,t,d)},notify(d){d.type==="playerHurt"?Dt():d.type==="ultimateCast"?mi(i("ui.hud.ultimate"),d.name,d.sectColor):d.type==="evolutionAwaken"?mi(i("ui.hud.evolutionAwaken"),d.name,d.sectColor):d.type==="companionAppear"?U(d.companionId,d.skillName||d.name):d.type==="toast"&&we(d.text)},destroy(){ye("result"),ye("ranking"),ye("training"),ye("levelup"),ye("hud-silver"),window.removeEventListener("keydown",pt),window.removeEventListener("contextmenu",qt),window.removeEventListener("wheel",ii),s.destroy(),St.destroy(),Ze.destroy(),Je.destroy(),Nt&&Nt(),C!==null&&window.clearTimeout(C),Ct(),De(),A!==null&&window.clearTimeout(A),m.remove()}}}const br={active:!1,originX:0,originY:0,knobX:0,knobY:0};function xr(){const o=new URLSearchParams(window.location.search),e=Number(o.get("seed")),t=Number(o.get("speed")),i=Number(o.get("t")),s=(o.get("quality")??"auto").toLowerCase(),a=s==="low"||s==="medium"||s==="high"?s:"auto",n=(o.get("dmg")??"").toLowerCase(),c=n==="all"||n==="crit"||n==="off"?n:null,l=(o.get("bot")??"off").toLowerCase(),u=l==="beginner"||l==="normal"||l==="pro"||l==="moveonly"||l==="circle"||l==="figure8"||l==="charge"?l:"off";return{autoStart:o.has("char")||o.has("stage")||o.has("bot")||o.has("t")||o.has("god")||o.has("speed"),seed:Number.isFinite(e)&&o.has("seed")?e:12345,charId:o.get("char")??"huashan",companionId:o.get("companion")??o.get("ally")??null,stageId:o.get("stage")??"ch01",difficultyId:o.get("diff")??"normal",dailyRuleId:o.get("rule")??null,speed:Number.isFinite(t)&&t>0?Math.min(32,t):1,godMode:o.get("god")==="1"||o.get("god")==="true",noTrain:o.get("notrain")==="1"||o.get("notrain")==="true",botMode:u,skipTime:Number.isFinite(i)&&i>0?i:0,perf:o.get("perf")==="1"||o.get("perf")==="true",postProcess:o.get("post")!=="0"&&o.get("post")!=="false",tiltShift:o.get("tilt")!=="0"&&o.get("tilt")!=="false",quality:a,damageNumbers:c}}function vs(o,e,t,i,s,a=!1,n=!1){const c=o.getStatsSnapshot();let l="idle";e&&(!a&&c.status==="victory"?l="victory":!a&&c.status==="defeat"?l="defeat":t?l="paused":c.status==="levelup"?l="levelUp":l="playing");const u=c.weapons.map(f=>({id:f.id,name:f.name,icon:f.icon,level:f.level,maxLevel:f.maxLevel,evolved:f.evolved,totalDamage:f.damage})),p=c.passives.map(f=>({id:f.id,name:f.name,icon:f.icon,level:f.level,maxLevel:f.maxLevel,summary:f.summary})),h=o.data.skills[o.charDef.ultimate];let v=null;if(c.defenseEvent){const f=c.defenseEvent,k=f.x-o.playerX,$=f.y-o.playerY,C=Math.hypot(k,$);v={type:f.type,title:f.type==="ward"?`${f.title} (${f.step}/${f.totalSteps})`:f.title,remainingSec:Math.max(0,f.timeLeft),durationSec:f.duration,progress:Math.max(0,Math.min(1,f.progress)),hp:f.type==="beacon"||f.type==="plaque"?Math.ceil(f.hp):void 0,maxHp:f.type==="beacon"||f.type==="plaque"?Math.ceil(f.maxHp):void 0,dirX:C>.1?k/C:0,dirY:C>.1?$/C:0,distanceMeters:C,status:f.status}}let x=null;l==="levelUp"&&o.currentChoices.length>0&&(x={offerId:c.levelUpOfferId,newLevel:c.level,queuedCount:Math.max(0,o.pendingLevelUps-1),rerollsLeft:c.rerollsLeft,banishesLeft:c.banishesLeft,choices:o.currentChoices.map(f=>({id:f.id,skillId:f.skillId,kind:f.kind==="fallback"?"consumable":f.kind,name:f.name,icon:f.icon,currentLevel:f.currentLevel,nextLevel:f.nextLevel,maxLevel:f.maxLevel,deltaText:f.deltaText,isNew:f.isNew,canEvolve:f.canEvolve,evolvePartnerName:f.evolveHint,canBanish:f.kind==="weapon"||f.kind==="passive"}))});let b=null;if(l==="victory"||l==="defeat"){const f=Math.max(1,c.elapsed),k=c.weapons.map(C=>({skillId:C.id,name:C.name,icon:C.icon,kind:C.evolved?"evolution":"weapon",level:C.level,evolved:C.evolved,totalDamage:C.damage,dps:Math.round(C.damage/f)}));if(c.ultimateDamage>0&&h&&k.push({skillId:o.charDef.ultimate,name:h.name,icon:h.icon??o.charDef.ultimate,kind:"ultimate",level:1,totalDamage:c.ultimateDamage,dps:Math.round(c.ultimateDamage/f)}),c.sectDamage>0){const C=o.data.skills[o.charDef.sectSkill];k.push({skillId:o.charDef.sectSkill,name:C?.name??o.charDef.sectSkill,icon:C?.icon??o.charDef.sectSkill,kind:"sect",level:1,totalDamage:c.sectDamage,dps:Math.round(c.sectDamage/f)})}k.sort((C,_)=>_.totalDamage-C.totalDamage);const $=[];o.isSoloRun&&o.soloGoldBonus>0&&$.push(`독행 +${Math.round(o.soloGoldBonus*100)}%`),o.plaqueGoldMult>1&&$.push("현판 보너스 +30%"),b={victory:l==="victory",characterId:c.charId,companionId:o.companionId,stageId:c.stageId,difficultyId:c.difficultyId,elapsedSec:c.elapsed,kills:c.kills,silverEarned:c.gold,silverBonusText:$.length>0?$.join(" · "):void 0,level:c.level,weapons:u,passives:p,damageBreakdown:k}}return{phase:l,characterId:c.charId,stageId:c.stageId,difficultyId:c.difficultyId,sectColor:o.charDef.color,elapsedSec:c.elapsed,stageDurationSec:c.duration,hp:c.hp,maxHp:c.maxHp,shield:c.shield,xp:c.xp,xpToNext:c.xpNeed,level:c.level,kills:c.kills,silver:c.gold,weapons:u,passives:p,dash:{cooldownRemaining:c.dashCooldown,cooldownMax:c.dashMaxCooldown,charges:c.dashCharges,maxCharges:c.dashMaxCharges},ultimate:{id:o.charDef.ultimate,name:h?.name??"절초",gauge:c.ultGauge,ready:c.ultGauge>=(o.data.meta.ultGauge?.maxGauge??100)&&o.ultCooldownTimer<=0,activeRemaining:c.ultActiveRemaining},boss:c.bossActive&&!(n&&c.bossIsMidBoss)?{id:c.bossId,name:c.bossName,hp:c.bossHp,maxHp:c.bossMaxHp,phase:c.bossPhase,introLine:c.bossIntroLine}:null,defenseEvent:v,levelUp:x,result:b,stats:{...o.stats},perf:i?{fps:Math.round(s),enemies:c.enemyCount,projectiles:c.projectileCount,orbs:c.orbCount}:void 0}}function vr(o){const e=document.createElement("div");e.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:8;";const t=document.createElement("div");t.style.cssText="position:absolute;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;border:2px solid rgba(255,235,244,0.52);background:rgba(255,235,244,0.1);box-shadow:0 0 12px rgba(0,0,0,0.28);display:none;";const i=document.createElement("div");i.style.cssText="position:absolute;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:rgba(255,240,246,0.72);box-shadow:0 2px 8px rgba(0,0,0,0.35);display:none;",e.appendChild(t),e.appendChild(i),o.appendChild(e);let s=!1;return{update(a){a.active?(s||(t.style.display="block",i.style.display="block",s=!0),t.style.left=`${a.originX}px`,t.style.top=`${a.originY}px`,i.style.left=`${a.knobX}px`,i.style.top=`${a.knobY}px`):s&&(t.style.display="none",i.style.display="none",s=!1)}}}function yr(o,e){const t=document.createElement("div");t.id="move-guide-overlay",t.style.cssText="position:absolute;left:50%;bottom:112px;transform:translateX(-50%);z-index:9;pointer-events:none;display:none;flex-direction:column;align-items:center;gap:8px;transition:opacity 0.35s ease;";const i=document.createElement("div");i.style.cssText="position:relative;width:88px;height:88px;border-radius:50%;border:2px dashed rgba(255,232,240,0.68);background:rgba(20,24,38,0.38);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(0,0,0,0.35);";const s=document.createElement("div");s.className="gupa-guide-finger",s.style.cssText="width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,#fff5f9 0%,#f5b2c9 75%,rgba(245,178,201,0.2) 100%);border:2px solid #ffffff;box-shadow:0 2px 10px rgba(229,138,165,0.6);display:flex;align-items:center;justify-content:center;",s.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1620" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',i.appendChild(s);const a=document.createElement("div");a.textContent=e,a.style.cssText="padding:5px 12px;border-radius:999px;background:rgba(16,18,28,0.78);border:1px solid rgba(255,224,236,0.35);color:#fff5f8;font-size:13px;font-weight:700;letter-spacing:-0.01em;white-space:nowrap;text-shadow:0 1px 3px rgba(0,0,0,0.8);";const n=document.createElement("div");n.textContent="WASD / 방향키로도 이동할 수 있습니다",n.style.cssText="padding:3px 10px;border-radius:999px;background:rgba(16,18,28,0.66);color:#d7e2f5;font-size:11px;white-space:nowrap;",t.appendChild(i),t.appendChild(a),t.appendChild(n),o.appendChild(t);let c=!1,l=!1;return{setVisible(u,p){u!==c&&(t.style.display=u?"flex":"none",c=u),p!==l&&(n.style.display=p?"block":"none",l=p)}}}function kr(o,e){const t=document.createElement("div");t.id="auto-pause-overlay",t.setAttribute("data-ui-interactive","true"),t.style.cssText="position:absolute;inset:0;z-index:25;background:rgba(14,16,26,0.72);backdrop-filter:blur(4px);display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:pointer;pointer-events:auto;";const i=document.createElement("div");i.style.cssText="padding:20px 26px;border-radius:14px;background:rgba(28,30,44,0.94);border:1.5px solid rgba(240,214,174,0.55);box-shadow:0 12px 32px rgba(0,0,0,0.55);text-align:center;";const s=document.createElement("div");s.textContent="일시정지됨 — 눌러서 계속",s.style.cssText="font-size:17px;font-weight:800;color:#fbf3e6;letter-spacing:-0.01em;";const a=document.createElement("div");return a.textContent="화면을 누르거나 이동 키를 누르면 이어집니다",a.style.cssText="margin-top:6px;font-size:12px;color:#c7cedf;",i.appendChild(s),i.appendChild(a),t.appendChild(i),o.appendChild(t),t.addEventListener("pointerdown",n=>{n.stopPropagation(),e()}),{setVisible(n){t.style.display=n?"flex":"none"}}}async function wr(){if(typeof navigator<"u"&&typeof navigator.vibrate=="function"){let g=!1;const L=()=>{g=!0};window.addEventListener("pointerdown",L,{capture:!0,once:!0,passive:!0}),window.addEventListener("keydown",L,{capture:!0,once:!0,passive:!0}),window.addEventListener("touchstart",L,{capture:!0,once:!0,passive:!0});const S=navigator.vibrate.bind(navigator);try{Object.defineProperty(navigator,"vibrate",{configurable:!0,value:R=>g?S(R):!1})}catch{}}const o=document.getElementById("game-canvas-host"),e=document.getElementById("hud-root"),t=document.getElementById("game-shell"),i=document.getElementById("menu-backdrop"),s=performance.now();let a=xr(),n,c=null;if(a.autoStart){c=Ga(()=>import("./renderer-BeHE7d5T.js"),__vite__mapDeps([0,1,2,3]),import.meta.url);const[g]=await Promise.all([ta(a.stageId),Xa()]);n=g}else{const[g]=await Promise.all([ta(a.stageId),Xa()]);n=g}let l=null,u=null;const p=()=>{try{const g=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,L=typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:8,S=navigator.deviceMemory;if(g&&(typeof S=="number"&&S<=2||L<=2))return"low";if(g&&(typeof S=="number"&&S<=4||L<=4))return"medium"}catch{}return"high"};let h=a.quality==="auto"?p():a.quality,v=a.quality==="auto";const x="gupa_e1_damage_numbers",b=()=>{if(a.damageNumbers)return a.damageNumbers;try{const g=window.localStorage.getItem(x);if(g==="all"||g==="crit"||g==="off")return g}catch{}return"all"};let f="full",k=!1,$=b();const C=g=>{$=g,l&&l.applyStimulusSettings(f,k,g);try{window.localStorage.setItem(x,g)}catch{}},_=async g=>l||u||(u=(async()=>{const L=await(c??Ga(()=>import("./renderer-BeHE7d5T.js"),__vite__mapDeps([0,1,2,3]),import.meta.url)),S=new L.GameRenderer;return S.postProcessEnabled=a.postProcess,S.tiltShiftEnabled=a.tiltShift,S.qualityTier=h,S.shakeMode=f,S.reduceFlash=k,S.damageNumberMode=$,S.skipIntro=a.skipTime>0||a.botMode!=="off",await S.init(o,g),l=S,S})(),u),M=new kn,A=new Js;try{const g=It().data,L=Object.values(g.upgrades??{}).reduce((S,R)=>S+(typeof R=="number"&&Number.isFinite(R)?Math.max(0,Math.floor(R)):0),0);A.migrateLegacyRunRecords([...g.bestRecords??[],...g.runHistory??[]],L)}catch{}const E=vr(t),T=yr(t,n.texts["hud.moveHint"]??n.texts.moveHint??"화면을 누른 채 끌어 이동");let D=!0,q=0,N=0,w=(()=>{try{const g=window.localStorage.getItem("gupa_e1_hitstop_v1");if(g==="0"||g==="false")return!1}catch{}return!0})();const B=g=>{w=g,m&&(m.hitstopEnabled=g);try{window.localStorage.setItem("gupa_e1_hitstop_v1",g?"1":"0")}catch{}},H=g=>{if(D&&!(typeof navigator>"u"||typeof navigator.vibrate!="function"))try{navigator.vibrate(g)}catch{}};let z=a.autoStart,K=!1,le=!1,Re=0,De=performance.now(),ue=a.speed;const pe=a.noTrain?{stats:{},rerolls:0,banishes:0,startLevel:0}:ks(It().data,n.meta);let xe={characterId:a.charId,stageId:a.stageId,difficultyId:a.difficultyId,metaBonuses:{stats:pe.stats,rerolls:pe.rerolls,banishes:pe.banishes,startLevel:1+pe.startLevel},seed:a.seed};const Pe=(g,L)=>!g||g===L||!n.characters[g]?null:pi()||mt(It().data,g,n.characters[g])?g:null,re=Pe(a.companionId,a.charId);let m=new Ha(n,{seed:a.seed,charId:a.charId,companionId:re,stageId:a.stageId,difficulty:a.difficultyId,dailyRuleId:a.dailyRuleId,godMode:a.godMode,metaStats:pe.stats,startLevel:1+pe.startLevel,rerolls:pe.rerolls,banishes:pe.banishes});m.hitstopEnabled=w;let V=new Oa(a.botMode,{useQiCharge:new URLSearchParams(window.location.search).get("chargebot")==="1"});z&&a.skipTime>0&&m.skipToTime(a.skipTime),z&&await _(m);const vt=Number((performance.now()-s).toFixed(1)),st=()=>{z?i.classList.add("hidden"):i.classList.remove("hidden")};st();let ee=0,it=performance.now(),ne=0,ce=60,Ce=0,_e=999,he=0,Me=0,Ye=0;const yt=240,ut=new Float32Array(yt),kt=new Float32Array(yt);let wt=0,Ne=0,Lt=0,fe=0,Xe=0,Ze=0;const Je=()=>{Ce=0,_e=999,he=0,Me=0,Ye=0,wt=0,Ne=0,Lt=0,fe=0,Xe=0,Ze=0},ke={moveX:0,moveY:0,dash:!1,ultimate:!1};let St=0,Ft="",We=null,U=null,ie=0,$e="",je="",Ct="",Ee;if(!document.getElementById("e1-xp-ribbon-style")){const g=document.createElement("style");g.id="e1-xp-ribbon-style",g.textContent=`
      .u1-xp-ribbon-track { height: 6px !important; background: rgba(12, 16, 26, 0.68) !important; }
      .u1-xp-ribbon-fill { transition: width 0.15s cubic-bezier(0.22, 1, 0.36, 1), filter 0.14s ease, box-shadow 0.14s ease !important; box-shadow: 0 0 8px rgba(116, 220, 255, 0.65); }
      .u1-xp-ribbon-fill.e1-xp-surge { filter: brightness(1.75) !important; box-shadow: 0 0 14px rgba(145, 240, 255, 0.98), 0 0 24px rgba(255, 224, 110, 0.8) !important; }
      @keyframes e1DashShake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-4px); }
        45% { transform: translateX(4px); }
        70% { transform: translateX(-3px); }
      }
      .e1-dash-shake { animation: e1DashShake 0.28s ease !important; }
      .e1-dash-notyet {
        position: absolute;
        left: 50%;
        bottom: calc(100% + 6px);
        transform: translateX(-50%);
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(24, 16, 28, 0.92);
        border: 1px solid rgba(255, 206, 128, 0.72);
        color: #ffe3b0;
        font-size: 10px;
        font-weight: 800;
        white-space: nowrap;
        pointer-events: none;
        z-index: 30;
      }
    `,document.head.appendChild(g)}const _t=()=>{const g=m.defenseEvent,L=m.getActiveBossEnemyIdx(),S=L>=0?Math.ceil(m.enemies.hp[L]):0,R=L>=0?m.enemies.enraged[L]:0,P=`${z?1:0}|${K?1:0}|${m.status}|${ze>0?1:0}|${we>0?1:0}|${Math.floor(m.elapsed)}|${Math.ceil(m.hp)}|${Math.ceil(m.playerShield)}|${m.xp}|${m.level}|${m.kills}|${m.gold}|${m.weapons.length}|${m.passives.length}|${Math.floor(m.ultGauge)}|${m.dashCharges}|${Math.ceil(m.dashCooldown*4)}|${S}:${R}|${g?.active?`${Math.ceil(g.timeLeft)}:${Math.ceil(g.hp)}`:0}`;return a.perf?`${P}|${Math.round(ce)}|${m.enemies.activeCount}`:P};let ze=0,At=!1,we=0;const Ae=(g=!0)=>{const L=_t();if(!g&&L===Ft)return;Ft=L;const S=performance.now(),R=ze>0,P=we>0;Ee?.render(vs(m,z,K,a.perf,ce,R,P));const X=m.getActiveBossEnemyIdx();if(X>=0&&!(P&&m.enemies.isMidBoss[X]===1)){const Z=m.enemies.isMidBoss[X]===1,me=e.querySelector(".u1-boss-phase-tag");if(me){const ve=m.enemies.enraged[X]>=2?"3단계":m.enemies.enraged[X]===1?"2단계":Z?"소두목":"1단계";me.textContent!==ve&&(me.textContent=ve)}if(Z){const ve=e.querySelector(".u1-boss-intro-card");if(ve&&ve.dataset.e1MidPatched!=="1"){ve.dataset.e1MidPatched="1";const oe=ve.querySelector(".u1-boss-intro-seal span:last-child");oe&&(oe.textContent="소두목 출현");const te=ve.querySelector('[data-ref="bossPortrait"]'),be=m.enemyDefs[m.enemies.defIdx[X]],ge=be?.sprite&&l?l.captureEnemySilhouetteDataUrl(be.sprite,m.enemies.bossAuraColor[X]||16730184):null;if(te&&ge){te.innerHTML="";const Se=document.createElement("img");Se.className="u1-boss-intro-img loaded",Se.alt=be?.name??"소두목",Se.src=ge,Se.style.cssText="width:100%;height:100%;object-fit:contain;border-radius:16px;display:block;",te.appendChild(Se),te.classList.add("has-real-portrait")}}}const Be=e.querySelector(".u1-boss-hp-track, .u1-boss-bar-track, .u1-boss-bar");if(Be&&Be.dataset.e1Ticks!==(Z?"mid":"boss")){Be.dataset.e1Ticks=Z?"mid":"boss",Be.querySelectorAll("[data-e1-boss-tick]").forEach(oe=>oe.remove());const ve=Z?[50]:[35,70];getComputedStyle(Be).position==="static"&&(Be.style.position="relative");for(const oe of ve){const te=document.createElement("span");te.setAttribute("data-e1-boss-tick",String(oe)),te.style.cssText=`position:absolute;top:0;bottom:0;left:${oe}%;width:2px;background:rgba(255,244,210,0.82);pointer-events:none;z-index:2;`,Be.appendChild(te)}}}const Q=e.querySelector(".u1-clock, .u1-timer");if(Q&&z&&m.status==="playing"){const Z=m.getNextBossInfo();let me=e.querySelector("[data-e1-next-boss]");if(Z){me||(me=document.createElement("div"),me.setAttribute("data-e1-next-boss","1"),me.style.cssText="margin-top:2px;font-size:10px;font-weight:700;letter-spacing:0.02em;color:#ffdca8;text-shadow:0 1px 3px rgba(0,0,0,0.85);text-align:center;pointer-events:none;white-space:nowrap;",Q.insertAdjacentElement("afterend",me));const Be=Math.max(0,Math.ceil(Z.remainingSec)),ve=Math.floor(Be/60),oe=String(Be%60).padStart(2,"0"),te=`${Z.kind==="midboss"?"소두목":"마두"} ${ve}:${oe}`;me.textContent!==te&&(me.textContent=te),me.style.display=""}else me&&(me.style.display="none")}St=performance.now()-S},mi=()=>{le&&(le=!1,K=!1,Dt.setVisible(!1),Ot(),Ae(!0))},Dt=kr(t,mi),et=new wn(t,{handleActionKeys:!1,isPlayingActive:()=>z&&!K&&m.status==="playing",isRunActive:()=>z&&(m.status==="playing"||K),onPauseToggle:()=>{z&&(K?(le=!1,K=!1,Dt.setVisible(!1)):m.status==="playing"&&(K=!0),Ot(),Ae(!0))},onFirstGesture:()=>M.unlock(),onFirstMove:()=>{le&&mi()},onTapRipple:(g,L)=>{z&&!K&&m.status==="playing"&&l?.spawnTapRipple(g,L)},onSwipeDash:(g,L,S,R)=>{if(!(!z||K||m.status!=="playing"))if(m.dashCharges>0&&m.dashTimer<=0&&m.dashMaxCharges>0){const P=t.getBoundingClientRect();l?.spawnSwipeTrail(g,L,S,R,P.width||390,P.height||844)}else{const P=e.querySelector(".u1-dash-btn");if(P){P.classList.remove("e1-dash-shake"),P.offsetWidth,P.classList.add("e1-dash-shake");let X=P.querySelector(".e1-dash-notyet");X||(X=document.createElement("span"),X.className="e1-dash-notyet",X.textContent="아직",P.appendChild(X)),X.style.display="block";const Q=Number(P.dataset.e1NotYetTimer||0);Q&&window.clearTimeout(Q),P.dataset.e1NotYetTimer=String(window.setTimeout(()=>{X&&(X.style.display="none"),P.classList.remove("e1-dash-shake")},560))}}}}),Pt=It().data.settings;et.setSwipeDashSettings(Pt.swipeDashEnabled??!0,Pt.swipeDashSensitivity??"normal");let ei=null;fetch(Xt("./data/controls.json"),{cache:"no-store"}).then(g=>g.ok?g.json():null).then(g=>{g?.swipeDash&&et.applySwipeConfig(g.swipeDash),g?.qiCharge&&(ei=g.qiCharge,m.applyQiChargeConfig(g.qiCharge))}).catch(()=>{});const bi="gupa_hint_qicharge_seen";let ti=!1;try{ti=window.localStorage.getItem(bi)==="1"}catch{ti=!1}const se=document.createElement("div");se.setAttribute("data-e1-qi-hint","1"),se.style.cssText=["position:absolute","left:50%","top:22%","transform:translateX(-50%)","z-index:45","display:none","padding:7px 13px","border-radius:999px","background:rgba(16,18,28,0.9)","border:1px solid rgba(255,216,130,0.68)","box-shadow:0 6px 18px rgba(0,0,0,0.55)","color:#fff4da","font-size:12px","font-weight:700","white-space:nowrap","pointer-events:none","transition:opacity 0.25s ease"].join(";"),se.textContent="멈추면 기가 모인다 — 가득 차면 분출",t.appendChild(se);let nt=0;window.__GUPA_BUILD_INFO__={buildId:Le,buildLabel:ri,buildTime:ja};let Bt=null,Qe=!1,Ue=null,pt=null,qt=!1,ii=!1,Nt=!1;const d="gupa_e167_reload_attempts",y=2,G=()=>z&&m.status==="playing",I=g=>{try{const L=window.sessionStorage.getItem(d);if(!L)return 0;const S=JSON.parse(L);return S.fromBuild!==Le||g&&S.target&&S.target!==g?0:typeof S.count=="number"&&S.count>0?Math.floor(S.count):0}catch{return 0}},O=(g,L)=>{try{window.sessionStorage.setItem(d,JSON.stringify({fromBuild:Le,target:g,count:L,ts:Date.now()}))}catch{}},J=()=>{try{window.sessionStorage.removeItem(d)}catch{}},ae=document.createElement("div");ae.setAttribute("data-e1-version-lock-modal","1"),ae.setAttribute("role","alertdialog"),ae.setAttribute("aria-modal","true"),ae.style.cssText=["position:absolute","inset:0","z-index:120","display:none","align-items:center","justify-content:center","padding:20px","background:rgba(7,9,16,0.86)","backdrop-filter:blur(6px)","pointer-events:auto"].join(";");const ot=document.createElement("div");ot.style.cssText=["width:100%","max-width:316px","padding:22px 18px 20px","border-radius:18px","background:linear-gradient(180deg,#231724 0%,#141522 100%)","border:1.5px solid rgba(255,212,126,0.68)","box-shadow:0 16px 42px rgba(0,0,0,0.78),0 0 28px rgba(214,54,56,0.28)","color:#f6f0e4","text-align:center","display:flex","flex-direction:column","align-items:center","gap:10px"].join(";");const ht=document.createElement("div");ht.textContent="판본 갱신 필요",ht.style.cssText=["padding:3px 11px","border-radius:999px","background:rgba(214,54,56,0.22)","border:1px solid rgba(255,152,138,0.52)","color:#ffd6a6","font-size:11px","font-weight:800","letter-spacing:0.08em"].join(";");const rt=document.createElement("div");rt.textContent="새 판이 올라왔습니다. 받아야 계속할 수 있습니다",rt.style.cssText="font-size:16px;font-weight:800;line-height:1.42;color:#fff7e8;word-break:keep-all;";const Ht=document.createElement("div");Ht.setAttribute("data-e1-lock-detail","1"),Ht.style.cssText="font-size:12px;line-height:1.45;color:rgba(244,232,208,0.82);word-break:keep-all;";const Ge=document.createElement("button");Ge.type="button",Ge.setAttribute("data-e1-lock-btn","1"),Ge.textContent="지금 받기",Ge.style.cssText=["margin-top:4px","width:100%","padding:12px 16px","border-radius:12px","border:1px solid rgba(255,224,152,0.78)","background:linear-gradient(180deg,#d8453a 0%,#9e2324 100%)","color:#fff8ea","font-size:14.5px","font-weight:800","cursor:pointer","box-shadow:0 6px 18px rgba(0,0,0,0.45)"].join(";"),ot.append(ht,rt,Ht,Ge),ae.appendChild(ot),t.appendChild(ae);const Mt=()=>{I(Ue)>=y?(rt.textContent="새 판 적용이 끝나지 않았습니다",Ht.textContent="브라우저를 닫았다 다시 열어 주세요. 저장된 기록과 은화는 그대로 유지됩니다.",Ge.style.display="none"):(rt.textContent="새 판이 올라왔습니다. 받아야 계속할 수 있습니다",Ht.textContent=pt==="dataMismatch"?"게임 데이터와 판본이 어긋나 새로 받아야 합니다. 저장 기록은 유지됩니다.":"지금 받기를 누르면 최신 판본으로 갱신됩니다. 저장 기록은 유지됩니다.",Ge.style.display="",Ge.disabled=!1,Ge.textContent="지금 받기"),ae.style.display="flex"},Ri=async()=>{if(Nt)return;const g=Ue||"latest",L=I(g);if(L>=y){Mt();return}Nt=!0,Ge.disabled=!0,Ge.textContent="받는 중…";const S=L+1;O(g,S);try{if(S===1){if(Bt&&await Bt.update().catch(()=>{}),"caches"in window){const P=await window.caches.keys(),X=`gupa-survivors-${g}`;await Promise.all(P.filter(Q=>Q!==X).map(Q=>window.caches.delete(Q)))}window.location.reload();return}if("caches"in window){const P=await window.caches.keys();await Promise.all(P.map(X=>window.caches.delete(X)))}if("serviceWorker"in navigator){const P=await navigator.serviceWorker.getRegistrations(),X=new URL("./",window.location.href).href;await Promise.all(P.filter(Q=>Q.scope.startsWith(X)||X.startsWith(Q.scope)).map(Q=>Q.unregister().catch(()=>!1)))}const R=new URL(window.location.href);R.searchParams.set("v",g),window.location.replace(R.toString())}catch{window.location.reload()}};Ge.addEventListener("click",()=>{Ri()});const Di=async()=>{if(typeof navigator<"u"&&navigator.onLine===!1)return null;const g=typeof AbortController<"u"?new AbortController:null,L=g?window.setTimeout(()=>g.abort(),3500):null;try{const P=await fetch(`./version.json?t=${Date.now()}`,{cache:"no-store",signal:g?.signal});if(P.ok&&!(P.headers.get("content-type")||"").toLowerCase().includes("text/html")){const Q=await P.json();if(Q&&typeof Q.build=="string"&&Q.build.trim().length>0)return{build:Q.build.trim(),minBuild:typeof Q.minBuild=="string"&&Q.minBuild.trim().length>0?Q.minBuild.trim():Q.build.trim(),label:typeof Q.label=="string"?Q.label.trim():void 0,time:typeof Q.time=="string"?Q.time.trim():void 0}}}catch{}finally{L!==null&&window.clearTimeout(L)}const S=typeof AbortController<"u"?new AbortController:null,R=S?window.setTimeout(()=>S.abort(),3e3):null;try{const P=await fetch(`./VERSION.txt?t=${Date.now()}`,{cache:"no-store",signal:S?.signal});if(!P.ok||(P.headers.get("content-type")||"").toLowerCase().includes("text/html"))return null;const Q=an(await P.text());return Q.buildId?{build:Q.buildId,minBuild:Q.buildId,label:Q.buildLabel??void 0}:null}catch{return null}finally{R!==null&&window.clearTimeout(R)}},$t=()=>{if(Le==="dev")return null;const g=typeof n?.meta?.build=="string"?n.meta.build.trim():"";return g&&g!==Le?g:null},ai=async g=>{if(Le==="dev")return{status:"dev",updated:!1,current:Le,remote:null,versionUnverified:!1};const L=$t();if(L)return Qe=!0,Ue=L,pt="dataMismatch",G()||Mt(),{status:"mismatch",updated:!0,current:Le,remote:L,reason:"dataMismatch",versionUnverified:!1};const S=await Di();return S?en(Le,S)?(Qe=!0,Ue=S.build,pt="server",Bt&&Bt.update().catch(()=>{}),G()||Mt(),{status:"mismatch",updated:!0,current:Le,remote:S.build,reason:"server",versionUnverified:!1}):(Qe=!1,Ue=null,pt=null,J(),{status:"ok",updated:!1,current:Le,remote:S.build,versionUnverified:!1}):{status:"offline",updated:!1,current:Le,remote:null,versionUnverified:!0}};if(typeof navigator<"u"&&"serviceWorker"in navigator){if(new URLSearchParams(window.location.search).has("nosw"))navigator.serviceWorker.getRegistrations().then(L=>{const S=new URL("./",window.location.href).href;for(const R of L)(R.scope.startsWith(S)||S.startsWith(R.scope))&&R.unregister()}).catch(()=>{});else if(window.location.protocol==="https:"||window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"){const L=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!L&&!Qe)return;if(G()){Qe=!0,pt=pt||"server";return}const R=Ue||"sw-controller",P=I(R);if(P>=y){Qe=!0,Mt();return}Nt||(Nt=!0,O(R,P+1),window.location.reload())});const S=()=>{const R=Le&&Le!=="dev"?`./sw.js?v=${encodeURIComponent(Le)}`:"./sw.js";navigator.serviceWorker.register(R,{scope:"./",updateViaCache:"none"}).then(P=>{Bt=P,P.update().catch(()=>{})}).catch(()=>{})};document.readyState==="complete"?S():window.addEventListener("load",S,{once:!0})}}ai().then(g=>{g.status==="offline"&&(qt=!0)});const Pi=()=>{M.unlock()};window.addEventListener("pointerdown",Pi,{passive:!0}),window.addEventListener("touchstart",Pi,{passive:!0}),window.addEventListener("touchend",Pi,{passive:!0}),window.addEventListener("keydown",Pi,{passive:!0});let si=null;const Ot=()=>{const g=z&&!K&&!document.hidden&&m.status==="playing",L=navigator.wakeLock;if(!(!L||typeof L.request!="function")){if(g){if(si&&!si.released)return;L.request("screen").then(S=>{si=S}).catch(()=>{})}else if(si){const S=si;si=null,S.release().catch(()=>{})}}};e.addEventListener("click",g=>{const S=g.target?.closest("button");if(!S||S.disabled)return;M.unlock();const R=(S.textContent??"").trim();/출진|한판 더|구매|강화|확정|제작 표시|결과 보기/.test(R)||S.classList.contains("u1-btn-cta")?M.playUiSfx("sfx_ui_confirm"):/뒤로|닫기|취소|나가기|건너뛰기/.test(R)?M.playUiSfx("sfx_ui_cancel"):M.playUiSfx("sfx_ui_click")});const Ra=()=>{!z||K||m.status!=="playing"||V.mode!=="off"||(le=!0,K=!0,Dt.setVisible(!0),Ae(!0))};document.addEventListener("visibilitychange",()=>{M.setTabHidden(document.hidden),document.hidden?Ra():ai(),Ot()}),window.addEventListener("blur",()=>{Ra(),Ot()});let ni=!1;const Ni=(g=!1)=>{if(ni||!z||!m)return!1;if(m.status==="victory"||m.status==="defeat")return ni=!0,!1;if(!g&&(V.mode!=="off"||m.elapsed<5&&m.kills===0&&m.gold===0))return!1;try{const L=m.getStatsSnapshot(),S=It(),R=ws(S.data,{characterId:L.charId,stageId:L.stageId,difficultyId:L.difficultyId,victory:!1,elapsedSec:L.elapsed,kills:L.kills,silverEarned:L.gold,level:L.level,weaponIds:L.weapons.map(P=>P.id),passiveIds:L.passives.map(P=>P.id),evolvedIds:L.weapons.filter(P=>P.evolved).map(P=>P.id),isDaily:!1},n.characters);return Te(R.save),ni=!0,!0}catch{return!1}};window.addEventListener("pagehide",()=>{Ni(!1)}),window.addEventListener("beforeunload",()=>{Ni(!1)});const Ji=async g=>{const L=await ai();if(L.status==="mismatch"){Mt();return}if(qt=L.status==="offline",xe=g,!n.stages[g.stageId]){n=await ta(g.stageId);const ve=$t();if(ve){Qe=!0,Ue=ve,pt="dataMismatch",Mt();return}}const S=g.seed??Date.now()&2147483647,R=g,P="companionId"in R&&R.companionId!==void 0?R.companionId:"allyId"in R&&R.allyId!==void 0?R.allyId:a.companionId??It().data.selectedCompanionId??null,X=Pe(P,g.characterId);let Q=R.dailyRuleId??R.ruleId??a.dailyRuleId??null;if(!Q&&typeof g.seed=="number"){const ve=Li();g.seed===ve.seed&&g.stageId===ve.stageId&&g.characterId===ve.characterId&&(Q=ve.ruleId)}m=new Ha(n,{seed:S,charId:g.characterId,companionId:X,stageId:g.stageId,difficulty:g.difficultyId,dailyRuleId:Q,godMode:a.godMode,metaStats:g.metaBonuses?.stats,startLevel:g.metaBonuses?.startLevel??1,rerolls:g.metaBonuses?.rerolls??0,banishes:g.metaBonuses?.banishes??0}),m.hitstopEnabled=w,ei&&m.applyQiChargeConfig(ei);const Z=new URLSearchParams(window.location.search).get("chargebot")==="1";V=new Oa(a.botMode,{useQiCharge:Z}),et.resetRunMovement(),K=!1,le=!1,Dt.setVisible(!1),ee=0,Je();const me=!l;M.preloadBattleSfx(),M.playRunStartAccent();const Be=await _(m);me||await Be.attachSim(m),z=!0,ni=!1,we=0,ze=0,At=!1,ii=!1,De=performance.now(),st(),Ot(),window.__game&&(window.__game.sim=m),Ae(!0)};Ee=mr(e,{getData:()=>n,getRunState:()=>z?vs(m,z,K,a.perf,ce,ze>0):null,startRun:g=>{M.unlock(),Ji(g)},endRun:()=>{z&&!ni&&m&&m.status==="playing"&&V.mode==="off"&&Ni(!1),z=!1,K=!1,le=!1,we=0,ze=0,At=!1,Dt.setVisible(!1),st(),Ot(),Ae(),Bt&&Bt.update().catch(()=>{}),Qe?Mt():ai()},retryRun:()=>{M.unlock();const g=(xe.seed??a.seed)+1>>>0;Ji({...xe,seed:g})},setPaused:g=>{z&&(K=g,g||(le=!1,Dt.setVisible(!1)),Ot(),Ae())},chooseLevelUp:g=>{z&&(M.playUiSfx("sfx_ui_confirm"),m.chooseLevelUpById(g),Ae())},rerollLevelUp:()=>{if(!z)return!1;const g=m.rerollLevelUp();return g&&Ae(),g},banishLevelUp:g=>{if(!z)return!1;const L=m.banishLevelUp(g);return L&&Ae(),L},triggerDash:()=>{!z||K||et.triggerDash()},triggerUltimate:()=>{!z||K||et.triggerUltimate()},applySettings:g=>{M.applyVolume(g.muted,g.masterVolume,g.sfxVolume,g.bgmVolume);const L=g;typeof L.bgmEnabled=="boolean"&&M.setBgmEnabled(L.bgmEnabled),typeof L.sfxEnabled=="boolean"&&M.setSfxEnabled(L.sfxEnabled),typeof L.masterMuted=="boolean"&&M.setMasterMuted(L.masterMuted),D=g.vibration!==!1,f=g.screenShake,k=g.reduceFlash;const S=g.damageNumbers;(S==="all"||S==="crit"||S==="off")&&C(S),l&&l.applyStimulusSettings(g.screenShake,g.reduceFlash,$),et.setSwipeDashSettings(g.swipeDashEnabled??!0,g.swipeDashSensitivity??"normal")}});const ea=()=>f==="off"&&k&&!w&&!D&&$==="off",zs=g=>{const L="gupa_e1_prev_stimulus_v1";if(g){try{const X={screenShake:f,reduceFlash:k,vibration:D,hitstop:w,damageNumbers:$};window.localStorage.setItem(L,JSON.stringify(X))}catch{}const S=e.querySelector('[data-shake="off"]');S&&!S.classList.contains("active")&&S.click();const R=e.querySelector('[data-toggle="reduceFlash"]');R&&!R.classList.contains("on")&&R.click();const P=e.querySelector('[data-toggle="vibration"]');P&&P.classList.contains("on")&&P.click(),B(!1),C("off")}else{let S={screenShake:"full",reduceFlash:!1,vibration:!0,hitstop:!0,damageNumbers:"all"};try{const Q=window.localStorage.getItem(L);if(Q){const Z=JSON.parse(Q);(Z.screenShake==="full"||Z.screenShake==="reduced"||Z.screenShake==="off")&&(S.screenShake=Z.screenShake==="off"?"full":Z.screenShake),typeof Z.reduceFlash=="boolean"&&(S.reduceFlash=Z.reduceFlash),typeof Z.vibration=="boolean"&&(S.vibration=Z.vibration),typeof Z.hitstop=="boolean"&&(S.hitstop=Z.hitstop),(Z.damageNumbers==="all"||Z.damageNumbers==="crit"||Z.damageNumbers==="off")&&(S.damageNumbers=Z.damageNumbers==="off"?"all":Z.damageNumbers)}}catch{}const R=e.querySelector(`[data-shake="${S.screenShake}"]`);R&&!R.classList.contains("active")&&R.click();const P=e.querySelector('[data-toggle="reduceFlash"]');P&&P.classList.contains("on")!==S.reduceFlash&&P.click();const X=e.querySelector('[data-toggle="vibration"]');X&&X.classList.contains("on")!==S.vibration&&X.click(),B(S.hitstop),C(S.damageNumbers)}l&&l.applyStimulusSettings(f,k,$),zi()},zi=()=>{const g=e.querySelector('[data-toggle="reduceFlash"]');if(!g)return;const L=g.closest(".u1-setting-row"),S=L?.parentElement;if(!L||!S)return;const R=ea();let P=S.querySelector("[data-e1-low-stimulus]");if(P)P.classList.toggle("on",R),P.setAttribute("aria-checked",String(R));else{const te=document.createElement("div");te.className="u1-setting-row",te.setAttribute("data-e1-low-stimulus-row","1");const be=document.createElement("div");be.style.cssText="min-width:0;flex:1";const ge=document.createElement("div");ge.className="u1-setting-name",ge.textContent="자극 줄이기";const Se=document.createElement("div");Se.className="u1-setting-desc",Se.textContent="흔들림·번쩍임·멈칫·진동·숫자 한 번에 끄기",be.append(ge,Se),P=document.createElement("button"),P.type="button",P.className=`u1-switch${R?" on":""}`,P.setAttribute("role","switch"),P.setAttribute("aria-checked",String(R)),P.setAttribute("aria-label","자극 줄이기"),P.dataset.e1LowStimulus="1",P.addEventListener("click",()=>{zs(!ea())}),te.append(be,P),(S.querySelector("[data-shake]")?.closest(".u1-setting-row")??L).insertAdjacentElement("beforebegin",te)}const X=S.querySelectorAll("[data-e1-dmg]");X.length>0&&X.forEach(te=>te.classList.toggle("active",te.dataset.e1Dmg===$));const Q=S.querySelectorAll("[data-e1-hitstop]");if(Q.length>0&&Q.forEach(te=>te.classList.toggle("active",te.dataset.e1Hitstop===(w?"1":"0"))),S.querySelector("[data-damage-numbers]")||S.querySelector("[data-e1-damage-row]"))return;const Z=document.createElement("div");Z.className="u1-setting-row",Z.setAttribute("data-e1-damage-row","1");const me=document.createElement("span");me.className="u1-setting-name",me.textContent="피해 숫자";const Be=document.createElement("div");Be.className="u1-mini-seg";const ve=[["off","끄기"],["crit","치명타만"],["all","전부"]],oe=[];for(const[te,be]of ve){const ge=document.createElement("button");ge.type="button",ge.className=`u1-mini-seg-btn${$===te?" active":""}`,ge.textContent=be,ge.dataset.e1Dmg=te,ge.addEventListener("click",()=>{C(te);for(const Se of oe)Se.classList.toggle("active",Se.dataset.e1Dmg===te);zi()}),oe.push(ge),Be.appendChild(ge)}if(Z.append(me,Be),L.insertAdjacentElement("afterend",Z),!S.querySelector("[data-e1-hitstop-row]")){const te=document.createElement("div");te.className="u1-setting-row",te.setAttribute("data-e1-hitstop-row","1");const be=document.createElement("span");be.className="u1-setting-name",be.textContent="타격 멈칫";const ge=document.createElement("div");ge.className="u1-mini-seg";const Se=[];for(const[xi,Hs]of[[!0,"켜기"],[!1,"끄기"]]){const jt=document.createElement("button");jt.type="button",jt.className=`u1-mini-seg-btn${w===xi?" active":""}`,jt.textContent=Hs,jt.dataset.e1Hitstop=xi?"1":"0",jt.addEventListener("click",()=>{B(xi);for(const Na of Se)Na.classList.toggle("active",Na.dataset.e1Hitstop===(xi?"1":"0"));zi()}),Se.push(jt),ge.appendChild(jt)}te.append(be,ge),Z.insertAdjacentElement("afterend",te)}},Da=()=>{if(!ri||ri==="dev")return;const g=e.querySelector(".u1-title-ver-line");if(!g||(g.textContent??"").includes(ri))return;let L=g.querySelector("[data-e1-build-label]");L||(L=document.createElement("span"),L.setAttribute("data-e1-build-label","1"),L.style.cssText="font-size:10px;font-weight:700;color:rgba(244,232,208,0.78);letter-spacing:0.01em;margin-left:4px;font-variant-numeric:tabular-nums;white-space:nowrap;",g.appendChild(L)),L.textContent=ri};Da(),new MutationObserver(()=>{if(zi(),Da(),m&&m.dashMaxCharges===0){const g=e.querySelector('button[aria-label*="경공"], .u1-dash-btn');if(g&&g.dataset.e1NoDash!=="1"&&(g.dataset.e1NoDash="1",g.classList.contains("daily-locked")||(g.style.opacity="0.38",g.style.filter="grayscale(0.9)",g.style.pointerEvents="none"),!(g.textContent??"").includes("금지"))){const L=g.querySelector("span:last-child");L&&(L.textContent="금지")}}}).observe(e,{childList:!0,subtree:!0});const Fs={lantern:{source:"unloaded",file:"",triangles:0,parts:0,widthM:0,heightM:0},gate:{source:"unloaded",file:"",triangles:0,parts:0,widthM:0,heightM:0}},qs=()=>{let g=1e3/Math.max(1,ce),L=g,S=g;if(Ne>0){let P=0;for(let Q=0;Q<Ne;Q++){const Z=ut[Q];kt[Q]=Z,P+=Z}g=P/Ne;const X=kt.subarray(0,Ne);X.sort(),L=X[Math.min(Ne-1,Math.floor(Ne*.95))],S=X[Math.min(Ne-1,Math.floor(Ne*.99))]}const R=l;return{fps:ce,avgFps:he>0?Ce/he:ce,minFps:he>0?_e:ce,frameSamples:he,avgFrameMs:Number(g.toFixed(2)),p95FrameMs:Number(L.toFixed(2)),p99FrameMs:Number(S.toFixed(2)),maxFrameMs:Number(Lt.toFixed(2)),qualityTier:R?R.qualityTier:h,autoQuality:v,timings:{envMs:Number((R?.lastTimings.envMs??0).toFixed(2)),updateMs:Number((R?.lastTimings.updateMs??0).toFixed(2)),webglMs:Number((R?.lastTimings.webglMs??0).toFixed(2)),overlayMs:Number((R?.lastTimings.overlayMs??0).toFixed(2)),uiMs:Number(St.toFixed(2))},lastStepMs:m.lastStepMs,avgStepMs:m.getStatsSnapshot().avgStepMs,enemyCount:m.enemies.activeCount,projectileCount:m.projectiles.activeCount,orbCount:m.orbs.activeCount,drawCalls:R?.drawCalls??0,dataSource:n.source,loadedSprites:R?R.sprites.getLoadedIds():[],bootMs:vt,jsHeapMB:(()=>{const P=performance.memory;return P&&typeof P.usedJSHeapSize=="number"?Number((P.usedJSHeapSize/(1024*1024)).toFixed(1)):null})(),gpuMemory:R?R.getGpuMemoryStats():{textures:0,geometries:0,estGpuMB:0,enemyMegaSize:0,packedEnemySprites:[]},bakedFxCount:R?.pixelFx.bakedCount??0,floorAvgLuminance:R?.floorAvgLuminance??96,stageExposures:R?R.getStageExposures():{},meshProps:R?.meshRenderer.activePropCount??0,meshAssets:R?R.meshRenderer.getAssetInfo():Fs}};window.__game={sim:m,ui:Ee,stats:()=>m.getStatsSnapshot(),setSpeed:g=>{ue=Math.max(.25,Math.min(32,g))},grantLevel:(g=1)=>{m.grantLevel(g),Ae(!0)},spawn:(g,L=1)=>m.spawn(g,L),spawnBoss:g=>{const L=m.spawnBossNow(g);return oi(),Ae(!0),L},triggerUlt:()=>{m.ultGauge=100,m.step({moveX:0,moveY:0,dash:!1,ultimate:!0},Ut),oi(),Ae(!0)},triggerJointStrike:g=>{const L=m.triggerJointStrikeNow(g);return oi(),Ae(!0),L},triggerCompanionStrike:()=>{const g=m.triggerCompanionJointStrike();return oi(),Ae(!0),g},getAvailableCompanions:g=>{const L=g??m.charId,S=It().data,R=pi();return Object.keys(n.characters).filter(P=>P!==L&&(R||mt(S,P,n.characters[P])))},triggerHazard:()=>{const g=m.triggerStageHazardNow();return oi(),g},triggerEvent:g=>{m.startDefenseEvent(g),Ae(!0)},settleInterruptedRun:()=>Ni(!0),audioState:()=>M.getDebugState(),enableSfxLog:g=>M.enableSfxLog(g,!1),getSfxLog:()=>M.getSfxLog(),clearSfxLog:()=>M.clearSfxLog(),playHeartbeatLow:(g=1)=>M.playHeartbeatLow(g),setBgmEnabled:g=>M.setBgmEnabled(g),setSfxEnabled:g=>M.setSfxEnabled(g),setMasterMuted:g=>M.setMasterMuted(g),getAudioToggleState:()=>M.getAudioToggleState(),setQuality:g=>{g==="auto"?(v=!0,fe=0,Xe=0):(v=!1,h=g,l?.setQualityTier(g))},setDamageNumbers:g=>{C(g)},getDamageNumbers:()=>$,getStimulusState:()=>({screenShake:f,reduceFlash:k,hitstopEnabled:w,vibrationEnabled:D,damageNumbers:$,lowStimulus:ea()}),triggerInkBanner:(g,L="오의 각성",S=16770155,R=1.2,P=!0)=>{l?.triggerInkBanner(g,L,S,R,P)},spawnMidBossNow:(g=0)=>{const L=m.spawnMidBossNow(g);return L>=0&&(we=ue>=8?0:1.25),L},forceBossPatternNow:(g,L)=>m.forceBossPatternNow(g,L),getNextBossInfo:()=>m.getNextBossInfo(),getStageBossSchedule:()=>m.getStageBossSchedule(),leaderboard:{onlineEnabled:A.onlineEnabled,submit:g=>A.submit(g),top:g=>A.top(g),around:(g,L,S)=>A.around(g,L,S),mine:g=>A.mine(g),recent:g=>A.getRecent(g),clear:()=>A.clear()},getLocalRecords:()=>A.getAllRecordsForUI(),buildInfo:()=>({buildId:Le,buildLabel:ri,buildTime:ja}),checkForUpdate:()=>ai(),getVersionLockState:()=>({locked:Qe,modalVisible:ae.style.display!=="none",remoteBuild:Ue,reason:pt,reloadAttempts:I(Ue),currentRunVersionUnverified:qt}),resetPerf:Je,perf:qs,renderDiag:()=>l?.getRenderDiagnostics()??null,restart:async(g={})=>{a={...a,...g},ue=a.speed,l&&(l.postProcessEnabled=a.postProcess,l.tiltShiftEnabled=a.tiltShift),await Ji({characterId:a.charId,stageId:a.stageId,difficultyId:a.difficultyId,metaBonuses:xe.metaBonuses,seed:a.seed}),a.skipTime>0&&(m.skipToTime(a.skipTime),Ae(!0))}};function oi(){l?.ingestEvents(m.events,m),M.processEvents(m.events,m.charId,m.elapsed);let g=!1;for(let L=0;L<m.events.count;L++){const S=m.events.items[L];if(S.type===W.Hit&&(S.flag&1)===1){const R=performance.now();R-q>=120&&(q=R,H(12))}else if(S.type===W.GuardBreak)H(S.value===ia.Boss?[24,18,42]:[16,14,28]);else if(S.type===W.BossSlam)H(S.flag>=2?[18,12,26]:14);else if(S.type===W.BossKill)H([30,22,30,22,65]);else if(S.type===W.Kill&&S.value===ia.Elite)H([18,22,34]);else if(S.type===W.PlayerHit)H([24,18,36]),Ee.notify({type:"playerHurt"});else if(S.type===W.Ultimate)H([22,16,42]),Ee.notify({type:"ultimateCast",name:S.text,sectColor:m.charDef.color}),g=!0;else if(S.type===W.Evolve)H([18,14,18,14,45]),Ee.notify({type:"evolutionAwaken",name:S.text,sectColor:m.charDef.color}),g=!0;else if(S.type===W.BossSpawn)H([28,18,40]),Ee.notify({type:"toast",text:`마두 출현 — ${S.text}`}),g=!0;else if(S.type===W.MidBossSpawn)H([24,16,36]),we=ue>=8?0:1.25,g=!0;else if(S.type===W.MidBossKill)H([24,18,45]),Ee.notify({type:"toast",text:`${S.text||"소두목"} 격파! 비급 상자 획득`}),g=!0;else if(S.type===W.BossEnrage)H([28,20,44]),Ee.notify({type:"toast",text:S.text}),g=!0;else if(S.type===W.EliteSpawn)H([18,14,24]),Ee.notify({type:"toast",text:`정예 등장: ${S.text}`});else if(S.type===W.EventStart||S.type===W.EventEnd)H(S.type===W.EventStart?16:S.flag===1?[18,12,28]:[30,18]),Ee.notify({type:"toast",text:S.text}),g=!0;else if(S.type===W.ChestOpen)H([16,12,24]),Ee.notify({type:"toast",text:`비급 상자: ${S.text}`}),g=!0;else if(S.type===W.JointStrike){const R=(S.text||"협객 합격 지원").split("|"),P=R[0]||"협객 합격 지원",X=R[1]||void 0,Q=R[2]||m.jointStrikeAllyId||m.companionId||"",Z=Q?n.characters[Q]:void 0;Q?Ee.notify({type:"companionAppear",companionId:Q,name:Z?`${Z.sect} ${Z.name}`:P,skillName:X,sectColor:Z?.color}):Ee.notify({type:"toast",text:`${P}!`}),g=!0}else S.type===W.Revive?(Ee.notify({type:"toast",text:n.texts.reviveBanner??"기사회생으로 다시 일어섰습니다!"}),g=!0):S.type===W.Pickup&&S.flag===10?((!U||!U.isConnected)&&(U=e.querySelector(".u1-xp-ribbon-fill")),U&&(U.classList.add("e1-xp-surge"),ie=.22),m.level<=2&&(g=!0)):S.type===W.LevelUp?(H([14,12,22]),g=!0):(S.type===W.Victory||S.type===W.Defeat)&&(H(S.type===W.Victory?[20,16,20,16,50]:[45,25,65]),ni=!0,At||(At=!0,ze=ue>=8?0:2.5,ze>0&&(S.type===W.Victory?l?.triggerInkBanner("혈월을 베고 동이 튼다",m.stageDef.name,16770155,2.35,!0):l?.triggerInkBanner("쓰러지다","붉은 달이 산문을 덮는다",14235720,2.35,!1))),g=!0)}return g}function Pa(g){const L=performance.now();St=0;const S=Math.max(.001,(g-it)/1e3),R=Math.min(.1,S);if(it=g,Me+=S,Ye++,Me>=.25&&(ce=Ye/Me,Me=0,Ye=0,z&&m.tick>30&&(Ce+=ce,he++,ce<_e&&(_e=ce))),v&&l!==null&&z&&!K&&m.tick>30&&l&&(fe+=S,Xe++,fe>=.35)){const oe=Xe/fe;fe=0,Xe=0,oe<48?(Ze++,Ze>=2&&(Ze=0,l.qualityTier==="high"&&oe<38?l.setQualityTier("low"):l.qualityTier==="high"&&oe<48?l.setQualityTier("medium"):l.qualityTier==="medium"&&oe<46&&l.setQualityTier("low"))):Ze=0}let X=!1;if(z&&!K&&(m.status==="levelup"&&V.mode!=="off"&&(m.chooseLevelUp(V.chooseLevelUp(m)),X=!0),m.status==="playing")){const oe=m.bossVictoryDelay>0?.25:ue===1&&m.nearMissSlowMoTimer>0?.34:ue===1&&m.massKillSlowMoTimer>0?.38:ue;ee+=R*oe;const te=oe<=1?2:Math.max(4,Math.ceil(oe*2));let be=0;for(;ee>=Ut&&be<te&&m.status==="playing";)V.mode!=="off"?V.decideInput(m,ke):et.sample(ke,Ut),m.step(ke,Ut),oi()&&(X=!0),V.mode!=="off"&&m.pendingLevelUps>0&&(m.chooseLevelUp(V.chooseLevelUp(m)),X=!0),ee-=Ut,be++;ee>Ut*4&&(ee=0)}if(z&&K&&et.pollGamepadPauseOnly(),we>0&&(we=Math.max(0,we-S),we<=0&&(X=!0)),z&&(m.status==="victory"||m.status==="defeat")){if(!At){At=!0;try{const oe=It().data,te=Object.values(oe.upgrades??{}).reduce((ge,Se)=>ge+(typeof Se=="number"&&Number.isFinite(Se)?Math.max(0,Math.floor(Se)):0),0),be=m.status==="victory";A.submit({stageId:m.stageId,characterId:m.charId,companionId:m.companionId,isSolo:m.isSoloRun,victory:be,clearTimeSec:be?m.elapsed:null,survivalSec:m.elapsed,kills:m.kills,maxCombo:m.maxKillStreak,damageTaken:m.damageTakenTotal,trainingLevelSum:te,seed:m.seed,inputHash:m.getInputSummaryHash(),buildVersion:tn.buildVersion,versionUnverified:qt,difficultyId:m.difficultyId,level:m.level,silverEarned:m.gold})}catch{}ze=ue>=8?0:2.5,ze>0&&(m.status==="victory"?l?.triggerInkBanner("혈월을 베고 동이 튼다",m.stageDef.name,16770155,2.35,!0):l?.triggerInkBanner("쓰러지다","붉은 달이 산문을 덮는다",14235720,2.35,!1))}ze>0&&(ze=Math.max(0,ze-S),ze<=0&&(X=!0)),ze<=0&&!ii&&(ii=!0,Ae(!0),Qe?Mt():ai())}const Q=Math.max(0,Math.min(1,ee/Ut));if(ie>0&&(ie=Math.max(0,ie-R),ie<=0&&U&&U.classList.remove("e1-xp-surge")),z&&l){const oe=m.hitstopTimer>0?0:m.bossVictoryDelay>0?.25:m.nearMissSlowMoTimer>0?.3:m.massKillSlowMoTimer>0?.28:Math.min(1,ue);if(l.render(m,Q,R,oe),(!We||!We.isConnected)&&(We=e.querySelector(".u1-feet-hp"),$e="",je="",Ct=""),We){const te=l.getPlayerFootScreenPct(),be=`${te.xPct.toFixed(1)}%`,ge=`calc(${te.yPct.toFixed(1)}% + 8px)`,Se=te.visible?"1":"0";be!==$e&&(We.style.left=be,$e=be),ge!==je&&(We.style.top=ge,je=ge),Se!==Ct&&(We.style.opacity=Se,Ct=Se)}}const Z=z&&!K&&m.status==="playing";let me="normal";if(m.getActiveBossEnemyIdx()>=0)me="boss";else if(m.defenseEvent?.active||m.enemies.activeCount>=120)me="elite";else if(m.enemies.activeCount>0){for(let oe=0;oe<m.enemies.capacity;oe++)if(m.enemies.alive[oe]&&m.enemies.tier[oe]===ia.Elite){me="elite";break}}Z&&m.telegraphs.activeCount>Re&&M.playSfx("sfx_danger_warn",{pitchSpread:.04,volume:.5,priority:!0,fallback:()=>M.playUiSfx("sfx_ui_cancel")}),Re=m.telegraphs.activeCount;const Be=z?m.status==="victory"||m.status==="defeat"?"result":"playing":"title";if(M.update(R,{stageId:m.stageId,charId:m.charId,intensity:me,moving:Math.abs(m.playerVx)>.2||Math.abs(m.playerVy)>.2,blizzardActive:m.blizzardActiveTimer>0,runActive:z,paused:K||Be==="playing"&&m.status!=="playing",screenMode:Be,qiChargeLevel:Z&&m.chargeCooldownTimer<=0&&m.chargeAnticipationTimer<=0?m.chargeProgress+(m.chargeStage>=1?m.chargeStage2Progress:0):0}),Z&&!ti&&m.chargeFirstStopTriggered&&V.mode==="off"){ti=!0,nt=4,se.style.opacity="1",se.style.display="block";try{window.localStorage.setItem(bi,"1")}catch{}}if(nt>0&&(nt=Math.max(0,nt-R),nt<=.35&&(se.style.opacity=String(Math.max(0,nt/.35))),(nt<=0||!Z)&&(se.style.display="none")),Z){const oe=m.hp/Math.max(1,m.stats.maxHp);if(m.hp>0&&oe<.15){N+=R;const ge=oe<.08?.68:.86;N>=ge&&(N=0,M.playHeartbeatLow(oe<.08?1:.8))}else N=.72;E.update(et.getJoystickVisual());const te=V.mode==="off"&&!et.hasMoved,be=te&&g-De<3200;T.setVisible(te,be)}else E.update(br),T.setVisible(!1,!1);ne+=S;const ve=l?.qualityTier==="low"?.2:.1;if(z&&(X||ne>=ve)&&(ne=0,Ae(X)),z&&m.tick>30){const oe=performance.now()-L;ut[wt]=oe,wt=(wt+1)%yt,Ne<yt&&Ne++,oe>Lt&&(Lt=oe)}requestAnimationFrame(Pa)}requestAnimationFrame(Pa)}wr();export{Er as h,Xa as l,Tr as v};
