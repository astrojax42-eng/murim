const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./renderer-CyEVQsEu.js","./three-vendor-D_PX0_yU.js","./sim-core-Bn9T4-ug.js","./pixelfx-9s_GFqZk.js"])))=>i.map(i=>d[i]);
import{W as Le,S as W,C as je,a as st,M as ea,b as ta,l as $i,G as ia,c as Et,E as Ei,d as aa}from"./sim-core-Bn9T4-ug.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();const os="modulepreload",rs=function(s,e){return new URL(s,e).href},sa={},na=function(e,t,i){let o=Promise.resolve();if(t&&t.length>0){let n=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(x=>({status:"fulfilled",value:x}),x=>({status:"rejected",reason:x}))))};const d=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),p=l?.nonce||l?.getAttribute("nonce");o=n(t.map(u=>{if(u=rs(u,i),u in sa)return;sa[u]=!0;const f=u.endsWith(".css"),x=f?'[rel="stylesheet"]':"";if(!!i)for(let E=d.length-1;E>=0;E--){const y=d[E];if(y.href===u&&(!f||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${x}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":os,f||(h.as="script"),h.crossOrigin="",h.href=u,p&&h.setAttribute("nonce",p),document.head.appendChild(h),f)return new Promise((E,y)=>{h.addEventListener("load",E),h.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(n){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=n,window.dispatchEvent(d),!d.defaultPrevented)throw n}return o.then(n=>{for(const d of n||[])d.status==="rejected"&&a(d.reason);return e().catch(a)})};let Qt=null,Gt=null;async function ls(s="./data/audio.json"){return Qt||Gt||(Gt=(async()=>{try{const e=await fetch(s,{cache:"no-cache"});if(!e.ok)return null;const t=await e.json();return!t||typeof t!="object"?null:(Qt={version:typeof t.version=="number"?t.version:1,mix:t.mix&&typeof t.mix=="object"?t.mix:void 0,bgm:t.bgm&&typeof t.bgm=="object"?t.bgm:void 0,sfx:t.sfx&&typeof t.sfx=="object"?t.sfx:void 0,skills:t.skills&&typeof t.skills=="object"?t.skills:void 0},Qt)}catch{return null}finally{Gt=null}})(),Gt)}function cs(){return Qt}const oa={version:1,sfx:{},bgm:{}};let Pe=null,Vt=null,Bt=null;function ds(){if(Bt!==null)return Bt;if(typeof document>"u")return Bt=!1,!1;try{const s=document.createElement("audio");Bt=!!(s.canPlayType&&s.canPlayType('audio/ogg; codecs="vorbis"')!=="")}catch{Bt=!1}return Bt}async function di(){return Pe||Vt||(Vt=(async()=>{try{const s=await fetch("./assets/audio/manifest.json",{cache:"no-cache"});if(!s.ok)return Pe=oa,Pe;const e=await s.json();return Pe={version:typeof e.version=="number"?e.version:1,sfx:e.sfx&&typeof e.sfx=="object"?e.sfx:{},bgm:e.bgm&&typeof e.bgm=="object"?e.bgm:{}},Pe}catch{return Pe=oa,Pe}finally{Vt=null}})(),Vt)}function us(){return Pe}function Da(s){if(!s||s.length===0)return null;const e=ds(),t=e?".ogg":".mp3",i=e?".mp3":".ogg",o=s.find(n=>n.toLowerCase().endsWith(t));return o||(s.find(n=>n.toLowerCase().endsWith(i))??s[0]??null)}function Ti(s){if(!Pe)return null;const e=Da(Pe.sfx[s]);return e?`./assets/audio/sfx/${e}`:null}function ps(s){if(!Pe)return null;const e=Da(Pe.bgm[s]);return e?`./assets/audio/bgm/${e}`:null}const ui={ch01:{scale:[293.66,349.23,392,440,523.25,587.33],bassRoot:146.83,bpm:112,melodyPattern:[0,2,3,-1,4,3,2,0,1,2,3,5,4,3,2,-1],ambientKind:"wind",footstepFreq:420,bgmBattleId:"bgm_battle_a"},ch02:{scale:[329.63,392,440,493.88,587.33,659.25],bassRoot:164.81,bpm:124,melodyPattern:[0,3,2,4,3,1,2,0,5,4,3,2,4,2,1,0],ambientKind:"market",footstepFreq:560,bgmBattleId:"bgm_battle_b"},ch03:{scale:[261.63,293.66,329.63,392,440,523.25],bassRoot:130.81,bpm:104,melodyPattern:[0,-1,3,4,5,-1,4,3,2,3,1,0,3,-1,2,0],ambientKind:"temple",footstepFreq:380,bgmBattleId:"bgm_battle_a"},ch04:{scale:[440,523.25,587.33,659.25,783.99,880],bassRoot:110,bpm:108,melodyPattern:[0,2,3,5,4,3,2,-1,3,4,5,3,2,1,0,-1],ambientKind:"pond",footstepFreq:480,bgmBattleId:"bgm_battle_a"},ch05:{scale:[392,440,523.25,587.33,659.25,783.99],bassRoot:196,bpm:116,melodyPattern:[0,1,3,2,4,3,1,0,5,4,2,3,1,0,2,-1],ambientKind:"wind",footstepFreq:320,bgmBattleId:"bgm_battle_a"},ch06:{scale:[277.18,329.63,369.99,415.3,493.88,554.37],bassRoot:138.59,bpm:108,melodyPattern:[0,-1,1,3,2,1,0,-1,4,3,1,2,0,-1,1,0],ambientKind:"wind",footstepFreq:300,bgmBattleId:"bgm_battle_b"},ch07:{scale:[311.13,369.99,415.3,466.16,554.37,622.25],bassRoot:155.56,bpm:120,melodyPattern:[0,2,4,3,2,0,1,2,5,3,4,2,1,0,2,-1],ambientKind:"wind",footstepFreq:340,bgmBattleId:"bgm_battle_a"},ch08:{scale:[349.23,392,440,523.25,587.33,698.46],bassRoot:174.61,bpm:118,melodyPattern:[0,3,4,5,4,2,3,1,0,2,4,3,5,4,2,0],ambientKind:"pond",footstepFreq:440,bgmBattleId:"bgm_battle_a"},ch09:{scale:[293.66,329.63,392,440,523.25,587.33],bassRoot:146.83,bpm:122,melodyPattern:[0,0,2,3,4,3,2,0,5,3,4,2,3,1,0,0],ambientKind:"wind",footstepFreq:360,bgmBattleId:"bgm_battle_b"},ch10:{scale:[349.23,415.3,466.16,523.25,622.25,698.46],bassRoot:174.61,bpm:114,melodyPattern:[5,4,3,-1,2,3,4,2,1,0,2,3,4,5,3,-1],ambientKind:"snow",footstepFreq:950,bgmBattleId:"bgm_battle_b"},ch11:{scale:[277.18,329.63,369.99,415.3,493.88,554.37],bassRoot:138.59,bpm:132,melodyPattern:[0,3,4,3,5,4,3,2,0,4,5,4,3,2,1,0],ambientKind:"blood",footstepFreq:460,bgmBattleId:"bgm_battle_b"}},hs={huashan:{rate:1.05,filterHz:3400,filterType:"highshelf"},shaolin:{rate:.85,filterHz:1100,filterType:"lowpass"},gaibang:{rate:.9,filterHz:1500,filterType:"lowpass"},wudang:{rate:1.08,filterHz:2600,filterType:"peaking"},emei:{rate:1.12,filterHz:3600,filterType:"highshelf"},zhongnan:{rate:.96,filterHz:2200,filterType:"peaking"},qingcheng:{rate:1.09,filterHz:3e3,filterType:"highshelf"},diancang:{rate:1.03,filterHz:2800,filterType:"peaking"},kongtong:{rate:.88,filterHz:1300,filterType:"lowpass"},kunlun:{rate:1.14,filterHz:3800,filterType:"highshelf"}},ra=7,fs=9,gs=2,ms=1.78,pi=.8,bs=.78,xs=["sfx_ui_click","sfx_ui_confirm","sfx_ui_cancel"];function la(s,e,t=1e-4){const o=new Float32Array(new ArrayBuffer(128));for(let a=0;a<32;a++){const n=a/31;s?o[a]=Math.max(1e-4,t+(e-t)*Math.sin(n*Math.PI*.5)):o[a]=Math.max(1e-4,e*Math.cos(n*Math.PI*.5))}return o}function ca(s=.74,e=.84){const i=new Float32Array(new ArrayBuffer(8196)),o=Math.max(.02,e-s);for(let a=0;a<2049;a++){const n=a/2048*2-1,d=Math.abs(n);let l;d<=s?l=d:l=s+o*Math.tanh((d-s)/o),i[a]=n<0?-l:l}return i}const vs={sfx_hit_blade:.72,sfx_hit_blunt:.78,sfx_hit_fist:.92,sfx_hit_throw:1.05,sfx_hit_fire:.72,sfx_hit_ice:1.15,sfx_hit_crit:.76,sfx_swing_blade:.56,sfx_swing_blunt:.54,sfx_swing_throw:.82,sfx_kill_normal:.64,sfx_kill_elite:.85,sfx_pickup_xp:.76,sfx_pickup_silver:.92,sfx_pickup_heal:.9,sfx_dash:.72,sfx_ultimate_cast:.84,sfx_evolve_awaken:.92,sfx_level_up:.82,sfx_player_hit:.92,sfx_revive:1.05,sfx_danger_warn:1.32,sfx_elite_spawn:.88,sfx_boss_spawn:.72,sfx_boss_enrage:.78,sfx_boss_kill:1.05,sfx_chest_open:1.15,sfx_event_start:.82,sfx_event_success:1.15,sfx_event_fail:.62,sfx_joint_strike:.92,sfx_mass_kill:.66,sfx_victory:.85,sfx_defeat:.72,sfx_ui_click:.78,sfx_ui_confirm:1.25,sfx_ui_cancel:1.35,sfx_thunder_strike:.72,sfx_poison_hiss:.26,sfx_wind_blade:.62,sfx_lion_roar:.74,sfx_fire_explode:.72,sfx_metal_graze:.64,sfx_qi_hum:.24,sfx_palm_blast:.78,sfx_heartbeat_low:.72},ys=["sfx_hit_blade","sfx_hit_blunt","sfx_hit_fist","sfx_hit_throw","sfx_hit_fire","sfx_hit_ice","sfx_hit_crit","sfx_swing_blade","sfx_swing_blunt","sfx_swing_throw","sfx_thunder_strike","sfx_poison_hiss","sfx_wind_blade","sfx_lion_roar","sfx_fire_explode","sfx_metal_graze","sfx_qi_hum","sfx_palm_blast","sfx_heartbeat_low","sfx_kill_normal","sfx_kill_elite","sfx_pickup_xp","sfx_pickup_silver","sfx_pickup_heal","sfx_dash","sfx_level_up","sfx_player_hit","sfx_danger_warn","sfx_chest_open","sfx_ultimate_cast","sfx_evolve_awaken","sfx_elite_spawn","sfx_boss_spawn","sfx_boss_enrage","sfx_boss_kill","sfx_event_start","sfx_event_success","sfx_event_fail","sfx_mass_kill","sfx_joint_strike","sfx_revive","sfx_victory","sfx_defeat"],ks={sfx_hit_blade:72,sfx_hit_blunt:78,sfx_hit_fist:74,sfx_hit_throw:68,sfx_hit_fire:88,sfx_hit_ice:88,sfx_hit_crit:78,sfx_swing_blade:118,sfx_swing_blunt:125,sfx_swing_throw:105,sfx_kill_normal:96,sfx_pickup_xp:56,sfx_pickup_silver:64,sfx_pickup_heal:75,sfx_danger_warn:300,sfx_ui_click:45,sfx_thunder_strike:140,sfx_poison_hiss:550,sfx_wind_blade:120,sfx_lion_roar:240,sfx_fire_explode:180,sfx_metal_graze:135,sfx_qi_hum:700,sfx_palm_blast:130,sfx_heartbeat_low:520},z=(s,e,t=.52,i=1,o=110,a=!1)=>({cast:s,hit:e,volume:t,perFrameLimit:i,cooldownMs:o,isDot:a}),ws={plumSword:z("sfx_swing_blade","sfx_hit_blade",.54,1,110),arhatStaff:z("sfx_swing_blunt","sfx_hit_blunt",.6,1,120),drunkStaff:z("sfx_swing_blunt","sfx_hit_blunt",.58,1,115),taijiSword:z(null,"sfx_metal_graze",.42,1,145),goldenNeedle:z("sfx_swing_throw","sfx_hit_throw",.48,1,95),swordArray:z("sfx_metal_graze","sfx_metal_graze",.46,1,160),azureWindBlade:z("sfx_wind_blade","sfx_wind_blade",.52,1,125),sunPiercer:z("sfx_swing_blade","sfx_hit_blade",.56,1,120),heartBreakerFist:z("sfx_swing_blunt","sfx_hit_fist",.58,1,105),lightningSlash:z("sfx_thunder_strike","sfx_hit_ice",.56,1,120),fallingPetals:z(null,"sfx_wind_blade",.34,1,200),goldenBell:z("sfx_qi_hum",null,.3,1,700,!0),begging:z(null,null,0,0,0),yinYangField:z("sfx_qi_hum",null,.28,1,700,!0),buddhaLight:z(null,null,0,0,0),arrayEye:z(null,null,0,0,0),whirlwind:z("sfx_wind_blade",null,.3,1,550,!0),weakpointSight:z(null,null,0,0,0),reverseBlood:z(null,null,0,0,0),cloudDragonStep:z("sfx_thunder_strike",null,.32,1,520,!0),flyingDagger:z("sfx_swing_throw","sfx_hit_throw",.46,1,95),palmWind:z("sfx_palm_blast","sfx_hit_fire",.54,1,130),guardAura:z("sfx_qi_hum",null,.28,1,700,!0),swordOrbit:z(null,"sfx_metal_graze",.42,1,145),thunderTalisman:z("sfx_thunder_strike","sfx_thunder_strike",.58,1,150),fireBomb:z("sfx_fire_explode","sfx_hit_fire",.56,1,220,!0),chainDart:z("sfx_swing_throw","sfx_hit_throw",.48,1,85),frostPalm:z("sfx_hit_ice","sfx_hit_ice",.52,1,130),poisonMist:z("sfx_poison_hiss",null,.22,1,550,!0),lionRoar:z("sfx_lion_roar","sfx_hit_blunt",.62,1,240),fistGale:z("sfx_hit_fist","sfx_hit_fist",.56,1,110),afterimage:z("sfx_wind_blade","sfx_wind_blade",.38,1,150),innerPower:z(null,null,0,0,0),lightStep:z(null,null,0,0,0),ironShirt:z(null,null,0,0,0),meditation:z(null,null,0,0,0),absorb:z(null,null,0,0,0),swiftBlade:z(null,null,0,0,0),heavyBlade:z(null,null,0,0,0),chain:z(null,null,0,0,0),longevity:z(null,null,0,0,0),fate:z(null,null,0,0,0),plum24:z("sfx_swing_blade","sfx_hit_blade",.58,1,105),dharma18:z("sfx_swing_blunt","sfx_hit_blunt",.64,1,120),drunk8:z("sfx_swing_blunt","sfx_hit_blunt",.62,1,115),taijiComet:z(null,"sfx_metal_graze",.46,1,135),thousandNeedles:z("sfx_swing_throw","sfx_hit_throw",.5,1,90),bigDipperArray:z("sfx_metal_graze","sfx_metal_graze",.5,1,150),greatTyphoon:z("sfx_wind_blade","sfx_wind_blade",.56,1,125),nineSunsPierce:z("sfx_swing_blade","sfx_hit_blade",.6,1,115),sevenInjuriesShatter:z("sfx_swing_blunt","sfx_hit_fist",.64,1,105),thunderDragon:z("sfx_thunder_strike","sfx_hit_ice",.62,1,120),thousandDaggers:z("sfx_swing_throw","sfx_hit_throw",.5,1,90),thunderPalm:z("sfx_palm_blast","sfx_thunder_strike",.6,1,130),diamondBody:z("sfx_qi_hum",null,.3,1,680,!0),flyingSwordTenK:z(null,"sfx_metal_graze",.46,1,135),nineHeavenThunder:z("sfx_thunder_strike","sfx_thunder_strike",.64,1,150),karmaFire:z("sfx_fire_explode","sfx_hit_fire",.6,1,220,!0),skyNet:z("sfx_swing_throw","sfx_hit_throw",.52,1,85),glacierPalm:z("sfx_hit_ice","sfx_hit_ice",.58,1,130),miasmaCloud:z("sfx_poison_hiss",null,.24,1,550,!0),heavenDragonRoar:z("sfx_lion_roar","sfx_hit_blunt",.66,1,240),hundredStepFist:z("sfx_hit_fist","sfx_hit_fist",.62,1,110),splitShadow:z("sfx_wind_blade","sfx_wind_blade",.42,1,140),petalStorm:z("sfx_ultimate_cast","sfx_wind_blade",.58,1,200),goldenPalm:z("sfx_ultimate_cast","sfx_hit_blunt",.64,1,220),dragonRoarPalm:z("sfx_ultimate_cast","sfx_lion_roar",.66,1,220),wujiVortex:z("sfx_ultimate_cast","sfx_qi_hum",.46,1,500,!0),buddhaRadiance:z("sfx_ultimate_cast","sfx_qi_hum",.52,1,260),myriadSwords:z("sfx_ultimate_cast","sfx_metal_graze",.54,1,180),windThunderRing:z("sfx_ultimate_cast","sfx_wind_blade",.56,1,220,!0),settingSunBeam:z("sfx_ultimate_cast","sfx_fire_explode",.62,1,220),bloodFrenzy:z("sfx_ultimate_cast","sfx_hit_fist",.62,1,200),eightDragonFlash:z("sfx_ultimate_cast","sfx_thunder_strike",.64,1,180)};class Ss{ctx=null;masterGainNode=null;sfxBusInputNode=null;sfxCompressor=null;sfxCeilingNode=null;sfxGainNode=null;bgmGainNode=null;bgmDuckNode=null;bgmDuckHoldUntil=0;bgmDuckCurrent=1;limiter=null;masterCeilingNode=null;noiseBuf=null;muted=!1;masterVolume=.8;sfxVolume=.85;bgmVolume=.65;manifestReady=!1;tuning=null;iosSilentPrimed=!1;wantBattleSfxPreload=!1;battleSfxPreloaded=!1;tabHidden=!1;sfxBuffers=new Map;sfxAutoTrimStart=new Map;loadingSfx=new Set;failedSfx=new Set;playedFileSfx=new Set;activeSfxVoices=0;activePerId=new Map;lastPlayedMs=new Map;lastSkillHitMs=new Map;lastPitchById=new Map;pitchRngSeed=1369949137;sfxLogEnabled=!1;dryRunLogging=!1;dryRunClockSec=0;sfxLog=[];currentBgmStream=null;fadingOutBgm=null;activeBgmId=null;bgmMode="idle";failedBgm=new Set;lastXpOrbTime=0;xpOrbStreak=0;lastKillSoundTime=0;killPitchStreak=0;bgmStepAccum=0;bgmStepIndex=0;footstepAccum=0;ambientAccum=1.6;currentStageId="ch01";currentIntensity="normal";constructor(){di().then(()=>{this.manifestReady=!0,this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.ctx&&this.preloadBattleSfx()}),ls().then(e=>{e&&(this.tuning=e,this.applyMixTuningToNodes())})}setTuningConfig(e){this.tuning=e,this.applyMixTuningToNodes()}enableSfxLog(e,t=!1){this.sfxLogEnabled=e,this.dryRunLogging=e&&t,e||(this.dryRunLogging=!1)}clearSfxLog(){this.sfxLog.length=0,this.lastPlayedMs.clear(),this.lastSkillHitMs.clear()}getSfxLog(){return this.sfxLog}recordSfxLog(e,t,i,o,a){if(!this.sfxLogEnabled)return;this.sfxLog.length>=12e3&&this.sfxLog.shift();const n=this.dryRunLogging?this.dryRunClockSec:this.ctx?this.ctx.currentTime:performance.now()/1e3;this.sfxLog.push({t:Number(n.toFixed(3)),eventType:e,skillId:t,soundId:i,reason:o,isHeroAttack:a})}getSkillAudioEntry(e){return e?this.tuning?.skills?.[e]??ws[e]??null:null}playNamedSynthFallback(e,t=1,i=1){const o=Math.max(.5,Math.min(2,t)),a=Math.max(.15,Math.min(1.5,i));switch(e){case"sfx_thunder_strike":this.playTone(98*o,34*o,.16,"sine",.14*a,0,"sfx"),this.playFilteredNoise(.14,2600*o,1.4,.095*a,"sfx"),this.playTone(760*o,150*o,.12,"sawtooth",.058*a,0,"sfx");break;case"sfx_poison_hiss":this.playFilteredNoise(.18,1480*o,2.8,.032*a,"sfx"),this.playTone(260*o,185*o,.12,"sine",.018*a,0,"sfx");break;case"sfx_wind_blade":this.playFilteredNoise(.085,2400*o,1.8,.052*a,"sfx"),this.playTone(540*o,860*o,.07,"sine",.038*a,0,"sfx");break;case"sfx_lion_roar":this.playTone(112*o,44*o,.34,"sine",.18*a,0,"sfx"),this.playTone(224*o,92*o,.28,"sawtooth",.078*a,0,"sfx"),this.playTone(440*o,330*o,.24,"triangle",.07*a,.03,"sfx"),this.playFilteredNoise(.22,820*o,1,.085*a,"sfx");break;case"sfx_fire_explode":this.playTone(122*o,40*o,.2,"sine",.15*a,0,"sfx"),this.playFilteredNoise(.18,680*o,.9,.092*a,"sfx"),this.playTone(260*o,95*o,.14,"triangle",.062*a,.02,"sfx");break;case"sfx_metal_graze":this.playTone(1620*o,2120*o,.055,"triangle",.044*a,0,"sfx"),this.playFilteredNoise(.035,4200*o,3.2,.028*a,"sfx");break;case"sfx_qi_hum":this.playTone(196*o,208*o,.22,"sine",.048*a,0,"sfx"),this.playTone(392*o,415*o,.16,"triangle",.024*a,.02,"sfx");break;case"sfx_palm_blast":this.playTone(152*o,58*o,.14,"sine",.115*a,0,"sfx"),this.playFilteredNoise(.13,1020*o,1.15,.072*a,"sfx");break;case"sfx_heartbeat_low":this.playTone(72*o,34*o,.12,"sine",.16*a,0,"sfx"),this.playTone(62*o,30*o,.15,"sine",.13*a,.15,"sfx");break;case"sfx_swing_blade":this.playFilteredNoise(.075,2400*o,1.8,.052*a,"sfx"),this.playTone(1040*o,440*o,.06,"triangle",.036*a,0,"sfx");break;case"sfx_swing_blunt":this.playTone(185*o,72*o,.085,"sine",.068*a,0,"sfx"),this.playFilteredNoise(.055,560*o,1.4,.044*a,"sfx");break;case"sfx_swing_throw":this.playTone(1420*o,1920*o,.05,"sine",.038*a,0,"sfx"),this.playFilteredNoise(.045,3400*o,2.2,.042*a,"sfx");break;case"sfx_hit_ice":this.playFilteredNoise(.11,4200*o,2.8,.068*a,"sfx"),this.playTone(1560*o,2340*o,.09,"sine",.055*a,0,"sfx");break;case"sfx_hit_fist":this.playPunchySynthHit(Le.Fist,!1,o);break;case"sfx_hit_blunt":this.playPunchySynthHit(Le.Blunt,!1,o);break;case"sfx_hit_throw":this.playPunchySynthHit(Le.Throw,!1,o);break;case"sfx_hit_fire":this.playPunchySynthHit(Le.Palm,!1,o);break;case"sfx_hit_crit":this.playPunchySynthHit(Le.Blade,!0,o);break;case"sfx_hit_blade":default:this.playPunchySynthHit(Le.Blade,!1,o);break}}playHeartbeatLow(e=1){const t=Math.max(.25,Math.min(.85,.55*e));this.playSfx("sfx_heartbeat_low",{pitchSpread:.02,volume:t,priority:!0,fallback:()=>this.playNamedSynthFallback("sfx_heartbeat_low",1,e)})}getMixNumber(e,t){const i=this.tuning?.mix?.[e];return typeof i=="number"&&Number.isFinite(i)?i:t}applyMixTuningToNodes(){if(!this.ctx)return;const e=this.ctx.currentTime;this.sfxBusInputNode&&this.sfxBusInputNode.gain.setTargetAtTime(this.getMixNumber("sfxBusGain",2.3),e,.02),this.sfxCompressor&&this.sfxCompressor.threshold.setValueAtTime(this.getMixNumber("sfxCompThresholdDb",-10.5),e),this.limiter&&this.limiter.threshold.setValueAtTime(this.getMixNumber("limiterThresholdDb",-3.5),e)}primeIosAudio(){if(!(!this.ctx||this.iosSilentPrimed))try{const e=this.ctx.createBuffer(1,1,22050),t=this.ctx.createBufferSource();t.buffer=e,t.connect(this.ctx.destination),t.start(0),this.iosSilentPrimed=!0}catch{}}unlock(){if(this.manifestReady||di().then(()=>{this.manifestReady=!0,this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.preloadBattleSfx()}),this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.primeIosAudio(),this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.preloadBattleSfx();return}const e=window.AudioContext??window.webkitAudioContext;if(e){this.ctx=new e;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-3.5,t.knee.value=3,t.ratio.value=12,t.attack.value=.001,t.release.value=.08;const i=this.ctx.createWaveShaper();i.curve=ca(.84,.94),i.oversample="2x",t.connect(i),i.connect(this.ctx.destination);const o=this.ctx.createGain(),a=this.ctx.createGain(),n=this.ctx.createGain(),d=this.ctx.createGain();d.gain.setValueAtTime(1,this.ctx.currentTime);const l=this.ctx.createDynamicsCompressor();l.threshold.value=-10.5,l.knee.value=8,l.ratio.value=5,l.attack.value=.002,l.release.value=.085;const p=this.ctx.createWaveShaper();p.curve=ca(.54,.64),p.oversample="2x";const u=this.ctx.createGain();u.gain.setValueAtTime(2.3,this.ctx.currentTime),u.connect(l),l.connect(p),p.connect(a),a.connect(o),n.connect(d),d.connect(o),o.connect(t),this.limiter=t,this.masterCeilingNode=i,this.masterGainNode=o,this.sfxBusInputNode=u,this.sfxCompressor=l,this.sfxCeilingNode=p,this.sfxGainNode=a,this.bgmGainNode=n,this.bgmDuckNode=d,this.applyMixTuningToNodes(),this.syncBusGains(!0),this.primeIosAudio(),this.buildNoiseBuffer(),this.preloadUiSfx(),this.wantBattleSfxPreload&&!this.battleSfxPreloaded&&this.preloadBattleSfx()}}preloadUiSfx(){const e=()=>{if(!(!this.ctx||!this.manifestReady))for(const t of xs){if(this.sfxBuffers.has(t)||this.loadingSfx.has(t)||this.failedSfx.has(t))continue;const i=Ti(t);i&&this.preloadSfxBuffer(t,i)}};this.manifestReady?e():di().then(()=>{this.manifestReady=!0,e()})}syncBusGains(e=!1){if(!this.ctx||!this.masterGainNode||!this.sfxGainNode||!this.bgmGainNode)return;const t=this.ctx.currentTime,i=this.muted?0:this.masterVolume,o=this.sfxVolume,a=this.bgmVolume;e?(this.masterGainNode.gain.setValueAtTime(i,t),this.sfxGainNode.gain.setValueAtTime(o,t),this.bgmGainNode.gain.setValueAtTime(a,t)):(this.masterGainNode.gain.setTargetAtTime(i,t,.02),this.sfxGainNode.gain.setTargetAtTime(o,t,.02),this.bgmGainNode.gain.setTargetAtTime(a,t,.025))}buildNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate||44100,t=Math.floor(e*.45),i=this.ctx.createBuffer(1,t,e),o=i.getChannelData(0);let a=918273645;for(let n=0;n<t;n++)a=Math.imul(a,1664525)+1013904223>>>0,o[n]=a/4294967296*2-1;this.noiseBuf=i}preloadBattleSfx(){if(this.wantBattleSfxPreload=!0,this.battleSfxPreloaded)return;const e=()=>{if(!(!this.ctx||!this.manifestReady||this.battleSfxPreloaded)){this.battleSfxPreloaded=!0;for(const t of ys){if(this.sfxBuffers.has(t)||this.loadingSfx.has(t)||this.failedSfx.has(t))continue;const i=Ti(t);i&&this.preloadSfxBuffer(t,i)}}};this.manifestReady?e():di().then(()=>{this.manifestReady=!0,e()})}setTabHidden(e){this.tabHidden=e,e?(this.currentBgmStream&&!this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.pause(),this.fadingOutBgm&&!this.fadingOutBgm.audioEl.paused&&this.fadingOutBgm.audioEl.pause(),this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})):(this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.currentBgmStream&&!this.muted&&this.bgmVolume>.001&&this.masterVolume>.001&&this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.play().catch(()=>{}))}applyVolume(e,t,i,o){this.muted=e,this.masterVolume=Math.max(0,Math.min(1,t)),this.sfxVolume=Math.max(0,Math.min(1,i)),typeof o=="number"&&(this.bgmVolume=Math.max(0,Math.min(1,o))),this.syncBusGains(!1),this.currentBgmStream&&(this.tabHidden||this.muted||this.bgmVolume<=.001||this.masterVolume<=.001?this.currentBgmStream.audioEl.pause():this.ctx&&this.ctx.state==="running"&&this.currentBgmStream.audioEl.paused&&this.currentBgmStream.audioEl.play().catch(()=>{}))}getDebugState(){const e=us();return{unlocked:!!(this.ctx&&this.ctx.state==="running"),stageId:this.currentStageId,intensity:this.currentIntensity,bgmStep:this.bgmStepIndex,muted:this.muted,masterVolume:this.masterVolume,sfxVolume:this.sfxVolume,bgmVolume:this.bgmVolume,tabHidden:this.tabHidden,manifestLoaded:!!e,tuningLoaded:!!(this.tuning??cs()),availableSfxCount:e?Object.keys(e.sfx).length:0,availableBgmCount:e?Object.keys(e.bgm).length:0,decodedSfxCount:this.sfxBuffers.size,playedFileSfxCount:this.playedFileSfx.size,playedFileSfxIds:Array.from(this.playedFileSfx),failedSfxCount:this.failedSfx.size,failedBgmCount:this.failedBgm.size,activeSfxVoices:this.activeSfxVoices,maxSfxVoices:ra,activeBgmId:this.activeBgmId,bgmMode:this.bgmMode}}nextPitchUnit(){return this.pitchRngSeed=Math.imul(this.pitchRngSeed,1664525)+1013904223>>>0,this.pitchRngSeed/4294967296}computeVariedPitch(e,t,i){if(i<=1e-4)return t;const o=this.lastPitchById.get(e);let a=t+(this.nextPitchUnit()*2-1)*i;return o!==void 0&&Math.abs(a-o)<i*.35&&(a=a>=o?Math.min(t+i,o+i*.55):Math.max(t-i,o-i*.55)),this.lastPitchById.set(e,a),Math.max(.5,Math.min(2,a))}preloadSfxBuffer(e,t){if(!this.ctx||this.loadingSfx.has(e)||this.sfxBuffers.has(e)||this.failedSfx.has(e))return;this.loadingSfx.add(e);const i=this.ctx;fetch(t).then(o=>{if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.arrayBuffer()}).then(o=>i.decodeAudioData(o)).then(o=>{if(this.ctx===i){this.sfxBuffers.set(e,o);try{const a=o.getChannelData(0),n=Math.min(a.length,Math.floor(o.sampleRate*.12));let d=0;for(let p=0;p<n;p++)if(Math.abs(a[p])>=.015){d=p;break}const l=Math.max(0,d/o.sampleRate-.002);l>.004&&this.sfxAutoTrimStart.set(e,l)}catch{}}}).catch(()=>{this.failedSfx.add(e)}).finally(()=>{this.loadingSfx.delete(e)})}triggerBgmDuck(e,t,i=.35){if(!this.ctx||!this.bgmDuckNode)return;const o=this.ctx.currentTime,a=Math.max(.32,Math.min(.95,e));if(o<this.bgmDuckHoldUntil&&a>this.bgmDuckCurrent+.04)return;this.bgmDuckCurrent=a,this.bgmDuckHoldUntil=o+t;const n=this.bgmDuckNode.gain;try{n.cancelScheduledValues(o),n.setValueAtTime(Math.max(.05,n.value),o),n.linearRampToValueAtTime(a,o+.022),n.setValueAtTime(a,o+t),n.exponentialRampToValueAtTime(1,o+t+Math.max(.08,i))}catch{}}playSfx(e,t){if(this.muted||this.masterVolume*this.sfxVolume<=.001||!this.dryRunLogging&&(!this.ctx||this.ctx.state!=="running"))return!1;const i=!!t?.priority,o=this.dryRunLogging?this.dryRunClockSec*1e3:performance.now(),a=this.tuning?.sfx?.[e],n=typeof t?.cooldownMs=="number"&&Number.isFinite(t.cooldownMs)?t.cooldownMs:typeof a?.cooldownMs=="number"&&Number.isFinite(a.cooldownMs)?a.cooldownMs:ks[e]??0,d=this.lastPlayedMs.get(e)??-9999;if(!i&&n>0&&o-d<n)return!1;const l=Math.max(1,Math.round(this.getMixNumber("maxConcurrentSfx",ra))),p=Math.max(l,Math.round(this.getMixNumber("maxPrioritySfx",fs))),u=typeof a?.maxSimultaneous=="number"&&Number.isFinite(a.maxSimultaneous)?Math.max(1,Math.round(a.maxSimultaneous)):Math.max(1,Math.round(this.getMixNumber("defaultMaxPerId",gs))),f=this.activePerId.get(e)??0;if(i){if(this.activeSfxVoices>=p)return!1}else if(this.activeSfxVoices>=l||f>=u)return!1;if(this.lastPlayedMs.set(e,o),this.dryRunLogging&&(!this.ctx||this.ctx.state!=="running"))return!0;const x=this.failedSfx.has(e)?null:Ti(e),k=this.sfxBuffers.get(e);x&&!k&&this.preloadSfxBuffer(e,x);const h=typeof a?.pitchBase=="number"&&Number.isFinite(a.pitchBase)?a.pitchBase:1,E=(t?.pitchBase??1)*h,y=t?.pitchSpread??(typeof a?.pitchSpread=="number"&&Number.isFinite(a.pitchSpread)?a.pitchSpread:.055),w=this.computeVariedPitch(e,E,y),_=this.sfxBusInputNode??this.sfxGainNode;if(k&&_&&this.ctx){const C=this.ctx.createBufferSource();C.buffer=k,C.playbackRate.setValueAtTime(w,this.ctx.currentTime);const $=typeof a?.volume=="number"&&Number.isFinite(a.volume)?a.volume:vs[e]??.8,N=this.getMixNumber("polyphonyExponent",.56),T=this.getMixNumber("sfxVoiceMaxGain",bs),S=i?1/Math.sqrt(1+this.activeSfxVoices*.2):1/Math.pow(1+this.activeSfxVoices,N),H=Math.max(.01,Math.min(T,(t?.volume??.48)*$*S)),G=this.ctx.createGain(),D=this.ctx.currentTime,b=typeof a?.trimStartSec=="number"&&Number.isFinite(a.trimStartSec)?Math.max(0,a.trimStartSec):this.sfxAutoTrimStart.get(e)??0,L=Math.max(.04,k.duration-b),A=typeof a?.maxDurationSec=="number"&&Number.isFinite(a.maxDurationSec)?Math.min(L,Math.max(.06,a.maxDurationSec)):L,j=A/Math.max(.5,w),X=typeof a?.fadeOutSec=="number"&&Number.isFinite(a.fadeOutSec)?Math.min(j*.65,Math.max(.01,a.fadeOutSec)):A<L-.02?Math.min(.08,j*.35):0;if(G.gain.setValueAtTime(H,D),X>.005){const Z=Math.max(D+.01,D+j-X);G.gain.setValueAtTime(H,Z),G.gain.linearRampToValueAtTime(1e-4,D+j)}if(t?.filterHz&&t?.filterType){const Z=this.ctx.createBiquadFilter();Z.type=t.filterType,Z.frequency.setValueAtTime(t.filterHz,D),C.connect(Z),Z.connect(G)}else C.connect(G);return G.connect(_),this.playedFileSfx.add(e),this.activeSfxVoices++,this.activePerId.set(e,f+1),C.onended=()=>{this.activeSfxVoices=Math.max(0,this.activeSfxVoices-1);const Z=this.activePerId.get(e)??1;Z<=1?this.activePerId.delete(e):this.activePerId.set(e,Z-1)},b>.001||A<L-.01?C.start(D,b,A):C.start(D),!0}return t?.fallback?(t.fallback(),!0):!1}playUiSfx(e="sfx_ui_click"){this.playSfx(e,{pitchSpread:.04,volume:.34,fallback:()=>{e==="sfx_ui_confirm"?this.playTone(587.33,880,.09,"triangle",.05,0,"sfx"):e==="sfx_ui_cancel"?this.playTone(420,260,.075,"sine",.045,0,"sfx"):this.playTone(720,620,.036,"triangle",.032,0,"sfx")}})}playRunStartAccent(){this.playSfx("sfx_event_start",{pitchBase:.96,pitchSpread:.02,volume:.42,fallback:()=>{this.playTone(130.8,65.4,.24,"sine",.14,0,"sfx"),this.playTone(392,523.25,.2,"triangle",.075,.03,"sfx")}})}resolveDesiredBgmId(e){return e.screenMode==="title"||!e.runActive?"bgm_title":e.screenMode==="result"?"bgm_result":e.stageId==="ch11"?"bgm_final":e.intensity==="boss"||e.intensity==="elite"?"bgm_boss":(ui[e.stageId]??ui.ch01).bgmBattleId}startBgmStream(e,t,i,o=pi){if(!this.ctx||!this.bgmGainNode)return;this.currentBgmStream&&(this.stopBgmStream(this.currentBgmStream,o),this.currentBgmStream=null);const a=new Audio(t);a.loop=!1,a.preload="auto",a.crossOrigin="anonymous",a.addEventListener("error",()=>{this.failedBgm.add(e),this.currentBgmStream?.audioEl===a&&(this.stopBgmStream(this.currentBgmStream,.05),this.currentBgmStream=null)}),a.addEventListener("ended",()=>{this.currentBgmStream?.audioEl===a&&!this.tabHidden&&!this.muted&&this.startBgmStream(e,t,!1,.25)});const n=this.ctx.createMediaElementSource(a),d=this.ctx.createGain(),l=this.ctx.currentTime,p=Math.max(.05,o),u=this.getMixNumber("bgmNominalGain",ms),f=this.tuning?.bgm?.[e]?.volume,x=typeof f=="number"&&Number.isFinite(f)?f:1,k=Math.max(.05,u*x);try{d.gain.setValueCurveAtTime(la(!0,k,1e-4),l,p)}catch{d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(k,l+p)}n.connect(d),d.connect(this.bgmGainNode),this.currentBgmStream={id:e,url:t,audioEl:a,sourceNode:n,fadeGain:d,loopCrossfadeTriggered:!1},this.activeBgmId=e,this.bgmMode="file",!i&&!this.tabHidden&&a.play().catch(()=>{})}syncFileBgm(e,t){if(!this.ctx||!this.bgmGainNode)return!1;const i=this.failedBgm.has(e)?null:ps(e);if(!i)return this.currentBgmStream&&(this.stopBgmStream(this.currentBgmStream,.35),this.currentBgmStream=null),!1;if(this.currentBgmStream&&this.currentBgmStream.id===e){const o=this.currentBgmStream,a=o.audioEl;if(t||this.tabHidden)a.paused||a.pause();else{a.paused&&a.play().catch(()=>{});const n=a.duration;!o.loopCrossfadeTriggered&&Number.isFinite(n)&&n>3&&a.currentTime>=n-pi-.05&&(o.loopCrossfadeTriggered=!0,this.startBgmStream(e,i,!1,pi))}return this.activeBgmId=e,this.bgmMode="file",!0}return this.startBgmStream(e,i,t,pi),!0}stopBgmStream(e,t){if(this.fadingOutBgm&&this.fadingOutBgm!==e)try{this.fadingOutBgm.audioEl.pause(),this.fadingOutBgm.sourceNode.disconnect(),this.fadingOutBgm.fadeGain.disconnect()}catch{}if(this.fadingOutBgm=e,this.ctx){const i=this.ctx.currentTime,o=Math.max(.05,t);try{const a=Math.max(1e-4,e.fadeGain.gain.value);e.fadeGain.gain.cancelScheduledValues(i),e.fadeGain.gain.setValueCurveAtTime(la(!1,a),i,o)}catch{try{e.fadeGain.gain.cancelScheduledValues(i),e.fadeGain.gain.setValueAtTime(Math.max(1e-4,e.fadeGain.gain.value),i),e.fadeGain.gain.linearRampToValueAtTime(1e-4,i+o)}catch{}}}window.setTimeout(()=>{try{e.audioEl.pause(),e.sourceNode.disconnect(),e.fadeGain.disconnect()}catch{}this.fadingOutBgm===e&&(this.fadingOutBgm=null)},Math.ceil(t*1e3)+60)}update(e,t){if(this.currentStageId=t.stageId,this.currentIntensity=t.intensity,!this.ctx||this.ctx.state!=="running"){this.bgmMode="idle";return}t.runActive&&!this.battleSfxPreloaded&&this.preloadBattleSfx();const i=this.resolveDesiredBgmId(t),o=this.muted||t.paused||this.masterVolume*this.bgmVolume<=.002,a=this.syncFileBgm(i,o);if(!t.runActive||t.paused||this.muted){a||(this.bgmMode="idle");return}const n=ui[t.stageId]??ui.ch01;if(!a&&this.masterVolume*this.bgmVolume>.002){this.activeBgmId=i,this.bgmMode="synth";const d=t.intensity==="boss"?1.16:t.intensity==="elite"?1.08:1,l=60/(n.bpm*d*2);this.bgmStepAccum+=e,this.bgmStepAccum>=l&&(this.bgmStepAccum=Math.min(l*.5,this.bgmStepAccum-l),this.playBgmStep(n,this.bgmStepIndex,t.intensity),this.bgmStepIndex=(this.bgmStepIndex+1)%64)}if(t.moving&&this.masterVolume*this.sfxVolume>.002){if(this.footstepAccum+=e,this.footstepAccum>=.34){this.footstepAccum=0;const d=.9+this.bgmStepIndex%3*.08;this.playFilteredNoise(.032,n.footstepFreq*d,2.2,.024,"sfx")}}else this.footstepAccum=.22;this.masterVolume*this.sfxVolume>.002&&(this.ambientAccum-=e*(t.blizzardActive?2.2:1),this.ambientAccum<=0&&(this.ambientAccum=t.blizzardActive?1.8:3.6+this.bgmStepIndex%4*.7,this.playAmbientAccent(t.blizzardActive?"snow":n.ambientKind)))}playBgmStep(e,t,i){const o=t>>4&3,a=t&15,n=e.melodyPattern.length,d=o===2?n-1-a:a,l=e.melodyPattern[d%n],p=e.scale.length,u=l<0?-1:o===0?l:o===1?(l+(a>=8?1:0))%p:o===2?(l+2)%p:p-1-l%p;if(u>=0){const f=e.scale[u%p],x=o===2?"sine":"triangle";if(this.playTone(f,f*.998,o===2?.34:.26,x,.068,0,"bgm"),a%4===0||o===1&&a%4===2){const k=e.scale[(u+2)%p]*(o===2?2:1);this.playTone(k,k*.996,.18,"sine",.026,0,"bgm")}}if(a===0||a===8){const f=[1,1.122,1.335,1.189,1.498,1.335,1.122,.891],x=o*2+(a===8?1:0),k=e.bassRoot*f[x%f.length];this.playTone(k,k*.995,.78,"sine",.075,0,"bgm")}if((i==="elite"||i==="boss")&&(a%4===0?this.playTone(108,46,.15,"sine",.095,0,"bgm"):a%4===2&&this.playFilteredNoise(.035,1150,3,.038,"bgm"),u>=0&&a%2===1)){const f=e.scale[u%p]*.5;this.playTone(f,f,.18,"triangle",.042,0,"bgm")}if(i==="boss"){a%2===0&&this.playTone(124,52,.11,"sine",.08,0,"bgm");const f=a%8<4?e.bassRoot:e.bassRoot*(o>=2?1.335:1.189);this.playTone(f,f*1.004,.14,"sawtooth",.03,0,"bgm"),a===0&&this.playTone(e.scale[4]*2,e.scale[4]*1.99,.34,"sine",.036,0,"bgm")}}playAmbientAccent(e){e==="temple"?(this.playTone(196,194,1.35,"sine",.032,0,"sfx"),this.playTone(392,389,.95,"triangle",.014,0,"sfx")):e==="pond"?(this.playTone(880,878,.45,"sine",.022,0,"sfx"),this.playTone(1318.5,1315,.38,"sine",.015,.12,"sfx")):e==="market"?(this.playFilteredNoise(.025,1450,4.5,.025,"sfx"),this.playTone(659.25,656,.24,"triangle",.018,.09,"sfx")):e==="snow"?this.playFilteredNoise(.42,760,1.8,.042,"sfx"):e==="blood"?this.playTone(73.4,65.4,.85,"sine",.045,0,"sfx"):this.playFilteredNoise(.36,480,1.4,.024,"sfx")}playPunchySynthHit(e,t,i){if(t){this.playTone(155*i,44*i,.085,"sine",.14,0,"sfx"),this.playTone(1240*i,2180*i,.06,"triangle",.09,0,"sfx"),this.playFilteredNoise(.036,3600*i,2.2,.085,"sfx");return}switch(e){case Le.Blade:this.playTone(148*i,54*i,.065,"sine",.105,0,"sfx"),this.playFilteredNoise(.038,3200*i,2.4,.072,"sfx"),this.playTone(960*i,520*i,.042,"triangle",.048,0,"sfx");break;case Le.Thrust:this.playTone(172*i,64*i,.055,"sine",.1,0,"sfx"),this.playTone(2100*i,840*i,.048,"sawtooth",.044,0,"sfx"),this.playFilteredNoise(.028,4100*i,3,.065,"sfx");break;case Le.Blunt:this.playTone(118*i,40*i,.09,"sine",.135,0,"sfx"),this.playFilteredNoise(.032,740*i,3.2,.085,"sfx");break;case Le.Fist:this.playTone(134*i,44*i,.078,"triangle",.125,0,"sfx"),this.playFilteredNoise(.026,1150*i,2,.08,"sfx");break;case Le.Palm:this.playTone(104*i,36*i,.1,"sine",.13,0,"sfx"),this.playFilteredNoise(.055,1650*i,1.4,.07,"sfx");break;case Le.Throw:this.playTone(215*i,86*i,.042,"sine",.085,0,"sfx"),this.playTone(1860*i,1320*i,.036,"sine",.058,0,"sfx"),this.playFilteredNoise(.02,3900*i,3.5,.058,"sfx");break}}processEvents(e,t="huashan",i){if(typeof i=="number"&&(this.dryRunClockSec=i),this.muted||this.masterVolume*this.sfxVolume<=.001||!this.dryRunLogging&&(!this.ctx||this.ctx.state!=="running"))return;const o=this.dryRunLogging?this.dryRunClockSec:this.ctx.currentTime,a=this.dryRunLogging?this.dryRunClockSec*1e3:performance.now();let n=0,d=!1,l=!1,p=!1,u=-1,f=Le.Blunt,x="";for(let k=0;k<e.count;k++){const h=e.items[k];if(h.type===W.Hit){const E=(h.flag&64)!==0,y=h.text||"",w=this.getSkillAudioEntry(y);if(y.startsWith("__dot")||w&&w.hit===null)continue;n++;const _=(h.flag&1)===1,C=(h.flag&32)!==0,$=h.flag>>1&7;(u<0||!E&&p||E===p&&(_&&!d||_===d&&h.value>u))&&(d=_,l=C,p=E,u=h.value,f=$,x=y);continue}switch(h.type){case W.GuardBreak:{const E=h.value===2;this.playTone(E?98:125,32,E?.36:.16,"sine",E?.24:.19,0,"sfx"),this.playTone(1480,420,.16,"sawtooth",.085,0,"sfx"),this.playTone(980,310,.14,"triangle",.08,.02,"sfx"),E&&this.playTone(293.6,286,.45,"triangle",.11,.02,"sfx"),this.playFilteredNoise(.1,2900,1.8,.12,"sfx");break}case W.BossSlam:this.playTone(86,24,.3,"sine",h.flag>=2?.24:.17,0,"sfx"),this.playTone(150,42,.22,"triangle",.12,.01,"sfx"),this.playFilteredNoise(.18,480,1.1,h.flag>=2?.14:.095,"sfx");break;case W.SectFeel:{switch(h.value){case st.HuashanPetalSlash:this.playFilteredNoise(.048,h.flag?3900:3300,2.5,.068,"sfx"),this.playTone(h.flag?1180:980,540,.045,"triangle",.042,0,"sfx");break;case st.ShaolinHeavySweep:this.playTone(108,38,.16,"sine",.15,0,"sfx"),this.playTone(220,165,.18,"triangle",.075,.01,"sfx"),this.playFilteredNoise(.075,620,1.8,.085,"sfx");break;case st.GaibangStaffWine:h.flag>=3?(this.playTone(135,42,.14,"sine",.155,0,"sfx"),this.playFilteredNoise(.11,1450,1.4,.095,"sfx"),this.playTone(540,920,.07,"sine",.055,.02,"sfx")):(this.playTone(h.flag===2?175:145,58,.065,"triangle",.095,0,"sfx"),this.playFilteredNoise(.03,920,3,.065,"sfx"));break;case st.WudangJadeChime:{const y=[587.33,659.25,783.99,880,1046.5,1174.66],w=y[Math.abs(h.flag+Math.floor(o*5))%y.length];this.playTone(w,w*1.015,.18,"sine",.058,0,"sfx"),this.playTone(w*2,w*1.98,.1,"triangle",.025,0,"sfx");break}case st.EmeiBounceFlash:{const w=1480+Math.min(5,Math.max(0,h.flag))*210;this.playTone(w,w*.78,.065,"sine",.068,0,"sfx"),this.playFilteredNoise(.022,4600,3.5,.045,"sfx");break}case st.ZhongnanPlantShock:this.playTone(130,44,.14,"sine",.14,0,"sfx"),this.playTone(880,620,.22,"triangle",.065,.01,"sfx"),this.playFilteredNoise(.06,2100,2.2,.068,"sfx");break;case st.QingchengWindTurn:this.playFilteredNoise(.09,2600,1.9,.072,"sfx"),this.playTone(460,740,.075,"sine",.042,0,"sfx");break;case st.DiancangPierceFlash:h.flag===1?(this.playTone(195,58,.12,"sine",.135,0,"sfx"),this.playTone(2350,960,.095,"sawtooth",.062,0,"sfx")):this.playTone(1650,720,.08,"triangle",.052,0,"sfx");break;case st.KongtongSevenBurst:if(h.flag>=7)this.playTone(95,28,.24,"sine",.21,0,"sfx"),this.playTone(210,52,.18,"sawtooth",.11,0,"sfx"),this.playFilteredNoise(.14,1250,1.2,.12,"sfx");else{const y=.92+h.flag*.055;this.playTone(138*y,48*y,.065,"triangle",.095,0,"sfx")}break;case st.KunlunLightningCleave:this.playFilteredNoise(.065,h.flag===1?4800:3800,2.8,.088,"sfx"),this.playTone(h.flag===1?1920:1420,320,.075,"sawtooth",.058,0,"sfx"),h.flag===1&&this.playTone(122,42,.09,"sine",.11,0,"sfx");break}break}case W.PlayerAttack:{const E=h.text||"",y=this.getSkillAudioEntry(E),w=y?y.cast:null;if(!w)break;const _=Math.min(.62,(y?.volume??.5)*.65);this.playSfx(w,{pitchSpread:.06,volume:_,cooldownMs:y?.cooldownMs,fallback:()=>{const $=this.computeVariedPitch(w,1,.05);this.playNamedSynthFallback(w,$,.85)}})&&this.recordSfxLog("PlayerAttack",E,w,"hero_primary_attack_cast",!0);break}case W.SlashVfx:case W.LineVfx:case W.StrikeVfx:break;case W.CommonFeel:{const E=h.value,y=h.text||"",w=this.getSkillAudioEntry(y),_=.96+this.nextPitchUnit()*.08,C=($,N,T=1,S=.06,H=.46,G)=>{const D=w?.volume??H,b=G??w?.cooldownMs;this.playSfx($,{pitchBase:T,pitchSpread:S,volume:D,cooldownMs:b,fallback:()=>this.playNamedSynthFallback($,T*_,D/.52)})&&this.recordSfxLog("CommonFeel",y||`common_${E}`,$,N,!1)};switch(E){case je.FlyingDagger:h.flag===1?C("sfx_hit_throw","common_flyingDagger_hit",1.06,.06,.42):C("sfx_swing_throw","common_flyingDagger_cast",1.04,.06,.38);break;case je.PalmWind:C("sfx_palm_blast","common_palmWind_cast",.96,.06,.52);break;case je.GuardAura:C("sfx_qi_hum","common_guardAura_hum",1,.03,.28,Math.max(650,w?.cooldownMs??700));break;case je.SwordOrbit:C("sfx_metal_graze","common_swordOrbit_graze",1.08,.06,.42);break;case je.ThunderTalisman:C("sfx_thunder_strike","common_thunderTalisman_strike",1,.06,.56);break;case je.FireBomb:C("sfx_fire_explode","common_fireBomb_explode",.96,.06,.56);break;case je.ChainDart:if(h.flag>=1){const $=1+Math.min(5,h.flag)*.055;C("sfx_hit_throw","common_chainDart_bounce",$,.04,.44)}else C("sfx_swing_throw","common_chainDart_cast",.94,.06,.38);break;case je.FrostPalm:C("sfx_hit_ice","common_frostPalm_cast",1,.06,.5);break;case je.PoisonMist:C("sfx_poison_hiss","common_poisonMist_hiss",1,.05,.22,Math.max(550,w?.cooldownMs??550));break;case je.LionRoar:C("sfx_lion_roar","common_lionRoar_cast",1,.04,.62);break;case je.FistGale:C("sfx_hit_fist","common_fistGale_cast",.94,.06,.54);break;case je.Afterimage:C("sfx_wind_blade",h.flag===1?"common_afterimage_burst":"common_afterimage_dash",h.flag===1?1.12:.96,.05,.38);break}break}case W.Kill:if(h.value===1)this.triggerBgmDuck(.55,.36,.35),this.playSfx("sfx_kill_elite",{pitchSpread:.03,volume:.62,priority:!0,fallback:()=>{this.playTone(125,42,.18,"sine",.16,0,"sfx"),this.playTone(523.25,659.25,.16,"triangle",.11,0,"sfx"),this.playTone(783.99,1046.5,.24,"sine",.105,.06,"sfx"),this.playTone(1318.5,1567.98,.28,"sine",.085,.13,"sfx")}});else{o-this.lastKillSoundTime>.75&&(this.killPitchStreak=0);const E=1+Math.min(10,this.killPitchStreak)*.024;this.killPitchStreak=Math.min(10,this.killPitchStreak+1),this.lastKillSoundTime=o;const y=h.value2===1;y&&this.triggerBgmDuck(.68,.22,.28),this.playSfx("sfx_kill_normal",{pitchBase:y?1.05:E,pitchSpread:.02,volume:y?.72:.42,priority:y,fallback:()=>{this.playTone(165*E,72*E,.055,"sine",y?.14:.085,0,"sfx"),this.playTone(340*E,580*E,.052,"triangle",y?.11:.072,0,"sfx")}}),y&&(this.playTone(126,44,.14,"sine",.16,0,"sfx"),this.playTone(784,1174.66,.12,"triangle",.085,.015,"sfx"))}break;case W.PlayerHit:this.triggerBgmDuck(.52,.28,.3),this.playSfx("sfx_player_hit",{pitchSpread:.035,volume:.72,priority:!0,fallback:()=>{this.playTone(155,58,.18,"sawtooth",.16,0,"sfx"),this.playTone(92,42,.16,"sine",.14,0,"sfx")}}),this.playTone(138,52,.12,"sine",.11,0,"sfx");break;case W.Dash:this.playSfx("sfx_dash",{pitchSpread:.05,volume:.44,fallback:()=>{this.playFilteredNoise(.09,1500,1.4,.048,"sfx"),this.playTone(420,820,.095,"sine",.068,0,"sfx")}});break;case W.LevelUp:this.triggerBgmDuck(.46,.42,.4),this.playSfx("sfx_level_up",{pitchSpread:.02,volume:.58,priority:!0,fallback:()=>{this.playTone(523,554,.14,"triangle",.09,0,"sfx"),this.playTone(659,698,.16,"triangle",.095,.055,"sfx"),this.playTone(784,1046,.24,"sine",.09,.11,"sfx")}});break;case W.Evolve:this.triggerBgmDuck(.4,.72,.5),this.playSfx("sfx_evolve_awaken",{pitchSpread:.015,volume:.68,priority:!0,fallback:()=>{this.playTone(110,62,.55,"sine",.16,0,"sfx"),this.playTone(220,587,.42,"sawtooth",.09,.02,"sfx"),this.playTone(587,880,.45,"triangle",.1,.12,"sfx"),this.playTone(880,1175,.48,"sine",.085,.22,"sfx")}});break;case W.Ultimate:{this.triggerBgmDuck(.4,.72,.48);const E=hs[t]??{rate:1};this.playSfx("sfx_ultimate_cast",{pitchBase:E.rate,pitchSpread:.02,filterHz:E.filterHz,filterType:E.filterType,volume:.68,priority:!0,fallback:()=>this.playSectUltimateFanfare(t)});break}case W.BossSpawn:this.triggerBgmDuck(.42,.75,.45),this.playSfx("sfx_boss_spawn",{pitchSpread:.02,volume:.7,priority:!0,fallback:()=>{this.playTone(95,42,.62,"sine",.18,0,"sfx"),this.playTone(112,68,.58,"sawtooth",.13,.06,"sfx")}});break;case W.BossEnrage:this.triggerBgmDuck(.48,.45,.35),this.playSfx("sfx_boss_enrage",{pitchSpread:.03,volume:.64,priority:!0,fallback:()=>{this.playTone(180,95,.22,"sawtooth",.13,0,"sfx"),this.playTone(220,110,.32,"sawtooth",.14,.14,"sfx")}});break;case W.BossKill:this.triggerBgmDuck(.38,.85,.55),this.playSfx("sfx_boss_kill",{pitchSpread:.015,volume:.72,priority:!0,fallback:()=>{this.playTone(130.8,65.4,.72,"sine",.18,0,"sfx"),this.playTone(392,523.25,.34,"triangle",.1,.08,"sfx"),this.playTone(523.25,783.99,.52,"sine",.11,.2,"sfx")}});break;case W.EliteSpawn:this.playSfx("sfx_elite_spawn",{pitchSpread:.03,volume:.5,fallback:()=>{this.playTone(330,220,.24,"triangle",.09,0,"sfx"),this.playTone(165,110,.28,"sine",.1,.04,"sfx")}});break;case W.MassKill:this.playSfx("sfx_mass_kill",{pitchSpread:.04,volume:.6,fallback:()=>{this.playTone(118,38,.36,"sine",.2,0,"sfx"),this.playTone(440,660,.18,"triangle",.06,.04,"sfx")}});break;case W.Pickup:if(h.flag===10){if(o-this.lastXpOrbTime>.45&&(this.xpOrbStreak=0),o-this.lastXpOrbTime>.036){this.lastXpOrbTime=o;const E=Math.min(15,this.xpOrbStreak);this.xpOrbStreak=Math.min(15,this.xpOrbStreak+1);const y=.88+E*.045;this.playSfx("sfx_pickup_xp",{pitchBase:y,pitchSpread:.012,volume:.36,fallback:()=>{const _=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760,2093,2349.32,2637.02,3135.96,3520,4186.01][E];this.playTone(_,_*1.04,.065,"sine",.048,0,"sfx")}})}}else if(h.flag===3)this.playSfx("sfx_mass_kill",{pitchBase:1.08,pitchSpread:.03,volume:.62,fallback:()=>this.playTone(130,42,.28,"sine",.18,0,"sfx")});else{const E=h.flag===1||h.flag===2?"sfx_pickup_heal":"sfx_pickup_silver";this.playSfx(E,{pitchBase:h.flag===2?1.18:1,pitchSpread:.05,volume:.44,fallback:()=>{this.playTone(740,1020,.058,"sine",.052,0,"sfx")}})}break;case W.ChestOpen:this.playSfx("sfx_chest_open",{pitchSpread:.02,volume:.56,fallback:()=>{this.playTone(523.25,659.25,.14,"triangle",.1,0,"sfx"),this.playTone(659.25,783.99,.16,"triangle",.1,.07,"sfx"),this.playTone(783.99,1046.5,.22,"sine",.105,.14,"sfx"),this.playTone(1046.5,1567.98,.34,"sine",.095,.22,"sfx")}});break;case W.EventStart:this.playSfx("sfx_event_start",{pitchSpread:.02,volume:.52,fallback:()=>{this.playTone(392,523,.24,"triangle",.09,0,"sfx"),this.playTone(523,659,.28,"sine",.08,.12,"sfx")}});break;case W.EventEnd:{const E=h.flag===0&&(h.text??"").includes("실패");this.playSfx(E?"sfx_event_fail":"sfx_event_success",{pitchSpread:.02,volume:.52,fallback:()=>{E?this.playTone(280,165,.3,"triangle",.095,0,"sfx"):this.playTone(523,784,.24,"triangle",.095,0,"sfx")}});break}case W.JointStrike:this.playSfx("sfx_joint_strike",{pitchSpread:.03,volume:.56,fallback:()=>{this.playTone(392,587.33,.22,"triangle",.11,0,"sfx"),this.playTone(587.33,880,.34,"sine",.1,.08,"sfx")}});break;case W.Revive:this.playSfx("sfx_revive",{pitchSpread:.02,volume:.56,fallback:()=>{this.playTone(261,523,.32,"triangle",.11,0,"sfx"),this.playTone(523,1046,.42,"sine",.1,.14,"sfx")}});break;case W.Victory:this.playSfx("sfx_victory",{pitchSpread:0,volume:.6,fallback:()=>{this.playTone(523,523,.22,"triangle",.1,0,"sfx"),this.playTone(659,659,.22,"triangle",.1,.14,"sfx"),this.playTone(784,1046,.48,"sine",.11,.28,"sfx")}});break;case W.Defeat:this.playSfx("sfx_defeat",{pitchSpread:0,volume:.6,fallback:()=>{this.playTone(246,185,.35,"triangle",.11,0,"sfx"),this.playTone(185,110,.55,"sine",.12,.22,"sfx")}});break}}if(n>0){const k=this.getSkillAudioEntry(x),h=p||!!k?.isDot,E=x||"__unclassified_dot";if(h){const y=this.lastSkillHitMs.get(E)??-9999;a-y<500?n=0:this.lastSkillHitMs.set(E,a)}if(n>0){let y=null;if(d&&!h?y="sfx_hit_crit":k?y=k.hit:h||(y=f===Le.Fist?"sfx_hit_fist":f===Le.Throw?"sfx_hit_throw":f===Le.Palm?"sfx_hit_fire":"sfx_hit_blunt"),y){const w=d&&!h?.66:k?.volume??.42,_=h?Math.min(.24,w*.36):w;if(h||this.triggerBgmDuck(d?.8:.91,d?.14:.08,.2),this.playSfx(y,{pitchSpread:.06,volume:_,cooldownMs:h?500:k?.cooldownMs,fallback:()=>{const $=this.computeVariedPitch(y,1,.06);d&&!h?this.playPunchySynthHit(f,!0,$):this.playNamedSynthFallback(y,$,h?.4:1)}})&&this.recordSfxLog("Hit",x||"unclassified",y,h?"skill_dot_throttled":d?"skill_hit_crit":"skill_hit",!1),l&&!h&&!this.dryRunLogging){const $=.95+this.nextPitchUnit()*.1;this.playTone(1640*$,920*$,.07,"triangle",.072,0,"sfx"),this.playFilteredNoise(.025,4200*$,3.2,.05,"sfx")}if(n>=2&&!h&&!this.dryRunLogging){const $=Math.min(.14,.055+Math.log2(n)*.024);this.playTone(112,38,.095,"sine",$,0,"sfx")}}}}}playSectUltimateFanfare(e){switch(e){case"huashan":this.playFilteredNoise(.26,2800,1.5,.095,"sfx"),this.playTone(130,52,.38,"sine",.15,0,"sfx"),this.playTone(587.3,880,.32,"triangle",.095,.04,"sfx"),this.playTone(880,1318.5,.42,"sine",.095,.11,"sfx");break;case"shaolin":this.playTone(98,42,.85,"sine",.22,0,"sfx"),this.playTone(196,192,.72,"triangle",.12,.01,"sfx"),this.playTone(392,384,.52,"sine",.08,.03,"sfx");break;case"gaibang":this.playTone(88,38,.58,"sawtooth",.16,0,"sfx"),this.playTone(176,392,.4,"sawtooth",.11,.05,"sfx"),this.playTone(293.6,587.3,.44,"triangle",.1,.12,"sfx"),this.playFilteredNoise(.28,950,1.2,.11,"sfx");break;case"wudang":this.playTone(220,440,.52,"sine",.12,0,"sfx"),this.playTone(659.25,880,.54,"sine",.1,.06,"sfx"),this.playTone(987.7,1318.5,.56,"triangle",.075,.14,"sfx");break;case"emei":this.playTone(523.25,659.25,.36,"sine",.1,0,"sfx"),this.playTone(783.99,1046.5,.42,"sine",.1,.07,"sfx"),this.playTone(1318.5,1567.98,.48,"triangle",.085,.15,"sfx");break;case"zhongnan":this.playTone(145,48,.42,"sine",.16,0,"sfx"),this.playTone(1174.6,784,.24,"triangle",.085,.02,"sfx"),this.playTone(1568,988,.26,"triangle",.08,.08,"sfx"),this.playTone(1975,1175,.32,"sine",.075,.14,"sfx");break;case"qingcheng":this.playFilteredNoise(.36,2200,1.4,.11,"sfx"),this.playTone(115,36,.42,"sine",.17,.06,"sfx"),this.playTone(1680,340,.18,"sawtooth",.075,.08,"sfx");break;case"diancang":this.playTone(110,44,.52,"sawtooth",.14,0,"sfx"),this.playTone(440,1760,.36,"triangle",.095,.03,"sfx"),this.playFilteredNoise(.32,3100,1.3,.1,"sfx");break;case"kongtong":this.playTone(96,30,.24,"sine",.22,0,"sfx"),this.playTone(108,32,.36,"sine",.24,.12,"sfx"),this.playTone(192,480,.34,"sawtooth",.11,.14,"sfx");break;case"kunlun":this.playFilteredNoise(.28,4400,2.2,.115,"sfx"),this.playTone(140,42,.44,"sine",.18,0,"sfx"),this.playTone(2100,420,.16,"sawtooth",.085,.04,"sfx"),this.playTone(2480,520,.2,"sawtooth",.08,.12,"sfx");break;default:this.playTone(125,44,.42,"sine",.17,0,"sfx"),this.playTone(240,720,.36,"sawtooth",.11,.02,"sfx"),this.playTone(520,1040,.34,"triangle",.08,.08,"sfx");break}}playFilteredNoise(e,t,i,o,a){if(!this.ctx||!this.noiseBuf||o<=2e-4)return;const n=this.ctx.currentTime,d=this.ctx.createBufferSource();d.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(t,n),l.Q.setValueAtTime(i,n);const p=a==="sfx"?o*(.72/Math.sqrt(1+this.activeSfxVoices*.35)):o,u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(p,n+.003),u.gain.exponentialRampToValueAtTime(1e-4,n+Math.max(.01,e));const f=a==="bgm"?this.bgmGainNode:this.sfxBusInputNode??this.sfxGainNode;d.connect(l),l.connect(u),u.connect(f??this.masterGainNode??this.ctx.destination),d.start(n),d.stop(n+e+.015)}playTone(e,t,i,o,a,n=0,d="sfx"){if(!this.ctx||a<=2e-4)return;const l=this.ctx.currentTime+n,p=this.ctx.createOscillator(),u=this.ctx.createGain();p.type=o,p.frequency.setValueAtTime(e,l),p.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+i);const f=d==="sfx"?a*(.72/Math.sqrt(1+this.activeSfxVoices*.35)):a;u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(f,l+.003),u.gain.exponentialRampToValueAtTime(1e-4,l+Math.max(.012,i));const x=d==="bgm"?this.bgmGainNode:this.sfxBusInputNode??this.sfxGainNode;p.connect(u),u.connect(x??this.masterGainNode??this.ctx.destination),p.start(l),p.stop(l+i+.015)}destroy(){this.currentBgmStream&&(this.stopBgmStream(this.currentBgmStream,.05),this.currentBgmStream=null),this.ctx&&(this.sfxBusInputNode?.disconnect(),this.sfxCompressor?.disconnect(),this.sfxCeilingNode?.disconnect(),this.sfxGainNode?.disconnect(),this.bgmGainNode?.disconnect(),this.bgmDuckNode?.disconnect(),this.masterGainNode?.disconnect(),this.limiter?.disconnect(),this.masterCeilingNode?.disconnect(),this.sfxBusInputNode=null,this.sfxCompressor=null,this.sfxCeilingNode=null,this.sfxGainNode=null,this.bgmGainNode=null,this.bgmDuckNode=null,this.masterGainNode=null,this.limiter=null,this.masterCeilingNode=null,this.ctx.close(),this.ctx=null,this.noiseBuf=null,this.sfxBuffers.clear())}}const da={minDistanceShortSideRatio:.08,maxDurationMs:250,joystickFlickEnabled:!0,joystickFlickDistanceRatio:.11,joystickFlickMaxDurationMs:170,rightClickMaxMovePx:14,sensitivityMultipliers:{low:1.35,normal:1,high:.72},pcLeftDrag:!0,pcRightDrag:!0};class Ms{keys=new Set;dashQueued=!1;dashDirX=0;dashDirY=0;ultQueued=!1;pointerId=null;joyOriginX=0;joyOriginY=0;joyDx=0;joyDy=0;maxJoyRadius=54;joyDeadzoneRatio=.08;swipeTrackers=new Map;swipeDashEnabled=!0;swipeDashSensitivity="normal";swipeCfg={...da,sensitivityMultipliers:{...da.sensitivityMultipliers}};gpPrevDash=!1;gpPrevUlt=!1;gpPrevPause=!1;targetEl;handleActionKeys;isPlayingActive;isRunActive;onPauseToggle;onQuickChoice;onFirstGesture;onFirstMove;onTapRipple;onSwipeDash;gestureFired=!1;hasMoved=!1;constructor(e,t={}){this.targetEl=e,this.handleActionKeys=t.handleActionKeys??!0,this.isPlayingActive=t.isPlayingActive,this.isRunActive=t.isRunActive,this.onPauseToggle=t.onPauseToggle,this.onQuickChoice=t.onQuickChoice,this.onFirstGesture=t.onFirstGesture,this.onFirstMove=t.onFirstMove,this.onTapRipple=t.onTapRipple,this.onSwipeDash=t.onSwipeDash,e.style.touchAction="none",e.style.overscrollBehavior="none",window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),document.addEventListener("visibilitychange",this.handleVisibilityChange),e.addEventListener("pointerdown",this.handlePointerDown),e.addEventListener("auxclick",this.handleAuxClick),e.addEventListener("contextmenu",this.handleContextMenu),e.addEventListener("dragstart",this.handleDragStart),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerCancel)}setSwipeDashSettings(e,t="normal"){this.swipeDashEnabled=!!e,this.swipeDashSensitivity=t==="low"||t==="high"?t:"normal"}applySwipeConfig(e){!e||typeof e!="object"||(typeof e.minDistanceShortSideRatio=="number"&&e.minDistanceShortSideRatio>.02&&(this.swipeCfg.minDistanceShortSideRatio=e.minDistanceShortSideRatio),typeof e.maxDurationMs=="number"&&e.maxDurationMs>=80&&(this.swipeCfg.maxDurationMs=e.maxDurationMs),typeof e.joystickFlickEnabled=="boolean"&&(this.swipeCfg.joystickFlickEnabled=e.joystickFlickEnabled),typeof e.joystickFlickDistanceRatio=="number"&&e.joystickFlickDistanceRatio>.03&&(this.swipeCfg.joystickFlickDistanceRatio=e.joystickFlickDistanceRatio),typeof e.joystickFlickMaxDurationMs=="number"&&e.joystickFlickMaxDurationMs>=60&&(this.swipeCfg.joystickFlickMaxDurationMs=e.joystickFlickMaxDurationMs),typeof e.rightClickMaxMovePx=="number"&&e.rightClickMaxMovePx>=4&&(this.swipeCfg.rightClickMaxMovePx=e.rightClickMaxMovePx),e.sensitivityMultipliers&&typeof e.sensitivityMultipliers=="object"&&(this.swipeCfg.sensitivityMultipliers={...this.swipeCfg.sensitivityMultipliers,...e.sensitivityMultipliers}),typeof e.pcLeftDrag=="boolean"&&(this.swipeCfg.pcLeftDrag=e.pcLeftDrag),typeof e.pcRightDrag=="boolean"&&(this.swipeCfg.pcRightDrag=e.pcRightDrag))}resetRunMovement(){this.hasMoved=!1,this.joyDx=0,this.joyDy=0,this.pointerId=null,this.swipeTrackers.clear(),this.dashQueued=!1,this.dashDirX=0,this.dashDirY=0,this.ultQueued=!1}fireGesture(){this.gestureFired||(this.gestureFired=!0,this.onFirstGesture?.())}markMoved(){this.hasMoved||(this.hasMoved=!0,this.onFirstMove?.())}isEditableTarget(e){const t=e;if(!t)return!1;const i=t.tagName;return i==="INPUT"||i==="TEXTAREA"||i==="SELECT"||!!t.isContentEditable}isBlockedUiTarget(e){const t=e;return!t||typeof t.closest!="function"?!1:!!t.closest('button, a, input, select, [data-ui-interactive="true"], [role="dialog"], .u1-modal, .u1-sheet, .u1-card, .u1-levelup-card, .u1-levelup-backdrop, .u1-hud-top, .u1-action-cluster')}canTriggerCombatAction(){return this.isPlayingActive?this.isPlayingActive():this.handleActionKeys}getShortSidePx(e){const t=e.width||window.innerWidth||390,i=e.height||window.innerHeight||844;return Math.max(200,Math.min(t,i))}getSensitivityMult(){const e=this.swipeCfg.sensitivityMultipliers[this.swipeDashSensitivity];return typeof e=="number"&&Number.isFinite(e)?e:1}queueSwipeDash(e,t,i,o){const a=i-e,n=o-t,d=Math.hypot(a,n);if(d<1)return;const l=a/d,p=n/d;this.dashQueued=!0,this.dashDirX=l,this.dashDirY=p,this.markMoved(),this.onSwipeDash?.(e,t,i,o,l,p)}handleKeyDown=e=>{if(this.fireGesture(),this.isEditableTarget(e.target))return;const t=e.code;if(this.keys.add(t),t==="KeyW"||t==="KeyA"||t==="KeyS"||t==="KeyD"||t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){this.markMoved();return}if(t==="KeyP"&&!e.repeat){(this.isRunActive?this.isRunActive():this.handleActionKeys)&&(e.preventDefault(),this.onPauseToggle?.());return}if(this.canTriggerCombatAction()){if(t==="Space"||t==="ShiftLeft"||t==="ShiftRight"){e.repeat||(e.preventDefault(),this.dashQueued=!0,this.dashDirX=0,this.dashDirY=0);return}if(t==="KeyE"||t==="KeyQ"){e.repeat||(e.preventDefault(),this.ultQueued=!0);return}if((t==="Enter"||t==="NumpadEnter")&&!e.repeat){const i=document.activeElement?.tagName;i!=="BUTTON"&&i!=="A"&&(e.preventDefault(),this.ultQueued=!0);return}}this.handleActionKeys&&(t==="Escape"&&!e.repeat?this.onPauseToggle?.():t==="Digit1"?this.onQuickChoice?.(0):t==="Digit2"?this.onQuickChoice?.(1):t==="Digit3"?this.onQuickChoice?.(2):t==="Digit4"&&this.onQuickChoice?.(3))};handleKeyUp=e=>{this.keys.delete(e.code)};handleBlur=()=>{this.keys.clear(),this.pointerId=null,this.joyDx=0,this.joyDy=0,this.swipeTrackers.clear()};handleVisibilityChange=()=>{document.hidden&&this.handleBlur()};handleContextMenu=e=>{this.canTriggerCombatAction()&&e.preventDefault()};handleDragStart=e=>{this.canTriggerCombatAction()&&e.preventDefault()};handleAuxClick=e=>{e.button===1&&this.canTriggerCombatAction()&&e.preventDefault()};handlePointerDown=e=>{if(this.fireGesture(),e.pointerType!=="touch")try{window.focus()}catch{}if(this.isBlockedUiTarget(e.target))return;const t=this.canTriggerCombatAction(),i=this.targetEl.getBoundingClientRect(),o=e.clientX-i.left,a=e.clientY-i.top,n=e.timeStamp||performance.now();if(e.pointerType==="mouse"){if(e.button===1&&t){e.preventDefault(),this.dashQueued=!0,this.dashDirX=0,this.dashDirY=0;return}if(e.button===2){if(!t)return;e.preventDefault(),this.swipeDashEnabled&&this.swipeCfg.pcRightDrag?this.swipeTrackers.set(e.pointerId,{pointerId:e.pointerId,pointerType:"mouse",button:2,startX:o,startY:a,lastX:o,lastY:a,startTimeMs:n,isPrimaryJoy:!1}):this.ultQueued=!0;return}if(e.button!==0)return;this.pointerId===null&&(this.pointerId=e.pointerId,this.joyOriginX=o,this.joyOriginY=a,this.joyDx=0,this.joyDy=0,this.onTapRipple?.(o,a),t&&this.swipeDashEnabled&&this.swipeCfg.pcLeftDrag&&this.swipeTrackers.set(e.pointerId,{pointerId:e.pointerId,pointerType:"mouse",button:0,startX:o,startY:a,lastX:o,lastY:a,startTimeMs:n,isPrimaryJoy:!0}));return}e.pointerType==="touch"&&e.cancelable&&t&&e.preventDefault(),this.pointerId===null?(this.pointerId=e.pointerId,this.joyOriginX=o,this.joyOriginY=a,this.joyDx=0,this.joyDy=0,this.onTapRipple?.(o,a),t&&this.swipeDashEnabled&&this.swipeCfg.joystickFlickEnabled&&this.swipeTrackers.set(e.pointerId,{pointerId:e.pointerId,pointerType:e.pointerType,button:0,startX:o,startY:a,lastX:o,lastY:a,startTimeMs:n,isPrimaryJoy:!0})):t&&this.swipeDashEnabled&&!this.swipeTrackers.has(e.pointerId)&&this.swipeTrackers.set(e.pointerId,{pointerId:e.pointerId,pointerType:e.pointerType,button:0,startX:o,startY:a,lastX:o,lastY:a,startTimeMs:n,isPrimaryJoy:!1})};handlePointerMove=e=>{const t=this.pointerId===e.pointerId,i=this.swipeTrackers.get(e.pointerId);if(!t&&!i)return;const o=this.targetEl.getBoundingClientRect(),a=e.clientX-o.left,n=e.clientY-o.top;if(i&&(i.lastX=a,i.lastY=n,!i.isPrimaryJoy&&i.pointerType!=="mouse"&&this.canTriggerCombatAction()&&this.swipeDashEnabled)){const d=(e.timeStamp||performance.now())-i.startTimeMs,l=Math.hypot(a-i.startX,n-i.startY),p=this.getShortSidePx(o)*this.swipeCfg.minDistanceShortSideRatio*this.getSensitivityMult();d<=this.swipeCfg.maxDurationMs&&l>=p&&(this.swipeTrackers.delete(e.pointerId),this.queueSwipeDash(i.startX,i.startY,a,n))}if(t){const d=a-this.joyOriginX,l=n-this.joyOriginY,p=Math.hypot(d,l);p>=this.maxJoyRadius*this.joyDeadzoneRatio&&this.markMoved(),p>this.maxJoyRadius?(this.joyDx=d/p*this.maxJoyRadius,this.joyDy=l/p*this.maxJoyRadius):(this.joyDx=d,this.joyDy=l)}};handlePointerUp=e=>{const t=this.swipeTrackers.get(e.pointerId);if(t){this.swipeTrackers.delete(e.pointerId);const i=this.targetEl.getBoundingClientRect(),o=e.clientX-i.left,a=e.clientY-i.top,n=Math.max(0,(e.timeStamp||performance.now())-t.startTimeMs),d=Math.hypot(o-t.startX,a-t.startY);if(this.canTriggerCombatAction()){const l=this.getShortSidePx(i),p=this.getSensitivityMult();if(t.pointerType==="mouse"&&t.button===2){const u=l*this.swipeCfg.minDistanceShortSideRatio*p;this.swipeDashEnabled&&n<=this.swipeCfg.maxDurationMs&&d>=u?this.queueSwipeDash(t.startX,t.startY,o,a):d<=this.swipeCfg.rightClickMaxMovePx&&n<=300&&(this.ultQueued=!0)}else if(this.swipeDashEnabled){const u=t.isPrimaryJoy&&t.pointerType!=="mouse",f=u?this.swipeCfg.joystickFlickMaxDurationMs:this.swipeCfg.maxDurationMs,x=u?this.swipeCfg.joystickFlickDistanceRatio:this.swipeCfg.minDistanceShortSideRatio,k=l*x*p;n<=f&&d>=k&&this.queueSwipeDash(t.startX,t.startY,o,a)}}}this.pointerId===e.pointerId&&(this.pointerId=null,this.joyDx=0,this.joyDy=0)};handlePointerCancel=e=>{this.swipeTrackers.delete(e.pointerId),this.pointerId===e.pointerId&&(this.pointerId=null,this.joyDx=0,this.joyDy=0)};triggerDash(){this.fireGesture(),this.dashQueued=!0,this.dashDirX=0,this.dashDirY=0}triggerUltimate(){this.fireGesture(),this.ultQueued=!0}pollGamepad(e){if(e.gx=0,e.gy=0,typeof navigator>"u"||typeof navigator.getGamepads!="function")return;let t;try{t=navigator.getGamepads()}catch{return}let i=null;for(let f=0;f<t.length;f++)if(t[f]&&t[f].connected){i=t[f];break}if(!i){this.gpPrevDash=!1,this.gpPrevUlt=!1,this.gpPrevPause=!1;return}const o=i.axes[0]??0,a=i.axes[1]??0,n=Math.hypot(o,a),d=.18;if(n>d){const f=Math.min(1,(n-d)/(1-d));e.gx=o/n*f,e.gy=a/n*f,this.fireGesture(),this.markMoved()}else{let f=0,x=0;if(i.buttons[14]?.pressed&&(f-=1),i.buttons[15]?.pressed&&(f+=1),i.buttons[12]?.pressed&&(x-=1),i.buttons[13]?.pressed&&(x+=1),f!==0||x!==0){const k=Math.hypot(f,x);e.gx=f/k,e.gy=x/k,this.fireGesture(),this.markMoved()}}const l=!!i.buttons[0]?.pressed,p=!!(i.buttons[2]?.pressed||i.buttons[3]?.pressed),u=!!i.buttons[9]?.pressed;l&&!this.gpPrevDash&&this.canTriggerCombatAction()&&(this.fireGesture(),this.dashQueued=!0,this.dashDirX=0,this.dashDirY=0),p&&!this.gpPrevUlt&&this.canTriggerCombatAction()&&(this.fireGesture(),this.ultQueued=!0),u&&!this.gpPrevPause&&(this.isRunActive?this.isRunActive():this.handleActionKeys)&&(this.fireGesture(),this.onPauseToggle?.()),this.gpPrevDash=l,this.gpPrevUlt=p,this.gpPrevPause=u}gpScratch={gx:0,gy:0};pollGamepadPauseOnly(){this.pollGamepad(this.gpScratch)}sample(e,t=1/60){let i=0,o=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(i-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(i+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(o-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(o+=1);const a=Math.hypot(i,o);if(a>1&&(i/=a,o/=a),i===0&&o===0&&this.pointerId!==null){const n=Math.hypot(this.joyDx,this.joyDy),d=Math.min(1,n/this.maxJoyRadius);if(d>this.joyDeadzoneRatio&&n>1e-4){const l=(d-this.joyDeadzoneRatio)/(1-this.joyDeadzoneRatio);i=this.joyDx/n*l,o=this.joyDy/n*l,this.markMoved()}}return this.pollGamepad(this.gpScratch),i===0&&o===0&&(this.gpScratch.gx!==0||this.gpScratch.gy!==0)&&(i=this.gpScratch.gx,o=this.gpScratch.gy),e.moveX=i,e.moveY=o,e.dash=this.dashQueued,e.dashDirX=this.dashQueued?this.dashDirX:0,e.dashDirY=this.dashQueued?this.dashDirY:0,e.ultimate=this.ultQueued,this.dashQueued=!1,this.dashDirX=0,this.dashDirY=0,this.ultQueued=!1,e}getJoystickVisual(){return this.pointerId===null?{active:!1,originX:0,originY:0,knobX:0,knobY:0}:{active:!0,originX:this.joyOriginX,originY:this.joyOriginY,knobX:this.joyOriginX+this.joyDx,knobY:this.joyOriginY+this.joyDy}}destroy(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.targetEl.removeEventListener("pointerdown",this.handlePointerDown),this.targetEl.removeEventListener("auxclick",this.handleAuxClick),this.targetEl.removeEventListener("contextmenu",this.handleContextMenu),this.targetEl.removeEventListener("dragstart",this.handleDragStart),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerCancel)}}let ft=null,hi=null;function Ra(s){let e=s.trim().replace(/\\/g,"/");return e.startsWith("./")&&(e=e.slice(2)),e.startsWith("/")&&(e=e.slice(1)),e.startsWith("assets/")&&(e=e.slice(7)),e}async function ua(){return ft||hi||(hi=(async()=>{try{const s=await fetch("./assets/manifest.json",{cache:"no-store"});if(s.ok){const e=await s.json(),t=new Set(Array.isArray(e.files)?e.files.map(Ra):[]),i=new Set(Array.isArray(e.sprites)?e.sprites:[]);ft={version:e.version??1,files:t,sprites:i,loaded:!0};const o=window,a={files:Array.from(t),sprites:Array.from(i)};if(o.__assetManifest=a,o.__GUPA_ASSET_MANIFEST__=a,typeof o.__GUPA_REGISTER_ASSETS__=="function")try{o.__GUPA_REGISTER_ASSETS__(a)}catch{}return ft}}catch{}return ft={version:0,files:new Set,sprites:new Set,loaded:!1},ft})(),hi)}function No(s){return!ft||!ft.loaded?!0:ft.files.has(Ra(s))}const pa=2,Ke=8,Li=["취권","매화","청풍","혈월","태극","금강","낙화","백운","천뢰","빙백","비도","적월","운무","자하","흑풍","설매","옥봉","화경","청명","일섬","만천","칠성","현빙","무극","호신","신검","유성","벽력","창공","송풍"],Ci=["소협","낭자","검객","도사","행자","무승","협객","검수","산인","거사","유협","방랑","수사","낭인","고수","제자","검선","풍객","달인","무인","수호","기협","선객","장로","초수","영웅","맹주","신수","의협","화객"],$s=["운영자","관리자","어드민","시스템","공지","개발자","테스트서버","시발","씨발","씨팔","시팔","병신","븅신","개새","개세","지랄","존나","좆","미친놈","미친년","닥쳐","꺼져","창녀","걸레","섹스","야동","자지","보지","느금","니애미","엠창","한남","한녀","admin","gm","staff","moderator","system","fuck","shit","bitch","asshole","bastard","dick","pussy","porn","sex","nazi","slut"],Es=/^[가-힣a-zA-Z0-9]+$/;function ti(s){return Array.from(s).length}function Pt(s){if(s){let t=2166136261;for(let o=0;o<s.length;o+=1)t^=s.charCodeAt(o),t=Math.imul(t,16777619);return`무명객${1e3+(t>>>0)%9e3}`}return`무명객${Math.floor(1e3+Math.random()*9e3)}`}function Ba(s){for(let e=0;e<8;e+=1){const t=Li[Math.floor(Math.random()*Li.length)]??"매화",i=Ci[Math.floor(Math.random()*Ci.length)]??"소협",o=`${t}${i}`;if(o!==s)return o}return`${Li[0]}${Ci[0]}`}function gt(s){const e=typeof s=="string"?s:"",t=ti(e);if(t===0)return{valid:!1,cleaned:e,length:t,error:"닉네임을 입력하시오"};if(/\s/.test(e))return{valid:!1,cleaned:e,length:t,error:"공백은 넣을 수 없다"};if(t<pa)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${pa}~${Ke}자로 입력하시오`};if(t>Ke)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${Ke}자 이하로 입력하시오`};if(!Es.test(e))return{valid:!1,cleaned:e,length:t,error:"한글·영문·숫자만 사용할 수 있다"};const i=e.toLowerCase();for(const o of $s)if(i.includes(o))return{valid:!1,cleaned:e,length:t,error:"사용할 수 없는 낱말이 포함되어 있다"};return{valid:!0,cleaned:e,length:t}}const _i="gupa_survivors_account_v1",bi={googleEnabled:!1,serverLabel:"TEST 서버",buildVersion:"v0.1"};function Ts(s){const e=s??{},t=e.config&&typeof e.config=="object"?e.config:null,i=t?.auth&&typeof t.auth=="object"?t.auth:null;return{googleEnabled:typeof i?.googleEnabled=="boolean"?i.googleEnabled:bi.googleEnabled,serverLabel:typeof i?.serverLabel=="string"&&i.serverLabel.trim().length>0?i.serverLabel.trim():bi.serverLabel,buildVersion:typeof i?.buildVersion=="string"&&i.buildVersion.trim().length>0?i.buildVersion.trim():bi.buildVersion}}function Kt(){return`guest_${Math.floor(1e3+Math.random()*9e3)}`}class Ls{config;listeners=new Set;session;constructor(e,t){this.config={...bi,...e},this.session=this.readStoredSession(t)}getConfig(){return{...this.config}}getSession(){return{...this.session}}hasEnteredOnce(){return this.session.mode!=="none"}async signInGoogle(){return{ok:!1,code:"NOT_ENABLED",session:this.getSession(),message:"준비 중입니다"}}async signInGuest(e){const t=this.session.guestId||Kt();let i=this.session.displayName||Pt(t);if(typeof e=="string"&&e.length>0){const a=gt(e);a.valid&&(i=a.cleaned)}const o={mode:"guest",displayName:i,guestId:t,signedInAt:Date.now()};return this.session=o,this.persistSession(o),this.emit(),{ok:!0,session:this.getSession()}}async signOut(){const e=Kt();this.session={mode:"none",displayName:Pt(e),guestId:e};try{window.localStorage.removeItem(_i)}catch{}this.emit()}async linkGuestToGoogle(){return{ok:!1,code:"NOT_ENABLED",session:this.getSession(),message:"준비 중입니다"}}async checkNicknameAvailability(e){const t=gt(e);return t.valid?{available:!0}:{available:!1,reason:t.error}}async setNickname(e){const t=gt(e);if(!t.valid)return{ok:!1,error:t.error};const i=await this.checkNicknameAvailability(t.cleaned);if(!i.available)return{ok:!1,error:i.reason||"이미 사용 중인 닉네임이다"};const o=this.session.guestId||Kt(),a={...this.session,guestId:o,displayName:t.cleaned};return this.session=a,a.mode!=="none"&&this.persistSession(a),this.emit(),{ok:!0,nickname:t.cleaned}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){const e=this.getSession();this.listeners.forEach(t=>{try{t(e)}catch{}})}readStoredSession(e){try{const o=window.localStorage.getItem(_i);if(o){const a=JSON.parse(o);if(a&&a.mode==="guest"){const n=typeof a.guestId=="string"&&a.guestId?a.guestId:Kt();return{mode:"guest",displayName:typeof a.displayName=="string"&&a.displayName!=="게스트"&&gt(a.displayName).valid?a.displayName:e&&gt(e).valid?e:Pt(n),guestId:n,signedInAt:typeof a.signedInAt=="number"?a.signedInAt:Date.now()}}}}catch{}const t=Kt();return{mode:"none",displayName:e&&gt(e).valid?e:Pt(t),guestId:t}}persistSession(e){try{window.localStorage.setItem(_i,JSON.stringify(e))}catch{}}}function Cs(){const s=[];try{const t=window.__game?.getLocalRecords?.();if(Array.isArray(t)){for(const i of t)if(i&&typeof i=="object"){const o=i;typeof o.characterId=="string"&&typeof o.stageId=="string"&&s.push({id:typeof o.id=="string"?o.id:`e1_${s.length}`,timestamp:typeof o.timestamp=="number"?o.timestamp:Date.now(),characterId:o.characterId,companionId:typeof o.companionId=="string"&&o.companionId?o.companionId:null,stageId:o.stageId,difficultyId:typeof o.difficultyId=="string"?o.difficultyId:"normal",victory:!!o.victory,elapsedSec:typeof o.elapsedSec=="number"?o.elapsedSec:0,kills:typeof o.kills=="number"?Math.floor(o.kills):0,silverEarned:typeof o.silverEarned=="number"?Math.floor(o.silverEarned):0,level:typeof o.level=="number"?Math.max(1,Math.floor(o.level)):1,trainingLevels:typeof o.trainingLevels=="number"?Math.max(0,Math.floor(o.trainingLevels)):void 0,isDaily:!!o.isDaily})}}}catch{}return s}function _s(s){const e=new Set,t=[],i=[...s.bestRecords??[],...Cs()],o=Object.values(s.upgrades??{}).reduce((a,n)=>a+Math.max(0,Math.floor(n||0)),0);for(const a of i){const n=a.id||`${a.timestamp}:${a.characterId}:${a.stageId}:${Math.round(a.elapsedSec)}:${a.kills}`;e.has(n)||(e.add(n),t.push({...a,companionId:a.companionId??null,trainingLevels:typeof a.trainingLevels=="number"?a.trainingLevels:o}))}return t}function xi(s,e,t){let o=_s(s).slice();return t.category==="fastestClear"?(o=o.filter(a=>a.victory),t.stageId&&t.stageId!=="all"&&(o=o.filter(a=>a.stageId===t.stageId)),o.sort((a,n)=>a.elapsedSec-n.elapsedSec||n.kills-a.kills||n.timestamp-a.timestamp)):t.category==="bestTime"?(t.stageId&&t.stageId!=="all"&&(o=o.filter(a=>a.stageId===t.stageId)),o.sort((a,n)=>n.elapsedSec-a.elapsedSec||Number(n.victory)-Number(a.victory)||n.kills-a.kills||n.timestamp-a.timestamp)):t.category==="mostKills"?(t.stageId&&t.stageId!=="all"&&(o=o.filter(a=>a.stageId===t.stageId)),o.sort((a,n)=>n.kills-a.kills||n.elapsedSec-a.elapsedSec||n.timestamp-a.timestamp)):(t.characterId&&t.characterId!=="all"&&(o=o.filter(a=>a.characterId===t.characterId)),o.sort((a,n)=>Number(n.victory)-Number(a.victory)||n.elapsedSec-a.elapsedSec||n.kills-a.kills||n.timestamp-a.timestamp)),o.map((a,n)=>({rank:n+1,id:a.id,nickname:e,characterId:a.characterId,companionId:a.companionId??null,stageId:a.stageId,difficultyId:a.difficultyId,victory:a.victory,elapsedSec:a.elapsedSec,kills:a.kills,level:a.level,trainingLevels:a.trainingLevels??0,timestamp:a.timestamp,isMe:!0}))}function Is(s,e,t){const i=xi(s,e,{category:"bestTime",stageId:"all"}),o=xi(s,e,{category:"mostKills",stageId:"all"}),a=t.victory?xi(s,e,{category:"fastestClear",stageId:t.stageId}):[],n=f=>f.characterId===t.characterId&&f.stageId===t.stageId&&f.victory===t.victory&&Math.abs(f.elapsedSec-t.elapsedSec)<1.5&&f.kills===t.kills,d=f=>{const x=f.find(n);return x?x.rank:null},l=d(i),p=d(o),u=t.victory?d(a):null;return{totalLocalRuns:i.length,bestTimeRank:l,mostKillsRank:p,fastestClearRank:u,isNewPersonalBest:l===1||p===1||u===1}}const Na="gupa_survivors_save_v1",As="gupa_survivors_save_corrupt_backup",ii=1,Pi=["huashan","shaolin","gaibang"],zi=["plumSword","arhatStaff","drunkStaff"],Fi=["grunt"];function Pa(){return{muted:!1,masterVolume:.8,sfxVolume:.85,bgmVolume:.65,quality:"auto",screenShake:"full",reduceFlash:!1,vibration:!0,leftHandMode:!1,swipeDashEnabled:!0,swipeDashSensitivity:"normal",textScale:"normal",colorblindEnemyRim:"red"}}function za(){return{totalRuns:0,totalClears:0,totalKills:0,totalSurvivalSec:0,totalSilverEarned:0,bestSurvivalSec:0,bestKills:0,bestLevel:1,totalEvolutions:0,bestRunEvolutions:0,dailyClears:0,eventSuccessCounts:{}}}function Fa(){return{dismissedAll:!1,seenTips:[],seenStories:[]}}function Yt(){return{version:ii,updatedAt:Date.now(),silver:0,upgrades:{},unlockedCharacters:[...Pi],unlockedCostume2:[],clearedStages:{},characterMastery:{},bestRecords:[],selectedCharacterId:"huashan",selectedCompanionId:null,selectedStageId:"ch01",selectedDifficultyId:"normal",settings:Pa(),stats:za(),onboarding:Fa(),discoveredSkills:[...zi],discoveredEnemies:[...Fi],discoveredEvolutions:[],claimedAchievements:[],dailyRecords:{}}}function ze(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function ne(s,e=0){return typeof s=="number"&&Number.isFinite(s)&&s>=0?s:e}function Ii(s,e){return typeof s!="number"||!Number.isFinite(s)?e:Math.max(0,Math.min(1,s))}function nt(s,e=[]){if(!Array.isArray(s))return[...e];const t=[];for(const i of s)typeof i=="string"&&i.length>0&&!t.includes(i)&&t.push(i);return t}function Ds(s){return s==="full"||s==="reduced"||s==="off"?s:"full"}function Rs(s){return s==="normal"||s==="large"||s==="xlarge"?s:"normal"}function Bs(s){return s==="red"||s==="orange"||s==="cyan"||s==="yellow"?s:"red"}function Ns(s){return s==="auto"||s==="low"||s==="medium"||s==="high"?s:"auto"}function Ps(s){return s==="low"||s==="normal"||s==="high"?s:"normal"}function zs(s){const e=Pa();return ze(s)?{muted:typeof s.muted=="boolean"?s.muted:e.muted,masterVolume:Ii(s.masterVolume,e.masterVolume),sfxVolume:Ii(s.sfxVolume,e.sfxVolume),bgmVolume:Ii(s.bgmVolume,e.bgmVolume),quality:Ns(s.quality),screenShake:Ds(s.screenShake),reduceFlash:typeof s.reduceFlash=="boolean"?s.reduceFlash:e.reduceFlash,vibration:typeof s.vibration=="boolean"?s.vibration:e.vibration,leftHandMode:typeof s.leftHandMode=="boolean"?s.leftHandMode:e.leftHandMode,swipeDashEnabled:typeof s.swipeDashEnabled=="boolean"?s.swipeDashEnabled:e.swipeDashEnabled,swipeDashSensitivity:Ps(s.swipeDashSensitivity),textScale:Rs(s.textScale),colorblindEnemyRim:Bs(s.colorblindEnemyRim)}:e}function Ha(s){if(!ze(s))return{};const e={};for(const[t,i]of Object.entries(s))typeof i=="number"&&Number.isFinite(i)&&i>=0&&(e[t]=Math.floor(i));return e}function Fs(s){if(!ze(s))return{};const e={};for(const[t,i]of Object.entries(s))ze(i)&&(e[t]={cleared:!!i.cleared,bestTimeSec:ne(i.bestTimeSec,0),bestKills:Math.floor(ne(i.bestKills,0)),clearedDifficulties:nt(i.clearedDifficulties),clearedCharacters:nt(i.clearedCharacters)});return e}function Hs(s){if(!ze(s))return{};const e={};for(const[t,i]of Object.entries(s))ze(i)&&(e[t]={kills:Math.floor(ne(i.kills,0)),survivalSec:ne(i.survivalSec,0),runs:Math.floor(ne(i.runs,0)),clears:Math.floor(ne(i.clears,0)),score:Math.floor(ne(i.score,0))});return e}function qs(s){if(!Array.isArray(s))return[];const e=[];for(const t of s)if(ze(t)&&!(typeof t.characterId!="string"||typeof t.stageId!="string")&&(e.push({id:typeof t.id=="string"?t.id:`rec_${e.length}`,timestamp:ne(t.timestamp,Date.now()),characterId:t.characterId,companionId:typeof t.companionId=="string"&&t.companionId.length>0?t.companionId:null,stageId:t.stageId,difficultyId:typeof t.difficultyId=="string"?t.difficultyId:"normal",victory:!!t.victory,elapsedSec:ne(t.elapsedSec,0),kills:Math.floor(ne(t.kills,0)),silverEarned:Math.floor(ne(t.silverEarned,0)),level:Math.max(1,Math.floor(ne(t.level,1))),trainingLevels:typeof t.trainingLevels=="number"&&Number.isFinite(t.trainingLevels)?Math.max(0,Math.floor(t.trainingLevels)):void 0,isDaily:!!t.isDaily}),e.length>=30))break;return e}function js(s){if(ze(s)&&!(typeof s.nickname!="string"||s.nickname.trim().length<2))return{nickname:s.nickname.trim().slice(0,8),updatedAt:ne(s.updatedAt,Date.now())}}function Us(s){const e=Fa();return ze(s)?{dismissedAll:typeof s.dismissedAll=="boolean"?s.dismissedAll:e.dismissedAll,seenTips:nt(s.seenTips),seenStories:nt(s.seenStories)}:e}function Os(s){if(!ze(s))return{};const e={};for(const[t,i]of Object.entries(s))ze(i)&&(e[t]={dateKey:t,attempts:Math.floor(ne(i.attempts,0)),cleared:!!i.cleared,bestTimeSec:ne(i.bestTimeSec,0),bestKills:Math.floor(ne(i.bestKills,0))});return e}function Gs(s){const e=za();return ze(s)?{totalRuns:Math.floor(ne(s.totalRuns,0)),totalClears:Math.floor(ne(s.totalClears,0)),totalKills:Math.floor(ne(s.totalKills,0)),totalSurvivalSec:ne(s.totalSurvivalSec,0),totalSilverEarned:Math.floor(ne(s.totalSilverEarned,0)),bestSurvivalSec:ne(s.bestSurvivalSec,0),bestKills:Math.floor(ne(s.bestKills,0)),bestLevel:Math.max(1,Math.floor(ne(s.bestLevel,1))),totalEvolutions:Math.floor(ne(s.totalEvolutions,0)),bestRunEvolutions:Math.floor(ne(s.bestRunEvolutions,0)),dailyClears:Math.floor(ne(s.dailyClears,0)),eventSuccessCounts:Ha(s.eventSuccessCounts)}:e}function qa(s){if(!ze(s))throw new Error("Save root is not an object");const e=s.version;if(typeof e!="number"||!Number.isInteger(e)||e<1)throw new Error("Invalid or missing save version");const t=e!==ii?e:null,i=nt(s.unlockedCharacters,[...Pi]);for(const d of Pi)i.includes(d)||i.push(d);const o=nt(s.discoveredSkills,[...zi]);for(const d of zi)o.includes(d)||o.push(d);const a=nt(s.discoveredEnemies,[...Fi]);for(const d of Fi)a.includes(d)||a.push(d);return{data:{version:ii,updatedAt:ne(s.updatedAt,Date.now()),silver:Math.floor(ne(s.silver,0)),upgrades:Ha(s.upgrades),unlockedCharacters:i,unlockedCostume2:nt(s.unlockedCostume2),clearedStages:Fs(s.clearedStages),characterMastery:Hs(s.characterMastery),bestRecords:qs(s.bestRecords),selectedCharacterId:typeof s.selectedCharacterId=="string"&&s.selectedCharacterId.length>0?s.selectedCharacterId:"huashan",selectedCompanionId:typeof s.selectedCompanionId=="string"&&s.selectedCompanionId.length>0?s.selectedCompanionId:null,selectedStageId:typeof s.selectedStageId=="string"&&s.selectedStageId.length>0?s.selectedStageId:"ch01",selectedDifficultyId:typeof s.selectedDifficultyId=="string"&&s.selectedDifficultyId.length>0?s.selectedDifficultyId:"normal",settings:zs(s.settings),stats:Gs(s.stats),onboarding:Us(s.onboarding),discoveredSkills:o,discoveredEnemies:a,discoveredEvolutions:nt(s.discoveredEvolutions),claimedAchievements:nt(s.claimedAchievements),dailyRecords:Os(s.dailyRecords),profile:js(s.profile)},migratedFromVersion:t}}function ja(s){if(s)return s;try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{return null}return null}function Lt(s){const e=ja(s);if(!e)return{data:Yt(),recoveredFromCorruption:!1,migratedFromVersion:null};let t=null;try{t=e.getItem(Na)}catch{return{data:Yt(),recoveredFromCorruption:!1,migratedFromVersion:null}}if(t===null||t.trim()==="")return{data:Yt(),recoveredFromCorruption:!1,migratedFromVersion:null};try{const i=JSON.parse(t),{data:o,migratedFromVersion:a}=qa(i);return a!==null&&le(o,e),{data:o,recoveredFromCorruption:!1,migratedFromVersion:a}}catch{try{e.setItem(As,t)}catch{}const i=Yt();return le(i,e),{data:i,recoveredFromCorruption:!0,migratedFromVersion:null}}}function le(s,e){const t=ja(e);if(!t)return!1;try{const i={...s,version:ii,updatedAt:Date.now()};return t.setItem(Na,JSON.stringify(i)),!0}catch{return!1}}function Vs(s){const e=Yt();return le(e,s),e}function Ks(s){return JSON.stringify({...s,version:ii},null,2)}function Ws(s,e){try{const t=JSON.parse(s),{data:i}=qa(t);return le(i,e),i}catch{return null}}const Qs=[{id:"hp",name:"단전 강화",desc:"최대 체력 +10",stat:"maxHp",maxLevel:5,perLevel:10,costs:[60,120,220,360,550]},{id:"might",name:"내공 증진",desc:"모든 피해 +6%",stat:"might",maxLevel:5,perLevel:.06,costs:[80,160,280,440,650]},{id:"armor",name:"금강 호체",desc:"방어력 +1",stat:"armor",maxLevel:4,perLevel:1,costs:[90,190,340,520]},{id:"speed",name:"신법 단련",desc:"이동 속도 +4%",stat:"moveSpeed",maxLevel:5,perLevel:.13,costs:[70,140,240,380,560]},{id:"pickup",name:"흡성 공력",desc:"흡수 범위 +12%",stat:"pickup",maxLevel:5,perLevel:.15,costs:[60,120,210,330,480]},{id:"growth",name:"깨달음",desc:"경험 획득 +8%",stat:"growth",maxLevel:5,perLevel:.08,costs:[80,170,300,460,680]},{id:"greed",name:"행상 수완",desc:"은자 획득 +10%",stat:"greed",maxLevel:5,perLevel:.1,costs:[70,150,260,420,620]},{id:"regen",name:"운기 회복",desc:"초당 체력 재생 +0.2",stat:"regen",maxLevel:4,perLevel:.2,costs:[100,220,380,580]},{id:"cooldown",name:"쾌수 수련",desc:"무공 재사용 대기 -2.5%",stat:"cooldown",maxLevel:4,perLevel:-.025,costs:[110,240,420,660]},{id:"area",name:"기운 확장",desc:"무공 범위 +6%",stat:"area",maxLevel:5,perLevel:.06,costs:[85,175,310,480,700]},{id:"projSpeed",name:"질풍 투척",desc:"투사체 속도 +8%",stat:"projSpeed",maxLevel:4,perLevel:.08,costs:[75,155,270,420]},{id:"crit",name:"급소 간파",desc:"치명타 확률 +3%",stat:"critChance",maxLevel:5,perLevel:.03,costs:[95,195,340,520,760]},{id:"revival",name:"기사회생",desc:"판당 부활 +1회",stat:"revival",maxLevel:3,perLevel:1,costs:[350,750,1300]},{id:"reroll",name:"비급 다시뽑기",desc:"판당 재추첨 +1회",stat:"reroll",maxLevel:4,perLevel:1,costs:[120,260,450,720]},{id:"banish",name:"비급 제외",desc:"판당 제외 +1회",stat:"banish",maxLevel:3,perLevel:1,costs:[140,310,540]},{id:"startLevel",name:"입문 선행",desc:"시작 레벨 +1",stat:"startLevel",maxLevel:3,perLevel:1,costs:[220,480,880]}],Ua={ch01:"wudang",ch02:"emei",ch03:"zhongnan",ch04:"qingcheng",ch05:"diancang",ch06:"kongtong",ch07:"kunlun"},Ys={huashan:"ch01",gaibang:"ch02",shaolin:"ch03",wudang:"ch04",emei:"ch05",zhongnan:"ch06",qingcheng:"ch07",diancang:"ch08",kongtong:"ch09",kunlun:"ch10"},fi=[{id:"rank1",nameKey:"meta.rank.rank1",fallbackName:"삼류",reqScore:0,targetRuns:0},{id:"rank2",nameKey:"meta.rank.rank2",fallbackName:"이류",reqScore:5e3,targetRuns:5},{id:"rank3",nameKey:"meta.rank.rank3",fallbackName:"일류",reqScore:15e3,targetRuns:15},{id:"rank4",nameKey:"meta.rank.rank4",fallbackName:"절정",reqScore:3e4,targetRuns:30},{id:"rank5",nameKey:"meta.rank.rank5",fallbackName:"초절정",reqScore:6e4,targetRuns:60},{id:"rank6",nameKey:"meta.rank.rank6",fallbackName:"화경",reqScore:1e5,targetRuns:100},{id:"rank7",nameKey:"meta.rank.rank7",fallbackName:"현경",reqScore:16e4,targetRuns:160}];function wi(s){const e=s?.masteryRanks;return Array.isArray(e)&&e.length>0?e.map((t,i)=>{const o=fi[i]??fi[fi.length-1],a=t.id||o.id;return{id:a,nameKey:`meta.rank.${a}`,fallbackName:t.name||o.fallbackName,reqScore:typeof t.reqScore=="number"?t.reqScore:o.reqScore,targetRuns:typeof t.targetRuns=="number"?t.targetRuns:o.targetRuns}}):fi}function mt(s,e){const t=wi(e),i=Math.max(0,Math.floor(s));let o=0;for(let l=t.length-1;l>=0;l-=1)if(i>=t[l].reqScore){o=l;break}const a=t[o],n=t[o+1]??null,d=n===null?1:Math.max(0,Math.min(1,(i-a.reqScore)/Math.max(1,n.reqScore-a.reqScore)));return{id:a.id,nameKey:a.nameKey,fallbackName:a.fallbackName,reqScore:a.reqScore,nextReqScore:n?n.reqScore:null,progress:d}}function zt(s){return s&&Array.isArray(s.upgrades)&&s.upgrades.length>0?s.upgrades:Qs}function It(s,e){return Math.max(0,Math.floor(s.upgrades[e]??0))}function oi(s,e){if(e>=s.maxLevel)return null;if(e<s.costs.length)return s.costs[e];const t=s.costs[s.costs.length-1]??100;return Math.round(t*Math.pow(1.6,e-s.costs.length+1))}function Oa(s,e){const t=It(s,e.id),i=oi(e,t);return i!==null&&s.silver>=i}function Xs(s,e){return zt(e).some(i=>Oa(s,i))}function Zs(s,e){const t=It(s,e.id),i=oi(e,t);return i===null||s.silver<i?null:{...s,updatedAt:Date.now(),silver:s.silver-i,upgrades:{...s.upgrades,[e.id]:t+1}}}function Ga(s,e){const t=zt(e);let i=0;for(const o of t){const a=Math.min(o.maxLevel,It(s,o.id));for(let n=0;n<a;n+=1)i+=oi(o,n)??0}return i}function Js(s,e){const t=Ga(s,e);return{...s,updatedAt:Date.now(),silver:s.silver+t,upgrades:{}}}function Va(s,e){const t=zt(e),i={};let o=0,a=0,n=0;for(const d of t){const l=Math.min(d.maxLevel,It(s,d.id));if(l<=0)continue;const p=d.perLevel*l;if(d.stat==="reroll")o+=Math.round(p);else if(d.stat==="banish")a+=Math.round(p);else if(d.stat==="startLevel")n+=Math.round(p);else{const u=d.stat;i[u]=(i[u]??0)+p}}return{stats:i,rerolls:o,banishes:a,startLevel:n}}function xt(){try{if(typeof window>"u")return!1;const s=(new URLSearchParams(window.location.search).get("unlock")??"").toLowerCase();return s==="all"||s==="1"||s==="true"}catch{return!1}}function ot(s,e,t){if(xt()||s.unlockedCharacters.includes(e))return!0;const i=t?.unlock;return i?.type==="default"?!0:i?.type==="clearStage"&&i.stage?!!s.clearedStages[i.stage]?.cleared:!1}function ha(s,e,t){if(xt()||e<=1)return!0;const i=t?.unlock;if(i){if(i.type==="default")return!0;if(i.type==="clearStage"&&i.stage)return!!s.clearedStages[i.stage]?.cleared;if(i.type==="surviveSec"&&i.stage&&typeof i.seconds=="number"){const a=s.clearedStages[i.stage];return!!(a?.cleared||a&&a.bestTimeSec>=i.seconds)}}const o=`ch${String(e-1).padStart(2,"0")}`;return!!s.clearedStages[o]?.cleared}function Ka(s,e,t,i){const o=Math.max(0,Math.floor(e.silverEarned)),a=Math.max(0,Math.floor(e.kills)),n=Math.max(0,e.elapsedSec),d=s.characterMastery[e.characterId]??{kills:0,survivalSec:0,runs:0,clears:0,score:0},l=mt(d.score,i),p=i?.masteryProgress,u=p?.killScore??.08,f=p?.surviveSecScore??.45,x=e.victory?e.difficultyId==="lethal"?p?.lethalBonus??600:e.difficultyId==="master"?p?.masterBonus??350:p?.clearBonus??200:0,k=Math.floor(a*u+n*f+x),h={kills:d.kills+a,survivalSec:d.survivalSec+n,runs:d.runs+1,clears:d.clears+(e.victory?1:0),score:d.score+k},E=mt(h.score,i),y=s.clearedStages[e.stageId]??{cleared:!1,bestTimeSec:0,bestKills:0,clearedDifficulties:[],clearedCharacters:[]},w=[...y.clearedDifficulties],_=[...y.clearedCharacters];e.victory&&(w.includes(e.difficultyId)||w.push(e.difficultyId),_.includes(e.characterId)||_.push(e.characterId));const C={cleared:y.cleared||e.victory,bestTimeSec:Math.max(y.bestTimeSec,n),bestKills:Math.max(y.bestKills,a),clearedDifficulties:w,clearedCharacters:_},$=!!y.cleared,N=[];if(e.victory&&!$){const I=Number(e.stageId.replace(/\D/g,""));Number.isFinite(I)&&I>=1&&I<11&&N.push(`ch${String(I+1).padStart(2,"0")}`)}const T=[...s.unlockedCharacters],S=[];if(e.victory){if(t)for(const[O,xe]of Object.entries(t))xe.unlock?.type==="clearStage"&&xe.unlock.stage===e.stageId&&!T.includes(O)&&(T.push(O),S.push(O));const I=Ua[e.stageId];I&&!T.includes(I)&&(T.push(I),S.push(I))}const H=[...s.unlockedCostume2],G=[];e.victory&&Ys[e.characterId]===e.stageId&&!H.includes(e.characterId)&&(H.push(e.characterId),G.push(e.characterId));const D=Object.values(s.upgrades??{}).reduce((I,O)=>I+Math.max(0,Math.floor(O||0)),0),L=[{id:`run_${Date.now()}_${Math.floor(Math.random()*1e3)}`,timestamp:Date.now(),characterId:e.characterId,companionId:e.companionId??null,stageId:e.stageId,difficultyId:e.difficultyId,victory:e.victory,elapsedSec:n,kills:a,silverEarned:o,level:Math.max(1,Math.floor(e.level)),trainingLevels:D,isDaily:!!e.isDaily},...s.bestRecords].slice(0,30),A=n>0&&n>s.stats.bestSurvivalSec,j=a>0&&a>s.stats.bestKills,X=[...s.discoveredSkills],Z=[...s.discoveredEvolutions];for(const I of[...e.weaponIds??[],...e.passiveIds??[]])I&&!X.includes(I)&&X.push(I);const de=(e.evolvedIds??[]).length;for(const I of e.evolvedIds??[])I&&!Z.includes(I)&&Z.push(I),I&&!X.includes(I)&&X.push(I);const he={...s.dailyRecords};if(e.isDaily&&e.dailyDateKey){const I=he[e.dailyDateKey]??{dateKey:e.dailyDateKey,attempts:0,cleared:!1,bestTimeSec:0,bestKills:0};he[e.dailyDateKey]={dateKey:e.dailyDateKey,attempts:I.attempts+1,cleared:I.cleared||e.victory,bestTimeSec:Math.max(I.bestTimeSec,n),bestKills:Math.max(I.bestKills,a)}}return{save:{...s,updatedAt:Date.now(),silver:s.silver+o,unlockedCharacters:T,unlockedCostume2:H,clearedStages:{...s.clearedStages,[e.stageId]:C},characterMastery:{...s.characterMastery,[e.characterId]:h},bestRecords:L,discoveredSkills:X,discoveredEvolutions:Z,dailyRecords:he,stats:{totalRuns:s.stats.totalRuns+1,totalClears:s.stats.totalClears+(e.victory?1:0),totalKills:s.stats.totalKills+a,totalSurvivalSec:s.stats.totalSurvivalSec+n,totalSilverEarned:s.stats.totalSilverEarned+o,bestSurvivalSec:Math.max(s.stats.bestSurvivalSec,n),bestKills:Math.max(s.stats.bestKills,a),bestLevel:Math.max(s.stats.bestLevel,Math.max(1,Math.floor(e.level))),totalEvolutions:s.stats.totalEvolutions+de,bestRunEvolutions:Math.max(s.stats.bestRunEvolutions,de),dailyClears:s.stats.dailyClears+(e.isDaily&&e.victory?1:0),eventSuccessCounts:{...s.stats.eventSuccessCounts}}},newlyUnlockedCharacters:S,newlyUnlockedStages:N,newlyUnlockedCostume2:G,previousRankId:l.id,newRankId:E.id,rankedUp:E.id!==l.id,isNewBestTime:A,isNewBestKills:j}}const Hi=[{id:"noDash",title:"경공 금지",desc:"경공 없이 순수 보법과 무공으로 밤을 넘긴다.",bonus:40},{id:"threeWeapons",title:"무공 3칸 제한",desc:"소수 정예 무공만으로 밀도를 끌어올려 버틴다.",bonus:50},{id:"glassCannon",title:"배수의 진",desc:"내공 피해 +45% · 치명 +15% · 최대 체력 절반으로 승부한다.",bonus:45},{id:"eliteSwarm",title:"정예 강습",desc:"정예가 자주 나타나 비급 상자가 쏟아지는 밤.",bonus:50},{id:"ironNight",title:"혈월 폭주",desc:"고수 난이도 정해진 판에서 한계를 시험한다.",bonus:60}],fa=["huashan","shaolin","gaibang"];function en(s=new Date){const e=s.getFullYear(),t=String(s.getMonth()+1).padStart(2,"0"),i=String(s.getDate()).padStart(2,"0");return`${e}-${t}-${i}`}function ai(s=en()){let e=2166136261;for(let l=0;l<s.length;l+=1)e^=s.charCodeAt(l),e=Math.imul(e,16777619);const t=(e>>>0)%9e5+1e5,i=Hi[t%Hi.length],o=fa[(t>>>3)%fa.length],n=`ch0${(t>>>6)%4+1}`,d=i.id==="ironNight"?"master":"normal";return{dateKey:s,seed:t,stageId:n,characterId:o,difficultyId:d,ruleId:i.id,ruleTitle:i.title,ruleDesc:i.desc,silverBonusPct:i.bonus}}const tn=[{id:"all",label:"전체"},{id:"survival",label:"생존"},{id:"combat",label:"전투"},{id:"stage",label:"장"},{id:"sect",label:"문파"},{id:"build",label:"빌드"},{id:"event",label:"사건"},{id:"meta",label:"수련"},{id:"challenge",label:"도전"}];let Nt=null,Ai=null;async function ga(){return Nt||(Ai||(Ai=fetch("./data/achievements.json",{cache:"no-store"}).then(s=>s.ok?s.json():[]).then(s=>(Nt=Array.isArray(s)?s:[],Nt)).catch(()=>(Nt=[],[]))),Ai)}function an(){return Nt??[]}const ma={rank1:1,rank2:2,rank3:3,rank4:4,rank5:5,rank6:6,rank7:7};function sn(s,e,t){const i=s.condition,o=Math.max(1,i.target??1);let a=0;switch(i.type){case"totalRuns":a=e.stats.totalRuns;break;case"surviveSec":a=Math.floor(e.stats.bestSurvivalSec);break;case"totalClears":a=e.stats.totalClears;break;case"runKills":a=e.stats.bestKills;break;case"totalKills":a=e.stats.totalKills;break;case"clearStage":a=i.stage&&e.clearedStages[i.stage]?.cleared?1:0;break;case"clearStageDifficulty":a=i.stage&&i.difficulty&&e.clearedStages[i.stage]?.clearedDifficulties.includes(i.difficulty)?1:0;break;case"clearDifficulty":a=Object.values(e.clearedStages).some(l=>i.difficulty?l.clearedDifficulties.includes(i.difficulty):!1)?1:0;break;case"clearStagesDifficultyCount":a=Object.values(e.clearedStages).filter(l=>i.difficulty?l.clearedDifficulties.includes(i.difficulty):!1).length;break;case"clearChar":a=i.char&&(e.characterMastery[i.char]?.clears??0)>0?1:0;break;case"uniqueCharClears":a=Object.values(e.characterMastery).filter(l=>l.clears>0).length;break;case"totalEvolutions":a=e.stats.totalEvolutions;break;case"runEvolutions":a=e.stats.bestRunEvolutions;break;case"uniqueEvolutions":a=e.discoveredEvolutions.length;break;case"runLevel":a=e.stats.bestLevel;break;case"eventSuccess":a=i.event?e.stats.eventSuccessCounts[i.event]??0:0;break;case"eventSuccessTotal":a=Object.values(e.stats.eventSuccessCounts).reduce((l,p)=>l+p,0);break;case"trainingLevelsTotal":a=Object.values(e.upgrades).reduce((l,p)=>l+p,0);break;case"trainingMaxedCount":{a=zt(t).filter(p=>It(e,p.id)>=p.maxLevel).length;break}case"totalGoldEarned":a=e.stats.totalSilverEarned;break;case"anyMasteryRank":{const l=ma[i.rank??"rank4"]??4;a=Math.max(1,...Object.values(e.characterMastery).map(u=>ma[mt(u.score).id]??1))>=l?1:0;break}case"dailyClears":a=e.stats.dailyClears;break;default:a=e.claimedAchievements.includes(s.id)?o:0;break}const n=a>=o,d=e.claimedAchievements.includes(s.id);return{def:s,current:Math.min(o,Math.max(0,a)),target:o,completed:n,claimed:d}}function nn(s,e){if(s.claimedAchievements.includes(e.id))return null;let t=s.silver;const i=[...s.unlockedCharacters];return e.reward.type==="gold"&&typeof e.reward.amount=="number"?t+=Math.max(0,Math.floor(e.reward.amount)):e.reward.type==="unlockCharacter"&&e.reward.id&&(i.includes(e.reward.id)||i.push(e.reward.id)),{...s,updatedAt:Date.now(),silver:t,unlockedCharacters:i,claimedAchievements:[...s.claimedAchievements,e.id]}}const si=new Map,Xt=new Map,Zt=new Map,qi=new Set,ji=new Set;let Ui=!1,Si=!1,ki={completed:0,total:3,ratio:0,failed:!1,label:"문파를 깨우는 중…"};function on(s){const e=s.replace(/\\/g,"/").replace(/^\/?assets\//,"");if(e.startsWith("story/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(6),i=t.replace(/\.[^.]+$/,"");si.set(i,`./assets/story/${t}`)}else if(e.startsWith("icons/")&&/\.(webp|png)$/i.test(e)){const t=e.slice(6),i=t.replace(/\.[^.]+$/,"");Xt.set(i,`./assets/icons/${t}`)}else if(e.startsWith("portraits/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(10),i=t.replace(/\.[^.]+$/,"");Zt.set(i,`./assets/portraits/${t}`)}}function Wa(s){if(!(!s||typeof s!="object")){for(const[e,t]of Object.entries(s))if(typeof t=="string")si.set(e,t.startsWith("/")?t:`./assets/story/${t}`);else if(t&&typeof t=="object"&&typeof t.file=="string"){const i=t.file;si.set(e,i.startsWith("/")?i:`./assets/story/${i}`)}}}function vi(s){if(!s||typeof s!="object")return;const e=s;if(Array.isArray(e.files))for(const t of e.files)typeof t=="string"&&on(t);if(Array.isArray(e.story)){for(const t of e.story)if(typeof t=="string"){const i=t.includes(".")?t:`${t}.webp`,o=i.replace(/^.*\/|\.[^.]+$/g,"");si.set(o,i.startsWith("/")?i:`./assets/story/${i.replace(/^story\//,"")}`)}}else e.story&&typeof e.story=="object"&&Wa(e.story);if(Array.isArray(e.icons)){for(const t of e.icons)if(typeof t=="string"){const i=t.includes(".")?t:`${t}.webp`,o=i.replace(/^.*\/|\.[^.]+$/g,"");Xt.set(o,i.startsWith("/")?i:`./assets/icons/${i.replace(/^icons\//,"")}`)}}else if(e.icons&&typeof e.icons=="object"){for(const[t,i]of Object.entries(e.icons))if(typeof i=="string")Xt.set(t,i.startsWith("/")?i:`./assets/icons/${i}`);else if(i&&typeof i=="object"&&typeof i.file=="string"){const o=i.file;Xt.set(t,o.startsWith("/")?o:`./assets/icons/${o}`)}}if(Array.isArray(e.portraits)){for(const t of e.portraits)if(typeof t=="string"){const i=t.includes(".")?t:`${t}.webp`,o=i.replace(/^.*\/|\.[^.]+$/g,"");Zt.set(o,i.startsWith("/")?i:`./assets/portraits/${i.replace(/^portraits\//,"")}`)}}else if(e.portraits&&typeof e.portraits=="object"){for(const[t,i]of Object.entries(e.portraits))if(typeof i=="string")Zt.set(t,i.startsWith("/")?i:`./assets/portraits/${i}`);else if(i&&typeof i=="object"&&typeof i.file=="string"){const o=i.file;Zt.set(t,o.startsWith("/")?o:`./assets/portraits/${o}`)}}}async function rn(s){try{const e=await fetch(s,{cache:"no-store"});return e.ok?await e.json():null}catch{return null}}function Qa(){qi.forEach(s=>{try{s()}catch{}})}function Di(s,e,t,i=!1){ki={completed:s,total:Math.max(1,e),ratio:Math.max(0,Math.min(1,s/Math.max(1,e))),failed:i,label:t},ji.forEach(o=>{try{o(ki)}catch{}})}function ln(s){return s(ki),ji.add(s),()=>ji.delete(s)}function cn(){return ki}function dn(){Ui=!1,Si=!1,Ya()}function un(s){vi(s),Si&&Qa()}function Ya(){if(Ui||typeof fetch>"u")return;Ui=!0;const s=window;s.__GUPA_REGISTER_ASSETS__=un;const e=s.__GUPA_ASSET_MANIFEST__;e&&vi(e);const t=[{url:"./assets/story/story.json",label:"강호를 그리는 중…",ingest:l=>Wa(l)},{url:"./assets/icons/icons.json",label:"산문과 비급을 불러오는 중…",ingest:l=>vi(l)},{url:"./assets/sprites/manifest.json",label:"열 문파를 깨우는 중…",ingest:()=>{}}],i=typeof s.__GUPA_ASSET_MANIFEST_URL__=="string"?s.__GUPA_ASSET_MANIFEST_URL__:"";i&&t.push({url:i,label:"전장 기운을 가다듬는 중…",ingest:l=>vi(l)});let o=0,a=0;const n=t.length;Di(0,n,"문파를 깨우는 중…",!1);const d=t.map(l=>rn(l.url).then(p=>{p!==null&&(a+=1,l.ingest(p)),o+=1,Di(o,n,l.label,!1)}));Promise.all(d).then(()=>{Si=!0,Di(n,n,"혈월의 밤이 열린다",a===0),Qa()})}function At(s){return Si?(s(),()=>{}):(qi.add(s),()=>qi.delete(s))}function Ue(s){return si.get(s)??null}function Xa(s){return Xt.get(s)??null}function Jt(s){return Zt.get(s)??null}function r(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ae(s){const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60),i=e%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Y(s){return Math.round(s).toLocaleString("ko-KR")}function ei(s){const e=Math.max(0,Math.round(s));return e>=1e6?`${(e/1e6).toFixed(1)}백만`:e>=1e4?`${(e/1e4).toFixed(1)}만`:e.toLocaleString("ko-KR")}function Oi(s,e){const t=Math.max(0,Math.min(e,s));return`${"★".repeat(t)}${"☆".repeat(Math.max(0,e-t))}`}function Ft(s){const e=s.replace("#","");if(e.length!==6)return"#ffffff";const t=parseInt(e.slice(0,2),16),i=parseInt(e.slice(2,4),16),o=parseInt(e.slice(4,6),16);return(.299*t+.587*i+.114*o)/255>.62?"#121622":"#ffffff"}function Ht(s,e){const t=s.replace("#","");if(t.length!==6)return`rgba(229, 138, 165, ${e})`;const i=parseInt(t.slice(0,2),16),o=parseInt(t.slice(2,4),16),a=parseInt(t.slice(4,6),16);return`rgba(${i}, ${o}, ${a}, ${e})`}function ni(s){return s&&s.replace(/고정 시드/g,"오늘 판 번호").replace(/쿨다운/g,"재사용 대기")}function ba(s,e=12){if(s&&typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(e)}catch{}}const pn={heukpung:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",blackWind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",boss_blackwind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",cheonmyeon:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",boss_thousandface:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",cheolhyeol:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",boss_ironrakshasa:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",eumyang:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_yinyangtwins:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_poisoncrone:"독안개가 금정을 덮기 전에 숨을 거두게 해 주마.",boss_corpseking:"천 년 무덤의 주인을 깨운 대가를 치르거라.",boss_bloodbutterfly:"대숲의 안개 속에서 붉은 날개에 베여 보아라.",boss_ghostbow:"호수 위에서 내 화살비를 피할 곳은 없다.",boss_mountainbear:"협곡째로 무너뜨려 짓이겨 주마.",boss_leftenvoy:"교주 앞을 지나가려면 내 시체를 넘어라.",boss_bloodlord:"백 년의 봉인은 끝났다. 구파일방의 모든 산문을 피로 물들이리라."};function hn(){return`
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
  `}class fn{el;t;timer=null;unsubManifest=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-boss-intro-layer",this.el.style.display="none",this.el.setAttribute("aria-live","assertive")}show(e){this.hide();const t=e.introLine&&e.introLine.trim()||pn[e.id]||this.t("ui.bossIntro.defaultQuote"),i=e.id.startsWith("boss_")?e.id:`boss_${e.id}`;this.el.innerHTML=`
      <div class="u1-boss-intro-card" role="status" data-boss-id="${r(e.id)}">
        <div class="u1-boss-intro-portrait" data-ref="bossPortrait">
          ${hn()}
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
    `,this.el.style.display="flex";const o=this.el.querySelector('[data-ref="bossPortrait"]'),a=()=>{if(!o||!o.isConnected)return;const n=Jt(`${i}_face`)??Jt(i);if(!n||o.querySelector("img"))return;const d=document.createElement("img");d.className="u1-boss-intro-img",d.alt=e.name,d.decoding="async";const l=()=>{d.classList.add("loaded"),o.classList.add("has-real-portrait")};d.onload=l,d.onerror=()=>{o.classList.remove("has-real-portrait"),d.remove()},d.src=n,o.appendChild(d),d.complete&&d.naturalWidth>0&&l()};this.unsubManifest=At(a),this.timer=window.setTimeout(()=>{this.hide()},2600)}hide(){this.timer!==null&&(window.clearTimeout(this.timer),this.timer=null),this.unsubManifest&&(this.unsubManifest(),this.unsubManifest=null),this.el.style.display="none",this.el.innerHTML=""}destroy(){this.hide(),this.el.remove()}}const gn=["huashan","shaolin","gaibang","wudang","emei","zhongnan","qingcheng","diancang","kongtong","kunlun"],oe={huashan:{id:"huashan",name:"서하",sect:"화산파",title:"매화검수",gender:"f",weaponName:"장검",playstyle:"쾌검·출혈 중첩·치명타",difficulty:1,color:"#e58aa5",secondaryColor:"#2a2427",stats:{maxHp:90,moveSpeed:3.2,critChance:.15},startSkill:"plumSword",sectSkill:"fallingPetals",ultimate:"petalStorm",sprite:"huashan",unlock:{type:"default"}},shaolin:{id:"shaolin",name:"혜강",sect:"소림사",title:"무승",gender:"m",weaponName:"봉",playstyle:"360도 휩쓸기·밀쳐내기·단단함",difficulty:1,color:"#d98a3c",secondaryColor:"#4c2c16",stats:{maxHp:130,moveSpeed:3,damageTakenMult:.9},startSkill:"arhatStaff",sectSkill:"ironBell",ultimate:"buddhaPalm",sprite:"shaolin",unlock:{type:"default"}},gaibang:{id:"gaibang",name:"막동",sect:"개방",title:"취걸",gender:"m",weaponName:"타구봉·술병",playstyle:"불 장판·행운·은자",difficulty:1,color:"#6b9952",secondaryColor:"#5a4431",stats:{maxHp:110,moveSpeed:3.2,luck:1.2,greed:1.15},startSkill:"drunkenStaff",sectSkill:"begging",ultimate:"dragonPalm",sprite:"gaibang",unlock:{type:"default"}},wudang:{id:"wudang",name:"청허",sect:"무당파",title:"도사",gender:"m",weaponName:"송문검",playstyle:"도는 검기·태극 장판(느려짐·반사)",difficulty:2,color:"#4e6b9c",secondaryColor:"#eceae4",stats:{maxHp:100,moveSpeed:3.2,cooldown:.92,duration:1.15},startSkill:"taijiSword",sectSkill:"yinYangZone",ultimate:"wuji",sprite:"wudang",unlock:{type:"clearStage",stage:"ch01"}},emei:{id:"emei",name:"연화",sect:"아미파",title:"검객",gender:"f",weaponName:"세검·아미자",playstyle:"적 사이를 튀는 연쇄·회복",difficulty:2,color:"#a884c9",secondaryColor:"#d9d8e2",stats:{maxHp:95,moveSpeed:3.2,regen:.3},startSkill:"goldenNeedle",sectSkill:"buddhaLight",ultimate:"radiantLight",sprite:"emei",unlock:{type:"clearStage",stage:"ch02"}},zhongnan:{id:"zhongnan",name:"윤도",sect:"종남파",title:"검진사",gender:"m",weaponName:"쌍검",playstyle:"땅에 꽂는 검진(설치)·진 안에서 강함",difficulty:2,color:"#348c84",secondaryColor:"#1f2326",stats:{maxHp:100,moveSpeed:3.1,summonDurationMult:1.25},startSkill:"swordArray",sectSkill:"arrayEye",ultimate:"myriadSwords",sprite:"zhongnan",unlock:{type:"clearStage",stage:"ch03"}},qingcheng:{id:"qingcheng",name:"소율",sect:"청성파",title:"풍검",gender:"f",weaponName:"연검",playstyle:"돌아오는 바람 칼날·적 모으기",difficulty:2,color:"#46a88a",secondaryColor:"#eef3f1",stats:{maxHp:100,moveSpeed:3.2,projSpeed:1.15,pickup:1.44},startSkill:"windBlade",sectSkill:"whirlwind",ultimate:"stormThunder",sprite:"qingcheng",unlock:{type:"clearStage",stage:"ch04"}},diancang:{id:"diancang",name:"위진",sect:"점창파",title:"사일검",gender:"m",weaponName:"세장검",playstyle:"먼 적·정예 저격, 일직선 관통",difficulty:3,color:"#d48238",secondaryColor:"#25314d",stats:{maxHp:90,moveSpeed:3.2,eliteDamageMult:1.25},startSkill:"sunPiercer",sectSkill:"weakSpot",ultimate:"settingSun",sprite:"diancang",unlock:{type:"clearStage",stage:"ch05"}},kongtong:{id:"kongtong",name:"철우",sect:"공동파",title:"권사",gender:"m",weaponName:"맨주먹(철 팔찌)",playstyle:"체력을 깎아 폭발, 맞을수록 강함",difficulty:3,color:"#a63a35",secondaryColor:"#8d5b3e",stats:{maxHp:140,moveSpeed:3.1,armor:2},startSkill:"heartbreakerFist",sectSkill:"reverseBlood",ultimate:"bloodRampage",sprite:"kongtong",unlock:{type:"clearStage",stage:"ch06"}},kunlun:{id:"kunlun",name:"설아",sect:"곤륜파",title:"운룡객",gender:"f",weaponName:"한광검",playstyle:"질주할수록 강함·번개 직선 베기",difficulty:3,color:"#5faee3",secondaryColor:"#e6eff7",stats:{maxHp:85,moveSpeed:3.6,stillDamagePenalty:.2},startSkill:"lightningSlash",sectSkill:"cloudDragonStep",ultimate:"eightFoldDragon",sprite:"kunlun",unlock:{type:"clearStage",stage:"ch07"}}},ri={plumSword:"매화검",fallingPetals:"낙화",petalStorm:"만천화우",arhatStaff:"나한봉",ironBell:"금종조",buddhaPalm:"금강 여래장",drunkenStaff:"취타봉",begging:"동냥",dragonPalm:"용음 파천장",taijiSword:"태극검",yinYangZone:"양의진",wuji:"무극",goldenNeedle:"금정자",buddhaLight:"불광",radiantLight:"불광 보조",swordArray:"검진",arrayEye:"진안",myriadSwords:"만검귀종",windBlade:"청풍인",whirlwind:"선풍",stormThunder:"풍뢰",sunPiercer:"사일검",weakSpot:"약점 간파",settingSun:"낙일",heartbreakerFist:"파심권",reverseBlood:"역혈",bloodRampage:"혈기 폭주",lightningSlash:"섬전참",cloudDragonStep:"운룡보",eightFoldDragon:"운룡 팔전"},We=[{id:"ch01",order:1,name:"화산 매화림",guardianSect:"화산파",bossName:"흑풍도객",storyLine:"붉은 달이 뜨고 첫 습격. 산문 앞 매화림을 지켜라.",durationSec:720,playableInCurrentBuild:!0},{id:"ch02",order:2,name:"낙양 밤 저잣거리",guardianSect:"개방",bossName:"천면귀",storyLine:"거지들 소문으로 열 곳이 동시에 당했음을 안다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch03",order:3,name:"숭산 소림 산문",guardianSect:"소림사",bossName:"철혈나찰",storyLine:"장경각을 노리는 무리. 봉인의 정체가 드러난다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch04",order:4,name:"무당 해검지",guardianSect:"무당파",bossName:"음양쌍귀",storyLine:"봉인은 열 산문의 기운으로 서 있었다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch05",order:5,name:"아미 금정",guardianSect:"아미파",bossName:"독수모모",storyLine:"독안개 속 다친 제자들을 지키는 밤.",durationSec:720,playableInCurrentBuild:!0},{id:"ch06",order:6,name:"종남 옛 능 숲",guardianSect:"종남파",bossName:"시해왕",storyLine:"강시의 근원인 옛 무덤을 봉쇄하라.",durationSec:720,playableInCurrentBuild:!0},{id:"ch07",order:7,name:"청성 대숲",guardianSect:"청성파",bossName:"혈접부인",storyLine:"안개 낀 대숲과 문파 안의 배신자.",durationSec:720,playableInCurrentBuild:!0},{id:"ch08",order:8,name:"점창 창산 호숫가",guardianSect:"점창파",bossName:"귀궁",storyLine:"물 위의 싸움과 쏟아지는 화살비.",durationSec:720,playableInCurrentBuild:!0},{id:"ch09",order:9,name:"공동 황토 협곡",guardianSect:"공동파",bossName:"파산거웅",storyLine:"무너지는 협곡, 봉인이 반쯤 깨진다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch10",order:10,name:"곤륜 설산",guardianSect:"곤륜파",bossName:"혈천 좌사",storyLine:"봉인지 바로 앞. 열 제자가 모인다.",durationSec:720,playableInCurrentBuild:!0},{id:"ch11",order:11,name:"혈월 봉인지",guardianSect:"구파일방 전원",bossName:"혈천교주",storyLine:"마지막 밤. 20분 특별 결전.",durationSec:1200,playableInCurrentBuild:!0}];function li(s){const e=[];for(const t of gn){const i=oe[t],o=s?.[t];e.push({...i,...o??{},id:t,stats:o?.stats?{...o.stats}:{...i.stats},unlock:o?.unlock??i.unlock})}return e}function mn(s){return We.map(e=>{const t=s?.[e.id];return t?{...e,name:t.name||e.name,durationSec:t.duration||e.durationSec,playableInCurrentBuild:!0}:e})}function lt(s){const e=We.find(t=>t.id===s);return e?`${e.order}장 ${e.name}`:s}function U(s,e=20){const t=`width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;switch(s){case"pause":return`<svg ${t}><rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/></svg>`;case"play":return`<svg ${t}><path d="M7.5 4.8L19.5 12L7.5 19.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;case"back":return`<svg ${t}><path d="M15 5l-7 7 7 7"/></svg>`;case"chevronLeft":return`<svg ${t}><path d="M15 6l-6 6 6 6"/></svg>`;case"chevronRight":return`<svg ${t}><path d="M9 6l6 6-6 6"/></svg>`;case"check":return`<svg ${t}><path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/></svg>`;case"close":return`<svg ${t}><path d="M6 6l12 12M18 6L6 18"/></svg>`;case"settings":return`<svg ${t}><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.2M12 19v2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M2.8 12H5M19 12h2.2M5.2 18.8l1.6-1.6M17.2 6.8l1.6-1.6"/></svg>`;case"records":return`<svg ${t}><path d="M6 4h9a3 3 0 0 1 3 3v13l-6-3-6 3V7a3 3 0 0 1 3-3z"/><path d="M9.5 9h5M9.5 12.5h3.5"/></svg>`;case"dash":return`<svg ${t}><path d="M4 15c3-5 7-8 14-9-2 5-4 8-8 10"/><path d="M5 19c4-1 8-2 13-1"/><path d="M3 10h5"/></svg>`;case"ultimate":return`<svg ${t}><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z" fill="currentColor" opacity="0.22"/><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z"/></svg>`;case"moon":return`<svg ${t}><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7z" fill="currentColor" stroke="none"/></svg>`;case"sun":return`<svg ${t}><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.5v2.6M12 18.9v2.6M5.2 5.2l1.8 1.8M17 17l1.8 1.8M2.5 12h2.6M18.9 12h2.6M5.2 18.8L7 17M17 7l1.8-1.8"/></svg>`;case"skull":return`<svg ${t}><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z" fill="currentColor" opacity="0.16"/><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z"/><circle cx="9.2" cy="11.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11.5" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"silver":return`<svg ${t}><circle cx="12" cy="12" r="8.2" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8.2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;case"lock":return`<svg ${t}><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;case"reroll":return`<svg ${t}><path d="M20 11a8 8 0 1 0-2.1 5.4"/><path d="M20 4v7h-7"/></svg>`;case"banish":return`<svg ${t}><circle cx="12" cy="12" r="8.5"/><path d="M6.5 6.5l11 11"/></svg>`;case"beacon":return`<svg ${t}><path d="M8 20h8M9.5 20l1-8h3l1 8"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z" fill="currentColor" opacity="0.3"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z"/></svg>`;case"ally":return`<svg ${t}><circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 19.5c.8-3.6 3.2-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/></svg>`;case"plaque":return`<svg ${t}><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 10h8M9 14h6"/></svg>`;case"ward":return`<svg ${t}><polygon points="12,3 20,12 12,21 4,12"/><circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none"/></svg>`;case"training":return`<svg ${t}><path d="M5 19L19 5M14 5h5v5"/><path d="M7.5 13.5l3 3M4.5 16.5l3 3"/></svg>`;case"arrow":return`<svg ${t}><path d="M12 4l6 8h-4v8h-4v-8H6z" fill="currentColor" stroke="none"/></svg>`;case"chest":return`<svg ${t}><rect x="3.5" y="7" width="17" height="12" rx="2.2" fill="currentColor" opacity="0.2"/><rect x="3.5" y="7" width="17" height="12" rx="2.2"/><path d="M3.5 11.5h17M10.5 11.5v2.5h3v-2.5"/></svg>`;case"download":return`<svg ${t}><path d="M12 4v11M8 11l4 4 4-4M5 19h14"/></svg>`;case"upload":return`<svg ${t}><path d="M12 15V4M8 8l4-4 4 4M5 19h14"/></svg>`;case"fullscreen":return`<svg ${t}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;case"plumSword":case"plum24":case"petalStorm":case"fallingPetals":return`<svg ${t}><path d="M4 20L19 5M14 5h5v5"/><circle cx="16.5" cy="14.5" r="2.2" fill="currentColor" opacity="0.4"/><circle cx="9" cy="8" r="1.8" fill="currentColor" opacity="0.4"/></svg>`;case"arhatStaff":case"shaolinStaff":case"buddhaPalm":case"ironBell":case"staff":return`<svg ${t}><path d="M5 19L19 5" stroke-width="2.5"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="4 3"/></svg>`;case"drunkenStaff":case"fireBomb":case"flame":return`<svg ${t}><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z" fill="currentColor" opacity="0.28"/><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z"/></svg>`;case"taijiSword":case"swordOrbit":case"orbit":return`<svg ${t}><circle cx="12" cy="12" r="8"/><path d="M12 4a4 4 0 0 1 0 8 4 4 0 0 0 0 8"/><circle cx="12" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"flyingDagger":case"chainDart":case"projSpeed":return`<svg ${t}><path d="M4 18l5-5m0 0l9-7-7 9m-2-2l4 4"/></svg>`;case"palmWind":case"fistGale":case"lionRoar":case"heavyBlade":case"area":return`<svg ${t}><path d="M4 12h8M12 6c4 1.5 6 4 6 6s-2 4.5-6 6"/><path d="M15 4c3.5 2 5 4.7 5 8s-1.5 6-5 8" opacity="0.55"/></svg>`;case"guardAura":case"ironShirt":case"armor":return`<svg ${t}><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z" fill="currentColor" opacity="0.2"/><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z"/></svg>`;case"thunderTalisman":case"lightningSlash":case"crit":return`<svg ${t}><path d="M13 2L5 13h6l-1 9 9-12h-6z" fill="currentColor" opacity="0.24"/><path d="M13 2L5 13h6l-1 9 9-12h-6z"/></svg>`;case"frostPalm":return`<svg ${t}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><circle cx="12" cy="12" r="2.4"/></svg>`;case"poisonMist":return`<svg ${t}><circle cx="9" cy="14" r="4" fill="currentColor" opacity="0.22"/><circle cx="15" cy="13" r="4.5" fill="currentColor" opacity="0.22"/><path d="M6 16a3.5 3.5 0 0 1 2-6.5 4.5 4.5 0 0 1 8.5 1A3.2 3.2 0 0 1 18 16.5H6z"/></svg>`;case"afterimage":case"lightStep":case"speed":case"swiftBlade":case"cooldown":return`<svg ${t}><path d="M3 8h10M5 12h13M7 16h11"/><path d="M16 9l4 3-4 3"/></svg>`;case"innerPower":case"might":return`<svg ${t}><circle cx="12" cy="12" r="3.5" fill="currentColor" opacity="0.3"/><circle cx="12" cy="12" r="7.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22"/></svg>`;case"meditation":case"regen":case"longevity":case"hp":case"revival":return`<svg ${t}><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" opacity="0.22"/><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;case"absorb":case"pickup":return`<svg ${t}><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><path d="M5 12a7 7 0 0 1 7-7M19 12a7 7 0 0 1-7 7M8 12a4 4 0 0 1 4-4M16 12a4 4 0 0 1-4 4"/></svg>`;case"chain":case"fate":case"growth":case"startLevel":return`<svg ${t}><path d="M12 3l2.2 4.8L19 9l-3.6 3.5.9 5-4.3-2.4-4.3 2.4.9-5L5 9l4.8-1.2z"/></svg>`;case"greed":return`<svg ${t}><circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;default:return`<svg ${t}><path d="M5 19L18 6M14 5l5 5M6 14l4 4"/></svg>`}}function bn(s,e,t="#e6ecf8"){const i={huashan:`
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
    `},o=i[s]??i.huashan;return`
    <svg viewBox="0 0 220 220" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="halo_${s}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${e}" stop-opacity="0.48"/>
          <stop offset="60%" stop-color="${e}" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="112" r="102" fill="url(#halo_${s})"/>
      <circle cx="110" cy="112" r="82" fill="none" stroke="${t}" stroke-opacity="0.12" stroke-width="1.5"/>
      ${o}
    </svg>
  `}function xn(){return`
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
  `}const yi=new Map;function vn(s,e="hero"){const t=e==="avatar"?"_face":"";return`./assets/portraits/${encodeURIComponent(s)}${t}.webp`}function Me(s,e,t,i,o,a=!1){const n=vn(s,i),d=yi.get(n);let l="u1-portrait-avatar";i==="fullbleed"?l="u1-portrait-fullbleed":i==="hero"&&(l="u1-portrait-hero-box"),a&&(l+=" locked");const p=d==="missing"?"":`<img class="u1-portrait-img ${d==="loaded"?"loaded":""}" data-portrait-src="${r(n)}" alt="${r(o)}" decoding="async" />`;return`
    <div class="${l}" style="--p-color:${r(e)}">
      <div class="u1-portrait-fallback">${bn(s,e,t)}</div>
      ${p}
    </div>
  `}function Oe(s){s.querySelectorAll("img[data-portrait-src]").forEach(t=>{const i=t.dataset.portraitSrc;if(!i)return;const o=yi.get(i);if(o==="missing"){t.remove();return}if(o==="loaded"){t.src=i,t.classList.add("loaded"),t.parentElement?.classList.add("has-photo");return}const a=()=>{yi.set(i,"loaded"),t.isConnected&&(t.classList.add("loaded"),t.parentElement?.classList.add("has-photo"))};t.onload=a,t.onerror=()=>{yi.set(i,"missing"),t.isConnected&&t.remove()},t.src=i,t.complete&&t.naturalWidth>0&&a()})}const yn=["ui.guide.dash","ui.guide.move.pc","ui.guide.autoAttack","ui.guide.ultimate","ui.guide.levelUp","ui.guide.evolution","ui.guide.telegraph","ui.guide.qiCharge","ui.guide.postDash","ui.guide.event.beacon","ui.guide.event.ally","ui.guide.event.plaque","ui.guide.event.ward"],xa=["빠르게 쓸어넘겨 경공으로 회피하고, 절초가 차면 E 키로 펼치시오.","무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","잠시 멈춰 서면 기운이 모여 다음 공격이 한층 강해진다.","경공 회피 직후 이어지는 첫 타격에 강한 일격이 실린다.","동행 없이 독행으로 출진하면 은자·경험·절초 충전 보너스를 얻는다.","동행 문파를 데려가면 절기 60%를 공유하고 3분마다 합격기로 돕는다.","화산파는 빠른 쾌검과 출혈 매화 폭발로 몰려드는 적을 베어 넘긴다.","소림사는 묵직한 봉술과 금종조 방어로 버티기에 능하다.","바닥에 붉은 예고선이 뜨면 곧 강한 공격이 떨어진다. 경공으로 피하시오.","봉화대·사형제·현판·결계석 사건을 지켜 내면 은자와 비급 상자를 얻는다."];function Za(s){const e=new Set,t=[];for(const i of yn){let o=s(i);i==="ui.guide.dash"&&o.includes("경공 단추로")&&(o=xa[0]),o&&o!==i&&!e.has(o)&&(e.add(o),t.push(o))}for(const i of xa)e.has(i)||(e.add(i),t.push(i));return t}function va(s,e){return s>=100?"혈월의 밤이 열린다":e&&s>8&&s<98?e:s<28?"문파를 깨우는 중…":s<58?"강호를 그리는 중…":s<86?"산문과 비급을 불러오는 중…":"혈월 아래 결전을 준비하는 중…"}function kn(){try{const s=new URLSearchParams(window.location.search);if(s.get("splash")==="1"||s.get("splash")==="true")return!0;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen"];for(const t of e)if(s.has(t))return!1;return!0}catch{return!0}}function wn(s,e,t=!1){const i=document.getElementById("boot-loader");if(!kn())return i&&(i.classList.add("boot-hidden"),i.remove()),{setReduceMotion(){},setExternalProgress(){},showError(){},dismiss(){},destroy(){}};let o=!1,a=null,n=!1;try{const m=new URLSearchParams(window.location.search);o=m.get("splash")==="1"||m.get("splash")==="true";const P=m.get("splashPct");if(o&&P!==null&&P!==""){const $e=Number(P);Number.isFinite($e)&&(a=Math.max(0,Math.min(100,$e)))}n=m.get("loaderError")==="1"}catch{}const d=i??document.createElement("div");i||(d.id="boot-loader",d.setAttribute("role","status"),d.setAttribute("aria-live","polite"),d.innerHTML=`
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
    `,document.body.appendChild(d)),d.classList.remove("boot-hidden"),d.classList.toggle("reduce-motion",t);const l=d.querySelector("#boot-fill"),p=d.querySelector("#boot-pct"),u=d.querySelector("#boot-stage"),f=d.querySelector("#boot-slow"),x=d.querySelector("#boot-retry"),k=d.querySelector("#boot-tip"),h=Za(e);let E=Math.floor(Date.now()/3200)%h.length;k&&h[E]&&(k.textContent=h[E]);let y=!1,w=!1,_=!1,C=a!==null?a:12,$=a!==null?a:22,N=va(C),T=null,S=null,H=null,G=null,D=null,b=null;const L=window,A=L.__GUPA_BOOT_START_MS__??Date.now();typeof L.__GUPA_BOOT_SLOW_TIMER__=="number"&&(window.clearTimeout(L.__GUPA_BOOT_SLOW_TIMER__),L.__GUPA_BOOT_SLOW_TIMER__=void 0);const j=()=>{const m=Math.max(0,Math.min(100,C)),P=Math.round(m);l&&(l.style.width=`${m.toFixed(1)}%`),p&&(p.textContent=`${P}%`),u&&!w&&(u.textContent=va(P,N))},X=m=>{w=!0,u&&(u.textContent=m||"불러오기에 실패했습니다. 통신 상태를 확인해 주세요."),f&&f.classList.remove("visible"),x&&x.classList.add("visible")},Z=()=>{y||w||(y=!0,$=100,C=100,N="혈월의 밤이 열린다",j(),T!==null&&(window.cancelAnimationFrame(T),T=null),G!==null&&(window.clearTimeout(G),G=null),D!==null&&(window.clearInterval(D),D=null),S=window.setTimeout(()=>{d.classList.add("boot-fade-out"),H=window.setTimeout(()=>{d.remove()},310)},180))},de=()=>{if(y||w)return;if(a!==null){C=a,j();return}const m=_?100:Math.min(96,Math.max($,C+.08)),P=m-C;if(Math.abs(P)>.05?C+=P*(_?.24:.12):C=m,j(),_&&C>=99.4&&!o){Z();return}T=window.requestAnimationFrame(de)},he=Math.max(50,8e3-(Date.now()-A));G=window.setTimeout(()=>{!y&&!w&&f&&f.classList.add("visible")},he),h.length>1&&k&&(D=window.setInterval(()=>{y||!k.isConnected||(k.classList.add("swapping"),window.setTimeout(()=>{E=(E+1)%h.length,k.textContent=h[E],k.classList.remove("swapping")},210))},3200));const ue=m=>{if(y||a!==null)return;if(m.failed){X();return}const P=20+m.ratio*75;$=Math.max($,P),N=m.label};ue(cn());const I=ln(ue),O=At(()=>{w||(_=!0,a===null&&($=100,o||(b=window.setTimeout(Z,260))))}),xe=m=>{if(y||a!==null)return;const P=m.detail;if(P){if(P.error){X(P.error);return}typeof P.ratio=="number"&&Number.isFinite(P.ratio)&&($=Math.max($,Math.max(0,Math.min(100,P.ratio*100)))),P.stage&&(N=P.stage)}};return window.addEventListener("gupa:load-progress",xe),x?.addEventListener("click",m=>{m.stopPropagation(),w=!1,x.classList.remove("visible"),f&&f.classList.remove("visible"),$=20,C=15,N="다시 불러오는 중…",j(),dn(),T=window.requestAnimationFrame(de)}),j(),n?X():T=window.requestAnimationFrame(de),{setReduceMotion(m){d.classList.toggle("reduce-motion",m)},setExternalProgress(m,P){y||a!==null||($=Math.max($,Math.max(0,Math.min(100,m*100))),P&&(N=P))},showError(m){X(m)},dismiss(){Z()},destroy(){y=!0,I(),O(),window.removeEventListener("gupa:load-progress",xe),T!==null&&window.cancelAnimationFrame(T),S!==null&&window.clearTimeout(S),H!==null&&window.clearTimeout(H),G!==null&&window.clearTimeout(G),D!==null&&window.clearInterval(D),b!==null&&window.clearTimeout(b),d.remove()}}}class Sn{el;t;active=!1;displayedPct=0;targetPct=0;shownAt=0;readyPending=!1;rafId=null;slowTimer=null;fadeTimer=null;maxSafetyTimer=null;fillEl=null;pctEl=null;stageEl=null;slowEl=null;retryBtn=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-chap-loader",this.el.style.display="none",this.el.setAttribute("role","status"),this.el.setAttribute("aria-live","polite")}isActive(){return this.active}show(e){this.clearTimers(),this.active=!0,this.readyPending=!1,this.displayedPct=10,this.targetPct=42,this.shownAt=Date.now();const t=We.find(x=>x.id===e.stageId)??We[0],i=e.data.characters[e.characterId]??oe[e.characterId]??oe.huashan,o=e.companionId?e.data.characters[e.companionId]??oe[e.companionId]??null:null,a=this.t(`ui.stageSelect.diff.${e.difficultyId}`),n=Ue(`${e.stageId}_1`)??Ue(`${e.stageId}_thumb`),d=Za(this.t),l=d[Math.floor(Date.now()/1e3)%d.length]??d[0],p=Me(e.characterId,i.color,i.secondaryColor,"avatar",i.name),u=o&&e.companionId?`<div class="u1-chap-ally-chip" style="--ally-color:${r(o.color)}">
           <span class="u1-chap-ally-avatar">${Me(e.companionId,o.color,o.secondaryColor,"avatar",o.name)}</span>
           <span>동행 · ${r(o.sect)} ${r(o.name)}</span>
         </div>`:'<div class="u1-chap-ally-chip solo"><span>독행 출진</span></div>';this.el.innerHTML=`
      <div class="u1-chap-loader-bg"${n?` style="background-image:url('${r(n)}')"`:""} aria-hidden="true"></div>
      <div class="u1-chap-loader-vignette" aria-hidden="true"></div>
      <div class="u1-chap-loader-center">
        <div class="u1-chap-portrait-ring" style="--sect-color:${r(i.color)}">
          ${p}
        </div>
        <div class="u1-chap-order-pill">제 ${t.order} 장 · ${r(a)}</div>
        <div class="u1-chap-title">${r(t.name)}</div>
        <div class="u1-chap-sect-sub">${r(i.sect)} ${r(i.name)}</div>
        ${u}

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
    `,Oe(this.el),this.fillEl=this.el.querySelector('[data-ref="fill"]'),this.pctEl=this.el.querySelector('[data-ref="pct"]'),this.stageEl=this.el.querySelector('[data-ref="stage"]'),this.slowEl=this.el.querySelector('[data-ref="slow"]'),this.retryBtn=this.el.querySelector('[data-ref="retry"]'),this.retryBtn?.addEventListener("click",()=>{e.onRetry?e.onRetry():window.location.reload()}),this.el.classList.remove("visible","leaving"),this.el.style.display="flex",window.requestAnimationFrame(()=>{this.active&&this.el.classList.add("visible")}),this.slowTimer=window.setTimeout(()=>{this.active&&this.slowEl&&this.slowEl.classList.add("visible")},8e3),this.maxSafetyTimer=window.setTimeout(()=>{this.active&&this.markReady()},12e3);const f=()=>{if(!this.active)return;const k=(this.readyPending?100:Math.min(92,Math.max(this.targetPct,this.displayedPct+.45)))-this.displayedPct;this.displayedPct+=Math.abs(k)>.1?k*(this.readyPending?.28:.14):k;const h=Math.max(0,Math.min(100,Math.round(this.displayedPct)));if(this.fillEl&&(this.fillEl.style.width=`${this.displayedPct.toFixed(1)}%`),this.pctEl&&(this.pctEl.textContent=`${h}%`),this.stageEl&&(h>=100?this.stageEl.textContent="출진 준비 완료":h>=65?this.stageEl.textContent="강호와 적 무리를 배치하는 중…":this.stageEl.textContent="전장으로 향하는 중…"),this.readyPending&&this.displayedPct>=99.2&&Date.now()-this.shownAt>=320){this.fadeOutAndHide();return}this.rafId=window.requestAnimationFrame(f)};this.rafId=window.requestAnimationFrame(f)}markReady(){!this.active||this.readyPending||(this.readyPending=!0,this.targetPct=100)}showError(e){this.active&&(this.stageEl&&(this.stageEl.textContent=e||"전장을 불러오지 못했습니다."),this.slowEl&&this.slowEl.classList.remove("visible"),this.retryBtn&&this.retryBtn.classList.add("visible"))}hideImmediate(){this.clearTimers(),this.active=!1,this.readyPending=!1,this.el.classList.remove("visible","leaving"),this.el.style.display="none",this.el.innerHTML=""}fadeOutAndHide(){this.clearTimers(),this.active=!1,this.fillEl&&(this.fillEl.style.width="100%"),this.pctEl&&(this.pctEl.textContent="100%"),this.stageEl&&(this.stageEl.textContent="출진 준비 완료"),this.el.classList.remove("visible"),this.el.classList.add("leaving"),this.fadeTimer=window.setTimeout(()=>{this.el.style.display="none",this.el.classList.remove("leaving"),this.el.innerHTML=""},310)}clearTimers(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null),this.slowTimer!==null&&(window.clearTimeout(this.slowTimer),this.slowTimer=null),this.fadeTimer!==null&&(window.clearTimeout(this.fadeTimer),this.fadeTimer=null),this.maxSafetyTimer!==null&&(window.clearTimeout(this.maxSafetyTimer),this.maxSafetyTimer=null)}destroy(){this.hideImmediate(),this.el.remove()}}function Ri(s,e){return typeof s!="number"||!Number.isFinite(s)?e:s>1&&s<4?Math.round((s-1)*100):s>0&&s<=1?Math.round(s*100):s>=4?Math.round(s):e}function Ja(s){const e=s??{},t=e.companion&&typeof e.companion=="object"?e.companion:null,i=(e.soloBonus&&typeof e.soloBonus=="object"?e.soloBonus:null)??(e.solo&&typeof e.solo=="object"?e.solo:null)??(t?.soloBonus&&typeof t.soloBonus=="object"?t.soloBonus:null),o=i?.silverPct??i?.goldBonus??i?.silverBonus??i?.greedBonus??i?.goldMult??i?.silverMult,a=i?.xpPct??i?.xpBonus??i?.growthBonus??i?.xpMult??i?.growthMult,n=i?.ultPct??i?.ultChargeBonus??i?.ultBonus??i?.ultChargeMult??i?.ultGaugeMult??i?.ultMult,d=typeof t?.intervalSec=="number"&&t.intervalSec>0?t.intervalSec:180,l=typeof t?.skillScale=="number"&&t.skillScale>0?t.skillScale:.6;return{silverPct:Ri(o,25),xpPct:Ri(a,10),ultPct:Ri(n,15),intervalMin:Math.max(1,Math.round(d/60)),skillScalePct:Math.round(l*100)}}const Mn={huashan:"처치 시 60% 위력 매화 꽃잎 폭발 연쇄",shaolin:"주기적으로 피격 1회 방어와 60% 충격파",gaibang:"은자와 회복 만두 획득량 +12%",wudang:"주기적 60% 태극 감속과 투사체 반사 장판",emei:"65처치마다 60% 체력 회복과 보호막",zhongnan:"진영·합격 중 60% 피해와 방어 강화",qingcheng:"주기적으로 적을 모으는 60% 회오리 장판",diancang:"연속 적중 시 60% 약점 피해 누적",kongtong:"잃은 체력 비례 60% 공격력·공격 속도 상승",kunlun:"경공 경로에 60% 빙결·뇌전 장판 생성"};function Gi(s,e){const t=s.id??"",i=s.sectSkill,o=e.skills[i],a=o?.name||ri[i]||i,n=typeof s.companionDesc=="string"&&s.companionDesc.trim()||Mn[t]||o?.desc||"문파 절기를 60% 위력으로 함께 시전한다";return{skillName:a,desc:n}}function $n(s,e,t,i,o,a,n){const d=li(t.characters),l=d.find(b=>b.id===i)??d[0],p=xt(),u=Ja(t.meta),f=d.filter(b=>b.id!==l.id),x=f.filter(b=>p||ot(e,b.id,b)),k=Math.max(0,f.length-x.length),h=o&&x.some(b=>b.id===o)?x.find(b=>b.id===o)??null:null,E=h?h.color:"#f5b95b",y=Ht(E,.36),w=Ft(E),_=Me(l.id,l.color,l.secondaryColor,"avatar",l.name),C=h?Me(h.id,h.color,h.secondaryColor,"avatar",h.name):`<div class="u1-comp-solo-emblem" aria-hidden="true">${U("ultimate",26)}</div>`;let $=a("ui.companion.noneName"),N=a("ui.companion.noneSub"),T=`
    <div class="u1-solo-perks-grid" aria-label="독행 혜택">
      <div class="u1-solo-perk silver">
        <span class="u1-solo-perk-k">은자</span>
        <strong class="u1-solo-perk-v">+${u.silverPct}%</strong>
      </div>
      <div class="u1-solo-perk xp">
        <span class="u1-solo-perk-k">경험</span>
        <strong class="u1-solo-perk-v">+${u.xpPct}%</strong>
      </div>
      <div class="u1-solo-perk ult">
        <span class="u1-solo-perk-k">절초 충전</span>
        <strong class="u1-solo-perk-v">+${u.ultPct}%</strong>
      </div>
    </div>
  `,S=a("ui.companion.noneDesc");if(h){const b=Gi(h,t),L=t.skills[h.ultimate]?.name||ri[h.ultimate]||"합격기";$=`${h.sect} ${h.name}`,N=`${h.title??""} · 절초 ${L}`,T=`
      <div class="u1-comp-badges">
        <span class="u1-comp-skill-pill">${r(a("ui.companion.sharedSkillLabel"))} (${u.skillScalePct}%) · <strong>${r(b.skillName)}</strong></span>
        <span class="u1-comp-joint-pill">${u.intervalMin}분마다 합격기</span>
      </div>
    `,S=b.desc}const H=h===null,G=[`
      <button
        type="button"
        class="u1-comp-tile u1-comp-tile-solo ${H?"active":""}"
        style="--tile-color:#f5b95b"
        data-companion-id=""
        aria-pressed="${H}"
      >
        <div class="u1-comp-tile-avatar solo">${U("ultimate",20)}</div>
        <div class="u1-comp-tile-sect">${r(a("ui.companion.noneName"))}</div>
        <div class="u1-comp-tile-solo-stats">은자+${u.silverPct}% · 경험+${u.xpPct}%</div>
        <div class="u1-comp-tile-joint solo">절초 충전 +${u.ultPct}%</div>
      </button>
    `,...x.map(b=>{const L=h?.id===b.id,A=Gi(b,t);return`
        <button
          type="button"
          class="u1-comp-tile ${L?"active":""}"
          style="--tile-color:${r(b.color)}"
          data-companion-id="${r(b.id)}"
          aria-pressed="${L}"
        >
          <div class="u1-comp-tile-avatar">
            ${Me(b.id,b.color,b.secondaryColor,"avatar",b.name)}
          </div>
          <div class="u1-comp-tile-sect">${r(b.sect)} ${r(b.name)}</div>
          <div class="u1-comp-tile-skill">절기 · ${r(A.skillName)}</div>
          <div class="u1-comp-tile-joint">${u.intervalMin}분마다 합격기</div>
        </button>
      `})].join(""),D=k>0?`<div class="u1-comp-lock-hint">${U("lock",12)} <span>미해금 ${k}문파 · ${r(a("ui.companion.unlockHint"))}</span></div>`:"";s.innerHTML=`
    <div
      class="u1-screen u1-modern-bg u1-companion-screen"
      style="--sect-color:${r(E)};--sect-glow:${y};--sect-contrast:${w}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${r(a("ui.common.back"))}">
          ${U("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(a("ui.companion.heading"))}</div>
          <div class="u1-topbar-sub">${r(a("ui.companion.sub"))}</div>
        </div>
        <span class="u1-silver-chip" style="color:${r(l.color)}">${r(l.name)}</span>
      </header>

      <div class="u1-comp-body">
        <section class="u1-comp-pair-card ${h?"has-ally":"solo"}">
          <div class="u1-comp-pair-visual">
            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar" style="--ring-color:${r(l.color)}">${_}</div>
              <span class="u1-comp-slot-label">${r(l.sect)} ${r(l.name)}</span>
            </div>

            <div class="u1-comp-pair-link" aria-hidden="true">
              <span class="u1-comp-link-line"></span>
              <span class="u1-comp-link-mark">${h?"동행":"독행"}</span>
              <span class="u1-comp-link-line"></span>
            </div>

            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar ${h?"":"solo-crest"}" style="--ring-color:${r(E)}">${C}</div>
              <span class="u1-comp-slot-label">${r(h?`${h.sect} ${h.name}`:a("ui.companion.noneName"))}</span>
            </div>
          </div>

          <div class="u1-comp-detail">
            <div class="u1-comp-detail-head">
              <div class="u1-comp-detail-title">${r($)}</div>
              <div class="u1-comp-detail-sub">${r(N)}</div>
            </div>
            ${T}
            <p class="u1-comp-detail-desc">${r(S)}</p>
          </div>
        </section>

        <div class="u1-section-label" style="margin:6px 4px 2px">
          ${r(a("ui.companion.listLabel"))} (독행 + ${x.length}/${f.length})
        </div>

        <div class="u1-comp-strip" role="radiogroup" aria-label="${r(a("ui.companion.listLabel"))}">
          ${G}
        </div>

        ${D}
      </div>

      <footer class="u1-char-cta-bar u1-comp-cta-bar">
        <button type="button" class="u1-btn u1-btn-glass u1-char-stage-btn" data-action="stage-pick">
          <span class="u1-char-stage-label">${r(lt(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
          <span class="u1-char-stage-sub">${r(a(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
        </button>
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start">
          ${U("play",18)}
          <span>${r(a("ui.companion.startRun"))}</span>
        </button>
      </footer>
    </div>
  `,Oe(s),s.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),s.querySelector('[data-action="stage-pick"]')?.addEventListener("click",n.onPickStage),s.querySelector('[data-action="start"]')?.addEventListener("click",()=>{n.onStartRun(h?.id??null)}),s.querySelectorAll("[data-companion-id]").forEach(b=>{b.addEventListener("click",()=>{const L=b.dataset.companionId??"";n.onSelectCompanion(L.length>0?L:null)})})}function En(s,e){const t=s.closest("#app");if(!t)return{destroy(){}};t.querySelector(".u1-desktop-frame")?.remove();const i=document.createElement("div");i.className="u1-desktop-frame",i.setAttribute("aria-hidden","true"),i.innerHTML=`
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
        <div class="u1-key-row"><kbd>정지</kbd><span>${r(e("ui.controls.qiChargeLabel"))}</span></div>
        <div class="u1-key-row"><kbd>회피 직후</kbd><span>${r(e("ui.controls.postDashLabel"))}</span></div>
      </div>

      <div class="u1-desktop-tip">
        <div class="u1-desktop-tip-k">${r(e("ui.desktop.tipTitle"))}</div>
        <div class="u1-desktop-tip-v">${r(e("ui.desktop.tipBody"))}</div>
      </div>
    </aside>
  `,t.insertBefore(i,t.firstChild);const o=i.querySelector('[data-ref="blurBg"]'),a=At(()=>{if(!o||!o.isConnected)return;const n=Ue("title")??Ue("ch01_1");n&&(o.style.backgroundImage=`url("${n}")`,o.classList.add("has-art"))});return{destroy(){a(),i.remove()}}}const Tn={"ui.game.titleMain":"구파일방","ui.game.titleSub":"혈월의 밤","ui.game.tagline":"해가 뜰 때까지만 버텨라. 그러면 봉인이 선다.","ui.game.sealText":"혈월","ui.common.back":"뒤로","ui.common.close":"닫기","ui.common.confirm":"확인","ui.common.cancel":"취소","ui.common.max":"최고","ui.common.locked":"잠김","ui.common.silverUnit":"냥","ui.common.countUnit":"회","ui.common.secUnit":"초","ui.common.minUnit":"분","ui.common.levelPrefix":"레벨","ui.common.starSuffix":"성","ui.common.cleared":"수호 완료","ui.common.bestRecord":"최고 기록","ui.title.start":"시작","ui.title.training":"수련장","ui.title.settings":"설정","ui.title.records":"기록","ui.title.tabPlay":"출전","ui.title.unlockedSects":"해금 문파","ui.title.silverOwned":"보유 은자","ui.title.bestTime":"최고 생존","ui.title.canUpgrade":"강화 가능","ui.records.title":"강호 기록","ui.records.tabHistory":"전적","ui.records.tabCodex":"도감","ui.records.tabAchieve":"업적","ui.records.tabDaily":"일일","ui.records.totalRuns":"총 출전","ui.records.totalClears":"수호 성공","ui.records.totalKills":"누적 처치","ui.records.bestSurvival":"최고 생존","ui.records.recentRuns":"최근 전적","ui.records.empty":"아직 기록된 밤이 없다. 첫 산문을 지켜 보시오.","ui.records.emptyTitle":"아직 지켜 낸 밤이 없다","ui.records.emptySub":"첫 산문을 지켜 내면 전적과 최고 기록이 여기에 쌓인다.","ui.records.emptyCta":"첫 출전 하러 가기","ui.records.victory":"수호 성공","ui.records.defeat":"패배","ui.codex.weapons":"무공","ui.codex.passives":"심법","ui.codex.evolutions":"오의","ui.codex.enemies":"적·마두","ui.codex.foundLabel":"발견 {found} / {total}","ui.codex.unknownEnemy":"전투에서 만나면 기록된다","ui.codex.unknownSkill":"레벨업에서 익히면 기록된다","ui.codex.unknownEvo":"6성 무공과 짝 심법 각성 시 기록된다","ui.achieve.progress":"{done} / {total} 달성","ui.achieve.done":"달성","ui.achieve.claimed":"수령 완료","ui.achieve.claimBtn":"보상 받기","ui.daily.heading":"오늘의 일일 도전","ui.daily.seedLabel":"오늘 판 번호","ui.daily.ruleLabel":"오늘의 규칙","ui.daily.startBtn":"오늘의 도전 출전","ui.daily.clearedTag":"오늘 완료","ui.daily.bestToday":"오늘 최고 기록","ui.daily.notTried":"아직 도전 전","ui.daily.titleChip":"일일 도전","ui.pause.evoGuideTitle":"오의 가능 조합","ui.pause.evoReady":"짝 보유","ui.pause.evoAwakened":"각성 완료","ui.pause.evoMissing":"필요: {partner}","ui.result.oneMore":"한 판 더","ui.result.newRecordTime":"최고 생존 신기록!","ui.result.newRecordKills":"최다 처치 신기록!","ui.result.summaryTitle":"이번 판 요약","ui.result.bestSkill":"가장 센 무공","ui.result.maxCombo":"최대 연속 처치","ui.result.damageTaken":"받은 피해","ui.result.unlockProgressTitle":"해금·경지 진행","ui.result.masteryNext":"{cur} → {next}","ui.result.masteryMax":"{cur} (최고 경지)","ui.result.nextSectUnlock":"다음 문파 · {sect}","ui.hud.comboUnit":"연참","ui.hud.bossPhase1Tag":"1단계","ui.hud.bossPhase2Tag":"2단계 · 분노 각성","ui.hud.dailyRuleBadge":"오늘 규칙 · {title}","ui.hud.dashLocked":"금지","ui.hud.ultimateCooldown":"대기","ui.bossIntro.defaultQuote":"붉은 달 아래, 오늘 밤 이 산문은 무너진다.","ui.result.nextStepsTitle":"다음 할 일","ui.result.nextUnlockedLabel":"새로 열림","ui.result.nextTrainReady":"수련 가능","ui.result.nextTrainWait":"다음 수련","ui.result.nextGoalLabel":"다음 목표","ui.result.goTrainingShort":"수련장 ›","ui.tip.dash.short":"경공(Space)으로 짧은 무적 회피!","ui.tip.ultimate.short":"절초(E) 준비 완료! 눌러 필살기 발동","ui.tip.levelUp.short":"카드 1장을 골라 익히시오 · 6성 무공+짝 심법으로 오의 각성","ui.tip.chest.short":"비급 상자 획득! 조건이 맞으면 오의로 각성한다","ui.levelup.evoPartnerBadge":"오의 짝","ui.levelup.evoPartnerLine":"짝 · {weapon}","ui.levelup.evoPartnerLineSimple":"짝 · {weapon}","ui.levelup.passiveSlotWarn":"심법 {used}/6칸 · 오의 짝 미보유: {missing}","ui.levelup.lastPassiveSlot":"마지막 심법 칸!","ui.settings.pwaSection":"화면·앱","ui.settings.fullscreen":"전체 화면","ui.settings.exitFullscreen":"전체 화면 끝","ui.settings.installApp":"홈 화면에 설치","ui.settings.exportSave":"저장 내보내기","ui.settings.importSave":"저장 가져오기","ui.settings.exportDone":"저장 파일을 내려받고 복사했다","ui.settings.importHint":"내보낸 저장 파일을 고르거나 아래에 붙여 넣으시오","ui.settings.importFile":"저장 파일 고르기","ui.settings.importApply":"가져오기 적용","ui.settings.importSuccess":"저장 기록을 불러왔다","ui.settings.importError":"올바른 저장 파일이 아니다","ui.training.shortBy":"{diff}냥 부족","ui.settings.accessSection":"접근성","ui.settings.textScale":"글자 크기","ui.settings.textScale.normal":"보통","ui.settings.textScale.large":"크게","ui.settings.textScale.xlarge":"매우 크게","ui.settings.colorblindRim":"적 테두리 색 (색약 보조)","ui.settings.rim.red":"붉은색","ui.settings.rim.orange":"주황","ui.settings.rim.cyan":"청록","ui.settings.rim.yellow":"노랑","ui.tip.skip":"확인","ui.tip.never":"다시 보지 않기","ui.tip.dash.title":"경공 (Space)","ui.tip.dash.body":"짧게 질주하며 0.25초 무적이 된다. 적에게 둘러싸였을 때 눌러 빠져나가시오.","ui.tip.ultimate.title":"절초 준비 완료 (E)","ui.tip.ultimate.body":"내공이 가득 찼다! 절초 단추를 눌러 문파 필살기로 적을 쓸어 버리시오.","ui.tip.levelUp.title":"무공 선택","ui.tip.levelUp.body":"카드 하나를 눌러 익히시오. 6성 무공과 짝 심법이 모이면 오의로 각성한다. 재추첨·제외는 수련장에서 열린다.","ui.tip.chest.title":"비급 상자","ui.tip.chest.body":"정예를 쓰러뜨려 얻은 상자다. 오의 조건이 맞으면 여기서 오의로 각성한다.","ui.story.skip":"건너뛰기","ui.story.next":"다음","ui.story.tapToNext":"화면을 눌러 넘기기 ›","ui.story.begin":"산문으로 출전","ui.story.replay":"이야기","story.ch01.cut1":"백 년 만에 가장 붉은 달이 화산 위로 떠올랐다.","story.ch01.cut2":"장문인과 장로들이 봉인을 붙잡으려 폐관에 든 사이, 혈천교 무리가 산문으로 밀려온다.","story.ch01.cut3":"매화검을 쥔 제자만 산문 앞에 남았다. 해가 뜰 때까지만 버텨야 한다.","story.ch01.outro":"흑풍도객이 쓰러지자 매화림 너머로 붉은 달이 기울고 첫 새벽빛이 스며들었다.","ui.charSelect.heading":"문파 고르기","ui.charSelect.subheading":"좌우로 넘겨 제자를 고르시오","ui.charSelect.difficulty":"난이도","ui.charSelect.weapon":"무기","ui.charSelect.mastery":"경지","ui.charSelect.startSkill":"시작 무공","ui.charSelect.sectSkill":"문파 절기","ui.charSelect.ultimate":"절초","ui.charSelect.statAttack":"공격력","ui.charSelect.statSurvive":"생존력","ui.charSelect.statMobility":"기동력","ui.charSelect.nextStage":"장 고르기","ui.charSelect.quickPlay":"바로 출전","ui.charSelect.changeStage":"장·난이도","ui.charSelect.lockedBtn":"아직 해금되지 않음","ui.charSelect.unlockDefault":"기본 해금","ui.charSelect.unlockStage":"{stage} 수호 완료 시 해금","ui.charSelect.portraitPlaceholder":"초상 준비 중","ui.stageSelect.heading":"장 고르기","ui.stageSelect.subheading":"붉은 달이 덮친 산문을 향해","ui.stageSelect.mapProgress":"산문 수호 {cleared} / {total}장","ui.mastery.title":"문파 경지","ui.mastery.sub":"삼류에서 현경까지 문파 비전을 깨우시오","ui.mastery.traitsTitle":"경지별 문파 특성","ui.mastery.traitOpen":"열림","ui.mastery.traitLocked":"잠김","ui.result.traitUnlockBanner":"경지 특성 열림 · {name} ({desc})","ui.desktop.menuKeysTitle":"메뉴 조작","ui.desktop.keyNav":"이동 · 선택","ui.desktop.keyConfirm":"확인 · 출전","ui.desktop.keyBack":"뒤로 · 닫기","ui.desktop.keyLevelUp":"레벨업 선택","ui.desktop.keyReroll":"재추첨","ui.desktop.combatKeysTitle":"전투 조작","ui.desktop.keyMove":"이동 (방향키 가능)","ui.desktop.keyDash":"경공 (짧은 무적)","ui.desktop.keyUltimate":"문파 절초","ui.desktop.keyPause":"일시정지","ui.desktop.tipTitle":"오의 각성 비결","ui.desktop.tipBody":"무공 6성과 짝 심법을 모은 뒤 비급 상자를 열면 오의로 각성한다.","ui.stageSelect.difficultyLabel":"난이도","ui.stageSelect.diff.normal":"보통","ui.stageSelect.diff.master":"고수","ui.stageSelect.diff.lethal":"생사","ui.stageSelect.diffDesc.normal":"표준 혈천교 무리 · 은자 ×1.0","ui.stageSelect.diffDesc.master":"강한 적 · 빠른 몰림 · 은자 ×1.4","ui.stageSelect.diffDesc.lethal":"마두 2페이즈 각성 · 은자 ×2.0","ui.stageSelect.bossLabel":"마두","ui.stageSelect.guardianLabel":"산문 제자","ui.stageSelect.durationLabel":"하룻밤","ui.stageSelect.startRun":"밤을 지키러 가기","ui.stageSelect.stageLockedHint":"이전 장을 먼저 지켜 내야 열린다","ui.stageSelect.preparingHint":"준비 중","ui.hud.pause":"일시정지","ui.hud.kills":"처치","ui.hud.silver":"은자","ui.hud.dash":"경공","ui.hud.ultimate":"절초","ui.hud.ultimateReady":"발동","ui.hud.watch.haesi":"해시","ui.hud.watch.jasi":"자시","ui.hud.watch.chuksi":"축시","ui.hud.watch.insi":"인시","ui.hud.watch.myosi":"묘시","ui.hud.bossPhase2":"분노 각성","ui.hud.bossTag":"마두 출현","ui.hud.eventTag":"수호 사건","ui.hud.event.beacon":"봉화대 지키기","ui.hud.event.ally":"사형제 구하기","ui.hud.event.plaque":"현판 되찾기","ui.hud.event.ward":"결계석 세우기","ui.hud.eventSuccess":"수호 성공!","ui.hud.eventFailed":"수호 실패","ui.hud.weaponsLabel":"무공","ui.hud.passivesLabel":"심법","ui.hud.evolutionAwaken":"오의 각성","ui.levelup.title":"무공 수련","ui.levelup.subtitle":"레벨 {level} 도달","ui.levelup.queueMore":"연속 +{count}","ui.levelup.badgeNew":"새 무공","ui.levelup.badgeNewPassive":"새 심법","ui.levelup.badgeUpgrade":"강화","ui.levelup.badgeEvolve":"오의 가능","ui.levelup.badgeAwaken":"오의 각성","ui.levelup.badgeSect":"문파 절기","ui.levelup.evolvePair":"짝 · {partner}","ui.levelup.reroll":"재추첨","ui.levelup.banish":"제외","ui.levelup.banishActiveHint":"제외할 카드를 누르시오","ui.levelup.banishCardBtn":"제외","ui.levelup.selectHint":"카드를 눌러 바로 선택","ui.pause.title":"잠시 숨 고르기","ui.pause.resume":"이어하기","ui.pause.settings":"설정","ui.pause.abandon":"포기하기","ui.pause.abandonConfirm":"정말 포기할까요?","ui.pause.equippedWeapons":"지닌 무공","ui.pause.equippedPassives":"지닌 심법","ui.pause.emptySlot":"비어 있음","ui.pause.statMight":"내공","ui.pause.statCooldown":"재사용 대기","ui.pause.statArea":"범위","ui.pause.statMove":"이동","ui.pause.statCrit":"치명","ui.pause.statArmor":"방어","ui.result.victoryTitle":"동이 텄다","ui.result.victorySub":"붉은 달이 물러나고 산문의 봉인이 섰다","ui.result.defeatTitle":"혈월에 쓰러짐","ui.result.defeatSub":"거둔 은자는 수련장에 남는다","ui.result.survivalTime":"생존 시간","ui.result.kills":"처치 수","ui.result.silver":"획득 은자","ui.result.levelReached":"도달 레벨","ui.result.damageTableTitle":"무공별 피해","ui.result.damageColSkill":"무공","ui.result.damageColTotal":"총 피해","ui.result.damageColShare":"비중","ui.result.retry":"다시 도전","ui.result.goTraining":"수련장","ui.result.goTitle":"타이틀","ui.result.newUnlockBanner":"새 문파 해금: {names}","ui.result.rankUpBanner":"경지 돌파 · {rank}","ui.result.costumeUnlockBanner":"문파 복장 2번 해금","ui.training.heading":"수련장","ui.training.subheading":"은자로 영구 기량을 쌓으시오","ui.training.refund":"초기화","ui.training.refundConfirm":"전액 돌려받을까요?","ui.training.refundDone":"수련 은자를 전액 돌려받았다","ui.training.invested":"투자 은자","ui.training.buy":"수련","ui.training.needSilver":"은자가 부족하다","ui.training.purchased":"{name} 수련 완료","ui.training.levelProgress":"{cur} / {max}단계","ui.settings.title":"환경 설정","ui.settings.soundSection":"소리","ui.settings.mute":"전체 음소거","ui.settings.sfx":"효과음","ui.settings.bgm":"음악","ui.settings.music":"음악","ui.settings.visualSection":"화면과 손맛","ui.settings.quality":"화질","ui.settings.quality.auto":"자동","ui.settings.quality.low":"낮음","ui.settings.quality.medium":"보통","ui.settings.quality.high":"높음","ui.settings.shake":"화면 흔들림","ui.settings.shake.full":"강함","ui.settings.shake.reduced":"줄임","ui.settings.shake.off":"끔","ui.settings.reduceFlash":"번쩍임 줄이기","ui.settings.vibration":"진동","ui.settings.controlSection":"조작","ui.settings.leftHandMode":"왼손 모드","ui.settings.leftHandDesc":"경공·절초 단추를 왼쪽 아래로 옮긴다","ui.settings.dataSection":"저장 기록","ui.settings.resetSave":"저장 초기화","ui.settings.resetConfirm":"정말 모든 기록을 지울까요?","ui.settings.resetDone":"저장 기록을 초기화했다","ui.settings.recoveredToast":"손상된 저장을 감지해 새 기록으로 안전 복구했다","ui.settings.helpSection":"도움말과 정보","ui.settings.openHelp":"도움말","ui.settings.openCredits":"제작 표시","ui.pwa.installHintPrompt":"홈 화면에 추가하면 전체 화면으로 바로 즐길 수 있다","ui.pwa.installHintManual":"브라우저 메뉴에서 '홈 화면에 추가'하면 앱처럼 바로 열린다","ui.pwa.installNow":"설치","ui.pwa.installedToast":"홈 화면에 추가했다","ui.controls.heading":"조작 표","ui.controls.move":"이동","ui.controls.dash":"경공 회피","ui.controls.dashSub":"빠르게 쓸어넘겨 회피(경공) · PC 마우스 끌기·Space / 모바일 화면 쓸기","ui.controls.ultimate":"절초","ui.controls.cards":"카드 선택","ui.controls.pause":"일시정지","ui.controls.qiChargeLabel":"멈춰서 기 모으기","ui.controls.qiChargeDesc":"잠시 멈춰 서면 기운이 모여 다음 공격이 강해진다","ui.controls.postDashLabel":"경공 뒤 일격","ui.controls.postDashDesc":"빠르게 쓸어넘겨 경공 회피 직후 첫 타격이 강해진다","ui.controls.openingBar":"이동 WASD·방향키 · 빠르게 쓸기/Space 경공 · 절초 E · 일시정지 Esc/P","ui.swipeGuide.title":"빠르게 쓸어넘겨 회피(경공)","ui.swipeGuide.subKbd":"PC: 마우스로 빠르게 끌기 또는 Space","ui.swipeGuide.subTouch":"모바일: 화면을 빠르게 쓸어 회피","ui.settings.swipeDash":"쓸어넘겨 경공","ui.settings.swipeDashDesc":"화면이나 마우스를 빠르게 쓸어 경공 회피한다","ui.settings.swipeSens":"쓸어넘기기 민감도","ui.settings.swipeSens.low":"낮음","ui.settings.swipeSens.normal":"보통","ui.settings.swipeSens.high":"높음","ui.auth.heading":"들어가기","ui.auth.sub":"기록을 남기고 혈월의 밤으로 들어서시오","ui.auth.googleBtn":"Google 계정으로 로그인","ui.auth.guestBtn":"게스트로 시작","ui.auth.googleSoon":"준비 중입니다","ui.auth.serverLabel":"TEST 서버","ui.auth.testNotice":"시험 운영 중 — 기록이 초기화될 수 있습니다","ui.settings.accountSection":"계정","ui.settings.accountGuest":"게스트","ui.settings.accountLinkSoon":"연결 준비 중 · 기기 저장 사용 중","ui.settings.accountLinkBtn":"Google 연결","ui.tip.dash.kbd":"마우스 쓸기·Space로 빠르게 회피(경공)","ui.tip.dash.touch":"화면을 빠르게 쓸어 회피(경공)","ui.tip.ultimate.kbd":"E 를 눌러 절초","ui.tip.ultimate.touch":"눌러서 절초 발동","ui.charSelect.nextCompanion":"동행 고르기","ui.companion.heading":"동행 고르기","ui.companion.sub":"독행 보상 강화 또는 동행 절기·합격기 선택","ui.companion.noneName":"독행","ui.companion.noneSub":"홀로 가는 길 · 보상과 성장 강화","ui.companion.noneDesc":"혼자 산문을 지키는 대신 은자·경험·절초 충전이 크게 늘어난다.","ui.companion.soloTileTag":"독행 혜택","ui.companion.sharedSkillLabel":"얻는 절기","ui.companion.jointStrikeBadge":"3분마다 합격기","ui.companion.listLabel":"독행 또는 해금된 동행 문파","ui.companion.unlockHint":"다른 장을 지켜 해금한 문파도 동행으로 부를 수 있다","ui.companion.startRun":"출진","ui.companion.alertTag":"동행 합격","ui.companion.alertJoined":"{name} 합류!","ui.result.modeSolo":"독행","ui.result.modeCompanion":"동행","ui.loading.preparing":"산문의 기운을 불러오는 중...","ui.loading.ready":"혈월의 밤이 열린다","ui.stageSelect.finaleBadge":"최종 결전 · 20분 특별전","ui.ending.epilogueTag":"제11장 결말 · 새벽의 종소리","ui.ending.toCredits":"제작 표시 보기","ui.ending.dawnSeal":"혈월의 밤 완결","ui.ending.viewResult":"전투 결과 보기","ui.credits.openSourceTitle":"오픈소스 도구 및 그래픽 파이프라인","ui.credits.fontsTitle":"글꼴 라이선스","ui.credits.engineTitle":"엔진 및 웹 기술","ui.credits.thanksLine":"구파일방의 밤을 끝까지 지켜 주셔서 감사합니다","ui.help.title":"무림 지침서","ui.help.sub":"조작 · 오의 조합표 · 수호 사건 · 제작 표시","ui.help.tabControls":"조작","ui.help.tabEvolutions":"오의 조합","ui.help.tabEvents":"수호 사건","ui.help.tabCredits":"제작 표시","ui.guide.move.pc":"방향키 또는 WASD 로 이동합니다.","ui.guide.move.mobile":"화면 아무 곳이나 눌러 끌면 이동합니다.","ui.guide.autoAttack":"무공은 자동으로 시전됩니다. 이동과 회피에 집중하십시오.","ui.guide.dash":"빠르게 쓸어넘겨 회피(경공)합니다. PC는 마우스로 빠르게 끌기 또는 Space, 모바일은 화면을 빠르게 씁니다.","ui.guide.qiCharge":"전투 중 잠시 멈춰 서면 기운이 모여 다음 공격 위력이 높아집니다.","ui.guide.postDash":"경공 회피 직후 이어지는 첫 타격에 강한 일격이 실립니다.","ui.guide.ultimate":"게이지가 가득 차면 E 키 또는 절초 단추로 문파 필살기를 발동합니다.","ui.guide.levelUp":"레벨업 시 무공·심법 3장 중 하나를 고릅니다. 숫자키 1·2·3, R 로 재추첨합니다.","ui.guide.evolution":"무공을 6성까지 올리고 짝 심법을 지니면 오의로 각성합니다.","ui.guide.telegraph":"바닥의 붉은 선은 마두의 위험한 공격 예고입니다. 경공으로 피하십시오.","ui.guide.event.beacon":"봉화대가 무너지지 않게 적을 막아내면 은자와 비급 상자를 얻습니다.","ui.guide.event.ally":"빛나는 원 안에 머물러 다친 사형제를 구출하면 함께 싸워 줍니다.","ui.guide.event.plaque":"현판을 훔쳐 달아나는 도적을 쓰러뜨려 되찾으면 은자가 늘어납니다.","ui.guide.event.ward":"결계석 옆에 머물러 세우면 잠시 무적 보호막이 켜집니다.","ui.nickname.heading":"닉네임 정하기","ui.nickname.sub":"강호 순위와 전투 결과에 표시할 닉네임을 정해 주세요","ui.nickname.label":"닉네임","ui.nickname.placeholder":"2~8자 한글·영문·숫자","ui.nickname.randomBtn":"무작위","ui.nickname.ruleHint":"한글·영문·숫자 2~8자 (공백·특수문자 불가)","ui.nickname.confirmStart":"확인하고 시작","ui.nickname.laterHint":"설정 › 계정에서 언제든 닉네임을 바꿀 수 있습니다","ui.nickname.editLabel":"닉네임 변경","ui.nickname.saveBtn":"변경","ui.nickname.savedDone":'닉네임이 "{name}"(으)로 바뀌었습니다',"ui.nickname.invalidFallback":"올바른 닉네임을 입력해 주세요","ui.nickname.duplicateError":"이미 쓰이고 있는 닉네임입니다","ui.ranking.title":"강호 순위","ui.ranking.scopeLocal":"내 기록","ui.ranking.scopeGlobal":"전체 순위","ui.ranking.tabFastest":"장별 최단 돌파","ui.ranking.tabSurvival":"최고 생존 시간","ui.ranking.tabKills":"최다 처치","ui.ranking.tabSect":"문파별","ui.ranking.globalLockedTitle":"TEST 서버 — 계정 연결 뒤 열립니다","ui.ranking.globalLockedDesc":"지금은 이 기기의 내 기록만 집계됩니다. 계정 연결이 열리면 강호 전체 순위에 도전할 수 있습니다.","ui.ranking.viewMyRecords":"내 기록 보기","ui.ranking.emptyLocal":"아직 남긴 전투 기록이 없습니다. 첫 출정을 마쳐 기록을 세워 보십시오.","ui.ranking.emptyClear":"아직 돌파한 장 기록이 없습니다. 밤을 끝까지 버텨 마두를 꺾어 보십시오.","ui.ranking.startRunBtn":"출정하러 가기","ui.ranking.myPinnedLabel":"내 최고 기록","ui.result.personalBestBanner":"내 최고 기록 갱신!","ui.result.localRankLabel":"내 기록 순위","meta.rank.rank1":"삼류","meta.rank.rank2":"이류","meta.rank.rank3":"일류","meta.rank.rank4":"절정","meta.rank.rank5":"초절정","meta.rank.rank6":"화경","meta.rank.rank7":"현경"},Ln={"ui.game.tagline":"subtitle","ui.common.back":"menu.back","ui.common.confirm":"menu.confirm","ui.common.cancel":"menu.cancel","ui.common.locked":"menu.locked","ui.common.starSuffix":"levelUp.starUnit","ui.title.training":"menu.training","ui.title.settings":"menu.settings","ui.title.silverOwned":"training.silverOwned","ui.charSelect.heading":"menu.selectCharacter","ui.charSelect.difficulty":"charSelect.difficulty","ui.charSelect.startSkill":"charSelect.startSkill","ui.charSelect.sectSkill":"charSelect.sectSkill","ui.charSelect.ultimate":"charSelect.ultimate","ui.stageSelect.heading":"menu.selectStage","ui.stageSelect.diff.normal":"difficulty.normal","ui.stageSelect.diff.master":"difficulty.master","ui.stageSelect.diff.lethal":"difficulty.lethal","ui.stageSelect.diffDesc.normal":"difficulty.normalDesc","ui.stageSelect.diffDesc.master":"difficulty.masterDesc","ui.stageSelect.diffDesc.lethal":"difficulty.lethalDesc","ui.hud.kills":"kills","ui.hud.silver":"gold","ui.hud.dash":"dash","ui.hud.ultimate":"ultimate","ui.hud.watch.haesi":"nightStart","ui.hud.watch.jasi":"nightMid","ui.hud.watch.chuksi":"nightLate","ui.hud.watch.insi":"nightPreDawn","ui.hud.watch.myosi":"nightDawn","ui.hud.bossTag":"bossBanner","ui.hud.event.beacon":"beaconTitle","ui.hud.event.ally":"allyTitle","ui.hud.event.plaque":"plaqueTitle","ui.hud.event.ward":"wardTitle","ui.hud.evolutionAwaken":"evolveBanner","ui.levelup.badgeNew":"newBadge","ui.levelup.badgeAwaken":"evolveBanner","ui.levelup.reroll":"levelUp.reroll","ui.levelup.banish":"levelUp.banish","ui.result.survivalTime":"result.surviveTime","ui.result.kills":"result.kills","ui.result.silver":"result.silverEarned","ui.result.levelReached":"result.levelReached","ui.result.damageTableTitle":"result.damageBreakdown","ui.result.retry":"restart","ui.result.goTraining":"result.toTraining","ui.result.goTitle":"result.toMenu","ui.training.heading":"training.title","ui.training.buy":"training.upgrade","ui.training.needSilver":"training.notEnoughSilver","ui.settings.title":"settings.title","ui.settings.sfx":"settings.sfx","ui.settings.bgm":"settings.bgm","ui.settings.shake":"settings.screenShake","ui.settings.reduceFlash":"settings.reduceFlash","ui.settings.vibration":"settings.vibration"};function Cn(s){return(e,t)=>{const i=Ln[e],o=ni(s&&s[e]||s&&i&&s[i]||Tn[e]||e);return t?o.replace(/\{(\w+)\}/g,(a,n)=>{const d=t[n];return d!==void 0?String(d):`{${n}}`}):o}}function _n(s){return s===0?`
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
    `:s===1?`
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
  `}function Bi(s,e){const t=[`ending.cut${e}`,`story.ending.cut${e}`,`ui.ending.cut${e}`];e===1&&t.push("story.ch11.outro");for(const i of t){const o=s(i);if(o&&o!==i)return o}return e===1?"혈천교주가 쓰러지자 하늘을 덮던 붉은 달이 산산이 흩어지고, 구파일방 열 산문 위로 찬란한 아침 해가 떠올랐다.":e===2?"폐관에 들었던 장문인과 장로들이 문을 열고 나와, 밤새 산문을 지켜 낸 젊은 제자들 앞에 깊이 고개를 숙였다.":"백 년의 봉인은 다시 굳건히 섰다. 강호의 아침 바람 속에 매화 향기가 고요히 퍼져 나간다."}function es(s){return`
    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${r(s("ui.credits.openSourceTitle"))}</div>
      <div class="u1-credits-item"><strong>pixelfx</strong><span>도트 검기·불꽃·번개 전투 이펙트 시트 생성 (MIT)</span></div>
      <div class="u1-credits-item"><strong>PixelOE</strong><span>외곽선 보존 도트화 변환 파이프라인 (Apache-2.0)</span></div>
      <div class="u1-credits-item"><strong>sprite-gen</strong><span>문파 제자·적·소품 스프라이트 제작 도구</span></div>
      <div class="u1-credits-item"><strong>2dimg2motion</strong><span>원화 기반 걷기·공격 2D 동작 프레임 생성</span></div>
      <div class="u1-credits-item"><strong>sprite-stacking</strong><span>2D 적층 기반 3D 입체 석등·기둥 표현</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${r(s("ui.credits.fontsTitle"))}</div>
      <div class="u1-credits-item"><strong>Pretendard Variable</strong><span>본문·HUD·표 글꼴 · SIL Open Font License 1.1</span></div>
      <div class="u1-credits-item"><strong>Yeon Sung (연성)</strong><span>붓글씨 타이틀·마두 이름 · SIL Open Font License 1.1</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${r(s("ui.credits.engineTitle"))}</div>
      <div class="u1-credits-item"><strong>Three.js · Vite · TypeScript</strong><span>WebGL2 HD-2D 렌더러 및 빌드 (MIT / Apache-2.0)</span></div>
    </div>
  `}function In(s,e,t,i=!1){const o=[Bi(e,1),Bi(e,2),Bi(e,3)];let a=0,n=i;function d(){if(!n){const l=a===o.length-1,p=o.map((f,x)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${x<a?"done":x===a?"active":""}"></div></div>`).join("");s.innerHTML=`
        <div class="u1-screen u1-story-screen u1-ending-screen">
          <div class="u1-story-stage" data-action="advance">
            <div class="u1-story-kenburns">
              ${_n(a)}
            </div>
            <div class="u1-story-vignette"></div>
          </div>

          <header class="u1-story-top">
            <div class="u1-story-progress">${p}</div>
            <div class="u1-story-top-row">
              <span class="u1-story-chapter-tag">${r(e("ui.ending.epilogueTag"))}</span>
              <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
                ${r(e("ui.story.skip"))}
              </button>
            </div>
          </header>

          <footer class="u1-story-band" data-action="advance">
            <div class="u1-story-band-meta">
              <span class="u1-story-step-num">${a+1} / ${o.length}</span>
              <span class="u1-story-tap-hint">${r(e(l?"ui.ending.toCredits":"ui.story.tapToNext"))}</span>
            </div>
            <p class="u1-story-text">${r(o[a])}</p>
            ${l?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                     <span>${r(e("ui.ending.toCredits"))}</span>
                   </button>`:""}
          </footer>
        </div>
      `;const u=()=>{a<o.length-1?(a+=1,d()):(n=!0,d())};s.querySelector('[data-action="skip"]')?.addEventListener("click",f=>{f.stopPropagation(),n=!0,d()}),s.querySelector('[data-action="next"]')?.addEventListener("click",f=>{f.stopPropagation(),u()}),s.querySelectorAll('[data-action="advance"]').forEach(f=>{f.addEventListener("click",u)});return}s.innerHTML=`
      <div class="u1-screen u1-modern-bg u1-credits-screen">
        <header class="u1-credits-hero">
          <div class="u1-credits-seal">${r(e("ui.ending.dawnSeal"))}</div>
          <h2 class="u1-credits-title">${r(e("ui.game.titleMain"))}</h2>
          <div class="u1-credits-sub">${r(e("ui.game.titleSub"))}</div>
          <p class="u1-credits-lead">${r(e("ui.credits.thanksLine"))}</p>
        </header>

        <div class="u1-scroll-body">
          ${es(e)}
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
    `,s.querySelector('[data-action="result"]')?.addEventListener("click",()=>{t.onGoResult?.()}),s.querySelector('[data-action="title"]')?.addEventListener("click",t.onGoTitle)}d()}const An={plumSword:{bg1:"#e58aa5",bg2:"#6e2340",kind:"weapon",glyph:'<path d="M5 19L18 6M14 5l5 1-1 5M7 14l3 3"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17.5" cy="15.5" r="1.6" fill="#ffd9e6" stroke="none"/>'},arhatStaff:{bg1:"#e09a42",bg2:"#6b3810",kind:"weapon",glyph:'<path d="M5 19L19 5"/><circle cx="12" cy="12" r="8" stroke-dasharray="10 4"/><circle cx="17.5" cy="6.5" r="2" fill="#fff"/>'},drunkStaff:{bg1:"#7ab356",bg2:"#2d4f1d",kind:"weapon",glyph:'<path d="M4 19L13 5"/><path d="M16 9a2.5 2.5 0 0 1 2 4.2 3.2 3.2 0 1 1-4.2 0A2.5 2.5 0 0 1 16 9Z" fill="rgba(255,255,255,0.22)"/>'},taijiSword:{bg1:"#5982ba",bg2:"#1b2f52",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a3.75 3.75 0 0 1 0 7.5 3.75 3.75 0 0 0 0 7.5"/><circle cx="12" cy="8.2" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="15.8" r="1.2" fill="#1b2f52" stroke="#fff"/>'},goldenNeedle:{bg1:"#c59be8",bg2:"#4d2775",kind:"weapon",glyph:'<path d="M4 18L11 11L9 7L20 5"/><path d="M6 20l4-4M14 14l6-6"/><circle cx="19" cy="6" r="1.5" fill="#ffe899" stroke="none"/>'},swordArray:{bg1:"#2fa89c",bg2:"#0f4742",kind:"weapon",glyph:'<ellipse cx="12" cy="18" rx="8" ry="2.8"/><path d="M9 4v13M15 5v12M7 8h4M13 9h4"/>'},azureWindBlade:{bg1:"#4fd1a5",bg2:"#125943",kind:"weapon",glyph:'<path d="M5 15c2-7 10-10 15-7-4 2-6 6-5 11-4-1-8-2-10-4Z" fill="rgba(255,255,255,0.22)"/><path d="M4 9c3-3 8-4 12-3"/>'},sunPiercer:{bg1:"#e8703c",bg2:"#6e230d",kind:"weapon",glyph:'<circle cx="12" cy="12" r="5" fill="rgba(255,255,255,0.18)"/><path d="M3 12h18M17 8l4 4-4 4"/>'},heartBreakerFist:{bg1:"#bd3333",bg2:"#4d0e12",kind:"weapon",glyph:'<path d="M7 13V8a1.5 1.5 0 0 1 3 0v2M10 10V7a1.5 1.5 0 0 1 3 0v3M13 10V8a1.5 1.5 0 0 1 3 0v5c0 4-2.5 6-5.5 6S6 17 6 13Z" fill="rgba(255,255,255,0.2)"/><path d="M17 5l3-1M18 10l3 1"/>'},lightningSlash:{bg1:"#4dbef0",bg2:"#104970",kind:"weapon",glyph:'<path d="M15 3L6 13h5l-2 8 9-10h-5l2-8Z" fill="rgba(255,255,255,0.24)"/>'},fallingPetals:{bg1:"#f082a8",bg2:"#7a1f45",kind:"sect",glyph:'<circle cx="12" cy="7" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="16.8" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="15" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="9" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="7.2" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="12" r="1.8" fill="#fff" stroke="none"/>'},goldenBell:{bg1:"#e6a53e",bg2:"#70410b",kind:"sect",glyph:'<path d="M7 16c0-5 2-9 5-9s5 4 5 9H7Z" fill="rgba(255,255,255,0.24)"/><path d="M5 16h14M10 19h4M12 5v2"/>'},begging:{bg1:"#72b851",bg2:"#274d18",kind:"sect",glyph:'<path d="M7 11c-2 2-2 8 5 8s7-6 5-8l-2-3H9l-2 3Z" fill="rgba(255,255,255,0.22)"/><path d="M9 6l3 2 3-2"/><circle cx="12" cy="14" r="2"/>'},yinYangField:{bg1:"#5b88c9",bg2:"#1a2e52",kind:"sect",glyph:'<ellipse cx="12" cy="14" rx="8.5" ry="5"/><path d="M12 9c2 1.8-2 8.2 0 10M8 5l2 3M16 5l-2 3"/>'},buddhaLight:{bg1:"#c799f0",bg2:"#4f247a",kind:"sect",glyph:'<path d="M12 5c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10Z" fill="rgba(255,255,255,0.28)"/><path d="M12 15c3-2 7-2 8 1-3 2-6 2-8 1-2 1-5 1-8-1 1-3 5-3 8-1Z" fill="rgba(255,255,255,0.18)"/>'},arrayEye:{bg1:"#2db5a7",bg2:"#0c4743",kind:"sect",glyph:'<path d="M3 12c2.5-4.2 5.8-6 9-6s6.5 1.8 9 6c-2.5 4.2-5.8 6-9 6s-6.5-1.8-9-6Z"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},whirlwind:{bg1:"#44cf9e",bg2:"#10543e",kind:"sect",glyph:'<path d="M4 7h15M6 11h12M8 15h8M10 19h4"/>'},weakpointSight:{bg1:"#e36934",bg2:"#6b200a",kind:"sect",glyph:'<circle cx="12" cy="12" r="7"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="2" fill="#fff" stroke="none"/>'},reverseBlood:{bg1:"#b82828",bg2:"#47090d",kind:"sect",glyph:'<path d="M12 19.5s-7-4.4-7-9.3A4.1 4.1 0 0 1 12 7.5a4.1 4.1 0 0 1 7 2.7c0 4.9-7 9.3-7 9.3Z" fill="rgba(255,255,255,0.22)"/><path d="M8 12h2l1.5-2.5L13 14l1.5-2H16"/>'},cloudDragonStep:{bg1:"#54c2f2",bg2:"#13476b",kind:"sect",glyph:'<path d="M5 17c3 0 4-3 7-3h7l-2 4H6"/><path d="M7 10l4-4 2 2 5-3"/>'},flyingDagger:{bg1:"#6fa6eb",bg2:"#1f3b6e",kind:"weapon",glyph:'<path d="M4 20l5-5M9 15l10-10-4 10-6 0Z" fill="rgba(255,255,255,0.28)"/>'},palmWind:{bg1:"#50b8f0",bg2:"#16446e",kind:"weapon",glyph:'<path d="M6 14v-5M9 13V7M12 13V7M15 14V9"/><path d="M6 14c0 3 2.5 5 5.5 5s5-2 5.5-5"/><path d="M18 8c1.6 2 1.6 6 0 8"/>'},guardAura:{bg1:"#49c79b",bg2:"#124d3b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="8" stroke-dasharray="8 3"/><circle cx="12" cy="12" r="4.5" fill="rgba(255,255,255,0.22)"/>'},swordOrbit:{bg1:"#5ec9f2",bg2:"#16456b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7" stroke-dasharray="5 3"/><path d="M12 3v5M19 15l-4-2M5 15l4-2"/>'},thunderTalisman:{bg1:"#e6c235",bg2:"#63490b",kind:"weapon",glyph:'<rect x="7" y="4" width="10" height="16" rx="2" fill="rgba(255,255,255,0.16)"/><path d="M13 7l-3 5h3l-2 5"/>'},fireBomb:{bg1:"#f26538",bg2:"#6e1c0a",kind:"weapon",glyph:'<circle cx="11" cy="14" r="5.5" fill="rgba(255,255,255,0.24)"/><path d="M14.5 9.5c1-2.5 3-3.5 4.5-3.5"/><circle cx="19" cy="6" r="1.4" fill="#ffe680" stroke="none"/>'},chainDart:{bg1:"#8598b8",bg2:"#29354d",kind:"weapon",glyph:'<path d="M5 18c3-1 5-3 6-6s3-5 6-6"/><path d="M15 5l5 1-3 4-2-5Z" fill="#fff"/><circle cx="6" cy="18" r="2"/>'},frostPalm:{bg1:"#47ccf0",bg2:"#114a6b",kind:"weapon",glyph:'<path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11"/><circle cx="12" cy="12" r="2.2" fill="#fff"/>'},poisonMist:{bg1:"#65c445",bg2:"#1f4f14",kind:"weapon",glyph:'<path d="M7 17h10a3.5 3.5 0 0 0 .5-6.9A4.8 4.8 0 0 0 8.2 9 3.6 3.6 0 0 0 7 17Z" fill="rgba(255,255,255,0.22)"/><circle cx="10.5" cy="13" r="1" fill="#fff" stroke="none"/><circle cx="13.5" cy="13" r="1" fill="#fff" stroke="none"/>'},lionRoar:{bg1:"#e8b941",bg2:"#6b450c",kind:"weapon",glyph:'<circle cx="9" cy="12" r="4" fill="rgba(255,255,255,0.24)"/><path d="M15 8.5c2 2 2 5 0 7M18 6c3 3.5 3 8.5 0 12"/>'},fistGale:{bg1:"#f09446",bg2:"#6e320c",kind:"weapon",glyph:'<rect x="4" y="8" width="9" height="8" rx="3" fill="rgba(255,255,255,0.24)"/><path d="M14 9h6M14 12h7M14 15h5"/>'},afterimage:{bg1:"#9b74e8",bg2:"#371d6e",kind:"weapon",glyph:'<circle cx="8" cy="8" r="2.2" opacity="0.55"/><path d="M5 18c0-3 2-5 4-5" opacity="0.55"/><circle cx="14" cy="8" r="2.4" fill="rgba(255,255,255,0.3)"/><path d="M10 19c0-3.5 2.5-5.5 5-5.5s4 2 4 5.5"/>'},innerPower:{bg1:"#d95773",bg2:"#5c172b",kind:"passive",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><circle cx="12" cy="12" r="8" stroke-dasharray="4 3"/>'},lightStep:{bg1:"#42c4b4",bg2:"#104a46",kind:"passive",glyph:'<path d="M19 5C12 6 7 11 5 19c5-2 10-5 14-14Z" fill="rgba(255,255,255,0.26)"/><path d="M5 19l8-8"/>'},ironShirt:{bg1:"#7d98bd",bg2:"#24354f",kind:"passive",glyph:'<path d="M12 4l7 3v5c0 4.5-3 7.2-7 8.5C8 19.2 5 16.5 5 12V7l7-3Z" fill="rgba(255,255,255,0.22)"/><path d="M12 7v10"/>'},meditation:{bg1:"#3ec77e",bg2:"#0f4d2e",kind:"passive",glyph:'<circle cx="12" cy="7" r="2.2" fill="#fff"/><path d="M6 18c2-2 4-3 6-3s4 1 6 3M8 14c1-2 2.5-3 4-3s3 1 4 3"/>'},absorb:{bg1:"#8e63e8",bg2:"#33196b",kind:"passive",glyph:'<path d="M12 12m-7 0a7 7 0 1 0 14 0a5 5 0 1 0-10 0a3 3 0 1 0 6 0"/>'},swiftBlade:{bg1:"#4fa8f0",bg2:"#153d6e",kind:"passive",glyph:'<path d="M5 18L17 6M7 10L15 18M4 7h5M15 17h5"/>'},heavyBlade:{bg1:"#de8c3e",bg2:"#63340c",kind:"passive",glyph:'<path d="M12 4v16M5 12h14M8 7l4-3 4 3M8 17l4 3 4-3"/>'},chain:{bg1:"#e6ae3c",bg2:"#63430c",kind:"passive",glyph:'<path d="M4 12h16M13 6l6 6-6 6M9 7l5 5-5 5"/>'},longevity:{bg1:"#38bd80",bg2:"#0e4a31",kind:"passive",glyph:'<path d="M8 5h8M8 19h8M9 5c0 4 3 5 3 7s-3 3-3 7M15 5c0 4-3 5-3 7s3 3 3 7"/>'},fate:{bg1:"#b882f0",bg2:"#461e73",kind:"passive",glyph:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z" fill="rgba(255,255,255,0.28)"/>'},plum24:{bg1:"#ff6fa5",bg2:"#7a1743",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" stroke-dasharray="4 2"/><path d="M5 19L19 5M5 5l14 14"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},dharma18:{bg1:"#ffc642",bg2:"#7a3f06",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M6 18L18 6"/>'},drunk8:{bg1:"#ff8a33",bg2:"#6b2508",kind:"evolution",glyph:'<path d="M12 4c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9Z" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="14" r="2.2" fill="#ffe880" stroke="none"/>'},taijiComet:{bg1:"#69a6ff",bg2:"#1a366b",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 7a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 0 0 5"/><path d="M12 2v3M21 12h-3M12 22v-3M3 12h3M18.5 5.5l-2 2M5.5 18.5l2-2"/>'},thousandNeedles:{bg1:"#d99eff",bg2:"#551e85",kind:"evolution",glyph:'<path d="M12 19L5 6M12 19L9 4M12 19l3-15M12 19l7-13M12 19l8-7M12 19L4 12"/>'},bigDipperArray:{bg1:"#3ae3d2",bg2:"#0b4f4d",kind:"evolution",glyph:'<path d="M4 10l4-2 4 2 3 4 4-1 1 4-4 1-1-4"/><circle cx="4" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="8" cy="8" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="15" cy="14" r="1.2" fill="#fff" stroke="none"/><circle cx="19" cy="13" r="1.2" fill="#fff" stroke="none"/><circle cx="20" cy="17" r="1.2" fill="#fff" stroke="none"/>'},greatTyphoon:{bg1:"#42f0be",bg2:"#0d5945",kind:"evolution",glyph:'<path d="M12 4c5 0 8 3 8 7s-4 7-9 7c-4 0-7-2.5-7-6 0-3 2.5-5 6-5 2.5 0 4.5 1.5 4.5 3.5"/>'},nineSunsPierce:{bg1:"#ff7e38",bg2:"#731e08",kind:"evolution",glyph:'<circle cx="12" cy="12" r="4.5" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},sevenInjuriesShatter:{bg1:"#ff3b3b",bg2:"#5e0a0e",kind:"evolution",glyph:'<path d="M12 3l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2 2-5Z" fill="rgba(255,255,255,0.24)"/>'},thunderDragon:{bg1:"#5cd8ff",bg2:"#0e4975",kind:"evolution",glyph:'<path d="M4 16l5-6 3 3 7-8-2 7 3 2-7 6-2-4-7 0Z" fill="rgba(255,255,255,0.26)"/>'},thousandDaggers:{bg1:"#a8ccf5",bg2:"#244573",kind:"evolution",glyph:'<path d="M12 19L5 5M12 19L12 3M12 19l7-14M12 19l9-8M12 19L3 11"/>'},thunderPalm:{bg1:"#4db8ff",bg2:"#113f73",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" fill="rgba(255,255,255,0.16)"/><path d="M13 5l-4 7h4l-2 7 5-8h-4l1-6Z" fill="#fff"/>'},diamondBody:{bg1:"#ffda59",bg2:"#754b08",kind:"evolution",glyph:'<path d="M12 3l8 6-8 12L4 9l8-6Z" fill="rgba(255,255,255,0.28)"/><path d="M4 9h16M12 3v18"/>'},flyingSwordTenK:{bg1:"#54e8ff",bg2:"#114d6e",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19"/>'},nineHeavenThunder:{bg1:"#ffe647",bg2:"#6e5008",kind:"evolution",glyph:'<path d="M9 3L5 12h4l-2 9M17 4l-4 8h4l-2 8"/>'},karmaFire:{bg1:"#ff4921",bg2:"#691206",kind:"evolution",glyph:'<path d="M12 3c4 4 7 7 7 11a7 7 0 0 1-14 0c0-4 3-7 7-11Z" fill="rgba(255,255,255,0.22)"/><path d="M12 9c2 2 3 4 3 6a3 3 0 0 1-6 0c0-2 1-4 3-6Z" fill="#fff"/>'},skyNet:{bg1:"#a6c0e8",bg2:"#233859",kind:"evolution",glyph:'<path d="M4 4l16 16M20 4L4 20M12 3v18M3 12h18"/><circle cx="12" cy="12" r="6" fill="none"/>'},glacierPalm:{bg1:"#70eeff",bg2:"#0f4c6e",kind:"evolution",glyph:'<path d="M12 3l3 6 6-1-4 5 3 6-6-2-2 4-2-4-6 2 3-6-4-5 6 1 3-6Z" fill="rgba(255,255,255,0.26)"/>'},miasmaCloud:{bg1:"#4fd936",bg2:"#174f0e",kind:"evolution",glyph:'<circle cx="9" cy="13" r="4.5" fill="rgba(255,255,255,0.24)"/><circle cx="15" cy="12" r="5" fill="rgba(255,255,255,0.24)"/><circle cx="12" cy="8.5" r="4" fill="rgba(255,255,255,0.28)"/><path d="M9 17v3M15 17v2"/>'},heavenDragonRoar:{bg1:"#ffe059",bg2:"#704908",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="5 2"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2" fill="#fff"/>'},hundredStepFist:{bg1:"#ff8526",bg2:"#6e2806",kind:"evolution",glyph:'<path d="M3 7h15l-3-3M3 12h18l-3-3M3 17h15l-3 3"/>'},splitShadow:{bg1:"#c48cff",bg2:"#421975",kind:"evolution",glyph:'<path d="M12 3v18M4 12h16M6 6l12 12M18 6L6 18"/><circle cx="12" cy="12" r="3" fill="#fff"/>'},petalStorm:{bg1:"#ff6ba8",bg2:"#6b0f37",kind:"ultimate",glyph:'<path d="M4 18c5-2 11-8 16-14"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17" cy="15" r="2.2" fill="#fff" stroke="none"/><circle cx="14" cy="7" r="1.6" fill="#ffd6e8" stroke="none"/><circle cx="7" cy="14" r="1.6" fill="#ffd6e8" stroke="none"/>'},goldenPalm:{bg1:"#ffcc33",bg2:"#6e3a06",kind:"ultimate",glyph:'<path d="M8 12V6M11 11V4.5M14 11V5.5M17 13V8M6 12c0 5 3 8 6.5 8s6-3 6-7.5" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="15" r="2" fill="#fff" stroke="none"/>'},dragonRoarPalm:{bg1:"#ff962e",bg2:"#5e2908",kind:"ultimate",glyph:'<path d="M4 16c3-6 7-8 12-8l4-3-1 6c-3 4-8 6-15 5Z" fill="rgba(255,255,255,0.28)"/><path d="M6 19h12"/>'},wujiVortex:{bg1:"#8abfff",bg2:"#162d5e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c4.5 2 4.5 6.5 0 8.5s-4.5 6.5 0 8.5"/><circle cx="12" cy="8" r="1.5" fill="#fff" stroke="none"/><circle cx="12" cy="16" r="1.5" fill="#fff" stroke="none"/>'},buddhaRadiance:{bg1:"#e0b5ff",bg2:"#4d1b78",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},myriadSwords:{bg1:"#35ebda",bg2:"#094a48",kind:"ultimate",glyph:'<path d="M6 4v12M10 3v15M14 3v15M18 4v12M4 15l8 5 8-5"/>'},windThunderRing:{bg1:"#52f5c4",bg2:"#0c4f3e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8"/><path d="M13 6l-4 6h4l-2 6"/>'},settingSunBeam:{bg1:"#ff6e30",bg2:"#6b1606",kind:"ultimate",glyph:'<circle cx="12" cy="8" r="4.5" fill="rgba(255,255,255,0.28)"/><path d="M4 16h16M7 19h10M12 12v8"/>'},bloodFrenzy:{bg1:"#ff2e2e",bg2:"#54060a",kind:"ultimate",glyph:'<path d="M12 3c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-6 3-8 0 2 1.5 3 2.5 2C11.5 5 11.5 4 12 3Z" fill="rgba(255,255,255,0.3)"/>'},eightDragonFlash:{bg1:"#6ee0ff",bg2:"#0d446e",kind:"ultimate",glyph:'<path d="M4 6l8 3-5 4 10 2-6 5 9-1M16 4l4 4"/>'}},Dn={bg1:"#6e8cff",bg2:"#1f2d59",kind:"weapon",glyph:'<path d="M12 4l2.4 5.6L20 12l-5.6 2.4L12 20l-2.4-5.6L4 12l5.6-2.4L12 4Z" fill="rgba(255,255,255,0.26)"/>'};function Rn(s,e=24){const t=An[s]??Dn,i=`sg_${s.replace(/[^a-zA-Z0-9]/g,"")}_${e}`,o=t.kind==="evolution"||t.kind==="ultimate",a=t.kind==="ultimate"?"#ff8578":t.kind==="evolution"?"#ffd978":"rgba(255,255,255,0.28)";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="${i}" cx="32%" cy="24%" r="82%">
        <stop offset="0%" stop-color="${t.bg1}"/>
        <stop offset="100%" stop-color="${t.bg2}"/>
      </radialGradient>
    </defs>
    <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="6.2" fill="url(#${i})" stroke="${a}" stroke-width="${o?1.5:1}"/>
    <g stroke="#ffffff" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
      ${t.glyph}
    </g>
  </svg>`}function rt(s,e=24){const t=Xa(s),i=t?`<img class="u1-skill-icon-img" data-skill-icon-src="${r(t)}" alt="" decoding="async" />`:"";return`
    <span class="u1-skill-icon-slot" data-skill-icon-id="${r(s)}" style="width:${e}px;height:${e}px">
      <span class="u1-skill-icon-svg">${Rn(s,e)}</span>
      ${i}
    </span>
  `}function Bn(s,e){let t=s.querySelector("img.u1-skill-icon-img");t||(t=document.createElement("img"),t.className="u1-skill-icon-img",t.alt="",t.decoding="async",s.appendChild(t)),t.dataset.boundSrc!==e&&(t.dataset.boundSrc=e,t.onload=()=>{t.classList.add("loaded"),s.classList.add("has-real-icon")},t.onerror=()=>{t.remove(),s.classList.remove("has-real-icon")},t.src=e)}function _t(s){const e=()=>{if(!s.isConnected)return;s.querySelectorAll("[data-skill-icon-id]").forEach(i=>{const o=i.dataset.skillIconId;if(!o)return;const a=Xa(o);a&&Bn(i,a)})};e(),At(e)}class Nn{el;t;onClose;openState=!1;activeTab="controls";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="44",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,i="controls"){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeTab=i,this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}renderControlsTab(){const e=this.t;return`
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
    `}renderEvolutionsTab(){if(!this.lastData||!this.lastSave)return"";const e=this.lastData.skills,t=new Set(this.lastSave.discoveredEvolutions??[]),i=[];for(const[o,a]of Object.entries(e)){if(a.kind!=="weapon"||!a.evolve?.needs||!a.evolve?.into)continue;const n=e[a.evolve.needs],d=e[a.evolve.into];i.push({wId:o,wName:a.name,wIcon:a.icon||o,pName:n?.name??a.evolve.needs,pIcon:n?.icon||a.evolve.needs,eId:a.evolve.into,eName:d?.name??a.evolve.into,eIcon:d?.icon||a.evolve.into,awakened:t.has(a.evolve.into)})}return`
      <div class="u1-help-intro">${r(this.t("ui.guide.evolution"))}</div>
      <div class="u1-evo-chart-list">
        ${i.map(o=>`
              <div class="u1-evo-chart-row ${o.awakened?"awakened":""}">
                <div class="u1-evo-pair-side">
                  ${rt(o.wIcon,24)}
                  <span>${r(o.wName)}</span>
                  <em class="u1-evo-op">+</em>
                  ${rt(o.pIcon,24)}
                  <span>${r(o.pName)}</span>
                </div>
                <div class="u1-evo-result-side">
                  <em class="u1-evo-arrow">→</em>
                  ${rt(o.eIcon,26)}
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
                  <span class="u1-help-ev-ico">${U(i.ico,16)}</span>
                  <strong class="u1-help-card-title">${r(e(i.titleKey))}</strong>
                  <span class="u1-path-pill cleared" style="margin-left:auto">${r(i.reward)}</span>
                </div>
                <p class="u1-help-card-body">${r(e(i.descKey))}</p>
              </div>
            `).join("")}
      </div>
    `}render(){const e=this.t,t=[{id:"controls",label:e("ui.help.tabControls")},{id:"evolutions",label:e("ui.help.tabEvolutions")},{id:"events",label:e("ui.help.tabEvents")},{id:"credits",label:e("ui.help.tabCredits")}],i=this.activeTab==="controls"?this.renderControlsTab():this.activeTab==="evolutions"?this.renderEvolutionsTab():this.activeTab==="events"?this.renderEventsTab():es(e);this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">${r(e("ui.help.title"))}</div>
            <div class="u1-sheet-sub">${r(e("ui.help.sub"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(e("ui.common.close"))}">
            ${U("close",18)}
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
    `,_t(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(o=>{o.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-help-tab]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.helpTab;a&&a!==this.activeTab&&(this.activeTab=a,this.render())})})}}const Vi=20.5,ya=2*Math.PI*Vi,Ki=35,Wt=2*Math.PI*Ki,Wi=9.5,ka=2*Math.PI*Wi,gi=4,wa=3,Pn=10,Tt=64,zn={noDash:"경공 금지",no_dash:"경공 금지",threeWeapons:"무공 3칸 제한",three_weapons:"무공 3칸 제한",glassCannon:"배수의 진",glass_cannon:"배수의 진",eliteSwarm:"정예 강습",elite_hunt:"정예 강습",ironNight:"혈월 폭주",blood_moon_surge:"혈월 폭주",no_ult:"절초 봉인"};function Sa(){try{const s=new URLSearchParams(window.location.search).get("rule");return s?s.trim():null}catch{return null}}function Fn(s){const e=Hi.find(t=>t.id===s);return e?e.title:zn[s]??s}class Hn{el;t;callbacks;nightEdgeEl;lowHpEdgeEl;xpFillEl;lvTagEl;moonIconEl;clockDigitsEl;milestoneEls;dailyRuleBadgeEl;killsValEl;silverValEl;comboWrapEl;comboNumEl;weaponRowEl;passiveRowEl;feetHpEl;feetHpFillEl;feetShieldEl;perfEl;bossBannerEl;bossNameEl;bossPhaseEl;bossHpNumEl;bossFillEl;eventBannerEl;eventIcoEl;eventRingEl;eventTitleEl;eventTimeEl;eventFillEl;eventDirWrapEl;eventDirArrowEl;eventDirDistEl;edgeIndicators=[];dashBtnEl;dashRingEl;dashCdEl;dashChargeEl;ultBtnEl;ultRingEl;ultSubEl;openingCtrlBarEl;swipeGuideEl;companionAlertEl;openingCtrlTimer=null;swipeGuideTimer=null;companionAlertTimer=null;lastWeaponSig="";lastPassiveSig="";lastIsDawn=!1;lastEventType="";lastBossIdShown="";bossVisible=!1;eventVisible=!1;perfVisible=!1;lastKills=0;lastKillAtSec=-99;killRingTimes=new Float64Array(Tt);killRingDeltas=new Int32Array(Tt);killRingHead=0;killRingCount=0;maxCombo=0;lastHp=null;damageTaken=0;activeDailyRuleId=null;activeDailyRuleTitle="";constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-hud",this.buildDom()}setDailyRule(e){this.activeDailyRuleId=e?.id??null,this.activeDailyRuleTitle=e?.title??"",this.activeDailyRuleTitle?(this.dailyRuleBadgeEl.textContent=this.t("ui.hud.dailyRuleBadge",{title:this.activeDailyRuleTitle}),this.dailyRuleBadgeEl.style.display="inline-flex"):(this.dailyRuleBadgeEl.style.display="none",this.dailyRuleBadgeEl.textContent="")}hasTopBanner(){return this.bossVisible||this.eventVisible}hasPerfChip(){return this.perfVisible}getRunTelemetry(){return{maxCombo:this.maxCombo,damageTaken:Math.round(this.damageTaken)}}resetRunTracking(){this.lastBossIdShown="",this.lastWeaponSig="",this.lastPassiveSig="",this.bossVisible=!1,this.eventVisible=!1,this.perfVisible=!1,this.lastKills=0,this.lastKillAtSec=-99,this.killRingHead=0,this.killRingCount=0,this.maxCombo=0,this.lastHp=null,this.damageTaken=0,this.bossBannerEl.style.display="none",this.eventBannerEl.style.display="none",this.comboWrapEl.style.display="none",this.feetHpEl?.classList.remove("low-hp-pulse"),this.ultBtnEl.classList.remove("first-ready-pulse"),this.hideOpeningControlBar(),this.hideSwipeDashGuide(),this.hideCompanionAlert();for(const e of this.edgeIndicators)e.root.style.display="none"}setFirstUltHighlight(e){this.ultBtnEl.classList.toggle("first-ready-pulse",e)}showOpeningControlBar(e=3e3){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl.textContent=this.t("ui.controls.openingBar"),this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlBarEl.style.display="inline-flex",this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.classList.add("fading"),this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlTimer=null},260)},Math.max(400,e-260))}hideOpeningControlBar(){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl&&(this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"))}showSwipeDashGuide(e,t=3e3){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null);const i=this.t("ui.swipeGuide.title"),o=e?this.t("ui.swipeGuide.subKbd"):this.t("ui.swipeGuide.subTouch");this.swipeGuideEl.innerHTML=`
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
        <div class="u1-swipe-guide-sub">${r(o)}</div>
      </div>
    `,this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.style.display="flex",this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.classList.add("fading"),this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="",this.swipeGuideTimer=null},260)},Math.max(500,t-260))}hideSwipeDashGuide(){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null),this.swipeGuideEl&&(this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="")}showCompanionAlert(e,t,i,o,a,n,d=3400){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null);const l=Me(e,o,a,"avatar",i);this.companionAlertEl.style.setProperty("--ally-color",o),this.companionAlertEl.innerHTML=`
      <div class="u1-comp-alert-avatar">${l}</div>
      <div class="u1-comp-alert-copy">
        <div class="u1-comp-alert-tag">${r(this.t("ui.companion.alertTag"))}</div>
        <div class="u1-comp-alert-name">${r(t)} ${r(i)}</div>
        <div class="u1-comp-alert-skill">${r(n)}</div>
      </div>
    `,Oe(this.companionAlertEl),this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.style.display="flex",this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.classList.add("leaving"),this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="",this.companionAlertTimer=null},240)},Math.max(800,d-240))}hideCompanionAlert(){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null),this.companionAlertEl&&(this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="")}buildDom(){const e=this.t,t=Array.from({length:gi},(o,a)=>`
      <div class="u1-edge-ind" data-edge-idx="${a}" style="display:none" aria-hidden="true">
        <span class="u1-edge-ind-arrow" data-edge-arrow>${U("arrow",12)}</span>
        <span class="u1-edge-ind-ico" data-edge-ico>${U("skull",13)}</span>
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
              ${U("pause",18)}
            </button>
          </div>

          <div class="u1-hud-clock-float" aria-label="밤 시계">
            <div class="u1-hud-clock-main">
              <span class="u1-clock-moon-icon" data-ref="moonIcon">${U("moon",18)}</span>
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
              ${U("skull",14)}
              <span data-ref="kills">0</span>
            </div>
            <div class="u1-float-stat silver" title="${r(e("ui.hud.silver"))}">
              ${U("silver",14)}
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
              <circle class="u1-event-ring-bg" cx="12" cy="12" r="${Wi}"/>
              <circle class="u1-event-ring-fg" data-ref="eventRing" cx="12" cy="12" r="${Wi}"
                stroke-dasharray="${ka.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-event-ico" data-ref="eventIco">${U("beacon",11)}</div>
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
            <span data-ref="eventDirArrow" style="display:inline-flex">${U("arrow",12)}</span>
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
              <circle class="u1-ring-track" cx="24" cy="24" r="${Vi}"/>
              <circle class="u1-ring-progress" data-ref="dashRing" cx="24" cy="24" r="${Vi}"
                stroke-dasharray="${ya.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-orb-inner">
              ${U("dash",16)}
              <span class="u1-orb-label u1-dash-compact-label">${r(e("ui.hud.dash"))}</span>
            </div>
            <div class="u1-orb-cd-mask" data-ref="dashCd" style="display:none"></div>
            <span class="u1-charge-pip" data-ref="dashCharge" style="display:none">1</span>
            <kbd class="u1-key-cap u1-orb-keycap dash-compact" aria-hidden="true">Space</kbd>
          </button>

          <button type="button" class="u1-glass-orb-btn u1-ult-btn" data-action="ultimate" aria-label="${r(e("ui.hud.ultimate"))}">
            <svg class="u1-ring-svg" viewBox="0 0 78 78" aria-hidden="true">
              <circle class="u1-ring-track" cx="39" cy="39" r="${Ki}"/>
              <circle class="u1-ring-progress" data-ref="ultRing" cx="39" cy="39" r="${Ki}"
                stroke-dasharray="${Wt.toFixed(1)}" stroke-dashoffset="${Wt.toFixed(1)}"/>
            </svg>
            <div class="u1-orb-inner">
              ${U("ultimate",24)}
              <span class="u1-orb-label">${r(e("ui.hud.ultimate"))}</span>
              <span class="u1-orb-sub" data-ref="ultSub">0%</span>
            </div>
            <kbd class="u1-key-cap u1-orb-keycap ult" aria-hidden="true">E</kbd>
          </button>
        </div>
      </div>
    `,this.nightEdgeEl=this.el.querySelector('[data-ref="nightEdge"]'),this.lowHpEdgeEl=this.el.querySelector('[data-ref="lowHpEdge"]'),this.xpFillEl=this.el.querySelector('[data-ref="xpFill"]'),this.lvTagEl=this.el.querySelector('[data-ref="lvTag"]'),this.moonIconEl=this.el.querySelector('[data-ref="moonIcon"]'),this.clockDigitsEl=this.el.querySelector('[data-ref="clockDigits"]'),this.milestoneEls=this.el.querySelectorAll(".u1-clock-milestone"),this.dailyRuleBadgeEl=this.el.querySelector('[data-ref="dailyRuleBadge"]'),this.killsValEl=this.el.querySelector('[data-ref="kills"]'),this.silverValEl=this.el.querySelector('[data-ref="silver"]'),this.comboWrapEl=this.el.querySelector('[data-ref="comboWrap"]'),this.comboNumEl=this.el.querySelector('[data-ref="comboNum"]'),this.weaponRowEl=this.el.querySelector('[data-ref="weapons"]'),this.passiveRowEl=this.el.querySelector('[data-ref="passives"]'),this.feetHpEl=this.el.querySelector(".u1-feet-hp"),this.feetHpFillEl=this.el.querySelector('[data-ref="feetHpFill"]'),this.feetShieldEl=this.el.querySelector('[data-ref="feetShield"]'),this.perfEl=this.el.querySelector('[data-ref="perf"]'),this.bossBannerEl=this.el.querySelector('[data-ref="bossBanner"]'),this.bossNameEl=this.el.querySelector('[data-ref="bossName"]'),this.bossPhaseEl=this.el.querySelector('[data-ref="bossPhase"]'),this.bossHpNumEl=this.el.querySelector('[data-ref="bossHpNum"]'),this.bossFillEl=this.el.querySelector('[data-ref="bossFill"]'),this.eventBannerEl=this.el.querySelector('[data-ref="eventBanner"]'),this.eventIcoEl=this.el.querySelector('[data-ref="eventIco"]'),this.eventRingEl=this.el.querySelector('[data-ref="eventRing"]'),this.eventTitleEl=this.el.querySelector('[data-ref="eventTitle"]'),this.eventTimeEl=this.el.querySelector('[data-ref="eventTime"]'),this.eventFillEl=this.el.querySelector('[data-ref="eventFill"]'),this.eventDirWrapEl=this.el.querySelector('[data-ref="eventDirWrap"]'),this.eventDirArrowEl=this.el.querySelector('[data-ref="eventDirArrow"]'),this.eventDirDistEl=this.el.querySelector('[data-ref="eventDirDist"]'),this.edgeIndicators=Array.from(this.el.querySelectorAll("[data-edge-idx]")).map(o=>({root:o,arrow:o.querySelector("[data-edge-arrow]"),ico:o.querySelector("[data-edge-ico]"),dist:o.querySelector("[data-edge-dist]"),lastKind:"elite"})),this.dashBtnEl=this.el.querySelector('[data-action="dash"]'),this.dashRingEl=this.el.querySelector('[data-ref="dashRing"]'),this.dashCdEl=this.el.querySelector('[data-ref="dashCd"]'),this.dashChargeEl=this.el.querySelector('[data-ref="dashCharge"]'),this.ultBtnEl=this.el.querySelector('[data-action="ultimate"]'),this.ultRingEl=this.el.querySelector('[data-ref="ultRing"]'),this.ultSubEl=this.el.querySelector('[data-ref="ultSub"]'),this.openingCtrlBarEl=this.el.querySelector('[data-ref="openingCtrlBar"]'),this.swipeGuideEl=this.el.querySelector('[data-ref="swipeGuide"]'),this.companionAlertEl=this.el.querySelector('[data-ref="companionAlert"]'),this.el.querySelector('[data-action="pause"]').addEventListener("click",()=>this.callbacks.onPause()),this.dashBtnEl.addEventListener("click",()=>this.callbacks.onDash()),this.ultBtnEl.addEventListener("click",()=>this.callbacks.onUltimate())}setLeftHandMode(e){this.el.classList.toggle("left-hand",e)}update(e){const t=Math.max(1,e.stageDurationSec||720),i=Math.max(0,Math.min(1,e.elapsedSec/t)),o=Math.max(0,Math.min(100,e.xp/Math.max(1,e.xpToNext)*100));this.xpFillEl.style.width=`${o.toFixed(1)}%`,this.lvTagEl.textContent=`${this.t("ui.common.levelPrefix")} ${Math.max(1,Math.floor(e.level))}`,this.clockDigitsEl.textContent=Ae(e.elapsedSec);const a=i>=.92;a!==this.lastIsDawn&&(this.lastIsDawn=a,this.moonIconEl.innerHTML=U(a?"sun":"moon",18)),i<.45?(this.moonIconEl.style.color="#ef5a52",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(176, 36, 44, 0.20)"):i<.85?(this.moonIconEl.style.color="#f29563",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(188, 86, 54, 0.14)"):(this.moonIconEl.style.color="#ffd479",this.nightEdgeEl.style.boxShadow="inset 0 0 54px rgba(250, 198, 108, 0.26)"),this.milestoneEls.forEach(x=>{const k=Number(x.dataset.ms??1);x.classList.toggle("passed",i>=k)}),this.killsValEl.textContent=Y(e.kills),this.silverValEl.textContent=Y(e.silver);const n=e.dailyRuleId||this.activeDailyRuleId||Sa();e.dailyRuleTitle&&e.dailyRuleTitle!==this.activeDailyRuleTitle?this.setDailyRule({id:n??"custom",title:e.dailyRuleTitle}):n&&!this.activeDailyRuleTitle&&this.setDailyRule({id:n,title:Fn(n)}),this.updateComboAndTelemetry(e);const d=Math.max(1,e.maxHp),p=Math.max(0,Math.min(d,e.hp))/d*100,u=Math.min(100,Math.max(0,e.shield)/d*100);if(this.feetHpFillEl.style.width=`${p.toFixed(1)}%`,this.feetHpFillEl.classList.toggle("healthy",p>45),u>0){const x=Math.max(0,Math.min(p,100-u));this.feetShieldEl.style.display="block",this.feetShieldEl.style.left=`${x.toFixed(1)}%`,this.feetShieldEl.style.width=`${u.toFixed(1)}%`}else this.feetShieldEl.style.display="none";const f=p>0&&p<30;this.lowHpEdgeEl.classList.toggle("active",f),this.feetHpEl.classList.toggle("low-hp-pulse",f),this.updateWeaponRow(e.weapons),this.updatePassiveRow(e.passives),this.updateBossInPlace(e.boss),this.updateEventInPlace(e.defenseEvent),this.updateOffscreenIndicatorsInPlace(e),this.updateActionButtons(e),e.perf?(this.perfVisible=!0,this.perfEl.style.display="block",this.perfEl.textContent=`FPS ${Math.round(e.perf.fps)} · 적 ${e.perf.enemies} · 투사체 ${e.perf.projectiles} · 구슬 ${e.perf.orbs}`):(this.perfVisible=!1,this.perfEl.style.display="none")}updateComboAndTelemetry(e){this.lastHp!==null&&e.hp<this.lastHp&&(this.damageTaken+=this.lastHp-e.hp),this.lastHp=e.hp;let t=0;if(typeof e.killStreak=="number")t=Math.max(0,Math.floor(e.killStreak));else{const o=e.elapsedSec;if(e.kills<this.lastKills)this.lastKills=e.kills,this.killRingHead=0,this.killRingCount=0,this.lastKillAtSec=-99;else if(e.kills>this.lastKills){const a=e.kills-this.lastKills,n=o-this.lastKillAtSec;if(this.lastKills=e.kills,this.lastKillAtSec=o,!(n>5&&a>80)){const d=(this.killRingHead+this.killRingCount)%Tt;this.killRingCount<Tt?(this.killRingTimes[d]=o,this.killRingDeltas[d]=a,this.killRingCount+=1):(this.killRingTimes[this.killRingHead]=o,this.killRingDeltas[this.killRingHead]=a,this.killRingHead=(this.killRingHead+1)%Tt)}}for(;this.killRingCount>0&&o-this.killRingTimes[this.killRingHead]>wa;)this.killRingHead=(this.killRingHead+1)%Tt,this.killRingCount-=1;if(o-this.lastKillAtSec<=wa)for(let a=0;a<this.killRingCount;a+=1)t+=this.killRingDeltas[(this.killRingHead+a)%Tt]}t>this.maxCombo&&(this.maxCombo=t),t>=Pn&&(t<e.kills||e.elapsedSec<=4)?(this.comboWrapEl.style.display="inline-flex",this.comboNumEl.textContent=Y(t),this.comboWrapEl.classList.toggle("hot",t>=20&&t<45),this.comboWrapEl.classList.toggle("blazing",t>=45)):this.comboWrapEl.style.display="none"}updateWeaponRow(e){const t=e.map(i=>`${i.id}:${i.level}:${i.evolved?1:0}`).join("|");t!==this.lastWeaponSig&&(this.lastWeaponSig=t,this.weaponRowEl.innerHTML=e.slice(0,6).map(i=>{const o=i.evolved?'<span class="u1-mini-dot evolved"></span>':Array.from({length:Math.min(6,i.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${r(i.name||i.id||"")}">
            <div class="u1-mini-circle ${i.evolved?"evolved":""}">${rt(i.icon||i.id,24)}</div>
            <div class="u1-mini-dots">${o}</div>
          </div>
        `}).join(""),_t(this.weaponRowEl))}updatePassiveRow(e){const t=e.map(i=>`${i.id}:${i.level}`).join("|");t!==this.lastPassiveSig&&(this.lastPassiveSig=t,this.passiveRowEl.innerHTML=e.slice(0,6).map(i=>{const o=Array.from({length:Math.min(5,i.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${r(i.name||i.id||"")}">
            <div class="u1-mini-circle passive">${rt(i.icon||i.id,24)}</div>
            <div class="u1-mini-dots">${o}</div>
          </div>
        `}).join(""),_t(this.passiveRowEl))}updateBossInPlace(e){if(!e){this.bossVisible&&(this.bossVisible=!1,this.bossBannerEl.style.display="none");return}this.bossVisible||(this.bossVisible=!0,this.bossBannerEl.style.display="block"),e.id!==this.lastBossIdShown&&(this.lastBossIdShown=e.id,this.callbacks.onBossAppear?.(e));const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),i=e.phase===3,o=e.phase===2||!i&&t<=50;this.bossNameEl.textContent=e.name,this.bossPhaseEl.textContent=i?"3단계":o?this.t("ui.hud.bossPhase2Tag"):this.t("ui.hud.bossPhase1Tag"),this.bossPhaseEl.classList.toggle("phase2",o||i),this.bossFillEl.classList.toggle("phase2",o||i),this.bossHpNumEl.textContent=`${Y(e.hp)} / ${Y(e.maxHp)}`,this.bossFillEl.style.width=`${t.toFixed(1)}%`}updateEventInPlace(e){if(!e){this.eventVisible&&(this.eventVisible=!1,this.eventBannerEl.style.display="none");return}this.eventVisible||(this.eventVisible=!0,this.eventBannerEl.style.display="flex");const t=e.type==="beacon"||e.type==="ally"||e.type==="plaque"||e.type==="ward"?e.type:"beacon";t!==this.lastEventType&&(this.lastEventType=t,this.eventIcoEl.innerHTML=U(t,11));const i=e.title||this.t(`ui.hud.event.${e.type}`),o=Math.max(0,Math.min(100,e.progress*100)),a=Math.max(0,Math.min(1,e.remainingSec/Math.max(1,e.durationSec||30)));this.eventRingEl.style.strokeDashoffset=(ka*(1-a)).toFixed(1);let n=`${Math.max(0,Math.ceil(e.remainingSec))}${this.t("ui.common.secUnit")}`;e.status==="success"&&(n=this.t("ui.hud.eventSuccess")),e.status==="failed"&&(n=this.t("ui.hud.eventFailed")),this.eventTitleEl.textContent=i,this.eventTimeEl.textContent=n,this.eventFillEl.style.width=`${o.toFixed(1)}%`,this.eventDirWrapEl.style.display="none",this.eventDirArrowEl.style.transform="",this.eventDirDistEl.textContent=""}updateOffscreenIndicatorsInPlace(e){const t=[];if(Array.isArray(e.offscreenIndicators)){for(const o of e.offscreenIndicators)if(t.push(o),t.length>=gi)break}const i=e.defenseEvent;i&&i.status!=="success"&&i.status!=="failed"&&typeof i.dirX=="number"&&typeof i.dirY=="number"&&(i.distanceMeters===void 0||i.distanceMeters>=2)&&t.length<gi&&!t.some(o=>o.kind==="event")&&t.push({id:`event_${i.type}`,kind:"event",eventType:i.type,dirX:i.dirX,dirY:i.dirY,distanceMeters:i.distanceMeters});for(let o=0;o<gi;o+=1){const a=this.edgeIndicators[o],n=t[o];if(!n){a.root.style.display="none";continue}const d=Math.hypot(n.dirX,n.dirY)||1,l=n.dirX/d,p=n.dirY/d,u=Math.max(7,Math.min(93,50+l*44)),f=Math.max(19,Math.min(81,50+p*34)),x=Math.atan2(p,l)*180/Math.PI+90;a.root.style.display="flex",a.root.style.left=`${u.toFixed(1)}%`,a.root.style.top=`${f.toFixed(1)}%`,a.root.className=`u1-edge-ind kind-${n.kind}`,a.arrow.style.transform=`rotate(${x.toFixed(0)}deg)`,a.dist.textContent=typeof n.distanceMeters=="number"?`${Math.round(n.distanceMeters)}m`:"";const k=n.kind==="chest"?"chest":n.kind==="event"?n.eventType==="ally"||n.eventType==="plaque"||n.eventType==="ward"?n.eventType:"beacon":"skull";a.lastKind!==`${n.kind}:${k}`&&(a.lastKind=`${n.kind}:${k}`,a.ico.innerHTML=U(k,12))}}updateActionButtons(e){const t=this.activeDailyRuleId||e.dailyRuleId||Sa(),i=t==="noDash"||t==="no_dash"||e.dash.maxCharges<=0,o=!i&&e.dash.charges>0,a=Math.max(0,e.dash.cooldownRemaining),n=Math.max(.1,e.dash.cooldownMax||4),d=i?0:o?1:Math.max(0,Math.min(1,1-a/n));this.dashRingEl.style.strokeDashoffset=(ya*(1-d)).toFixed(1),this.dashBtnEl.disabled=i||!o&&a>0,this.dashBtnEl.classList.toggle("daily-locked",i),i?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=this.t("ui.hud.dashLocked")):!o&&a>0?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=a.toFixed(1)):this.dashCdEl.style.display="none",!i&&e.dash.maxCharges>1?(this.dashChargeEl.style.display="flex",this.dashChargeEl.textContent=String(e.dash.charges)):this.dashChargeEl.style.display="none";const l=Math.max(0,Math.min(100,e.ultimate.gauge)),p=!!e.ultimate.ready,u=Math.max(0,e.ultimate.cooldownRemaining??0),f=Math.max(1,e.ultimate.cooldownMax??25),x=!p&&(u>0||l>=99);if(u>0&&!p){const k=Math.max(0,Math.min(1,1-u/f));this.ultRingEl.style.strokeDashoffset=(Wt*(1-k)).toFixed(1),this.ultSubEl.textContent=`${Math.ceil(u)}${this.t("ui.common.secUnit")}`}else x?(this.ultRingEl.style.strokeDashoffset=(Wt*.04).toFixed(1),this.ultSubEl.textContent=this.t("ui.hud.ultimateCooldown")):(this.ultRingEl.style.strokeDashoffset=(Wt*(1-l/100)).toFixed(1),this.ultSubEl.textContent=p?this.t("ui.hud.ultimateReady"):`${Math.floor(l)}%`);this.ultBtnEl.disabled=!p,this.ultBtnEl.classList.toggle("ready",p),this.ultBtnEl.classList.toggle("on-cooldown",x)}}class qn{el;t;callbacks;currentOffer=null;characterId="huashan";sectColor="#e58aa5";equippedWeapons=[];equippedPassives=[];skillsData={};banishMode=!1;choosing=!1;lastSignature="";constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-lu-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}isOpen(){return this.currentOffer!==null}update(e,t,i,o,a,n){if(t&&(this.characterId=t),i&&(this.sectColor=i),o&&(this.equippedWeapons=o),a&&(this.equippedPassives=a),n&&(this.skillsData=n),!e){this.currentOffer!==null&&(this.currentOffer=null,this.banishMode=!1,this.choosing=!1,this.lastSignature="",this.el.style.display="none",this.el.innerHTML="");return}const d=`${this.equippedWeapons.map(u=>`${u.id}${u.evolved?"E":""}`).join(",")}|${this.equippedPassives.map(u=>u.id).join(",")}`,l=`${e.offerId}:${e.newLevel}:${e.queuedCount}:${e.rerollsLeft}:${e.banishesLeft}:${e.choices.map(u=>`${u.id}:${u.nextLevel}`).join(",")}:${this.banishMode?1:0}:${d}`;if(l===this.lastSignature)return;this.currentOffer?.offerId!==e.offerId&&(this.banishMode=!1,this.choosing=!1),this.currentOffer=e,this.lastSignature=l,this.el.style.display="flex",this.renderOffer(e)}buildPartnerLookup(){const e=new Map,t=new Set(this.equippedPassives.map(o=>o.id)),i=[];for(const o of this.equippedWeapons){if(o.evolved)continue;const a=this.skillsData[o.id],n=a?.evolve?.needs;if(!n)continue;const d=a.evolve?.into?this.skillsData[a.evolve.into]:void 0;if(e.has(n)||e.set(n,{weaponId:o.id,weaponName:o.name||a.name||o.id,evoName:d?.name}),!t.has(n)){const l=this.skillsData[n];i.push({passiveId:n,passiveName:l?.name??n,weaponName:o.name||a.name||o.id})}}return{byPassiveId:e,missingPartners:i}}resolvePassivePartnerMatch(e,t){if(e.kind!=="passive")return null;const i=t.get(e.skillId);if(i)return i;if(e.evolvesWeaponName)return{weaponId:e.evolvesWeaponId??"",weaponName:e.evolvesWeaponName,evoName:e.evolveResultName};const o=this.skillsData[e.skillId];if(Array.isArray(o?.evolvesWith))for(const n of o.evolvesWith){if(typeof n!="string")continue;if(this.equippedWeapons.some(l=>l.id===n&&!l.evolved)){const l=this.skillsData[n],p=l?.evolve?.into?this.skillsData[l.evolve.into]:void 0;return{weaponId:n,weaponName:l?.name??n,evoName:p?.name}}}const a=typeof o?.evolvesWeapon=="string"&&o.evolvesWeapon||typeof o?.evolveWeapon=="string"&&o.evolveWeapon||typeof o?.evolvePartner=="string"&&o.evolvePartner||"";if(a&&this.equippedWeapons.some(d=>d.id===a&&!d.evolved)){const d=this.skillsData[a],l=d?.evolve?.into?this.skillsData[d.evolve.into]:void 0;return{weaponId:a,weaponName:d?.name??a,evoName:l?.name}}return null}renderOffer(e){const t=this.t,{byPassiveId:i,missingPartners:o}=this.buildPartnerLookup(),a=this.equippedPassives.length,n=a>=4&&a<6&&o.length>0,d=e.queuedCount>0?`<span class="u1-lu-queue-pill">${r(t("ui.levelup.queueMore",{count:e.queuedCount}))}</span>`:"",l=n?`<div class="u1-lu-slot-warn" role="alert">
           ${r(t("ui.levelup.passiveSlotWarn",{used:a,missing:o.slice(0,2).map(k=>`${k.passiveName}(${k.weaponName})`).join(", ")}))}
         </div>`:"",p=e.choices.map((k,h)=>this.renderCard(k,h,e.choices.length,i,a,n)).join(""),u=oe[this.characterId]??oe.huashan,f=Me(this.characterId,this.sectColor||u.color,u.secondaryColor,"avatar",u.name),x=e.rerollsLeft===0&&e.banishesLeft===0?'<div class="u1-lu-utility-hint">재추첨·제외는 수련장에서 해금</div>':"";this.el.innerHTML=`
      <div class="u1-lu-header">
        <div class="u1-lu-title-row">
          <div class="u1-lu-avatar-wrap">${f}</div>
          <div style="text-align:left">
            <div style="display:flex;align-items:center;gap:8px">
              <div class="u1-lu-title">${r(t("ui.levelup.title"))}</div>
              ${d}
            </div>
            <div class="u1-lu-sub">${r(t("ui.levelup.subtitle",{level:e.newLevel}))}</div>
          </div>
        </div>
      </div>

      ${l}
      ${this.banishMode?`<div class="u1-lu-banish-banner">${r(t("ui.levelup.banishActiveHint"))}</div>`:""}

      <div class="u1-lu-cards-row ${e.choices.length>=4?"count-4":""}">
        ${p}
      </div>

      <div class="u1-lu-utility-row">
        <button type="button" class="u1-btn u1-btn-glass u1-btn-pill" data-action="reroll" ${e.rerollsLeft<=0?"disabled":""}>
          ${U("reroll",15)}
          <span>${r(t("ui.levelup.reroll"))} ${e.rerollsLeft}</span>
          <kbd class="u1-key-cap u1-btn-keycap" aria-hidden="true">R</kbd>
        </button>
        <button type="button" class="u1-btn ${this.banishMode?"u1-btn-danger":"u1-btn-glass"} u1-btn-pill" data-action="toggle-banish" ${e.banishesLeft<=0?"disabled":""}>
          ${U("banish",15)}
          <span>${r(t("ui.levelup.banish"))} ${e.banishesLeft}</span>
        </button>
      </div>
      ${x}
    `,Oe(this.el),_t(this.el),this.bindEvents()}renderCard(e,t,i,o,a,n){const d=this.t,l=this.resolvePassivePartnerMatch(e,o),p=l!==null;let u="grade-upgrade",f=d("ui.levelup.badgeUpgrade");e.isEvolutionAwaken?(u="grade-evolve",f=d("ui.levelup.badgeAwaken")):p?(u="grade-evolve",f=d("ui.levelup.evoPartnerBadge")):e.canEvolve?(u="grade-evolve",f=d("ui.levelup.badgeEvolve")):e.kind==="sect"?(u="grade-sect",f=d("ui.levelup.badgeSect")):e.isNew&&(u="grade-new",f=e.kind==="passive"?d("ui.levelup.badgeNewPassive"):d("ui.levelup.badgeNew"));const x=["u1-lu-vcard",u];p&&x.push("is-evo-pair"),this.banishMode&&e.canBanish!==!1&&x.push("banish-mode");let k="";if(e.maxLevel>0){const _=[];for(let C=1;C<=e.maxLevel;C+=1)C<e.nextLevel?_.push('<span class="u1-lu-sdot filled"></span>'):C===e.nextLevel?_.push('<span class="u1-lu-sdot next"></span>'):_.push('<span class="u1-lu-sdot"></span>');k=`<div class="u1-lu-star-dots" aria-label="${e.nextLevel}${r(d("ui.common.starSuffix"))}">${_.join("")}</div>`}const h=(i-1)/2,E=Math.round((h-t)*110),y=t*55;let w="";if(l){const _=l.evoName?d("ui.levelup.evoPartnerLine",{weapon:l.weaponName,evo:l.evoName}):d("ui.levelup.evoPartnerLineSimple",{weapon:l.weaponName});w=`<div class="u1-lu-partner evo-pair-ribbon">${r(_)}</div>`}else e.canEvolve&&e.evolvePartnerName?w=`<div class="u1-lu-partner">${r(e.evolvePartnerName.split("→")[0]?.trim()||e.evolvePartnerName)}</div>`:e.kind==="passive"&&e.isNew&&a===5&&n&&(w=`<div class="u1-lu-partner last-slot-warn">${r(d("ui.levelup.lastPassiveSlot"))}</div>`);return`
      <button
        type="button"
        class="${x.join(" ")}"
        style="animation-delay:${y}ms;--absorb-x:${E}px"
        data-choice-id="${r(e.id)}"
        data-idx="${t}"
      >
        <kbd class="u1-key-cap u1-lu-keycap" aria-hidden="true">${t+1}</kbd>
        <span class="u1-lu-grade-tag">${r(this.banishMode&&e.canBanish!==!1?d("ui.levelup.banishCardBtn"):f)}</span>
        <div class="u1-lu-orb">${rt(e.icon,44)}</div>
        <div class="u1-lu-name">${r(e.name)}</div>
        ${k}
        <div class="u1-lu-desc">${r(ni(e.deltaText))}</div>
        ${w}
      </button>
    `}bindEvents(){const e=this.el.querySelectorAll("[data-choice-id]");e.forEach(o=>{o.addEventListener("click",()=>{if(this.choosing)return;const a=o.dataset.choiceId;if(a){if(this.banishMode){this.callbacks.onBanish(a)&&(this.banishMode=!1,this.lastSignature="");return}this.choosing=!0,e.forEach(n=>{n===o?n.classList.add("absorbing"):n.classList.add("dimmed")}),window.setTimeout(()=>{this.choosing=!1,this.callbacks.onChoose(a)},200)}})}),this.el.querySelector('[data-action="reroll"]')?.addEventListener("click",()=>{this.choosing||(this.banishMode=!1,this.callbacks.onReroll())}),this.el.querySelector('[data-action="toggle-banish"]')?.addEventListener("click",()=>{this.choosing||(this.banishMode=!this.banishMode,this.lastSignature="",this.currentOffer&&this.renderOffer(this.currentOffer))})}}const jn=`
  <svg class="u1-google-g-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
    <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"/>
    <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"/>
    <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
  </svg>
`;function Un(){try{const s=new URLSearchParams(window.location.search);return s.get("login")==="1"||s.get("login")==="true"||s.get("login")==="nickname"}catch{return!1}}function On(){try{return new URLSearchParams(window.location.search).get("login")==="nickname"}catch{return!1}}function Gn(){try{const s=new URLSearchParams(window.location.search);if(s.get("login")==="1"||s.get("login")==="true"||s.get("login")==="nickname")return!1;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen","splash","ranking"];for(const t of e)if(s.has(t))return!0;return!1}catch{return!1}}class Vn{el;auth;t;callbacks;openState=!1;step="choose";inlineMsg="";nicknameDraft="";nicknameError="";isComposing=!1;vvHandler=null;constructor(e,t,i){this.auth=e,this.t=t,this.callbacks=i,this.el=document.createElement("div"),this.el.className="u1-login-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",t("ui.auth.heading"))}isOpenModal(){return this.openState}open(e="choose"){this.openState=!0,this.step=e,this.inlineMsg="",this.nicknameError="";const t=this.auth.getSession().displayName;this.nicknameDraft=t&&t.trim()?t.trim():Pt(),this.el.style.display="flex",this.attachVisualViewport(),this.render()}close(){this.openState&&(this.openState=!1,this.step="choose",this.inlineMsg="",this.nicknameError="",this.detachVisualViewport(),this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"),this.el.style.display="none",this.el.innerHTML="")}attachVisualViewport(){this.detachVisualViewport();const e=window.visualViewport;if(!e)return;const t=()=>{if(!this.openState)return;const i=Math.max(0,window.innerHeight-e.height-e.offsetTop);i>80?(this.el.classList.add("kb-open"),this.el.style.setProperty("--u1-kb-pad",`${Math.round(i+16)}px`)):(this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"))};this.vvHandler=t,e.addEventListener("resize",t),e.addEventListener("scroll",t)}detachVisualViewport(){const e=window.visualViewport;e&&this.vvHandler&&(e.removeEventListener("resize",this.vvHandler),e.removeEventListener("scroll",this.vvHandler)),this.vvHandler=null}render(){this.step==="nickname"?this.renderNicknameStep():this.renderChooseStep()}renderChooseStep(){const e=this.t,i=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel");this.el.innerHTML=`
      <div class="u1-login-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${r(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${r(e("ui.auth.heading"))}</h2>
          <p class="u1-login-sub">${r(e("ui.auth.sub"))}</p>
        </div>

        <div class="u1-login-actions">
          <button type="button" class="u1-google-signin-btn" data-action="google">
            ${jn}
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
    `,this.el.querySelector('[data-action="google"]')?.addEventListener("click",()=>{this.auth.signInGoogle().then(o=>{const a=o.message||e("ui.auth.googleSoon");this.inlineMsg=a,this.render(),this.callbacks.onNotice(a)})}),this.el.querySelector('[data-action="guest"]')?.addEventListener("click",()=>{this.step="nickname",this.nicknameError="",this.nicknameDraft.trim()||(this.nicknameDraft=Pt()),this.render()})}renderNicknameStep(){const e=this.t,i=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel"),o=ti(this.nicknameDraft);this.el.innerHTML=`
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
            <span class="u1-nick-count ${o>Ke?"over":""}" data-ref="nickCount">${o} / ${Ke}자</span>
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
    `;const a=this.el.querySelector('[data-ref="nickInput"]'),n=this.el.querySelector('[data-ref="nickCount"]'),d=this.el.querySelector('[data-ref="nickError"]'),l=this.el.querySelector('[data-ref="nickForm"]'),p=this.el.querySelector('[data-action="confirm-nick"]'),u=(f,x)=>{this.nicknameDraft=f;const k=ti(f);n&&(n.textContent=`${k} / ${Ke}자`,n.classList.toggle("over",k>Ke)),d&&this.nicknameError&&gt(f).valid&&(this.nicknameError="",d.textContent="",d.style.display="none")};a&&(a.addEventListener("compositionstart",()=>{this.isComposing=!0}),a.addEventListener("compositionend",()=>{this.isComposing=!1,u(a.value)}),a.addEventListener("input",()=>{u(a.value)}),a.addEventListener("focus",()=>{window.setTimeout(()=>{p?.scrollIntoView({behavior:"smooth",block:"nearest"})},180)})),this.el.querySelector('[data-action="random-nick"]')?.addEventListener("click",()=>{const f=Ba(this.nicknameDraft);this.nicknameDraft=f,this.nicknameError="",a&&(a.value=f,u(f)),d&&(d.textContent="",d.style.display="none")}),this.el.querySelector('[data-action="back-choose"]')?.addEventListener("click",()=>{this.step="choose",this.nicknameError="",this.render()}),l?.addEventListener("submit",f=>{if(f.preventDefault(),this.isComposing)return;const x=a?a.value:this.nicknameDraft,k=gt(x);if(!k.valid||!k.cleaned){this.nicknameError=k.error||e("ui.nickname.invalidFallback"),d&&(d.textContent=this.nicknameError,d.style.display="block"),a?.focus();return}const h=k.cleaned;this.auth.checkNicknameAvailability(h).then(E=>{if(!E.available){this.nicknameError=E.reason||e("ui.nickname.duplicateError"),d&&(d.textContent=this.nicknameError,d.style.display="block");return}this.auth.signInGuest(h).then(y=>{y.ok&&(this.close(),this.callbacks.onEnteredAsGuest(y.session.displayName))})})})}}class Kn{el;t;onClose;openState=!1;activeCharId="huashan";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,i){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeCharId=i||e.selectedCharacterId||"huashan",this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,i=this.t,o=wi(t.meta),a=li(t.characters),n=a.find(T=>T.id===this.activeCharId)??a[0],d=ot(e,n.id,n),l=e.characterMastery[n.id]??{kills:0,survivalSec:0,runs:0,clears:0,score:0},p=mt(l.score,t.meta),u=Math.max(0,o.findIndex(T=>T.id===p.id)),f=u<o.length-1?o[u+1]:null,x=i(p.nameKey)||p.fallbackName,k=f?Math.max(0,Math.min(100,Math.round((l.score-p.reqScore)/Math.max(1,f.reqScore-p.reqScore)*100))):100,h=n.color,E=Ht(h,.36),y=Ft(h),w=T=>t.skills[T]?.name||ri[T]||T,_=a.map(T=>{const S=e.characterMastery[T.id],H=mt(S?.score??0,t.meta),G=i(H.nameKey)||H.fallbackName,D=T.id===n.id,b=ot(e,T.id,T);return`
          <button
            type="button"
            class="u1-mastery-sect-chip ${D?"active":""} ${b?"":"locked"}"
            data-mastery-char="${r(T.id)}"
            style="--chip-color:${r(T.color)}"
          >
            <div class="u1-mastery-chip-avatar">${Me(T.id,T.color,T.secondaryColor,"avatar",T.name,!b)}</div>
            <div class="u1-mastery-chip-sect">${r(T.sect.replace(/파$|사$/,""))}</div>
            <div class="u1-mastery-chip-rank">${r(G)}</div>
          </button>
        `}).join(""),C=o.map((T,S)=>{const H=i(T.nameKey)||T.fallbackName;return`
          <div class="u1-rank-step ${S<=u?"reached":""} ${S===u?"current":""}">
            <span class="u1-rank-dot"></span>
            <span class="u1-rank-lbl">${r(H)}</span>
          </div>
        `}).join(""),$=o.map((T,S)=>{const H=i(T.nameKey)||T.fallbackName,G=n.masteryTraits?.[T.id],D=S===0,b=S===u,L=S<=u,A=Math.max(0,T.reqScore-l.score),j=ni(G?.name||(D?`${n.sect} 입문`:`${H} 비전 특성`)),X=ni(G?.desc||(D?`시작 무공 ${w(n.startSkill)} · 절기 ${w(n.sectSkill)} · 절초 ${w(n.ultimate)}`:"문파 숙련이 쌓이면 고유 효과가 열린다.")),Z=T.reqScore<=0?"기본 경지":`필요 숙련 ${Y(T.reqScore)}점`,de=b?'<span class="u1-path-pill u1-trait-now-pill">현재 위치</span>':L?`<span class="u1-path-pill cleared">${r(i("ui.mastery.traitOpen"))}</span>`:`<span class="u1-path-pill">${r(`${Y(A)}점 남음`)}</span>`;return`
          <div class="u1-trait-card ${L?"unlocked":"locked"} ${b?"current":""}" data-rank-id="${r(T.id)}">
            <div class="u1-trait-head">
              <span class="u1-trait-rank-pill ${L?"unlocked":""} ${b?"current":""}">${S+1}단 · ${r(H)}</span>
              <span class="u1-trait-name">${r(j)}</span>
              ${de}
            </div>
            <div class="u1-trait-desc">${r(X)}</div>
            <div class="u1-trait-req">${r(Z)}</div>
          </div>
        `}).join(""),N=f?`${Y(l.score)} / ${Y(f.reqScore)}점 · ${i(f.nameKey)||f.fallbackName}까지`:`${Y(l.score)}점 · 최고 경지 달성`;this.el.innerHTML=`
      <div
        class="u1-sheet-panel u1-hub-sheet"
        style="--sect-color:${r(h)};--sect-glow:${E};--sect-contrast:${y}"
      >
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">${r(i("ui.mastery.title"))}</div>
            <div class="u1-sheet-sub">${r(i("ui.mastery.sub"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(i("ui.common.close"))}">
            ${U("close",18)}
          </button>
        </div>

        <div class="u1-mastery-strip">${_}</div>

        <div class="u1-sheet-body">
          <section class="u1-mastery-hero-card">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="width:54px;height:54px;flex-shrink:0">
                ${Me(n.id,n.color,n.secondaryColor,"avatar",n.name,!d)}
              </div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;gap:7px">
                  <span style="font-size:18px;font-weight:800;color:#fff">${r(n.sect)} ${r(n.name)}</span>
                  <span class="u1-path-pill cleared">${r(x)}</span>
                </div>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px">
                  출전 ${Y(l.runs)}회 · 수호 ${Y(l.clears)}회 · 처치 ${Y(l.kills)} · 누적 ${Ae(l.survivalSec)}
                </div>
              </div>
            </div>

            <div class="u1-rank-ladder">${C}</div>

            <div class="u1-unlock-row" style="margin-top:6px">
              <div class="u1-unlock-row-head">
                <span>${r(N)}</span>
                <span class="u1-unlock-meta">${k}%</span>
              </div>
              <div class="u1-unlock-track">
                <div class="u1-unlock-fill" style="width:${k}%"></div>
              </div>
            </div>
          </section>

          <div class="u1-section-label">${r(i("ui.mastery.traitsTitle"))} (${o.length}단)</div>
          <div class="u1-trait-list">${$}</div>
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(i("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,Oe(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(T=>{T.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-mastery-char]").forEach(T=>{T.addEventListener("click",()=>{const S=T.dataset.masteryChar;S&&S!==this.activeCharId&&(this.activeCharId=S,this.render())})})}}const Wn=4e3;class Qn{el;t;callbacks;activeTip=null;leftHandMode=!1;keyboardMode=!0;autoHideTimer=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-coach-layer",this.el.style.display="none"}setLeftHandMode(e){this.leftHandMode=e,this.activeTip&&this.render(this.activeTip)}setKeyboardMode(e){this.keyboardMode!==e&&(this.keyboardMode=e,this.activeTip&&this.render(this.activeTip))}getActiveTip(){return this.activeTip}maybeShow(e,t){return t.dismissedAll||t.seenTips.includes(e)||this.activeTip===e?!1:(this.clearTimer(),this.activeTip=e,this.el.style.display="block",this.render(e),this.autoHideTimer=window.setTimeout(()=>{const i=this.activeTip;this.hide(),i&&this.callbacks.onDismissTip(i)},Wn),!0)}dismissIfActive(e,t=!1){this.activeTip===e&&(this.hide(),t&&this.callbacks.onDismissTip(e))}hide(){this.clearTimer(),this.activeTip&&(this.activeTip=null,this.el.style.display="none",this.el.innerHTML="")}clearTimer(){this.autoHideTimer!==null&&(window.clearTimeout(this.autoHideTimer),this.autoHideTimer=null)}render(e){const t=this.t,i=this.leftHandMode?"beside-left":"beside-right";let o=this.keyboardMode?t("ui.tip.dash.kbd"):t("ui.tip.dash.touch"),a=`${i} tip-dash`;e==="ultimate"?(o=this.keyboardMode?t("ui.tip.ultimate.kbd"):t("ui.tip.ultimate.touch"),a=`${i} tip-ultimate`):e==="chest"?(o=t("ui.tip.chest.short"),a="pos-bottom-edge tip-chest"):e==="levelUp"&&(o=t("ui.tip.levelUp.short"),a="pos-levelup-mini tip-levelUp"),this.el.innerHTML=`
      <div class="u1-coach-mini ${a}" role="status" aria-live="polite" data-tip-id="${e}">
        <span class="u1-coach-mini-text">${r(o)}</span>
        <button type="button" class="u1-coach-mini-close" data-action="ok" aria-label="${r(t("ui.common.close"))}">✕</button>
      </div>
    `,this.el.querySelector('[data-action="ok"]')?.addEventListener("click",()=>{const n=this.activeTip;this.hide(),n&&this.callbacks.onDismissTip(n)})}}function ts(s){const t=[{label:s("ui.controls.move"),keys:"WASD · 방향키 / 끌기",wide:!0},{label:s("ui.controls.dash"),keys:"빠르게 쓸기 · Space",wide:!0,sub:s("ui.controls.dashSub")},{label:s("ui.controls.ultimate"),keys:"E"},{label:s("ui.controls.cards"),keys:"1 · 2 · 3"},{label:s("ui.controls.pause"),keys:"Esc / P",wide:!0}].map(o=>`
        <div class="u1-ctrl-item ${o.wide?"wide":""}">
          <div class="u1-ctrl-main-row">
            <span class="u1-ctrl-label">${r(o.label)}</span>
            <kbd class="u1-ctrl-kbd">${r(o.keys)}</kbd>
          </div>
          ${o.sub?`<div class="u1-ctrl-sub">${r(o.sub)}</div>`:""}
        </div>
      `).join(""),i=`
    <div class="u1-ctrl-tech-list">
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${r(s("ui.controls.qiChargeLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${r(s("ui.controls.qiChargeDesc"))}</span>
      </div>
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${r(s("ui.controls.postDashLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${r(s("ui.controls.postDashDesc"))}</span>
      </div>
    </div>
  `;return`
    <div class="u1-section-label">${r(s("ui.controls.heading"))}</div>
    <div class="u1-controls-table" role="region" aria-label="${r(s("ui.controls.heading"))}">
      ${t}
    </div>
    ${i}
  `}class Yn{el;t;callbacks;open=!1;confirmAbandon=!1;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}show(e,t){this.open||(this.open=!0,this.confirmAbandon=!1,this.el.style.display="flex",this.render(e,t))}hide(){this.open&&(this.open=!1,this.confirmAbandon=!1,this.el.style.display="none",this.el.innerHTML="")}renderEvoGuide(e,t){const i=this.t,o=new Set(e.passives.map(n=>n.id)),a=[];for(const n of e.weapons){if(n.evolved){a.push(`
          <div class="u1-evo-row awakened">
            <span class="u1-evo-pair">${r(n.name)}</span>
            <span class="u1-path-pill cleared">${r(i("ui.pause.evoAwakened"))}</span>
          </div>
        `);continue}const d=t[n.id];if(!d?.evolve)continue;const l=d.evolve.needs,p=d.evolve.into,u=t[l]?.name??l,f=t[p]?.name??p,x=o.has(l);a.push(`
        <div class="u1-evo-row ${x?"ready":""}">
          <span class="u1-evo-pair">${r(n.name)} + ${r(u)} → <strong>${r(f)}</strong></span>
          <span class="u1-path-pill ${x?"cleared":""}">${r(x?i("ui.pause.evoReady"):i("ui.pause.evoMissing",{partner:u}))}</span>
        </div>
      `)}return a.length===0?"":`
      <div class="u1-section-label">${r(i("ui.pause.evoGuideTitle"))}</div>
      <div class="u1-evo-list">${a.join("")}</div>
    `}render(e,t){const i=this.t;let o="";for(let f=0;f<ea;f+=1){const x=e.weapons[f];if(!x)o+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${r(i("ui.pause.emptySlot"))}</div></div>`;else{const k=x.evolved?`${i("ui.levelup.badgeAwaken")}${x.totalDamage?` · ${ei(x.totalDamage)}`:""}`:`${x.level}${i("ui.common.starSuffix")}${x.totalDamage?` · ${ei(x.totalDamage)}`:""}`;o+=`
          <div class="u1-equip-chip">
            <div class="u1-equip-icon">${rt(x.icon,28)}</div>
            <div style="min-width:0">
              <div class="u1-equip-name">${r(x.name)}</div>
              <div class="u1-equip-meta">${r(k)}</div>
            </div>
          </div>
        `}}let a="";for(let f=0;f<ta;f+=1){const x=e.passives[f];x?a+=`
          <div class="u1-equip-chip">
            <div class="u1-equip-icon passive">${rt(x.icon,28)}</div>
            <div style="min-width:0">
              <div class="u1-equip-name">${r(x.name)}</div>
              <div class="u1-equip-meta">${x.level}${r(i("ui.common.starSuffix"))}${x.summary?` · ${r(x.summary)}`:""}</div>
            </div>
          </div>
        `:a+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${r(i("ui.pause.emptySlot"))}</div></div>`}const n=e.stats,d=`
      <div class="u1-stat-pills">
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statMight"))}</div>
          <div class="u1-stat-pill-v">${Math.round((n?.might??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statCooldown"))}</div>
          <div class="u1-stat-pill-v">${Math.round((n?.cooldown??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statArea"))}</div>
          <div class="u1-stat-pill-v">${Math.round((n?.area??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statMove"))}</div>
          <div class="u1-stat-pill-v">${(n?.moveSpeed??3.2).toFixed(1)}</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statCrit"))}</div>
          <div class="u1-stat-pill-v">${Math.round((n?.critChance??.05)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${r(i("ui.pause.statArmor"))}</div>
          <div class="u1-stat-pill-v">${Math.round(n?.armor??0)}</div>
        </div>
      </div>
    `,l=oe[e.characterId]??oe.huashan,p=Me(e.characterId,e.sectColor||l.color,l.secondaryColor,"avatar",l.name),u=this.renderEvoGuide(e,t);this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <div class="u1-sheet-avatar-wrap">${p}</div>
            <div style="min-width:0">
              <div class="u1-sheet-title">${r(i("ui.pause.title"))}</div>
              <div class="u1-sheet-sub">${Ae(e.elapsedSec)} · ${r(i("ui.common.levelPrefix"))} ${e.level} · ${r(i("ui.hud.kills"))} ${Y(e.kills)}</div>
            </div>
          </div>
          <span class="u1-silver-chip">${U("silver",14)} ${Y(e.silver)}</span>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-section-label">${r(i("ui.pause.equippedWeapons"))} (${e.weapons.length}/${ea})</div>
          <div class="u1-equip-grid">${o}</div>

          <div class="u1-section-label">${r(i("ui.pause.equippedPassives"))} (${e.passives.length}/${ta})</div>
          <div class="u1-equip-grid">${a}</div>

          ${u}

          ${d}

          ${ts(i)}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-cta" data-action="resume">
            ${U("play",18)}
            <span>${r(i("ui.pause.resume"))}</span>
          </button>
          <div class="u1-sheet-foot-row">
            <button type="button" class="u1-btn u1-btn-glass" data-action="settings">
              ${U("settings",17)}
              <span>${r(i("ui.pause.settings"))}</span>
            </button>
            <button type="button" class="u1-btn ${this.confirmAbandon?"u1-btn-danger":"u1-btn-glass"}" data-action="abandon">
              <span>${r(this.confirmAbandon?i("ui.pause.abandonConfirm"):i("ui.pause.abandon"))}</span>
            </button>
          </div>
        </div>
      </div>
    `,Oe(this.el),_t(this.el),this.el.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.callbacks.onResume()),this.el.querySelector('[data-action="settings"]')?.addEventListener("click",()=>this.callbacks.onOpenSettings()),this.el.querySelector('[data-action="abandon"]')?.addEventListener("click",()=>{this.confirmAbandon?this.callbacks.onAbandon():(this.confirmAbandon=!0,this.render(e,t))})}}const is="gupa_pwa_hint_dismissed_v1",Xn="구파일방: 혈월의 밤 — 무협 생존 액션",Ma="구파일방: 혈월의 밤",Ni="붉은 달 아래 열 문파의 산문을 지켜 내는 무협 생존 액션. 해가 뜰 때까지만 버텨라.",$a="./assets/pwa/og-image.png";let Ct=null,Ea=!1;const Qi=new Set;function mi(s,e){typeof document>"u"||document.head.querySelector(s)||document.head.appendChild(e())}function Se(s,e,t){if(typeof document>"u")return;let i=document.head.querySelector(`meta[${s}="${e}"]`);i||(i=document.createElement("meta"),i.setAttribute(s,e),document.head.appendChild(i)),i.content=t}function Zn(){if(typeof document>"u"||Ea)return;Ea=!0,document.title=Xn;const s=document.head.querySelector('link[rel="icon"]');if(s)s.type="image/png",s.sizes.value="32x32",s.href="./assets/pwa/favicon-32.png";else{const e=document.createElement("link");e.rel="icon",e.type="image/png",e.setAttribute("sizes","32x32"),e.href="./assets/pwa/favicon-32.png",document.head.appendChild(e)}mi('link[rel="icon"][sizes="64x64"]',()=>{const e=document.createElement("link");return e.rel="icon",e.type="image/png",e.setAttribute("sizes","64x64"),e.href="./assets/pwa/favicon-64.png",e}),Se("name","description",Ni),Se("property","og:type","website"),Se("property","og:locale","ko_KR"),Se("property","og:title",Ma),Se("property","og:description",Ni),Se("property","og:image",$a),Se("property","og:image:width","1200"),Se("property","og:image:height","630"),Se("name","twitter:card","summary_large_image"),Se("name","twitter:title",Ma),Se("name","twitter:description",Ni),Se("name","twitter:image",$a),mi('link[rel="manifest"]',()=>{const e=document.createElement("link");return e.rel="manifest",e.href="./manifest.webmanifest",e}),Se("name","theme-color","#0a0e1b"),Se("name","apple-mobile-web-app-capable","yes"),Se("name","apple-mobile-web-app-status-bar-style","black-translucent"),Se("name","mobile-web-app-capable","yes"),Se("name","apple-mobile-web-app-title","구파일방"),mi('link[rel="apple-touch-icon"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-icon",e.href="./assets/pwa/apple-touch-icon.png",e}),mi('link[rel="apple-touch-startup-image"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-startup-image",e.href="./assets/pwa/splash-portrait.png",e}),window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Ct=e,Qi.forEach(t=>t())}),window.addEventListener("appinstalled",()=>{Ct=null,Yi(),Qi.forEach(e=>e())})}function as(){if(typeof window>"u")return!1;try{return window.matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches?!0:!!navigator.standalone}catch{return!1}}function Jn(){try{return sessionStorage.getItem(is)==="1"}catch{return!1}}function Yi(){try{sessionStorage.setItem(is,"1")}catch{}}function Xi(){return Ct!==null}async function ss(){if(!Ct)return"unavailable";try{await Ct.prompt();const s=await Ct.userChoice;return Ct=null,Qi.forEach(e=>e()),s.outcome}catch{return"unavailable"}}function eo(){return typeof document<"u"&&!!document.fullscreenElement}async function to(){if(typeof document>"u")return!1;try{if(document.fullscreenElement)return await document.exitFullscreen(),!1;const s=document.documentElement;if(s.requestFullscreen){await s.requestFullscreen();try{const e=screen.orientation;e&&typeof e.lock=="function"&&await e.lock("portrait")}catch{}return!0}}catch{}return!1}const io=[{id:"fastestClear",labelKey:"ui.ranking.tabFastest"},{id:"bestTime",labelKey:"ui.ranking.tabSurvival"},{id:"mostKills",labelKey:"ui.ranking.tabKills"},{id:"bySect",labelKey:"ui.ranking.tabSect"}];function ao(s){try{const e=new Date(s),t=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${t}.${i}`}catch{return"--.--"}}function so(){try{const s=new URLSearchParams(window.location.search);return s.get("ranking")==="1"||s.get("ranking")==="true"||s.get("ranking")==="global"}catch{return!1}}function no(){try{return new URLSearchParams(window.location.search).get("ranking")==="global"?"global":"local"}catch{return"local"}}class oo{el;t;callbacks;openState=!1;scope="local";category="bestTime";stageFilter="all";sectFilter="all";save=null;data=null;nickname="";authConfig=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-rank-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",e("ui.ranking.title")),this.el.addEventListener("click",i=>{i.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t,i,o,a){this.openState=!0,this.save=e,this.data=t,this.nickname=i,this.authConfig=o??null,a?.scope&&(this.scope=a.scope),a?.category&&(this.category=a.category),this.el.style.display="flex",this.render()}refresh(e,t){this.save=e,this.nickname=t,this.openState&&this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}renderMetricPrimary(e){return this.category==="mostKills"?`${Y(e.kills)}명`:(this.category==="fastestClear",Ae(e.elapsedSec))}renderMetricSub(e){const t=We.find(o=>o.id===e.stageId),i=t?`${t.order}장`:e.stageId;return this.category==="mostKills"?`${i} · ${Ae(e.elapsedSec)}`:this.category==="fastestClear"?`${i} 돌파 · ${Y(e.kills)}처치`:`${i}${e.victory?" 돌파":""} · ${Y(e.kills)}처치`}renderRowHtml(e,t=!1){const i=this.data,o=i?.characters[e.characterId]??oe[e.characterId]??oe.huashan,a=e.companionId?i?.characters[e.companionId]??oe[e.companionId]??null:null,n=e.rank===1?"rank-1":e.rank===2?"rank-2":e.rank===3?"rank-3":"rank-n",d=`<div class="u1-rank-badge ${n}">${e.rank}</div>`,l=Me(e.characterId,o.color,o.secondaryColor,"avatar",o.name),p=a?`<span class="u1-rank-tag ally">동행·${r(a.sect)}</span>`:'<span class="u1-rank-tag solo">독행</span>',u=`<span class="u1-rank-tag train">수련 ${e.trainingLevels}단계</span>`,f=ao(e.timestamp);return`
      <div class="u1-rank-row ${n} ${e.isMe?"is-me":""} ${t?"pinned":""}">
        ${d}
        <div class="u1-rank-avatar" style="--sect-color:${r(o.color)}">${l}</div>
        <div class="u1-rank-main">
          <div class="u1-rank-top-line">
            <div class="u1-rank-name-line">
              <strong class="u1-rank-nick">${r(e.nickname)}</strong>
              <span class="u1-rank-sect">${r(o.sect)}</span>
              ${t?'<span class="u1-rank-my-chip">내 최고</span>':""}
            </div>
            <div class="u1-rank-score-val">${r(this.renderMetricPrimary(e))}</div>
          </div>
          <div class="u1-rank-bottom-line">
            <div class="u1-rank-meta-line">
              ${u}
              ${p}
              <span class="u1-rank-date">${r(f)}</span>
            </div>
            <div class="u1-rank-score-sub">${r(this.renderMetricSub(e))}</div>
          </div>
        </div>
      </div>
    `}render(){if(!this.save||!this.data)return;const e=this.t,t=this.authConfig?.serverLabel||e("ui.auth.serverLabel"),i=io.map(d=>`
        <button
          type="button"
          class="u1-rank-cat-btn ${this.category===d.id?"active":""}"
          data-cat="${d.id}"
        >
          <span>${r(e(d.labelKey))}</span>
        </button>
      `).join("");let o="";if(this.scope==="local")if(this.category==="bySect"){const d=li(this.data.characters);o=`<div class="u1-rank-filter-bar" role="tablist" aria-label="문파 걸러보기">${[`<button type="button" class="u1-rank-filter-pill ${this.sectFilter==="all"?"active":""}" data-sect-filter="all">전체 문파</button>`,...d.map(p=>`
              <button
                type="button"
                class="u1-rank-filter-pill ${this.sectFilter===p.id?"active":""}"
                data-sect-filter="${r(p.id)}"
              >${r(p.sect)}</button>
            `)].join("")}</div>`}else o=`<div class="u1-rank-filter-bar" role="tablist" aria-label="장 걸러보기">${[`<button type="button" class="u1-rank-filter-pill ${this.stageFilter==="all"?"active":""}" data-stage-filter="all">전체 장</button>`,...We.map(l=>`
              <button
                type="button"
                class="u1-rank-filter-pill ${this.stageFilter===l.id?"active":""}"
                data-stage-filter="${r(l.id)}"
              >${l.order}장</button>
            `)].join("")}</div>`;let a="",n="";if(this.scope==="global")a=`
        <div class="u1-rank-locked-card" role="status">
          <div class="u1-rank-locked-icon">${U("lock",28)}</div>
          <span class="u1-test-server-badge">${r(t)}</span>
          <h3 class="u1-rank-locked-title">${r(e("ui.ranking.globalLockedTitle"))}</h3>
          <p class="u1-rank-locked-desc">${r(e("ui.ranking.globalLockedDesc"))}</p>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="switch-local">
            <span>${r(e("ui.ranking.viewMyRecords"))}</span>
          </button>
        </div>
      `;else{const d=xi(this.save,this.nickname,{category:this.category,stageId:this.stageFilter,characterId:this.sectFilter});if(d.length===0){const l=this.category==="fastestClear"?e("ui.ranking.emptyClear"):e("ui.ranking.emptyLocal");a=`
          <div class="u1-rank-empty">
            <div class="u1-rank-empty-icon">${U("trophy",26)}</div>
            <p class="u1-rank-empty-text">${r(l)}</p>
            ${this.callbacks.onStartPlay?`<button type="button" class="u1-btn u1-btn-cta u1-compact-btn" data-action="start-play">${r(e("ui.ranking.startRunBtn"))}</button>`:""}
          </div>
        `}else{a=`
          <div class="u1-rank-list" role="list">
            ${d.map(p=>this.renderRowHtml(p,!1)).join("")}
          </div>
        `;const l=d[0];n=`
          <div class="u1-rank-my-pinned" aria-label="내 최고 기록 고정">
            <div class="u1-rank-pinned-label">${r(e("ui.ranking.myPinnedLabel"))}</div>
            ${this.renderRowHtml(l,!0)}
          </div>
        `}}this.el.innerHTML=`
      <div class="u1-sheet-panel u1-rank-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head u1-rank-head">
          <div class="u1-rank-head-title-wrap">
            <div class="u1-sheet-title">${r(e("ui.ranking.title"))}</div>
            <span class="u1-rank-head-nick">${r(this.nickname)}</span>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(e("ui.common.close"))}">
            ${U("close",18)}
          </button>
        </div>

        <div class="u1-rank-controls">
          <div class="u1-rank-scope-seg" role="tablist" aria-label="순위 범위">
            <button type="button" class="u1-rank-scope-btn ${this.scope==="local"?"active":""}" data-scope="local">
              <span>${r(e("ui.ranking.scopeLocal"))}</span>
            </button>
            <button type="button" class="u1-rank-scope-btn ${this.scope==="global"?"active":""}" data-scope="global">
              ${U("lock",13)}
              <span>${r(e("ui.ranking.scopeGlobal"))}</span>
            </button>
          </div>

          <div class="u1-rank-cat-tabs" role="tablist" aria-label="순위 분류">
            ${i}
          </div>

          ${o}
        </div>

        <div class="u1-sheet-body u1-rank-body">
          ${a}
        </div>

        ${n}
      </div>
    `,Oe(this.el),this.el.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.callbacks.onClose()),this.el.querySelector('[data-action="switch-local"]')?.addEventListener("click",()=>{this.scope="local",this.render()}),this.el.querySelector('[data-action="start-play"]')?.addEventListener("click",()=>{this.callbacks.onClose(),this.callbacks.onStartPlay?.()}),this.el.querySelectorAll("[data-scope]").forEach(d=>{d.addEventListener("click",()=>{const l=d.dataset.scope;l&&l!==this.scope&&(this.scope=l,this.render())})}),this.el.querySelectorAll("[data-cat]").forEach(d=>{d.addEventListener("click",()=>{const l=d.dataset.cat;l&&l!==this.category&&(this.category=l,this.render())})}),this.el.querySelectorAll("[data-stage-filter]").forEach(d=>{d.addEventListener("click",()=>{const l=d.dataset.stageFilter||"all";l!==this.stageFilter&&(this.stageFilter=l,this.render())})}),this.el.querySelectorAll("[data-sect-filter]").forEach(d=>{d.addEventListener("click",()=>{const l=d.dataset.sectFilter||"all";l!==this.sectFilter&&(this.sectFilter=l,this.render())})})}}class ro{el;t;callbacks;isOpen=!1;activeTab="history";codexCat="weapons";achieveCat="all";lastSave=null;lastData=null;achievements=an();constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="41",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.callbacks.onClose()})}open(e,t,i="history"){this.isOpen=!0,this.activeTab=i,this.lastSave=e,this.lastData=t,this.el.style.display="flex",this.render(),this.achievements.length===0&&ga().then(o=>{this.achievements=o,this.isOpen&&this.activeTab==="achievements"&&this.render()})}isOpenModal(){return this.isOpen}close(){this.isOpen&&(this.isOpen=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,i=this.t,o=[["history",i("ui.records.tabHistory")],["codex",i("ui.records.tabCodex")],["achievements",i("ui.records.tabAchieve")],["daily",i("ui.records.tabDaily")]].map(([n,d])=>`<button type="button" class="u1-seg-pill-btn ${this.activeTab===n?"active":""}" data-hub-tab="${n}">${r(d)}</button>`).join("");let a="";this.activeTab==="history"?a=this.renderHistoryBody(e,t):this.activeTab==="codex"?a=this.renderCodexBody(e,t):this.activeTab==="achievements"?a=this.renderAchievementsBody(e,t):a=this.renderDailyBody(e,t),this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${r(i("ui.records.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(i("ui.common.close"))}">
            ${U("close",18)}
          </button>
        </div>

        <div class="u1-seg-pill u1-seg-4" style="margin:0 16px 10px">${o}</div>

        <div class="u1-sheet-body">${a}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(i("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,Oe(this.el),_t(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(n=>{n.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-hub-tab]").forEach(n=>{n.addEventListener("click",()=>{this.activeTab=n.dataset.hubTab,this.activeTab==="achievements"&&this.achievements.length===0&&ga().then(d=>{this.achievements=d,this.isOpen&&this.render()}),this.render()})}),this.el.querySelectorAll("[data-codex-cat]").forEach(n=>{n.addEventListener("click",()=>{this.codexCat=n.dataset.codexCat,this.render()})}),this.el.querySelectorAll("[data-ach-cat]").forEach(n=>{n.addEventListener("click",()=>{this.achieveCat=n.dataset.achCat||"all",this.render()})}),this.el.querySelectorAll("[data-claim-ach]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.claimAch,l=this.achievements.find(u=>u.id===d);if(!l)return;const p=this.callbacks.onClaimAchievement(l);p&&(this.lastSave=p,this.render())})}),this.el.querySelector('[data-action="start-daily"]')?.addEventListener("click",()=>{const n=ai();this.close(),this.callbacks.onStartDaily(n)}),this.el.querySelector('[data-action="empty-play"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onQuickPlay?.()}),this.el.querySelector('[data-action="open-mastery"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onOpenMastery?.()})}renderHistoryBody(e,t){const i=this.t,o=e.stats.bestSurvivalSec>0?Ae(e.stats.bestSurvivalSec):"--:--",a=Math.max(0,...Object.values(e.characterMastery).map(l=>l.score)),n=mt(a,t.meta),d=e.bestRecords.length===0?`
          <div class="u1-empty-card">
            <div class="u1-empty-ico">${U("moon",26)}</div>
            <div class="u1-empty-title">${r(i("ui.records.emptyTitle"))}</div>
            <div class="u1-empty-sub">${r(i("ui.records.emptySub"))}</div>
            ${this.callbacks.onQuickPlay?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="margin-top:6px" data-action="empty-play">
                     ${U("play",15)}
                     <span>${r(i("ui.records.emptyCta"))}</span>
                   </button>`:""}
          </div>
        `:e.bestRecords.slice(0,10).map(l=>{const p=t.characters[l.characterId]??oe[l.characterId],u=p?`${p.sect} ${p.name}`:l.characterId,f=lt(l.stageId),x=l.isDaily?" · 일일":"";return`
                <div class="u1-setting-row">
                  <div style="min-width:0">
                    <div class="u1-setting-name">${r(u)} · ${r(f)}${x}</div>
                    <div class="u1-setting-desc">${Ae(l.elapsedSec)} · ${r(i("ui.hud.kills"))} ${Y(l.kills)} · ${r(i("ui.common.levelPrefix"))} ${l.level}</div>
                  </div>
                  <span class="u1-path-pill ${l.victory?"cleared":""}">${r(l.victory?i("ui.records.victory"):i("ui.records.defeat"))}</span>
                </div>
              `}).join("");return`
      <div class="u1-result-metrics">
        <div class="u1-metric-card">
          <span class="u1-metric-k">${r(i("ui.records.bestSurvival"))}</span>
          <span class="u1-metric-v">${o}</span>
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
      ${d}
    `}renderCodexBody(e,t){const i=this.t,o=[["weapons",i("ui.codex.weapons")],["passives",i("ui.codex.passives")],["evolutions",i("ui.codex.evolutions")],["enemies",i("ui.codex.enemies")]].map(([l,p])=>`<button type="button" class="u1-codex-pill ${this.codexCat===l?"active":""}" data-codex-cat="${l}">${r(p)}</button>`).join("");let a="",n=0,d=0;if(this.codexCat==="enemies"){const l=Object.entries(t.enemies);d=l.length,a=l.map(([p,u])=>{const f=e.discoveredEnemies.includes(p);f&&(n+=1);const x=u.tier==="boss"?"마두":u.tier==="elite"?"정예":"무리";return f?`
            <div class="u1-codex-card">
              <div class="u1-equip-icon" style="${u.tier==="boss"?"background:rgba(224,71,66,0.22);color:#ff9b95":""}">${U("skull",16)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${r(u.name)}</span>
                  <span class="u1-path-pill">${x}</span>
                </div>
                <div class="u1-equip-meta">체력 ${Y(u.hp)} · 공격 ${u.damage} · 이동 ${u.speed}</div>
              </div>
            </div>
          `:`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${U("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${x}</span>
                  </div>
                  <div class="u1-equip-meta">${r(i("ui.codex.unknownEnemy"))}</div>
                </div>
              </div>
            `}).join("")}else{const l=this.codexCat==="weapons"?"weapon":this.codexCat==="passives"?"passive":"evolution",p=Object.entries(t.skills).filter(([,u])=>u.kind===l);d=p.length,a=p.map(([u,f])=>{const x=l==="evolution"&&e.discoveredEvolutions.includes(u)||e.discoveredSkills.includes(u);x&&(n+=1);const k=f.owner?t.characters[f.owner]?.sect??oe[f.owner]?.sect??"":"공용";if(!x){const E=i(l==="evolution"?"ui.codex.unknownEvo":"ui.codex.unknownSkill");return`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${U("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${r(k)}</span>
                  </div>
                  <div class="u1-equip-meta">${r(E)}</div>
                </div>
              </div>
            `}const h=f.evolve&&t.skills[f.evolve.into]?`오의: ${t.skills[f.evolve.into].name}`:f.desc||(f.maxLevel?`최대 ${f.maxLevel}성`:"");return`
            <div class="u1-codex-card">
              <div class="u1-equip-icon ${l==="passive"?"passive":""}">${rt(f.icon||u,28)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${r(f.name)}</span>
                  <span class="u1-path-pill">${r(k)}</span>
                </div>
                <div class="u1-equip-meta">${r(h)}</div>
              </div>
            </div>
          `}).join("")}return`
      <div class="u1-codex-cats">${o}</div>
      <div class="u1-section-label">${r(i("ui.codex.foundLabel",{found:n,total:d}))}</div>
      <div class="u1-codex-list">${a}</div>
    `}renderAchievementsBody(e,t){const i=this.t,o=this.achievements.map(u=>sn(u,e,t.meta)),a=o.filter(u=>u.completed).length,n=tn.map(u=>`<button type="button" class="u1-codex-pill ${this.achieveCat===u.id?"active":""}" data-ach-cat="${u.id}">${r(u.label)}</button>`).join(""),l=[...this.achieveCat==="all"?o:o.filter(u=>u.def.category===this.achieveCat)].sort((u,f)=>{const x=u.completed&&!u.claimed?0:u.completed?2:1,k=f.completed&&!f.claimed?0:f.completed?2:1;return x-k}),p=l.length===0?'<div class="u1-setting-row" style="justify-content:center;color:var(--text-secondary)">업적 데이터를 불러오는 중...</div>':l.map(u=>{const f=Math.round(u.current/Math.max(1,u.target)*100),x=u.def.reward.type==="gold"&&u.def.reward.amount?`+${Y(u.def.reward.amount)}${i("ui.common.silverUnit")}`:u.def.reward.type==="unlockCharacter"&&u.def.reward.id?`${t.characters[u.def.reward.id]?.sect??u.def.reward.id} 해금`:"";let k=`<span class="u1-path-pill">${Y(u.current)}/${Y(u.target)}</span>`;return u.completed&&!u.claimed?k=`<button type="button" class="u1-claim-btn" data-claim-ach="${r(u.def.id)}">${r(i("ui.achieve.claimBtn"))} ${r(x)}</button>`:u.claimed&&(k=`<span class="u1-path-pill cleared">${r(i("ui.achieve.claimed"))}</span>`),`
                <div class="u1-ach-card ${u.completed?"done":""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                    <div style="min-width:0;flex:1">
                      <div class="u1-setting-name">${r(u.def.name)}</div>
                      <div class="u1-setting-desc">${r(u.def.desc)}${x&&!u.completed?` · 보상 ${r(x)}`:""}</div>
                    </div>
                    ${k}
                  </div>
                  <div class="u1-dmg-track" style="margin-top:8px">
                    <div class="u1-dmg-fill" style="width:${f}%;${u.completed?"background:var(--accent-jade)":""}"></div>
                  </div>
                </div>
              `}).join("");return`
      <div class="u1-codex-cats">${n}</div>
      <div class="u1-section-label">${r(i("ui.achieve.progress",{done:a,total:o.length}))}</div>
      <div class="u1-codex-list">${p}</div>
    `}renderDailyBody(e,t){const i=this.t,o=ai(),a=t.characters[o.characterId]??oe[o.characterId]??oe.huashan,n=lt(o.stageId),d=e.dailyRecords[o.dateKey],l=Me(o.characterId,a.color,a.secondaryColor,"avatar",a.name),p=d?`${Ae(d.bestTimeSec)} · ${i("ui.hud.kills")} ${Y(d.bestKills)} (${d.attempts}회 도전)`:i("ui.daily.notTried");return`
      <div class="u1-daily-hero-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
          <span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${r(o.dateKey)}</span>
          <span class="u1-path-pill">${r(i("ui.daily.seedLabel"))} #${o.seed}</span>
        </div>

        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <div style="width:52px;height:52px;flex-shrink:0">${l}</div>
          <div style="min-width:0">
            <div style="font-size:17px;font-weight:800;color:#fff">${r(n)}</div>
            <div style="font-size:12px;font-weight:600;color:var(--text-secondary)">${r(a.sect)} ${r(a.name)} · 은자 보상 +${o.silverBonusPct}%</div>
          </div>
          ${d?.cleared?`<span class="u1-path-pill cleared">${r(i("ui.daily.clearedTag"))}</span>`:""}
        </div>

        <div class="u1-daily-rule-box">
          <div style="font-size:11px;font-weight:700;color:var(--accent-silver)">${r(i("ui.daily.ruleLabel"))}</div>
          <div style="font-size:15px;font-weight:800;color:#fff;margin-top:2px">${r(o.ruleTitle)}</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;line-height:1.4">${r(o.ruleDesc)}</div>
        </div>

        <div class="u1-setting-row" style="margin-top:10px;margin-bottom:12px">
          <span class="u1-setting-desc" style="margin:0">${r(i("ui.daily.bestToday"))}</span>
          <span class="u1-setting-name" style="font-size:13px">${r(p)}</span>
        </div>

        <button type="button" class="u1-btn u1-btn-cta" style="width:100%" data-action="start-daily">
          ${U("play",18)}
          <span>${r(i("ui.daily.startBtn"))}</span>
        </button>
      </div>
    `}}function lo(s,e,t){const i=y=>{const w=y.stats.maxHp??100,_=Math.max(.5,y.stats.damageTakenMult??1),C=y.stats.armor??0,$=y.stats.regen??0,N=y.stats.stillDamagePenalty??0;return w/_+C*16+$*38-N*35},o=y=>{const w=t[y.startSkill],_=Number(w?.base?.damage??12),C=Math.max(.2,Number(w?.base?.cooldown??1)),$=Math.max(1,Number(w?.base?.count??1)),N=_*$/C,T=y.stats.critChance??.05,S=1/Math.max(.5,y.stats.cooldown??1),H=y.stats.might??1,G=y.stats.eliteDamageMult??1,D=y.stats.summonDurationMult??1;return N*H*S*(1+T*.9)*(.7+.3*G)*(.8+.2*D)},a=y=>y.stats.moveSpeed??3.2,n=(y,w,_,C,$)=>{if(_<=w+.001)return Math.round((C+$)/2);const N=Math.max(0,Math.min(1,(y-w)/(_-w)));return Math.round(C+N*($-C))},d=e.map(i),l=e.map(o),p=e.map(a),u=Math.min(70,...d),f=Math.max(162,...d),x=Math.min(...l),k=Math.max(...l),h=Math.min(2.9,...p),E=Math.max(3.6,...p);return{attack:n(o(s),x,k,42,96),survive:n(i(s),u,f,24,96),mobility:n(a(s),h,E,40,96)}}function co(s,e,t,i,o,a,n){const d=li(t.characters),l=Math.max(0,d.findIndex(D=>D.id===i)),p=d[l]??d[0],u=ot(e,p.id,p),f=xt()?d.length:d.filter(D=>ot(e,D.id,D)).length,x=e.characterMastery[p.id],k=mt(x?.score??0,t.meta),h=a(k.nameKey)||k.fallbackName,E=D=>t.skills[D]?.name||ri[D]||D,y=lo(p,d,t.skills),w=Math.round(p.stats.maxHp??100),_=p.unlock.type==="default"?a("ui.charSelect.unlockDefault"):p.unlock.type==="clearStage"&&p.unlock.stage?a("ui.charSelect.unlockStage",{stage:lt(p.unlock.stage)}):a("ui.common.locked"),C=p.color,$=Ht(C,.42),N=Ft(C),T=o>0?"slide-from-right":o<0?"slide-from-left":"",S=d.map((D,b)=>{const L=b===l,A=ot(e,D.id,D);return`<button type="button" class="u1-dot-btn ${L?"active":""} ${A?"":"locked"}" data-char-id="${r(D.id)}" aria-label="${r(D.sect)}"></button>`}).join("");s.innerHTML=`
    <div
      class="u1-screen u1-char-fullbleed-screen"
      style="--sect-color:${r(C)};--sect-glow:${$};--sect-contrast:${N}"
    >
      <!-- Full-bleed top ~62% hero portrait with seamless dark fade into info card -->
      <div class="u1-char-hero-layer ${T}" data-ref="swipeZone">
        ${Me(p.id,C,p.secondaryColor,"fullbleed",`${p.sect} ${p.name}`,!u)}
        <div class="u1-char-hero-sect-wash"></div>
        <div class="u1-char-hero-fade"></div>
        ${u?"":`
              <div class="u1-char-silhouette-badge">
                <div class="u1-char-lock-circle">${U("lock",26)}</div>
                <div class="u1-char-lock-caption">${r(_)}</div>
              </div>
            `}
      </div>

      <!-- Floating Top Navigation (QA-020: single-line title, no '1 / 10' overlapping portrait head!) -->
      <header class="u1-topbar u1-char-topbar">
        <button type="button" class="u1-icon-circle-btn u1-char-top-btn" data-action="back" aria-label="${r(a("ui.common.back"))}">
          ${U("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(a("ui.charSelect.heading"))}</div>
        </div>
        <span class="u1-silver-chip u1-char-top-btn">해금 ${f}/${d.length}</span>
      </header>

      <!-- Inset Swipe Chevrons (always inside viewport bounds, zero right clipping!) -->
      <button type="button" class="u1-swipe-arrow prev" data-action="prev" aria-label="이전 문파">
        ${U("chevronLeft",22)}
      </button>
      <button type="button" class="u1-swipe-arrow next" data-action="next" aria-label="다음 문파">
        ${U("chevronRight",22)}
      </button>

      <!-- Lower Anchored Info Card + Dots + Always-Visible CTA -->
      <div class="u1-char-lower-stack" data-ref="swipeLower">
        <section class="u1-char-info-sheet ${T}">
          <div class="u1-char-head-row">
            <div style="min-width:0;flex:1 1 auto">
              <div class="u1-char-sect-big">${r(p.sect)}</div>
              <div class="u1-char-subname">${r(p.title??"")} ${r(p.name)} · ${r(p.weaponName??"")} · 체력 ${w}</div>
            </div>
            <div class="u1-char-meta-right">
              <button type="button" class="u1-rank-pill u1-rank-pill-btn" data-action="mastery" aria-label="문파 경지 보기">
                ${r(h)} · 경지 ›
              </button>
              <span class="u1-diff-stars" aria-label="${r(a("ui.charSelect.difficulty"))}">${Oi(p.difficulty??1,3)}</span>
            </div>
          </div>

          <div class="u1-char-playstyle-line">${r(p.playstyle??"")}</div>

          <div class="u1-stat-bars">
            <div class="u1-stat-bar-row">
              <span>${r(a("ui.charSelect.statAttack"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill" style="width:${y.attack}%"></div></div>
              <span class="u1-stat-bar-val">${y.attack}</span>
            </div>
            <div class="u1-stat-bar-row">
              <span>${r(a("ui.charSelect.statSurvive"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill" style="width:${y.survive}%"></div></div>
              <span class="u1-stat-bar-val">${y.survive}</span>
            </div>
            <div class="u1-stat-bar-row">
              <span>${r(a("ui.charSelect.statMobility"))}</span>
              <div class="u1-stat-bar-track"><div class="u1-stat-bar-fill" style="width:${y.mobility}%"></div></div>
              <span class="u1-stat-bar-val">${y.mobility}</span>
            </div>
          </div>

          <div class="u1-kit-inline">
            <span class="u1-kit-chip">${r(a("ui.charSelect.startSkill"))}<strong>${r(E(p.startSkill))}</strong></span>
            <span class="u1-kit-chip">${r(a("ui.charSelect.sectSkill"))}<strong>${r(E(p.sectSkill))}</strong></span>
            <span class="u1-kit-chip">${r(a("ui.charSelect.ultimate"))}<strong>${r(E(p.ultimate))}</strong></span>
          </div>
        </section>

        <div class="u1-dots-row" role="tablist" aria-label="문파 목록">
          ${S}
          <span class="u1-dots-index" aria-live="polite">${l+1}/${d.length}</span>
        </div>

        <footer class="u1-char-cta-bar">
          <button
            type="button"
            class="u1-btn u1-btn-glass u1-char-stage-btn"
            data-action="stage-pick"
            ${u?"":"disabled"}
          >
            <span class="u1-char-stage-label">${r(lt(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
            <span class="u1-char-stage-sub">${r(a(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
          </button>
          <button
            type="button"
            class="u1-btn u1-btn-sect u1-grow"
            data-action="confirm"
            ${u?"":"disabled"}
          >
            ${u?U("play",18):U("lock",16)}
            <span>${r(a(u?"ui.charSelect.nextCompanion":"ui.charSelect.lockedBtn"))}</span>
          </button>
        </footer>
      </div>
    </div>
  `,Oe(s);const H=D=>{const b=(l+D+d.length)%d.length;n.onSelectCharacter(d[b].id,D)};s.querySelector('[data-action="prev"]')?.addEventListener("click",()=>H(-1)),s.querySelector('[data-action="next"]')?.addEventListener("click",()=>H(1)),s.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),s.querySelector('[data-action="mastery"]')?.addEventListener("click",()=>{n.onOpenMastery(p.id)}),s.querySelector('[data-action="stage-pick"]')?.addEventListener("click",()=>{u&&n.onConfirm(p.id)}),s.querySelector('[data-action="confirm"]')?.addEventListener("click",()=>{u&&n.onQuickStart(p.id)}),s.querySelectorAll("[data-char-id]").forEach(D=>{D.addEventListener("click",()=>{const b=D.dataset.charId;if(!b||b===p.id)return;const A=d.findIndex(j=>j.id===b)>=l?1:-1;n.onSelectCharacter(b,A)})});const G=D=>{if(!D)return;let b=null;D.addEventListener("pointerdown",L=>{L.target?.closest("button")||(b=L.clientX)}),D.addEventListener("pointerup",L=>{if(b===null)return;const A=L.clientX-b;b=null,Math.abs(A)>=40&&H(A<0?1:-1)})};G(s.querySelector('[data-ref="swipeZone"]')),G(s.querySelector('[data-ref="swipeLower"]'))}function uo(s,e,t,i,o){const a=i.characters[s.characterId]??oe[s.characterId]??oe.huashan,n=We.find($=>$.id===s.stageId)??We[0],d=n.durationSec||720,l=[];if(e&&e.newlyUnlockedStages.length>0){const $=e.newlyUnlockedStages.map(N=>lt(N)).join(", ");l.push(`${$} 해금`)}if(e&&e.newlyUnlockedCharacters.length>0){const $=e.newlyUnlockedCharacters.map(N=>i.characters[N]?.sect??oe[N]?.sect??N).join(", ");l.push(`새 문파 ${$}`)}if(e&&e.rankedUp){const $=o(`meta.rank.${e.newRankId}`),N=a.masteryTraits?.[e.newRankId];l.push(N?.name?`${$} 돌파 (${N.name})`:`${$} 경지 돌파`)}e&&e.newlyUnlockedCostume2.length>0&&l.push("문파 복장 2번"),s.victory&&l.length===0&&l.push(`${n.order}장 수호 완료`),e?.isNewBestTime&&l.length===0&&l.push(`최고 생존 ${Ae(s.elapsedSec)}`);const p=zt(i.meta),u=[];let f=null;for(const $ of p){const N=It(t,$.id),T=oi($,N);if(T!==null)if(t.silver>=T)u.push({name:$.name,cost:T});else{const S=T-t.silver;(!f||S<f.diff)&&(f={name:$.name,diff:S})}}u.sort(($,N)=>$.cost-N.cost);let x="";if(u.length>0){const $=u[0],N=u.length===1?`${$.name} 강화 가능 (보유 ${Y(t.silver)}냥)`:`${$.name} 등 ${u.length}종 강화 가능 (보유 ${Y(t.silver)}냥)`;x=`
      <button type="button" class="u1-next-row actionable" data-action="training">
        <span class="u1-next-badge ready">${r(o("ui.result.nextTrainReady"))}</span>
        <span class="u1-next-text">${r(N)}</span>
        <span class="u1-next-cta">${r(o("ui.result.goTrainingShort"))}</span>
      </button>
    `}else f&&(x=`
      <div class="u1-next-row">
        <span class="u1-next-badge muted">${r(o("ui.result.nextTrainWait"))}</span>
        <span class="u1-next-text">${r(`${f.name}까지 ${Y(f.diff)}냥 남음`)}</span>
      </div>
    `);let k="";const h=t.clearedStages[s.stageId],E=Ua[s.stageId],y=E?i.characters[E]?.sect??oe[E]?.sect??"":"",w=n.order<11?n.order+1:null;if(!s.victory&&!h?.cleared){const $=Math.max(0,d-s.elapsedSec),N=Math.max(1,Math.ceil($/60)),T=w?y?`${w}장·${y} 해금`:`${w}장 해금`:`${n.order}장 수호 완료`;$<=60?k=`${n.bossName} 격파 시 ${T}`:k=`${T}까지 생존 약 ${N}분 더 버티기`}else{const $=w?We.find(X=>X.order===w):null,N=$&&!t.clearedStages[$.id]?.cleared,T=wi(i.meta),H=t.characterMastery[s.characterId]?.score??0,G=mt(H,i.meta),D=T.findIndex(X=>X.id===G.id),b=D>=0&&D<T.length-1?T[D+1]:null,L=h?.clearedDifficulties??[],A=ai(),j=!!t.dailyRecords[A.dateKey]?.cleared;if(N&&$)k=`${$.order}장 ${$.name} 도전하기 (장 고르기에서 선택)`;else if(b&&b.reqScore-H<=800){const X=o(b.nameKey)||b.fallbackName;k=`${a.sect} ${X} 경지까지 ${Y(Math.max(1,b.reqScore-H))}점 남음`}else if(!L.includes("master"))k=`${n.order}장 고수 난이도 도전 (은자 ×1.4)`;else if(!j)k=`오늘의 일일 도전(${A.ruleTitle}) 완료 (+${A.silverBonusPct}% 은자)`;else if(b){const X=o(b.nameKey)||b.fallbackName;k=`${a.sect} ${X} 경지 돌파 도전`}else k=`${n.order}장 생사 난이도 완주 도전 (은자 ×2.0)`}const _=l.length>0?`
        <div class="u1-next-row unlocked">
          <span class="u1-next-badge unlock">${r(o("ui.result.nextUnlockedLabel"))}</span>
          <span class="u1-next-text">${r(l.join(" · "))}</span>
        </div>
      `:"",C=`
    <div class="u1-next-row goal">
      <span class="u1-next-badge goal">${r(o("ui.result.nextGoalLabel"))}</span>
      <span class="u1-next-text">${r(k)}</span>
    </div>
  `;return{html:`
      <section class="u1-next-steps-card" aria-label="${r(o("ui.result.nextStepsTitle"))}">
        <div class="u1-next-steps-title">${r(o("ui.result.nextStepsTitle"))}</div>
        ${_}
        ${x}
        ${C}
      </section>
    `,affordableCount:u.length}}function po(s,e,t,i){const o=wi(t.meta),n=s.characterMastery[e]?.score??0,d=mt(n,t.meta),l=o.findIndex(w=>w.id===d.id),p=l>=0&&l<o.length-1?o[l+1]:null,u=i(d.nameKey)||d.fallbackName;let f=100,x=i("ui.result.masteryMax",{cur:u}),k=`${Y(n)}점`;if(p){const w=Math.max(1,p.reqScore-d.reqScore);f=Math.max(0,Math.min(100,Math.round((n-d.reqScore)/w*100)));const _=i(p.nameKey)||p.fallbackName;x=i("ui.result.masteryNext",{cur:u,next:_}),k=`${Y(n)} / ${Y(p.reqScore)}점`}const h=li(t.characters),E=h.find(w=>!ot(s,w.id));let y="";if(E){const w=E.unlock.type==="clearStage"&&E.unlock.stage?i("ui.charSelect.unlockStage",{stage:lt(E.unlock.stage)}):i("ui.common.locked"),_=s.unlockedCharacters.length,C=Math.round(_/Math.max(1,h.length)*100);y=`
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${r(i("ui.result.nextSectUnlock",{sect:E.sect}))}</span>
          <span class="u1-unlock-meta">${_} / ${h.length} 문파</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill sect" style="width:${C}%"></div>
        </div>
        <div class="u1-unlock-hint">${r(w)}</div>
      </div>
    `}return`
    <section class="u1-unlock-card">
      <div class="u1-unlock-card-title">${r(i("ui.result.unlockProgressTitle"))}</div>
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${r(x)}</span>
          <span class="u1-unlock-meta">${r(k)} (${f}%)</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill" style="width:${f}%"></div>
        </div>
      </div>
      ${y}
    </section>
  `}function ho(s,e,t,i,o,a,n,d){const l=o.characters[e.characterId]??oe[e.characterId]??oe.huashan,p=lt(e.stageId),u=a(`ui.stageSelect.diff.${e.difficultyId}`),f=d||i.profile?.nickname||"",x=Is(i,f,{characterId:e.characterId,stageId:e.stageId,victory:e.victory,elapsedSec:e.elapsedSec,kills:e.kills}),k=!!(t?.isNewBestTime||t?.isNewBestKills||x.isNewPersonalBest),h=`story.${e.stageId}.outro`,E=a(h),y=e.victory&&E!==h?E:"",w=e.damageBreakdown.reduce((I,O)=>I+Math.max(0,O.totalDamage),0),_=[...e.damageBreakdown].sort((I,O)=>O.totalDamage-I.totalDamage),C=Math.max(1,_[0]?.totalDamage??1),$=_[0]??null,N=$&&w>0?Math.round($.totalDamage/w*100):0,T=_.map((I,O)=>{const xe=w>0?Math.round(I.totalDamage/w*100):0,m=Math.max(5,Math.round(I.totalDamage/C*100)),P=I.evolved?`<span class="u1-path-pill" style="background:rgba(255,126,84,0.22);color:#ffb89c">${r(a("ui.levelup.badgeAwaken"))}</span>`:I.kind==="ultimate"?`<span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${r(a("ui.hud.ultimate"))}</span>`:`<span style="font-size:11px;color:var(--text-muted)">${I.level}${r(a("ui.common.starSuffix"))}</span>`;return`
        <div class="u1-dmg-row ${O===0?"top-skill":""}">
          <div class="u1-equip-icon">${rt(I.icon,24)}</div>
          <div style="min-width:0">
            <div style="display:flex;align-items:center;gap:6px">
              <span style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r(I.name)}</span>
              ${P}
            </div>
            <div class="u1-dmg-track">
              <div class="u1-dmg-fill" style="width:${m}%"></div>
            </div>
          </div>
          <div class="u1-dmg-right">
            <div>${ei(I.totalDamage)}</div>
            <div class="u1-dmg-sub">${xe}% · 초당 ${ei(I.dps)}</div>
          </div>
        </div>
      `}).join(""),S=[];if(t?.isNewBestTime&&S.push(a("ui.result.newRecordTime")),t?.isNewBestKills&&S.push(a("ui.result.newRecordKills")),t&&t.newlyUnlockedStages.length>0){const I=t.newlyUnlockedStages.map(O=>lt(O)).join(", ");S.push(`새 장 해금: ${I}`)}if(t&&t.newlyUnlockedCharacters.length>0){const I=t.newlyUnlockedCharacters.map(O=>o.characters[O]?.sect??oe[O]?.sect??O).join(", ");S.push(a("ui.result.newUnlockBanner",{names:I}))}if(t&&t.newlyUnlockedCostume2.length>0&&S.push(a("ui.result.costumeUnlockBanner")),t&&t.rankedUp){const I=a(`meta.rank.${t.newRankId}`);S.push(a("ui.result.rankUpBanner",{rank:I}));const O=l.masteryTraits?.[t.newRankId];O?.name&&S.push(a("ui.result.traitUnlockBanner",{name:O.name,desc:O.desc??""}))}const H=S.length>0?`<div class="u1-result-celebrate">${S.map(I=>`<div class="u1-celebrate-line">✦ ${r(I)}</div>`).join("")}</div>`:"",G=Me(e.characterId,l.color,l.secondaryColor,"avatar",l.name),D=Ja(o.meta),b=e.companionId??null,L=b?o.characters[b]??oe[b]??null:null;let A="";if(L&&b){const I=Gi({...L,id:b},o),O=Me(b,L.color,L.secondaryColor,"avatar",L.name);A=`
      <div class="u1-result-mode-badge ally" style="--ally-color:${r(L.color)}">
        <span class="u1-result-mode-avatar">${O}</span>
        <span class="u1-result-mode-pill">${r(a("ui.result.modeCompanion"))}</span>
        <strong class="u1-result-mode-name">${r(L.sect)} ${r(L.name)}</strong>
        <span class="u1-result-mode-meta">${r(I.skillName)} · ${D.intervalMin}분마다 합격기</span>
      </div>
    `}else A=`
      <div class="u1-result-mode-badge solo">
        <span class="u1-result-mode-pill solo">${r(a("ui.result.modeSolo"))}</span>
        <span class="u1-result-mode-meta">은자 +${D.silverPct}% · 경험 +${D.xpPct}% · 절초 충전 +${D.ultPct}%</span>
      </div>
    `;const j=[];x.fastestClearRank!==null&&j.push(`장 최단 돌파 ${x.fastestClearRank}위`),x.bestTimeRank!==null&&j.push(`최고 생존 ${x.bestTimeRank}위`),x.mostKillsRank!==null&&j.push(`최다 처치 ${x.mostKillsRank}위`);const X=k||j.length>0?`
      <div class="u1-result-rank-card ${k?"is-best":""}">
        ${k?`<div class="u1-result-pb-banner">${U("trophy",15)}<span>${r(a("ui.result.personalBestBanner"))}</span></div>`:""}
        <div class="u1-result-rank-row">
          <div class="u1-result-rank-info">
            <span class="u1-result-rank-label">${r(a("ui.result.localRankLabel"))}</span>
            <strong class="u1-result-rank-values">${r(j.length>0?j.join(" · "):`총 ${x.totalLocalRuns}판 기록`)}</strong>
          </div>
          ${n.onRanking?`<button type="button" class="u1-btn u1-btn-glass u1-result-rank-btn" data-action="ranking">${U("trophy",13)}<span>${r(a("ui.ranking.title"))}</span></button>`:""}
        </div>
      </div>
    `:"",Z=Math.max(0,Math.floor(e.maxCombo??0)),de=Math.max(0,Math.round(e.damageTaken??0)),he=uo(e,t,i,o,a),ue=po(i,e.characterId,o,a);s.innerHTML=`
    <div class="u1-screen u1-modern-bg u1-result-screen ${e.victory?"victory":"defeat"}">
      <div class="u1-result-rays" aria-hidden="true"></div>

      <header class="u1-result-hero">
        <span class="u1-result-tag">${r(p)} · ${r(u)}${f?` · ${r(f)}`:""}</span>
        <div class="u1-result-head-flex">
          <div class="u1-result-avatar-wrap">${G}</div>
          <div style="text-align:left;min-width:0">
            <h2 class="u1-result-title">${r(e.victory?a("ui.result.victoryTitle"):a("ui.result.defeatTitle"))}</h2>
            <div class="u1-result-sub">${r(`${l.sect} ${l.name} · `)}${r(e.victory?a("ui.result.victorySub"):a("ui.result.defeatSub"))}</div>
          </div>
        </div>
        ${A}
        ${y?`<p class="u1-result-outro">“${r(y)}”</p>`:""}
      </header>

      <div class="u1-scroll-body">
        ${X}
        ${H}

        <div class="u1-result-metrics">
          <div class="u1-metric-card ${t?.isNewBestTime?"new-record":""}">
            <span class="u1-metric-k">${r(a("ui.result.survivalTime"))}${t?.isNewBestTime?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v">${Ae(e.elapsedSec)}</span>
          </div>
          <div class="u1-metric-card ${t?.isNewBestKills?"new-record":""}">
            <span class="u1-metric-k">${r(a("ui.result.kills"))}${t?.isNewBestKills?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v">${Y(e.kills)}</span>
          </div>
          <div class="u1-metric-card">
            <span class="u1-metric-k">${r(a("ui.result.silver"))}</span>
            <span class="u1-metric-v silver">+${Y(e.silverEarned)}${r(a("ui.common.silverUnit"))}</span>
          </div>
          <div class="u1-metric-card">
            <span class="u1-metric-k">${r(a("ui.result.levelReached"))}</span>
            <span class="u1-metric-v">${r(a("ui.common.levelPrefix"))} ${e.level}</span>
          </div>
        </div>

        ${he.html}

        <!-- U1_5 Run Summary Card: Top Skill / Max Combo / Damage Taken -->
        <section class="u1-summary-strip" aria-label="${r(a("ui.result.summaryTitle"))}">
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${r(a("ui.result.bestSkill"))}</span>
            <span class="u1-summary-v">${$?r($.name):"-"}</span>
            <span class="u1-summary-sub">${$?`${N}%`:""}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${r(a("ui.result.maxCombo"))}</span>
            <span class="u1-summary-v">${Y(Z)}</span>
            <span class="u1-summary-sub">${r(a("ui.hud.comboUnit"))}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${r(a("ui.result.damageTaken"))}</span>
            <span class="u1-summary-v">${Y(de)}</span>
            <span class="u1-summary-sub">체력</span>
          </div>
        </section>

        ${ue}

        <section class="u1-dmg-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span style="font-size:13px;font-weight:800;color:#fff">${r(a("ui.result.damageTableTitle"))}</span>
            <span style="font-size:11px;font-weight:700;color:var(--text-muted)">총 ${ei(w)}</span>
          </div>
          ${T}
        </section>
      </div>

      <footer class="u1-sticky-bottom u1-result-cta-stack">
        <button type="button" class="u1-btn u1-btn-cta u1-result-primary-cta" data-action="retry">
          ${U("play",20)}
          <span>${r(a("ui.result.oneMore"))}</span>
        </button>
        <div class="u1-result-secondary-row">
          <button type="button" class="u1-btn u1-btn-glass" data-action="training" style="position:relative">
            ${U("training",16)}
            <span>${r(a("ui.result.goTraining"))}</span>
            ${he.affordableCount>0?'<span class="u1-btn-badge-dot" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-btn u1-btn-glass" data-action="title">
            <span>${r(a("ui.result.goTitle"))}</span>
          </button>
        </div>
      </footer>
    </div>
  `,Oe(s),_t(s),s.querySelector('[data-action="retry"]')?.addEventListener("click",n.onRetry),s.querySelectorAll('[data-action="training"]').forEach(I=>{I.addEventListener("click",n.onTraining)}),s.querySelector('[data-action="title"]')?.addEventListener("click",n.onTitle),s.querySelector('[data-action="ranking"]')?.addEventListener("click",()=>n.onRanking?.())}const fo=["normal","master","lethal"];function go(s){return s<=3?1:s<=7?2:3}function mo(s,e,t){const i=e?e.startsWith("boss_")?e:`boss_${e}`:null,o=i?Jt(`${i}_face`)??Jt(i)??(e?Jt(e):null):null,a=s===11?"#ff4a42":t?"#e56b60":"#7b87a8";let n="";switch(s){case 1:n=`<path d="M5 17 Q20 8 35 17 Q20 20 5 17 Z" fill="#0d0f1a"/><path d="M13 19 L27 19 L29 36 L11 36 Z" fill="#0d0f1a"/><path d="M28 14 L36 30" stroke="${a}" stroke-width="2.2" stroke-linecap="round"/>`;break;case 2:n=`<path d="M11 9 Q20 6 29 9 L31 24 Q20 35 9 24 Z" fill="#0d0f1a"/><path d="M14 17 Q16.5 15 19 17 M21 17 Q23.5 15 26 17" stroke="${a}" stroke-width="1.8" fill="none"/><path d="M15 25 Q20 28 25 25" stroke="${a}" stroke-width="1.6" fill="none"/>`;break;case 3:n=`<path d="M11 8 L15 15 L25 15 L29 8 L28 19 L34 36 L6 36 L12 19 Z" fill="#0d0f1a"/><circle cx="16.5" cy="20" r="1.7" fill="${a}"/><circle cx="23.5" cy="20" r="1.7" fill="${a}"/>`;break;case 4:n=`<circle cx="14" cy="14" r="4.5" fill="#0d0f1a"/><path d="M7 36 L10 20 L18 20 L20 36 Z" fill="#0d0f1a"/><circle cx="26" cy="14" r="4.5" fill="#171b2d"/><path d="M20 36 L22 20 L30 20 L33 36 Z" fill="#171b2d"/><path d="M20 8 L20 35" stroke="${a}" stroke-width="1.4" stroke-dasharray="2 2"/>`;break;case 5:n='<path d="M20 7 Q30 10 30 23 L33 36 L7 36 L10 23 Q10 10 20 7 Z" fill="#0d0f1a"/><circle cx="20" cy="21" r="3.2" fill="#4ade80" opacity="0.88"/>';break;case 6:n='<rect x="10" y="9" width="20" height="4.5" rx="1.5" fill="#0d0f1a"/><path d="M13 13.5 L27 13.5 L31 36 L9 36 Z" fill="#0d0f1a"/><rect x="18.2" y="13.5" width="3.6" height="10" rx="1" fill="#fbbf24"/>';break;case 7:n=`<path d="M20 20 C13 9 4 11 7 20 C9 25 14 25 20 23 C26 25 31 25 33 20 C36 11 27 9 20 20 Z" fill="#0d0f1a"/><path d="M17 24 L11 35 L20 30 L29 35 L23 24 Z" fill="#0d0f1a"/><circle cx="20" cy="18" r="2.2" fill="${a}"/>`;break;case 8:n=`<path d="M15 8 Q28 20 15 32" stroke="#0d0f1a" stroke-width="3.2" fill="none" stroke-linecap="round"/><line x1="15" y1="9" x2="15" y2="31" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/><line x1="8" y1="20" x2="33" y2="20" stroke="${a}" stroke-width="2"/><polygon points="35,20 30,17 30,23" fill="${a}"/>`;break;case 9:n=`<circle cx="20" cy="11" r="4.5" fill="#0d0f1a"/><path d="M4 22 Q20 14 36 22 L33 36 L7 36 Z" fill="#0d0f1a"/><path d="M15 24 L25 24" stroke="${a}" stroke-width="2" stroke-linecap="round"/>`;break;case 10:n=`<path d="M12 11 L20 16 L28 11 L32 36 L8 36 Z" fill="#0d0f1a"/><circle cx="20" cy="12" r="3.8" fill="#0d0f1a"/><line x1="31" y1="6" x2="31" y2="36" stroke="${a}" stroke-width="2"/>`;break;default:n='<circle cx="20" cy="18" r="13" fill="#e03a34" opacity="0.45"/><path d="M9 14 L14 9 L20 13 L26 9 L31 14 L29 22 L35 36 L5 36 L11 22 Z" fill="#0b0812"/><circle cx="16.5" cy="19.5" r="1.8" fill="#ffe08a"/><circle cx="23.5" cy="19.5" r="1.8" fill="#ffe08a"/>';break}const d=o?`<img class="u1-stage-boss-img" src="${r(o)}" alt="" decoding="async" loading="lazy"/>`:"";return`
    <div class="u1-stage-boss-chip ${s===11?"finale":""}" aria-hidden="true">
      <svg viewBox="0 0 40 40" class="u1-stage-boss-svg">
        <defs>
          <radialGradient id="sbBg${s}" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stop-color="${a}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#0b0e1a" stop-opacity="0.96"/>
          </radialGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#sbBg${s})"/>
        ${n}
      </svg>
      ${d}
    </div>
  `}function bo(s,e,t,i,o,a,n,d){const l=mn(t.stages),p=l.find(S=>S.id===o)??l[0],u=t.characters[i]??oe[i],f=u?.color??"#e58aa5",x=Ht(f,.34),k=Ft(f),h=xt(),E=l.filter(S=>e.clearedStages[S.id]?.cleared).length,w=ha(e,p.order,t.stages[p.id]),_=fo.map(S=>`
      <button type="button" class="u1-seg-pill-btn ${S===a?"active":""}" data-diff-id="${S}">
        ${r(n(`ui.stageSelect.diff.${S}`))}
      </button>
    `).join(""),C=l.map((S,H)=>{const G=t.stages[S.id],D=ha(e,S.order,G),b=e.clearedStages[S.id],L=S.id===p.id,A=Math.round(S.durationSec/60),j=go(S.order),X=b?.clearedDifficulties?.length??(b?.cleared?1:0),Z=H%2===1?"bend-right":"bend-left",de=S.order===11,he=b?.cleared?U("check",13):D?String(S.order):U("lock",11);let ue="";b?.cleared?ue=`<span class="u1-path-pill cleared">${r(n("ui.common.cleared"))} ${Oi(X,3)}</span>`:D?ue=`<span class="u1-path-pill u1-tier-stars" aria-label="위험도">${Oi(j,3)}</span>`:ue=`<span class="u1-path-pill">${r(n("ui.common.locked"))}</span>`;let I="";if(!D&&S.order>1){const Ee=`ch${String(S.order-1).padStart(2,"0")}`,Ie=lt(Ee),ce=e.clearedStages[Ee],we=l[S.order-2]?.durationSec??720,Fe=ce&&ce.bestTimeSec>0?` (최고 ${Ae(ce.bestTimeSec)} / ${Ae(we)})`:"";I=`<div class="u1-path-lock-note">${r(`${Ie}에서 새벽까지 버티면 해금${Fe}`)}</div>`}const O=b&&b.bestTimeSec>0?`<div class="u1-path-best">${r(n("ui.common.bestRecord"))} ${Ae(b.bestTimeSec)} · ${r(n("ui.hud.kills"))} ${Y(b.bestKills)}</div>`:I,xe=G?.boss,m=xe&&t.enemies[xe]?.name||S.bossName,P=mo(S.order,xe,D),$e=Ue(`${S.id}_thumb`)??Ue(`${S.id}_1`),te=`<div class="u1-path-card-art${$e?" loaded":""}" data-story-art="${r(S.id)}"${$e?` style="background-image:url('${r($e)}')"`:""} aria-hidden="true"></div>`,ke=de?`<div class="u1-finale-crown-badge">${r(n("ui.stageSelect.finaleBadge"))}</div>`:"";return`
        <div class="u1-path-node-wrap ${Z} ${de?"finale":""} ${L?"selected":""} ${b?.cleared?"cleared":""} ${D?"":"locked"}">
          <div class="u1-path-dot">${he}</div>
          <button type="button" class="u1-path-card${$e?" has-story-art":""}" data-stage-id="${r(S.id)}" aria-current="${L?"true":"false"}">
            ${te}
            ${ke}
            <div class="u1-path-card-body">
              ${P}
              <div class="u1-path-card-copy">
                <div class="u1-path-card-head">
                  <span class="u1-path-title">${S.order}장 · ${r(S.name)}</span>
                  ${ue}
                </div>
                <div class="u1-path-story">${r(S.storyLine)}</div>
                <div class="u1-path-meta">
                  <span>${r(n("ui.stageSelect.bossLabel"))} ${r(m)}</span>
                  <span>${A}${r(n("ui.common.minUnit"))}</span>
                  <span>${r(S.guardianSect)}</span>
                </div>
                ${O}
              </div>
            </div>
          </button>
        </div>
      `}).join(""),$=w?`${p.order}장 · ${n("ui.stageSelect.startRun")}`:`${p.order-1}장에서 새벽까지 버티면 해금`,N=s.querySelector(".u1-scroll-body")?.scrollTop??0;s.innerHTML=`
    <div
      class="u1-screen u1-modern-bg"
      style="--sect-color:${r(f)};--sect-glow:${x};--sect-contrast:${k}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${r(n("ui.common.back"))}">
          ${U("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(n("ui.stageSelect.heading"))}</div>
          <div class="u1-topbar-sub">${r(h?"전 산문 개방 (11/11장)":n("ui.stageSelect.mapProgress",{cleared:E,total:l.length}))}</div>
        </div>
        ${u?`<span class="u1-silver-chip" style="color:${r(f)}">${r(u.name)}</span>`:'<span style="width:48px"></span>'}
      </header>

      <div class="u1-seg-pill" role="radiogroup" aria-label="${r(n("ui.stageSelect.difficultyLabel"))}">
        ${_}
      </div>
      <div class="u1-diff-caption">${r(n(`ui.stageSelect.diffDesc.${a}`))}</div>

      <div class="u1-scroll-body">
        <div class="u1-path-list u1-road-map">${C}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start" ${w?"":"disabled"}>
          ${U("play",18)}
          <span>${r($)}</span>
        </button>
      </footer>
    </div>
  `;const T=s.querySelector(".u1-scroll-body");T&&(N>0?T.scrollTop=N:p.order>=5&&window.requestAnimationFrame(()=>{s.querySelector('[aria-current="true"]')?.scrollIntoView({block:"center"})})),s.querySelectorAll(".u1-stage-boss-img").forEach(S=>{const H=S.closest(".u1-stage-boss-chip"),G=()=>{S.classList.add("loaded"),H?.classList.add("has-real-portrait")};S.addEventListener("load",G),S.addEventListener("error",()=>S.remove()),S.complete&&S.naturalWidth>0&&G()}),At(()=>{s.isConnected&&s.querySelectorAll("[data-story-art]").forEach(S=>{if(S.classList.contains("loaded"))return;const H=S.dataset.storyArt;if(!H)return;const G=Ue(`${H}_thumb`)??Ue(`${H}_1`);G&&(S.style.backgroundImage=`url("${G}")`,S.classList.add("loaded"),S.closest(".u1-path-card")?.classList.add("has-story-art"))})}),s.querySelectorAll("[data-diff-id]").forEach(S=>{S.addEventListener("click",()=>{const H=S.dataset.diffId;H&&d.onSelectDifficulty(H)})}),s.querySelectorAll("[data-stage-id]").forEach(S=>{S.addEventListener("click",()=>{const H=S.dataset.stageId;H&&d.onSelectStage(H)})}),s.querySelector('[data-action="back"]')?.addEventListener("click",d.onBack),s.querySelector('[data-action="start"]')?.addEventListener("click",()=>{w&&d.onStartRun(p.id,a)})}const xo=["full","reduced","off"],vo=["auto","low","medium","high"],yo=["normal","large","xlarge"],ko=["low","normal","high"],Zi=[{id:"red",hex:"#e54840"},{id:"orange",hex:"#ff8c24"},{id:"cyan",hex:"#22d3ee"},{id:"yellow",hex:"#facc15"}];class wo{el;t;callbacks;openState=!1;allowReset=!1;confirmReset=!1;importDrawerOpen=!1;statusNotice="";statusIsError=!1;nicknameNotice="";nicknameNoticeErr=!1;nicknameDraft="";nicknameComposing=!1;settings=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="42",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",i=>{i.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t){this.openState=!0,this.allowReset=t,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.statusIsError=!1,this.nicknameNotice="",this.nicknameNoticeErr=!1,this.nicknameDraft=this.callbacks.getAuthInfo?.().session.displayName||"",this.settings={...e},this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.el.style.display="none",this.el.innerHTML="")}updateSetting(e){this.settings&&(this.settings={...this.settings,...e},this.callbacks.onChange({...this.settings}),this.render())}render(){if(!this.settings)return;const e=this.settings,t=this.t,i=xo.map(b=>`
        <button type="button" class="u1-mini-seg-btn ${e.screenShake===b?"active":""}" data-shake="${b}">
          ${r(t(`ui.settings.shake.${b}`))}
        </button>
      `).join(""),o=vo.map(b=>`
        <button type="button" class="u1-mini-seg-btn ${e.quality===b?"active":""}" data-quality="${b}">
          ${r(t(`ui.settings.quality.${b}`))}
        </button>
      `).join(""),a=yo.map(b=>`
        <button type="button" class="u1-mini-seg-btn ${e.textScale===b?"active":""}" data-text-scale="${b}">
          ${r(t(`ui.settings.textScale.${b}`))}
        </button>
      `).join(""),n=ko.map(b=>`
        <button type="button" class="u1-mini-seg-btn ${e.swipeDashSensitivity===b?"active":""}" data-swipe-sens="${b}" ${e.swipeDashEnabled?"":"disabled"}>
          ${r(t(`ui.settings.swipeSens.${b}`))}
        </button>
      `).join(""),d=Zi.map(b=>`
        <button
          type="button"
          class="u1-rim-swatch-btn ${e.colorblindEnemyRim===b.id?"active":""}"
          data-enemy-rim="${b.id}"
          aria-pressed="${e.colorblindEnemyRim===b.id}"
        >
          <span class="u1-rim-dot" style="background:${b.hex};box-shadow:0 0 8px ${b.hex}"></span>
          <span>${r(t(`ui.settings.rim.${b.id}`))}</span>
        </button>
      `).join(""),l=eo(),p=Xi(),u=as(),f=this.callbacks.onOpenHelp?`
        <div class="u1-section-label">${r(t("ui.settings.helpSection"))}</div>
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-help">
            ${U("records",15)}
            <span>${r(t("ui.settings.openHelp"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-credits">
            ${U("trophy",15)}
            <span>${r(t("ui.settings.openCredits"))}</span>
          </button>
        </div>
      `:"",x=`
      <div class="u1-section-label">${r(t("ui.settings.pwaSection"))}</div>
      <div class="u1-save-btn-row">
        <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="fullscreen">
          ${U("fullscreen",16)}
          <span>${r(t(l?"ui.settings.exitFullscreen":"ui.settings.fullscreen"))}</span>
        </button>
        ${p?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-action="install-pwa">
                 ${U("download",16)}
                 <span>${r(t("ui.settings.installApp"))}</span>
               </button>`:""}
      </div>
      ${u?"":`<div class="u1-pwa-guide-line">${r(t(p?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</div>`}
    `,k=this.importDrawerOpen?`
        <div class="u1-import-drawer">
          <div class="u1-setting-desc" style="margin-bottom:6px">${r(t("ui.settings.importHint"))}</div>
          <div class="u1-save-btn-row" style="margin-bottom:6px">
            <label class="u1-btn u1-btn-glass u1-compact-btn" style="cursor:pointer">
              ${U("upload",15)}
              <span>${r(t("ui.settings.importFile"))}</span>
              <input type="file" accept=".json,application/json" data-ref="importFile" style="display:none"/>
            </label>
          </div>
          <textarea class="u1-save-textarea" data-ref="importText" rows="3" placeholder="내보낸 저장 기록을 여기에 붙여 넣으시오"></textarea>
          <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="width:100%;margin-top:6px" data-action="apply-import">
            <span>${r(t("ui.settings.importApply"))}</span>
          </button>
        </div>
      `:"",h=this.callbacks.getAuthInfo?.(),E=h?.session.displayName||t("ui.settings.accountGuest"),y=h?.config.serverLabel||t("ui.auth.serverLabel"),w=this.nicknameDraft||E,_=ti(w),C=this.nicknameNotice?`<div class="u1-settings-notice ${this.nicknameNoticeErr?"error":""}" data-ref="nickNotice">${r(this.nicknameNotice)}</div>`:"",$=`
      <div class="u1-section-label">${r(t("ui.settings.accountSection"))}</div>
      <div class="u1-account-card">
        <div class="u1-account-info">
          <div class="u1-account-name-row">
            <strong class="u1-account-name">${r(E)}</strong>
            ${y?`<span class="u1-test-server-badge compact">${r(y)}</span>`:""}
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
            <span class="u1-nick-count ${_>Ke?"over":""}" data-ref="settingsNickCount">${_} / ${Ke}자</span>
          </div>
          <div class="u1-settings-nick-row">
            <input
              type="text"
              class="u1-nick-input u1-settings-nick-input"
              data-ref="settingsNickInput"
              value="${r(w)}"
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
          ${C}
        </div>
      `:""}
    `,N=this.statusNotice?`<div class="u1-settings-notice ${this.statusIsError?"error":""}">${r(this.statusNotice)}</div>`:"",T=this.allowReset?`
        <div class="u1-section-label">${r(t("ui.settings.dataSection"))}</div>
        ${N}
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="export-save">
            ${U("download",15)}
            <span>${r(t("ui.settings.exportSave"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="toggle-import">
            ${U("upload",15)}
            <span>${r(t("ui.settings.importSave"))}</span>
          </button>
        </div>
        ${k}
        <button type="button" class="u1-btn ${this.confirmReset?"u1-btn-danger":"u1-btn-glass"} u1-compact-btn" style="width:100%;margin-top:6px" data-action="reset-save">
          <span>${r(this.confirmReset?t("ui.settings.resetConfirm"):t("ui.settings.resetSave"))}</span>
        </button>
      `:"";this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${r(t("ui.settings.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${r(t("ui.common.close"))}">
            ${U("close",18)}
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
            <div class="u1-mini-seg u1-mini-seg-full">${a}</div>
          </div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${r(t("ui.settings.colorblindRim"))}</span>
            <div class="u1-rim-swatches">${d}</div>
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

          ${ts(t)}

          ${f}
          ${x}
          ${$}
          ${T}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${r(t("ui.common.confirm"))}</span>
          </button>
        </div>
      </div>
    `,this.el.querySelectorAll('[data-action="close"]').forEach(b=>{b.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-toggle]").forEach(b=>{b.addEventListener("click",()=>{const L=b.dataset.toggle;this.settings&&this.updateSetting({[L]:!this.settings[L]})})}),this.el.querySelectorAll("[data-swipe-sens]").forEach(b=>{b.addEventListener("click",()=>{const L=b.dataset.swipeSens;this.updateSetting({swipeDashSensitivity:L})})}),this.el.querySelectorAll("[data-range]").forEach(b=>{b.addEventListener("input",()=>{const L=b.dataset.range,A=Math.max(0,Math.min(1,Number(b.value)/100));if(!this.settings)return;this.settings={...this.settings,[L]:A},this.callbacks.onChange({...this.settings});const j=b.previousElementSibling;if(j){const X=t(L==="sfxVolume"?"ui.settings.sfx":"ui.settings.music");j.textContent=`${X} (${Math.round(A*100)}%)`}})}),this.el.querySelectorAll("[data-shake]").forEach(b=>{b.addEventListener("click",()=>{const L=b.dataset.shake;this.updateSetting({screenShake:L})})}),this.el.querySelectorAll("[data-quality]").forEach(b=>{b.addEventListener("click",()=>{const L=b.dataset.quality;this.updateSetting({quality:L})})}),this.el.querySelectorAll("[data-text-scale]").forEach(b=>{b.addEventListener("click",()=>{const L=b.dataset.textScale;this.updateSetting({textScale:L})})}),this.el.querySelectorAll("[data-enemy-rim]").forEach(b=>{b.addEventListener("click",()=>{const L=b.dataset.enemyRim;this.updateSetting({colorblindEnemyRim:L})})}),this.el.querySelector('[data-action="open-help"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("controls")}),this.el.querySelector('[data-action="open-credits"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("credits")}),this.el.querySelector('[data-action="link-google"]')?.addEventListener("click",()=>{Promise.resolve(this.callbacks.onLinkGoogle?.()??t("ui.auth.googleSoon")).then(b=>{this.statusNotice=b||t("ui.auth.googleSoon"),this.statusIsError=!1,this.openState&&this.render()})});const S=this.el.querySelector('[data-ref="settingsNickInput"]'),H=this.el.querySelector('[data-ref="settingsNickCount"]'),G=b=>{this.nicknameDraft=b;const L=ti(b);H&&(H.textContent=`${L} / ${Ke}자`,H.classList.toggle("over",L>Ke))};S&&(S.addEventListener("compositionstart",()=>{this.nicknameComposing=!0}),S.addEventListener("compositionend",()=>{this.nicknameComposing=!1,G(S.value)}),S.addEventListener("input",()=>{G(S.value)}),S.addEventListener("keydown",b=>{b.key==="Enter"&&!this.nicknameComposing&&(b.preventDefault(),this.el.querySelector('[data-action="settings-nick-save"]')?.click())})),this.el.querySelector('[data-action="settings-nick-random"]')?.addEventListener("click",()=>{const b=Ba(this.nicknameDraft);this.nicknameDraft=b,S&&(S.value=b,G(b))}),this.el.querySelector('[data-action="settings-nick-save"]')?.addEventListener("click",()=>{if(this.nicknameComposing)return;const b=S?S.value:this.nicknameDraft,L=gt(b);if(!L.valid||!L.cleaned){this.nicknameNotice=L.error||t("ui.nickname.invalidFallback"),this.nicknameNoticeErr=!0,this.render();return}Promise.resolve(this.callbacks.onChangeNickname?.(L.cleaned)).then(A=>{A&&A.ok?(this.nicknameDraft=A.nickname||L.cleaned||this.nicknameDraft,this.nicknameNotice=t("ui.nickname.savedDone",{name:this.nicknameDraft}),this.nicknameNoticeErr=!1):(this.nicknameNotice=A?.error||t("ui.nickname.invalidFallback"),this.nicknameNoticeErr=!0),this.openState&&this.render()})}),this.el.querySelector('[data-action="fullscreen"]')?.addEventListener("click",()=>{to().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="install-pwa"]')?.addEventListener("click",()=>{ss().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="export-save"]')?.addEventListener("click",()=>{const b=this.callbacks.onExportSave();try{const L=new Blob([b],{type:"application/json"}),A=URL.createObjectURL(L),j=document.createElement("a");j.href=A,j.download="gupa-survivors-save.json",document.body.appendChild(j),j.click(),j.remove(),window.setTimeout(()=>URL.revokeObjectURL(A),1e3)}catch{}navigator.clipboard?.writeText&&navigator.clipboard.writeText(b).catch(()=>{}),this.statusNotice=t("ui.settings.exportDone"),this.statusIsError=!1,this.render()}),this.el.querySelector('[data-action="toggle-import"]')?.addEventListener("click",()=>{this.importDrawerOpen=!this.importDrawerOpen,this.statusNotice="",this.render()});const D=this.el.querySelector('[data-ref="importFile"]');D?.addEventListener("change",()=>{const b=D.files?.[0];b&&b.text().then(L=>{const A=this.el.querySelector('[data-ref="importText"]');A&&(A.value=L)})}),this.el.querySelector('[data-action="apply-import"]')?.addEventListener("click",()=>{const L=this.el.querySelector('[data-ref="importText"]')?.value.trim()??"";if(!L){this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render();return}this.callbacks.onImportSave(L)?(this.importDrawerOpen=!1,this.statusNotice=t("ui.settings.importSuccess"),this.statusIsError=!1,this.render()):(this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render())}),this.el.querySelector('[data-action="reset-save"]')?.addEventListener("click",()=>{this.confirmReset?(this.confirmReset=!1,this.callbacks.onResetSave()):(this.confirmReset=!0,this.render())})}}function Ta(s,e){return s===0?`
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
    `:s===1?`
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
  `}function So(s,e,t,i,o,a){const n=We.find(w=>w.id===e)??We[0],d=i.characters[t]??oe[t]??oe.huashan,l=d.color,p=Ht(l,.38),u=Ft(l),f=[1,2,3].map(w=>{const _=`story.${e}.cut${w}`,C=o(_);return C!==_?C:w===1?`${n.order}장 ${n.name}. 붉은 달빛이 산문을 덮쳤다.`:w===2?`마두 ${n.bossName}의 무리가 사방에서 밀려온다.`:`${d.sect} ${d.name}, 동이 틀 때까지 이 자리를 지켜 내라.`}),x=e==="ch01"||!!(Ue(`${e}_2`)||Ue(`${e}_3`));let k=0;function h(w,_,C){At(()=>{if(!_||!_.isConnected)return;const N=Ue(C);if(!N||_.querySelector("img"))return;const T=document.createElement("img");T.className="u1-story-photo",T.alt="",T.decoding="async",T.onload=()=>{T.classList.add("loaded"),w?.classList.add("has-story-photo")},T.onerror=()=>T.remove(),T.src=N,_.appendChild(T)})}function E(){const w=f.map((L,A)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${A===0?"active":""}" data-seg="${A}"></div></div>`).join("");s.innerHTML=`
      <div
        class="u1-screen u1-story-screen is-single-art"
        style="--sect-color:${r(l)};--sect-glow:${p};--sect-contrast:${u}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns single-art" data-ref="kenBurns">
            ${Ta(0,l)}
          </div>
          <div class="u1-story-disciple-wrap u1-story-disciple-hidden" data-ref="discipleWrap">
            ${Me(d.id??t,l,d.secondaryColor,"hero",d.name,!1)}
          </div>
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${w}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${n.order}장 · ${r(n.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${r(o("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num" data-ref="stepNum">1 / ${f.length}</span>
            <span class="u1-story-tap-hint" data-ref="tapHint">${r(o("ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text" data-ref="storyText">${r(f[0])}</p>
          <div data-ref="beginSlot"></div>
        </footer>
      </div>
    `,Oe(s);const _=s.querySelector(".u1-story-stage"),C=s.querySelector('[data-ref="kenBurns"]');h(_,C,`${e}_1`);const $=s.querySelector('[data-ref="stepNum"]'),N=s.querySelector('[data-ref="tapHint"]'),T=s.querySelector('[data-ref="storyText"]'),S=s.querySelector('[data-ref="beginSlot"]'),H=s.querySelector('[data-ref="discipleWrap"]'),G=s.querySelectorAll("[data-seg]"),D=()=>{const L=k===f.length-1;G.forEach((A,j)=>{A.classList.toggle("done",j<k),A.classList.toggle("active",j===k)}),$&&($.textContent=`${k+1} / ${f.length}`),N&&(N.textContent=o(L?"ui.story.begin":"ui.story.tapToNext")),T&&(T.classList.remove("u1-story-line-enter"),T.offsetWidth,T.textContent=f[k],T.classList.add("u1-story-line-enter")),H&&H.classList.toggle("u1-story-disciple-hidden",!L),S&&(S.innerHTML=L?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
               <span>${r(o("ui.story.begin"))}</span>
             </button>`:"",S.querySelector('[data-action="next"]')?.addEventListener("click",A=>{A.stopPropagation(),a.onComplete()}))},b=()=>{k<f.length-1?(k+=1,D()):a.onComplete()};s.querySelector('[data-action="skip"]')?.addEventListener("click",L=>{L.stopPropagation(),a.onSkip()}),s.querySelectorAll('[data-action="advance"]').forEach(L=>{L.addEventListener("click",b)})}function y(){const w=`${e}_${k+1}`,_=k===f.length-1,C=f.map((H,G)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${G<k?"done":G===k?"active":""}"></div></div>`).join(""),$=k===2?`<div class="u1-story-disciple-wrap">${Me(d.id??t,l,d.secondaryColor,"hero",d.name,!1)}</div>`:"";s.innerHTML=`
      <div
        class="u1-screen u1-story-screen"
        style="--sect-color:${r(l)};--sect-glow:${p};--sect-contrast:${u}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns" data-ref="kenBurns">
            ${Ta(k,l)}
          </div>
          ${$}
          <div class="u1-story-vignette"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${C}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${n.order}장 · ${r(n.name)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              ${r(o("ui.story.skip"))}
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num">${k+1} / ${f.length}</span>
            <span class="u1-story-tap-hint">${r(o(_?"ui.story.begin":"ui.story.tapToNext"))}</span>
          </div>
          <p class="u1-story-text">${r(f[k])}</p>
          ${_?`<button type="button" class="u1-btn u1-btn-cta" style="width:100%;margin-top:10px" data-action="next">
                   <span>${r(o("ui.story.begin"))}</span>
                 </button>`:""}
        </footer>
      </div>
    `,Oe(s);const N=s.querySelector(".u1-story-stage"),T=s.querySelector('[data-ref="kenBurns"]');h(N,T,w);const S=()=>{k<f.length-1?(k+=1,y()):a.onComplete()};s.querySelector('[data-action="skip"]')?.addEventListener("click",H=>{H.stopPropagation(),a.onSkip()}),s.querySelector('[data-action="next"]')?.addEventListener("click",H=>{H.stopPropagation(),S()}),s.querySelectorAll('[data-action="advance"]').forEach(H=>{H.addEventListener("click",S)})}x?y():E()}const La="gupa-u1-styles",Ca="gupa-u1-fonts",_a="gupa-u1-pretendard";function Mo(){if(typeof document>"u")return;if(!document.getElementById(_a)){const t=document.createElement("link");t.id=_a,t.rel="stylesheet",t.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",document.head.appendChild(t)}if(!document.getElementById(Ca)){const t=document.createElement("link");t.id=Ca,t.rel="stylesheet",t.href="https://fonts.googleapis.com/css2?family=Yeon+Sung&display=swap",document.head.appendChild(t)}const s=document.getElementById(La);if(s){s.textContent=Ia;return}const e=document.createElement("style");e.id=La,e.textContent=Ia,document.head.appendChild(e)}const Ia=`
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
`;function $o(s,e,t,i,o,a,n){const d=Xs(e,t),l=ai(),p=!!e.dailyRecords[l.dateKey]?.cleared,u=!as()&&!Jn(),f=Xi(),x=a?.serverLabel??i("ui.auth.serverLabel"),k=a?.buildVersion??"v0.1",h=n||e.profile?.nickname||"",E=u?`
      <div class="u1-install-hint-bar" data-ref="installHint">
        <button type="button" class="u1-install-hint-main" data-action="install-hint" ${f?"":'aria-label="홈 화면에 추가 안내"'}>
          ${U("download",13)}
          <span>${r(i(f?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</span>
          ${f?`<em class="u1-install-hint-pill">${r(i("ui.pwa.installNow"))}</em>`:""}
        </button>
        <button type="button" class="u1-install-hint-close" data-action="dismiss-install" aria-label="${r(i("ui.common.close"))}">×</button>
      </div>
    `:"";s.innerHTML=`
    <div class="u1-screen u1-title-screen">
      ${xn()}
      <div class="u1-title-photo-slot" data-ref="titlePhotoSlot"></div>
      <div class="u1-title-scrim" aria-hidden="true"></div>

      <div class="u1-title-top-actions">
        <div class="u1-title-ver-corner" aria-label="판본과 서버와 닉네임">
          <div class="u1-title-ver-line">
            <span class="u1-title-ver-num">${r(k)}</span>
            ${x?`<span class="u1-test-server-badge compact">${r(x)}</span>`:""}
          </div>
          ${h?`<button type="button" class="u1-title-nick-pill" data-action="settings" aria-label="닉네임">${r(h)}</button>`:""}
        </div>
        <div class="u1-title-top-right-btns">
          <button type="button" class="u1-title-ranking-btn" data-action="ranking">
            ${U("trophy",14)}
            <span>${r(i("ui.ranking.title"))}</span>
          </button>
          <button type="button" class="u1-daily-pill-btn ${p?"done":""}" data-action="daily">
            ${U(p?"check":"ultimate",14)}
            <span>${r(i("ui.daily.titleChip"))}</span>
          </button>
        </div>
      </div>

      <div class="u1-title-hero">
        <div class="u1-title-seal-mark">${r(i("ui.game.sealText"))}</div>
        <h1 class="u1-title-logo-main">${r(i("ui.game.titleMain"))}</h1>
        <div class="u1-title-logo-sub">${r(i("ui.game.titleSub"))}</div>
        <p class="u1-title-tagline">${r(i("ui.game.tagline"))}</p>
      </div>

      <div class="u1-title-lower">
        ${E}
        <button type="button" class="u1-btn u1-btn-cta u1-title-start-btn" data-action="start">
          ${U("play",20)}
          <span>${r(i("ui.title.start"))}</span>
        </button>

        <nav class="u1-dock" aria-label="주 메뉴">
          <button type="button" class="u1-dock-item active" data-action="start">
            ${U("plumSword",20)}
            <span>${r(i("ui.title.tabPlay"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="training">
            ${U("training",20)}
            <span>${r(i("ui.title.training"))}</span>
            ${d?'<span class="u1-dock-badge" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-dock-item" data-action="records">
            ${U("records",20)}
            <span>${r(i("ui.title.records"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="settings">
            ${U("settings",20)}
            <span>${r(i("ui.title.settings"))}</span>
          </button>
        </nav>
      </div>
    </div>
  `;const y=s.querySelector('[data-ref="titlePhotoSlot"]');At(()=>{if(!y||!y.isConnected)return;const _=Ue("title");if(!_||y.querySelector("img"))return;const C=document.createElement("img");C.className="u1-title-bg-photo",C.alt="",C.decoding="async",C.onload=()=>C.classList.add("loaded"),C.onerror=()=>C.remove(),C.src=_,y.appendChild(C)}),s.querySelectorAll('[data-action="start"]').forEach(_=>{_.addEventListener("click",o.onStart)}),s.querySelector('[data-action="training"]')?.addEventListener("click",o.onTraining),s.querySelector('[data-action="records"]')?.addEventListener("click",o.onRecords),s.querySelector('[data-action="ranking"]')?.addEventListener("click",o.onRanking),s.querySelector('[data-action="daily"]')?.addEventListener("click",o.onDaily),s.querySelectorAll('[data-action="settings"]').forEach(_=>{_.addEventListener("click",o.onSettings)}),s.querySelector('[data-action="dismiss-install"]')?.addEventListener("click",()=>{Yi(),s.querySelector('[data-ref="installHint"]')?.remove()}),s.querySelector('[data-action="install-hint"]')?.addEventListener("click",()=>{Xi()?ss().then(_=>{_==="accepted"&&(Yi(),s.querySelector('[data-ref="installHint"]')?.remove())}):o.onSettings()})}function Eo(s,e,t,i,o,a,n){const d=zt(t),l=Ga(e,t),p=d.map(u=>{const f=It(e,u.id),x=f>=u.maxLevel,k=oi(u,f),h=Oa(e,u),E=o===u.id,y=!x&&!h&&k!==null?Math.max(1,k-e.silver):0;let w="";for(let N=0;N<u.maxLevel;N+=1)w+=`<span class="u1-upg-seg ${N<f?"filled":""}"></span>`;const _=x?"max":h?"ready":"cant",C=x?a("ui.common.max"):`${Y(k??0)}${a("ui.common.silverUnit")}`,$=x?"":h?`<span class="u1-upg-buy-tag">+${r(a("ui.training.buy"))}</span>`:`<span class="u1-upg-deficit">${r(a("ui.training.shortBy",{diff:Y(y)}))}</span>`;return`
        <button
          type="button"
          class="u1-upg-card ${x?"maxed":h?"affordable":"unaffordable"} ${E?"u1-upg-just-bought":""}"
          data-upgrade-id="${r(u.id)}"
          ${x||!h?'aria-disabled="true"':""}
        >
          <div class="u1-upg-top">
            <div class="u1-upg-icon">${U(u.id,18)}</div>
            <div style="min-width:0;flex:1">
              <div class="u1-upg-name">${r(u.name)}</div>
              <div class="u1-upg-desc">${r(ni(u.desc??""))}</div>
            </div>
          </div>
          <div class="u1-upg-bars">${w}</div>
          <div class="u1-upg-foot">
            <span class="u1-upg-lv">${f}/${u.maxLevel}</span>
            <div class="u1-upg-price-col">
              <span class="u1-upg-price ${_}">${r(C)}</span>
              ${$}
            </div>
          </div>
        </button>
      `}).join("");s.innerHTML=`
    <div class="u1-screen u1-modern-bg">
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${r(a("ui.common.back"))}">
          ${U("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${r(a("ui.training.heading"))}</div>
          <div class="u1-topbar-sub">${r(a("ui.training.subheading"))}</div>
        </div>
        <span class="u1-silver-chip">${U("silver",14)} ${Y(e.silver)}${r(a("ui.common.silverUnit"))}</span>
      </header>

      <div class="u1-scroll-body">
        <div class="u1-training-grid">${p}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button
          type="button"
          class="u1-btn ${i?"u1-btn-danger":"u1-btn-glass"} u1-grow"
          data-action="refund"
          ${l<=0?"disabled":""}
        >
          ${U("reroll",16)}
          <span>${r(i?a("ui.training.refundConfirm"):`${a("ui.training.refund")} (${Y(l)}${a("ui.common.silverUnit")})`)}</span>
        </button>
      </footer>
    </div>
  `,s.querySelectorAll("[data-upgrade-id]").forEach(u=>{u.addEventListener("click",()=>{const f=u.dataset.upgradeId,x=d.find(k=>k.id===f);x&&n.onPurchase(x)})}),s.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),s.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{l>0&&n.onRefundAll()})}const To=[{sec:1,id:"grunt"},{sec:30,id:"wolf"},{sec:90,id:"jiangshi"},{sec:180,id:"archer"},{sec:240,id:"bomber"},{sec:300,id:"shield"},{sec:390,id:"assassin"},{sec:480,id:"shaman"}];function Lo(s,e){Mo(),Zn(),Ya();const t=e.getData(),i=Cn(t.texts),o=En(s,i),a=Lt();let n=a.data;const d=new Ls(Ts(t),n.profile?.nickname);let l="title",p=!1,u=e.getRunState(),f=null,x="",k=!1,h=0,E=null,y=null,w="",_=null,C=null,$=null,N=null,T=null,S="",H=!1,G=0,D=0,b=null;try{const c=new URLSearchParams(window.location.search).get("input");(c==="touch"||c==="keyboard")&&(b=c)}catch{b=null}function L(){return b==="touch"?!1:b==="keyboard"?!0:!(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(pointer: fine)").matches)}let A=L();function j(){T!==null&&(window.clearTimeout(T),T=null),S="",P.el.classList.remove("cinematic-hide")}function X(c){return typeof c.resultRevealDelayMs=="number"?Math.max(0,c.resultRevealDelayMs):0}const Z=[];let de=null;const he=new Map;function ue(){return!!window.__game}const I=document.createElement("div");I.className="u1-root",s.innerHTML="",s.appendChild(I),I.addEventListener("pointerdown",c=>{c.pointerType==="touch"&&b!=="keyboard"&&Ce(!1);const v=c.target;v&&v.closest("button:not(:disabled)")&&ba(n.settings.vibration,10)});const O=document.createElement("div");O.style.cssText="position:absolute;inset:0;pointer-events:none;",I.appendChild(O);const xe=document.createElement("div");xe.className="u1-hurt-vignette",I.appendChild(xe);function m(){let c="";try{c=new URLSearchParams(window.location.search).get("rule")??""}catch{c=""}const v=y?.ruleId||u?.dailyRuleId||c;return v==="noDash"||v==="no_dash"||u!==null&&u.dash.maxCharges<=0}const P=new Hn(i,{onPause:()=>e.setPaused(!0),onDash:()=>{m()||(te.getActiveTip()==="dash"&&De("dash"),e.triggerDash())},onUltimate:()=>{P.setFirstUltHighlight(!1),te.getActiveTip()==="ultimate"&&De("ultimate"),e.triggerUltimate()},onBossAppear:c=>qt(c)});P.el.style.display="none",I.appendChild(P.el);const $e=new qn(i,{onChoose:c=>{te.getActiveTip()==="levelUp"&&De("levelUp"),e.chooseLevelUp(c)},onReroll:()=>e.rerollLevelUp(),onBanish:c=>e.banishLevelUp(c)});I.appendChild($e.el);const te=new Qn(i,{onDismissTip:c=>De(c),onDismissAll:()=>{n={...n,onboarding:{...n.onboarding,dismissedAll:!0}},le(n)}});I.appendChild(te.el);const ke=new Yn(i,{onResume:()=>e.setPaused(!1),onOpenSettings:()=>ge.open(n.settings,!1),onAbandon:()=>{ke.hide(),te.hide(),Ze(),y=null,P.setDailyRule(null),e.endRun("abandon")}});I.appendChild(ke.el);const Ee=new ro(i,{onClose:()=>Ee.close(),onClaimAchievement:c=>{const v=nn(n,c);return v?(n=v,le(n),_e(`${c.name} 보상 수령!`),n):null},onStartDaily:c=>{y=c,St(c.characterId,c.stageId,c.difficultyId,c.seed)},onQuickPlay:()=>{h=0,l="characters",ae()},onOpenMastery:()=>{Ie.open(n,t,n.selectedCharacterId)}});I.appendChild(Ee.el);const Ie=new Kn(i,()=>Ie.close());I.appendChild(Ie.el);const ce=new Nn(i,()=>ce.close());I.appendChild(ce.el);const we=new oo(i,{onClose:()=>we.close(),onStartPlay:()=>{h=0,l="characters",ae()}});I.appendChild(we.el);function Fe(){return n.profile?.nickname||d.getSession().displayName}function ct(c){n={...n,profile:{nickname:c,updatedAt:Date.now()}},le(n),we.refresh(n,c),(l==="title"||l==="result")&&ae()}const ge=new wo(i,{onChange:c=>{n={...n,settings:c},le(n),kt(c),e.applySettings(c)},onExportSave:()=>Ks(n),onImportSave:c=>{const v=Ws(c);return v?(n=v,n.profile?.nickname&&d.setNickname(n.profile.nickname),kt(n.settings),e.applySettings(n.settings),ae(),!0):!1},onResetSave:()=>{n=Vs(),kt(n.settings),e.applySettings(n.settings),_e(i("ui.settings.resetDone")),ge.close(),ae()},onOpenHelp:c=>{ge.close(),ce.open(n,t,c)},onLinkGoogle:async()=>{const v=(await d.linkGuestToGoogle()).message||i("ui.auth.googleSoon");return _e(v),v},onChangeNickname:async c=>{const v=await d.setNickname(c);return v.ok&&v.nickname&&ct(v.nickname),v},getAuthInfo:()=>({session:d.getSession(),config:d.getConfig()}),onClose:()=>ge.close()});I.appendChild(ge.el);const Qe=new Vn(d,i,{onEnteredAsGuest:c=>{ct(c)},onNotice:c=>_e(c)});I.appendChild(Qe.el);const vt=wn(I,i,n.settings.reduceFlash),bt=new Sn(i);I.appendChild(bt.el);const me=document.createElement("div");me.className="u1-banner-slot",me.style.display="none",I.appendChild(me);const dt=new fn(i);I.appendChild(dt.el);function Ce(c){A=c,I.classList.toggle("u1-kbd-mode",c),I.classList.toggle("u1-touch-mode",!c),te.setKeyboardMode(c)}function yt(c){const v=n.selectedCompanionId??null;if(!v||v===c)return null;const K=t.characters[v]??oe[v];return K&&(xt()||ot(n,v,K))?v:null}function Ye(c,v){const K=Date.now();if(K-D<3200)return;const R=window.__game?.stats?.();let q=c||R?.companionId||null;if(!q&&v){for(const[ht,Re]of Object.entries({...oe,...t.characters}))if(Re.name&&v.includes(Re.name)||Re.sect&&v.includes(Re.sect)){q=ht;break}}if(!q)try{const ht=new URLSearchParams(window.location.search);q=ht.get("companion")||ht.get("ally")||n.selectedCompanionId||null}catch{q=n.selectedCompanionId||null}if(!q)return;const Q=t.characters[q]??oe[q];if(!Q)return;D=K;const ie=t.skills[Q.ultimate]?.name||ri[Q.ultimate]||"합격 지원",at=i("ui.companion.alertJoined",{name:ie});P.showCompanionAlert(q,Q.sect,Q.name,Q.color,Q.secondaryColor??"#1a1e2e",at,3400)}function De(c){c==="ultimate"&&P.setFirstUltHighlight(!1),te.hide(),!n.onboarding.seenTips.includes(c)&&(n={...n,onboarding:{...n.onboarding,seenTips:[...n.onboarding.seenTips,c]}},le(n))}function He(c){n.onboarding.seenTips.includes(c)||(n={...n,onboarding:{...n.onboarding,seenTips:[...n.onboarding.seenTips,c]}},le(n))}function kt(c){P.setLeftHandMode(c.leftHandMode),te.setLeftHandMode(c.leftHandMode),I.classList.toggle("reduce-motion",c.reduceFlash),vt.setReduceMotion(c.reduceFlash),I.classList.toggle("u1-text-large",c.textScale==="large"),I.classList.toggle("u1-text-xlarge",c.textScale==="xlarge");const v=Zi.find(K=>K.id===c.colorblindEnemyRim)??Zi[0];I.style.setProperty("--enemy-rim-color",v.hex),document.documentElement.dataset.enemyRim=v.id,document.documentElement.dataset.quality=c.quality,document.documentElement.dataset.swipeDash=c.swipeDashEnabled?"1":"0",document.documentElement.dataset.swipeDashSensitivity=c.swipeDashSensitivity,document.documentElement.style.setProperty("--enemy-rim-color",v.hex)}function wt(){C!==null&&(window.clearTimeout(C),C=null),$!==null&&(window.clearTimeout($),$=null)}function Xe(){Ze()}function Ze(){wt(),Z.length=0,de=null,me.innerHTML="",me.style.display="none",dt.hide()}function Je(){if(de!==null||$!==null)return;const c=Z.shift();if(!c){me.innerHTML="",me.style.display="none";return}if(l==="playing"&&(u?.phase==="paused"||u?.phase==="levelUp")){Z.length=0,me.innerHTML="",me.style.display="none";return}if(de=c.key,I.classList.toggle("in-combat",l==="playing"),I.classList.toggle("has-top-banner",P.hasTopBanner()),I.classList.toggle("has-perf-chip",P.hasPerfChip()),c.kind==="bossEntry"){const v=c.boss.introLine?`<div class="u1-boss-entry-quote">“${r(c.boss.introLine)}”</div>`:"";me.innerHTML=`
        <div class="u1-boss-entry-banner u1-banner-capped" role="status">
          <div class="u1-boss-entry-tag">${r(i("ui.hud.bossTag"))}</div>
          <div class="u1-boss-entry-name">${r(c.boss.name)}</div>
          ${v}
        </div>
      `}else c.kind==="cutin"?(c.sectColor&&ve(c.sectColor),me.innerHTML=`
        <div class="u1-cutin-banner u1-banner-capped" role="status">
          <div class="u1-cutin-tag">${r(c.tag)}</div>
          <div class="u1-cutin-name">${r(c.name)}</div>
        </div>
      `):me.innerHTML=`
        <div class="u1-toast u1-toast-queued" role="status">${r(c.text)}</div>
      `;me.style.display="flex",C=window.setTimeout(()=>{C=null,de=null,me.innerHTML="",me.style.display="none",Z.length>0&&($=window.setTimeout(()=>{$=null,Je()},120))},c.durationMs)}function et(c){const v=Date.now(),K=he.get(c.key)??0;if(v-K<2500||de===c.key||Z.some(q=>q.key===c.key))return;if(he.set(c.key,v),Z.length>=3){let q=Z.findIndex(Q=>Q.priority<=c.priority);if(q<0)return;Z.splice(q,1)}let R=Z.length;for(let q=0;q<Z.length;q+=1)if(c.priority>Z[q].priority){R=q;break}Z.splice(R,0,c),Je()}function _e(c){const v=c.trim();if(v&&!v.startsWith("마두 출현")&&!(ue()&&v.startsWith("정예 등장"))){if(l==="playing"&&(v.includes("동행 합격")||v.includes("합격 지원"))){Ye(void 0,v);return}l==="playing"&&u?.defenseEvent&&(v.includes("봉화대")||v.includes("사형제")||v.includes("현판")||v.includes("결계석"))&&!v.includes("성공")&&!v.includes("실패")||l==="playing"&&(u?.phase==="paused"||u?.phase==="levelUp")||(v.includes("비급 상자")&&te.maybeShow("chest",n.onboarding)&&He("chest"),et({kind:"toast",priority:1,key:`toast:${v}`,durationMs:2e3,text:v}))}}function qt(c){wt(),Z.length=0,de=null,me.innerHTML="",me.style.display="none",dt.show(c)}function Dt(c,v,K){K&&ve(K),!ue()&&et({kind:"cutin",priority:2,key:`cutin:${c}:${v}`,durationMs:950,tag:c,name:v,sectColor:K})}function jt(){n.settings.reduceFlash||(xe.classList.add("active"),N!==null&&window.clearTimeout(N),N=window.setTimeout(()=>{xe.classList.remove("active"),N=null},150),ba(n.settings.vibration,28))}function ve(c){I.style.setProperty("--sect-color",c),I.style.setProperty("--sect-glow",Ht(c,.36)),I.style.setProperty("--sect-contrast",Ft(c))}function St(c,v,K,R){j(),x="",f=null,w="",H=!1,G=0,D=0,P.resetRunTracking(),P.setDailyRule(y?{id:y.ruleId,title:y.ruleTitle}:null),Ze(),te.hide();const q=yt(c);n={...n,selectedCharacterId:c,selectedCompanionId:q,selectedStageId:v,selectedDifficultyId:K},le(n);const Q=Va(n,t.meta);bt.show({characterId:c,companionId:q,stageId:v,difficultyId:K,data:t,onRetry:()=>St(c,v,K,R)}),l="playing",O.innerHTML="",P.el.style.display="flex",e.startRun({characterId:c,companionId:q,stageId:v,difficultyId:K,metaBonuses:Q,seed:R,dailyRuleId:y?.ruleId,dailyRuleTitle:y?.ruleTitle,dailyRuleDesc:y?.ruleDesc})}function Te(c,v,K){y=null,n={...n,selectedCharacterId:c,selectedStageId:v,selectedDifficultyId:K},le(n),n.onboarding.seenStories.includes(v)?St(c,v,K):(l="story",ae())}function ut(c){n.onboarding.seenStories.includes(c)||(n={...n,onboarding:{...n.onboarding,seenStories:[...n.onboarding.seenStories,c]}},le(n))}function be(c){let v=!1,K=n.discoveredSkills,R=n.discoveredEvolutions,q=n.discoveredEnemies,Q=n.stats.eventSuccessCounts;for(const ie of c.weapons)ie.id&&!K.includes(ie.id)&&(K===n.discoveredSkills&&(K=[...K]),K.push(ie.id),v=!0),ie.evolved&&ie.id&&!R.includes(ie.id)&&(R===n.discoveredEvolutions&&(R=[...R]),R.push(ie.id),v=!0);for(const ie of c.passives)ie.id&&!K.includes(ie.id)&&(K===n.discoveredSkills&&(K=[...K]),K.push(ie.id),v=!0);c.boss?.id&&!q.includes(c.boss.id)&&(q===n.discoveredEnemies&&(q=[...q]),q.push(c.boss.id),v=!0);for(const ie of To)c.elapsedSec>=ie.sec&&t.enemies[ie.id]&&!q.includes(ie.id)&&(q===n.discoveredEnemies&&(q=[...q]),q.push(ie.id),v=!0);if(c.defenseEvent&&c.defenseEvent.status==="success"){const ie=`${c.defenseEvent.type}:${Math.floor(c.elapsedSec/30)}`;ie!==w&&(w=ie,Q={...Q,[c.defenseEvent.type]:(Q[c.defenseEvent.type]??0)+1},v=!0)}v&&(n={...n,discoveredSkills:K,discoveredEvolutions:R,discoveredEnemies:q,stats:{...n.stats,eventSuccessCounts:Q}},le(n))}function ae(){if(k=!1,Ee.close(),we.close(),ce.close(),Xe(),Ze(),l==="playing"){O.innerHTML="",P.el.style.display="flex";return}if(P.el.style.display="none",$e.update(null),ke.hide(),te.hide(),l==="title")h=0,$o(O,n,t.meta,i,{onStart:()=>{h=0,l="characters",ae()},onTraining:()=>{E=null,l="training",ae()},onRecords:()=>{Xe(),Ee.open(n,t,"history")},onRanking:()=>{Xe(),we.open(n,t,Fe(),d.getConfig())},onDaily:()=>{Xe(),Ee.open(n,t,"daily")},onSettings:()=>{Xe(),ge.open(n.settings,!0)}},d.getConfig(),Fe());else if(l==="characters")co(O,n,t,n.selectedCharacterId,h,i,{onSelectCharacter:(c,v)=>{h=v,n={...n,selectedCharacterId:c},le(n),ae()},onBack:()=>{h=0,l="title",ae()},onConfirm:c=>{h=0;const v=n.selectedCompanionId===c?null:n.selectedCompanionId??null;n={...n,selectedCharacterId:c,selectedCompanionId:v},le(n),l="stages",ae()},onQuickStart:c=>{h=0;const v=n.selectedCompanionId===c?null:n.selectedCompanionId??null;n={...n,selectedCharacterId:c,selectedCompanionId:v},le(n),l="companion",ae()},onOpenMastery:c=>{Ie.open(n,t,c)}});else if(l==="companion"){const c=n.selectedCharacterId,v=yt(c);$n(O,n,t,c,v,i,{onSelectCompanion:K=>{n={...n,selectedCompanionId:K},le(n),ae()},onBack:()=>{h=0,l="characters",ae()},onPickStage:()=>{l="stages",ae()},onStartRun:K=>{n={...n,selectedCompanionId:K},le(n),Te(c,n.selectedStageId,n.selectedDifficultyId)}})}else if(l==="stages")bo(O,n,t,n.selectedCharacterId,n.selectedStageId,n.selectedDifficultyId,i,{onSelectStage:c=>{n={...n,selectedStageId:c},le(n),ae()},onSelectDifficulty:c=>{n={...n,selectedDifficultyId:c},le(n),ae()},onBack:()=>{h=0,l="companion",ae()},onStartRun:(c,v)=>{Te(n.selectedCharacterId,c,v)}});else if(l==="story"){const c=n.selectedStageId,v=n.selectedCharacterId,K=n.selectedDifficultyId;So(O,c,v,t,i,{onComplete:()=>{ut(c),St(v,c,K)},onSkip:()=>{ut(c),St(v,c,K)}})}else if(l==="training")Ge();else if(l==="result"){const c=u?.result??null;if(!c){l="title",ae();return}const v=P.getRunTelemetry(),K=window.__game?.stats?.(),R=c.companionId!==void 0?c.companionId:K&&"companionId"in K?K.companionId??null:n.selectedCompanionId??null,q={...c,companionId:R,maxCombo:c.maxCombo??v.maxCombo,damageTaken:c.damageTaken??v.damageTaken};ho(O,q,f,n,t,i,{onRetry:()=>{j(),x="",f=null,w="",H=!1,G=0,D=0,P.resetRunTracking(),l="playing",O.innerHTML="",P.el.style.display="flex",e.retryRun()},onTraining:()=>{y=null,P.setDailyRule(null),e.endRun("returnToTitle"),E=null,l="training",ae()},onTitle:()=>{y=null,P.setDailyRule(null),e.endRun("returnToTitle"),l="title",ae()},onRanking:()=>{we.open(n,t,Fe(),d.getConfig())}},Fe())}else if(l==="ending"){const c=!!u?.result;In(O,i,{onGoResult:c?()=>{l="result",ae()}:void 0,onGoTitle:()=>{y=null,P.setDailyRule(null),c&&e.endRun("returnToTitle"),l="title",ae()}},p),p=!1}}function Ge(){Eo(O,n,t.meta,k,E,i,{onPurchase:c=>{const v=Zs(n,c);if(!v){_e(i("ui.training.needSilver"));return}n=v,k=!1,E=c.id,le(n),_e(i("ui.training.purchased",{name:c.name})),Ge(),_!==null&&window.clearTimeout(_),_=window.setTimeout(()=>{E=null,_=null},620)},onRefundAll:()=>{if(!k){k=!0,Ge();return}n=Js(n,t.meta),k=!1,E=null,le(n),_e(i("ui.training.refundDone")),Ge()},onBack:()=>{E=null,l="title",ae()}})}function qe(c){const v=te.getActiveTip();if(v==="ultimate"&&(!c.ultimate.ready||c.ultimate.gauge<100)?(P.setFirstUltHighlight(!1),te.dismissIfActive("ultimate",!0)):v==="dash"&&c.dash.charges<=0?te.dismissIfActive("dash",!0):v==="levelUp"&&c.phase!=="levelUp"&&te.dismissIfActive("levelUp",!0),n.onboarding.dismissedAll)return;if(c.phase==="levelUp"&&c.levelUp){te.maybeShow("levelUp",n.onboarding)&&He("levelUp");return}if(c.phase!=="playing"){P.setFirstUltHighlight(!1),te.hide();return}if(!H&&c.elapsedSec<4.5&&(H=!0,n.onboarding.seenTips.includes("controlsBar")||(P.showOpeningControlBar(3e3),He("controlsBar")),!m()&&!n.onboarding.seenTips.includes("swipeDash")&&(P.showSwipeDashGuide(A,3e3),He("swipeDash"))),c.ultimate.ready&&c.ultimate.gauge>=100&&!n.onboarding.seenTips.includes("ultimate")){te.getActiveTip()&&te.getActiveTip()!=="ultimate"&&te.hide(),te.maybeShow("ultimate",n.onboarding)&&(P.setFirstUltHighlight(!0),He("ultimate"));return}if(te.getActiveTip())return;!m()&&c.dash.charges>0&&c.elapsedSec>=4&&c.elapsedSec<=25&&te.maybeShow("dash",n.onboarding)&&He("dash")}function Mt(c){const v=c!==void 0?c:e.getRunState();if(u=v,!v)return;if(ve(v.sectColor),v.phase==="victory"||v.phase==="defeat"){te.hide(),$e.update(null),ke.hide(),Ze();let R=!1,q=x;if(v.result){const at=`${v.result.characterId}:${v.result.stageId}:${Math.round(v.result.elapsedSec)}:${v.result.kills}:${v.result.silverEarned}:${v.result.victory}`;if(q=at,at!==x){x=at,R=!0;const ht=y!==null,Re=ht?Math.round(v.result.silverEarned*(y.silverBonusPct/100)):0,ci=v.result.silverEarned+Re,g=window.__game?.stats?.(),B=v.result.companionId!==void 0?v.result.companionId:g&&"companionId"in g?g.companionId??null:n.selectedCompanionId??null,M=Ka(n,{characterId:v.result.characterId,companionId:B,stageId:v.result.stageId,difficultyId:v.result.difficultyId,victory:v.result.victory,elapsedSec:v.result.elapsedSec,kills:v.result.kills,silverEarned:ci,level:v.result.level,weaponIds:v.result.weapons.map(F=>F.id),passiveIds:v.result.passives.map(F=>F.id),evolvedIds:v.result.weapons.filter(F=>F.evolved).map(F=>F.id),isDaily:ht,dailyDateKey:y?.dateKey},t.characters,t.meta);n=M.save,f=M,le(n)}}const Q=v.phase==="victory"&&v.result?.stageId==="ch11",ie=()=>{T=null,S="",P.el.classList.remove("cinematic-hide"),Q?(p=!1,l="ending"):l="result",ae()};if(R){const at=X(v);if(at>0&&l==="playing"){j(),S=q,P.el.classList.add("cinematic-hide"),T=window.setTimeout(()=>{S===q&&ie()},at);return}j(),ie();return}if(T!==null)return;l!=="result"&&l!=="ending"&&ie();return}if(v.phase==="idle"){l==="playing"&&(l="title",ae());return}l!=="playing"&&(l="playing",O.innerHTML="",P.el.style.display="flex"),v.phase==="playing"&&bt.isActive()&&bt.markReady(),be(v),P.update(v);const K=window.__game?.stats?.();K&&typeof K.companionStrikeCount=="number"&&(K.companionStrikeCount>G&&K.companionId?(G=K.companionStrikeCount,Ye(K.companionId)):K.companionStrikeCount<G&&(G=K.companionStrikeCount)),P.el.classList.toggle("cinematic-hide",v.hp<=0),I.classList.toggle("in-combat",!0),I.classList.toggle("has-top-banner",P.hasTopBanner()),I.classList.toggle("has-perf-chip",P.hasPerfChip()),v.phase==="levelUp"&&v.levelUp?(Ze(),ke.hide(),$e.update(v.levelUp,v.characterId,v.sectColor,v.weapons,v.passives,t.skills)):$e.update(null),v.phase==="paused"?(Xe(),Ze(),ke.show(v,t.skills)):ke.hide(),qe(v)}function Ve(c,v){if(c.length===0)return;const K=document.activeElement,R=K?c.indexOf(K):-1,q=R<0?0:(R+v+c.length)%c.length,Q=c[q];Q.focus(),Q.scrollIntoView({block:"nearest",behavior:"smooth"})}function pt(c){b!=="touch"&&Ce(!0);const v=document.activeElement?.tagName;if(v==="TEXTAREA"||v==="INPUT"){c.key==="Escape"&&ge.isOpenModal()&&(c.preventDefault(),ge.close());return}if(Qe.isOpenModal()){const R=Qe.el.querySelector('[data-action="guest"]');R&&(c.key==="Enter"||c.code==="Space")&&(c.preventDefault(),R.click());return}if(we.isOpenModal()){if(c.key==="Escape")c.preventDefault(),we.close();else if(c.key==="ArrowLeft"||c.key==="ArrowRight"){c.preventDefault();const R=Array.from(we.el.querySelectorAll("[data-cat]")),q=R.findIndex(Q=>Q.classList.contains("active"));R.length>0&&R[(Math.max(0,q)+(c.key==="ArrowRight"?1:-1)+R.length)%R.length].click()}return}if(ce.isOpenModal()){if(c.key==="Escape")c.preventDefault(),ce.close();else if(c.key==="ArrowLeft"||c.key==="ArrowRight"){c.preventDefault();const R=Array.from(ce.el.querySelectorAll("[data-help-tab]")),q=R.findIndex(Q=>Q.classList.contains("active"));R.length>0&&R[(Math.max(0,q)+(c.key==="ArrowRight"?1:-1)+R.length)%R.length].click()}return}if(Ie.isOpenModal()){if(c.key==="Escape")c.preventDefault(),Ie.close();else if(c.key==="ArrowLeft"||c.key==="ArrowRight"){c.preventDefault();const R=Array.from(Ie.el.querySelectorAll("[data-mastery-char]")),q=R.findIndex(Q=>Q.classList.contains("active"));R.length>0&&R[(Math.max(0,q)+(c.key==="ArrowRight"?1:-1)+R.length)%R.length].click()}return}if(ge.isOpenModal()){c.key==="Escape"&&(c.preventDefault(),ge.close());return}if(Ee.isOpenModal()){if(c.key==="Escape")c.preventDefault(),Ee.close();else if(c.key==="ArrowLeft"||c.key==="ArrowRight"){c.preventDefault();const R=Array.from(Ee.el.querySelectorAll("[data-hub-tab]")),q=R.findIndex(Q=>Q.classList.contains("active"));R.length>0&&R[(Math.max(0,q)+(c.key==="ArrowRight"?1:-1)+R.length)%R.length].click()}return}if(l==="title"){const R=Array.from(O.querySelectorAll(".u1-title-start-btn, .u1-dock-item, .u1-title-ranking-btn, .u1-daily-pill-btn"));if(c.key==="ArrowRight"||c.key==="ArrowDown")c.preventDefault(),Ve(R,1);else if(c.key==="ArrowLeft"||c.key==="ArrowUp")c.preventDefault(),Ve(R,-1);else if(c.key==="Enter"||c.code==="Space"){c.preventDefault();const q=document.activeElement;q&&R.includes(q)?q.click():O.querySelector(".u1-title-start-btn")?.click()}return}if(l==="story"){c.code==="Space"||c.key==="Enter"||c.key==="ArrowRight"?(c.preventDefault(),O.querySelector('[data-action="next"], [data-action="advance"]')?.click()):c.key==="Escape"&&(c.preventDefault(),O.querySelector('[data-action="skip"]')?.click());return}if(l==="ending"){c.code==="Space"||c.key==="Enter"||c.key==="ArrowRight"?(c.preventDefault(),O.querySelector('[data-action="next"], [data-action="advance"], [data-action="result"], [data-action="title"]')?.click()):c.key==="Escape"&&(c.preventDefault(),O.querySelector('[data-action="skip"], [data-action="title"]')?.click());return}if(l==="characters"){if(c.key==="ArrowLeft")c.preventDefault(),O.querySelector('[data-action="prev"]')?.click();else if(c.key==="ArrowRight")c.preventDefault(),O.querySelector('[data-action="next"]')?.click();else if(c.key==="Enter"||c.code==="Space"){c.preventDefault();const R=document.activeElement;R&&O.contains(R)&&R.tagName==="BUTTON"?R.click():O.querySelector('[data-action="confirm"]')?.click()}else c.key==="ArrowDown"?(c.preventDefault(),O.querySelector('[data-action="stage-pick"]')?.focus()):c.key==="m"||c.key==="M"?(c.preventDefault(),O.querySelector('[data-action="mastery"]')?.click()):c.key==="Escape"&&(c.preventDefault(),O.querySelector('[data-action="back"]')?.click());return}if(l==="companion"){const R=Array.from(O.querySelectorAll("[data-companion-id]"));if(c.key==="ArrowLeft"||c.key==="ArrowRight"){c.preventDefault();const q=R.findIndex(Q=>Q.classList.contains("active"));if(R.length>0){const Q=R[(Math.max(0,q)+(c.key==="ArrowRight"?1:-1)+R.length)%R.length];Q.click(),Q.scrollIntoView({inline:"nearest",block:"nearest"})}}else c.key==="Enter"||c.code==="Space"?(c.preventDefault(),O.querySelector('[data-action="start"]')?.click()):c.key==="Escape"&&(c.preventDefault(),O.querySelector('[data-action="back"]')?.click());return}if(l==="stages"){const R=Array.from(O.querySelectorAll("[data-stage-id]")),q=Array.from(O.querySelectorAll("[data-diff-id]"));if(c.key==="ArrowDown"||c.key==="ArrowUp"){c.preventDefault();const Q=R.findIndex(ie=>ie.getAttribute("aria-current")==="true");R.length>0&&(R[(Math.max(0,Q)+(c.key==="ArrowDown"?1:-1)+R.length)%R.length].click(),window.requestAnimationFrame(()=>{O.querySelector('[aria-current="true"]')?.scrollIntoView({block:"nearest"})}))}else if(c.key==="ArrowLeft"||c.key==="ArrowRight"){c.preventDefault();const Q=q.findIndex(ie=>ie.classList.contains("active"));q.length>0&&q[(Math.max(0,Q)+(c.key==="ArrowRight"?1:-1)+q.length)%q.length].click()}else c.key==="Enter"||c.code==="Space"?(c.preventDefault(),O.querySelector('[data-action="start"]')?.click()):c.key==="Escape"&&(c.preventDefault(),O.querySelector('[data-action="back"]')?.click());return}if(l==="training"){const R=Array.from(O.querySelectorAll("[data-upgrade-id]"));if(c.key==="ArrowRight")c.preventDefault(),Ve(R,1);else if(c.key==="ArrowLeft")c.preventDefault(),Ve(R,-1);else if(c.key==="ArrowDown")c.preventDefault(),Ve(R,2);else if(c.key==="ArrowUp")c.preventDefault(),Ve(R,-2);else if(c.key==="Enter"||c.code==="Space"){const q=document.activeElement;q&&R.includes(q)&&(c.preventDefault(),q.click())}else c.key==="Escape"&&(c.preventDefault(),O.querySelector('[data-action="back"]')?.click());return}if(l==="result"){c.key==="Enter"||c.code==="Space"?(c.preventDefault(),O.querySelector('[data-action="retry"]')?.click()):c.key==="Escape"&&(c.preventDefault(),O.querySelector('[data-action="title"]')?.click());return}if(l!=="playing"||!u)return;if($e.isOpen()&&u.levelUp){const R=Number(c.key);if(R>=1&&R<=u.levelUp.choices.length){const q=u.levelUp.choices[R-1];q&&(c.preventDefault(),te.getActiveTip()==="levelUp"&&De("levelUp"),e.chooseLevelUp(q.id))}else(c.key==="r"||c.key==="R")&&u.levelUp.rerollsLeft>0&&(c.preventDefault(),e.rerollLevelUp());return}if(c.key==="Escape"||!ue()&&(c.code==="KeyP"||c.key==="p"||c.key==="P"))c.preventDefault(),u.phase==="paused"?(ge.close(),e.setPaused(!1)):u.phase==="playing"&&e.setPaused(!0);else if(u.phase==="playing")if(c.code==="Space"){if(c.preventDefault(),m())return;te.getActiveTip()==="dash"&&De("dash"),e.triggerDash()}else(c.key==="e"||c.key==="E")&&(c.preventDefault(),P.setFirstUltHighlight(!1),te.getActiveTip()==="ultimate"&&De("ultimate"),e.triggerUltimate())}function tt(c){c.preventDefault()}function Ut(c){const v=c.target,K=ge.isOpenModal()||Ee.isOpenModal()||we.isOpenModal()||Ie.isOpenModal()||ce.isOpenModal()||Qe.isOpenModal();if(l==="playing"&&!K&&u?.phase==="playing"){c.preventDefault();return}(!v||!v.closest(".u1-scroll-body, .u1-sheet-body, .u1-mastery-strip, .u1-rank-filter-bar, .u1-login-backdrop"))&&c.preventDefault()}window.addEventListener("keydown",pt),window.addEventListener("contextmenu",tt),window.addEventListener("wheel",Ut,{passive:!1}),Ce(A),kt(n.settings),e.applySettings(n.settings),a.recoveredFromCorruption&&_e(i("ui.settings.recoveredToast"));let it=null;if(e.subscribe&&(it=e.subscribe(c=>Mt(c))),u&&u.phase!=="idle")Mt(u);else{try{const c=new URLSearchParams(window.location.search).get("screen");c==="ending"?(p=!1,l="ending"):c==="credits"?(p=!0,l="ending"):(c==="stages"||c==="characters"||c==="companion"||c==="training"||c==="story")&&(l=c)}catch{}ae(),l==="title"&&(Un()||!d.hasEnteredOnce()&&!Gn())?Qe.open(On()?"nickname":"choose"):l==="title"&&so()&&we.open(n,t,Fe(),d.getConfig(),{scope:no()})}return{render(c){Mt(c)},openScreen(c){j(),h=0,l=c,c==="playing"&&u?Mt(u):ae()},openSettings(c){c?ge.open(n.settings,l!=="playing"):ge.close()},openRecords(c="history"){Ee.open(n,t,c)},notify(c){c.type==="playerHurt"?jt():c.type==="ultimateCast"?Dt(i("ui.hud.ultimate"),c.name,c.sectColor):c.type==="evolutionAwaken"?Dt(i("ui.hud.evolutionAwaken"),c.name,c.sectColor):c.type==="companionAppear"?Ye(c.companionId,c.skillName||c.name):c.type==="toast"&&_e(c.text)},destroy(){window.removeEventListener("keydown",pt),window.removeEventListener("contextmenu",tt),window.removeEventListener("wheel",Ut),o.destroy(),dt.destroy(),vt.destroy(),bt.destroy(),it&&it(),_!==null&&window.clearTimeout(_),wt(),j(),N!==null&&window.clearTimeout(N),I.remove()}}}const Co={active:!1,originX:0,originY:0,knobX:0,knobY:0};function _o(){const s=new URLSearchParams(window.location.search),e=Number(s.get("seed")),t=Number(s.get("speed")),i=Number(s.get("t")),o=(s.get("quality")??"auto").toLowerCase(),a=o==="low"||o==="medium"||o==="high"?o:"auto",n=(s.get("dmg")??"").toLowerCase(),d=n==="all"||n==="crit"||n==="off"?n:null,l=(s.get("bot")??"off").toLowerCase(),p=l==="beginner"||l==="normal"||l==="pro"||l==="moveonly"||l==="circle"||l==="figure8"?l:"off";return{autoStart:s.has("char")||s.has("stage")||s.has("bot")||s.has("t")||s.has("god")||s.has("speed"),seed:Number.isFinite(e)&&s.has("seed")?e:12345,charId:s.get("char")??"huashan",companionId:s.get("companion")??s.get("ally")??null,stageId:s.get("stage")??"ch01",difficultyId:s.get("diff")??"normal",dailyRuleId:s.get("rule")??null,speed:Number.isFinite(t)&&t>0?Math.min(32,t):1,godMode:s.get("god")==="1"||s.get("god")==="true",noTrain:s.get("notrain")==="1"||s.get("notrain")==="true",botMode:p,skipTime:Number.isFinite(i)&&i>0?i:0,perf:s.get("perf")==="1"||s.get("perf")==="true",postProcess:s.get("post")!=="0"&&s.get("post")!=="false",tiltShift:s.get("tilt")!=="0"&&s.get("tilt")!=="false",quality:a,damageNumbers:d}}function Aa(s,e,t,i,o,a=!1){const n=s.getStatsSnapshot();let d="idle";e&&(!a&&n.status==="victory"?d="victory":!a&&n.status==="defeat"?d="defeat":t?d="paused":n.status==="levelup"?d="levelUp":d="playing");const l=n.weapons.map(h=>({id:h.id,name:h.name,icon:h.icon,level:h.level,maxLevel:h.maxLevel,evolved:h.evolved,totalDamage:h.damage})),p=n.passives.map(h=>({id:h.id,name:h.name,icon:h.icon,level:h.level,maxLevel:h.maxLevel,summary:h.summary})),u=s.data.skills[s.charDef.ultimate];let f=null;if(n.defenseEvent){const h=n.defenseEvent,E=h.x-s.playerX,y=h.y-s.playerY,w=Math.hypot(E,y);f={type:h.type,title:h.type==="ward"?`${h.title} (${h.step}/${h.totalSteps})`:h.title,remainingSec:Math.max(0,h.timeLeft),durationSec:h.duration,progress:Math.max(0,Math.min(1,h.progress)),hp:h.type==="beacon"||h.type==="plaque"?Math.ceil(h.hp):void 0,maxHp:h.type==="beacon"||h.type==="plaque"?Math.ceil(h.maxHp):void 0,dirX:w>.1?E/w:0,dirY:w>.1?y/w:0,distanceMeters:w,status:h.status}}let x=null;d==="levelUp"&&s.currentChoices.length>0&&(x={offerId:n.levelUpOfferId,newLevel:n.level,queuedCount:Math.max(0,s.pendingLevelUps-1),rerollsLeft:n.rerollsLeft,banishesLeft:n.banishesLeft,choices:s.currentChoices.map(h=>({id:h.id,skillId:h.skillId,kind:h.kind==="fallback"?"consumable":h.kind,name:h.name,icon:h.icon,currentLevel:h.currentLevel,nextLevel:h.nextLevel,maxLevel:h.maxLevel,deltaText:h.deltaText,isNew:h.isNew,canEvolve:h.canEvolve,evolvePartnerName:h.evolveHint,canBanish:h.kind==="weapon"||h.kind==="passive"}))});let k=null;if(d==="victory"||d==="defeat"){const h=Math.max(1,n.elapsed),E=n.weapons.map(w=>({skillId:w.id,name:w.name,icon:w.icon,kind:w.evolved?"evolution":"weapon",level:w.level,evolved:w.evolved,totalDamage:w.damage,dps:Math.round(w.damage/h)}));if(n.ultimateDamage>0&&u&&E.push({skillId:s.charDef.ultimate,name:u.name,icon:u.icon??s.charDef.ultimate,kind:"ultimate",level:1,totalDamage:n.ultimateDamage,dps:Math.round(n.ultimateDamage/h)}),n.sectDamage>0){const w=s.data.skills[s.charDef.sectSkill];E.push({skillId:s.charDef.sectSkill,name:w?.name??s.charDef.sectSkill,icon:w?.icon??s.charDef.sectSkill,kind:"sect",level:1,totalDamage:n.sectDamage,dps:Math.round(n.sectDamage/h)})}E.sort((w,_)=>_.totalDamage-w.totalDamage);const y=[];s.isSoloRun&&s.soloGoldBonus>0&&y.push(`독행 +${Math.round(s.soloGoldBonus*100)}%`),s.plaqueGoldMult>1&&y.push("현판 보너스 +30%"),k={victory:d==="victory",characterId:n.charId,companionId:s.companionId,stageId:n.stageId,difficultyId:n.difficultyId,elapsedSec:n.elapsed,kills:n.kills,silverEarned:n.gold,silverBonusText:y.length>0?y.join(" · "):void 0,level:n.level,weapons:l,passives:p,damageBreakdown:E}}return{phase:d,characterId:n.charId,stageId:n.stageId,difficultyId:n.difficultyId,sectColor:s.charDef.color,elapsedSec:n.elapsed,stageDurationSec:n.duration,hp:n.hp,maxHp:n.maxHp,shield:n.shield,xp:n.xp,xpToNext:n.xpNeed,level:n.level,kills:n.kills,silver:n.gold,weapons:l,passives:p,dash:{cooldownRemaining:n.dashCooldown,cooldownMax:n.dashMaxCooldown,charges:n.dashCharges,maxCharges:n.dashMaxCharges},ultimate:{id:s.charDef.ultimate,name:u?.name??"절초",gauge:n.ultGauge,ready:n.ultGauge>=(s.data.meta.ultGauge?.maxGauge??100)&&s.ultCooldownTimer<=0,activeRemaining:n.ultActiveRemaining},boss:n.bossActive?{id:n.bossId,name:n.bossName,hp:n.bossHp,maxHp:n.bossMaxHp,phase:n.bossPhase>=2?2:1,introLine:n.bossIntroLine}:null,defenseEvent:f,levelUp:x,result:k,stats:{...s.stats},perf:i?{fps:Math.round(o),enemies:n.enemyCount,projectiles:n.projectileCount,orbs:n.orbCount}:void 0}}function Io(s){const e=document.createElement("div");e.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:8;";const t=document.createElement("div");t.style.cssText="position:absolute;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;border:2px solid rgba(255,235,244,0.52);background:rgba(255,235,244,0.1);box-shadow:0 0 12px rgba(0,0,0,0.28);display:none;";const i=document.createElement("div");i.style.cssText="position:absolute;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:rgba(255,240,246,0.72);box-shadow:0 2px 8px rgba(0,0,0,0.35);display:none;",e.appendChild(t),e.appendChild(i),s.appendChild(e);let o=!1;return{update(a){a.active?(o||(t.style.display="block",i.style.display="block",o=!0),t.style.left=`${a.originX}px`,t.style.top=`${a.originY}px`,i.style.left=`${a.knobX}px`,i.style.top=`${a.knobY}px`):o&&(t.style.display="none",i.style.display="none",o=!1)}}}function Ao(s,e){const t=document.createElement("div");t.id="move-guide-overlay",t.style.cssText="position:absolute;left:50%;bottom:112px;transform:translateX(-50%);z-index:9;pointer-events:none;display:none;flex-direction:column;align-items:center;gap:8px;transition:opacity 0.35s ease;";const i=document.createElement("div");i.style.cssText="position:relative;width:88px;height:88px;border-radius:50%;border:2px dashed rgba(255,232,240,0.68);background:rgba(20,24,38,0.38);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(0,0,0,0.35);";const o=document.createElement("div");o.className="gupa-guide-finger",o.style.cssText="width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,#fff5f9 0%,#f5b2c9 75%,rgba(245,178,201,0.2) 100%);border:2px solid #ffffff;box-shadow:0 2px 10px rgba(229,138,165,0.6);display:flex;align-items:center;justify-content:center;",o.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1620" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',i.appendChild(o);const a=document.createElement("div");a.textContent=e,a.style.cssText="padding:5px 12px;border-radius:999px;background:rgba(16,18,28,0.78);border:1px solid rgba(255,224,236,0.35);color:#fff5f8;font-size:13px;font-weight:700;letter-spacing:-0.01em;white-space:nowrap;text-shadow:0 1px 3px rgba(0,0,0,0.8);";const n=document.createElement("div");n.textContent="WASD / 방향키로도 이동할 수 있습니다",n.style.cssText="padding:3px 10px;border-radius:999px;background:rgba(16,18,28,0.66);color:#d7e2f5;font-size:11px;white-space:nowrap;",t.appendChild(i),t.appendChild(a),t.appendChild(n),s.appendChild(t);let d=!1,l=!1;return{setVisible(p,u){p!==d&&(t.style.display=p?"flex":"none",d=p),u!==l&&(n.style.display=u?"block":"none",l=u)}}}function Do(s,e){const t=document.createElement("div");t.id="auto-pause-overlay",t.setAttribute("data-ui-interactive","true"),t.style.cssText="position:absolute;inset:0;z-index:25;background:rgba(14,16,26,0.72);backdrop-filter:blur(4px);display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:pointer;pointer-events:auto;";const i=document.createElement("div");i.style.cssText="padding:20px 26px;border-radius:14px;background:rgba(28,30,44,0.94);border:1.5px solid rgba(240,214,174,0.55);box-shadow:0 12px 32px rgba(0,0,0,0.55);text-align:center;";const o=document.createElement("div");o.textContent="일시정지됨 — 눌러서 계속",o.style.cssText="font-size:17px;font-weight:800;color:#fbf3e6;letter-spacing:-0.01em;";const a=document.createElement("div");return a.textContent="화면을 누르거나 이동 키를 누르면 이어집니다",a.style.cssText="margin-top:6px;font-size:12px;color:#c7cedf;",i.appendChild(o),i.appendChild(a),t.appendChild(i),s.appendChild(t),t.addEventListener("pointerdown",n=>{n.stopPropagation(),e()}),{setVisible(n){t.style.display=n?"flex":"none"}}}async function Ro(){if(typeof navigator<"u"&&typeof navigator.vibrate=="function"){let g=!1;const B=()=>{g=!0};window.addEventListener("pointerdown",B,{capture:!0,once:!0,passive:!0}),window.addEventListener("keydown",B,{capture:!0,once:!0,passive:!0}),window.addEventListener("touchstart",B,{capture:!0,once:!0,passive:!0});const M=navigator.vibrate.bind(navigator);try{Object.defineProperty(navigator,"vibrate",{configurable:!0,value:F=>g?M(F):!1})}catch{}}const s=document.getElementById("game-canvas-host"),e=document.getElementById("hud-root"),t=document.getElementById("game-shell"),i=document.getElementById("menu-backdrop"),o=performance.now();let a=_o(),n,d=null;if(a.autoStart){d=na(()=>import("./renderer-CyEVQsEu.js"),__vite__mapDeps([0,1,2,3]),import.meta.url);const[g]=await Promise.all([$i(a.stageId),ua()]);n=g}else{const[g]=await Promise.all([$i(a.stageId),ua()]);n=g}let l=null,p=null;const u=()=>{try{const g=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,B=typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:8,M=navigator.deviceMemory;if(g&&(typeof M=="number"&&M<=2||B<=2))return"low";if(g&&(typeof M=="number"&&M<=4||B<=4))return"medium"}catch{}return"high"};let f=a.quality==="auto"?u():a.quality,x=a.quality==="auto";const k="gupa_e1_damage_numbers",h=()=>{if(a.damageNumbers)return a.damageNumbers;try{const g=window.localStorage.getItem(k);if(g==="all"||g==="crit"||g==="off")return g}catch{}return"all"};let E="full",y=!1,w=h();const _=g=>{w=g,l&&l.applyStimulusSettings(E,y,g);try{window.localStorage.setItem(k,g)}catch{}},C=async g=>l||p||(p=(async()=>{const B=await(d??na(()=>import("./renderer-CyEVQsEu.js"),__vite__mapDeps([0,1,2,3]),import.meta.url)),M=new B.GameRenderer;return M.postProcessEnabled=a.postProcess,M.tiltShiftEnabled=a.tiltShift,M.qualityTier=f,M.shakeMode=E,M.reduceFlash=y,M.damageNumberMode=w,M.skipIntro=a.skipTime>0||a.botMode!=="off",await M.init(s,g),l=M,M})(),p),$=new Ss,N=Io(t),T=Ao(t,n.texts["hud.moveHint"]??n.texts.moveHint??"화면을 누른 채 끌어 이동");let S=!0,H=0,G=0,D=(()=>{try{const g=window.localStorage.getItem("gupa_e1_hitstop_v1");if(g==="0"||g==="false")return!1}catch{}return!0})();const b=g=>{D=g,m&&(m.hitstopEnabled=g);try{window.localStorage.setItem("gupa_e1_hitstop_v1",g?"1":"0")}catch{}},L=g=>{if(S&&!(typeof navigator>"u"||typeof navigator.vibrate!="function"))try{navigator.vibrate(g)}catch{}};let A=a.autoStart,j=!1,X=!1,Z=0,de=performance.now(),he=a.speed;const ue=a.noTrain?{stats:{},rerolls:0,banishes:0,startLevel:0}:Va(Lt().data,n.meta);let I={characterId:a.charId,stageId:a.stageId,difficultyId:a.difficultyId,metaBonuses:{stats:ue.stats,rerolls:ue.rerolls,banishes:ue.banishes,startLevel:1+ue.startLevel},seed:a.seed};const O=(g,B)=>!g||g===B||!n.characters[g]?null:xt()||ot(Lt().data,g,n.characters[g])?g:null,xe=O(a.companionId,a.charId);let m=new ia(n,{seed:a.seed,charId:a.charId,companionId:xe,stageId:a.stageId,difficulty:a.difficultyId,dailyRuleId:a.dailyRuleId,godMode:a.godMode,metaStats:ue.stats,startLevel:1+ue.startLevel,rerolls:ue.rerolls,banishes:ue.banishes});m.hitstopEnabled=D;let P=new aa(a.botMode);A&&a.skipTime>0&&m.skipToTime(a.skipTime),A&&await C(m);const $e=Number((performance.now()-o).toFixed(1)),te=()=>{A?i.classList.add("hidden"):i.classList.remove("hidden")};te();let ke=0,Ee=performance.now(),Ie=0,ce=60,we=0,Fe=999,ct=0,ge=0,Qe=0;const vt=240,bt=new Float32Array(vt),me=new Float32Array(vt);let dt=0,Ce=0,yt=0,Ye=0,De=0,He=0;const kt=()=>{we=0,Fe=999,ct=0,ge=0,Qe=0,dt=0,Ce=0,yt=0,Ye=0,De=0,He=0},wt={moveX:0,moveY:0,dash:!1,ultimate:!1};let Xe=0,Ze="",Je=null,et=null,_e=0,qt="",Dt="",jt="",ve;if(!document.getElementById("e1-xp-ribbon-style")){const g=document.createElement("style");g.id="e1-xp-ribbon-style",g.textContent=`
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
    `,document.head.appendChild(g)}const St=()=>{const g=m.defenseEvent,B=m.bossEnemyIdx>=0&&m.enemies.alive[m.bossEnemyIdx]?Math.ceil(m.enemies.hp[m.bossEnemyIdx]):0,M=`${A?1:0}|${j?1:0}|${m.status}|${Te>0?1:0}|${Math.floor(m.elapsed)}|${Math.ceil(m.hp)}|${Math.ceil(m.playerShield)}|${m.xp}|${m.level}|${m.kills}|${m.gold}|${m.weapons.length}|${m.passives.length}|${Math.floor(m.ultGauge)}|${m.dashCharges}|${Math.ceil(m.dashCooldown*4)}|${B}|${g?.active?`${Math.ceil(g.timeLeft)}:${Math.ceil(g.hp)}`:0}`;return a.perf?`${M}|${Math.round(ce)}|${m.enemies.activeCount}`:M};let Te=0,ut=!1;const be=(g=!0)=>{const B=St();if(!g&&B===Ze)return;Ze=B;const M=performance.now(),F=Te>0;if(ve?.render(Aa(m,A,j,a.perf,ce,F)),m.bossEnemyIdx>=0&&m.enemies.alive[m.bossEnemyIdx]&&m.enemies.enraged[m.bossEnemyIdx]>=2){const V=e.querySelector(".u1-boss-phase-tag");V&&V.textContent!=="3단계"&&(V.textContent="3단계")}Xe=performance.now()-M},ae=()=>{X&&(X=!1,j=!1,Ge.setVisible(!1),tt(),be(!0))},Ge=Do(t,ae),qe=new Ms(t,{handleActionKeys:!1,isPlayingActive:()=>A&&!j&&m.status==="playing",isRunActive:()=>A&&(m.status==="playing"||j),onPauseToggle:()=>{A&&(j?(X=!1,j=!1,Ge.setVisible(!1)):m.status==="playing"&&(j=!0),tt(),be(!0))},onFirstGesture:()=>$.unlock(),onFirstMove:()=>{X&&ae()},onTapRipple:(g,B)=>{A&&!j&&m.status==="playing"&&l?.spawnTapRipple(g,B)},onSwipeDash:(g,B,M,F)=>{if(!(!A||j||m.status!=="playing"))if(m.dashCharges>0&&m.dashTimer<=0&&m.dashMaxCharges>0){const V=t.getBoundingClientRect();l?.spawnSwipeTrail(g,B,M,F,V.width||390,V.height||844)}else{const V=e.querySelector(".u1-dash-btn");if(V){V.classList.remove("e1-dash-shake"),V.offsetWidth,V.classList.add("e1-dash-shake");let ee=V.querySelector(".e1-dash-notyet");ee||(ee=document.createElement("span"),ee.className="e1-dash-notyet",ee.textContent="아직",V.appendChild(ee)),ee.style.display="block";const pe=Number(V.dataset.e1NotYetTimer||0);pe&&window.clearTimeout(pe),V.dataset.e1NotYetTimer=String(window.setTimeout(()=>{ee&&(ee.style.display="none"),V.classList.remove("e1-dash-shake")},560))}}}}),Mt=Lt().data.settings;if(qe.setSwipeDashSettings(Mt.swipeDashEnabled??!0,Mt.swipeDashSensitivity??"normal"),fetch("./data/controls.json").then(g=>g.ok?g.json():null).then(g=>{g?.swipeDash&&qe.applySwipeConfig(g.swipeDash)}).catch(()=>{}),typeof navigator<"u"&&"serviceWorker"in navigator){if(new URLSearchParams(window.location.search).has("nosw"))navigator.serviceWorker.getRegistrations().then(B=>{const M=new URL("./",window.location.href).href;for(const F of B)(F.scope.startsWith(M)||M.startsWith(F.scope))&&F.unregister()}).catch(()=>{});else if(window.location.protocol==="https:"||window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"){const B=()=>{window.setTimeout(()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})},1500)};document.readyState==="complete"?B():window.addEventListener("load",B,{once:!0})}}const Ve=()=>{$.unlock()};window.addEventListener("pointerdown",Ve,{passive:!0}),window.addEventListener("touchstart",Ve,{passive:!0}),window.addEventListener("touchend",Ve,{passive:!0}),window.addEventListener("keydown",Ve,{passive:!0});let pt=null;const tt=()=>{const g=A&&!j&&!document.hidden&&m.status==="playing",B=navigator.wakeLock;if(!(!B||typeof B.request!="function")){if(g){if(pt&&!pt.released)return;B.request("screen").then(M=>{pt=M}).catch(()=>{})}else if(pt){const M=pt;pt=null,M.release().catch(()=>{})}}};e.addEventListener("click",g=>{const M=g.target?.closest("button");if(!M||M.disabled)return;$.unlock();const F=(M.textContent??"").trim();/출진|한판 더|구매|강화|확정|제작 표시|결과 보기/.test(F)||M.classList.contains("u1-btn-cta")?$.playUiSfx("sfx_ui_confirm"):/뒤로|닫기|취소|나가기|건너뛰기/.test(F)?$.playUiSfx("sfx_ui_cancel"):$.playUiSfx("sfx_ui_click")});const Ut=()=>{!A||j||m.status!=="playing"||P.mode!=="off"||(X=!0,j=!0,Ge.setVisible(!0),be(!0))};document.addEventListener("visibilitychange",()=>{$.setTabHidden(document.hidden),document.hidden&&Ut(),tt()}),window.addEventListener("blur",()=>{Ut(),tt()});let it=!1;const c=(g=!1)=>{if(it||!A||!m)return!1;if(m.status==="victory"||m.status==="defeat")return it=!0,!1;if(!g&&(P.mode!=="off"||m.elapsed<5&&m.kills===0&&m.gold===0))return!1;try{const B=m.getStatsSnapshot(),M=Lt(),F=Ka(M.data,{characterId:B.charId,stageId:B.stageId,difficultyId:B.difficultyId,victory:!1,elapsedSec:B.elapsed,kills:B.kills,silverEarned:B.gold,level:B.level,weaponIds:B.weapons.map(V=>V.id),passiveIds:B.passives.map(V=>V.id),evolvedIds:B.weapons.filter(V=>V.evolved).map(V=>V.id),isDaily:!1},n.characters);return le(F.save),it=!0,!0}catch{return!1}};window.addEventListener("pagehide",()=>{c(!1)}),window.addEventListener("beforeunload",()=>{c(!1)});const v=async g=>{I=g,n.stages[g.stageId]||(n=await $i(g.stageId));const B=g.seed??Date.now()&2147483647,M=g,F="companionId"in M&&M.companionId!==void 0?M.companionId:"allyId"in M&&M.allyId!==void 0?M.allyId:a.companionId??Lt().data.selectedCompanionId??null,V=O(F,g.characterId);let ee=M.dailyRuleId??M.ruleId??a.dailyRuleId??null;if(!ee&&typeof g.seed=="number"){const Be=ai();g.seed===Be.seed&&g.stageId===Be.stageId&&g.characterId===Be.characterId&&(ee=Be.ruleId)}m=new ia(n,{seed:B,charId:g.characterId,companionId:V,stageId:g.stageId,difficulty:g.difficultyId,dailyRuleId:ee,godMode:a.godMode,metaStats:g.metaBonuses?.stats,startLevel:g.metaBonuses?.startLevel??1,rerolls:g.metaBonuses?.rerolls??0,banishes:g.metaBonuses?.banishes??0}),m.hitstopEnabled=D,P=new aa(a.botMode),qe.resetRunMovement(),j=!1,X=!1,Ge.setVisible(!1),ke=0,kt();const pe=!l;$.preloadBattleSfx(),$.playRunStartAccent();const J=await C(m);pe||await J.attachSim(m),A=!0,it=!1,Te=0,ut=!1,de=performance.now(),te(),tt(),window.__game&&(window.__game.sim=m),be(!0)};ve=Lo(e,{getData:()=>n,getRunState:()=>A?Aa(m,A,j,a.perf,ce,Te>0):null,startRun:g=>{$.unlock(),v(g)},endRun:()=>{A&&!it&&m&&m.status==="playing"&&P.mode==="off"&&c(!1),A=!1,j=!1,X=!1,Te=0,ut=!1,Ge.setVisible(!1),te(),tt(),be()},retryRun:()=>{$.unlock();const g=(I.seed??a.seed)+1>>>0;v({...I,seed:g})},setPaused:g=>{A&&(j=g,g||(X=!1,Ge.setVisible(!1)),tt(),be())},chooseLevelUp:g=>{A&&($.playUiSfx("sfx_ui_confirm"),m.chooseLevelUpById(g),be())},rerollLevelUp:()=>{if(!A)return!1;const g=m.rerollLevelUp();return g&&be(),g},banishLevelUp:g=>{if(!A)return!1;const B=m.banishLevelUp(g);return B&&be(),B},triggerDash:()=>{!A||j||qe.triggerDash()},triggerUltimate:()=>{!A||j||qe.triggerUltimate()},applySettings:g=>{$.applyVolume(g.muted,g.masterVolume,g.sfxVolume,g.bgmVolume),S=g.vibration!==!1,E=g.screenShake,y=g.reduceFlash;const B=g.damageNumbers;(B==="all"||B==="crit"||B==="off")&&_(B),l&&l.applyStimulusSettings(g.screenShake,g.reduceFlash,w),qe.setSwipeDashSettings(g.swipeDashEnabled??!0,g.swipeDashSensitivity??"normal")}});const R=()=>E==="off"&&y&&!D&&!S&&w==="off",q=g=>{const B="gupa_e1_prev_stimulus_v1";if(g){try{const ee={screenShake:E,reduceFlash:y,vibration:S,hitstop:D,damageNumbers:w};window.localStorage.setItem(B,JSON.stringify(ee))}catch{}const M=e.querySelector('[data-shake="off"]');M&&!M.classList.contains("active")&&M.click();const F=e.querySelector('[data-toggle="reduceFlash"]');F&&!F.classList.contains("on")&&F.click();const V=e.querySelector('[data-toggle="vibration"]');V&&V.classList.contains("on")&&V.click(),b(!1),_("off")}else{let M={screenShake:"full",reduceFlash:!1,vibration:!0,hitstop:!0,damageNumbers:"all"};try{const pe=window.localStorage.getItem(B);if(pe){const J=JSON.parse(pe);(J.screenShake==="full"||J.screenShake==="reduced"||J.screenShake==="off")&&(M.screenShake=J.screenShake==="off"?"full":J.screenShake),typeof J.reduceFlash=="boolean"&&(M.reduceFlash=J.reduceFlash),typeof J.vibration=="boolean"&&(M.vibration=J.vibration),typeof J.hitstop=="boolean"&&(M.hitstop=J.hitstop),(J.damageNumbers==="all"||J.damageNumbers==="crit"||J.damageNumbers==="off")&&(M.damageNumbers=J.damageNumbers==="off"?"all":J.damageNumbers)}}catch{}const F=e.querySelector(`[data-shake="${M.screenShake}"]`);F&&!F.classList.contains("active")&&F.click();const V=e.querySelector('[data-toggle="reduceFlash"]');V&&V.classList.contains("on")!==M.reduceFlash&&V.click();const ee=e.querySelector('[data-toggle="vibration"]');ee&&ee.classList.contains("on")!==M.vibration&&ee.click(),b(M.hitstop),_(M.damageNumbers)}l&&l.applyStimulusSettings(E,y,w),Q()},Q=()=>{const g=e.querySelector('[data-toggle="reduceFlash"]');if(!g)return;const B=g.closest(".u1-setting-row"),M=B?.parentElement;if(!B||!M)return;const F=R();let V=M.querySelector("[data-e1-low-stimulus]");if(V)V.classList.toggle("on",F),V.setAttribute("aria-checked",String(F));else{const se=document.createElement("div");se.className="u1-setting-row",se.setAttribute("data-e1-low-stimulus-row","1");const ye=document.createElement("div");ye.style.cssText="min-width:0;flex:1";const fe=document.createElement("div");fe.className="u1-setting-name",fe.textContent="자극 줄이기";const Ne=document.createElement("div");Ne.className="u1-setting-desc",Ne.textContent="흔들림·번쩍임·멈칫·진동·숫자 한 번에 끄기",ye.append(fe,Ne),V=document.createElement("button"),V.type="button",V.className=`u1-switch${F?" on":""}`,V.setAttribute("role","switch"),V.setAttribute("aria-checked",String(F)),V.setAttribute("aria-label","자극 줄이기"),V.dataset.e1LowStimulus="1",V.addEventListener("click",()=>{q(!R())}),se.append(ye,V),(M.querySelector("[data-shake]")?.closest(".u1-setting-row")??B).insertAdjacentElement("beforebegin",se)}const ee=M.querySelectorAll("[data-e1-dmg]");ee.length>0&&ee.forEach(se=>se.classList.toggle("active",se.dataset.e1Dmg===w));const pe=M.querySelectorAll("[data-e1-hitstop]");if(pe.length>0&&pe.forEach(se=>se.classList.toggle("active",se.dataset.e1Hitstop===(D?"1":"0"))),M.querySelector("[data-damage-numbers]")||M.querySelector("[data-e1-damage-row]"))return;const J=document.createElement("div");J.className="u1-setting-row",J.setAttribute("data-e1-damage-row","1");const Be=document.createElement("span");Be.className="u1-setting-name",Be.textContent="피해 숫자";const Rt=document.createElement("div");Rt.className="u1-mini-seg";const Mi=[["off","끄기"],["crit","치명타만"],["all","전부"]],re=[];for(const[se,ye]of Mi){const fe=document.createElement("button");fe.type="button",fe.className=`u1-mini-seg-btn${w===se?" active":""}`,fe.textContent=ye,fe.dataset.e1Dmg=se,fe.addEventListener("click",()=>{_(se);for(const Ne of re)Ne.classList.toggle("active",Ne.dataset.e1Dmg===se);Q()}),re.push(fe),Rt.appendChild(fe)}if(J.append(Be,Rt),B.insertAdjacentElement("afterend",J),!M.querySelector("[data-e1-hitstop-row]")){const se=document.createElement("div");se.className="u1-setting-row",se.setAttribute("data-e1-hitstop-row","1");const ye=document.createElement("span");ye.className="u1-setting-name",ye.textContent="타격 멈칫";const fe=document.createElement("div");fe.className="u1-mini-seg";const Ne=[];for(const[Ot,ns]of[[!0,"켜기"],[!1,"끄기"]]){const $t=document.createElement("button");$t.type="button",$t.className=`u1-mini-seg-btn${D===Ot?" active":""}`,$t.textContent=ns,$t.dataset.e1Hitstop=Ot?"1":"0",$t.addEventListener("click",()=>{b(Ot);for(const Ji of Ne)Ji.classList.toggle("active",Ji.dataset.e1Hitstop===(Ot?"1":"0"));Q()}),Ne.push($t),fe.appendChild($t)}se.append(ye,fe),J.insertAdjacentElement("afterend",se)}};new MutationObserver(()=>{if(Q(),m&&m.dashMaxCharges===0){const g=e.querySelector('button[aria-label*="경공"], .u1-dash-btn');if(g&&g.dataset.e1NoDash!=="1"&&(g.dataset.e1NoDash="1",g.classList.contains("daily-locked")||(g.style.opacity="0.38",g.style.filter="grayscale(0.9)",g.style.pointerEvents="none"),!(g.textContent??"").includes("금지"))){const B=g.querySelector("span:last-child");B&&(B.textContent="금지")}}}).observe(e,{childList:!0,subtree:!0});const at={lantern:{source:"unloaded",file:"",triangles:0,parts:0,widthM:0,heightM:0},gate:{source:"unloaded",file:"",triangles:0,parts:0,widthM:0,heightM:0}},ht=()=>{let g=1e3/Math.max(1,ce),B=g,M=g;if(Ce>0){let V=0;for(let pe=0;pe<Ce;pe++){const J=bt[pe];me[pe]=J,V+=J}g=V/Ce;const ee=me.subarray(0,Ce);ee.sort(),B=ee[Math.min(Ce-1,Math.floor(Ce*.95))],M=ee[Math.min(Ce-1,Math.floor(Ce*.99))]}const F=l;return{fps:ce,avgFps:ct>0?we/ct:ce,minFps:ct>0?Fe:ce,frameSamples:ct,avgFrameMs:Number(g.toFixed(2)),p95FrameMs:Number(B.toFixed(2)),p99FrameMs:Number(M.toFixed(2)),maxFrameMs:Number(yt.toFixed(2)),qualityTier:F?F.qualityTier:f,autoQuality:x,timings:{envMs:Number((F?.lastTimings.envMs??0).toFixed(2)),updateMs:Number((F?.lastTimings.updateMs??0).toFixed(2)),webglMs:Number((F?.lastTimings.webglMs??0).toFixed(2)),overlayMs:Number((F?.lastTimings.overlayMs??0).toFixed(2)),uiMs:Number(Xe.toFixed(2))},lastStepMs:m.lastStepMs,avgStepMs:m.getStatsSnapshot().avgStepMs,enemyCount:m.enemies.activeCount,projectileCount:m.projectiles.activeCount,orbCount:m.orbs.activeCount,drawCalls:F?.drawCalls??0,dataSource:n.source,loadedSprites:F?F.sprites.getLoadedIds():[],bootMs:$e,jsHeapMB:(()=>{const V=performance.memory;return V&&typeof V.usedJSHeapSize=="number"?Number((V.usedJSHeapSize/(1024*1024)).toFixed(1)):null})(),gpuMemory:F?F.getGpuMemoryStats():{textures:0,geometries:0,estGpuMB:0,enemyMegaSize:0,packedEnemySprites:[]},bakedFxCount:F?.pixelFx.bakedCount??0,floorAvgLuminance:F?.floorAvgLuminance??96,stageExposures:F?F.getStageExposures():{},meshProps:F?.meshRenderer.activePropCount??0,meshAssets:F?F.meshRenderer.getAssetInfo():at}};window.__game={sim:m,ui:ve,stats:()=>m.getStatsSnapshot(),setSpeed:g=>{he=Math.max(.25,Math.min(32,g))},grantLevel:(g=1)=>{m.grantLevel(g),be(!0)},spawn:(g,B=1)=>m.spawn(g,B),spawnBoss:g=>{const B=m.spawnBossNow(g);return Re(),be(!0),B},triggerUlt:()=>{m.ultGauge=100,m.step({moveX:0,moveY:0,dash:!1,ultimate:!0},Et),Re(),be(!0)},triggerJointStrike:g=>{const B=m.triggerJointStrikeNow(g);return Re(),be(!0),B},triggerCompanionStrike:()=>{const g=m.triggerCompanionJointStrike();return Re(),be(!0),g},getAvailableCompanions:g=>{const B=g??m.charId,M=Lt().data,F=xt();return Object.keys(n.characters).filter(V=>V!==B&&(F||ot(M,V,n.characters[V])))},triggerHazard:()=>{const g=m.triggerStageHazardNow();return Re(),g},triggerEvent:g=>{m.startDefenseEvent(g),be(!0)},settleInterruptedRun:()=>c(!0),audioState:()=>$.getDebugState(),enableSfxLog:g=>$.enableSfxLog(g,!1),getSfxLog:()=>$.getSfxLog(),clearSfxLog:()=>$.clearSfxLog(),playHeartbeatLow:(g=1)=>$.playHeartbeatLow(g),setQuality:g=>{g==="auto"?(x=!0,Ye=0,De=0):(x=!1,f=g,l?.setQualityTier(g))},setDamageNumbers:g=>{_(g)},getDamageNumbers:()=>w,getStimulusState:()=>({screenShake:E,reduceFlash:y,hitstopEnabled:D,vibrationEnabled:S,damageNumbers:w,lowStimulus:R()}),triggerInkBanner:(g,B="오의 각성",M=16770155,F=1.2,V=!0)=>{l?.triggerInkBanner(g,B,M,F,V)},resetPerf:kt,perf:ht,renderDiag:()=>l?.getRenderDiagnostics()??null,restart:async(g={})=>{a={...a,...g},he=a.speed,l&&(l.postProcessEnabled=a.postProcess,l.tiltShiftEnabled=a.tiltShift),await v({characterId:a.charId,stageId:a.stageId,difficultyId:a.difficultyId,metaBonuses:I.metaBonuses,seed:a.seed}),a.skipTime>0&&(m.skipToTime(a.skipTime),be(!0))}};function Re(){l?.ingestEvents(m.events,m),$.processEvents(m.events,m.charId,m.elapsed);let g=!1;for(let B=0;B<m.events.count;B++){const M=m.events.items[B];if(M.type===W.Hit&&(M.flag&1)===1){const F=performance.now();F-H>=120&&(H=F,L(12))}else if(M.type===W.GuardBreak)L(M.value===Ei.Boss?[24,18,42]:[16,14,28]);else if(M.type===W.BossSlam)L(M.flag>=2?[18,12,26]:14);else if(M.type===W.BossKill)L([30,22,30,22,65]);else if(M.type===W.Kill&&M.value===Ei.Elite)L([18,22,34]);else if(M.type===W.PlayerHit)L([24,18,36]),ve.notify({type:"playerHurt"});else if(M.type===W.Ultimate)L([22,16,42]),ve.notify({type:"ultimateCast",name:M.text,sectColor:m.charDef.color}),g=!0;else if(M.type===W.Evolve)L([18,14,18,14,45]),ve.notify({type:"evolutionAwaken",name:M.text,sectColor:m.charDef.color}),g=!0;else if(M.type===W.BossSpawn)L([28,18,40]),ve.notify({type:"toast",text:`마두 출현 — ${M.text}`}),g=!0;else if(M.type===W.BossEnrage)L([28,20,44]),ve.notify({type:"toast",text:M.text}),g=!0;else if(M.type===W.EliteSpawn)L([18,14,24]),ve.notify({type:"toast",text:`정예 등장: ${M.text}`});else if(M.type===W.EventStart||M.type===W.EventEnd)L(M.type===W.EventStart?16:M.flag===1?[18,12,28]:[30,18]),ve.notify({type:"toast",text:M.text}),g=!0;else if(M.type===W.ChestOpen)L([16,12,24]),ve.notify({type:"toast",text:`비급 상자: ${M.text}`}),g=!0;else if(M.type===W.JointStrike){const F=(M.text||"협객 합격 지원").split("|"),V=F[0]||"협객 합격 지원",ee=F[1]||void 0,pe=F[2]||m.jointStrikeAllyId||m.companionId||"",J=pe?n.characters[pe]:void 0;pe?ve.notify({type:"companionAppear",companionId:pe,name:J?`${J.sect} ${J.name}`:V,skillName:ee,sectColor:J?.color}):ve.notify({type:"toast",text:`${V}!`}),g=!0}else M.type===W.Revive?(ve.notify({type:"toast",text:n.texts.reviveBanner??"기사회생으로 다시 일어섰습니다!"}),g=!0):M.type===W.Pickup&&M.flag===10?((!et||!et.isConnected)&&(et=e.querySelector(".u1-xp-ribbon-fill")),et&&(et.classList.add("e1-xp-surge"),_e=.22),m.level<=2&&(g=!0)):M.type===W.LevelUp?(L([14,12,22]),g=!0):(M.type===W.Victory||M.type===W.Defeat)&&(L(M.type===W.Victory?[20,16,20,16,50]:[45,25,65]),it=!0,ut||(ut=!0,Te=he>=8?0:2.5,Te>0&&(M.type===W.Victory?l?.triggerInkBanner("혈월을 베고 동이 튼다",m.stageDef.name,16770155,2.35,!0):l?.triggerInkBanner("쓰러지다","붉은 달이 산문을 덮는다",14235720,2.35,!1))),g=!0)}return g}function ci(g){const B=performance.now();Xe=0;const M=Math.max(.001,(g-Ee)/1e3),F=Math.min(.1,M);if(Ee=g,ge+=M,Qe++,ge>=.25&&(ce=Qe/ge,ge=0,Qe=0,A&&m.tick>30&&(we+=ce,ct++,ce<Fe&&(Fe=ce))),x&&l!==null&&A&&!j&&m.tick>30&&l&&(Ye+=M,De++,Ye>=.35)){const re=De/Ye;Ye=0,De=0,re<48?(He++,He>=2&&(He=0,l.qualityTier==="high"&&re<38?l.setQualityTier("low"):l.qualityTier==="high"&&re<48?l.setQualityTier("medium"):l.qualityTier==="medium"&&re<46&&l.setQualityTier("low"))):He=0}let ee=!1;if(A&&!j&&(m.status==="levelup"&&P.mode!=="off"&&(m.chooseLevelUp(P.chooseLevelUp(m)),ee=!0),m.status==="playing")){const re=m.bossVictoryDelay>0?.25:he===1&&m.massKillSlowMoTimer>0?.38:he;ke+=F*re;const se=re<=1?2:Math.max(4,Math.ceil(re*2));let ye=0;for(;ke>=Et&&ye<se&&m.status==="playing";)P.mode!=="off"?P.decideInput(m,wt):qe.sample(wt,Et),m.step(wt,Et),Re()&&(ee=!0),P.mode!=="off"&&m.pendingLevelUps>0&&(m.chooseLevelUp(P.chooseLevelUp(m)),ee=!0),ke-=Et,ye++;ke>Et*4&&(ke=0)}A&&j&&qe.pollGamepadPauseOnly(),A&&(m.status==="victory"||m.status==="defeat")&&(ut||(ut=!0,Te=he>=8?0:2.5,Te>0&&(m.status==="victory"?l?.triggerInkBanner("혈월을 베고 동이 튼다",m.stageDef.name,16770155,2.35,!0):l?.triggerInkBanner("쓰러지다","붉은 달이 산문을 덮는다",14235720,2.35,!1))),Te>0&&(Te=Math.max(0,Te-M),Te<=0&&(ee=!0)));const pe=Math.max(0,Math.min(1,ke/Et));if(_e>0&&(_e=Math.max(0,_e-F),_e<=0&&et&&et.classList.remove("e1-xp-surge")),A&&l){const re=m.hitstopTimer>0?0:m.bossVictoryDelay>0?.25:m.massKillSlowMoTimer>0?.28:Math.min(1,he);if(l.render(m,pe,F,re),(!Je||!Je.isConnected)&&(Je=e.querySelector(".u1-feet-hp"),qt="",Dt="",jt=""),Je){const se=l.getPlayerFootScreenPct(),ye=`${se.xPct.toFixed(1)}%`,fe=`calc(${se.yPct.toFixed(1)}% + 8px)`,Ne=se.visible?"1":"0";ye!==qt&&(Je.style.left=ye,qt=ye),fe!==Dt&&(Je.style.top=fe,Dt=fe),Ne!==jt&&(Je.style.opacity=Ne,jt=Ne)}}const J=A&&!j&&m.status==="playing";let Be="normal";if(m.bossEnemyIdx>=0&&m.enemies.alive[m.bossEnemyIdx])Be="boss";else if(m.defenseEvent?.active||m.enemies.activeCount>=120)Be="elite";else if(m.enemies.activeCount>0){for(let re=0;re<m.enemies.capacity;re++)if(m.enemies.alive[re]&&m.enemies.tier[re]===Ei.Elite){Be="elite";break}}J&&m.telegraphs.activeCount>Z&&$.playSfx("sfx_danger_warn",{pitchSpread:.04,volume:.5,priority:!0,fallback:()=>$.playUiSfx("sfx_ui_cancel")}),Z=m.telegraphs.activeCount;const Rt=A?m.status==="victory"||m.status==="defeat"?"result":"playing":"title";if($.update(F,{stageId:m.stageId,charId:m.charId,intensity:Be,moving:Math.abs(m.playerVx)>.2||Math.abs(m.playerVy)>.2,blizzardActive:m.blizzardActiveTimer>0,runActive:A,paused:j||Rt==="playing"&&m.status!=="playing",screenMode:Rt}),J){const re=m.hp/Math.max(1,m.stats.maxHp);if(m.hp>0&&re<.15){G+=F;const fe=re<.08?.68:.86;G>=fe&&(G=0,$.playHeartbeatLow(re<.08?1:.8))}else G=.72;N.update(qe.getJoystickVisual());const se=P.mode==="off"&&!qe.hasMoved,ye=se&&g-de<3200;T.setVisible(se,ye)}else N.update(Co),T.setVisible(!1,!1);Ie+=M;const Mi=l?.qualityTier==="low"?.2:.1;if(A&&(ee||Ie>=Mi)&&(Ie=0,be(ee)),A&&m.tick>30){const re=performance.now()-B;bt[dt]=re,dt=(dt+1)%vt,Ce<vt&&Ce++,re>yt&&(yt=re)}requestAnimationFrame(ci)}requestAnimationFrame(ci)}Ro();export{No as h,ua as l};
