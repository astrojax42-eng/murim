import{g as Nt,r as ji,c as Jn,i as Ga,d as gt,e as ys,f as Na,h as Sn,j as fr,k as Oa,l as ws,m as qa,D as hr,n as eo,M as Co,o as Eo,p as Ii,q as ks,s as mr,t as Pt,u as va,v as to,w as br,x as Ss,y as xr,z as $n,E as Mn,F as vr,G as $s,H as yr,I as Lo,J as ce,K as wr,L as kr,N as Sr,O as Zi,P as $r,Q as Mr,R as Cr,T as Er,U as Lr,V as Tr,X as Ar,Y as Rr,Z as Ir,_ as To,$ as Br}from"./sim-core-D47Lbf5j.js";const Ao=2,Ct=8,Ji=["취권","매화","청풍","혈월","태극","금강","낙화","백운","천뢰","빙백","비도","적월","운무","자하","흑풍","설매","옥봉","화경","청명","일섬","만천","칠성","현빙","무극","호신","신검","유성","벽력","창공","송풍"],en=["소협","낭자","검객","도사","행자","무승","협객","검수","산인","거사","유협","방랑","수사","낭인","고수","제자","검선","풍객","달인","무인","수호","기협","선객","장로","초수","영웅","맹주","신수","의협","화객"],zr=["운영자","관리자","어드민","시스템","공지","개발자","테스트서버","시발","씨발","씨팔","시팔","병신","븅신","개새","개세","지랄","존나","좆","미친놈","미친년","닥쳐","꺼져","창녀","걸레","섹스","야동","자지","보지","느금","니애미","엠창","한남","한녀","admin","gm","staff","moderator","system","fuck","shit","bitch","asshole","bastard","dick","pussy","porn","sex","nazi","slut"],Pr=/^[가-힣a-zA-Z0-9]+$/;function oi(i){return Array.from(i).length}function aa(i){if(i){let t=2166136261;for(let r=0;r<i.length;r+=1)t^=i.charCodeAt(r),t=Math.imul(t,16777619);return`무명객${1e3+(t>>>0)%9e3}`}return`무명객${Math.floor(1e3+Math.random()*9e3)}`}function Ms(i){for(let e=0;e<8;e+=1){const t=Ji[Math.floor(Math.random()*Ji.length)]??"매화",a=en[Math.floor(Math.random()*en.length)]??"소협",r=`${t}${a}`;if(r!==i)return r}return`${Ji[0]}${en[0]}`}function zt(i){const e=typeof i=="string"?i:"",t=oi(e);if(t===0)return{valid:!1,cleaned:e,length:t,error:"닉네임을 입력하시오"};if(/\s/.test(e))return{valid:!1,cleaned:e,length:t,error:"공백은 넣을 수 없다"};if(t<Ao)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${Ao}~${Ct}자로 입력하시오`};if(t>Ct)return{valid:!1,cleaned:e,length:t,error:`닉네임은 ${Ct}자 이하로 입력하시오`};if(!Pr.test(e))return{valid:!1,cleaned:e,length:t,error:"한글·영문·숫자만 사용할 수 있다"};const a=e.toLowerCase();for(const r of zr)if(a.includes(r))return{valid:!1,cleaned:e,length:t,error:"사용할 수 없는 낱말이 포함되어 있다"};return{valid:!0,cleaned:e,length:t}}const tn="gupa_survivors_account_v1",Li={googleEnabled:!1,serverLabel:"TEST 서버",buildVersion:"v0.1"};function Dr(i){const e=i??{},t=e.config&&typeof e.config=="object"?e.config:null,a=t?.auth&&typeof t.auth=="object"?t.auth:null;return{googleEnabled:typeof a?.googleEnabled=="boolean"?a.googleEnabled:Li.googleEnabled,serverLabel:typeof a?.serverLabel=="string"&&a.serverLabel.trim().length>0?a.serverLabel.trim():Li.serverLabel,buildVersion:typeof a?.buildVersion=="string"&&a.buildVersion.trim().length>0?a.buildVersion.trim():Li.buildVersion}}function Qa(){return`guest_${Math.floor(1e3+Math.random()*9e3)}`}let an=!1,Ra=!1;function nn(i,e){return!i||i===e?!0:i.fallback===e}function on(){try{const i=window,e=i.__game?.authProvider??i.__game?.auth??i.__GUPA_AUTH_PROVIDER__;if(e&&typeof e=="object")return e}catch{}return null}function bi(i,e){const a=((i&&typeof i=="object"&&"code"in i?String(i.code??""):"")||String(e??"")).toLowerCase();return a.includes("popup-closed")||a.includes("cancelled")||a.includes("canceled")?{code:"CANCELLED",message:"로그인이 취소되었다"}:a.includes("popup-blocked")||a.includes("popup_blocked")?{code:"POPUP_BLOCKED",message:"팝업이 막혔다 — 다시 누르시오"}:a.includes("already-in-use")||a.includes("already_linked")?{code:"ALREADY_LINKED",message:"이미 다른 기록과 연결된 구글 계정입니다"}:{code:"ERROR",message:"잠시 후 다시 시도하시오"}}class Nr{config;listeners=new Set;session;constructor(e,t){this.config={...Li,...e},this.session=this.readStoredSession(t)}getConfig(){return{...this.config}}getSession(){return{...this.session}}hasEnteredOnce(){return this.session.mode!=="none"}async signInGoogle(){const e=on();if(e&&!nn(e,this)&&!Ra&&typeof e.signInGoogle=="function"){Ra=!0;try{const t=await e.signInGoogle();if(t.ok){const r=t.session??(typeof e.getSession=="function"?e.getSession():void 0),s=this.session.displayName,n=r?.displayName&&zt(r.displayName).valid?r.displayName:s,c=!!(t.hasNickname??r?.hasNickname)||!!n&&!/^무명객\d{4}$/.test(n),l={...this.session,...r,mode:"google",displayName:n,hasNickname:c,signedInAt:Date.now()};return this.session=l,this.persistSession(l),this.emit(),{ok:!0,session:this.getSession(),hasNickname:c}}const a=bi(t,t.code);return{ok:!1,code:a.code,session:this.getSession(),message:t.message||a.message}}catch(t){const a=bi(t);return{ok:!1,code:a.code,session:this.getSession(),message:a.message}}finally{Ra=!1}}return{ok:!1,code:"ERROR",session:this.getSession(),message:"잠시 후 다시 시도하시오"}}async signInGuest(e){const t=this.session.guestId||Qa();let a=this.session.displayName||aa(t);if(typeof e=="string"&&e.length>0){const s=zt(e);s.valid&&(a=s.cleaned)}const r={mode:"guest",displayName:a,guestId:t,signedInAt:Date.now()};return this.session=r,this.persistSession(r),this.emit(),{ok:!0,session:this.getSession()}}async signOut(){const e=on();if(e&&!nn(e,this)&&!an&&typeof e.signOut=="function"){an=!0;try{await e.signOut()}catch{}finally{an=!1}}const t=Qa();this.session={mode:"none",displayName:aa(t),guestId:t};try{window.localStorage.removeItem(tn)}catch{}this.emit()}async linkGuestToGoogle(){const e=on();if(e&&!nn(e,this)&&!Ra&&typeof e.linkGuestToGoogle=="function"){Ra=!0;try{const t=await e.linkGuestToGoogle();if(t.ok){const r=t.session??(typeof e.getSession=="function"?e.getSession():void 0),s={...this.session,...r,mode:"google",displayName:this.session.displayName||r?.displayName||aa(this.session.guestId),hasNickname:!0,signedInAt:Date.now()};return this.session=s,this.persistSession(s),this.emit(),{ok:!0,session:this.getSession(),message:"구글 계정에 연결되었습니다"}}const a=bi(t,t.code);return{ok:!1,code:a.code,session:this.getSession(),message:t.message||a.message}}catch(t){const a=bi(t);return{ok:!1,code:a.code,session:this.getSession(),message:a.message}}finally{Ra=!1}}return{ok:!1,code:"ERROR",session:this.getSession(),message:"잠시 후 다시 시도하시오"}}async checkNicknameAvailability(e){const t=zt(e);return t.valid?{available:!0}:{available:!1,reason:t.error}}async setNickname(e){const t=zt(e);if(!t.valid)return{ok:!1,error:t.error};const a=await this.checkNicknameAvailability(t.cleaned);if(!a.available)return{ok:!1,error:a.reason||"이미 사용 중인 닉네임이다"};const r=this.session.guestId||Qa(),s={...this.session,guestId:r,displayName:t.cleaned};return this.session=s,s.mode!=="none"&&this.persistSession(s),this.emit(),{ok:!0,nickname:t.cleaned}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){const e=this.getSession();this.listeners.forEach(t=>{try{t(e)}catch{}})}readStoredSession(e){try{const r=window.localStorage.getItem(tn);if(r){const s=JSON.parse(r);if(s&&(s.mode==="guest"||s.mode==="google")){const n=typeof s.guestId=="string"&&s.guestId?s.guestId:Qa(),c=typeof s.displayName=="string"&&s.displayName!=="게스트"&&zt(s.displayName).valid?s.displayName:e&&zt(e).valid?e:aa(n);return{mode:s.mode,displayName:c,guestId:n,uid:typeof s.uid=="string"?s.uid:void 0,hasNickname:s.hasNickname,signedInAt:typeof s.signedInAt=="number"?s.signedInAt:Date.now()}}}}catch{}const t=Qa();return{mode:"none",displayName:e&&zt(e).valid?e:aa(t),guestId:t}}persistSession(e){try{window.localStorage.setItem(tn,JSON.stringify(e))}catch{}}}function sn(i,e){if(!i||typeof i!="object")return null;const t=i;if(typeof t.characterId!="string"||typeof t.stageId!="string")return null;const a=typeof t.elapsedSec=="number"?t.elapsedSec:typeof t.survivalSec=="number"?t.survivalSec:typeof t.clearTimeSec=="number"?t.clearTimeSec:0,r=typeof t.trainingLevels=="number"?Math.max(0,Math.floor(t.trainingLevels)):typeof t.trainingLevelSum=="number"?Math.max(0,Math.floor(t.trainingLevelSum)):void 0;return{id:typeof t.id=="string"&&t.id?t.id:`e1_${e}`,timestamp:typeof t.timestamp=="number"&&Number.isFinite(t.timestamp)?t.timestamp:Date.now(),characterId:t.characterId,companionId:typeof t.companionId=="string"&&t.companionId?t.companionId:null,stageId:t.stageId,difficultyId:typeof t.difficultyId=="string"&&t.difficultyId?t.difficultyId:"normal",victory:!!t.victory,elapsedSec:Math.max(0,a),kills:typeof t.kills=="number"&&Number.isFinite(t.kills)?Math.max(0,Math.floor(t.kills)):0,silverEarned:typeof t.silverEarned=="number"&&Number.isFinite(t.silverEarned)?Math.max(0,Math.floor(t.silverEarned)):0,level:typeof t.level=="number"&&Number.isFinite(t.level)?Math.max(1,Math.floor(t.level)):1,trainingLevels:r,isDaily:!!t.isDaily,isLegacyBuild:!!t.isLegacyBuild,versionUnverified:!!t.versionUnverified,versionNote:typeof t.versionNote=="string"?t.versionNote:void 0}}function qr(){const i=[];try{const e=window,t=e.__game?.leaderboard?.recent?.(100);if(Array.isArray(t))for(const r of t){const s=sn(r,i.length);s&&i.push(s)}const a=e.__game?.getLocalRecords?.();if(Array.isArray(a))for(const r of a){const s=sn(r,i.length);s&&i.push(s)}if(typeof window<"u"&&window.localStorage){const r=window.localStorage.getItem("gupa_survivors_leaderboard_v1");if(r){const s=JSON.parse(r),n=Array.isArray(s)?s:s&&typeof s=="object"&&Array.isArray(s.entries)?s.entries:[];for(const c of n){const l=sn(c,i.length);l&&i.push(l)}}}}catch{}return i}function Hr(i){const e=new Set,t=new Set,a=[],r=[...qr(),...i.bestRecords??[]],s=Object.values(i.upgrades??{}).reduce((n,c)=>n+Math.max(0,Math.floor(c||0)),0);for(const n of r){const c=`${n.characterId}:${n.stageId}:${Math.round(n.elapsedSec)}:${n.kills}:${n.victory?1:0}`;n.id&&e.has(n.id)||t.has(c)||(n.id&&e.add(n.id),t.add(c),a.push({...n,companionId:n.companionId??null,trainingLevels:typeof n.trainingLevels=="number"?n.trainingLevels:s}))}return a}function Za(i,e,t){let r=Hr(i).slice();return t.category==="fastestClear"?(r=r.filter(s=>s.victory),t.stageId&&t.stageId!=="all"&&(r=r.filter(s=>s.stageId===t.stageId)),r.sort((s,n)=>s.elapsedSec-n.elapsedSec||n.kills-s.kills||n.timestamp-s.timestamp)):t.category==="bestTime"?(t.stageId&&t.stageId!=="all"&&(r=r.filter(s=>s.stageId===t.stageId)),r.sort((s,n)=>n.elapsedSec-s.elapsedSec||Number(n.victory)-Number(s.victory)||n.kills-s.kills||n.timestamp-s.timestamp)):t.category==="mostKills"?(t.stageId&&t.stageId!=="all"&&(r=r.filter(s=>s.stageId===t.stageId)),r.sort((s,n)=>n.kills-s.kills||n.elapsedSec-s.elapsedSec||n.timestamp-s.timestamp)):(t.characterId&&t.characterId!=="all"&&(r=r.filter(s=>s.characterId===t.characterId)),r.sort((s,n)=>Number(n.victory)-Number(s.victory)||n.elapsedSec-s.elapsedSec||n.kills-s.kills||n.timestamp-s.timestamp)),r.map((s,n)=>({rank:n+1,id:s.id,nickname:e,characterId:s.characterId,companionId:s.companionId??null,stageId:s.stageId,difficultyId:s.difficultyId,victory:s.victory,elapsedSec:s.elapsedSec,kills:s.kills,level:s.level,trainingLevels:s.trainingLevels??0,timestamp:s.timestamp,isMe:!0,isLegacyBuild:!!s.isLegacyBuild,versionUnverified:!!s.versionUnverified,versionNote:s.versionNote||""}))}function _r(i,e,t){const a=Za(i,e,{category:"bestTime",stageId:"all"}),r=Za(i,e,{category:"mostKills",stageId:"all"}),s=t.victory?Za(i,e,{category:"fastestClear",stageId:t.stageId}):[],n=b=>b.characterId===t.characterId&&b.stageId===t.stageId&&b.victory===t.victory&&Math.abs(b.elapsedSec-t.elapsedSec)<1.5&&b.kills===t.kills,c=b=>{const x=b.find(n);return x?x.rank:null},l=c(a),u=c(r),g=t.victory?c(s):null;return{totalLocalRuns:a.length,bestTimeRank:l,mostKillsRank:u,fastestClearRank:g,isNewPersonalBest:l===1||u===1||g===1}}const Cs="gupa_survivors_coupons_v1",Cn=4,ao=20,Or=5,Ro=3e4;function Ja(i){return i.replace(/\s+/g,"").toUpperCase().replace(/[^A-Z0-9-]/g,"").slice(0,ao)}function Es(i){return i.length>=Cn&&i.length<=ao&&/^[A-Z0-9-]+$/.test(i)}function jr(i){return!i||i.length===0?"보상 지급":i.map(e=>e.label?e.label:e.type==="silver"||e.type==="gold"?`은자 ${e.amount.toLocaleString("ko-KR")}냥`:e.type==="reroll"||e.type==="rerollTicket"?`새로고침권 ${e.amount}장`:`${e.type} +${e.amount}`).join(" · ")}function io(i){const e=[];if(Array.isArray(i.rewards))for(const t of i.rewards)!t||typeof t.amount!="number"||t.amount<=0||e.push({type:t.type==="gold"?"silver":t.type,amount:Math.floor(t.amount),label:t.label});if(e.length===0){const t=Math.floor(i.silver??i.gold??0);t>0&&e.push({type:"silver",amount:t});const a=Math.floor(i.rerolls??0);a>0&&e.push({type:"reroll",amount:a})}return e}function Ls(){try{const i=window.localStorage.getItem(Cs);if(!i)return[];const e=JSON.parse(i);return Array.isArray(e)?e.filter(t=>!!(t&&typeof t=="object"&&typeof t.prefix4=="string")).slice(0,30):[]}catch{return[]}}function Ur(i,e,t=Date.now()){const a=Ls(),s=[{prefix4:Ja(i).slice(0,4),redeemedAt:t,rewardSummary:jr(e),rewards:e},...a].slice(0,30);try{window.localStorage.setItem(Cs,JSON.stringify(s))}catch{}return s}function Fr(){try{const i=window,e=i.__game?.couponProvider??i.__game?.coupons??i.__GUPA_COUPON_PROVIDER__;if(e&&typeof e.redeem=="function")return e}catch{}return null}async function Ts(i){const e=Ja(i);if(!Es(e))return{ok:!1,code:e,reason:"invalid_format"};const t=Fr();if(t)try{const a=await t.redeem(e);return{...a,code:e,rewards:io(a)}}catch{return{ok:!1,code:e,reason:"error"}}return{ok:!1,code:e,reason:"not_found"}}const Gr=[{id:"all",label:"전체"},{id:"survival",label:"생존"},{id:"combat",label:"전투"},{id:"stage",label:"장"},{id:"sect",label:"문파"},{id:"build",label:"빌드"},{id:"event",label:"사건"},{id:"meta",label:"수련"},{id:"challenge",label:"도전"}];let za=null,rn=null;async function Io(){return za||(rn||(rn=fetch("./data/achievements.json",{cache:"no-store"}).then(i=>i.ok?i.json():[]).then(i=>(za=Array.isArray(i)?i:[],za)).catch(()=>(za=[],[]))),rn)}function Kr(){return za??[]}const Bo={rank1:1,rank2:2,rank3:3,rank4:4,rank5:5,rank6:6,rank7:7};function Wr(i,e,t){const a=i.condition,r=Math.max(1,a.target??1);let s=0;switch(a.type){case"totalRuns":s=e.stats.totalRuns;break;case"surviveSec":s=Math.floor(e.stats.bestSurvivalSec);break;case"totalClears":s=e.stats.totalClears;break;case"runKills":s=e.stats.bestKills;break;case"totalKills":s=e.stats.totalKills;break;case"clearStage":s=a.stage&&e.clearedStages[a.stage]?.cleared?1:0;break;case"clearStageDifficulty":s=a.stage&&a.difficulty&&e.clearedStages[a.stage]?.clearedDifficulties.includes(a.difficulty)?1:0;break;case"clearDifficulty":s=Object.values(e.clearedStages).some(l=>a.difficulty?l.clearedDifficulties.includes(a.difficulty):!1)?1:0;break;case"clearStagesDifficultyCount":s=Object.values(e.clearedStages).filter(l=>a.difficulty?l.clearedDifficulties.includes(a.difficulty):!1).length;break;case"clearChar":s=a.char&&(e.characterMastery[a.char]?.clears??0)>0?1:0;break;case"uniqueCharClears":s=Object.values(e.characterMastery).filter(l=>l.clears>0).length;break;case"totalEvolutions":s=e.stats.totalEvolutions;break;case"runEvolutions":s=e.stats.bestRunEvolutions;break;case"uniqueEvolutions":s=e.discoveredEvolutions.length;break;case"runLevel":s=e.stats.bestLevel;break;case"eventSuccess":s=a.event?e.stats.eventSuccessCounts[a.event]??0:0;break;case"eventSuccessTotal":s=Object.values(e.stats.eventSuccessCounts).reduce((l,u)=>l+u,0);break;case"trainingLevelsTotal":s=Object.values(e.upgrades).reduce((l,u)=>l+u,0);break;case"trainingMaxedCount":{s=ji(t).filter(u=>Jn(e,u.id)>=u.maxLevel).length;break}case"totalGoldEarned":s=e.stats.totalSilverEarned;break;case"anyMasteryRank":{const l=Bo[a.rank??"rank4"]??4;s=Math.max(1,...Object.values(e.characterMastery).map(g=>Bo[Nt(g.score).id]??1))>=l?1:0;break}case"dailyClears":s=e.stats.dailyClears;break;default:s=e.claimedAchievements.includes(i.id)?r:0;break}const n=s>=r,c=e.claimedAchievements.includes(i.id);return{def:i,current:Math.min(r,Math.max(0,s)),target:r,completed:n,claimed:c}}function Vr(i,e){if(i.claimedAchievements.includes(e.id))return null;let t=i.silver;const a=[...i.unlockedCharacters];return e.reward.type==="gold"&&typeof e.reward.amount=="number"?t+=Math.max(0,Math.floor(e.reward.amount)):e.reward.type==="unlockCharacter"&&e.reward.id&&(a.includes(e.reward.id)||a.push(e.reward.id)),{...i,updatedAt:Date.now(),silver:t,unlockedCharacters:a,claimedAchievements:[...i.claimedAchievements,e.id]}}function o(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Yr(i){const e=(i||"").replace(/[\s「」『』()\[\]'".,!?·…~]+$/g,"");if(!e)return"을";const t=e[e.length-1],a=t.charCodeAt(0);return a>=44032&&a<=55203?(a-44032)%28!==0?"을":"를":"013678".includes(t)?"을":"2459".includes(t)?"를":"을"}function Ne(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/60),a=e%60;return`${String(t).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function G(i){return Math.round(i).toLocaleString("ko-KR")}function ha(i){const e=Math.max(0,Math.round(i));return e>=1e6?`${(e/1e6).toFixed(1)}백만`:e>=1e4?`${(e/1e4).toFixed(1)}만`:e.toLocaleString("ko-KR")}function En(i,e){const t=Math.max(0,Math.min(e,i));return`${"★".repeat(t)}${"☆".repeat(Math.max(0,e-t))}`}function Wt(i){const e=i.replace("#","");if(e.length!==6)return"#ffffff";const t=parseInt(e.slice(0,2),16),a=parseInt(e.slice(2,4),16),r=parseInt(e.slice(4,6),16);return(.299*t+.587*a+.114*r)/255>.62?"#121622":"#ffffff"}function qt(i,e){const t=i.replace("#","");if(t.length!==6)return`rgba(229, 138, 165, ${e})`;const a=parseInt(t.slice(0,2),16),r=parseInt(t.slice(2,4),16),s=parseInt(t.slice(4,6),16);return`rgba(${a}, ${r}, ${s}, ${e})`}function si(i){return i&&i.replace(/고정 시드/g,"오늘 판 번호").replace(/쿨다운/g,"재사용 대기")}function Bi(i,e=22){if(!i)return"";const t=si(i).replace(/\r\n/g,`
`).trim();if(!t)return"";const a=[];for(const r of t.split(`
`)){const s=r.trim();if(s){if(s.length<=e){a.push(s);continue}if(s.includes(" — ")){const n=s.split(" — ").map(c=>c.trim()).filter(Boolean);for(const c of n)a.push(...Ln(c,e));continue}a.push(...Ln(s,e))}}return a.join(`
`)}function Ln(i,e){if(i.length<=e)return[i];const t=i.replace(/([.!?])\s+/g,`$1
`).split(`
`).map(r=>r.trim()).filter(Boolean),a=[];for(const r of t){if(r.length<=e){a.push(r);continue}const s=r.indexOf(", ");s>=6&&r.length-s-2>=6?(a.push(r.slice(0,s+1).trim()),a.push(...Ln(r.slice(s+2).trim(),e))):a.push(r)}return a}function no(i,e=24){const t=Bi(i,e);return o(t).replace(/((?:Lv\s*\d+\s*→\s*\d+)|(?:\d+성\s*→\s*\d+성)|(?:[가-힣]{1,6}\([+-]?\d[\d.,]*(?:%|냥|초|분|회|명|개|장|점|m|성|단계|중첩|자루|발|타)\)(?:에서|으로|까지|부터|을|를|이|가|은|는|의|에|로|과|와|도|만)?)|(?:\([+-]?\d[\d.,]*(?:%|냥|초|분|회|명|개|장|점|m|성|단계|중첩|자루|발|타)\)(?:에서|으로|까지|부터|을|를|이|가|은|는|의|에|로|과|와|도|만)?)|(?:[+-]?\d[\d.,]*(?:%|냥|초|분|회|명|개|장|점|m|성|단계|중첩|자루|발|타)(?:에서|으로|까지|부터|을|를|이|가|은|는|의|에|로|과|와|도|만)?)|(?:\d{1,2}:\d{2}))/g,'<span class="u1-nowrap">$1</span>')}function xi(i){const e=si(i||"").trim();if(!e)return{descText:"",statRows:[]};const t=e.split(/\s*[·\n]\s*/).map(n=>n.trim()).filter(Boolean),a=[],r=[],s=/^([가-힣A-Za-z\s]{1,12}?)\s+((?:[+-]?\d[\d.,]*(?:%|초|m|회|개|발)?)(?:\s*→\s*[+-]?\d[\d.,]*(?:%|초|m|회|개|발)?)?)$/;for(const n of t){const c=n.match(s);c&&n.length<=24?a.push({label:c[1].trim(),value:c[2].trim()}):r.push(n)}return{descText:r.join(`
`),statRows:a}}function zo(i,e=12){if(i&&typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(e)}catch{}}function z(i,e=20){const t=`width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;switch(i){case"pause":return`<svg ${t}><rect x="6.5" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.6" fill="currentColor" stroke="none"/></svg>`;case"play":return`<svg ${t}><path d="M7.5 4.8L19.5 12L7.5 19.2Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;case"back":return`<svg ${t}><path d="M15 5l-7 7 7 7"/></svg>`;case"chevronLeft":return`<svg ${t}><path d="M15 6l-6 6 6 6"/></svg>`;case"chevronRight":return`<svg ${t}><path d="M9 6l6 6-6 6"/></svg>`;case"check":return`<svg ${t}><path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/></svg>`;case"tap":return`<svg ${t}><path d="M9 11V5.8a1.5 1.5 0 0 1 3 0V10"/><path d="M12 10V8.5a1.5 1.5 0 0 1 3 0V11"/><path d="M15 11V9.8a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.2a5.5 5.5 0 0 1-4.8-2.9l-1.9-3.6a1.5 1.5 0 0 1 2.5-1.6L9 14.5"/><circle cx="10.5" cy="4.2" r="2.6" stroke-width="1.3" opacity="0.45"/></svg>`;case"info":return`<svg ${t}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4.2"/><circle cx="12" cy="8.2" r="0.9" fill="currentColor" stroke="none"/></svg>`;case"close":return`<svg ${t}><path d="M6 6l12 12M18 6L6 18"/></svg>`;case"settings":return`<svg ${t}><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.2M12 19v2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M2.8 12H5M19 12h2.2M5.2 18.8l1.6-1.6M17.2 6.8l1.6-1.6"/></svg>`;case"records":return`<svg ${t}><path d="M6 4h9a3 3 0 0 1 3 3v13l-6-3-6 3V7a3 3 0 0 1 3-3z"/><path d="M9.5 9h5M9.5 12.5h3.5"/></svg>`;case"dash":return`<svg ${t}><path d="M4 15c3-5 7-8 14-9-2 5-4 8-8 10"/><path d="M5 19c4-1 8-2 13-1"/><path d="M3 10h5"/></svg>`;case"ultimate":return`<svg ${t}><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z" fill="currentColor" opacity="0.22"/><path d="M12 2.5l2.5 5.9 6.3 1.2-4.6 4.3 1.2 6.3L12 17l-5.4 3.2 1.2-6.3-4.6-4.3 6.3-1.2z"/></svg>`;case"moon":return`<svg ${t}><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7z" fill="currentColor" stroke="none"/></svg>`;case"sun":return`<svg ${t}><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.5v2.6M12 18.9v2.6M5.2 5.2l1.8 1.8M17 17l1.8 1.8M2.5 12h2.6M18.9 12h2.6M5.2 18.8L7 17M17 7l1.8-1.8"/></svg>`;case"skull":return`<svg ${t}><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z" fill="currentColor" opacity="0.16"/><path d="M5 11a7 7 0 1 1 14 0c0 2.5-1.2 4.3-2.5 5.2V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2.8C6.2 15.3 5 13.5 5 11z"/><circle cx="9.2" cy="11.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11.5" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"silver":return`<svg ${t}><circle cx="12" cy="12" r="8.2" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8.2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;case"lock":return`<svg ${t}><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;case"reroll":return`<svg ${t}><path d="M20 11a8 8 0 1 0-2.1 5.4"/><path d="M20 4v7h-7"/></svg>`;case"banish":return`<svg ${t}><circle cx="12" cy="12" r="8.5"/><path d="M6.5 6.5l11 11"/></svg>`;case"beacon":return`<svg ${t}><path d="M8 20h8M9.5 20l1-8h3l1 8"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z" fill="currentColor" opacity="0.3"/><path d="M12 3c2 2.4 3 4.3 2 6.2-.7 1.3-3.3 1.3-4 0-1-1.9 0-3.8 2-6.2z"/></svg>`;case"ally":return`<svg ${t}><circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 19.5c.8-3.6 3.2-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/></svg>`;case"plaque":return`<svg ${t}><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 10h8M9 14h6"/></svg>`;case"ward":return`<svg ${t}><polygon points="12,3 20,12 12,21 4,12"/><circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none"/></svg>`;case"training":return`<svg ${t}><path d="M5 19L19 5M14 5h5v5"/><path d="M7.5 13.5l3 3M4.5 16.5l3 3"/></svg>`;case"elixir":return`<svg ${t}><path d="M9.5 3.5h5M10.5 3.5v3.2L6.8 12.2A4.8 4.8 0 0 0 11 19.5h2a4.8 4.8 0 0 0 4.2-7.3l-3.7-5.5V3.5"/><path d="M7.8 14.2h8.4" opacity="0.65"/><circle cx="11.2" cy="16.2" r="1" fill="currentColor" stroke="none"/></svg>`;case"seclusion":return`<svg ${t}><circle cx="12" cy="7" r="2.6"/><path d="M6.5 18.5c1.5-2.2 3.3-3.2 5.5-3.2s4 1 5.5 3.2"/><path d="M5 19.5h14"/><path d="M8.5 13.2c1.1-1.3 2.2-1.9 3.5-1.9s2.4.6 3.5 1.9"/></svg>`;case"arrow":return`<svg ${t}><path d="M12 4l6 8h-4v8h-4v-8H6z" fill="currentColor" stroke="none"/></svg>`;case"chest":return`<svg ${t}><rect x="3.5" y="7" width="17" height="12" rx="2.2" fill="currentColor" opacity="0.2"/><rect x="3.5" y="7" width="17" height="12" rx="2.2"/><path d="M3.5 11.5h17M10.5 11.5v2.5h3v-2.5"/></svg>`;case"download":return`<svg ${t}><path d="M12 4v11M8 11l4 4 4-4M5 19h14"/></svg>`;case"upload":return`<svg ${t}><path d="M12 15V4M8 8l4-4 4 4M5 19h14"/></svg>`;case"fullscreen":return`<svg ${t}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;case"musicOn":return`<svg ${t}><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor" opacity="0.28"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5" fill="currentColor" opacity="0.28"/><circle cx="17.5" cy="16" r="2.5"/></svg>`;case"musicOff":return`<svg ${t}><path d="M9 18V9.5M9 6l11-2v9.5" opacity="0.6"/><circle cx="6.5" cy="18" r="2.5" opacity="0.6"/><circle cx="17.5" cy="16" r="2.5" opacity="0.6"/><path d="M3.5 3.5l17 17" stroke-width="2.3"/></svg>`;case"sfxOn":return`<svg ${t}><path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" opacity="0.25"/><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>`;case"sfxOff":return`<svg ${t}><path d="M11 5L6 9H3v6h3l5 4V5z" opacity="0.6"/><path d="M3.5 3.5l17 17" stroke-width="2.3"/></svg>`;case"plumSword":case"plum24":case"petalStorm":case"fallingPetals":return`<svg ${t}><path d="M4 20L19 5M14 5h5v5"/><circle cx="16.5" cy="14.5" r="2.2" fill="currentColor" opacity="0.4"/><circle cx="9" cy="8" r="1.8" fill="currentColor" opacity="0.4"/></svg>`;case"arhatStaff":case"shaolinStaff":case"buddhaPalm":case"ironBell":case"staff":return`<svg ${t}><path d="M5 19L19 5" stroke-width="2.5"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="4 3"/></svg>`;case"drunkenStaff":case"fireBomb":case"flame":return`<svg ${t}><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z" fill="currentColor" opacity="0.28"/><path d="M12 3c3.5 3.6 5.5 6.8 4.2 10.6A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-4.2-5.4C6.8 10 9 6.6 12 3z"/></svg>`;case"taijiSword":case"swordOrbit":case"orbit":return`<svg ${t}><circle cx="12" cy="12" r="8"/><path d="M12 4a4 4 0 0 1 0 8 4 4 0 0 0 0 8"/><circle cx="12" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/></svg>`;case"flyingDagger":case"chainDart":case"projSpeed":return`<svg ${t}><path d="M4 18l5-5m0 0l9-7-7 9m-2-2l4 4"/></svg>`;case"palmWind":case"fistGale":case"lionRoar":case"heavyBlade":case"area":return`<svg ${t}><path d="M4 12h8M12 6c4 1.5 6 4 6 6s-2 4.5-6 6"/><path d="M15 4c3.5 2 5 4.7 5 8s-1.5 6-5 8" opacity="0.55"/></svg>`;case"guardAura":case"ironShirt":case"armor":return`<svg ${t}><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z" fill="currentColor" opacity="0.2"/><path d="M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6z"/></svg>`;case"thunderTalisman":case"lightningSlash":case"crit":return`<svg ${t}><path d="M13 2L5 13h6l-1 9 9-12h-6z" fill="currentColor" opacity="0.24"/><path d="M13 2L5 13h6l-1 9 9-12h-6z"/></svg>`;case"frostPalm":return`<svg ${t}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><circle cx="12" cy="12" r="2.4"/></svg>`;case"poisonMist":return`<svg ${t}><circle cx="9" cy="14" r="4" fill="currentColor" opacity="0.22"/><circle cx="15" cy="13" r="4.5" fill="currentColor" opacity="0.22"/><path d="M6 16a3.5 3.5 0 0 1 2-6.5 4.5 4.5 0 0 1 8.5 1A3.2 3.2 0 0 1 18 16.5H6z"/></svg>`;case"afterimage":case"lightStep":case"speed":case"swiftBlade":case"cooldown":return`<svg ${t}><path d="M3 8h10M5 12h13M7 16h11"/><path d="M16 9l4 3-4 3"/></svg>`;case"innerPower":case"might":return`<svg ${t}><circle cx="12" cy="12" r="3.5" fill="currentColor" opacity="0.3"/><circle cx="12" cy="12" r="7.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22"/></svg>`;case"meditation":case"regen":case"longevity":case"hp":case"revival":return`<svg ${t}><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" opacity="0.22"/><path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;case"absorb":case"pickup":return`<svg ${t}><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><path d="M5 12a7 7 0 0 1 7-7M19 12a7 7 0 0 1-7 7M8 12a4 4 0 0 1 4-4M16 12a4 4 0 0 1-4 4"/></svg>`;case"chain":case"fate":case"growth":case"startLevel":return`<svg ${t}><path d="M12 3l2.2 4.8L19 9l-3.6 3.5.9 5-4.3-2.4-4.3 2.4.9-5L5 9l4.8-1.2z"/></svg>`;case"greed":return`<svg ${t}><circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.2"/><circle cx="12" cy="12" r="8"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/></svg>`;default:return`<svg ${t}><path d="M5 19L18 6M14 5l5 5M6 14l4 4"/></svg>`}}function Qr(i,e,t="#e6ecf8"){const a={huashan:`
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
    `},r=a[i]??a.huashan;return`
    <svg viewBox="0 0 220 220" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="halo_${i}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${e}" stop-opacity="0.48"/>
          <stop offset="60%" stop-color="${e}" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="112" r="102" fill="url(#halo_${i})"/>
      <circle cx="110" cy="112" r="82" fill="none" stroke="${t}" stroke-opacity="0.12" stroke-width="1.5"/>
      ${r}
    </svg>
  `}function Xr(){return`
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
  `}function ei(){try{return window.__GUPA_SAVE_SAFETY__??null}catch{return null}}function ia(){try{return window.__game?.cloudSave??null}catch{return null}}function Zr(i){const e=(i||"").trim().toLowerCase();return e?e.includes("conflict")?"충돌 전 자동 백업":e.includes("restore")?"복원 전 자동 백업":e.includes("merge")?"합치기 전 자동 백업":e.includes("daily")?"일일 자동 백업":e.includes("local")?"기기 자동 백업":e.includes("link")?"구글 연결 전 백업":i&&!/^[a-z0-9_-]+$/i.test(i)?i:"자동 백업":"자동 백업"}function Jr(i){if(!i||typeof i!="object")return null;const e=i,t=typeof e.id=="string"&&e.id?e.id:"";if(!t)return null;const a=typeof e.createdAt=="number"?e.createdAt:typeof e.createdAtMs=="number"?e.createdAtMs:typeof e.savedAt=="number"?e.savedAt:0,r=e.summary&&typeof e.summary=="object"?e.summary:{},s=typeof e.deviceLabel=="string"&&e.deviceLabel.trim()?e.deviceLabel.trim():void 0,n=typeof e.reasonLabel=="string"&&e.reasonLabel.trim()?e.reasonLabel.trim():Zr(typeof e.reason=="string"?e.reason:void 0);return{id:t,createdAt:a,source:typeof e.source=="string"?e.source:"auto",reasonLabel:n,deviceLabel:s,summary:{clearedStageCount:Math.max(0,Math.floor(Number(r.clearedStageCount??0)||0)),unlockedCharacterCount:Math.max(0,Math.floor(Number(r.unlockedCharacterCount??0)||0)),totalUpgradeLevels:Math.max(0,Math.floor(Number(r.totalUpgradeLevels??0)||0)),silver:Math.max(0,Math.floor(Number(r.silver??0)||0)),totalRuns:Math.max(0,Math.floor(Number(r.totalRuns??0)||0)),totalKills:Math.max(0,Math.floor(Number(r.totalKills??0)||0))}}}function ln(i,e){return{label:e,updatedAt:typeof i?.updatedAt=="number"?i.updatedAt:null,deviceHint:typeof i?.deviceLabel=="string"&&i.deviceLabel.trim()?i.deviceLabel.trim():void 0,clearedStageCount:Math.max(0,Math.floor(Number(i?.clearedStageCount??0)||0)),unlockedCharacterCount:Math.max(0,Math.floor(Number(i?.unlockedCharacterCount??0)||0)),totalUpgradeLevels:Math.max(0,Math.floor(Number(i?.totalUpgradeLevels??0)||0)),silver:Math.max(0,Math.floor(Number(i?.silver??0)||0)),totalRuns:Math.max(0,Math.floor(Number(i?.totalRuns??0)||0))}}function el(i,e){const t=i.reason==="link"?"구글 계정을 연결하는 중 이 기기와 서버의 기록이 서로 다릅니다. 어떤 기록을 쓸지 골라 주세요.":i.reason==="regression"?"서버에 더 앞선 기록이 있어 바로 덮어쓰지 않았습니다. 어떤 기록을 쓸지 골라 주세요.":"이 기기와 서버의 기록이 서로 다릅니다. 어떤 기록을 쓸지 골라 주세요.";return{local:ln(i.local,"이 기기"),remote:ln(i.remote,"서버"),mergedPreview:i.merged?ln(i.merged,"합친 기록"):void 0,reason:t,onResolve:async(a,r)=>{if(!e)return;const s=await Promise.resolve(e(a,r));if(s&&s.ok===!1&&s.error)throw new Error(s.error)}}}function ti(i,e=Date.now()){if(typeof i!="number"||!Number.isFinite(i)||i<=0)return"시각 정보 없음";const t=Math.max(0,Math.floor((e-i)/1e3));if(t<60)return"방금 전";const a=Math.floor(t/60);if(a<60)return`${a}분 전`;const r=Math.floor(a/60);if(r<24)return`${r}시간 전`;const s=Math.floor(r/24);if(s<30)return`${s}일 전`;const n=new Date(i),c=String(n.getMonth()+1).padStart(2,"0"),l=String(n.getDate()).padStart(2,"0");return`${c}.${l}`}function vi(i,e){const t=[];return i.clearedStageCount<e.clearedStageCount&&t.push({label:"돌파한 장",fromText:`${G(e.clearedStageCount)}장`,toText:`${G(i.clearedStageCount)}장`}),i.totalUpgradeLevels<e.totalUpgradeLevels&&t.push({label:"수련 단계",fromText:`총 ${G(e.totalUpgradeLevels)}단계`,toText:`총 ${G(i.totalUpgradeLevels)}단계`}),i.unlockedCharacterCount<e.unlockedCharacterCount&&t.push({label:"해금 문파",fromText:`${G(e.unlockedCharacterCount)}문파`,toText:`${G(i.unlockedCharacterCount)}문파`}),i.silver<e.silver&&t.push({label:"보유 은자",fromText:`${G(e.silver)}냥`,toText:`${G(i.silver)}냥`}),typeof i.totalKills=="number"&&typeof e.totalKills=="number"&&i.totalKills<e.totalKills&&t.push({label:"누적 처치",fromText:`${G(e.totalKills)}명`,toText:`${G(i.totalKills)}명`}),t}function Po(i,e){if(i.length===0)return`${e} 기록으로 맞춥니다`;const t=i.slice(0,2).map(r=>r.label).join("·"),a=i.length>2?` 외 ${i.length-2}건`:"";return`${t}${a}이 줄어듭니다 (한 번 더 확인)`}class tl{el;openState=!1;payload=null;pendingConfirm=null;busy=!1;errorMsg="";resolver=null;constructor(e){this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-conflict-backdrop",this.el.style.zIndex="96",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label","저장 기록 충돌 안내")}isOpenModal(){return this.openState}handleEscape(){return this.openState?(this.pendingConfirm&&!this.busy&&(this.pendingConfirm=null,this.errorMsg="",this.render()),!0):!1}open(e){return this.payload=e,this.pendingConfirm=null,this.busy=!1,this.errorMsg="",this.openState=!0,this.el.style.display="flex",this.render(),new Promise(t=>{this.resolver=t})}close(){this.openState&&(this.openState=!1,this.payload=null,this.pendingConfirm=null,this.busy=!1,this.errorMsg="",this.resolver=null,this.el.style.display="none",this.el.innerHTML="")}async commitChoice(e,t=!1){if(!(!this.payload||this.busy)){this.busy=!0,this.errorMsg="",this.render();try{await this.payload.onResolve?.(e,t);const a=this.resolver;this.close(),a?.(e)}catch(a){this.busy=!1,this.errorMsg=a instanceof Error&&a.message?a.message:"저장을 반영하지 못했습니다. 다시 시도해 주세요.",this.render()}}}renderSideColumn(e,t,a,r){const s=e.label||a,n=ti(e.updatedAt),c=[{label:"돌파한 장",value:`${G(e.clearedStageCount)}장`,higher:e.clearedStageCount>t.clearedStageCount},{label:"수련 단계",value:`${G(e.totalUpgradeLevels)}단계`,higher:e.totalUpgradeLevels>t.totalUpgradeLevels},{label:"해금 문파",value:`${G(e.unlockedCharacterCount)}문파`,higher:e.unlockedCharacterCount>t.unlockedCharacterCount},{label:"보유 은자",value:`${G(e.silver)}냥`,higher:e.silver>t.silver}];return`
      <div class="u1-conflict-col is-${r}" data-conflict-side="${r}">
        <div class="u1-conflict-col-head">
          <strong class="u1-conflict-col-title">${o(s)}</strong>
          <span class="u1-conflict-col-time u1-tabular-num">${o(n)}</span>
        </div>
        ${e.deviceHint?`<div class="u1-conflict-col-hint">${o(e.deviceHint)}</div>`:""}
        <div class="u1-conflict-metrics">
          ${c.map(l=>`
                <div class="u1-conflict-metric-row ${l.higher?"is-higher":""}">
                  <span class="u1-conflict-metric-k">${o(l.label)}</span>
                  <strong class="u1-conflict-metric-v u1-tabular-num">${o(l.value)}</strong>
                </div>
              `).join("")}
        </div>
      </div>
    `}render(){if(!this.payload)return;const{local:e,remote:t,reason:a}=this.payload,r=vi(e,t),s=vi(t,e),n=this.errorMsg?`<div class="u1-settings-notice error" role="alert" style="margin-top:8px">${o(this.errorMsg)}</div>`:"";let c="";if(this.pendingConfirm){const l=this.pendingConfirm,u=l==="local"?r:s,g=l==="local"?"이 기기 기록으로 바꾸시겠습니까":"서버 기록으로 바꾸시겠습니까",b=u.map(x=>`
            <li class="u1-conflict-loss-item">
              <span class="u1-conflict-loss-k">${o(x.label)}</span>
              <span class="u1-conflict-loss-v u1-tabular-num">${o(x.fromText)} → <strong>${o(x.toText)}</strong></span>
            </li>
          `).join("");c=`
        <div class="u1-conflict-confirm-box" data-ref="conflictConfirmBox" role="alert">
          <div class="u1-conflict-confirm-title">${o(g)}</div>
          <p class="u1-conflict-confirm-desc">아래 기록이 지금보다 줄어듭니다. 바꾸기 전 기록은 자동 백업에 남습니다.</p>
          <ul class="u1-conflict-loss-list">${b}</ul>
          <div class="u1-conflict-confirm-btns">
            <button type="button" class="u1-btn u1-btn-glass" data-conflict-action="confirm-back" ${this.busy?"disabled":""}>
              <span>돌아가기</span>
            </button>
            <button type="button" class="u1-btn u1-btn-danger" data-conflict-action="confirm-commit" ${this.busy?"disabled":""}>
              <span>${this.busy?"적용하는 중…":"줄어들어도 바꾸기"}</span>
            </button>
          </div>
        </div>
      `}else{const l=Po(r,"이 기기"),u=Po(s,"서버");c=`
        <div class="u1-conflict-actions">
          <button type="button" class="u1-btn u1-btn-cta u1-conflict-choice-btn is-primary" data-conflict-choice="merge" ${this.busy?"disabled":""}>
            <span class="u1-conflict-btn-main">${this.busy?"기록을 합치는 중…":"합치기 (권장)"}</span>
            <span class="u1-conflict-btn-sub">양쪽의 높은 기록을 함께 남깁니다</span>
          </button>

          <button type="button" class="u1-btn u1-btn-glass u1-conflict-choice-btn ${r.length>0?"has-loss":""}" data-conflict-choice="local" ${this.busy?"disabled":""}>
            <span class="u1-conflict-btn-main">이 기기 것으로</span>
            <span class="u1-conflict-btn-sub">${o(l)}</span>
          </button>

          <button type="button" class="u1-btn u1-btn-glass u1-conflict-choice-btn ${s.length>0?"has-loss":""}" data-conflict-choice="remote" ${this.busy?"disabled":""}>
            <span class="u1-conflict-btn-main">서버 것으로</span>
            <span class="u1-conflict-btn-sub">${o(u)}</span>
          </button>
        </div>
      `}this.el.innerHTML=`
      <div class="u1-sheet-panel u1-conflict-panel" data-ref="saveConflictPanel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head u1-conflict-head">
          <div style="min-width:0">
            <div class="u1-sheet-title">저장 기록이 다릅니다</div>
            <div class="u1-sheet-sub">${o(a||"이 기기와 서버의 기록이 서로 다릅니다. 어떤 기록을 쓸지 골라 주세요.")}</div>
          </div>
        </div>

        <div class="u1-sheet-body u1-conflict-body">
          <div class="u1-conflict-grid">
            ${this.renderSideColumn(e,t,"이 기기","local")}
            ${this.renderSideColumn(t,e,"서버","remote")}
          </div>
          ${c}
          ${n}
        </div>
      </div>
    `,this.el.querySelectorAll("[data-conflict-choice]").forEach(l=>{l.addEventListener("click",()=>{if(this.busy||!this.payload)return;const u=l.dataset.conflictChoice;if(!u)return;if(u==="merge"){this.commitChoice("merge");return}(u==="local"?vi(this.payload.local,this.payload.remote):vi(this.payload.remote,this.payload.local)).length>0?(this.pendingConfirm=u,this.errorMsg="",this.render()):this.commitChoice(u)})}),this.el.querySelector('[data-conflict-action="confirm-back"]')?.addEventListener("click",()=>{this.busy||(this.pendingConfirm=null,this.errorMsg="",this.render())}),this.el.querySelector('[data-conflict-action="confirm-commit"]')?.addEventListener("click",()=>{this.busy||!this.pendingConfirm||this.commitChoice(this.pendingConfirm,!0)})}}const al="gupa_e1_last_cloud_sync_v1";function zi(i=15){return`<svg class="u1-google-g-svg" width="${i}" height="${i}" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11.5" fill="#ffffff"/>
    <path fill="#EA4335" d="M12 6.6c1.5 0 2.8.52 3.85 1.52l2.88-2.88C16.96 3.6 14.68 2.6 12 2.6 8.33 2.6 5.16 4.7 3.62 7.77l3.35 2.6C7.77 8.15 9.72 6.6 12 6.6z"/>
    <path fill="#4285F4" d="M21.1 12.22c0-.66-.06-1.3-.17-1.92H12v3.68h5.1c-.22 1.18-.9 2.18-1.92 2.86l2.98 2.31c1.74-1.6 2.94-3.97 2.94-6.93z"/>
    <path fill="#FBBC05" d="M6.97 14.37a5.4 5.4 0 0 1 0-4.74l-3.35-2.6a9.42 9.42 0 0 0 0 9.94l3.35-2.6z"/>
    <path fill="#34A853" d="M12 21.4c2.55 0 4.7-.84 6.26-2.25l-2.98-2.31c-.85.57-1.94.92-3.28.92-2.28 0-4.23-1.55-5.03-3.39l-3.35 2.6C5.16 19.3 8.33 21.4 12 21.4z"/>
  </svg>`}function Do(i=14){return`<svg width="${i}" height="${i}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M6.5 18.5h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.8 8.3 4 4 0 0 0 6.5 18.5z" fill="currentColor" opacity="0.16"/>
    <path d="M6.5 18.5h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.8 8.3 4 4 0 0 0 6.5 18.5z"/>
    <path d="M9.5 13.3l1.9 1.9 3.6-3.7" stroke-width="2.2"/>
  </svg>`}function il(i){if(!i||typeof i!="string")return"";const e=i.trim(),t=e.indexOf("@");if(t<=0||t>=e.length-1)return"";const a=e.slice(0,t),r=e.slice(t+1),s=a.length>=3?3:Math.max(1,a.length-1);return`${a.slice(0,s)}***@${r}`}function Tn(i){try{const e=new Date(i),t=String(e.getHours()).padStart(2,"0"),a=String(e.getMinutes()).padStart(2,"0");return`${t}:${a}`}catch{return"--:--"}}function nl(){try{const i=window.localStorage.getItem(al);if(!i)return null;const e=JSON.parse(i);return!e||typeof e!="object"?null:{at:typeof e.at=="number"&&Number.isFinite(e.at)?e.at:0,uid:typeof e.uid=="string"?e.uid:null,saveOk:!!e.saveOk,saveError:typeof e.saveError=="string"&&e.saveError?e.saveError:null,rankingOk:!!e.rankingOk,writtenBoards:Array.isArray(e.writtenBoards)?e.writtenBoards.map(String):[],skippedBoards:Array.isArray(e.skippedBoards)?e.skippedBoards.map(String):[],rankingError:typeof e.rankingError=="string"&&e.rankingError?e.rankingError:null}}catch{return null}}function As(i){const e=nl(),t=i.mode==="google",r=window.__GUPA_LEADERBOARD_PROVIDER__?.lastSubmitLog??null;let s=null,n=!1,c=!1,l=t?"서버 저장 대기 중 · 다음 판 뒤 자동 저장":"이 기기에만 저장됨 (구글 연결 시 서버 저장)";const u=ei()?.getSyncStatus?.()??null,g=u?null:ia()?.getStatus?.()??null;if(u){s=u.savedAt;const m=u.deviceLabel?` · ${u.deviceLabel}`:"";u.state==="saved"?(n=!0,l=u.message||(s?`서버에 저장됨 · ${ti(s)}${m}`:`서버에 저장됨${m}`)):u.state==="saving"?(n=!1,l=u.message||"서버에 저장하는 중…"):u.state==="conflict"?(c=!0,n=!1,l=u.message||"저장 기록 확인이 필요합니다"):u.state==="offline"?(n=!1,l=u.message||"오프라인 · 이 기기에 임시 저장됨"):u.state==="error"&&(c=!0,n=!1,l=u.message||"서버 저장 실패")}else if(g&&g.state&&g.state!=="idle"){s=typeof g.lastSavedAt=="number"?g.lastSavedAt:null;const m=g.deviceLabel?` · ${g.deviceLabel}`:"";g.state==="saved"?(n=!0,l=s?`서버에 저장됨 · ${ti(s)}${m}`:`서버에 저장됨${m}`):g.state==="saving"?(n=!1,l="서버에 저장하는 중…"):g.state==="conflict"?(c=!0,n=!1,l="저장 기록 확인이 필요합니다"):g.state==="offline"?(n=!1,l="오프라인 · 이 기기에 임시 저장됨"):g.state==="error"&&(c=!0,n=!1,l="서버 저장 실패")}else e&&e.at>0&&(s=e.at,e.saveError?(c=!0,n=!1,l="서버 저장 실패"):e.saveOk&&(n=!0,l=`서버에 저장됨 · ${ti(e.at)}`));let b=!1,x=!1,f="아직 순위 등록 기록 없음";if(e&&(e.rankingError||e.rankingOk)){const m=e.at>0?` · ${Tn(e.at)}`:"";if(e.rankingError)x=!0,f=`순위 등록 실패: ${e.rankingError}`;else if(e.rankingOk){b=!0;const v=e.writtenBoards.length||e.skippedBoards.length;f=v>0?`최근 순위 등록 완료 (${v}개 보드${m})`:`최근 순위 등록 완료${m}`}}else if(r&&r.at>0){const m=` · ${Tn(r.at)}`;if(r.error)x=!0,f=`순위 등록 실패: ${r.error}`;else{b=!0;const v=r.writtenBoards.length||r.skippedBoards.length;f=v>0?`최근 순위 등록 완료 (${v}개 보드${m})`:`최근 순위 등록 완료${m}`}}return{hasRecord:!!(e&&e.at>0),savedAt:s,saveOk:n,saveIsError:c,saveText:l,rankingOk:b,rankingIsError:x,rankingText:f}}function Pi(i=""){return{nickEditing:!1,nickDraft:i,nickComposing:!1,nickNotice:"",nickNoticeErr:!1,linking:!1,pendingRedirectRetry:!1,cleanupLinkWatchers:null,confirmSignOut:!1,signingOut:!1,accountNotice:"",accountNoticeErr:!1,backupsOpen:!1,backupsLoading:!1,backupsLoaded:!1,backups:[],confirmBackupId:null,restoringBackupId:null,backupNotice:"",backupNoticeErr:!1}}function Di(i){i.cleanupLinkWatchers?.(),i.cleanupLinkWatchers=null,i.linking=!1,i.pendingRedirectRetry=!1}function ol(i){if(i.reasonLabel&&i.reasonLabel.trim())return i.reasonLabel.trim();switch(i.source){case"pre-merge":return"합치기 전 자동 백업";case"pre-overwrite":return"덮어쓰기 전 자동 백업";case"cloud":return"서버 자동 백업";case"local":return"기기 자동 백업";default:return"자동 백업"}}function Rs(i,e,t,a,r){const s=i.mode==="google",n=i.displayName||a("ui.settings.accountGuest"),c=s?il(i.email):"",l=As(i),u=(e?.serverLabel||"").trim(),g=u.includes("테스트")||u.includes("오류")||u.includes("실패"),b=u?g?u:s?"서버 저장 연결됨":"순위 서버 연결됨":"",x=g?"u1-test-server-badge compact":"u1-test-server-badge compact is-online",f=a(s?"ui.account.googleLinked":"ui.account.guestStatus"),m=t.nickDraft||n,v=oi(m),w=t.nickEditing&&r.onChangeNickname?`
        <div class="u1-acc-nick-editor">
          <div class="u1-settings-nick-head">
            <span class="u1-setting-name">${o(a("ui.nickname.editLabel"))}</span>
            <span class="u1-nick-count ${v>Ct?"over":""}" data-ref="accNickCount">${v} / ${Ct}자</span>
          </div>
          <div class="u1-settings-nick-row">
            <input
              type="text"
              class="u1-nick-input u1-settings-nick-input"
              data-ref="accNickInput"
              value="${o(m)}"
              placeholder="${o(a("ui.nickname.placeholder"))}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              aria-label="${o(a("ui.nickname.label"))}"
            />
            <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-acc-action="nick-random">
              <span>${o(a("ui.nickname.randomBtn"))}</span>
            </button>
            <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-acc-action="nick-save">
              <span>${o(a("ui.nickname.saveBtn"))}</span>
            </button>
          </div>
          <div class="u1-setting-desc">${o(a("ui.nickname.ruleHint"))}</div>
        </div>
      `:"",h=t.nickNotice?`<div class="u1-settings-notice ${t.nickNoticeErr?"error":""}" data-ref="accNickNotice">${o(t.nickNotice)}</div>`:"",I=t.accountNotice?`<div class="u1-settings-notice ${t.accountNoticeErr?"error":""}" data-ref="accStatusNotice">${o(t.accountNotice)}</div>`:"",y=s?t.confirmSignOut?`
        <div class="u1-acc-signout-confirm" data-ref="signOutConfirmBox" role="alert">
          <div class="u1-acc-signout-q">로그아웃해도 이 기기의 기록은 남습니다.</div>
          <div class="u1-acc-signout-btns">
            <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-acc-action="signout-cancel" ${t.signingOut?"disabled":""}>
              <span>취소</span>
            </button>
            <button type="button" class="u1-btn u1-btn-danger u1-compact-btn" data-acc-action="signout-confirm" ${t.signingOut?"disabled":""}>
              <span>${t.signingOut?"로그아웃 중…":"로그아웃"}</span>
            </button>
          </div>
        </div>
      `:`
        <div class="u1-acc-action-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn u1-acc-signout-btn" data-acc-action="signout-ask" ${t.signingOut?"disabled":""}>
            <span>로그아웃</span>
          </button>
        </div>
      `:`
      <div class="u1-acc-link-wrap">
        <button type="button" class="u1-btn u1-btn-cta u1-compact-btn u1-acc-link-cta" data-acc-action="link-google" ${t.linking?"disabled":""}>
          ${zi(16)}
          <span>${o(t.linking?"구글 계정 연결 중…":"구글 계정에 연결")}</span>
        </button>
        <div class="u1-acc-link-hint">지금까지의 기록을 구글 계정에 저장합니다</div>
      </div>
    `,B=t.backupNotice?`<div class="u1-settings-notice ${t.backupNoticeErr?"error":""}" data-ref="accBackupNotice">${o(t.backupNotice)}</div>`:"",q=t.backupsOpen?t.backupsLoading?'<div class="u1-acc-backup-empty">백업 목록을 불러오는 중…</div>':t.backups.length===0?'<div class="u1-acc-backup-empty">저장된 백업이 아직 없습니다. 기록이 바뀌거나 충돌이 생기면 자동으로 백업이 남습니다.</div>':`
          <div class="u1-acc-backup-list" data-ref="accBackupList">
            ${t.backups.slice(0,6).map(L=>{const C=ol(L),k=ti(L.createdAt),P=Tn(L.createdAt),D=L.deviceLabel?` · ${L.deviceLabel}`:"",T=L.summary,F=`${G(T.clearedStageCount)}장 돌파 · 수련 ${G(T.totalUpgradeLevels)}단계 · ${G(T.silver)}냥`,_=t.confirmBackupId===L.id,S=t.restoringBackupId===L.id;return`
                  <div class="u1-acc-backup-item ${_?"is-confirming":""}" data-backup-id="${o(L.id)}">
                    <div class="u1-acc-backup-top">
                      <div class="u1-acc-backup-info">
                        <div class="u1-acc-backup-title">${o(C)}</div>
                        <div class="u1-acc-backup-time u1-tabular-num">${o(k)} · ${o(P)}${o(D)}</div>
                        <div class="u1-acc-backup-summary u1-tabular-num">${o(F)}</div>
                      </div>
                      ${_?"":`<button type="button" class="u1-btn u1-btn-glass u1-acc-mini-btn" data-backup-ask="${o(L.id)}" ${t.restoringBackupId?"disabled":""}>
                               <span>되돌리기</span>
                             </button>`}
                    </div>
                    ${_?`
                          <div class="u1-acc-backup-confirm" role="alert">
                            <div class="u1-acc-backup-confirm-q">이 시점의 기록으로 되돌립니다. 지금 기록도 백업에 남습니다.</div>
                            <div class="u1-acc-backup-confirm-btns">
                              <button type="button" class="u1-btn u1-btn-glass u1-acc-mini-btn" data-backup-cancel ${S?"disabled":""}>
                                <span>취소</span>
                              </button>
                              <button type="button" class="u1-btn u1-btn-danger u1-acc-mini-btn" data-backup-confirm="${o(L.id)}" ${S?"disabled":""}>
                                <span>${S?"되돌리는 중…":"되돌리기 확인"}</span>
                              </button>
                            </div>
                          </div>
                        `:""}
                  </div>
                `}).join("")}
          </div>
        `:"",M=t.backupsOpen?"닫기":t.backupsLoaded&&t.backups.length>0?`${t.backups.length}개`:"보기",$=`
    <div class="u1-acc-backup-wrap" data-ref="accBackupWrap">
      <button type="button" class="u1-acc-backup-toggle" data-acc-action="toggle-backups" aria-expanded="${t.backupsOpen}">
        <span class="u1-acc-backup-toggle-label">백업에서 되돌리기</span>
        <span class="u1-acc-backup-toggle-pill u1-tabular-num">${o(M)}</span>
      </button>
      ${q}
      ${B}
    </div>
  `;return`
    <div class="u1-acc-panel-card ${s?"is-google":"is-guest"}" data-ref="accountCard">
      <div class="u1-acc-status-hero">
        <div class="u1-acc-status-badge ${s?"google":"guest"}">
          ${s?`${zi(20)}<span class="u1-acc-online-dot" aria-hidden="true"></span>`:`<span class="u1-acc-guest-badge-pill">${o(a("ui.auth.guestTag"))}</span>`}
        </div>
        <div class="u1-acc-status-text">
          <div class="u1-acc-status-headline">${o(f)}</div>
          <div class="u1-acc-status-sub">
            ${c?`<span class="u1-acc-masked-email">${o(c)}</span>`:""}
            ${b?`<span class="${x}">${o(b)}</span>`:""}
          </div>
        </div>
      </div>

      <div class="u1-acc-meta-rows">
        <div class="u1-acc-meta-row">
          <span class="u1-acc-meta-k">닉네임</span>
          <div class="u1-acc-meta-v-group">
            <strong class="u1-acc-nick-val">${o(n)}</strong>
            ${r.onChangeNickname?`<button type="button" class="u1-btn u1-btn-glass u1-acc-mini-btn" data-acc-action="toggle-nick-edit">
                     <span>${t.nickEditing?"닫기":"바꾸기"}</span>
                   </button>`:""}
          </div>
        </div>

        <div class="u1-acc-meta-row">
          <span class="u1-acc-meta-k">저장 상태</span>
          <div class="u1-acc-meta-v-group">
            <span class="u1-acc-meta-v u1-tabular-num ${l.saveIsError?"err":l.saveOk?"ok":"muted"}" data-ref="accSaveStatus">${o(l.saveText)}</span>
            ${l.saveIsError&&(ia()?.retrySave||ei()?.retrySave)?`<button type="button" class="u1-btn u1-btn-glass u1-acc-mini-btn" data-acc-action="retry-cloud-save">
                     <span>다시 시도</span>
                   </button>`:""}
          </div>
        </div>

        <div class="u1-acc-meta-row">
          <span class="u1-acc-meta-k">순위 등록</span>
          <span class="u1-acc-meta-v u1-tabular-num ${l.rankingIsError?"err":l.rankingOk?"ok":"muted"}" data-ref="accRankingStatus">${o(l.rankingText)}</span>
        </div>
      </div>

      ${$}
      ${w}
      ${h}
      ${y}
      ${I}
    </div>
  `}function Is(i,e,t,a,r){i.querySelector('[data-acc-action="toggle-nick-edit"]')?.addEventListener("click",()=>{e.nickEditing=!e.nickEditing,e.nickNotice="",e.nickNoticeErr=!1,r(),e.nickEditing&&i.querySelector('[data-ref="accNickInput"]')?.focus()});const s=i.querySelector('[data-ref="accNickInput"]'),n=i.querySelector('[data-ref="accNickCount"]');if(s){const c=()=>{e.nickDraft=s.value;const l=oi(s.value);n&&(n.textContent=`${l} / ${Ct}자`,n.classList.toggle("over",l>Ct))};s.addEventListener("compositionstart",()=>{e.nickComposing=!0}),s.addEventListener("compositionend",()=>{e.nickComposing=!1,c()}),s.addEventListener("input",c),s.addEventListener("keydown",l=>{l.key==="Enter"&&!e.nickComposing&&(l.preventDefault(),i.querySelector('[data-acc-action="nick-save"]')?.click())})}i.querySelector('[data-acc-action="nick-random"]')?.addEventListener("click",()=>{e.nickDraft=Ms(),e.nickNotice="",e.nickNoticeErr=!1,r()}),i.querySelector('[data-acc-action="nick-save"]')?.addEventListener("click",()=>{if(!a.onChangeNickname)return;const c=s?s.value:e.nickDraft,l=zt(c);if(!l.valid){e.nickNotice=l.error||t("ui.nickname.errInvalid"),e.nickNoticeErr=!0,r();return}Promise.resolve(a.onChangeNickname(l.cleaned)).then(u=>{u.ok&&u.nickname?(e.nickDraft=u.nickname,e.nickEditing=!1,e.nickNotice=t("ui.nickname.savedToast",{name:u.nickname}),e.nickNoticeErr=!1):(e.nickNotice=u.error||t("ui.nickname.errInvalid"),e.nickNoticeErr=!0),r()})}),i.querySelector('[data-acc-action="link-google"]')?.addEventListener("click",()=>{if(!a.onLinkGoogle||e.linking)return;const c=e.pendingRedirectRetry;e.pendingRedirectRetry=!1,e.linking=!0,e.accountNotice="",e.accountNoticeErr=!1,r();let l=!1,u=!1,g=null;const b=()=>{window.removeEventListener("blur",m),window.removeEventListener("focus",v),document.removeEventListener("visibilitychange",w),g!==null&&(window.clearTimeout(g),g=null),window.clearTimeout(h),e.cleanupLinkWatchers===b&&(e.cleanupLinkWatchers=null)};e.cleanupLinkWatchers=b;const x=(I,y,B=!1)=>{l||(l=!0,b(),e.linking=!1,e.pendingRedirectRetry=B,e.accountNotice=I,e.accountNoticeErr=y,r())},f=()=>{l||!e.linking||(g!==null&&window.clearTimeout(g),g=window.setTimeout(()=>{l||!e.linking||x(t("ui.auth.errCancelled"),!1)},1600))},m=()=>{u=!0,g!==null&&(window.clearTimeout(g),g=null)},v=()=>{u&&f()},w=()=>{document.visibilityState==="hidden"?m():document.visibilityState==="visible"&&u&&f()},h=window.setTimeout(()=>{x(t("ui.auth.errCancelled"),!1)},3e4);window.addEventListener("blur",m),window.addEventListener("focus",v),document.addEventListener("visibilitychange",w),Promise.resolve(a.onLinkGoogle(c?{preferRedirect:!0}:void 0)).then(I=>{if(l)return;if(typeof I=="string"){x(I,!1);return}const y=String(I.code||"").toUpperCase();I.ok?x(I.message||"",!1,!1):y==="CANCELLED"?x(t("ui.auth.errCancelled"),!1,!1):y==="POPUP_BLOCKED"?x(t("ui.auth.errPopupBlocked"),!1,!0):x(I.message||t("ui.auth.errRetry"),!0,!1)}).catch(I=>{const y=typeof I?.code=="string"?String(I.code).toLowerCase():"";y.includes("popup-blocked")?x(t("ui.auth.errPopupBlocked"),!1,!0):y.includes("popup-closed-by-user")||y.includes("cancelled-popup-request")||y.includes("popup-closed")||y.includes("cancelled")?x(t("ui.auth.errCancelled"),!1,!1):x(t("ui.auth.errRetry"),!0,!1)})}),i.querySelector('[data-acc-action="signout-ask"]')?.addEventListener("click",()=>{e.signingOut||(e.confirmSignOut=!0,e.accountNotice="",e.accountNoticeErr=!1,r())}),i.querySelector('[data-acc-action="signout-cancel"]')?.addEventListener("click",()=>{e.signingOut||(e.confirmSignOut=!1,r())}),i.querySelector('[data-acc-action="signout-confirm"]')?.addEventListener("click",()=>{e.signingOut||(e.signingOut=!0,e.accountNotice="",e.accountNoticeErr=!1,r(),Promise.resolve(a.onSignOut?.()).then(()=>{e.signingOut=!1,e.confirmSignOut=!1,e.accountNotice="로그아웃했습니다. 이 기기의 기록은 그대로 남습니다.",e.accountNoticeErr=!1,r()}).catch(()=>{e.signingOut=!1,e.confirmSignOut=!1,e.accountNotice="로그아웃을 완료하지 못했습니다. 다시 시도해 주세요.",e.accountNoticeErr=!0,r()}))}),i.querySelector('[data-acc-action="retry-cloud-save"]')?.addEventListener("click",()=>{const c=ei()?.retrySave??ia()?.retrySave;c&&(e.accountNotice="서버에 다시 저장하는 중…",e.accountNoticeErr=!1,r(),Promise.resolve(c()).then(l=>{l&&typeof l=="object"&&l.ok===!1?(e.accountNotice=l.error||"서버 저장에 실패했습니다. 잠시 뒤 다시 시도해 주세요.",e.accountNoticeErr=!0):(e.accountNotice="서버 저장을 다시 시도했습니다.",e.accountNoticeErr=!1),r()}).catch(()=>{e.accountNotice="서버 저장에 실패했습니다. 잠시 뒤 다시 시도해 주세요.",e.accountNoticeErr=!0,r()}))}),i.querySelector('[data-acc-action="toggle-backups"]')?.addEventListener("click",()=>{if(e.backupsOpen=!e.backupsOpen,e.confirmBackupId=null,e.backupNotice="",e.backupNoticeErr=!1,!e.backupsOpen){r();return}const c=a.listBackups??ei()?.listBackups??ia()?.listBackups;if(!c){e.backupsLoading=!1,e.backupsLoaded=!0,e.backups=[],r();return}e.backupsLoading=!0,r(),Promise.resolve(c()).then(l=>{e.backupsLoading=!1,e.backupsLoaded=!0,e.backups=Array.isArray(l)?l.map(u=>Jr(u)).filter(u=>!!u):[],r()}).catch(()=>{e.backupsLoading=!1,e.backupsLoaded=!0,e.backups=[],e.backupNotice="백업 목록을 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.",e.backupNoticeErr=!0,r()})}),i.querySelectorAll("[data-backup-ask]").forEach(c=>{c.addEventListener("click",()=>{const l=c.dataset.backupAsk||null;!l||e.restoringBackupId||(e.confirmBackupId=l,e.backupNotice="",e.backupNoticeErr=!1,r())})}),i.querySelector("[data-backup-cancel]")?.addEventListener("click",()=>{e.restoringBackupId||(e.confirmBackupId=null,r())}),i.querySelectorAll("[data-backup-confirm]").forEach(c=>{c.addEventListener("click",()=>{const l=c.dataset.backupConfirm;if(!l||e.restoringBackupId)return;const u=a.restoreBackup??ei()?.restoreBackup??ia()?.restoreBackup;if(!u){e.confirmBackupId=null,e.backupNotice="아직 백업 복구 기능이 연결되지 않았습니다.",e.backupNoticeErr=!0,r();return}e.restoringBackupId=l,e.backupNotice="",e.backupNoticeErr=!1,r(),Promise.resolve(u(l)).then(g=>{e.restoringBackupId=null,e.confirmBackupId=null,g?.ok!==!1?(e.backupNotice=g?.message||"백업에서 기록을 되돌렸습니다.",e.backupNoticeErr=!1):(e.backupNotice=g.error||g?.message||"백업을 되돌리지 못했습니다. 다시 시도해 주세요.",e.backupNoticeErr=!0),r()}).catch(()=>{e.restoringBackupId=null,e.confirmBackupId=null,e.backupNotice="백업을 되돌리지 못했습니다. 다시 시도해 주세요.",e.backupNoticeErr=!0,r()})})})}class sl{el;t;callbacks;openState=!1;state=Pi();constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="46",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label","계정 정보"),this.el.addEventListener("click",a=>{a.target===this.el&&this.close()})}isOpenModal(){return this.openState}open(){Di(this.state);const e=this.callbacks.getAuthInfo();this.state=Pi(e.session.displayName||""),this.openState=!0,this.el.style.display="flex",this.render()}refresh(){if(!this.openState)return;const e=this.callbacks.getAuthInfo();this.state.nickEditing||(this.state.nickDraft=e.session.displayName||""),this.render()}close(){Di(this.state),this.openState&&(this.openState=!1,this.state.confirmSignOut=!1,this.state.nickEditing=!1,this.el.style.display="none",this.el.innerHTML="",this.callbacks.onClose())}render(){const{session:e,config:t}=this.callbacks.getAuthInfo(),a=Rs(e,t,this.state,this.t,this.callbacks);this.el.innerHTML=`
      <div class="u1-sheet-panel u1-account-modal-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${o(this.t("ui.settings.accountSection")||"계정")}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${o(this.t("ui.common.close"))}">
            ${z("close",18)}
          </button>
        </div>
        <div class="u1-sheet-body">
          ${a}
        </div>
      </div>
    `,this.el.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.close()),Is(this.el,this.state,this.t,this.callbacks,()=>this.render())}}const ja=new Map,ai=new Map,ii=new Map,An=new Map,Bs=new Set,Rn=new Set,In=new Set;let Bn=!1,Ui=!1,Ni={completed:0,total:3,ratio:0,failed:!1,label:"문파를 깨우는 중…"};function ni(i,e){const t=e.replace(/\\/g,"/").trim();if(/^https?:\/\//i.test(t)||t.startsWith("./"))return t;if(t.startsWith("./assets/"))return`.${t}`;if(t.startsWith("/"))return`.${t}`;const a=t.replace(new RegExp(`^(?:\\.?/?assets/)?${i}/`),"");return`./assets/${i}/${a}`}function rl(i){const e=i.replace(/\\/g,"/").replace(/^\.?\/?assets\//,"");if(e.startsWith("story/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(6),a=t.replace(/\.[^.]+$/,"");ja.set(a,ni("story",t))}else if(e.startsWith("icons/")&&/\.(webp|png)$/i.test(e)){const t=e.slice(6),a=t.replace(/\.[^.]+$/,"");ai.set(a,ni("icons",t))}else if(e.startsWith("portraits/")&&/\.(webp|png|jpg|jpeg)$/i.test(e)){const t=e.slice(10),a=t.replace(/\.[^.]+$/,"");ii.set(a,ni("portraits",t))}}function zs(i){if(!(!i||typeof i!="object")){for(const[e,t]of Object.entries(i))if(typeof t=="string")ja.set(e,ni("story",t));else if(t&&typeof t=="object"&&typeof t.file=="string"){const a=t.file;ja.set(e,ni("story",a))}}}function Ti(i){if(!i||typeof i!="object")return;const e=i;if(Array.isArray(e.files))for(const t of e.files)typeof t=="string"&&rl(t);if(Array.isArray(e.story)){for(const t of e.story)if(typeof t=="string"){const a=t.includes(".")?t:`${t}.webp`,r=a.replace(/^.*\/|\.[^.]+$/g,"");ja.set(r,a.startsWith("/")?a:`./assets/story/${a.replace(/^story\//,"")}`)}}else e.story&&typeof e.story=="object"&&zs(e.story);if(Array.isArray(e.icons)){for(const t of e.icons)if(typeof t=="string"){const a=t.includes(".")?t:`${t}.webp`,r=a.replace(/^.*\/|\.[^.]+$/g,"");ai.set(r,a.startsWith("/")?a:`./assets/icons/${a.replace(/^icons\//,"")}`)}}else if(e.icons&&typeof e.icons=="object"){for(const[t,a]of Object.entries(e.icons))if(typeof a=="string")ai.set(t,a.startsWith("/")?a:`./assets/icons/${a}`);else if(a&&typeof a=="object"&&typeof a.file=="string"){const r=a.file;ai.set(t,r.startsWith("/")?r:`./assets/icons/${r}`)}}if(Array.isArray(e.portraits)){for(const t of e.portraits)if(typeof t=="string"){const a=t.includes(".")?t:`${t}.webp`,r=a.replace(/^.*\/|\.[^.]+$/g,"");ii.set(r,a.startsWith("/")?a:`./assets/portraits/${a.replace(/^portraits\//,"")}`)}}else if(e.portraits&&typeof e.portraits=="object"){for(const[t,a]of Object.entries(e.portraits))if(typeof a=="string")ii.set(t,a.startsWith("/")?a:`./assets/portraits/${a}`);else if(a&&typeof a=="object"&&typeof a.file=="string"){const r=a.file;ii.set(t,r.startsWith("/")?r:`./assets/portraits/${r}`)}}}async function ll(i){try{const e=await fetch(i,{cache:"no-store"});return e.ok?await e.json():null}catch{return null}}function Ps(){Rn.forEach(i=>{try{i()}catch{}})}function cn(i,e,t,a=!1){Ni={completed:i,total:Math.max(1,e),ratio:Math.max(0,Math.min(1,i/Math.max(1,e))),failed:a,label:t},In.forEach(r=>{try{r(Ni)}catch{}})}function cl(i){return i(Ni),In.add(i),()=>In.delete(i)}function dl(){return Ni}function ul(){Bn=!1,Ui=!1,Ds()}function pl(i){Ti(i),Ui&&Ps()}function Ds(){if(Bn||typeof fetch>"u")return;Bn=!0;const i=window;i.__GUPA_REGISTER_ASSETS__=pl;const e=i.__GUPA_ASSET_MANIFEST__;e&&Ti(e);const t=[{url:"./assets/story/story.json",label:"강호를 그리는 중…",ingest:l=>zs(l)},{url:"./assets/icons/icons.json",label:"산문과 비급을 불러오는 중…",ingest:l=>Ti(l)},{url:"./assets/sprites/manifest.json",label:"열 문파를 깨우는 중…",ingest:()=>{}}],a=typeof i.__GUPA_ASSET_MANIFEST_URL__=="string"?i.__GUPA_ASSET_MANIFEST_URL__:"";a&&t.push({url:a,label:"전장 기운을 가다듬는 중…",ingest:l=>Ti(l)});let r=0,s=0;const n=t.length;cn(0,n,"문파를 깨우는 중…",!1);const c=t.map(l=>ll(l.url).then(u=>{u!==null&&(s+=1,l.ingest(u)),r+=1,cn(r,n,l.label,!1)}));Promise.all(c).then(()=>{Ui=!0,cn(n,n,"혈월의 밤이 열린다",s===0),Ps()})}function Et(i){return Ui?(i(),()=>{}):(Rn.add(i),()=>Rn.delete(i))}function me(i){return ja.get(i)??null}function zn(i){if(!i)return!1;if(Bs.has(i))return!0;const e=An.get(i);return!!(e&&e.complete&&e.naturalWidth>0)}function oo(i){if(typeof Image>"u"||!i||i.length===0)return;const e=Array.from(new Set(i.filter(a=>typeof a=="string"&&a.length>0)));if(e.length===0)return;Et(()=>{for(const a of e){const r=ja.get(a);if(!r||An.has(r))continue;const s=new Image;s.decoding="async";const n=()=>{s.naturalWidth>0&&Bs.add(r)};s.onload=()=>{n(),typeof s.decode=="function"&&s.decode().then(n).catch(()=>{})},s.src=r,An.set(r,s),s.complete&&s.naturalWidth>0&&n()}})}function No(i){const e=[`${i}_end`,`${i}_3`,`${i}_1`];i==="ch11"&&e.push("ending_1","ending_2","ending_3","ending_4","ending_5"),oo(e)}function so(i){return ai.get(i)??null}function Ye(i){return ii.get(i)??null}const gl=50,fl=300;let Qe={reduceMotion:!1,lowSpec:!1,muted:!1,sfxVolume:.8};function hl(i){const e=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;Qe={...Qe,...i,reduceMotion:!!((i.reduceMotion??Qe.reduceMotion)||e)}}function oa(){return Qe}function Pn(i){const e=Math.max(0,Math.min(1,i));return 1-Math.pow(1-e,4)}let Xa=null,Dn=null,qo=!1,Ho=0,_o=0;function ro(){if(typeof window>"u")return null;const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;if(!Xa)try{Xa=new i}catch{return null}return Xa.state==="suspended"&&Xa.resume().catch(()=>{}),Xa}function ml(){qo||typeof fetch!="function"||(qo=!0,fetch("./assets/audio/manifest.json").then(i=>i.ok?i.json():null).then(i=>{const e=i?.sfx?.sfx_ui_confirm;if(!Array.isArray(e)||e.length===0)return null;const t=e.find(a=>a.endsWith(".mp3"))??e[0];return t?fetch(`./assets/audio/sfx/${t}`):null}).then(i=>i&&i.ok?i.arrayBuffer():null).then(i=>{if(!i)return null;const e=ro();return e?e.decodeAudioData(i):null}).then(i=>{i&&(Dn=i)}).catch(()=>{}))}function bl(i=performance.now()){if(Qe.muted||Qe.sfxVolume<=.01||i-Ho<gl)return;Ho=i;const e=ro();if(!(!e||e.state!=="running"))try{const t=e.currentTime,a=e.createOscillator(),r=e.createGain();a.type="triangle",a.frequency.setValueAtTime(340,t),a.frequency.exponentialRampToValueAtTime(220,t+.022);const s=Math.min(.06,.045*Qe.sfxVolume);r.gain.setValueAtTime(s,t),r.gain.exponentialRampToValueAtTime(8e-4,t+.026),a.connect(r),r.connect(e.destination),a.start(t),a.stop(t+.028)}catch{}}function xl(i=performance.now()){if(Qe.muted||Qe.sfxVolume<=.01||i-_o<65)return;_o=i,ml();const e=ro();if(!(!e||e.state!=="running"))try{const t=Math.min(.2,.16*Qe.sfxVolume);if(Dn){const n=e.createBufferSource(),c=e.createGain();n.buffer=Dn,c.gain.setValueAtTime(t,e.currentTime),n.connect(c),c.connect(e.destination),n.start(e.currentTime);return}const a=e.currentTime,r=e.createOscillator(),s=e.createGain();r.type="sine",r.frequency.setValueAtTime(660,a),r.frequency.exponentialRampToValueAtTime(310,a+.055),s.gain.setValueAtTime(t,a),s.gain.exponentialRampToValueAtTime(8e-4,a+.068),r.connect(s),s.connect(e.destination),r.start(a),r.stop(a+.072)}catch{}}let vl=1;const rt=new Map,qi=new Map;let ya=null;function yl(){ya!==null||rt.size===0||(ya=window.requestAnimationFrame(Ns))}function Hi(){rt.size===0&&ya!==null&&(window.cancelAnimationFrame(ya),ya=null)}function Ns(i){ya=null;const e=[];for(const t of rt.values()){const a=i-t.startTime-t.delayMs;if(a<0)continue;const r=t.durationMs<=0?1:Math.min(1,a/t.durationMs);try{t.onStep(r,i)}catch{}r>=1&&e.push(t)}for(const t of e){rt.delete(t.id);try{t.onFinish(!1)}catch{}}rt.size>0&&(ya=window.requestAnimationFrame(Ns))}function ri(i){const e=vl++,t={id:e,scope:i.scope,startTime:performance.now(),durationMs:Math.max(0,i.durationMs),delayMs:Math.max(0,i.delayMs??0),onStep:i.onStep,onFinish:i.onFinish??(()=>{})};return rt.set(e,t),yl(),{cancel:()=>{rt.delete(e),Hi()},finishNow:()=>{if(rt.has(e)){rt.delete(e);try{t.onStep(1,performance.now()),t.onFinish(!0)}catch{}Hi()}}}}function li(i,e){let t=qi.get(i);return t||(t=new Set,qi.set(i,t)),t.add(e),()=>{t?.delete(e)}}function Nn(i){for(const e of rt.values())if(e.scope===i)return!0;return!1}function Ai(i){const e=[];for(const r of rt.values())r.scope===i&&e.push(r);const t=qi.get(i),a=e.length>0||!!(t&&t.size>0);for(const r of e){rt.delete(r.id);try{r.onStep(1,performance.now()),r.onFinish(!0)}catch{}}if(t){const r=Array.from(t);t.clear();for(const s of r)try{s()}catch{}}return Hi(),a}function Se(i){for(const[e,t]of rt.entries())t.scope===i&&rt.delete(e);qi.delete(i),Hi()}function wl(i){Qe.reduceMotion||!i.isConnected||(i.classList.remove("u1-num-pop"),i.offsetWidth,i.classList.add("u1-num-pop"))}function Ve(i){const e=i.el;e.classList.add("u1-tabular-num");const t=Number.isFinite(i.from)?i.from:0,a=Number.isFinite(i.to)?i.to:0,r=i.format??(x=>Math.round(x).toLocaleString("ko-KR")),s=i.scope??"global",n=i.popOnFinish!==!1,c=i.sound??"tickAndConfirm",l=Qe.reduceMotion,u=l?fl:Math.max(120,i.durationMs??950),g=l?0:Math.max(0,i.delayMs??0);if(t===a)return e.textContent=r(a),i.onUpdate?.(a,1),i.onComplete?.(),{cancel:()=>{},finishNow:()=>{}};e.textContent=r(t);let b=e.textContent;return ri({scope:s,durationMs:u,delayMs:g,onStep:(x,f)=>{if(!e.isConnected)return;const m=Pn(x),v=x>=1?a:t+(a-t)*m,w=r(v);w!==b&&(b=w,e.textContent=w,x<1&&(c==="tickOnly"||c==="tickAndConfirm")&&bl(f)),i.onUpdate?.(v,x)},onFinish:x=>{e.isConnected&&(e.textContent=r(a),n&&!x&&wl(e)),!x&&(c==="confirmOnly"||c==="tickAndConfirm")&&xl(),i.onComplete?.()}})}function kl(i){const{el:e,baseTo:t,finalTo:a,badgeEl:r,format:s}=i,n=i.scope??"result",c=Qe.reduceMotion;if(a<=t)return r&&r.classList.add("shown"),Ve({el:e,from:0,to:a,durationMs:i.baseDurationMs??900,delayMs:i.delayMs??0,format:s,scope:n,sound:"tickAndConfirm",onComplete:i.onComplete});let l=null,u=!1,g=!1;const b=()=>{g||(g=!0,f.cancel(),l?.cancel(),e.isConnected&&(e.textContent=s(a)),r&&r.isConnected&&r.classList.add("shown"),i.onComplete?.())},x=li(n,b),f=Ve({el:e,from:0,to:t,durationMs:c?160:i.baseDurationMs??780,delayMs:i.delayMs??0,format:s,scope:n,popOnFinish:!1,sound:"tickOnly",onComplete:()=>{u||g||(i.onBaseReach?.(),r&&r.isConnected&&(r.classList.add("shown"),c||(r.classList.remove("u1-bonus-pop"),r.offsetWidth,r.classList.add("u1-bonus-pop"))),l=Ve({el:e,from:t,to:a,durationMs:c?140:i.bonusDurationMs??500,delayMs:c?0:140,format:s,scope:n,popOnFinish:!0,sound:"tickAndConfirm",onComplete:()=>{g||(g=!0,x(),i.onComplete?.())}}))}});return{cancel:()=>{u=!0,x(),f.cancel(),l?.cancel()},finishNow:b}}function Sl(i,e,t=9,a="result"){if(Qe.reduceMotion||Qe.lowSpec||!e||!i.isConnected)return;const r=i.getBoundingClientRect(),s=e.getBoundingClientRect();if(r.width<=0||s.width<=0)return;const n=document.createElement("div");n.className="u1-fx-layer",n.setAttribute("aria-hidden","true"),i.appendChild(n);const c=s.left-r.left+s.width*.52,l=s.top-r.top+s.height*.48,u=r.width*.5,g=Math.min(r.height*.28,Math.max(80,l-120));for(let x=0;x<t;x+=1){const f=document.createElement("span");f.className="u1-coin-particle";const m=(Math.random()-.5)*140,v=(Math.random()-.5)*44,w=u+m,h=g+v,I=c-w,y=l-h,B=x*58;f.style.left=`${w.toFixed(1)}px`,f.style.top=`${h.toFixed(1)}px`,f.style.setProperty("--coin-dx",`${I.toFixed(1)}px`),f.style.setProperty("--coin-dy",`${y.toFixed(1)}px`),f.style.animationDelay=`${B}ms`,n.appendChild(f)}const b=()=>{n.remove()};li(a,b),ri({scope:a,durationMs:1150+t*58,onStep:()=>{},onFinish:b})}function $l(i,e=16,t="result"){if(Qe.reduceMotion||Qe.lowSpec||!i.isConnected)return;const a=document.createElement("div");a.className="u1-fx-layer u1-confetti-layer",a.setAttribute("aria-hidden","true"),i.insertBefore(a,i.firstChild);const r=["#f5c66c","#ffe8a3","#e58aa5","#fff4e0","#e04742"];for(let n=0;n<e;n+=1){const c=document.createElement("span");c.className="u1-confetti-piece";const l=6+n/Math.max(1,e-1)*88+(Math.random()-.5)*6,u=(Math.random()-.5)*70,g=Math.round((Math.random()-.5)*540),b=Math.round(Math.random()*480),x=1600+Math.round(Math.random()*700);c.style.left=`${Math.max(2,Math.min(98,l)).toFixed(1)}%`,c.style.background=r[n%r.length],c.style.setProperty("--cf-x",`${u.toFixed(1)}px`),c.style.setProperty("--cf-rot",`${g}deg`),c.style.animationDelay=`${b}ms`,c.style.animationDuration=`${x}ms`,a.appendChild(c)}const s=()=>{a.remove()};li(t,s),ri({scope:t,durationMs:2600,onStep:()=>{},onFinish:s})}const Ml={heukpung:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",blackWind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",boss_blackwind:"화산의 매화가 붉은 달 아래 시드는 꼴을 보러 왔다.",cheonmyeon:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",boss_thousandface:"천 개의 얼굴 중 어느 것이 진짜인지 죽기 전에 맞춰 보거라.",cheolhyeol:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",boss_ironrakshasa:"쇠보다 단단한 몸으로 소림의 산문을 짓밟아 주마.",eumyang:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_yinyangtwins:"음과 양이 뒤집히는 밤, 무당의 검도 부러지리라.",boss_poisoncrone:"독안개가 금정을 덮기 전에 숨을 거두게 해 주마.",boss_corpseking:"천 년 무덤의 주인을 깨운 대가를 치르거라.",boss_bloodbutterfly:"대숲의 안개 속에서 붉은 날개에 베여 보아라.",boss_ghostbow:"호수 위에서 내 화살비를 피할 곳은 없다.",boss_mountainbear:"협곡째로 무너뜨려 짓이겨 주마.",boss_leftenvoy:"교주 앞을 지나가려면 내 시체를 넘어라.",boss_bloodlord:"백 년의 봉인은 끝났다. 구파일방의 모든 산문을 피로 물들이리라."};function Oo(){return`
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
  `}function jo(){try{return!!window.__game?.isUltSpectacleActive?.()}catch{return!1}}class Cl{el;t;timer=null;typeTimer=null;deferTimer=null;pendingBoss=null;unsubManifest=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-boss-intro-layer",this.el.style.display="none",this.el.setAttribute("aria-live","assertive")}isVisible(){return this.el.style.display!=="none"&&this.el.innerHTML.length>0}show(e){if(this.hide(),jo()){this.pendingBoss=e;const t=Date.now();this.deferTimer=window.setInterval(()=>{if(!this.pendingBoss){this.deferTimer!==null&&(window.clearInterval(this.deferTimer),this.deferTimer=null);return}const a=Date.now()-t;if(!jo()||a>=4500){const r=this.pendingBoss;this.pendingBoss=null,this.deferTimer!==null&&(window.clearInterval(this.deferTimer),this.deferTimer=null),this.renderCard(r)}},100);return}this.renderCard(e)}renderCard(e){const t=e.id.startsWith("miniboss_")||e.id.includes("midboss")||e.id.startsWith("elite_");let a=e.introLine&&e.introLine.trim()||Ml[e.id]||(t?this.t("ui.bossIntro.midBossQuote"):this.t("ui.bossIntro.defaultQuote"));e.name&&a.startsWith(e.name)&&(a=a.slice(e.name.length).replace(/^\s*[:：]\s*/,"").replace(/^["'“”‘’]+|["'“”‘’]+$/g,"").trim());const r=Bi(a,24),s=t||e.id.startsWith("boss_")?e.id:`boss_${e.id}`,n=t?this.t("ui.hud.midBossTag"):this.t("ui.hud.bossTag"),c=Ye(`${s}_face`)??Ye(s)??Ye(e.id),l=c?`<img class="u1-boss-intro-img loaded" src="${o(c)}" alt="${o(e.name)}" decoding="async" />`:Oo();this.el.classList.toggle("is-midboss",t),this.el.innerHTML=`
      <div class="u1-boss-intro-card ${t?"midboss":""}" role="status" data-boss-id="${o(e.id)}">
        <div class="u1-boss-intro-portrait ${c?"has-real-portrait":""}" data-ref="bossPortrait">
          ${l}
        </div>
        <div class="u1-boss-intro-copy">
          <div class="u1-boss-intro-head">
            <span class="u1-boss-intro-seal">
              <span class="u1-boss-intro-dot"></span>
              <span>${o(n)}</span>
            </span>
            <span class="u1-boss-intro-name">${o(e.name)}</span>
          </div>
          <div class="u1-boss-intro-quote" data-ref="bossQuote">“${o(r)}”</div>
        </div>
      </div>
    `,this.el.style.display="flex";const u=this.el.querySelector('[data-ref="bossQuote"]'),g=`“${r}”`,b=oa().reduceMotion;if(u&&!b&&g.length>2){let v=0;u.textContent="",this.typeTimer=window.setInterval(()=>{if(!u.isConnected){this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null);return}v+=2,u.textContent=g.slice(0,v),v>=g.length&&this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null)},24),this.el.querySelector(".u1-boss-intro-card")?.addEventListener("click",()=>{this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null,u.textContent=g)})}const x=this.el.querySelector('[data-ref="bossPortrait"]'),f=x?.querySelector("img");f&&x&&(f.onerror=()=>{x.classList.remove("has-real-portrait"),f.remove(),x.querySelector(".u1-boss-crest-svg")||(x.innerHTML=Oo())});const m=()=>{if(!x||!x.isConnected)return;const v=Ye(`${s}_face`)??Ye(s)??Ye(e.id);if(!v||x.querySelector("img"))return;const w=document.createElement("img");w.className="u1-boss-intro-img",w.alt=e.name,w.decoding="async";const h=()=>{w.classList.add("loaded"),x.classList.add("has-real-portrait"),x.querySelector(".u1-boss-crest-svg")?.remove()};w.onload=h,w.onerror=()=>{x.classList.remove("has-real-portrait"),w.remove()},w.src=v,x.appendChild(w),w.complete&&w.naturalWidth>0&&h()};c||(this.unsubManifest=Et(m)),this.timer=window.setTimeout(()=>{this.hide()},1600)}hide(){this.pendingBoss=null,this.deferTimer!==null&&(window.clearInterval(this.deferTimer),this.deferTimer=null),this.timer!==null&&(window.clearTimeout(this.timer),this.timer=null),this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null),this.unsubManifest&&(this.unsubManifest(),this.unsubManifest=null),this.el.style.display="none",this.el.innerHTML=""}destroy(){this.hide(),this.el.remove()}}const qs="gupa_last_seen_version_v1",Hs={current:"",entries:[]};function lo(i){const e=(i||"").trim();if(!e)return{display:"v0.001",base:"v0.001"};const t=e.split("+")[0]?.trim()||e,a=t.startsWith("v")?t:`v${t}`,r=a.match(/^v\d+\.\d+(?:\.\d+)?/),s=r?r[0]:a;return{display:a,base:s}}function _s(){const i=window,e=i.__GUPA_BUILD_INFO__,t=e?.semver||e?.version||i.__GUPA_APP_VERSION__||e?.buildVersion||"";if(!t)return{version:"",baseVersion:"",label:e?.buildLabel||e?.label||"",build:e?.build||"",time:e?.time||""};const a=lo(t);return{version:a.display,baseVersion:a.base,label:e?.buildLabel||e?.label||"",build:e?.build||"",time:e?.time||""}}let wt=_s(),ma=null,yi=null,qn=!1,wi=null;const Hn=new Set;function ft(){if(!qn&&!wt.version){const i=_s();i.version&&(wt=i)}if(!wt.version&&ma?.current){const i=lo(ma.current);return{...wt,version:i.display,baseVersion:i.base}}return wt}function Uo(){return ma??Hs}function El(i){Hn.add(i);const e=ft();return e.version&&i(e),_i(),()=>{Hn.delete(i)}}async function _i(i=!1){if(qn&&!i)return ft();if(yi&&!i)return yi;const e=(async()=>{try{const t=await fetch(`./version.json?t=${Date.now()}`,{cache:"no-store"});if(t.ok){const a=await t.json(),r=a.semver||a.version||wt.version;if(r){const s=lo(r);wt={version:s.display,baseVersion:s.base,label:a.label||wt.label,build:a.build||wt.build,time:a.time||wt.time},qn=!0;for(const n of Hn)try{n(wt)}catch{}}}}catch{}finally{yi=null}return ft()})();return yi=e,e}async function Ll(i=!1){if(ma&&!i)return ma;if(wi&&!i)return wi;const e=(async()=>{try{const t=await fetch(`./data/changelog.json?t=${Date.now()}`,{cache:"no-store"});if(t.ok){const a=await t.json();Array.isArray(a.entries)&&a.entries.length>0&&(ma={current:typeof a.current=="string"?a.current:wt.baseVersion||a.entries[0].v,updatedAt:typeof a.updatedAt=="string"?a.updatedAt:void 0,entries:a.entries.filter(r=>!!(r&&typeof r.v=="string"&&Array.isArray(r.notes)))})}}catch{}finally{wi=null}return ma??Hs})();return wi=e,e}function Tl(){try{return localStorage.getItem(qs)||""}catch{return""}}function Fo(i){try{i&&localStorage.setItem(qs,i)}catch{}}function Al(i){const e=i.baseVersion||i.version;return e?Tl()!==e:!1}class Rl{el;t;onCloseCb;isTournamentEnabled;isOpen=!1;versionInfo=ft();changelog=Uo();constructor(e,t,a){this.t=e,this.onCloseCb=t,this.isTournamentEnabled=a??(()=>!1),this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-changelog-backdrop",this.el.style.zIndex="48",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",r=>{r.target===this.el&&this.close()})}isOpenModal(){return this.isOpen}open(){this.isOpen=!0,this.versionInfo=ft(),this.changelog=Uo(),Fo(this.versionInfo.baseVersion||this.versionInfo.version),this.el.style.display="flex",this.render(),Promise.all([_i(!0),Ll(!0)]).then(([e,t])=>{this.versionInfo=e,this.changelog=t,Fo(e.baseVersion||t.current||e.version),this.isOpen&&this.render()})}close(){this.isOpen&&(this.isOpen=!1,this.el.style.display="none",this.el.innerHTML="",this.onCloseCb?.())}render(){const e=this.t,t=this.versionInfo,a=this.isTournamentEnabled(),r=new Set,s=(this.changelog.entries??[]).map(f=>({...f,notes:a?f.notes??[]:(f.notes??[]).filter(m=>!/비무/.test(m))})).filter(f=>{if(f.notes.length===0)return!1;const m=(f.v||"").trim().split("+")[0]?.replace(/-dev$/i,"")||"";return!m||r.has(m)?!1:(r.add(m),!0)}),n=f=>(f||"").trim().split("+")[0]?.replace(/-dev$/i,"")||"",c=n(t.baseVersion||t.version||this.changelog.current||s[0]?.v||""),l=t.version||this.changelog.current||s[0]?.v||"",u=s.findIndex(f=>n(f.v)===c),g=s.length>0?u>=0?u:a?0:-1:-1,b=s.length>0?s.map((f,m)=>{const v=m===g,w=f.notes.slice(0,6).map(I=>`<li class="u1-cl-note">${no(I,24)}</li>`).join(""),h=f.time?f.time.replace(/\s*KST$/,"").slice(5,16):"";return`
          <article class="u1-cl-entry ${v?"current":""}">
            <div class="u1-cl-entry-head">
              <div class="u1-cl-ver-group">
                <span class="u1-cl-ver-pill u1-tabular-num">${o(f.v)}</span>
                ${v?'<span class="u1-cl-now-tag">현재 판본</span>':""}
              </div>
              ${h?`<span class="u1-cl-time u1-tabular-num">${o(h)}</span>`:""}
            </div>
            <ul class="u1-cl-notes">${w}</ul>
          </article>
        `}).join(""):'<div class="u1-cl-entry"><div class="u1-cl-note">바뀐 점 기록을 불러오는 중…</div></div>',x=l?`현재 판본 ${l}${t.label?` · ${t.label}`:""}`:"판본 정보를 불러오는 중…";this.el.innerHTML=`
      <div class="u1-sheet-panel u1-cl-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">바뀐 점</div>
            <div class="u1-sheet-sub u1-tabular-num">${o(x)}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${o(e("ui.common.close"))}">
            ${z("close",18)}
          </button>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-cl-list">${b}</div>
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-sect" data-action="close">
            <span>${o(e("ui.common.confirm"))}</span>
          </button>
        </div>
      </div>
    `,this.el.querySelectorAll('[data-action="close"]').forEach(f=>{f.addEventListener("click",()=>this.close())})}}const Il=["huashan","shaolin","gaibang","wudang","emei","zhongnan","qingcheng","diancang","kongtong","kunlun"],ae={huashan:{id:"huashan",name:"서하",sect:"화산파",title:"매화검수",gender:"f",weaponName:"장검",playstyle:"쾌검·출혈 중첩·치명타",difficulty:1,color:"#e58aa5",secondaryColor:"#2a2427",stats:{maxHp:90,moveSpeed:3.2,critChance:.15},startSkill:"plumSword",sectSkill:"fallingPetals",ultimate:"petalStorm",sprite:"huashan",unlock:{type:"default"}},shaolin:{id:"shaolin",name:"혜강",sect:"소림사",title:"무승",gender:"m",weaponName:"봉",playstyle:"360도 휩쓸기·밀쳐내기·단단함",difficulty:1,color:"#d98a3c",secondaryColor:"#4c2c16",stats:{maxHp:130,moveSpeed:3,damageTakenMult:.9},startSkill:"arhatStaff",sectSkill:"ironBell",ultimate:"buddhaPalm",sprite:"shaolin",unlock:{type:"default"}},gaibang:{id:"gaibang",name:"막동",sect:"개방",title:"취걸",gender:"m",weaponName:"타구봉·술병",playstyle:"불 장판·행운·은자",difficulty:1,color:"#6b9952",secondaryColor:"#5a4431",stats:{maxHp:110,moveSpeed:3.2,luck:1.2,greed:1.15},startSkill:"drunkenStaff",sectSkill:"begging",ultimate:"dragonPalm",sprite:"gaibang",unlock:{type:"default"}},wudang:{id:"wudang",name:"청허",sect:"무당파",title:"도사",gender:"m",weaponName:"송문검",playstyle:"도는 검기·태극 장판(느려짐·반사)",difficulty:2,color:"#4e6b9c",secondaryColor:"#eceae4",stats:{maxHp:100,moveSpeed:3.2,cooldown:.92,duration:1.15},startSkill:"taijiSword",sectSkill:"yinYangZone",ultimate:"wuji",sprite:"wudang",unlock:{type:"clearStage",stage:"ch01"}},emei:{id:"emei",name:"연화",sect:"아미파",title:"검객",gender:"f",weaponName:"세검·아미자",playstyle:"적 사이를 튀는 연쇄·회복",difficulty:2,color:"#a884c9",secondaryColor:"#d9d8e2",stats:{maxHp:95,moveSpeed:3.2,regen:.3},startSkill:"goldenNeedle",sectSkill:"buddhaLight",ultimate:"radiantLight",sprite:"emei",unlock:{type:"clearStage",stage:"ch02"}},zhongnan:{id:"zhongnan",name:"윤도",sect:"종남파",title:"검진사",gender:"m",weaponName:"쌍검",playstyle:"땅에 꽂는 검진(설치)·진 안에서 강함",difficulty:2,color:"#348c84",secondaryColor:"#1f2326",stats:{maxHp:100,moveSpeed:3.1,summonDurationMult:1.25},startSkill:"swordArray",sectSkill:"arrayEye",ultimate:"myriadSwords",sprite:"zhongnan",unlock:{type:"clearStage",stage:"ch03"}},qingcheng:{id:"qingcheng",name:"소율",sect:"청성파",title:"풍검",gender:"f",weaponName:"연검",playstyle:"돌아오는 바람 칼날·적 모으기",difficulty:2,color:"#46a88a",secondaryColor:"#eef3f1",stats:{maxHp:100,moveSpeed:3.2,projSpeed:1.15,pickup:1.44},startSkill:"windBlade",sectSkill:"whirlwind",ultimate:"stormThunder",sprite:"qingcheng",unlock:{type:"clearStage",stage:"ch04"}},diancang:{id:"diancang",name:"위진",sect:"점창파",title:"사일검",gender:"m",weaponName:"세장검",playstyle:"먼 적·정예 저격, 일직선 관통",difficulty:3,color:"#d48238",secondaryColor:"#25314d",stats:{maxHp:90,moveSpeed:3.2,eliteDamageMult:1.25},startSkill:"sunPiercer",sectSkill:"weakSpot",ultimate:"settingSun",sprite:"diancang",unlock:{type:"clearStage",stage:"ch05"}},kongtong:{id:"kongtong",name:"철우",sect:"공동파",title:"권사",gender:"m",weaponName:"맨주먹(철 팔찌)",playstyle:"체력을 깎아 폭발, 맞을수록 강함",difficulty:3,color:"#a63a35",secondaryColor:"#8d5b3e",stats:{maxHp:140,moveSpeed:3.1,armor:2},startSkill:"heartbreakerFist",sectSkill:"reverseBlood",ultimate:"bloodRampage",sprite:"kongtong",unlock:{type:"clearStage",stage:"ch06"}},kunlun:{id:"kunlun",name:"설아",sect:"곤륜파",title:"운룡객",gender:"f",weaponName:"한광검",playstyle:"질주할수록 강함·번개 직선 베기",difficulty:3,color:"#5faee3",secondaryColor:"#e6eff7",stats:{maxHp:85,moveSpeed:3.6,stillDamagePenalty:.2},startSkill:"lightningSlash",sectSkill:"cloudDragonStep",ultimate:"eightFoldDragon",sprite:"kunlun",unlock:{type:"clearStage",stage:"ch07"}}},na={plumSword:"매화검",fallingPetals:"낙화",petalStorm:"만천화우",arhatStaff:"나한봉",ironBell:"금종조",buddhaPalm:"금강 여래장",drunkenStaff:"취타봉",begging:"동냥",dragonPalm:"용음 파천장",taijiSword:"태극검",yinYangZone:"양의진",wuji:"무극",goldenNeedle:"금정자",buddhaLight:"불광",radiantLight:"불광 보조",swordArray:"검진",arrayEye:"진안",myriadSwords:"만검귀종",windBlade:"청풍인",whirlwind:"선풍",stormThunder:"풍뢰",sunPiercer:"사일검",weakSpot:"약점 간파",settingSun:"낙일",heartbreakerFist:"파심권",reverseBlood:"역혈",bloodRampage:"혈기 폭주",lightningSlash:"섬전참",cloudDragonStep:"운룡보",eightFoldDragon:"운룡 팔전"},Bl={ch01:["혈풍 선봉장","흑도 부관"],ch02:["백면 암살두목","화약 총관"],ch03:["철갑 파문승","혈철 수문장"],ch04:["음기 주술장","양염 호법"],ch05:["녹독 약사","만독 총독"],ch06:["석관 강시장","음혼 부적사"],ch07:["대숲 배신자","적접 호위장"],ch08:["창산 저격장","철시 총대장"],ch09:["황토 철권장","균열 거한"],ch10:["한빙 마검장","설풍 호법장"],ch11:["적월 제단장","혈천 친위총장"]},we=[{id:"ch01",order:1,name:"화산 매화림",guardianSect:"화산파",bossName:"흑풍도객",storyLine:"붉은 달이 뜨고 첫 습격. 산문 앞 매화림을 지켜라.",durationSec:600,playableInCurrentBuild:!0},{id:"ch02",order:2,name:"낙양 밤 저잣거리",guardianSect:"개방",bossName:"천면귀",storyLine:"거지들 소문으로 열 곳이 동시에 당했음을 안다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch03",order:3,name:"숭산 소림 산문",guardianSect:"소림사",bossName:"철혈나찰",storyLine:"장경각을 노리는 무리. 봉인의 정체가 드러난다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch04",order:4,name:"무당 해검지",guardianSect:"무당파",bossName:"음양쌍귀",storyLine:"봉인은 열 산문의 기운으로 서 있었다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch05",order:5,name:"아미 금정",guardianSect:"아미파",bossName:"독수모모",storyLine:"독안개 속 다친 제자들을 지키는 밤.",durationSec:600,playableInCurrentBuild:!0},{id:"ch06",order:6,name:"종남 옛 능 숲",guardianSect:"종남파",bossName:"시해왕",storyLine:"강시의 근원인 옛 무덤을 봉쇄하라.",durationSec:600,playableInCurrentBuild:!0},{id:"ch07",order:7,name:"청성 대숲",guardianSect:"청성파",bossName:"혈접부인",storyLine:"안개 낀 대숲과 문파 안의 배신자.",durationSec:600,playableInCurrentBuild:!0},{id:"ch08",order:8,name:"점창 창산 호숫가",guardianSect:"점창파",bossName:"귀궁",storyLine:"물 위의 싸움과 쏟아지는 화살비.",durationSec:600,playableInCurrentBuild:!0},{id:"ch09",order:9,name:"공동 황토 협곡",guardianSect:"공동파",bossName:"파산거웅",storyLine:"무너지는 협곡, 봉인이 반쯤 깨진다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch10",order:10,name:"곤륜 설산",guardianSect:"곤륜파",bossName:"혈천 좌사",storyLine:"봉인지 바로 앞. 열 제자가 모인다.",durationSec:600,playableInCurrentBuild:!0},{id:"ch11",order:11,name:"혈월 봉인지",guardianSect:"구파일방 전원",bossName:"혈천교주",storyLine:"마지막 밤. 20분 특별 결전.",durationSec:1200,playableInCurrentBuild:!0}];function ci(i,e,t){const a=we.find(x=>x.id===i)??we[0],r=e?.[i],s=r?.duration||a.durationSec||600,n=r?.bossAt||s,c=r?.boss||`boss_${i}`,l=r?.boss&&t?.[r.boss]?.name||a.bossName,u=[],g=r?.midBosses,b=Bl[i]??["첫 소두목","둘째 소두목"];return Array.isArray(g)&&g.length>0?g.forEach((x,f)=>{const m=t?.[x.enemy]?.name||b[f]||`소두목 ${f+1}`;u.push({atSec:Math.max(1,Math.round(x.at)),enemyId:x.enemy,name:m,kind:"midboss",ordinal:f+1})}):(u.push({atSec:180,enemyId:`miniboss_${i}_a`,name:t?.[`miniboss_${i}_a`]?.name||b[0],kind:"midboss",ordinal:1}),u.push({atSec:390,enemyId:`miniboss_${i}_b`,name:t?.[`miniboss_${i}_b`]?.name||b[1],kind:"midboss",ordinal:2})),u.push({atSec:Math.max(1,Math.round(n)),enemyId:c,name:l,kind:"boss",ordinal:0}),u.sort((x,f)=>x.atSec-f.atSec),u}function zl(i){const e=Math.max(1,Math.round(i)),t=Math.floor(e/60),a=e%60;return t<=0?`${a}초`:a===0?`${t}분`:`${t}분 ${a}초`}function ht(i){const e=[];for(const t of Il){const a=ae[t],r=i?.[t];e.push({...a,...r??{},id:t,stats:r?.stats?{...r.stats}:{...a.stats},unlock:r?.unlock??a.unlock})}return e}function Os(i){return we.map(e=>{const t=i?.[e.id];return t?{...e,name:t.name||e.name,durationSec:t.duration||e.durationSec,playableInCurrentBuild:!0}:e})}function kt(i){const e=we.find(t=>t.id===i);return e?`${e.order}장 ${e.name}`:i}const Ri=new Map;function Pl(i,e="hero"){const t=e==="avatar"?"_face":"";return`./assets/portraits/${encodeURIComponent(i)}${t}.webp`}function Ce(i,e,t,a,r,s=!1){const n=Pl(i,a),c=Ri.get(n);let l="u1-portrait-avatar";a==="fullbleed"?l="u1-portrait-fullbleed":a==="hero"&&(l="u1-portrait-hero-box"),s&&(l+=" locked");const u=c==="missing"?"":`<img class="u1-portrait-img ${c==="loaded"?"loaded":""}" data-portrait-src="${o(n)}" alt="${o(r)}" decoding="async" />`;return`
    <div class="${l}" style="--p-color:${o(e)}">
      <div class="u1-portrait-fallback">${Qr(i,e,t)}</div>
      ${u}
    </div>
  `}function lt(i){i.querySelectorAll("img[data-portrait-src]").forEach(t=>{const a=t.dataset.portraitSrc;if(!a)return;const r=Ri.get(a);if(r==="missing"){t.remove();return}if(r==="loaded"){t.src=a,t.classList.add("loaded"),t.parentElement?.classList.add("has-photo");return}const s=()=>{Ri.set(a,"loaded"),t.isConnected&&(t.classList.add("loaded"),t.parentElement?.classList.add("has-photo"))};t.onload=s,t.onerror=()=>{Ri.set(a,"missing"),t.isConnected&&t.remove()},t.src=a,t.complete&&t.naturalWidth>0&&s()})}const Dl="어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.",Nl=["ui.loading.quote1","ui.guide.dash","ui.guide.move.pc","ui.guide.autoAttack","ui.guide.ultimate","ui.guide.levelUp","ui.guide.evolution","ui.guide.telegraph","ui.guide.qiCharge","ui.guide.postDash","ui.guide.event.beacon","ui.guide.event.ally","ui.guide.event.plaque","ui.guide.event.ward"],Go=["빠르게 쓸어넘겨 경공으로 회피하고, 절초가 차면 E 키로 펼치세요.","스킬을 6성까지 올리고 오의 재료를 갖춘 뒤 비급 상자를 열면 오의로 각성합니다.","잠시 멈춰 서면 기운이 모여 다음 공격이 한층 강해집니다.","경공 회피 직후 이어지는 첫 타격에 강한 일격이 실립니다.","혼자 출전하면 내 문파 스킬만 나와 전부 1.5배로 강하게 나갑니다.","다른 문파와 함께 출전하면 그 문파 스킬도 나오고 3분마다 함께 공격합니다.","화산파는 빠른 쾌검과 출혈 매화 폭발로 몰려드는 적을 베어 넘깁니다.","소림사는 묵직한 봉술과 금종조 방어로 버티기에 능합니다.","바닥에 붉은 예고선이 뜨면 곧 강한 공격이 떨어집니다. 경공으로 피하세요.","봉화대·사형제·현판·결계석 사건을 지켜 내면 은자와 비급 상자를 얻습니다."];function js(i){const e=new Set,t=[],a=i("ui.loading.quote1"),r=a&&a!=="ui.loading.quote1"?a:Dl;e.add(r),t.push(r);for(const s of Nl){let n=i(s);s==="ui.guide.dash"&&n.includes("경공 단추로")&&(n=Go[0]),n&&n!==s&&!e.has(n)&&(e.add(n),t.push(n))}for(const s of Go)e.has(s)||(e.add(s),t.push(s));return t}function Ko(i,e){return i>=100?"혈월의 밤이 열린다":e&&i>8&&i<98?e:i<28?"문파를 깨우는 중…":i<58?"강호를 그리는 중…":i<86?"산문과 비급을 불러오는 중…":"혈월 아래 결전을 준비하는 중…"}function ql(){try{const i=new URLSearchParams(window.location.search);if(i.get("splash")==="1"||i.get("splash")==="true")return!0;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen"];for(const t of e)if(i.has(t))return!1;return!0}catch{return!0}}function Hl(i,e,t=!1){const a=document.getElementById("boot-loader");if(!ql())return a&&(a.classList.add("boot-hidden"),a.remove()),{setReduceMotion(){},setExternalProgress(){},showError(){},dismiss(){},destroy(){}};let r=!1,s=null,n=!1;try{const Q=new URLSearchParams(window.location.search);r=Q.get("splash")==="1"||Q.get("splash")==="true";const de=Q.get("splashPct");if(r&&de!==null&&de!==""){const O=Number(de);Number.isFinite(O)&&(s=Math.max(0,Math.min(100,O)))}n=Q.get("loaderError")==="1"}catch{}const c=a??document.createElement("div");a||(c.id="boot-loader",c.setAttribute("role","status"),c.setAttribute("aria-live","polite"),c.innerHTML=`
      <div class="boot-bg-art" aria-hidden="true"></div>
      <div class="boot-bg-vignette" aria-hidden="true"></div>
      <div class="boot-top-spacer">구파일방 · 무협 생존 액션</div>
      <div class="boot-center">
        <div class="boot-emblem" aria-hidden="true">
          <img src="./assets/pwa/icon-192.png" alt="" decoding="async" />
        </div>
        <div class="boot-seal">혈월의 밤</div>
        <div class="boot-title">구파일방</div>
        <div class="boot-sub">어둠이 가장 짙은 혈월 아래,<br/>진짜 고수들의 밤이 시작된다.</div>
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
    `,document.body.appendChild(c)),c.classList.remove("boot-hidden"),c.classList.toggle("reduce-motion",t);const l=c.querySelector("#boot-fill"),u=c.querySelector("#boot-pct"),g=c.querySelector("#boot-stage"),b=c.querySelector("#boot-slow"),x=c.querySelector("#boot-retry"),f=c.querySelector("#boot-tip"),m=js(e);let v=0;f&&m[v]&&(f.textContent=m[v]);let w=!1,h=!1,I=!1,y=s!==null?s:12,B=s!==null?s:22,q=Ko(y),M=null,$=null,L=null,C=null,k=null,P=null;const D=window,T=D.__GUPA_BOOT_START_MS__??Date.now();typeof D.__GUPA_BOOT_SLOW_TIMER__=="number"&&(window.clearTimeout(D.__GUPA_BOOT_SLOW_TIMER__),D.__GUPA_BOOT_SLOW_TIMER__=void 0);const F=()=>{const Q=Math.max(0,Math.min(100,y)),de=Math.round(Q);l&&(l.style.width=`${Q.toFixed(1)}%`),u&&(u.textContent=`${de}%`),g&&!h&&(g.textContent=Ko(de,q))},_=Q=>{h=!0,g&&(g.textContent=Q||"불러오기에 실패했습니다. 통신 상태를 확인해 주세요."),b&&b.classList.remove("visible"),x&&x.classList.add("visible")},S=()=>{w||h||(w=!0,B=100,y=100,q="혈월의 밤이 열린다",F(),M!==null&&(window.cancelAnimationFrame(M),M=null),C!==null&&(window.clearTimeout(C),C=null),k!==null&&(window.clearInterval(k),k=null),$=window.setTimeout(()=>{c.classList.add("boot-fade-out"),L=window.setTimeout(()=>{c.remove()},310)},180))},E=()=>{if(w||h)return;if(s!==null){y=s,F();return}const Q=I?100:Math.min(96,Math.max(B,y+.08)),de=Q-y;if(Math.abs(de)>.05?y+=de*(I?.24:.12):y=Q,F(),I&&y>=99.4&&!r){S();return}M=window.requestAnimationFrame(E)},U=Math.max(50,8e3-(Date.now()-T));C=window.setTimeout(()=>{!w&&!h&&b&&b.classList.add("visible")},U),m.length>1&&f&&(k=window.setInterval(()=>{w||!f.isConnected||(f.classList.add("swapping"),window.setTimeout(()=>{v=(v+1)%m.length,f.textContent=m[v],f.classList.remove("swapping")},210))},3200));const H=Q=>{if(w||s!==null)return;if(Q.failed){_();return}const de=20+Q.ratio*75;B=Math.max(B,de),q=Q.label};H(dl());const V=cl(H),J=Et(()=>{h||(I=!0,s===null&&(B=100,r||(P=window.setTimeout(S,260))))}),Z=Q=>{if(w||s!==null)return;const de=Q.detail;if(de){if(de.error){_(de.error);return}typeof de.ratio=="number"&&Number.isFinite(de.ratio)&&(B=Math.max(B,Math.max(0,Math.min(100,de.ratio*100)))),de.stage&&(q=de.stage)}};return window.addEventListener("gupa:load-progress",Z),x?.addEventListener("click",Q=>{Q.stopPropagation(),h=!1,x.classList.remove("visible"),b&&b.classList.remove("visible"),B=20,y=15,q="다시 불러오는 중…",F(),ul(),M=window.requestAnimationFrame(E)}),F(),n?_():M=window.requestAnimationFrame(E),{setReduceMotion(Q){c.classList.toggle("reduce-motion",Q)},setExternalProgress(Q,de){w||s!==null||(B=Math.max(B,Math.max(0,Math.min(100,Q*100))),de&&(q=de))},showError(Q){_(Q)},dismiss(){S()},destroy(){w=!0,V(),J(),window.removeEventListener("gupa:load-progress",Z),M!==null&&window.cancelAnimationFrame(M),$!==null&&window.clearTimeout($),L!==null&&window.clearTimeout(L),C!==null&&window.clearTimeout(C),k!==null&&window.clearInterval(k),P!==null&&window.clearTimeout(P),c.remove()}}}class _l{el;t;active=!1;displayedPct=0;targetPct=0;shownAt=0;readyPending=!1;rafId=null;slowTimer=null;fadeTimer=null;maxSafetyTimer=null;fillEl=null;pctEl=null;stageEl=null;slowEl=null;retryBtn=null;constructor(e){this.t=e,this.el=document.createElement("div"),this.el.className="u1-chap-loader",this.el.style.display="none",this.el.setAttribute("role","status"),this.el.setAttribute("aria-live","polite")}isActive(){return this.active}show(e){this.clearTimers(),this.active=!0,this.readyPending=!1,this.displayedPct=10,this.targetPct=42,this.shownAt=Date.now();const t=we.find(x=>x.id===e.stageId)??we[0],a=e.data.characters[e.characterId]??ae[e.characterId]??ae.huashan,r=e.companionId?e.data.characters[e.companionId]??ae[e.companionId]??null:null,s=this.t(`ui.stageSelect.diff.${e.difficultyId}`),n=me(`${e.stageId}_1`)??me(`${e.stageId}_thumb`),c=js(this.t),l=c[Math.floor(Date.now()/1e3)%c.length]??c[0],u=Ce(e.characterId,a.color,a.secondaryColor,"avatar",a.name),g=r&&e.companionId?`<div class="u1-chap-ally-chip" style="--ally-color:${o(r.color)}">
           <span class="u1-chap-ally-avatar">${Ce(e.companionId,r.color,r.secondaryColor,"avatar",r.name)}</span>
           <span>함께 출전 · ${o(r.sect)} ${o(r.name)}</span>
         </div>`:'<div class="u1-chap-ally-chip solo"><span>혼자 출전</span></div>';this.el.innerHTML=`
      <div class="u1-chap-loader-bg"${n?` style="background-image:url('${o(n)}')"`:""} aria-hidden="true"></div>
      <div class="u1-chap-loader-vignette" aria-hidden="true"></div>
      <div class="u1-chap-loader-center">
        <div class="u1-chap-portrait-ring" style="--sect-color:${o(a.color)}">
          ${u}
        </div>
        <div class="u1-chap-order-pill">제 ${t.order} 장 · ${o(s)}</div>
        <div class="u1-chap-title">${o(t.name)}</div>
        <div class="u1-chap-sect-sub">${o(a.sect)} ${o(a.name)}</div>
        ${g}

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
        <span class="boot-tip-text">${o(l)}</span>
      </div>
    `,lt(this.el),this.fillEl=this.el.querySelector('[data-ref="fill"]'),this.pctEl=this.el.querySelector('[data-ref="pct"]'),this.stageEl=this.el.querySelector('[data-ref="stage"]'),this.slowEl=this.el.querySelector('[data-ref="slow"]'),this.retryBtn=this.el.querySelector('[data-ref="retry"]'),this.retryBtn?.addEventListener("click",()=>{e.onRetry?e.onRetry():window.location.reload()}),this.el.classList.remove("visible","leaving"),this.el.style.display="flex",window.requestAnimationFrame(()=>{this.active&&this.el.classList.add("visible")}),this.slowTimer=window.setTimeout(()=>{this.active&&this.slowEl&&this.slowEl.classList.add("visible")},8e3),this.maxSafetyTimer=window.setTimeout(()=>{this.active&&this.markReady()},12e3);const b=()=>{if(!this.active)return;const f=(this.readyPending?100:Math.min(92,Math.max(this.targetPct,this.displayedPct+.45)))-this.displayedPct;this.displayedPct+=Math.abs(f)>.1?f*(this.readyPending?.28:.14):f;const m=Math.max(0,Math.min(100,Math.round(this.displayedPct)));if(this.fillEl&&(this.fillEl.style.width=`${this.displayedPct.toFixed(1)}%`),this.pctEl&&(this.pctEl.textContent=`${m}%`),this.stageEl&&(m>=100?this.stageEl.textContent="출진 준비 완료":m>=65?this.stageEl.textContent="강호와 적 무리를 배치하는 중…":this.stageEl.textContent="전장으로 향하는 중…"),this.readyPending&&this.displayedPct>=99.2&&Date.now()-this.shownAt>=320){this.fadeOutAndHide();return}this.rafId=window.requestAnimationFrame(b)};this.rafId=window.requestAnimationFrame(b)}markReady(){!this.active||this.readyPending||(this.readyPending=!0,this.targetPct=100)}showError(e){this.active&&(this.stageEl&&(this.stageEl.textContent=e||"전장을 불러오지 못했습니다."),this.slowEl&&this.slowEl.classList.remove("visible"),this.retryBtn&&this.retryBtn.classList.add("visible"))}hideImmediate(){this.clearTimers(),this.active=!1,this.readyPending=!1,this.el.classList.remove("visible","leaving"),this.el.style.display="none",this.el.innerHTML=""}fadeOutAndHide(){this.clearTimers(),this.active=!1,this.fillEl&&(this.fillEl.style.width="100%"),this.pctEl&&(this.pctEl.textContent="100%"),this.stageEl&&(this.stageEl.textContent="출진 준비 완료"),this.el.classList.remove("visible"),this.el.classList.add("leaving"),this.fadeTimer=window.setTimeout(()=>{this.el.style.display="none",this.el.classList.remove("leaving"),this.el.innerHTML=""},310)}clearTimers(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null),this.slowTimer!==null&&(window.clearTimeout(this.slowTimer),this.slowTimer=null),this.fadeTimer!==null&&(window.clearTimeout(this.fadeTimer),this.fadeTimer=null),this.maxSafetyTimer!==null&&(window.clearTimeout(this.maxSafetyTimer),this.maxSafetyTimer=null)}destroy(){this.hideImmediate(),this.el.remove()}}function Ka(i,e){const t=i?.features??null;return{elixir:typeof e?.elixir=="boolean"?e.elixir:t?.elixir===!0,seclusion:typeof e?.seclusion=="boolean"?e.seclusion:t?.seclusion===!0,hub:typeof e?.hub=="boolean"?e.hub:t?.hub===!0,tournament:typeof e?.tournament=="boolean"?e.tournament:t?.tournament===!0}}function Ol(i,e,t,a){if(a)return a;const r=e[i];if(r?.owner)return r.owner;if(r?.sect)return r.sect;const s=t&&Object.keys(t).length>0?t:ae;for(const[n,c]of Object.entries(s))if(c.startSkill===i||c.sectSkill===i||c.ultimate===i||e[c.startSkill]?.evolve?.into===i)return n;for(const[n,c]of Object.entries(ae))if(c.startSkill===i||c.sectSkill===i||c.ultimate===i)return n;return""}function Ua(i,e,t,a,r,s){const n=Ol(i,t,a,r),c=!!n,l=typeof s=="boolean"?s:!!(n&&e&&n===e),u=t[i];let g=50;typeof u?.ownSectBonus=="number"&&Number.isFinite(u.ownSectBonus)?g=u.ownSectBonus<=4?Math.round(u.ownSectBonus*100):Math.round(u.ownSectBonus):typeof u?.ownSectMult=="number"&&Number.isFinite(u.ownSectMult)&&u.ownSectMult>1&&(g=Math.round((u.ownSectMult-1)*100));const b=n&&a?.[n]||n&&ae[n]||null;return{isOwnSect:l,isSectOwned:c,ownerId:n,ownerSectName:b?.sect??n,ownerColor:b?.color??"#f5c66c",basePowerPct:l?100+g:100,ownBonusPct:l?g:0}}function Fi(i,e,t){const a=Ua(e,i,t.skills,t.characters);return{totalPct:a.basePowerPct,bonusPct:a.ownBonusPct}}function mt(i,e){const t=(e?.[i]?.sect??ae[i]?.sect??i??"").trim();return t?t.length>=3&&(t.endsWith("파")||t.endsWith("사"))?t.slice(0,-1):t:"내 문파"}function Je(i){const e=Number.isFinite(i)&&i>0?i:100,t=Math.round(e)/100;return Number(t.toFixed(2)).toString()}const jl={plumSword:{bg1:"#e58aa5",bg2:"#6e2340",kind:"weapon",glyph:'<path d="M5 19L18 6M14 5l5 1-1 5M7 14l3 3"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17.5" cy="15.5" r="1.6" fill="#ffd9e6" stroke="none"/>'},arhatStaff:{bg1:"#e09a42",bg2:"#6b3810",kind:"weapon",glyph:'<path d="M5 19L19 5"/><circle cx="12" cy="12" r="8" stroke-dasharray="10 4"/><circle cx="17.5" cy="6.5" r="2" fill="#fff"/>'},drunkStaff:{bg1:"#7ab356",bg2:"#2d4f1d",kind:"weapon",glyph:'<path d="M4 19L13 5"/><path d="M16 9a2.5 2.5 0 0 1 2 4.2 3.2 3.2 0 1 1-4.2 0A2.5 2.5 0 0 1 16 9Z" fill="rgba(255,255,255,0.22)"/>'},taijiSword:{bg1:"#5982ba",bg2:"#1b2f52",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a3.75 3.75 0 0 1 0 7.5 3.75 3.75 0 0 0 0 7.5"/><circle cx="12" cy="8.2" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="15.8" r="1.2" fill="#1b2f52" stroke="#fff"/>'},goldenNeedle:{bg1:"#c59be8",bg2:"#4d2775",kind:"weapon",glyph:'<path d="M4 18L11 11L9 7L20 5"/><path d="M6 20l4-4M14 14l6-6"/><circle cx="19" cy="6" r="1.5" fill="#ffe899" stroke="none"/>'},swordArray:{bg1:"#2fa89c",bg2:"#0f4742",kind:"weapon",glyph:'<ellipse cx="12" cy="18" rx="8" ry="2.8"/><path d="M9 4v13M15 5v12M7 8h4M13 9h4"/>'},azureWindBlade:{bg1:"#4fd1a5",bg2:"#125943",kind:"weapon",glyph:'<path d="M5 15c2-7 10-10 15-7-4 2-6 6-5 11-4-1-8-2-10-4Z" fill="rgba(255,255,255,0.22)"/><path d="M4 9c3-3 8-4 12-3"/>'},sunPiercer:{bg1:"#e8703c",bg2:"#6e230d",kind:"weapon",glyph:'<circle cx="12" cy="12" r="5" fill="rgba(255,255,255,0.18)"/><path d="M3 12h18M17 8l4 4-4 4"/>'},heartBreakerFist:{bg1:"#bd3333",bg2:"#4d0e12",kind:"weapon",glyph:'<path d="M7 13V8a1.5 1.5 0 0 1 3 0v2M10 10V7a1.5 1.5 0 0 1 3 0v3M13 10V8a1.5 1.5 0 0 1 3 0v5c0 4-2.5 6-5.5 6S6 17 6 13Z" fill="rgba(255,255,255,0.2)"/><path d="M17 5l3-1M18 10l3 1"/>'},lightningSlash:{bg1:"#4dbef0",bg2:"#104970",kind:"weapon",glyph:'<path d="M15 3L6 13h5l-2 8 9-10h-5l2-8Z" fill="rgba(255,255,255,0.24)"/>'},fallingPetals:{bg1:"#f082a8",bg2:"#7a1f45",kind:"sect",glyph:'<circle cx="12" cy="7" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="16.8" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="15" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="9" cy="16.2" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="7.2" cy="10.5" r="2.6" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="12" r="1.8" fill="#fff" stroke="none"/>'},goldenBell:{bg1:"#e6a53e",bg2:"#70410b",kind:"sect",glyph:'<path d="M7 16c0-5 2-9 5-9s5 4 5 9H7Z" fill="rgba(255,255,255,0.24)"/><path d="M5 16h14M10 19h4M12 5v2"/>'},begging:{bg1:"#72b851",bg2:"#274d18",kind:"sect",glyph:'<path d="M7 11c-2 2-2 8 5 8s7-6 5-8l-2-3H9l-2 3Z" fill="rgba(255,255,255,0.22)"/><path d="M9 6l3 2 3-2"/><circle cx="12" cy="14" r="2"/>'},yinYangField:{bg1:"#5b88c9",bg2:"#1a2e52",kind:"sect",glyph:'<ellipse cx="12" cy="14" rx="8.5" ry="5"/><path d="M12 9c2 1.8-2 8.2 0 10M8 5l2 3M16 5l-2 3"/>'},buddhaLight:{bg1:"#c799f0",bg2:"#4f247a",kind:"sect",glyph:'<path d="M12 5c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10Z" fill="rgba(255,255,255,0.28)"/><path d="M12 15c3-2 7-2 8 1-3 2-6 2-8 1-2 1-5 1-8-1 1-3 5-3 8-1Z" fill="rgba(255,255,255,0.18)"/>'},arrayEye:{bg1:"#2db5a7",bg2:"#0c4743",kind:"sect",glyph:'<path d="M3 12c2.5-4.2 5.8-6 9-6s6.5 1.8 9 6c-2.5 4.2-5.8 6-9 6s-6.5-1.8-9-6Z"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},whirlwind:{bg1:"#44cf9e",bg2:"#10543e",kind:"sect",glyph:'<path d="M4 7h15M6 11h12M8 15h8M10 19h4"/>'},weakpointSight:{bg1:"#e36934",bg2:"#6b200a",kind:"sect",glyph:'<circle cx="12" cy="12" r="7"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="2" fill="#fff" stroke="none"/>'},reverseBlood:{bg1:"#b82828",bg2:"#47090d",kind:"sect",glyph:'<path d="M12 19.5s-7-4.4-7-9.3A4.1 4.1 0 0 1 12 7.5a4.1 4.1 0 0 1 7 2.7c0 4.9-7 9.3-7 9.3Z" fill="rgba(255,255,255,0.22)"/><path d="M8 12h2l1.5-2.5L13 14l1.5-2H16"/>'},cloudDragonStep:{bg1:"#54c2f2",bg2:"#13476b",kind:"sect",glyph:'<path d="M5 17c3 0 4-3 7-3h7l-2 4H6"/><path d="M7 10l4-4 2 2 5-3"/>'},flyingDagger:{bg1:"#6fa6eb",bg2:"#1f3b6e",kind:"weapon",glyph:'<path d="M4 20l5-5M9 15l10-10-4 10-6 0Z" fill="rgba(255,255,255,0.28)"/>'},palmWind:{bg1:"#50b8f0",bg2:"#16446e",kind:"weapon",glyph:'<path d="M6 14v-5M9 13V7M12 13V7M15 14V9"/><path d="M6 14c0 3 2.5 5 5.5 5s5-2 5.5-5"/><path d="M18 8c1.6 2 1.6 6 0 8"/>'},guardAura:{bg1:"#49c79b",bg2:"#124d3b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="8" stroke-dasharray="8 3"/><circle cx="12" cy="12" r="4.5" fill="rgba(255,255,255,0.22)"/>'},swordOrbit:{bg1:"#5ec9f2",bg2:"#16456b",kind:"weapon",glyph:'<circle cx="12" cy="12" r="7" stroke-dasharray="5 3"/><path d="M12 3v5M19 15l-4-2M5 15l4-2"/>'},thunderTalisman:{bg1:"#e6c235",bg2:"#63490b",kind:"weapon",glyph:'<rect x="7" y="4" width="10" height="16" rx="2" fill="rgba(255,255,255,0.16)"/><path d="M13 7l-3 5h3l-2 5"/>'},fireBomb:{bg1:"#f26538",bg2:"#6e1c0a",kind:"weapon",glyph:'<circle cx="11" cy="14" r="5.5" fill="rgba(255,255,255,0.24)"/><path d="M14.5 9.5c1-2.5 3-3.5 4.5-3.5"/><circle cx="19" cy="6" r="1.4" fill="#ffe680" stroke="none"/>'},chainDart:{bg1:"#8598b8",bg2:"#29354d",kind:"weapon",glyph:'<path d="M5 18c3-1 5-3 6-6s3-5 6-6"/><path d="M15 5l5 1-3 4-2-5Z" fill="#fff"/><circle cx="6" cy="18" r="2"/>'},frostPalm:{bg1:"#47ccf0",bg2:"#114a6b",kind:"weapon",glyph:'<path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11"/><circle cx="12" cy="12" r="2.2" fill="#fff"/>'},poisonMist:{bg1:"#65c445",bg2:"#1f4f14",kind:"weapon",glyph:'<path d="M7 17h10a3.5 3.5 0 0 0 .5-6.9A4.8 4.8 0 0 0 8.2 9 3.6 3.6 0 0 0 7 17Z" fill="rgba(255,255,255,0.22)"/><circle cx="10.5" cy="13" r="1" fill="#fff" stroke="none"/><circle cx="13.5" cy="13" r="1" fill="#fff" stroke="none"/>'},lionRoar:{bg1:"#e8b941",bg2:"#6b450c",kind:"weapon",glyph:'<circle cx="9" cy="12" r="4" fill="rgba(255,255,255,0.24)"/><path d="M15 8.5c2 2 2 5 0 7M18 6c3 3.5 3 8.5 0 12"/>'},fistGale:{bg1:"#f09446",bg2:"#6e320c",kind:"weapon",glyph:'<rect x="4" y="8" width="9" height="8" rx="3" fill="rgba(255,255,255,0.24)"/><path d="M14 9h6M14 12h7M14 15h5"/>'},afterimage:{bg1:"#9b74e8",bg2:"#371d6e",kind:"weapon",glyph:'<circle cx="8" cy="8" r="2.2" opacity="0.55"/><path d="M5 18c0-3 2-5 4-5" opacity="0.55"/><circle cx="14" cy="8" r="2.4" fill="rgba(255,255,255,0.3)"/><path d="M10 19c0-3.5 2.5-5.5 5-5.5s4 2 4 5.5"/>'},innerPower:{bg1:"#d95773",bg2:"#5c172b",kind:"passive",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><circle cx="12" cy="12" r="8" stroke-dasharray="4 3"/>'},lightStep:{bg1:"#42c4b4",bg2:"#104a46",kind:"passive",glyph:'<path d="M19 5C12 6 7 11 5 19c5-2 10-5 14-14Z" fill="rgba(255,255,255,0.26)"/><path d="M5 19l8-8"/>'},ironShirt:{bg1:"#7d98bd",bg2:"#24354f",kind:"passive",glyph:'<path d="M12 4l7 3v5c0 4.5-3 7.2-7 8.5C8 19.2 5 16.5 5 12V7l7-3Z" fill="rgba(255,255,255,0.22)"/><path d="M12 7v10"/>'},meditation:{bg1:"#3ec77e",bg2:"#0f4d2e",kind:"passive",glyph:'<circle cx="12" cy="7" r="2.2" fill="#fff"/><path d="M6 18c2-2 4-3 6-3s4 1 6 3M8 14c1-2 2.5-3 4-3s3 1 4 3"/>'},absorb:{bg1:"#8e63e8",bg2:"#33196b",kind:"passive",glyph:'<path d="M12 12m-7 0a7 7 0 1 0 14 0a5 5 0 1 0-10 0a3 3 0 1 0 6 0"/>'},swiftBlade:{bg1:"#4fa8f0",bg2:"#153d6e",kind:"passive",glyph:'<path d="M5 18L17 6M7 10L15 18M4 7h5M15 17h5"/>'},heavyBlade:{bg1:"#de8c3e",bg2:"#63340c",kind:"passive",glyph:'<path d="M12 4v16M5 12h14M8 7l4-3 4 3M8 17l4 3 4-3"/>'},chain:{bg1:"#e6ae3c",bg2:"#63430c",kind:"passive",glyph:'<path d="M4 12h16M13 6l6 6-6 6M9 7l5 5-5 5"/>'},longevity:{bg1:"#38bd80",bg2:"#0e4a31",kind:"passive",glyph:'<path d="M8 5h8M8 19h8M9 5c0 4 3 5 3 7s-3 3-3 7M15 5c0 4-3 5-3 7s3 3 3 7"/>'},fate:{bg1:"#b882f0",bg2:"#461e73",kind:"passive",glyph:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z" fill="rgba(255,255,255,0.28)"/>'},plum24:{bg1:"#ff6fa5",bg2:"#7a1743",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" stroke-dasharray="4 2"/><path d="M5 19L19 5M5 5l14 14"/><circle cx="12" cy="12" r="2.8" fill="#fff"/>'},dharma18:{bg1:"#ffc642",bg2:"#7a3f06",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M6 18L18 6"/>'},drunk8:{bg1:"#ff8a33",bg2:"#6b2508",kind:"evolution",glyph:'<path d="M12 4c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9Z" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="14" r="2.2" fill="#ffe880" stroke="none"/>'},taijiComet:{bg1:"#69a6ff",bg2:"#1a366b",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 7a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 0 0 5"/><path d="M12 2v3M21 12h-3M12 22v-3M3 12h3M18.5 5.5l-2 2M5.5 18.5l2-2"/>'},thousandNeedles:{bg1:"#d99eff",bg2:"#551e85",kind:"evolution",glyph:'<path d="M12 19L5 6M12 19L9 4M12 19l3-15M12 19l7-13M12 19l8-7M12 19L4 12"/>'},bigDipperArray:{bg1:"#3ae3d2",bg2:"#0b4f4d",kind:"evolution",glyph:'<path d="M4 10l4-2 4 2 3 4 4-1 1 4-4 1-1-4"/><circle cx="4" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="8" cy="8" r="1.2" fill="#fff" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="#fff" stroke="none"/><circle cx="15" cy="14" r="1.2" fill="#fff" stroke="none"/><circle cx="19" cy="13" r="1.2" fill="#fff" stroke="none"/><circle cx="20" cy="17" r="1.2" fill="#fff" stroke="none"/>'},greatTyphoon:{bg1:"#42f0be",bg2:"#0d5945",kind:"evolution",glyph:'<path d="M12 4c5 0 8 3 8 7s-4 7-9 7c-4 0-7-2.5-7-6 0-3 2.5-5 6-5 2.5 0 4.5 1.5 4.5 3.5"/>'},nineSunsPierce:{bg1:"#ff7e38",bg2:"#731e08",kind:"evolution",glyph:'<circle cx="12" cy="12" r="4.5" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},sevenInjuriesShatter:{bg1:"#ff3b3b",bg2:"#5e0a0e",kind:"evolution",glyph:'<path d="M12 3l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2 2-5Z" fill="rgba(255,255,255,0.24)"/>'},thunderDragon:{bg1:"#5cd8ff",bg2:"#0e4975",kind:"evolution",glyph:'<path d="M4 16l5-6 3 3 7-8-2 7 3 2-7 6-2-4-7 0Z" fill="rgba(255,255,255,0.26)"/>'},thousandDaggers:{bg1:"#a8ccf5",bg2:"#244573",kind:"evolution",glyph:'<path d="M12 19L5 5M12 19L12 3M12 19l7-14M12 19l9-8M12 19L3 11"/>'},thunderPalm:{bg1:"#4db8ff",bg2:"#113f73",kind:"evolution",glyph:'<circle cx="12" cy="12" r="7.5" fill="rgba(255,255,255,0.16)"/><path d="M13 5l-4 7h4l-2 7 5-8h-4l1-6Z" fill="#fff"/>'},diamondBody:{bg1:"#ffda59",bg2:"#754b08",kind:"evolution",glyph:'<path d="M12 3l8 6-8 12L4 9l8-6Z" fill="rgba(255,255,255,0.28)"/><path d="M4 9h16M12 3v18"/>'},flyingSwordTenK:{bg1:"#54e8ff",bg2:"#114d6e",kind:"evolution",glyph:'<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19"/>'},nineHeavenThunder:{bg1:"#ffe647",bg2:"#6e5008",kind:"evolution",glyph:'<path d="M9 3L5 12h4l-2 9M17 4l-4 8h4l-2 8"/>'},karmaFire:{bg1:"#ff4921",bg2:"#691206",kind:"evolution",glyph:'<path d="M12 3c4 4 7 7 7 11a7 7 0 0 1-14 0c0-4 3-7 7-11Z" fill="rgba(255,255,255,0.22)"/><path d="M12 9c2 2 3 4 3 6a3 3 0 0 1-6 0c0-2 1-4 3-6Z" fill="#fff"/>'},skyNet:{bg1:"#a6c0e8",bg2:"#233859",kind:"evolution",glyph:'<path d="M4 4l16 16M20 4L4 20M12 3v18M3 12h18"/><circle cx="12" cy="12" r="6" fill="none"/>'},glacierPalm:{bg1:"#70eeff",bg2:"#0f4c6e",kind:"evolution",glyph:'<path d="M12 3l3 6 6-1-4 5 3 6-6-2-2 4-2-4-6 2 3-6-4-5 6 1 3-6Z" fill="rgba(255,255,255,0.26)"/>'},miasmaCloud:{bg1:"#4fd936",bg2:"#174f0e",kind:"evolution",glyph:'<circle cx="9" cy="13" r="4.5" fill="rgba(255,255,255,0.24)"/><circle cx="15" cy="12" r="5" fill="rgba(255,255,255,0.24)"/><circle cx="12" cy="8.5" r="4" fill="rgba(255,255,255,0.28)"/><path d="M9 17v3M15 17v2"/>'},heavenDragonRoar:{bg1:"#ffe059",bg2:"#704908",kind:"evolution",glyph:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="5 2"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2" fill="#fff"/>'},hundredStepFist:{bg1:"#ff8526",bg2:"#6e2806",kind:"evolution",glyph:'<path d="M3 7h15l-3-3M3 12h18l-3-3M3 17h15l-3 3"/>'},splitShadow:{bg1:"#c48cff",bg2:"#421975",kind:"evolution",glyph:'<path d="M12 3v18M4 12h16M6 6l12 12M18 6L6 18"/><circle cx="12" cy="12" r="3" fill="#fff"/>'},petalStorm:{bg1:"#ff6ba8",bg2:"#6b0f37",kind:"ultimate",glyph:'<path d="M4 18c5-2 11-8 16-14"/><circle cx="8" cy="7" r="2.2" fill="#fff" stroke="none"/><circle cx="17" cy="15" r="2.2" fill="#fff" stroke="none"/><circle cx="14" cy="7" r="1.6" fill="#ffd6e8" stroke="none"/><circle cx="7" cy="14" r="1.6" fill="#ffd6e8" stroke="none"/>'},goldenPalm:{bg1:"#ffcc33",bg2:"#6e3a06",kind:"ultimate",glyph:'<path d="M8 12V6M11 11V4.5M14 11V5.5M17 13V8M6 12c0 5 3 8 6.5 8s6-3 6-7.5" fill="rgba(255,255,255,0.28)"/><circle cx="12" cy="15" r="2" fill="#fff" stroke="none"/>'},dragonRoarPalm:{bg1:"#ff962e",bg2:"#5e2908",kind:"ultimate",glyph:'<path d="M4 16c3-6 7-8 12-8l4-3-1 6c-3 4-8 6-15 5Z" fill="rgba(255,255,255,0.28)"/><path d="M6 19h12"/>'},wujiVortex:{bg1:"#8abfff",bg2:"#162d5e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c4.5 2 4.5 6.5 0 8.5s-4.5 6.5 0 8.5"/><circle cx="12" cy="8" r="1.5" fill="#fff" stroke="none"/><circle cx="12" cy="16" r="1.5" fill="#fff" stroke="none"/>'},buddhaRadiance:{bg1:"#e0b5ff",bg2:"#4d1b78",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="4" fill="#fff"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},myriadSwords:{bg1:"#35ebda",bg2:"#094a48",kind:"ultimate",glyph:'<path d="M6 4v12M10 3v15M14 3v15M18 4v12M4 15l8 5 8-5"/>'},windThunderRing:{bg1:"#52f5c4",bg2:"#0c4f3e",kind:"ultimate",glyph:'<circle cx="12" cy="12" r="8"/><path d="M13 6l-4 6h4l-2 6"/>'},settingSunBeam:{bg1:"#ff6e30",bg2:"#6b1606",kind:"ultimate",glyph:'<circle cx="12" cy="8" r="4.5" fill="rgba(255,255,255,0.28)"/><path d="M4 16h16M7 19h10M12 12v8"/>'},bloodFrenzy:{bg1:"#ff2e2e",bg2:"#54060a",kind:"ultimate",glyph:'<path d="M12 3c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-6 3-8 0 2 1.5 3 2.5 2C11.5 5 11.5 4 12 3Z" fill="rgba(255,255,255,0.3)"/>'},eightDragonFlash:{bg1:"#6ee0ff",bg2:"#0d446e",kind:"ultimate",glyph:'<path d="M4 6l8 3-5 4 10 2-6 5 9-1M16 4l4 4"/>'}},Ul={bg1:"#6e8cff",bg2:"#1f2d59",kind:"weapon",glyph:'<path d="M12 4l2.4 5.6L20 12l-5.6 2.4L12 20l-2.4-5.6L4 12l5.6-2.4L12 4Z" fill="rgba(255,255,255,0.26)"/>'};function Fl(i,e=24){const t=jl[i]??Ul,a=`sg_${i.replace(/[^a-zA-Z0-9]/g,"")}_${e}`,r=t.kind==="evolution"||t.kind==="ultimate",s=t.kind==="ultimate"?"#ff8578":t.kind==="evolution"?"#ffd978":"rgba(255,255,255,0.28)";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="${a}" cx="32%" cy="24%" r="82%">
        <stop offset="0%" stop-color="${t.bg1}"/>
        <stop offset="100%" stop-color="${t.bg2}"/>
      </radialGradient>
    </defs>
    <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="6.2" fill="url(#${a})" stroke="${s}" stroke-width="${r?1.5:1}"/>
    <g stroke="#ffffff" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
      ${t.glyph}
    </g>
  </svg>`}function Pe(i,e=24){const t=so(i),a=t?`<img class="u1-skill-icon-img" data-skill-icon-src="${o(t)}" alt="" decoding="async" />`:"";return`
    <span class="u1-skill-icon-slot" data-skill-icon-id="${o(i)}" style="width:${e}px;height:${e}px">
      <span class="u1-skill-icon-svg">${Fl(i,e)}</span>
      ${a}
    </span>
  `}function Gl(i,e){let t=i.querySelector("img.u1-skill-icon-img");t||(t=document.createElement("img"),t.className="u1-skill-icon-img",t.alt="",t.decoding="async",i.appendChild(t)),t.dataset.boundSrc!==e&&(t.dataset.boundSrc=e,t.onload=()=>{t.classList.add("loaded"),i.classList.add("has-real-icon")},t.onerror=()=>{t.remove(),i.classList.remove("has-real-icon")},t.src=e)}function Kt(i){const e=()=>{if(!i.isConnected)return;i.querySelectorAll("[data-skill-icon-id]").forEach(a=>{const r=a.dataset.skillIconId;if(!r)return;const s=so(r);s&&Gl(a,s)})};e(),Et(e)}const Us="gupa_codex_reveal_all_v1";let Pa=null,dn=null;function ki(){return Pa}async function Wo(){return Pa||(dn||(dn=fetch("./data/manual.json",{cache:"no-store"}).then(i=>i.ok?i.json():{}).then(i=>(Pa=i&&typeof i=="object"?i:{},Pa)).catch(()=>(Pa={},{}))),dn)}function Vo(){try{return window.localStorage.getItem(Us)==="1"}catch{return!1}}function Kl(i){try{window.localStorage.setItem(Us,i?"1":"0")}catch{}}function Wl(i){if(!i?.base)return[];const e=i.base,t=Array.isArray(i.levels)?i.levels:[],a=u=>{const g=e[u];if(typeof g!="number"||!Number.isFinite(g))return{v1:null,vMax:null};let b=g;for(let x=1;x<t.length;x+=1){const f=t[x]?.[u];typeof f=="number"&&Number.isFinite(f)&&(b+=f)}return{v1:g,vMax:b}},r=[],s=a("damage");s.v1!==null&&s.vMax!==null&&r.push({label:"기본 피해",lv1:String(Math.round(s.v1*10)/10),lvMax:String(Math.round(s.vMax*10)/10)});const n=a("cooldown");n.v1!==null&&n.vMax!==null&&n.v1>0&&r.push({label:"재사용",lv1:`${n.v1.toFixed(2)}초`,lvMax:`${Math.max(.15,n.vMax).toFixed(2)}초`});const c=a("range").v1!==null?a("range"):a("radius");c.v1!==null&&c.vMax!==null&&r.push({label:"범위",lv1:`${c.v1.toFixed(1)}m`,lvMax:`${c.vMax.toFixed(1)}m`});const l=a("count");if(l.v1!==null&&l.vMax!==null&&r.push({label:"투사체",lv1:`${Math.round(l.v1)}발`,lvMax:`${Math.round(l.vMax)}발`}),Array.isArray(i.onHit)&&i.onHit.length>0){const u=String(i.onHit[0]?.status??""),g={bleed:"출혈 중첩",burn:"화상",slow:"감속",freeze:"빙결",poison:"중독",stun:"기절",vuln:"약화",knockback:"밀쳐내기"};u&&r.push({label:"특수 효과",lv1:g[u]??u,lvMax:g[u]??u})}return r}function Ha(i,e,t,a=34){if(!!so(i))return Pe(i,a);const s=(e||"무").slice(0,1);return`
    <span
      class="u1-manual-sect-crest-ico"
      style="width:${a}px;height:${a}px;--crest-color:${o(t)}"
      aria-hidden="true"
    >${o(s)}</span>
  `}function Fs(i,e){const t=[],a=s=>{s&&!t.includes(s)&&t.push(s)};i.sectSkill&&a(i.sectSkill);const r=`${i.id}_`;for(const[s,n]of Object.entries(e.skills)){const c=n;if(s===i.startSkill||s===i.ultimate)continue;(s.startsWith(r)||(c.owner===i.id||c.sect===i.id)&&(c.kind==="sect"||c.kind==="weapon"))&&c.kind!=="evolution"&&a(s)}return t}function Vl(i,e){const t=[];i.startSkill&&t.push(i.startSkill);for(const a of Fs(i,e))if(t.includes(a)||t.push(a),t.length>=4)break;return t.length<4&&i.ultimate&&!t.includes(i.ultimate)&&t.push(i.ultimate),t.slice(0,4)}function Yl(i){const{save:e,data:t,manual:a,subTab:r,selectedSectId:s,revealAll:n}=i,c=new Set(i.equippedSkillIds??[]),u=`
    <div class="u1-manual-top-bar">
      <div class="u1-manual-sub-tabs" role="tablist">${[["sects","문파 10종"],["shared","기본·심법·오의"],["enemies","적·보스"]].map(([g,b])=>`
        <button type="button" class="u1-codex-pill ${r===g?"active":""}" data-manual-sub="${g}">
          ${o(b)}
        </button>
      `).join("")}</div>
      <label class="u1-manual-reveal-toggle">
        <input type="checkbox" data-action="toggle-reveal-all" ${n?"checked":""} />
        <span>모두 보기</span>
      </label>
    </div>
  `;return r==="sects"?u+Ql(e,t,a,s,n,c):r==="shared"?u+Xl(e,t,a,n,c):u+Zl(e,t,a,n)}function Si(i,e,t,a,r,s,n,c,l=""){const u=s.skills[i],g=u?.name||na[i]||i,b=n.skillFlavors?.[i]||u?.desc||"",x=u?.desc||"",f=Wl(u),m=c.has(i),v=u?.maxLevel??1,w=Ua(i,t,s.skills,s.characters),h=mt(a||t,s.characters),I=Je(w.basePowerPct),B=u?.kind==="ultimate"?`${h} 스킬 ${I}배 · 발동 중 게이지 정지`:`${h} 스킬 ${I}배 · 다른 스킬 1배`,q=f.length>0?`
        <div class="u1-manual-stat-tbl">
          <div class="u1-manual-stat-hdr">
            <span>항목</span>
            <span>1성</span>
            <span>${v>1?`${v}성`:"최고"}</span>
          </div>
          ${f.map(k=>`
                <div class="u1-manual-stat-row">
                  <span>${o(k.label)}</span>
                  <span class="u1-tabular-num">${o(k.lv1)}</span>
                  <strong class="u1-tabular-num">${o(k.lvMax)}</strong>
                </div>
              `).join("")}
        </div>
      `:"",M=u?.branches,$=Array.isArray(M)&&M.length>0?`
        <div class="u1-manual-branches-box">
          <div class="u1-manual-branches-title">변초 갈래</div>
          ${M.map(k=>{const P=k.atLevel?`${k.atLevel}성`:"갈래",D=Array.isArray(k.options)?k.options:[];return`
                <div class="u1-manual-branch-tier">
                  <span class="u1-manual-branch-lv u1-tabular-num">${o(P)}</span>
                  <div class="u1-manual-branch-opts">
                    ${D.map(T=>`
                          <div class="u1-manual-branch-opt">
                            <strong>${o(T.name??T.id??"")}</strong>
                            <span>${o(T.desc??"")}</span>
                          </div>
                        `).join("")}
                  </div>
                </div>
              `}).join("")}
        </div>
      `:"",L=u?.stages,C=Array.isArray(L)&&L.length>0?`
        <div class="u1-manual-ult-stages">
          <div class="u1-manual-ult-stages-title">절초 3초식 · 모은 만큼 연격</div>
          ${L.slice(0,3).map((k,P)=>{const D=k.stage??P+1,T=k.role==="waveClear"||D===1?"role-sweep":k.role==="escape"||D===2?"role-escape":"role-finisher",F=k.role==="waveClear"||D===1?"쓸기":k.role==="escape"||D===2?"탈출":"결정타";return`
                <div class="u1-manual-ult-stage-row">
                  <div class="u1-manual-ult-stage-badges">
                    <span class="u1-manual-ult-stage-num u1-tabular-num">${D}초식</span>
                    <span class="u1-manual-ult-role ${T}">${F}</span>
                  </div>
                  <div class="u1-manual-ult-stage-body">
                    <strong>${o(k.name??`${D}초식`)}</strong>
                    <span>${o(k.desc??"")}</span>
                  </div>
                </div>
              `}).join("")}
        </div>
      `:"";return`
    <div class="u1-manual-skill-card ${m?"is-equipped":""}">
      <div class="u1-manual-skill-head">
        <div class="u1-manual-skill-ico">${Ha(u?.icon||i,a,r,36)}</div>
        <div class="u1-manual-skill-title-col">
          <div class="u1-manual-skill-name-row">
            <span class="u1-manual-kind-badge">${o(e)}</span>
            <strong class="u1-manual-skill-name">${o(g)}</strong>
            ${m?'<span class="u1-manual-eq-pill">장착 중</span>':""}
          </div>
          <div class="u1-manual-power-line u1-tabular-num">${o(B)}</div>
        </div>
      </div>
      ${b?`<p class="u1-manual-flavor">${o(b)}</p>`:""}
      ${x&&x!==b?`<p class="u1-manual-desc">${o(x)}</p>`:""}
      ${l}
      ${C}
      ${$}
      ${q}
    </div>
  `}function Ql(i,e,t,a,r,s){const n=ht(e.characters),c=Ga(),l=n.find(x=>x.id===a)??n[0],u=c||r||gt(i,l.id,l),g=n.map(x=>{const f=c||r||gt(i,x.id,x);return`
        <button
          type="button"
          class="u1-manual-sect-btn ${x.id===l.id?"active":""} ${f?"":"locked"}"
          style="--sect-c:${o(x.color)}"
          data-manual-sect="${o(x.id)}"
        >
          <span class="u1-manual-sect-av">${Ce(x.id,x.color,x.secondaryColor,"avatar",x.name,!f)}</span>
          <span class="u1-manual-sect-lbl">${o(x.sect)}</span>
        </button>
      `}).join("");let b="";if(u){const x=t.sects?.[l.id],f=Math.round(l.stats.maxHp??100),m=(l.stats.moveSpeed??3.2).toFixed(1),v=Math.round((l.stats.critChance??.1)*100),w=(l.stats.pickup??2).toFixed(1),h=Math.min(100,Math.round(f/160*100)),I=Math.min(100,Math.round((l.stats.moveSpeed??3.2)/4.2*100)),y=Math.min(100,Math.round(v/30*100)),q=`
      <div class="u1-manual-combo-grid" aria-label="연계 3타">
        ${(x?.combo3??["1타","2타","3타"]).slice(0,3).map((H,V)=>`
              <div class="u1-manual-combo-cell">
                <span class="u1-manual-combo-step u1-tabular-num">${V+1}타</span>
                <div class="u1-manual-combo-frame f${V+1}" style="--sect-c:${o(l.color)}" aria-hidden="true">
                  <span class="u1-combo-slash s${V+1}"></span>
                </div>
                <strong class="u1-manual-combo-name">${o(H)}</strong>
              </div>
            `).join("")}
      </div>
    `,M=Si(l.startSkill,"시작 무공",l.id,l.sect,l.color,e,t,s,q),L=Fs(l,e).map((H,V)=>Si(H,V===0?"문파 고유 절기":`문파 절기 ${V}`,l.id,l.sect,l.color,e,t,s)).join(""),C=e.skills[l.startSkill],k=C?.evolve?.needs,P=C?.evolve?.into;let D="";if(k&&P){const H=e.skills[k],V=e.skills[P],J=`
        <div class="u1-manual-evo-formula">
          <span class="u1-evo-chip">${Ha(C?.icon||l.startSkill,l.sect,l.color,22)} ${o(C?.name??l.startSkill)}</span>
          <em>+</em>
          <span class="u1-evo-chip">${Ha(H?.icon||k,l.sect,l.color,22)} ${o(H?.name??k)}</span>
          <em>→</em>
          <strong class="u1-evo-chip res">${Ha(V?.icon||P,l.sect,l.color,24)} ${o(V?.name??P)}</strong>
        </div>
      `;D=Si(P,"오의 각성",l.id,l.sect,l.color,e,t,s,J)}const T=Si(l.ultimate,"절초 · 3칸",l.id,l.sect,l.color,e,t,s),F=x?.burst2Name||"파천경",_=x?.burst2Flavor||"멈춰 서서 기를 끝까지 모으면 문파 고유의 파천경이 발동합니다.",S=`
      <div class="u1-manual-skill-card pacheon">
        <div class="u1-manual-skill-head">
          <div class="u1-manual-skill-ico">${Ha("qiBurst",l.sect,l.color,36)}</div>
          <div class="u1-manual-skill-title-col">
            <div class="u1-manual-skill-name-row">
              <span class="u1-manual-kind-badge pacheon">파천경 · 운기</span>
              <strong class="u1-manual-skill-name">${o(F)}</strong>
            </div>
            <div class="u1-manual-power-line">멈춰서 기 모으기 → 발경 → 파천경</div>
          </div>
        </div>
        <p class="u1-manual-flavor">${o(_)}</p>
      </div>
    `,E=mt(l.sect,e.characters),U=`
      <div class="u1-manual-skill-card companion">
        <div class="u1-manual-skill-name-row">
          <span class="u1-manual-kind-badge">함께 출전 지원</span>
          <strong class="u1-manual-skill-name">${o(l.sect)} 함께 출전 시</strong>
        </div>
        <p class="u1-manual-desc">${o(E)} 스킬이 레벨업에 섞여 나오며(1배), 3분마다 전장에 합류해 함께 공격합니다.</p>
      </div>
    `;b=`
      <div class="u1-manual-sect-hero" style="--sect-c:${o(l.color)}">
        <div class="u1-manual-hero-top">
          <div class="u1-manual-hero-av">${Ce(l.id,l.color,l.secondaryColor,"avatar",l.name)}</div>
          <div style="min-width:0">
            <div class="u1-manual-hero-title">${o(l.sect)} · ${o(l.title??"")} ${o(l.name)}</div>
            <p class="u1-manual-hero-summary">${o(x?.summary||l.playstyle||"")}</p>
          </div>
        </div>

        ${x?.traits?.length?`<ul class="u1-manual-traits">${x.traits.map(H=>`<li>${o(H)}</li>`).join("")}</ul>`:""}

        <div class="u1-manual-char-stats">
          <div class="u1-manual-cbar-row"><span>체력</span><div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" style="width:${h}%;background:${o(l.color)}"></div></div><strong class="u1-tabular-num">${f} (표준 100)</strong></div>
          <div class="u1-manual-cbar-row"><span>이동</span><div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" style="width:${I}%;background:${o(l.color)}"></div></div><strong class="u1-tabular-num">${m}m/초</strong></div>
          <div class="u1-manual-cbar-row"><span>치명타</span><div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" style="width:${y}%;background:${o(l.color)}"></div></div><strong class="u1-tabular-num">${v}%</strong></div>
          <div class="u1-manual-cbar-row"><span>흡수</span><div class="u1-stat-bar-track"><div class="u1-stat-bar-fill u1-bar-glow" style="width:${Math.min(100,Math.round(Number(w)/3*100))}%;background:${o(l.color)}"></div></div><strong class="u1-tabular-num">${w}m</strong></div>
        </div>
      </div>

      <div class="u1-manual-skill-stack">
        ${M}
        ${L}
        ${D}
        ${T}
        ${S}
        ${U}
      </div>
    `}else{const x=t.unlockTexts?.[l.id]||(l.unlock.type==="clearStage"&&l.unlock.stage?`${l.unlock.stage} 돌파 시 해금`:"잠겨 있는 문파입니다.");b=`
      <div class="u1-manual-locked-pane">
        <div class="u1-manual-locked-portrait">${Ce(l.id,l.color,l.secondaryColor,"avatar",l.name,!0)}</div>
        <div class="u1-manual-locked-title">${z("lock",15)} <span>${o(l.sect)} · ${o(l.name)}</span></div>
        <p class="u1-manual-locked-hint">${o(x)}</p>
      </div>
    `}return`
    <div class="u1-manual-sects-layout">
      <div class="u1-manual-sect-rail" role="tablist" aria-label="문파 10종">${g}</div>
      <div class="u1-manual-sect-pane">${b}</div>
    </div>
  `}function Xl(i,e,t,a,r){const s=new Set(i.discoveredSkills??[]),n=new Set(i.discoveredEvolutions??[]),c=Object.entries(e.skills).filter(([,b])=>{const x=b;return x.kind==="weapon"&&!x.owner&&!x.sect}),l=Object.entries(e.skills).filter(([,b])=>b.kind==="passive"),u=Object.entries(e.skills).filter(([,b])=>b.kind==="weapon"&&b.evolve?.needs&&b.evolve?.into).map(([b,x])=>{const f=x.evolve.needs,m=x.evolve.into,v=e.skills[f],w=e.skills[m],h=a||n.has(m)||s.has(m);return`
        <div class="u1-manual-evo-row ${h?"seen":"unseen"}">
          <span class="u1-manual-evo-cell">${Pe(x.icon||b,22)}<span>${o(x.name)}</span></span>
          <em class="u1-manual-evo-op">+</em>
          <span class="u1-manual-evo-cell">${Pe(v?.icon||f,22)}<span>${o(v?.name??f)}</span></span>
          <em class="u1-manual-evo-op">→</em>
          <strong class="u1-manual-evo-cell res">${h?`${Pe(w?.icon||m,24)}<span>${o(w?.name??m)}</span>`:"<span>???</span>"}</strong>
        </div>
      `}).join(""),g=(b,x)=>`
    <div class="u1-section-label">${o(x)} (${b.length})</div>
    <div class="u1-manual-shared-grid">
      ${b.map(([f,m])=>{const v=a||s.has(f)||r.has(f),w=r.has(f);return`
            <div class="u1-manual-shared-card ${v?"":"unseen"} ${w?"is-equipped":""}">
              <div class="u1-manual-shared-head">
                <div class="u1-equip-icon">${v?Pe(m.icon||f,26):z("lock",14)}</div>
                <div style="min-width:0">
                  <div class="u1-equip-name">${o(v?m.name:"???")}</div>
                  <div class="u1-equip-meta">${o(v?t.skillFlavors?.[f]||m.desc||"":t.unlockTexts?.[f]||"전투에서 획득 시 공개")}</div>
                </div>
              </div>
            </div>
          `}).join("")}
    </div>
  `;return`
    ${g(c,"누구나 쓰는 스킬")}
    ${g(l,"보조 스킬")}
    <div class="u1-section-label">오의 조합표</div>
    <div class="u1-manual-evo-table">${u}</div>
  `}function Zl(i,e,t,a){const r=new Set(i.discoveredEnemies??[]);return`<div class="u1-manual-enemies-list">${Os(e.stages).map(c=>{const u=ci(c.id,e.stages,e.enemies).map(g=>{const b=e.enemies[g.enemyId],x=a||r.has(g.enemyId),f=Math.floor(g.atSec/60),m=String(g.atSec%60).padStart(2,"0"),v=t.uniquePatterns?.[g.enemyId],w=[];if(v&&w.push(v),Array.isArray(b?.patterns))for(const h of b.patterns){const I=typeof h?.type=="string"?h.type:"",y=I?t.patterns?.[I]:void 0;y&&!w.some(B=>B.name===y.name)&&w.push(y)}return w.length===0&&t.patterns?.lineCharge&&w.push(t.patterns.lineCharge),`
            <div class="u1-manual-boss-card ${g.kind==="boss"?"is-boss":""} ${x?"":"unseen"}">
              <div class="u1-manual-boss-head">
                <em class="u1-sched-time u1-tabular-num">${f}:${m}</em>
                <span class="u1-manual-boss-role">${g.kind==="boss"?"마두":"소두목"}</span>
                <strong class="u1-manual-boss-name">${o(x?g.name:"???")}</strong>
                ${x&&b?`<span class="u1-manual-boss-hp u1-tabular-num">체력 ${G(b.hp)}</span>`:""}
              </div>
              ${x?`<div class="u1-manual-pat-list">
                      ${w.slice(0,3).map(h=>`
                            <div class="u1-manual-pat-row">
                              <strong>${o(h.name)}</strong>
                              <span>${o(h.dodge)}</span>
                            </div>
                          `).join("")}
                    </div>`:'<div class="u1-manual-pat-locked">전투에서 조우하면 패턴과 회피법이 기록됩니다.</div>'}
            </div>
          `}).join("");return`
        <div class="u1-manual-ch-block">
          <div class="u1-manual-ch-head">${c.order}장 · ${o(c.name)}</div>
          ${u}
        </div>
      `}).join("")}</div>`}function un(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i>1&&i<4?Math.round((i-1)*100):i>0&&i<=1?Math.round(i*100):i>=4?Math.round(i):e}function Gs(i){const e=i??{},t=e.companion&&typeof e.companion=="object"?e.companion:null,a=(e.soloBonus&&typeof e.soloBonus=="object"?e.soloBonus:null)??(e.solo&&typeof e.solo=="object"?e.solo:null)??(t?.soloBonus&&typeof t.soloBonus=="object"?t.soloBonus:null),r=a?.silverPct??a?.goldBonus??a?.silverBonus??a?.greedBonus??a?.goldMult??a?.silverMult,s=a?.xpPct??a?.xpBonus??a?.growthBonus??a?.xpMult??a?.growthMult,n=a?.ultPct??a?.ultChargeBonus??a?.ultBonus??a?.ultChargeMult??a?.ultGaugeMult??a?.ultMult,c=typeof t?.intervalSec=="number"&&t.intervalSec>0?t.intervalSec:180,l=typeof t?.skillScale=="number"&&t.skillScale>0?t.skillScale:.6;return{silverPct:un(r,25),xpPct:un(s,10),ultPct:un(n,15),intervalMin:Math.max(1,Math.round(c/60)),skillScalePct:Math.round(l*100)}}const Jl={huashan:"처치 시 60% 위력 매화 꽃잎 폭발 연쇄",shaolin:"주기적으로 피격 1회 방어와 60% 충격파",gaibang:"은자와 회복 만두 획득량 +12%",wudang:"주기적 60% 태극 감속과 투사체 반사 장판",emei:"65처치마다 60% 체력 회복과 보호막",zhongnan:"진영·합격 중 60% 피해와 방어 강화",qingcheng:"주기적으로 적을 모으는 60% 회오리 장판",diancang:"연속 적중 시 60% 약점 피해 누적",kongtong:"잃은 체력 비례 60% 공격력·공격 속도 상승",kunlun:"경공 경로에 60% 빙결·뇌전 장판 생성"};function ec(i,e){const t=i.id??"",a=i.sectSkill,r=e.skills[a],s=r?.name||na[a]||a,n=typeof i.companionDesc=="string"&&i.companionDesc.trim()||Jl[t]||r?.desc||"문파 절기를 60% 위력으로 함께 시전한다";return{skillName:s,desc:n}}function tc(i,e,t,a,r,s,n,c){const l=ht(t.characters),u=l.find(O=>O.id===a)??l[0],g=Ga(),b=Gs(t.meta),x=l.filter(O=>O.id!==u.id),f=x.filter(O=>g||gt(e,O.id,O)),m=Math.max(0,x.length-f.length),v=r&&f.some(O=>O.id===r)?f.find(O=>O.id===r)??null:null,w=v?v.color:"#f5b95b",h=qt(w,.36),I=Wt(w),y=Ce(u.id,u.color,u.secondaryColor,"avatar",u.name),B=v?Ce(v.id,v.color,v.secondaryColor,"avatar",v.name):`<div class="u1-comp-solo-emblem" aria-hidden="true">${z("ultimate",26)}</div>`,q=O=>{const ie=Vl(O,t);return`
      <div class="u1-comp-preview-row" aria-label="${o(O.sect)} 무공 미리보기">
        ${ie.map(ne=>{const le=t.skills[ne],ge=le?.name||na[ne]||ne;return`
              <div class="u1-comp-prev-chip" title="${o(ge)}">
                <div class="u1-comp-prev-ico">${Ha(le?.icon||ne,O.sect,O.color,30)}</div>
                <span class="u1-comp-prev-name">${o(ge)}</span>
              </div>
            `}).join("")}
      </div>
    `},M=mt(u.sect,t.characters),$=Fi(u.id,u.startSkill,t),L=Je($.totalPct),C=s("ui.companion.noneName"),k=s("ui.companion.partnerBadge"),P=`${C} — ${M} 스킬만 나옵니다 (전부 ${L}배)`;let D=C,T="",F=`
    <div class="u1-comp-rule-pill solo">${o(P)}</div>
    ${q(u)}
  `,_="";if(v){const O=mt(v.sect,t.characters),ie=t.skills[v.ultimate]?.name||na[v.ultimate]||"함께 공격";D=`${v.sect} ${v.name}`,T=`${v.title??""} · 절초 ${ie}`;const ne=`함께 출전 — ${O} 스킬도 섞여 나옵니다 (${O} 스킬은 1배 · ${b.intervalMin}분마다 함께 공격)`;F=`
      <div class="u1-comp-rule-pill ally">${o(ne)}</div>
      ${q(v)}
    `,_=""}const S=v===null,E=[`
      <button
        type="button"
        class="u1-comp-tile u1-comp-tile-solo ${S?"active":""}"
        style="--tile-color:#f5b95b"
        data-companion-id=""
        aria-pressed="${S}"
      >
        <div class="u1-comp-tile-avatar solo">${z("ultimate",20)}</div>
        <div class="u1-comp-tile-sect">${o(C)}</div>
        <div class="u1-comp-tile-solo-stats">${o(M)} 스킬만</div>
        <div class="u1-comp-tile-joint solo">전부 ${o(L)}배</div>
      </button>
    `,...f.map(O=>{const ie=v?.id===O.id,ne=ec(O,t);return`
        <button
          type="button"
          class="u1-comp-tile ${ie?"active":""}"
          style="--tile-color:${o(O.color)}"
          data-companion-id="${o(O.id)}"
          aria-pressed="${ie}"
        >
          <div class="u1-comp-tile-avatar">
            ${Ce(O.id,O.color,O.secondaryColor,"avatar",O.name)}
          </div>
          <div class="u1-comp-tile-sect">${o(O.sect)} ${o(O.name)}</div>
          <div class="u1-comp-tile-skill">스킬 혼합 · ${o(ne.skillName)}</div>
          <div class="u1-comp-tile-joint">1배 · ${b.intervalMin}분 지원</div>
        </button>
      `})].join(""),U=m>0?`<div class="u1-comp-lock-hint">${z("lock",12)} <span>미해금 ${m}문파 · ${o(s("ui.companion.unlockHint"))}</span></div>`:"",H=c??Ka(t.meta),V=ys(t),J=V.map(O=>({def:O,count:Na(e,O.id)})).filter(O=>O.count>0),Z=Sn(e,t),Q=Z?V.find(O=>O.id===Z)??null:null,de=H.elixir?`
    <section class="u1-comp-elixir-row" data-ref="compElixirRow" aria-label="이번 판에 챙길 영약">
      <div class="u1-comp-elixir-head">
        <span class="u1-comp-elixir-title">${z("elixir",13)} <span>이번 판에 챙길 영약</span></span>
        ${Q?`<span class="u1-comp-elixir-effect">${o(Q.desc)}</span>`:n.onGoApothecary?'<button type="button" class="u1-comp-elixir-shop-link" data-action="go-apothecary">약방 가기 ›</button>':""}
      </div>
      ${J.length===0?`<div class="u1-comp-elixir-empty">
               <span>보유한 영약이 없습니다</span>
               ${n.onGoApothecary?'<button type="button" class="u1-comp-elixir-pill" data-action="go-apothecary">약방에서 구비 ›</button>':""}
             </div>`:`<div class="u1-comp-elixir-pills" role="radiogroup" aria-label="챙길 영약 선택">
               <button
                 type="button"
                 class="u1-comp-elixir-pill ${Z===null?"active":""}"
                 data-elixir-pick=""
                 aria-pressed="${Z===null}"
               >안 챙김</button>
               ${J.map(({def:O,count:ie})=>`
                   <button
                     type="button"
                     class="u1-comp-elixir-pill ${Z===O.id?"active":""}"
                     style="--elixir-color:${o(O.color)}"
                     data-elixir-pick="${o(O.id)}"
                     aria-pressed="${Z===O.id}"
                   >
                     <span class="u1-comp-elixir-dot"></span>
                     <span>${o(O.name)}</span>
                     <em class="u1-tabular-num">×${ie}</em>
                   </button>
                 `).join("")}
             </div>`}
    </section>
  `:"";i.innerHTML=`
    <div
      class="u1-screen u1-modern-bg u1-companion-screen"
      style="--sect-color:${o(w)};--sect-glow:${h};--sect-contrast:${I}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${o(s("ui.common.back"))}">
          ${z("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${o(s("ui.companion.heading"))}</div>
          <div class="u1-topbar-sub">${o(s("ui.companion.sub"))}</div>
        </div>
        <span class="u1-silver-chip" style="color:${o(u.color)}">${o(u.name)}</span>
      </header>

      <div class="u1-comp-body">
        <section class="u1-comp-pair-card ${v?"has-ally":"solo"}">
          <div class="u1-comp-pair-visual">
            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar" style="--ring-color:${o(u.color)}">${y}</div>
              <span class="u1-comp-slot-label">${o(u.sect)} ${o(u.name)}</span>
            </div>

            <div class="u1-comp-pair-link" aria-hidden="true">
              <span class="u1-comp-link-line"></span>
              <span class="u1-comp-link-mark">${o(v?k:C)}</span>
              <span class="u1-comp-link-line"></span>
            </div>

            <div class="u1-comp-pair-slot">
              <div class="u1-comp-big-avatar ${v?"":"solo-crest"}" style="--ring-color:${o(w)}">${B}</div>
              <span class="u1-comp-slot-label">${o(v?`${v.sect} ${v.name}`:s("ui.companion.noneName"))}</span>
            </div>
          </div>

          <div class="u1-comp-detail">
            <div class="u1-comp-detail-head">
              <div class="u1-comp-detail-title">${o(D)}</div>
              ${T?`<div class="u1-comp-detail-sub">${o(T)}</div>`:""}
            </div>
            ${F}
            ${_?`<p class="u1-comp-detail-desc">${o(_)}</p>`:""}
          </div>
        </section>

        <div class="u1-section-label" style="margin:6px 4px 2px">
          ${o(s("ui.companion.listLabel"))} (${o(C)} + ${f.length}/${x.length})
        </div>

        <div class="u1-comp-strip" role="radiogroup" aria-label="${o(s("ui.companion.listLabel"))}">
          ${E}
        </div>

        ${U}
        ${de}
      </div>

      <footer class="u1-char-cta-bar u1-comp-cta-bar">
        <button type="button" class="u1-btn u1-btn-glass u1-char-stage-btn" data-action="stage-pick">
          <span class="u1-char-stage-label">${o(kt(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
          <span class="u1-char-stage-sub">${o(s(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
        </button>
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start">
          ${z("play",18)}
          <span>${o(s("ui.companion.startRun"))}</span>
        </button>
      </footer>
    </div>
  `,lt(i),Kt(i),i.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),i.querySelector('[data-action="stage-pick"]')?.addEventListener("click",n.onPickStage),i.querySelector('[data-action="start"]')?.addEventListener("click",()=>{n.onStartRun(v?.id??null)}),i.querySelectorAll("[data-companion-id]").forEach(O=>{O.addEventListener("click",()=>{const ie=O.dataset.companionId??"";n.onSelectCompanion(ie.length>0?ie:null)})}),i.querySelectorAll("[data-elixir-pick]").forEach(O=>{O.addEventListener("click",()=>{const ie=O.dataset.elixirPick??"";n.onSelectElixir?.(ie.length>0?ie:null)})}),i.querySelectorAll('[data-action="go-apothecary"]').forEach(O=>{O.addEventListener("click",()=>n.onGoApothecary?.())})}function ac(i,e){const t=i.closest("#app");if(!t)return{destroy(){}};t.querySelector(".u1-desktop-frame")?.remove();const a=document.createElement("div");a.className="u1-desktop-frame",a.setAttribute("aria-hidden","true"),a.innerHTML=`
    <div class="u1-desktop-blur-bg" data-ref="blurBg"></div>
    <div class="u1-desktop-vignette"></div>

    <aside class="u1-desktop-side left">
      <div class="u1-desktop-brand">
        <div class="u1-desktop-seal">${o(e("ui.game.sealText"))}</div>
        <div class="u1-desktop-title">${o(e("ui.game.titleMain"))}</div>
        <div class="u1-desktop-sub">${o(e("ui.game.titleSub"))}</div>
      </div>

      <div class="u1-desktop-card">
        <div class="u1-desktop-card-title">${o(e("ui.desktop.menuKeysTitle"))}</div>
        <div class="u1-key-row"><kbd>↑↓←→</kbd><span>${o(e("ui.desktop.keyNav"))}</span></div>
        <div class="u1-key-row"><kbd>Enter</kbd><span>${o(e("ui.desktop.keyConfirm"))}</span></div>
        <div class="u1-key-row"><kbd>Esc</kbd><span>${o(e("ui.desktop.keyBack"))}</span></div>
        <div class="u1-key-row"><kbd>1 · 2 · 3</kbd><span>${o(e("ui.desktop.keyLevelUp"))}</span></div>
        <div class="u1-key-row"><kbd>R</kbd><span>${o(e("ui.desktop.keyReroll"))}</span></div>
      </div>
    </aside>

    <aside class="u1-desktop-side right">
      <div class="u1-desktop-card">
        <div class="u1-desktop-card-title">${o(e("ui.desktop.combatKeysTitle"))}</div>
        <div class="u1-key-row"><kbd>WASD</kbd><span>${o(e("ui.desktop.keyMove"))}</span></div>
        <div class="u1-key-row"><kbd>빠르게 끌기 · Space</kbd><span>${o(e("ui.controls.dash"))}</span></div>
        <div class="u1-key-row"><kbd>E</kbd><span>${o(e("ui.desktop.keyUltimate"))}</span></div>
        <div class="u1-key-row"><kbd>Esc / P</kbd><span>${o(e("ui.desktop.keyPause"))}</span></div>
        <div class="u1-key-row"><kbd>M</kbd><span>${o(e("ui.controls.mute"))}</span></div>
        <div class="u1-key-row"><kbd>정지</kbd><span>${o(e("ui.controls.qiChargeLabel"))}</span></div>
        <div class="u1-key-row"><kbd>회피 직후</kbd><span>${o(e("ui.controls.postDashLabel"))}</span></div>
      </div>

      <div class="u1-desktop-tip">
        <div class="u1-desktop-tip-k">${o(e("ui.desktop.tipTitle"))}</div>
        <div class="u1-desktop-tip-v">${o(e("ui.desktop.tipBody"))}</div>
      </div>
    </aside>
  `,t.insertBefore(a,t.firstChild);const r=a.querySelector('[data-ref="blurBg"]'),s=Et(()=>{if(!r||!r.isConnected)return;const n=me("title")??me("ch01_1");n&&(r.style.backgroundImage=`url("${n}")`,r.classList.add("has-art"))});return{destroy(){s(),a.remove()}}}const ic={"ui.game.titleMain":"구파일방","ui.game.titleSub":"혈월의 밤","ui.game.tagline":"어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.","ui.game.sealText":"혈월","ui.common.back":"뒤로","ui.common.close":"닫기","ui.common.confirm":"확인","ui.common.cancel":"취소","ui.common.max":"최고","ui.common.locked":"잠김","ui.common.silverUnit":"냥","ui.common.countUnit":"회","ui.common.secUnit":"초","ui.common.minUnit":"분","ui.common.levelPrefix":"레벨","ui.common.starSuffix":"성","ui.common.cleared":"수호 완료","ui.common.bestRecord":"최고 기록","ui.title.start":"시작","ui.title.training":"수련장","ui.title.settings":"설정","ui.title.records":"기록","ui.title.tabPlay":"출전","ui.title.unlockedSects":"해금 문파","ui.title.silverOwned":"보유 은자","ui.title.bestTime":"최고 생존","ui.title.canUpgrade":"강화 가능","ui.records.title":"강호 기록","ui.records.tabHistory":"전적","ui.records.tabCodex":"도감","ui.records.tabAchieve":"업적","ui.records.tabDaily":"일일","ui.records.totalRuns":"총 출전","ui.records.totalClears":"수호 성공","ui.records.totalKills":"누적 처치","ui.records.bestSurvival":"최고 생존","ui.records.recentRuns":"최근 전적","ui.records.empty":"아직 기록된 밤이 없습니다. 첫 산문을 지켜 보세요.","ui.records.emptyTitle":"아직 지켜 낸 밤이 없다","ui.records.emptySub":"첫 산문을 지켜 내면 전적과 최고 기록이 여기에 쌓인다.","ui.records.emptyCta":"첫 출전 하러 가기","ui.records.victory":"수호 성공","ui.records.defeat":"패배","ui.codex.weapons":"무공","ui.codex.passives":"보조 스킬","ui.codex.evolutions":"오의","ui.codex.enemies":"적·마두","ui.codex.foundLabel":"발견 {found} / {total}","ui.codex.unknownEnemy":"전투에서 만나면 기록됩니다","ui.codex.unknownSkill":"레벨업에서 익히면 기록됩니다","ui.codex.unknownEvo":"스킬을 6성까지 올리고 오의 재료를 갖춘 뒤 각성하면 기록됩니다","ui.achieve.progress":"{done} / {total} 달성","ui.achieve.done":"달성","ui.achieve.claimed":"수령 완료","ui.achieve.claimBtn":"보상 받기","ui.daily.heading":"오늘의 일일 도전","ui.daily.seedLabel":"오늘 판 번호","ui.daily.ruleLabel":"오늘의 규칙","ui.daily.startBtn":"오늘의 도전 출전","ui.daily.clearedTag":"오늘 완료","ui.daily.bestToday":"오늘 최고 기록","ui.daily.notTried":"아직 도전 전","ui.daily.titleChip":"일일 도전","ui.pause.evoGuideTitle":"오의 가능 조합","ui.pause.evoReady":"오의 재료 보유","ui.pause.evoAwakened":"각성 완료","ui.pause.evoMissing":"필요: {partner}","ui.result.oneMore":"한 판 더","ui.result.newRecordTime":"지난 밤보다 더 오래 버텼다","ui.result.newRecordKills":"강호에 새길 만한 밤이었다","ui.result.summaryTitle":"이번 판 요약","ui.result.bestSkill":"가장 센 스킬","ui.result.maxCombo":"최대 연속 처치","ui.result.damageTaken":"받은 피해","ui.result.unlockProgressTitle":"해금·경지 진행","ui.result.masteryNext":"{cur} → {next}","ui.result.masteryMax":"{cur} (최고 경지)","ui.result.nextSectUnlock":"다음 문파 · {sect}","ui.hud.comboUnit":"연참","ui.hud.bossPhase1Tag":"1단계","ui.hud.bossPhase2Tag":"2단계 · 분노 각성","ui.hud.dailyRuleBadge":"오늘 규칙 · {title}","ui.hud.dashLocked":"금지","ui.hud.ultimateCooldown":"대기","ui.bossIntro.defaultQuote":"붉은 달 아래, 오늘 밤 이 산문은 무너진다.","ui.result.nextStepsTitle":"다음 밤의 이정표","ui.result.nextUnlockedLabel":"새로 열림","ui.result.nextTrainReady":"수련 가능","ui.result.nextTrainWait":"다음 수련","ui.result.nextGoalLabel":"다음 목표","ui.result.goTrainingShort":"수련장 ›","ui.tip.dash.short":"경공(Space)으로 짧은 무적 회피!","ui.tip.ultimate.short":"절초는 모은 만큼 이어 씁니다 — 1초식 쓸기 · 2초식 탈출 · 3초식 결정타","ui.tip.levelUp.short":"카드 1장을 골라 익히세요 · 6성 스킬과 오의 재료로 오의 각성","ui.tip.chest.short":"비급 상자 획득! 조건이 맞으면 오의로 각성합니다","ui.levelup.evoPartnerBadge":"오의 재료","ui.levelup.evoPartnerLine":"오의 재료 · {weapon}","ui.levelup.evoPartnerLineSimple":"오의 재료 · {weapon}","ui.levelup.passiveSlotWarn":"보조 {used}/6칸 · 오의 재료 미보유: {missing}","ui.levelup.lastPassiveSlot":"마지막 보조 스킬 칸!","ui.settings.pwaSection":"화면·앱","ui.settings.fullscreen":"전체 화면","ui.settings.exitFullscreen":"전체 화면 끝","ui.settings.installApp":"홈 화면에 설치","ui.settings.exportSave":"저장 내보내기","ui.settings.importSave":"저장 가져오기","ui.settings.exportDone":"저장 파일을 내려받고 복사했습니다","ui.settings.importHint":"내보낸 저장 파일을 고르거나 아래에 붙여 넣어 주세요","ui.settings.importFile":"저장 파일 고르기","ui.settings.importApply":"가져오기 적용","ui.settings.importSuccess":"저장 기록을 불러왔습니다","ui.settings.importError":"올바른 저장 파일이 아닙니다","ui.training.shortBy":"{diff}냥 부족","ui.settings.accessSection":"접근성","ui.settings.textScale":"글자 크기","ui.settings.textScale.normal":"보통","ui.settings.textScale.large":"크게","ui.settings.textScale.xlarge":"매우 크게","ui.settings.colorblindRim":"적 테두리 색 (색약 보조)","ui.settings.rim.red":"붉은색","ui.settings.rim.orange":"주황","ui.settings.rim.cyan":"청록","ui.settings.rim.yellow":"노랑","ui.tip.skip":"확인","ui.tip.never":"다시 보지 않기","ui.tip.dash.title":"경공 (Space)","ui.tip.dash.body":"짧게 질주하며 0.25초 무적이 됩니다. 적에게 둘러싸였을 때 눌러 빠져나가세요.","ui.tip.ultimate.title":"절초 3초식 (E)","ui.tip.ultimate.body":"절초는 모은 만큼 이어 씁니다 — 1초식 쓸기 · 2초식 탈출 · 3초식 결정타","ui.tip.levelUp.title":"스킬 선택","ui.tip.levelUp.body":"카드 하나를 눌러 익히세요(숫자 1~3). 스킬을 6성까지 올리고 오의 재료를 갖추면 오의로 각성하며, 기본 새로고침 1회가 주어집니다.","ui.tip.chest.title":"비급 상자","ui.tip.chest.body":"정예를 쓰러뜨려 얻은 상자입니다. 오의 조건이 맞으면 여기서 오의로 각성합니다.","ui.story.skip":"건너뛰기","ui.story.next":"다음","ui.story.tapToNext":"화면을 눌러 넘기기 ›","ui.story.begin":"산문으로 출전","ui.story.replay":"이야기","story.ch01.cut1":"어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.","story.ch01.cut2":"장로들이 봉인을 붙든 사이, 검은 칼날이 매화림을 덮쳤다.","story.ch01.cut3":"매화검을 쥔 서하만 남았다. 새벽이 올 때까지 버텨야 한다.","story.ch01.outro":"흑풍이 잦아든 매화림 위로 차가운 새벽빛이 조용히 스며들었다.","ui.charSelect.heading":"문파 고르기","ui.charSelect.subheading":"오늘 밤 산문을 지킬 제자를 골라 주세요","ui.charSelect.difficulty":"난이도","ui.charSelect.weapon":"무기","ui.charSelect.mastery":"경지","ui.charSelect.startSkill":"시작 스킬","ui.charSelect.sectSkill":"문파 스킬","ui.charSelect.ultimate":"절초","ui.charSelect.statAttack":"공격력","ui.charSelect.statSurvive":"생존력","ui.charSelect.statMobility":"기동력","ui.charSelect.nextStage":"장 고르기","ui.charSelect.quickPlay":"바로 출전","ui.charSelect.changeStage":"장·난이도","ui.charSelect.lockedBtn":"아직 해금되지 않음","ui.charSelect.unlockDefault":"기본 해금","ui.charSelect.unlockStage":"{stage} 수호 완료 시 해금","ui.charSelect.portraitPlaceholder":"초상 준비 중","ui.stageSelect.heading":"장 고르기","ui.stageSelect.subheading":"등불이 꺼져 가는 열 산문을 향해","ui.stageSelect.mapProgress":"산문 수호 {cleared} / {total}장","ui.mastery.title":"문파 경지","ui.mastery.sub":"삼류에서 현경까지 문파 특성을 해금해 보세요","ui.mastery.traitsTitle":"경지별 문파 특성","ui.mastery.traitOpen":"열림","ui.mastery.traitLocked":"잠김","ui.result.traitUnlockBanner":"경지 특성 열림 · {name} ({desc})","ui.desktop.menuKeysTitle":"메뉴 조작","ui.desktop.keyNav":"이동 · 선택","ui.desktop.keyConfirm":"확인 · 출전","ui.desktop.keyBack":"뒤로 · 닫기","ui.desktop.keyLevelUp":"레벨업 선택","ui.desktop.keyReroll":"재추첨","ui.desktop.combatKeysTitle":"전투 조작","ui.desktop.keyMove":"이동 (방향키 가능)","ui.desktop.keyDash":"경공 (짧은 무적)","ui.desktop.keyUltimate":"문파 절초","ui.desktop.keyPause":"일시정지","ui.desktop.tipTitle":"오의 각성 비결","ui.desktop.tipBody":"스킬을 6성까지 올리고 오의 재료를 갖춘 뒤 비급 상자를 열면 오의로 각성합니다.","ui.stageSelect.difficultyLabel":"난이도","ui.stageSelect.diff.normal":"보통","ui.stageSelect.diff.master":"고수","ui.stageSelect.diff.lethal":"생사","ui.stageSelect.diffDesc.normal":"표준 혈천교 무리 · 은자 기본","ui.stageSelect.diffDesc.master":"강한 적 · 빠른 몰림 · 은자 +50%","ui.stageSelect.diffDesc.lethal":"마두 2국면 각성 · 은자 +120%","ui.stageSelect.bossLabel":"마두","ui.stageSelect.guardianLabel":"산문 제자","ui.stageSelect.durationLabel":"하룻밤","ui.stageSelect.startRun":"밤을 지키러 가기","ui.stageSelect.stageLockedHint":"이전 장을 먼저 지켜 내야 열린다","ui.stageSelect.preparingHint":"준비 중","ui.hud.pause":"일시정지","ui.hud.kills":"처치","ui.hud.silver":"은자","ui.hud.dash":"경공","ui.hud.ultimate":"절초","ui.hud.ultimateReady":"발동","ui.hud.watch.haesi":"해시","ui.hud.watch.jasi":"자시","ui.hud.watch.chuksi":"축시","ui.hud.watch.insi":"인시","ui.hud.watch.myosi":"묘시","ui.hud.bossPhase2":"분노 각성","ui.hud.bossTag":"마두 출현","ui.hud.eventTag":"수호 사건","ui.hud.event.beacon":"봉화대 지키기","ui.hud.event.ally":"사형제 구하기","ui.hud.event.plaque":"현판 되찾기","ui.hud.event.ward":"결계석 세우기","ui.hud.eventSuccess":"수호 완료","ui.hud.eventFailed":"수호 실패","ui.hud.weaponsLabel":"무공","ui.hud.passivesLabel":"심법","ui.hud.evolutionAwaken":"오의 각성","ui.levelup.title":"무공 수련","ui.levelup.subtitle":"레벨 {level} 도달","ui.levelup.queueMore":"연속 +{count}","ui.levelup.badgeNew":"새 무공","ui.levelup.badgeNewPassive":"새 심법","ui.levelup.badgeUpgrade":"강화","ui.levelup.badgeEvolve":"오의 가능","ui.levelup.badgeAwaken":"오의 각성","ui.levelup.badgeSect":"문파 절기","ui.levelup.evolvePair":"오의 재료 · {partner}","ui.levelup.reroll":"새로고침","ui.levelup.banish":"제외","ui.levelup.banishActiveHint":"제외할 카드를 눌러 주세요","ui.levelup.banishCardBtn":"제외","ui.levelup.selectHint":"카드를 눌러 바로 선택","ui.pause.title":"잠시 숨을 고르다","ui.pause.resume":"이어하기","ui.pause.settings":"설정","ui.pause.abandon":"포기하기","ui.pause.abandonConfirm":"정말 포기할까요?","ui.pause.equippedWeapons":"지닌 스킬","ui.pause.equippedPassives":"지닌 보조 스킬","ui.pause.emptySlot":"비어 있음","ui.pause.statMight":"공격력","ui.pause.statCooldown":"재사용 대기","ui.pause.statArea":"범위","ui.pause.statMove":"이동","ui.pause.statCrit":"치명타","ui.pause.statArmor":"방어력","ui.result.victoryTitle":"동이 텄다","ui.result.victorySub":"긴 밤을 버텨 낸 검 끝 위로 첫 새벽빛이 내려앉았다.","ui.result.defeatTitle":"밤에 스러지다","ui.result.defeatSub":"거둔 은자는 수련장에 남아 다음 밤의 밑거름이 됩니다.","ui.result.survivalTime":"생존 시간","ui.result.kills":"처치 수","ui.result.silver":"획득 은자","ui.result.levelReached":"도달 레벨","ui.result.damageTableTitle":"스킬별 피해","ui.result.damageColSkill":"스킬","ui.result.damageColTotal":"총 피해","ui.result.damageColShare":"비중","ui.result.retry":"다시 도전","ui.result.goTraining":"수련장","ui.result.goTitle":"타이틀","ui.result.newUnlockBanner":"새 문파 해금: {names}","ui.result.rankUpBanner":"경지 돌파 · {rank}","ui.result.costumeUnlockBanner":"문파 복장 2번 해금","ui.result.trainingLowHint":"수련장에서 공격력과 체력을 강화해 보세요 · 현재 {cur} / 권장 {rec}단계","ui.training.heading":"수련장","ui.training.subheading":"모은 은자로 공격력과 체력을 영구 강화하세요","ui.training.refund":"초기화","ui.training.refundConfirm":"전액 돌려받을까요?","ui.training.refundDone":"수련 은자를 전액 돌려받았다","ui.training.invested":"투자 은자","ui.training.buy":"수련","ui.training.needSilver":"은자가 부족하다","ui.training.purchased":"{name} 수련 완료","ui.training.levelProgress":"{cur} / {max}단계","ui.settings.title":"환경 설정","ui.settings.soundSection":"소리","ui.settings.mute":"전체 음소거","ui.settings.sfx":"효과음","ui.settings.bgm":"배경음","ui.settings.music":"음악","ui.settings.visualSection":"화면과 손맛","ui.settings.quality":"화질","ui.settings.quality.auto":"자동","ui.settings.quality.low":"낮음","ui.settings.quality.medium":"보통","ui.settings.quality.high":"높음","ui.settings.shake":"화면 흔들림","ui.settings.shake.full":"강함","ui.settings.shake.reduced":"줄임","ui.settings.shake.off":"끔","ui.settings.reduceFlash":"번쩍임 줄이기","ui.settings.vibration":"진동","ui.settings.controlSection":"조작","ui.settings.leftHandMode":"왼손 모드","ui.settings.leftHandDesc":"경공·절초 단추를 왼쪽 아래로 옮긴다","ui.settings.dataSection":"저장 기록","ui.settings.resetSave":"저장 초기화","ui.settings.resetConfirm":"정말 모든 기록을 지울까요?","ui.settings.resetDone":"저장 기록을 초기화했다","ui.settings.recoveredToast":"손상된 저장을 감지해 새 기록으로 안전 복구했다","ui.settings.helpSection":"도움말과 정보","ui.settings.openHelp":"도움말","ui.settings.openCredits":"제작 표시","ui.pwa.installHintPrompt":"홈 화면에 추가하면 전체 화면으로 바로 즐길 수 있다","ui.pwa.installHintManual":"브라우저 메뉴에서 '홈 화면에 추가'하면 앱처럼 바로 열린다","ui.pwa.installNow":"설치","ui.pwa.installedToast":"홈 화면에 추가했다","ui.controls.heading":"조작 표","ui.controls.move":"이동","ui.controls.dash":"경공 회피","ui.controls.dashSub":"화면을 눌러 방향을 잡고 떼면 경공 — 급하면 빠르게 쓸어넘기기","ui.controls.ultimate":"절초","ui.controls.cards":"카드 선택","ui.controls.pause":"일시정지","ui.controls.qiChargeLabel":"기 게이지 (기 모으기)","ui.controls.qiChargeDesc":"잠시 멈추거나 적을 베면 기 게이지가 차올라 다음 공격이 강해진다","ui.controls.postDashLabel":"경공 뒤 일격","ui.controls.postDashDesc":"경공 회피 직후 첫 타격이 강해진다","ui.controls.openingBar":"이동 WASD·끌기 · 눌러서 경공 조준(급하면 쓸기/Space) · 절초 E · 일시정지 Esc/P","ui.swipeGuide.title":"화면을 눌러 방향을 잡고 떼면 경공","ui.swipeGuide.subKbd":"급하면 빠르게 쓸어넘기기 · Space","ui.swipeGuide.subTouch":"급하면 빠르게 쓸어넘기기","ui.settings.swipeDash":"쓸어넘겨 경공","ui.settings.swipeDashDesc":"화면이나 마우스를 빠르게 쓸어 경공 회피한다","ui.settings.swipeSens":"쓸어넘기기 민감도","ui.settings.swipeSens.low":"낮음","ui.settings.swipeSens.normal":"보통","ui.settings.swipeSens.high":"높음","ui.auth.heading":"강호에 이름을 남겨 주세요","ui.auth.sub":"게스트로도 바로 출전할 수 있습니다","ui.auth.googleBtn":"구글로 이어하기","ui.auth.guestBtn":"게스트로 시작","ui.auth.guestTag":"게스트","ui.auth.googleSoon":"준비 중입니다","ui.auth.serverLabel":"TEST 서버","ui.auth.testNotice":"시험 운영 중 — 기록이 초기화될 수 있습니다","ui.account.googleLinked":"구글 계정 연결 완료","ui.account.googleMerged":`구글 계정 연결 완료
다른 기기의 진행 기록을 불러왔습니다`,"ui.account.guestStatus":"게스트 (이 기기에만 저장)","ui.account.linkHint":"지금까지의 진행 기록을 구글 계정에 저장합니다","ui.account.saved":"저장되었습니다","ui.account.serverBadge":"서버 연결","ui.settings.accountSection":"계정","ui.settings.accountGuest":"게스트","ui.settings.accountLinkSoon":"연결 준비 중 · 기기 저장 사용 중","ui.settings.accountLinkBtn":"Google 연결","ui.tip.dash.kbd":"마우스 쓸기·Space로 빠르게 회피(경공)","ui.tip.dash.touch":"화면을 빠르게 쓸어 회피(경공)","ui.tip.ultimate.kbd":"E 키로 절초 발동 · 모은 칸만큼 연속 공격","ui.tip.ultimate.touch":"절초 단추로 발동 · 모은 칸만큼 연속 공격","ui.charSelect.nextCompanion":"출전 방식 고르기","ui.companion.heading":"출전 방식 고르기","ui.companion.sub":"혼자 출전하거나 다른 문파와 함께 출전하세요","ui.companion.noneName":"혼자 출전","ui.companion.noneSub":"내 문파 스킬만 나옵니다 (전부 1.5배)","ui.companion.noneDesc":"내 문파 스킬만 이어져 모든 스킬이 1.5배로 강하게 나갑니다.","ui.companion.modeDesc":"다른 문파와 함께 출전 · 그 문파 스킬도 섞여 나옵니다 (1배) · 3분마다 함께 공격","ui.companion.soloTileTag":"혼자 출전","ui.companion.soloOnlyTag":"내 문파 스킬만","ui.companion.partnerBadge":"함께 출전","ui.companion.sharedSkillLabel":"얻는 문파 스킬","ui.companion.jointStrikeBadge":"3분마다 함께 공격","ui.companion.listLabel":"혼자 출전 또는 함께할 문파","ui.companion.unlockHint":"다른 장을 지켜 해금한 문파도 함께 출전할 수 있습니다","ui.companion.startRun":"출전","ui.companion.alertTag":"함께 공격","ui.companion.alertJoined":"{name} 합류!","ui.result.modeSolo":"혼자 출전","ui.result.modeCompanion":"함께 출전","ui.loading.preparing":"산문의 등불을 밝히는 중","ui.loading.ready":"출전 준비가 끝났습니다","ui.stageSelect.finaleBadge":"최종 결전 · 20분 특별전","ui.ending.epilogueTag":"제11장 결말 · 새벽의 종소리","ui.ending.toCredits":"제작 표시 보기","ui.ending.dawnSeal":"혈월의 밤 완결","ui.ending.viewResult":"전투 결과 보기","ui.credits.openSourceTitle":"오픈소스 도구 및 그래픽 파이프라인","ui.credits.fontsTitle":"글꼴 라이선스","ui.credits.engineTitle":"엔진 및 웹 기술","ui.credits.thanksLine":"구파일방의 밤을 끝까지 지켜 주셔서 감사합니다","ui.help.title":"무림 지침서","ui.help.sub":"위력 보는 법 · 조작 · 오의 조합표 · 수호 사건","ui.help.tabControls":"조작","ui.help.tabEvolutions":"오의 조합","ui.help.tabEvents":"수호 사건","ui.help.tabCredits":"제작 표시","ui.help.toc.companion":"혼자·함께 출전","ui.help.powerFormula":`위력 190% = 내 문파 150% + 공격력 40%
보너스는 서로 더해집니다`,"ui.guide.move.pc":"WASD 또는 방향키로 움직이세요. 스킬은 자동으로 나갑니다.","ui.guide.move.mobile":"화면을 누르고 끌어 움직이세요. 스킬은 자동으로 나갑니다.","ui.guide.autoAttack":"가장 가까운 적을 향해 스킬이 자동으로 펼쳐집니다. 적을 피하며 경험 구슬을 모으세요.","ui.guide.dash":"빠르게 쓸어넘겨 회피(경공)합니다. PC는 마우스로 빠르게 끌기 또는 Space, 모바일은 화면을 빠르게 씁니다.","ui.guide.qiCharge":"멈춰 서면 운기 — 가득 차면 발경, 더 버티면 파천경이 터집니다.","ui.guide.postDash":"경공 직후 짧은 순간에 나가는 일격은 피해 +50%가 더해집니다.","ui.guide.ultimate":"절초는 모은 만큼 이어 씁니다. 1초식 쓸기·2초식 탈출·3초식 결정타가 펼쳐지며 발동 중에는 게이지가 차지 않습니다.","ui.guide.levelUp":"1~3 숫자키 또는 카드로 스킬을 고르세요. 새로고침·제외 횟수는 수련장에서 늘릴 수 있습니다.","ui.guide.evolution":"스킬을 6성까지 올리고 오의 재료를 갖춘 뒤 비급 상자를 열면 오의로 각성합니다.","ui.guide.telegraph":"바닥에 붉은 예고선이 뜨면 곧 강한 공격이 떨어집니다. 경공으로 빠져나가세요.","ui.guide.event.beacon":"봉화대가 부서지지 않도록 45초 동안 주변 적을 막아 내세요.","ui.guide.event.ally":"다친 사형 곁의 원 안에 30초 머물면 사형이 60초간 함께 싸웁니다.","ui.guide.event.plaque":"현판을 들고 달아나는 정예를 40초 안에 쓰러뜨리면 이번 판 은자가 30% 늡니다.","ui.guide.event.ward":"세 곳의 결계석을 차례로 5초씩 밟으면 12초 무적 결계가 섭니다.","ui.nickname.heading":"닉네임 정하기","ui.nickname.sub":"강호 순위와 전투 결과에 표시할 닉네임을 정해 주세요","ui.nickname.label":"닉네임","ui.nickname.placeholder":"2~8자 한글·영문·숫자","ui.nickname.randomBtn":"무작위","ui.nickname.ruleHint":"한글·영문·숫자 2~8자 (공백·특수문자 불가)","ui.nickname.confirmStart":"확인하고 시작","ui.nickname.laterHint":"설정 › 계정에서 언제든 닉네임을 바꿀 수 있습니다","ui.nickname.editLabel":"닉네임 변경","ui.nickname.saveBtn":"변경","ui.nickname.savedDone":'닉네임이 "{name}"(으)로 바뀌었습니다',"ui.nickname.invalidFallback":"올바른 닉네임을 입력해 주세요","ui.nickname.duplicateError":"이미 쓰이고 있는 닉네임입니다","ui.ranking.title":"강호 명부","ui.ranking.scopeLocal":"내 기록","ui.ranking.scopeGlobal":"전체 순위","ui.ranking.tabFastest":"장별 최단 돌파","ui.ranking.tabSurvival":"최고 생존 시간","ui.ranking.tabKills":"최다 처치","ui.ranking.tabSect":"문파별","ui.ranking.globalLockedTitle":"TEST 서버 — 계정 연결 뒤 열립니다","ui.ranking.globalLockedDesc":"지금은 이 기기의 내 기록만 집계됩니다. 계정 연결이 열리면 강호 전체 순위에 도전할 수 있습니다.","ui.ranking.viewMyRecords":"내 기록 보기","ui.ranking.emptyLocal":"아직 밤을 넘긴 기록이 없습니다. 첫 이름을 남겨 보세요.","ui.ranking.emptyClear":"아직 돌파한 장 기록이 없습니다. 밤을 끝까지 버텨 마두를 꺾어 보세요.","ui.ranking.startRunBtn":"출전하러 가기","ui.ranking.myPinnedLabel":"내 최고 기록","ui.ranking.errPermission":"서버 권한 확인 중이라 잠시 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.","ui.ranking.errIndex":"순위 색인을 준비하는 중입니다. 잠시 뒤 다시 열어 보세요.","ui.ranking.errGeneric":"전체 순위를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.","ui.ranking.emptyGlobalClear":"아직 이 부문에서 장을 돌파한 기록이 없습니다. 첫 돌파 기록을 남겨 보세요.","ui.ranking.emptyGlobalAny":"아직 이 부문에 등록된 기록이 없습니다. 첫 기록을 남겨 보세요.","ui.ranking.noRankPrompt":"내 순위 기록 없음 · 이 부문 첫 기록에 도전해 보세요","ui.result.personalBestBanner":"최고 기록을 경신했습니다","ui.result.localRankLabel":"내 기록 순위","ui.controls.mute":"전체 음소거","ui.audio.bgmLabel":"배경음악","ui.audio.sfxLabel":"효과음","ui.audio.bgmOnToast":"배경음악 켬","ui.audio.bgmOffToast":"배경음악 끔","ui.audio.sfxOnToast":"효과음 켬","ui.audio.sfxOffToast":"효과음 끔","ui.audio.muteOnToast":"전체 소리 끔 (M)","ui.audio.muteOffToast":"전체 소리 켬 (M)","ui.audio.stateOn":"켬","ui.audio.stateOff":"끔","ui.hud.midBossTag":"소두목 출현","ui.bossIntro.midBossQuote":"앞길을 가로막는 자, 한 걸음도 나아가지 못한다.","ui.hud.nextMidBoss":"다음 소두목 {time}","ui.hud.nextBoss":"다음 보스 {time}","ui.settings.bloodEffect":"피 표현","ui.settings.bloodEffectDesc":"끄면 붉은 피 대신 담백한 먹물 표현으로 바뀝니다","power.base":"기본","power.baseShort":"기본","power.ownSect":"내 문파 +50%","power.ownSectShort":"내 문파","power.attack":"공격력","power.training":"수련장 강화","power.passive":"보조 스킬","power.resonance":"스킬 공명","power.resonanceShort":"공명","ui.card.ownSectBadge":"내 문파 +50%","ui.card.ownSectShort":"내 문파","ui.card.companionGuaranteed":"함께 출전 +1성","ui.levelup.ownSectBadge":"내 문파 +50%","ui.levelup.otherSectBadge":"다른 문파","ui.levelup.resonanceLine":"공명: {name}","ui.levelup.chestTitle":"비급 상자","ui.levelup.chestSub":"보물 하나를 골라 스킬을 더하세요","ui.levelup.refreshBtn":"새로고침 남은 횟수 {count}","ui.levelup.orbAvailable":"새로고침 가능","ui.levelup.orbUsed":"사용함","ui.levelup.orbLockedAria":"잠긴 새로고침 칸","ui.levelup.orbLockedHint":"수련장 강화·업적으로 열 수 있습니다","ui.charSelect.ownSectBonusLine":"내 문파 스킬({skill})은 1.5배 강하게 나갑니다 · 다른 스킬은 1배","ui.charSelect.powerRule":"{sect} 스킬은 {mult}배 강하게 나갑니다","ui.codex.sectSkills":"문파 스킬","ui.codex.unlockedTag":"해금됨","ui.codex.sectPowerLine":"내 문파 스킬 1.5배 · 다른 스킬 1배","ui.manual.companionSupport":"함께 출전 지원","ui.manual.sharedSkills":"누구나 쓰는 스킬","ui.tip.qiGauge.short":"기 게이지가 가득 차면 다음 공격 위력이 크게 오릅니다","ui.coupon.section":"쿠폰","ui.coupon.placeholder":"쿠폰 번호 입력 (예: GUPA-2026)","ui.coupon.submitBtn":"사용하기","ui.coupon.ruleHint":"영문 대문자·숫자·하이픈 4~20자 (소문자는 자동 변환)","ui.coupon.rewardTitle":"쿠폰 보상을 받았습니다","ui.coupon.historyTitle":"사용한 쿠폰","ui.coupon.historyEmpty":"아직 사용한 쿠폰이 없습니다","ui.coupon.errFormat":"영문·숫자·하이픈 4~20자로 입력해 주세요","ui.coupon.errNotFound":"없는 쿠폰입니다","ui.coupon.errAlreadyUsed":"이미 사용한 쿠폰입니다","ui.coupon.errExpired":"기간이 지난 쿠폰입니다","ui.coupon.errRetry":"잠시 후 다시 시도해 주세요","ui.coupon.errLocked":"입력이 잠겼습니다 ({sec}초 뒤 다시 시도해 주세요)","ui.auth.signingIn":"구글 계정 연결 중…","ui.auth.errCancelled":"연결을 취소했습니다","ui.auth.errPopupBlocked":"팝업이 막혀 있습니다 — 다시 누르면 새 창으로 이동합니다","ui.auth.errRetry":"잠시 후 다시 시도해 주세요","ui.auth.privacyLink":"개인정보 처리 안내","ui.auth.privacyTitle":"개인정보 처리 안내","ui.auth.privacySavedTitle":"저장하는 정보","ui.auth.privacySavedBody":"계정 식별값(고유 번호), 직접 정한 닉네임, 게임 진행 기록(수련·해금·전적)만 저장합니다.","ui.auth.privacyNotSavedTitle":"저장하지 않는 정보","ui.auth.privacyNotSavedBody":"구글 이메일 주소와 실명(이름), 전화번호는 저장하지 않습니다.","ui.auth.privacyDeleteTitle":"기록 삭제 요청 방법","ui.auth.privacyDeleteBody":"설정 창의 [저장 초기화]로 기기 기록을 바로 지울 수 있으며, 계정 식별값 삭제는 로그아웃 후 설정 안내 경로로 요청할 수 있습니다.","ui.settings.accountLinkTransfer":"지금까지의 진행 기록을 구글 계정에 저장합니다","ui.settings.accountLinkGoogleBtn":"구글 계정에 연결","ui.settings.accountLinking":"연결 중…","ui.settings.accountLinkedBadge":"구글 계정 연결 완료","ui.settings.accountLinkedDesc":"구글 계정으로 진행 기록이 안전하게 저장됩니다","ui.settings.signOutBtn":"로그아웃","ui.settings.signedOutToast":"로그아웃되었습니다","ui.levelup.recBadge":"추천","ui.levelup.recEnterHint":"Enter로 추천 선택","ui.levelup.rec.evolve":"오의까지 한 걸음","ui.levelup.rec.ownSect":"내 문파 +50%","ui.levelup.rec.needWeapon":"공격 스킬이 부족합니다","ui.levelup.rec.lowHp":"체력이 낮습니다","ui.levelup.rec.bossSoon":"보스가 곧 등장합니다","ui.levelup.rec.upgrade":"주력 스킬 강화","ui.levelup.rec.synergy":"조합 효율이 좋습니다","ui.settings.showRecommendations":"추천 표시","ui.settings.showRecommendationsDesc":"레벨업 카드에서 지금 상황에 알맞은 선택을 추천 표시합니다","ui.settings.quickPickLevelUp":"한 번 눌러 바로 고르기","ui.settings.quickPickLevelUpDesc":"켜면 모바일에서 레벨업 카드를 한 번 눌러 바로 선택합니다","ui.levelup.confirmBtn":"이 스킬로","ui.levelup.confirmPassiveBtn":"이 보조 스킬로","ui.levelup.detailHeading":"선택한 카드 설명","ui.settings.dashAim":"경공 조준","ui.settings.dashAimDesc":"화면을 눌러 방향을 잡고 떼면 경공을 펼칩니다","ui.settings.dashAimTimeout":"시간 제한 뒤","ui.settings.dashAimTimeout.dash":"자동 경공","ui.settings.dashAimTimeout.cancel":"취소","ui.tip.bossPatternAim":"눌러서 피할 방향을 고르세요","meta.rank.rank1":"삼류","meta.rank.rank2":"이류","meta.rank.rank3":"일류","meta.rank.rank4":"절정","meta.rank.rank5":"초절정","meta.rank.rank6":"화경","meta.rank.rank7":"현경"},nc={"ui.game.tagline":"subtitle","ui.common.back":"menu.back","ui.common.confirm":"menu.confirm","ui.common.cancel":"menu.cancel","ui.common.locked":"menu.locked","ui.common.starSuffix":"levelUp.starUnit","ui.title.training":"menu.training","ui.title.settings":"menu.settings","ui.title.silverOwned":"training.silverOwned","ui.charSelect.heading":"menu.selectCharacter","ui.charSelect.difficulty":"charSelect.difficulty","ui.charSelect.startSkill":"charSelect.startSkill","ui.charSelect.sectSkill":"charSelect.sectSkill","ui.charSelect.ultimate":"charSelect.ultimate","ui.stageSelect.heading":"menu.selectStage","ui.stageSelect.diff.normal":"difficulty.normal","ui.stageSelect.diff.master":"difficulty.master","ui.stageSelect.diff.lethal":"difficulty.lethal","ui.stageSelect.diffDesc.normal":"difficulty.normalDesc","ui.stageSelect.diffDesc.master":"difficulty.masterDesc","ui.stageSelect.diffDesc.lethal":"difficulty.lethalDesc","ui.hud.kills":"kills","ui.hud.silver":"gold","ui.hud.dash":"dash","ui.hud.ultimate":"ultimate","ui.hud.watch.haesi":"nightStart","ui.hud.watch.jasi":"nightMid","ui.hud.watch.chuksi":"nightLate","ui.hud.watch.insi":"nightPreDawn","ui.hud.watch.myosi":"nightDawn","ui.hud.bossTag":"bossBanner","ui.hud.event.beacon":"beaconTitle","ui.hud.event.ally":"allyTitle","ui.hud.event.plaque":"plaqueTitle","ui.hud.event.ward":"wardTitle","ui.hud.evolutionAwaken":"evolveBanner","ui.levelup.badgeNew":"newBadge","ui.levelup.badgeAwaken":"evolveBanner","ui.levelup.reroll":"levelUp.reroll","ui.levelup.banish":"levelUp.banish","ui.result.survivalTime":"result.surviveTime","ui.result.kills":"result.kills","ui.result.silver":"result.silverEarned","ui.result.levelReached":"result.levelReached","ui.result.damageTableTitle":"result.damageBreakdown","ui.result.retry":"restart","ui.result.goTraining":"result.toTraining","ui.result.goTitle":"result.toMenu","ui.training.heading":"training.title","ui.training.buy":"training.upgrade","ui.training.needSilver":"training.notEnoughSilver","ui.settings.title":"settings.title","ui.settings.sfx":"settings.sfx","ui.settings.bgm":"settings.bgm","ui.settings.shake":"settings.screenShake","ui.settings.reduceFlash":"settings.reduceFlash","ui.settings.vibration":"settings.vibration"};function oc(i){return(e,t)=>{const a=nc[e],r=si(i&&i[e]||i&&a&&i[a]||ic[e]||e);return t?r.replace(/\{(\w+)\}/g,(s,n)=>{const c=t[n];return c!==void 0?String(c):`{${n}}`}):r}}function Yo(i,e){return`
    <svg class="u1-dlg-crest-svg" viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#121626"/>
      <circle cx="24" cy="21" r="13" fill="${o(i==="boss"||i==="midboss"||i==="phase"||i==="defeat"?"#a8222a":e)}" opacity="0.34"/>
      <path d="M12 41 C14 31 18 27 24 27 C30 27 34 31 36 41 Z" fill="#0d101b"/>
      <circle cx="24" cy="19" r="7" fill="#0d101b"/>
      <circle cx="21.5" cy="18.5" r="1.4" fill="${o(e)}"/>
      <circle cx="26.5" cy="18.5" r="1.4" fill="${o(e)}"/>
    </svg>
  `}class sc{el;boxSlot;speechSlot;boxTimer=null;boxTypeTimer=null;boxUnsub=null;speechTimer=null;speechUnsub=null;constructor(){this.el=document.createElement("div"),this.el.className="u1-dlg-layer",this.el.setAttribute("aria-live","polite"),this.speechSlot=document.createElement("div"),this.speechSlot.className="u1-hero-speech-slot",this.speechSlot.style.display="none",this.boxSlot=document.createElement("div"),this.boxSlot.className="u1-dlg-strip-slot",this.boxSlot.style.display="none",this.el.appendChild(this.speechSlot),this.el.appendChild(this.boxSlot)}showDialogue(e){this.hideDialogue();const t=Bi(e.text.trim(),22);if(!t)return;const a=e.accentColor||(e.mood==="boss"||e.mood==="phase"?"#ff6b5b":e.mood==="defeat"?"#ffd166":e.mood==="ally"?"#6ee7b7":"#f59e0b"),r=(e.speakerId.startsWith("boss_")||e.speakerId.startsWith("elite_")||e.speakerId.startsWith("miniboss_"),e.speakerId);this.boxSlot.innerHTML=`
      <div class="u1-dlg-strip mood-${o(e.mood)}" data-ref="dialogueStrip" style="--dlg-accent:${o(a)}">
        <div class="u1-dlg-portrait" data-ref="dlgPortrait">
          ${Yo(e.mood,a)}
        </div>
        <div class="u1-dlg-body">
          <div class="u1-dlg-head">
            <span class="u1-dlg-role">${o(e.roleTag)}</span>
            <strong class="u1-dlg-name">${o(e.speakerName)}</strong>
          </div>
          <div class="u1-dlg-text" data-ref="dlgText">${o(t)}</div>
        </div>
      </div>
    `,this.boxSlot.style.display="flex";const s=this.boxSlot.querySelector('[data-ref="dlgText"]'),n=oa().reduceMotion;if(s&&!n&&t.length>2){let g=0;s.textContent="",this.boxTypeTimer=window.setInterval(()=>{if(!s.isConnected){this.clearBoxTypeTimer();return}g+=1,s.textContent=t.slice(0,g),g>=t.length&&this.clearBoxTypeTimer()},36)}const c=this.boxSlot.querySelector('[data-ref="dlgPortrait"]'),l=()=>{if(!c||!c.isConnected||c.querySelector("img"))return;const g=Ye(`${r}_face`)??Ye(r)??Ye(`boss_${r}_face`)??Ye(`boss_${r}`);if(!g)return;const b=document.createElement("img");b.className="u1-dlg-portrait-img",b.alt=e.speakerName,b.decoding="async",b.onload=()=>{c.classList.add("has-img"),c.querySelector(".u1-dlg-crest-svg")?.remove()},b.onerror=()=>b.remove(),b.src=g,c.appendChild(b)};this.boxUnsub=Et(l);const u=Math.max(1600,e.durationMs??(e.mood==="defeat"?2400:2800));this.boxTimer=window.setTimeout(()=>{this.hideDialogue()},u)}showHeroSpeech(e){this.hideHeroSpeech();const t=Bi(e.text.trim(),22);if(!t)return;this.speechSlot.innerHTML=`
      <div class="u1-hero-speech" data-ref="heroSpeech" style="--speech-accent:${o(e.accentColor)}">
        <div class="u1-hero-speech-avatar" data-ref="heroSpeechAvatar">
          ${Yo("ally",e.accentColor)}
        </div>
        <div class="u1-hero-speech-copy">
          <div class="u1-hero-speech-who">${o(e.sect)} ${o(e.name)}</div>
          <div class="u1-hero-speech-line">“${o(t)}”</div>
        </div>
      </div>
    `,this.speechSlot.style.display="flex";const a=this.speechSlot.querySelector('[data-ref="heroSpeechAvatar"]'),r=()=>{if(!a||!a.isConnected||a.querySelector("img"))return;const s=Ye(`${e.characterId}_face`)??Ye(e.characterId);if(!s)return;const n=document.createElement("img");n.className="u1-dlg-portrait-img",n.alt=e.name,n.decoding="async",n.onload=()=>{a.classList.add("has-img"),a.querySelector(".u1-dlg-crest-svg")?.remove()},n.onerror=()=>n.remove(),n.src=s,a.appendChild(n)};this.speechUnsub=Et(r),this.speechTimer=window.setTimeout(()=>{this.hideHeroSpeech()},Math.max(2e3,e.durationMs??3200))}clearBoxTypeTimer(){this.boxTypeTimer!==null&&(window.clearInterval(this.boxTypeTimer),this.boxTypeTimer=null)}hideDialogue(){this.clearBoxTypeTimer(),this.boxTimer!==null&&(window.clearTimeout(this.boxTimer),this.boxTimer=null),this.boxUnsub&&(this.boxUnsub(),this.boxUnsub=null),this.boxSlot.style.display="none",this.boxSlot.innerHTML=""}hideHeroSpeech(){this.speechTimer!==null&&(window.clearTimeout(this.speechTimer),this.speechTimer=null),this.speechUnsub&&(this.speechUnsub(),this.speechUnsub=null),this.speechSlot.style.display="none",this.speechSlot.innerHTML=""}hideAll(){this.hideDialogue(),this.hideHeroSpeech()}destroy(){this.hideAll(),this.el.remove()}}let Ft=null,pn=null,Qo=!1;function di(i){if(Ft)return Ft;const e=i?.story;if(e&&typeof e=="object")return Ft=e,Ft;if(typeof window<"u"){const t=window.__GUPA_STORY_DATA__;if(t&&typeof t=="object")return Ft=t,Ft}return null}async function wa(i){const e=di(i);return e||(Qo?Ft:(pn||(Qo=!0,pn=fetch("./data/story.json",{cache:"no-store"}).then(t=>t.ok?t.json():null).then(t=>(t&&typeof t=="object"&&(Ft=t),Ft)).catch(()=>null)),pn))}function Gt(i){const e=String(i||"").trim();if(!e)return[];const t=e.split(/\r?\n/).map(n=>n.trim()).filter(Boolean);if(t.length>=2)return t.slice(0,3);const a=t[0]??e;if(a.length<=24)return[a];const r=a.split(/(?<=[.?!…])\s+/).map(n=>n.trim()).filter(Boolean);if(r.length>=2&&r.length<=3)return r;if(a.length>48){const n=Math.round(a.length/3),c=gn(a,n),l=a.slice(c).trim(),u=gn(l,Math.round(l.length/2));return[a.slice(0,c).trim(),l.slice(0,u).trim(),l.slice(u).trim()].filter(Boolean)}const s=gn(a,Math.round(a.length/2));return[a.slice(0,s).trim(),a.slice(s).trim()].filter(Boolean)}function gn(i,e){let t=-1,a=1/0;for(let r=Math.max(6,e-10);r<Math.min(i.length-4,e+10);r++){const s=i[r];if(s===","||s==="·"||s===" "){const n=Math.abs(r-e)+(s===","?-2:0);n<a&&(a=n,t=r+1)}}return t>0?t:e}function Oi(i,e,t){if(!Array.isArray(i))return[];const a=s=>{if(t)return t.endsWith("_end")?t:`${t}_${s+1}`},r=[];return i.forEach((s,n)=>{if(typeof s=="string"&&s.trim()){r.push({id:`${e}_${n+1}`,imageKey:a(n),lines:Gt(s)});return}if(!s||typeof s!="object")return;const c=s,l=Array.isArray(c.lines)?c.lines.map(g=>String(g??"").trim()).filter(Boolean):typeof c.text=="string"?Gt(c.text):typeof c.body=="string"?Gt(c.body):[];if(l.length===0)return;const u=typeof c.imageKey=="string"?c.imageKey:typeof c.image=="string"?c.image.replace(/^.*\/|\.[^.]+$/g,""):a(n);r.push({id:typeof c.id=="string"?c.id:`${e}_${n+1}`,imageKey:u,lines:l.slice(0,3),speaker:typeof c.speaker=="string"?c.speaker:void 0,speakerId:typeof c.speakerId=="string"?c.speakerId:void 0,mood:c.mood==="dawn"||c.mood==="blood"||c.mood==="sect"||c.mood==="ink"?c.mood:void 0})}),r}function co(i,e){if(!i?.chapters)return null;if(Array.isArray(i.chapters))return i.chapters.find(r=>r&&(r.id===e||r.stageId===e))??null;const t=i.chapters[e];return t&&typeof t=="object"?t:null}const _n={huashan:"매화가 지기 전에 이 붉은 밤을 베어 끝내겠다.",shaolin:"산문을 짓밟는 마의 무리, 이 봉 끝으로 물리치리라.",gaibang:"술기운보다 뜨거운 타구봉 맛을 단단히 보여 주마.",wudang:"흔들리지 않는 태극의 흐름으로 저 어둠을 되돌려 주겠다.",emei:"금정의 불광이 꺼지지 않는 한, 단 한 발도 물러서지 않는다.",zhongnan:"일곱 별의 검진이 이미 펼쳐졌다. 누구도 넘지 못한다.",qingcheng:"바람보다 빠른 청성의 검으로 저들의 숨통을 끊겠다.",diancang:"햇살처럼 꿰뚫는 점창의 일검, 어둠 따윈 두렵지 않다.",kongtong:"부서질지언정 물러섬은 없다. 정면으로 깨부숴 주마.",kunlun:"설산의 냉기가 검끝에 서렸다. 모두 얼려 잠재워 주겠다."},rc={ch01:"화산 매화림의 불길은 잦아들었으나, 낙양 밤 저잣거리 쪽 하늘에 더 짙은 혈운이 피어오르고 있었다.",ch02:"낙양 저잣거리의 비명이 멈춘 새벽, 숭산 소림 산문에서 다급한 범종 소리가 울려 퍼졌다.",ch03:"소림의 금종이 어둠을 떨쳐 낸 순간, 무당 해검지 너머로 음양의 기운이 일그러졌다.",ch04:"무당 해검지의 검기가 고요히 가라앉자, 아미 금정을 뒤덮는 검은 독안개가 시야를 가렸다.",ch05:"금정의 독안개가 흩어진 뒤, 종남 천년 고묘의 봉인이 깨어지는 낮은 울림이 땅을 흔들었다.",ch06:"고묘의 어둠을 잠재운 발걸음 너머, 청성 대숲 위로 붉은 나비 떼가 일제히 날아올랐다.",ch07:"청성 대숲에 다시 바람이 돌기 시작하자, 점창 창산 호수 건너편에서 무수한 시위가 당겨졌다.",ch08:"창산 호수의 화살비가 멎은 새벽녘, 공동 붉은 협곡을 울리는 거대한 진동이 몰려왔다.",ch09:"공동 협곡의 바위 먼지가 가라앉자, 곤륜 설산 꼭대기에 혈천 좌사의 검은 깃발이 섰다.",ch10:"혈천 좌사를 꺾고 넘어선 설산 너머, 드디어 백 년의 혈월 봉인지가 모습을 드러냈다.",ch11:"열 산문을 잇던 붉은 달빛이 마침내 부서지고, 강호 전역에 첫 새벽빛이 번져 나갔다."};function On(i,e,t,a){const r=we.find(m=>m.id===i)??we[0],s=t.characters[e]??ae[e]??ae.huashan,n=di(t),c=co(n,i);let l=Oi(c?.introCuts??c?.intro??c?.cuts,`${i}_intro`,i);const u=c?.sectSpecialIntro;if(u&&typeof u=="object"&&u.sect===e&&Array.isArray(u.lines)){const m=u.lines.map(v=>String(v??"").trim()).filter(Boolean);m.length>0&&l.push({id:`${i}_sect_special`,imageKey:`${i}_3`,lines:m.slice(0,3),speaker:typeof u.speaker=="string"?u.speaker:s.name,speakerId:e,mood:"sect"})}l.length===0&&(l=[1,2,3].map(m=>{const v=`story.${i}.cut${m}`,w=a(v),h=w&&w!==v?w:m===1&&i==="ch01"?"어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.":m===1?`${r.order}장 ${r.name}. 붉은 달빛이 산문을 덮쳤다.`:m===2?`마두 ${r.bossName}의 무리가 사방에서 밀려온다.`:`${s.sect} ${s.name}, 동이 틀 때까지 이 자리를 지켜 내라.`;return{id:`${i}_intro_${m}`,imageKey:`${i}_${m}`,lines:Gt(h),mood:m===1?"blood":m===3?"sect":"ink"}}));let g=Oi(c?.outroCuts??c?.outro??c?.endingCuts,`${i}_outro`,`${i}_end`);if(g.length===0){const m=`story.${i}.outro`,v=a(m),w=v&&v!==m?v:`${r.bossName}이 쓰러지자 ${r.name}을 덮던 붉은 안개가 서서히 걷혔다.`,h=rc[i]??`${s.sect} ${s.name}은 검을 갈무리하고 다음 산문으로 발걸음을 옮겼다.`;g=[{id:`${i}_outro_1`,imageKey:`${i}_end`,lines:Gt(w),mood:"dawn"},{id:`${i}_outro_2`,imageKey:`${i}_end`,lines:Gt(h),mood:"dawn"}]}const b={..._n};if(n?.openingLines&&typeof n.openingLines=="object")for(const[m,v]of Object.entries(n.openingLines))typeof v=="string"&&v.trim()&&(b[m]=ba(v));const x=c?.sectOpenings??c?.openingLines??c?.characterLines;if(x&&typeof x=="object"&&!Array.isArray(x))for(const[m,v]of Object.entries(x))typeof v=="string"&&v.trim()&&(b[m]=ba(v));const f=typeof c?.startLine=="string"&&c.startLine.trim()||b[e]||_n[e]||`${r.name}, 동이 틀 때까지 지켜 내겠다.`;return{stageId:i,order:r.order,title:r.name,intro:l,outro:g,startLines:b,defaultStartLine:f}}function ba(i,e){let t=String(i||"").trim();if(e&&t.startsWith(e))t=t.slice(e.length).replace(/^\s*[:：]\s*/,"");else{const a=t.indexOf(":");a>0&&a<=12&&(t[a+1]===" "||t[a+1]==='"'||t[a+1]==="“")&&(t=t.slice(a+1).trim())}return t.replace(/^["'“”‘’]+|["'“”‘’]+$/g,"").trim()}function Ks(i){const e=[i];return i.startsWith("elite_")&&e.push(i.replace(/^elite_/,"miniboss_")),i.startsWith("miniboss_")&&e.push(i.replace(/^miniboss_/,"elite_")),e}function fn(i){return typeof i=="string"?i.trim():Array.isArray(i)?i.map(e=>String(e??"").trim()).filter(Boolean).slice(0,2).join(" "):""}function _a(i,e,t,a,r,s){const n=di(a),c=co(n,t),l=Ks(i);let u="",g="",b="",x="";const f=i.startsWith("boss_");if(c){const L=c.boss;if(L&&typeof L=="object"&&(f||L.enemyId===i||L.name===e)){const C=L.introCut;if(C&&Array.isArray(C.lines)){const k=C.lines.map(D=>String(D??"").trim()).filter(Boolean);u=k.find(D=>D.includes(":")||D.includes('"')||D.includes("“"))??k.slice(-2).join(" ")}typeof L.phase2Line=="string"&&(g=L.phase2Line),typeof L.phase3Line=="string"&&(b=L.phase3Line),x=fn(L.deathLines??L.defeatLines)}if(!u&&Array.isArray(c.midBosses)){const C=c.midBosses.find(k=>k&&(l.includes(String(k.enemyId??""))||e&&String(k.name??"")===e));C&&(u=fn(C.appearLines??C.preLine),x=fn(C.deathLines??C.defeatLines))}}const m=n?.dialogues?.[i]??n?.bossDialogues?.[i]??null,v=a.enemies[i],w=r(f?`story.${t}.bossLine`:`story.${t}.${i}.appear`),h=f?r(`story.${t}.bossPhase2Line`):"",I=f?r(`story.${t}.bossPhase3Line`):"",y=r(f?`story.${t}.bossDeathLine`:`story.${t}.${i}.defeat`),B=ba(u||typeof m?.appear=="string"&&m.appear||typeof m?.intro=="string"&&m.intro||s&&s.trim()||(w&&!w.startsWith("story.")?w:"")||(v?.introLine??"")||(f?"붉은 달이 뜬 오늘 밤, 이 산문을 무너뜨리러 왔다.":"감히 내 앞을 막아서느냐. 네 실력을 시험해 주마."),e),q=ba(g||typeof m?.phase2=="string"&&m.phase2||(h&&!h.startsWith("story.")?h:"")||(v?.phase2?.line??"")||(f?"이제부터가 진짜다. 혈월의 기운을 남김없이 쏟아 붓겠다.":""),e),M=ba(b||typeof m?.phase3=="string"&&m.phase3||(I&&!I.startsWith("story.")?I:"")||"",e),$=ba(x||typeof m?.defeat=="string"&&m.defeat||typeof m?.death=="string"&&m.death||(y&&!y.startsWith("story.")?y:"")||(v?.defeatLine??"")||(f?"이럴 수가… 젊은 제자 하나에게 이 밤을 빼앗기다니.":"크윽… 산문의 기세가 이토록 거셀 줄이야."),e);return{appear:B,phase2:q||void 0,phase3:M||void 0,defeat:$}}const Xo={huashan:{title:"화산 매화림의 새벽",lines:["서하는 검에 맺힌 마지막 핏방울을 털어 내고 매화 나무 아래 고개를 숙였다.","부러진 나뭇가지 끝마다 새 봉오리가 돋아나며 화산의 아침을 알렸다."]},shaolin:{title:"숭산에 울린 첫 범종",lines:["혜강은 금강봉을 내려놓고 산문 앞 부서진 석등을 정성스레 바로 세웠다.","이윽고 숭산 골짜기마다 맑은 새벽 범종 소리가 길게 울려 퍼졌다."]},gaibang:{title:"낙양 저잣거리의 웃음",lines:["막동은 타구봉을 어깨에 메고 텅 빈 표주박을 흔들며 호탕하게 웃었다.","밤새 문을 걸어 잠갔던 백성들이 하나둘 나와 그의 이름을 불렀다."]},wudang:{title:"해검지에 비친 아침 해",lines:["청허는 검을 칼집에 들이며 잔잔해진 해검지 수면을 오래도록 바라보았다.","흐트러졌던 음양의 숨결이 다시 고요한 태극의 궤도로 돌아왔다."]},emei:{title:"아미 금정의 맑은 종소리",lines:["연화는 독안개가 걷힌 금정 난간에 서서 밤새 다친 사매들의 상처를 돌보았다.","구름 바다 너머로 번진 금빛 햇살이 아미의 검을 따뜻하게 비추었다."]},zhongnan:{title:"별빛이 남긴 검진의 자취",lines:["윤도는 고묘 입구에 새 봉인 부적을 붙이고 마지막 일곱 번째 검을 거두었다.","어둠이 물러간 종남산 자락에 맑은 솔바람이 불어왔다."]},qingcheng:{title:"대숲을 스치는 청풍",lines:["소율은 대나무 잎에 맺힌 이슬을 털며 조용히 산길로 내려섰다.","그가 지나간 자리에는 바람 소리만 남아 평온한 아침을 지켰다."]},diancang:{title:"창산 호수의 첫 햇살",lines:["위진은 호숫가 바위에 앉아 낡은 검집을 닦으며 수평선을 바라보았다.","물결 위로 쏟아진 아침 햇살이 점창의 검기처럼 눈부시게 반짝였다."]},kongtong:{title:"붉은 협곡의 바위 맹세",lines:["철우는 상처투성이 주먹을 풀어 쥐고 무너진 협곡 길을 힘차게 정리했다.","공동의 기개는 그 어떤 마도의 폭풍에도 끝내 꺾이지 않았다."]},kunlun:{title:"설산 꼭대기의 하얀 숨결",lines:["설아는 얼어붙은 설산 마루에서 남쪽 열 산문을 향해 조용히 예를 올렸다.","만년설 위로 내려앉은 아침 햇빛이 긴 밤의 끝을 조용히 증언했다."]}};function Ws(i,e){const t=we.length,a=we.filter(g=>i.clearedStages[g.id]?.cleared).length,r=ht(e.characters),s=r.length,n=r.filter(g=>i.unlockedCharacters.includes(g.id)).length,c=i.clearedStages.ch11?.clearedCharacters??[],l=r.filter(g=>c.includes(g.id)).length,u=l>=s;return{unlocked:u,title:u?"진엔딩 해금 — 열한 번째 등불":"진엔딩 해금 조건",summary:u?"열 문파 전원 11장 돌파 달성 — 숨겨진 진실이 열렸습니다.":`열 문파 전원 11장 돌파 (${l}/${s}) · 전체 장 돌파 (${a}/${t})`,clearedChapters:a,totalChapters:t,unlockedSects:n,totalSects:s,ch11ClearedSects:l}}function Zo(i,e,t){const a=di(e),r=a?.ending,s=a?.endings,n=s?.normal,c=s?.true,l=typeof n?.title=="string"&&n.title.trim()||"새벽은 왔으나",u=typeof c?.title=="string"&&c.title.trim()||"열한 번째 등불";let g=Oi(n?.cuts??r?.cuts??r?.normalCuts??r?.normal,"ending_normal","ending");if(g.length===0){const y=t("story.ch11.outro");g=[{id:"ending_1",imageKey:"ending_1",lines:Gt(y&&y!=="story.ch11.outro"?y:"혈천교주가 쓰러지자 하늘을 덮던 붉은 달이 산산이 흩어지고, 열 산문 위로 맑은 아침 해가 떠올랐다."),mood:"dawn"},{id:"ending_2",imageKey:"ending_2",lines:["네 방향 봉인 기둥에서 타오르던 검은 불꽃이 일제히 꺼졌다.","백 년을 짓누르던 혈월의 저주가 마침내 힘을 잃고 재가 되어 흩어졌다."],mood:"dawn"},{id:"ending_3",imageKey:"ending_3",lines:["폐관에 들었던 열 산문의 장문인과 장로들이 굳게 닫혔던 문을 열고 나왔다.","밤새 산문을 지켜 낸 젊은 제자들 앞에 그들은 말없이 깊이 고개를 숙였다."],mood:"sect"},{id:"ending_4",imageKey:"ending_4",lines:["화산에서 곤륜까지, 쓰러진 사형과 다친 백성들이 서로를 부축하며 일어섰다.","길고 붉었던 밤은 끝났고, 구파일방의 이름은 다시 한 뜻으로 묶였다."],mood:"dawn"},{id:"ending_5",imageKey:"ending_5",lines:["백 년의 봉인은 이전보다 더욱 굳건히 세워졌다.","강호의 아침 바람 속에 매화 향기와 맑은 종소리가 고요히 퍼져 나간다."],mood:"dawn"}]}let b=Oi(c?.cuts??r?.trueCuts??r?.true,"ending_true","ending_true");b.length===0&&(b=[{id:"ending_true_1",imageKey:"ending_true_1",lines:["열 문파의 제자들이 모두 한자리에 모여 깨진 봉인석 위에 검과 봉을 겹쳐 놓았다.","어느 한 문파의 공이 아닌, 강호 열 산문이 함께 지켜 낸 진정한 새벽이었다."],mood:"dawn"}]);const x={},f=ht(e?.characters??{}),m=r?.sectEpilogues&&typeof r.sectEpilogues=="object"?r.sectEpilogues:null,v=a?.characters&&!Array.isArray(a.characters)?a.characters:null;for(const y of f){const B=v?.[y.id],q=m?.[y.id]??B?.epilogue;let M=Xo[y.id]?.title??`${y.sect}의 아침`,$=Xo[y.id]?.lines??[`${y.sect} ${y.name}은 긴 밤을 건너온 검을 거두고 조용히 새벽 하늘을 올려다보았다.`];if(typeof q=="string"&&q.trim())$=Gt(q);else if(q&&typeof q=="object"){const L=q;if(typeof L.title=="string"&&L.title.trim()&&(M=L.title.trim()),Array.isArray(L.lines)){const C=L.lines.map(k=>String(k??"").trim()).filter(Boolean);C.length>0&&($=C)}else typeof L.text=="string"&&L.text.trim()&&($=Gt(L.text))}x[y.id]={characterId:y.id,sect:y.sect,name:y.name,title:M,lines:$}}const w=c?.unlockCondition,h=typeof w?.desc=="string"&&w.desc.trim()||typeof n?.unlockHint=="string"&&n.unlockHint.trim()||typeof r?.trueCondition=="string"&&r.trueCondition.trim()||"열 문파 전원 11장 돌파 시 해금",I=Array.isArray(s?.credits)?s.credits.map(y=>String(y??"").trim()).filter(Boolean):["구파일방: 혈월의 밤","열 산문을 지켜 낸 모든 제자께 감사를 전합니다."];if(!x[i]){const y=ae[i]??ae.huashan;x[i]={characterId:y.id??i,sect:y.sect,name:y.name,title:`${y.sect}의 새벽`,lines:[`${y.sect} ${y.name}은 붉은 달이 진 하늘 아래 첫 새벽을 맞이했다.`]}}return{normalTitle:l,trueTitle:u,normalCuts:g,trueCuts:b,sectEpilogues:x,trueConditionLabel:h,creditsLines:I}}const lc=[{id:"senior_huashan",sectId:"huashan",sect:"화산파",name:"진우",stageId:"ch01",roleTitle:"화산파 사형",bio:"서하보다 먼저 산문을 지키다 부상을 입은 화산 대사형. 구출되면 검을 들어 함께 싸운다.",quote:"늦지 않았구나, 사제. 이제 등을 맡기마.",color:"#e58aa5"},{id:"senior_gaibang",sectId:"gaibang",sect:"개방",name:"장걸",stageId:"ch02",roleTitle:"개방 사형",bio:"낙양 밤 저잣거리의 백성들을 대피시키다 포위된 의협심 깊은 개방 제자.",quote:"백성들 먼저 보냈다. 이제 놈들을 쓸어 버리자.",color:"#7ab356"},{id:"senior_shaolin",sectId:"shaolin",sect:"소림사",name:"혜명",stageId:"ch03",roleTitle:"소림사 사형",bio:"숭산 산문 앞을 홀로 버티던 소림 무승. 단단한 봉술로 적의 진형을 무너뜨린다.",quote:"나무아미타불. 마의 무리를 여기서 멈추리라.",color:"#f0ae4a"},{id:"senior_wudang",sectId:"wudang",sect:"무당파",name:"청현",stageId:"ch04",roleTitle:"무당파 사형",bio:"해검지의 진법을 고치다 적에게 둘러싸인 무당의 침착한 검객.",quote:"흐름을 되찾았다. 태극의 검으로 길을 열겠다.",color:"#6ba8e5"},{id:"senior_emei",sectId:"emei",sect:"아미파",name:"소청",stageId:"ch05",roleTitle:"아미파 사저",bio:"독안개 속에서 다친 제자들을 보호하던 아미의 강인한 사저.",quote:"고맙소. 아미의 불광은 아직 꺼지지 않았소.",color:"#c59be8"},{id:"senior_zhongnan",sectId:"zhongnan",sect:"종남파",name:"도현",stageId:"ch06",roleTitle:"종남파 사형",bio:"천년 고묘의 봉인석을 지키던 종남의 진법사.",quote:"진법이 무너지기 전에 와 주었군. 함께 막자.",color:"#7dd3c7"},{id:"senior_qingcheng",sectId:"qingcheng",sect:"청성파",name:"송운",stageId:"ch07",roleTitle:"청성파 사형",bio:"대숲 매복에 걸려 홀로 싸우던 청성의 쾌검수.",quote:"숨통이 트였군. 바람처럼 몰아쳐 주마.",color:"#58b38c"},{id:"senior_diancang",sectId:"diancang",sect:"점창파",name:"검청",stageId:"ch08",roleTitle:"점창파 사형",bio:"창산 호수의 화살비를 막아 내며 나루터를 지키던 점창 사형.",quote:"화살비쯤이야. 햇살처럼 단숨에 뚫고 나가자.",color:"#f2c14e"},{id:"senior_kongtong",sectId:"kongtong",sect:"공동파",name:"석철",stageId:"ch09",roleTitle:"공동파 사형",bio:"무너지는 협곡에서 퇴로를 열다 고립된 공동의 철권 무사.",quote:"아직 두 주먹이 성하다. 정면으로 박살 내자.",color:"#d97757"},{id:"senior_kunlun",sectId:"kunlun",sect:"곤륜파",name:"백설",stageId:"ch10",roleTitle:"곤륜파 사형",bio:"눈보라 속 설산 관문을 지키던 곤륜의 한빙 검객.",quote:"설산의 냉기가 다시 깨어났다. 끝까지 함께하겠다.",color:"#93c5fd"}];function cc(i,e){const t=[],a=ht(i.characters),r=di(i),s=r?.characters&&!Array.isArray(r.characters)?r.characters:null,n=r?.allies??null,c=r?.antagonists??null;for(const l of a){const u=s?.[l.id],g=`sect.${l.id}.quote`,b=e(g),x=`sect.${l.id}.intro`,f=e(x),m=Array.isArray(u?.bioLines)?u.bioLines.map(I=>String(I??"").trim()).filter(Boolean):[],v=typeof u?.personality=="string"?u.personality.trim():"",w=m.length>0?m.slice(0,2).join(" "):v,h=typeof u?.title=="string"?u.title.trim():"";t.push({id:l.id,category:"protagonist",name:typeof u?.name=="string"&&u.name.trim()||l.name,sectOrPlace:l.sect,roleTitle:h||l.title||`${l.sect} 제자`,bio:w||(f&&f!==x?f:l.playstyle??""),quote:ba(b&&b!==g?b:_n[l.id]??l.playstyle??""),portraitKey:l.id,accentColor:l.color,meetHint:`${l.sect} 해금 시 기록이 열립니다`})}for(const l of lc){const u=we.find(I=>I.id===l.stageId)?.order??1,g=we.find(I=>I.id===l.stageId)?.name??"",b=n?.[l.sectId],x=e(`event.ally.${l.stageId}.name`),f=e(`event.ally.${l.stageId}.riseLine`),m=typeof b?.name=="string"&&b.name.trim()||(x&&!x.startsWith("event.ally.")?x:`${l.sect} ${l.name}`),v=typeof b?.title=="string"&&b.title.trim()||l.roleTitle,w=typeof b?.bio=="string"&&b.bio.trim()||l.bio,h=typeof b?.line=="string"&&b.line.trim()||(f&&!f.startsWith("event.ally.")?f:l.quote);t.push({id:l.id,category:"senior",name:m,sectOrPlace:`${u}장 · ${g}`,roleTitle:v,bio:w,quote:h,stageId:l.stageId,portraitKey:l.sectId,accentColor:l.color,meetHint:`${u}장 사형 구출 또는 돌파 시 열립니다`})}for(const l of we){const u=co(r,l.id),g=Array.isArray(u?.midBosses)?u.midBosses:[],x=ci(l.id,i.stages,i.enemies).filter(f=>f.kind==="midboss").slice(0,2);for(let f=0;f<2;f++){const m=x[f],v=g[f],w=f===0?"a":"b",h=typeof v?.enemyId=="string"&&v.enemyId||`miniboss_${l.id}_${w}`,y=(m?.name?Object.entries(i.enemies).find(([,k])=>k&&k.name===m.name)?.[0]:void 0)||`elite_${l.id}_${w}`,B=i.enemies[y],q=c?.[h]??c?.[y],M=typeof q?.name=="string"&&q.name.trim()||typeof v?.name=="string"&&v.name.trim()||m?.name||B?.name||`${l.order}장 소두목 ${f+1}`,$=typeof q?.title=="string"&&q.title.trim()||typeof v?.title=="string"&&v.title.trim()||`${Math.round((m?.atSec??(f===0?180:360))/60)}분 소두목`,L=Array.isArray(q?.loreLines)?q.loreLines.map(k=>String(k??"").trim()).filter(Boolean):[],C=_a(y,M,l.id,i,e);t.push({id:y,category:"miniboss",name:M,sectOrPlace:`${l.order}장 · ${l.name}`,roleTitle:$,bio:L.length>0?L.join(" "):`${l.order}장 ${l.name}에 출현해 앞길을 가로막는 혈천교 정예 소두목입니다.`,quote:C.appear,stageId:l.id,portraitKey:y,accentColor:"#f59e0b",meetHint:`${l.order}장 ${l.name}에서 조우 시 열립니다`})}}for(const l of we){const g=i.stages[l.id]?.boss||`boss_ch${String(l.order).padStart(2,"0")}`,b=i.enemies[g],x=c?.[g],f=typeof x?.name=="string"&&x.name.trim()||b?.name||l.bossName,m=typeof x?.title=="string"&&x.title.trim()||(l.order===11?"혈천교 교주":`${l.order}장 마두`),v=Array.isArray(x?.loreLines)?x.loreLines.map(h=>String(h??"").trim()).filter(Boolean):[],w=_a(g,f,l.id,i,e);t.push({id:g,category:"boss",name:f,sectOrPlace:`${l.order}장 · ${l.name}`,roleTitle:m,bio:v.length>0?v.join(" "):l.storyLine,quote:w.appear,stageId:l.id,portraitKey:g,accentColor:l.order===11?"#ff4a42":"#e05252",meetHint:`${l.order}장 ${l.name}에서 조우 시 열립니다`})}return t}function hn(i,e){const t=e.onboarding.metCharacters??[],a=Ks(i.id);if(a.some(r=>t.includes(r)))return!0;if(i.category==="protagonist")return e.unlockedCharacters.includes(i.id)||!!e.characterMastery[i.id]?.runs;if(i.category==="senior"){const r=i.stageId?!!e.clearedStages[i.stageId]?.cleared:!1,s=(e.stats.eventSuccessCounts?.ally??0)>0;return r||i.stageId==="ch01"&&s}return i.category==="miniboss"||i.category==="boss"?!!(a.some(r=>e.discoveredEnemies.includes(r))||i.stageId&&e.clearedStages[i.stageId]?.cleared):!1}const Jo=300,dc=400;function uc(i,e){const t=i%3;return t===0?`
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
        <circle cx="195" cy="412" r="118" fill="#ffd98a" opacity="0.42"/>
        <path d="M-10 470 L78 356 L158 418 L244 334 L334 402 L405 362 L405 640 L-10 640 Z" fill="#141422"/>
      </svg>
    `:t===1?`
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
          <stop offset="0%" stop-color="#243a62"/>
          <stop offset="48%" stop-color="${o(e)}" stop-opacity="0.58"/>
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
      </g>
      <path d="M-10 475 L102 382 L195 432 L292 368 L405 426 L405 640 L-10 640 Z" fill="#131624"/>
    </svg>
  `}function Vs(i){return`
    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${o(i("ui.credits.openSourceTitle"))}</div>
      <div class="u1-credits-item"><strong>pixelfx</strong><span>도트 검기·불꽃·번개 전투 이펙트 시트 생성 (MIT)</span></div>
      <div class="u1-credits-item"><strong>PixelOE</strong><span>외곽선 보존 도트화 변환 파이프라인 (Apache-2.0)</span></div>
      <div class="u1-credits-item"><strong>sprite-gen</strong><span>문파 제자·적·소품 스프라이트 제작 도구</span></div>
      <div class="u1-credits-item"><strong>2dimg2motion</strong><span>원화 기반 걷기·공격 2D 동작 프레임 생성</span></div>
      <div class="u1-credits-item"><strong>sprite-stacking</strong><span>2D 적층 기반 3D 입체 석등·기둥 표현</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${o(i("ui.credits.fontsTitle"))}</div>
      <div class="u1-credits-item"><strong>Pretendard Variable</strong><span>본문·HUD·표 글꼴 · SIL Open Font License 1.1</span></div>
      <div class="u1-credits-item"><strong>Yeon Sung (연성)</strong><span>붓글씨 타이틀·마두 이름 · SIL Open Font License 1.1</span></div>
    </div>

    <div class="u1-credits-block">
      <div class="u1-credits-group-title">${o(i("ui.credits.engineTitle"))}</div>
      <div class="u1-credits-item"><strong>Three.js · Vite · TypeScript</strong><span>WebGL2 HD-2D 렌더러 및 빌드 (MIT / Apache-2.0)</span></div>
    </div>
  `}function pc(i,e,t,a=!1,r){const s=r?.characterId||r?.save?.selectedCharacterId||"huashan",n=r?.data?.characters[s]??ae[s]??ae.huashan,c=n.color,l=qt(c,.36),u=Wt(c),g=oa(),b=r?.save&&r?.data?Ws(r.save,r.data):null,x=()=>{const $=Zo(s,r?.data,e),L=$.normalCuts.map(k=>({cut:k,tag:e("ui.ending.epilogueTag")||"혈월의 끝 · 새벽"})),C=$.sectEpilogues[s];if(C&&L.push({cut:{id:`ending_epilogue_${s}`,imageKey:`ending_${s}`,lines:C.lines,speaker:`${C.sect} ${C.name} · ${C.title}`,mood:"sect"},tag:`문파 후일담 · ${C.sect}`,isSectEpilogue:!0}),b?.unlocked&&$.trueCuts.length>0)for(const k of $.trueCuts)L.push({cut:k,tag:"진엔딩 · 열 산문의 새벽",isTrueEndingCut:!0});return L};let f=x(),m=0,v=a,w=!1,h=!1,I=performance.now(),y=null,B=null;oo(["ending_1","ending_2","ending_3","ending_4","ending_5",`ending_${s}`,"ch11_3","ch11_1"]);const q=()=>{y!==null&&(window.clearTimeout(y),y=null),B!==null&&(window.cancelAnimationFrame(B),B=null)};r?.data&&wa(r.data).then($=>{if(!$||!i.isConnected||v||m>0)return;const L=x();JSON.stringify(L)!==JSON.stringify(f)&&(f=L,M(!1))});function M($=!1){if(q(),!v){const F=f[m]??f[0],_=m===f.length-1,S=Math.max(1,f.filter(ge=>!ge.isSectEpilogue&&!ge.isTrueEndingCut).length),E=f.filter(ge=>ge.isTrueEndingCut),U=F.isSectEpilogue?"후일담":F.isTrueEndingCut?`진엔딩 ${Math.max(1,E.indexOf(F)+1)} / ${E.length}`:`${m+1} / ${S}`,H=Array.from({length:S},(ge,be)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${F.isSectEpilogue||F.isTrueEndingCut||be<m?"done":be===m?"active":""}"></div></div>`).join(""),V=F.cut.lines.length>0?F.cut.lines:[""],J=g.reduceMotion?0:Math.max(200,(V.length-1)*Jo+460);w=g.reduceMotion;const Z=V.map((ge,be)=>{const $e=g.reduceMotion?0:be*Jo;return`<span class="u1-story-brush-line ${g.reduceMotion?"revealed":""}" style="--line-delay:${$e}ms">${o(ge)}</span>`}).join(""),Q=F.isSectEpilogue?`<div class="u1-story-disciple-wrap">${Ce(n.id??s,c,n.secondaryColor,"hero",n.name,!1)}</div>`:"",de=m%2===0?"pan-a":"pan-b";i.innerHTML=`
        <div
          class="u1-screen u1-story-screen u1-story-v2 u1-ending-screen ${F.isTrueEndingCut?"is-true-ending":""}"
          style="--sect-color:${o(c)};--sect-glow:${l};--sect-contrast:${u}"
        >
          <div class="u1-story-stage" data-action="advance">
            <div class="u1-story-kenburns ${de}" data-ref="endingKenBurns">
              ${uc(m,c)}
            </div>
            ${Q}
            <div class="u1-story-vignette"></div>
            <div class="u1-story-ink-veil ${$&&!g.reduceMotion?"active":""}" aria-hidden="true"></div>
          </div>

          <header class="u1-story-top">
            <div class="u1-story-progress">${H}</div>
            <div class="u1-story-top-row">
              <span class="u1-story-chapter-tag">${o(F.tag)}</span>
              <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
                ${o(e("ui.story.skip")||"건너뛰기")}
              </button>
            </div>
          </header>

          <footer class="u1-story-band" data-action="advance">
            <div class="u1-story-band-meta">
              <span class="u1-story-step-num u1-tabular-num ${F.isSectEpilogue?"is-epilogue":""}">${o(U)}</span>
              <span class="u1-story-tap-hint">${o(_?e("ui.ending.toCredits")||"만든 이 보기":"누르면 다음으로 넘어갑니다")}</span>
            </div>
            ${F.cut.speaker?`<div class="u1-story-speaker-tag">${o(F.cut.speaker)}</div>`:""}
            <p class="u1-story-text u1-story-brush-box">${Z}</p>
            ${_?`<button type="button" class="u1-btn u1-btn-cta u1-story-final-btn" data-action="next">
                     <span>${o(e("ui.ending.toCredits")||"만든 이 보기")}</span>
                   </button>`:""}
          </footer>
        </div>
      `,lt(i),I=performance.now();const O=()=>{if(F.isSectEpilogue){const be=F.cut.imageKey?me(F.cut.imageKey):null;return be?{url:be,isBlurred:!1}:{url:me("ending_5")??me("ending_3")??me("ch11_3")??me("ch11_1"),isBlurred:!0}}return F.isTrueEndingCut?{url:(F.cut.imageKey?me(F.cut.imageKey):null)??me("ending_5")??me("ch11_3")??me("ch11_1"),isBlurred:!1}:{url:me(`ending_${m+1}`)??(F.cut.imageKey?me(F.cut.imageKey):null)??me("ch11_3")??me("ch11_1"),isBlurred:!1}},ie=O();h=!ie.url||zn(ie.url);const ne=i.querySelector('[data-ref="endingKenBurns"]');Et(()=>{if(!ne||!ne.isConnected||ne.querySelector("img"))return;const ge=O();if(!ge.url){h=!0;return}const be=document.createElement("img");be.className=`u1-story-photo ${ge.isBlurred?"is-blurred-ink":""}`,be.alt="",be.decoding="async";const $e=()=>{h=!0,be.classList.add("loaded")};be.onload=$e,be.onerror=()=>{h=!0,be.remove()},be.src=ge.url,ne.appendChild(be),be.complete&&be.naturalWidth>0&&$e()}),!w&&J>0&&(y=window.setTimeout(()=>{w=!0,y=null},J));const le=()=>{if(!(!h&&performance.now()-I<dc)){if(!w){w=!0,q(),i.querySelectorAll(".u1-story-brush-line").forEach(ge=>{ge.classList.add("revealed")});return}m<f.length-1?(m+=1,M(!0)):(v=!0,M(!1))}};i.querySelector('[data-action="skip"]')?.addEventListener("click",ge=>{ge.stopPropagation(),v=!0,M(!1)}),i.querySelector('[data-action="next"]')?.addEventListener("click",ge=>{ge.stopPropagation(),le()}),i.querySelectorAll('[data-action="advance"]').forEach(ge=>{ge.addEventListener("click",be=>{be.target?.closest("button")||le()})});return}const L=b?`
        <div class="u1-true-ending-card ${b.unlocked?"unlocked":""}" data-ref="trueEndingCard">
          <div class="u1-true-ending-head">
            <span class="u1-true-ending-pill">${b.unlocked?"진엔딩 달성":"진엔딩 조건"}</span>
            <strong>${o(b.title)}</strong>
          </div>
          <p class="u1-true-ending-desc u1-tabular-num">${o(b.summary)}</p>
        </div>
      `:"",C=Zo(s,r?.data,e),k=r?.data?C.sectEpilogues[s]:null,P=C.creditsLines.length>1?C.creditsLines.slice(1).join(" "):e("ui.credits.thanksLine"),D=k?`
        <div class="u1-credits-block u1-credits-epilogue">
          <div class="u1-credits-group-title">문파 후일담 · ${o(k.sect)} ${o(k.name)}</div>
          <div class="u1-credits-item">
            <strong>${o(k.title)}</strong>
            <span>${o(k.lines.join(" "))}</span>
          </div>
        </div>
      `:"";i.innerHTML=`
      <div class="u1-screen u1-modern-bg u1-credits-screen">
        <header class="u1-credits-hero">
          <div class="u1-credits-seal">${o(b?.unlocked?C.trueTitle:C.normalTitle)}</div>
          <h2 class="u1-credits-title">${o(e("ui.game.titleMain"))}</h2>
          <div class="u1-credits-sub">${o(e("ui.game.titleSub"))}</div>
          <p class="u1-credits-lead">${o(P)}</p>
        </header>

        <div class="u1-scroll-body u1-credits-scroll" data-ref="creditsScroll">
          ${L}
          ${D}
          ${Vs(e)}
          <div class="u1-credits-end-mark">— 구파일방: 혈월의 밤 —</div>
        </div>

        <footer class="u1-sticky-bottom u1-credits-foot">
          ${t.onGoResult?`<button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="result">
                   <span>${o(e("ui.ending.viewResult"))}</span>
                 </button>`:""}
          <button type="button" class="u1-btn ${t.onGoResult?"u1-btn-glass":"u1-btn-cta u1-grow"}" data-action="title">
            <span>${o(r?.isReplay?"목록으로 돌아가기":e("ui.result.goTitle"))}</span>
          </button>
        </footer>
      </div>
    `;const T=i.querySelector('[data-ref="creditsScroll"]');if(T&&!g.reduceMotion){let F=!1;const _=()=>{F=!0};T.addEventListener("pointerdown",_,{passive:!0}),T.addEventListener("wheel",_,{passive:!0}),T.addEventListener("touchstart",_,{passive:!0});let S=performance.now(),E=0;const U=H=>{if(F||!T.isConnected){B=null;return}const V=Math.min(.08,Math.max(0,(H-S)/1e3));S=H;const J=Math.max(0,T.scrollHeight-T.clientHeight);if(J>2&&T.scrollTop<J-1){if(E+=V*24,E>=1){const Z=Math.floor(E);T.scrollTop+=Z,E-=Z}B=window.requestAnimationFrame(U)}else B=null};window.setTimeout(()=>{!F&&T.isConnected&&(S=performance.now(),B=window.requestAnimationFrame(U))},900)}i.querySelector('[data-action="result"]')?.addEventListener("click",()=>{q(),t.onGoResult?.()}),i.querySelector('[data-action="title"]')?.addEventListener("click",()=>{q(),t.onGoTitle()})}M(!1)}function ka(i,e){try{if(typeof window<"u"){const r=new URLSearchParams(window.location.search);if(r.get("tournament")==="1")return!0;if(r.get("tournament")==="0")return!1;const s=window;if(typeof s.__game?.features?.tournament=="boolean")return s.__game.features.tournament;if(typeof s.__GUPA_FEATURES__?.tournament=="boolean")return s.__GUPA_FEATURES__.tournament;if(typeof s.features?.tournament=="boolean")return s.features.tournament}}catch{}const t=i?.features;if(typeof t?.tournament=="boolean")return t.tournament;const a=i?.meta?.features;return typeof a?.tournament=="boolean"?a.tournament:typeof e?.features?.tournament=="boolean"?e.features.tournament:!1}const Fa={huashan:{sectId:"huashan",name:"백운검 윤하",title:"매화검수",introLine:"꽃잎이 흩날리기 전에 승부를 가리겠소.",winLine:"검끝이 조금 더 빨랐을 뿐이오.",loseLine:"매화의 빈틈을 정확히 찔렀군. 훌륭한 검이었소.",styleDesc:"근접 돌진과 빠른 연속 베기로 파고드는 화산의 고수",skills:["huashan_piercePetal","huashan_petalStep","afterimage"]},shaolin:{sectId:"shaolin",name:"혜명 대사",title:"금강나한",introLine:"고요한 마음으로 한 수 청하겠소.",winLine:"마음이 흔들리지 않으면 방어도 무너지지 않는 법이오.",loseLine:"단단한 수비를 뚫어 냈소. 좋은 수련이었소.",styleDesc:"비무대 중앙을 버티며 근접 충격파로 반격하는 소림의 고수",skills:["shaolin_vajraSlam","shaolin_prayerBeads","lionRoar"]},gaibang:{sectId:"gaibang",name:"장삼",title:"취타장로",introLine:"술 한 잔 식기 전에 끝내 보세.",winLine:"하하, 술기운이 오르기도 전에 끝나 버렸구먼.",loseLine:"제법 매운 손맛이네. 다음엔 술부터 한 잔 나누세.",styleDesc:"화염 술병으로 길을 막고 난전으로 몰아붙이는 개방의 고수",skills:["gaibang_fireGourd","gaibang_dogFang","fistGale"]},wudang:{sectId:"wudang",name:"청운 도장",title:"태극검선",introLine:"서두르지 마세요. 흐르는 물이 바위를 이기는 법.",winLine:"힘으로 밀어붙인 틈을 되돌려 주었을 뿐이오.",loseLine:"태극의 흐름을 끝까지 읽어 냈군. 맑은 수였소.",styleDesc:"중거리에서 궤도 검기와 반격으로 흐름을 잡는 무당의 고수",skills:["wudang_cloudPalm","wudang_stillLotus","counterMirror"]},emei:{sectId:"emei",name:"정혜 사태",title:"금정선자",introLine:"자비로운 검이라 해도 끝은 가볍지 않소.",winLine:"차분히 거리를 지켜 낸 쪽이 끝내 웃는 법이오.",loseLine:"끈질긴 수비를 뚫고 들어왔군. 맑은 기운이 느껴졌소.",styleDesc:"중거리를 선회하며 회복과 지속 화력으로 압박하는 아미의 고수",skills:["emei_lotusRain","emei_bellAura","spiritWisp"]},zhongnan:{sectId:"zhongnan",name:"청송 진인",title:"칠성진주",introLine:"진법 안에 발을 들인 순간 이미 길은 정해졌소.",winLine:"발밑을 보지 못하면 검진 밖으로 나갈 수 없소.",loseLine:"검진의 눈을 정확히 깨뜨렸군. 진법을 아는 무인이오.",styleDesc:"바닥에 검진과 덫을 깔아 상대를 유인하는 종남의 고수",skills:["zhongnan_starFall","zhongnan_wireNet","caltropTrap"]},qingcheng:{sectId:"qingcheng",name:"유풍",title:"송풍검객",introLine:"바람의 끝을 잡을 수 있겠소.",winLine:"그림자만 베어서는 승부를 뒤집을 수 없소.",loseLine:"내 발걸음보다 한 박자 먼저 읽혔군. 쾌검이었소.",styleDesc:"빠른 경공으로 측면을 파고들며 치고 빠지는 청성의 고수",skills:["qingcheng_bambooSlice","qingcheng_mistStep","moonChakram"]},diancang:{sectId:"diancang",name:"서린",title:"창산저격",introLine:"눈을 깜빡이는 틈이면 충분하오.",winLine:"거리만 열리면 승부는 이미 끝난 것이오.",loseLine:"빛줄기를 뚫고 품까지 들어왔군. 만만치 않은 상대였소.",styleDesc:"먼 거리에서 직선 빛줄기로 꿰뚫고 밀쳐 내는 점창의 고수",skills:["diancang_fanRays","diancang_mirrorWard","flyingDagger"]},kongtong:{sectId:"kongtong",name:"강철산",title:"칠상권왕",introLine:"부러질 각오 없이 이 권을 맞지 마라.",winLine:"정면 승부에서 내 주먹을 버틸 자는 드물지.",loseLine:"호쾌한 싸움이었다. 네 뼈대는 인정해 주마.",styleDesc:"체력이 줄수록 거세게 밀어붙이는 정면 돌파형 공동의 고수",skills:["kongtong_quakeStomp","kongtong_ironUpper","earthCleave"]},kunlun:{sectId:"kunlun",name:"설화",title:"빙설검희",introLine:"찬 서리가 발목을 잡기 전에 물러서세요.",winLine:"발이 얼어붙은 뒤에는 어떤 검도 닿지 못하오.",loseLine:"눈보라를 정면으로 뚫어 냈군. 뜨거운 기세였소.",styleDesc:"외곽을 고속 선회하며 빙결 둔화로 발을 묶는 곤륜의 고수",skills:["kunlun_frostWave","kunlun_iceSpear","frostPalm"]}},Bt={roundDurationSec:90,fixedSkillLevel:4,sectSkillsPickCount:2,commonSkillsPickCount:1,masters:Fa,aiTiers:{qf:{id:"qf",roundName:"8강",difficultyLabel:"쉬움"},sf:{id:"sf",roundName:"4강",difficultyLabel:"보통"},final:{id:"final",roundName:"결승",difficultyLabel:"어려움"}},rewards:{qfExit:{silver:120,label:"8강 참가 보상"},sfExit:{silver:260,label:"4강 진출 보상"},runnerUp:{silver:480,label:"준우승 보상"},champion:{silver:850,label:"비무대회 우승 보상",titleTemplate:"비무대회 우승 · {sect}",grantSectSeal:!0},dailyFirstWinBonus:600,streakMilestones:[3,5,10]}};let Dt=null,mn=null;function jn(i){if(!i||typeof i!="object")return Bt;const e=i,t=e.bracket??{},a=e.masters??{},r={...Fa};for(const[n,c]of Object.entries(a)){if(!c||typeof c!="object")continue;const l=Fa[n];r[n]={sectId:c.sectId||n,name:c.name||l?.name||n,title:c.title||l?.title||"대표 고수",introLine:c.introLine||l?.introLine||"한 수 겨뤄 봅시다.",winLine:c.winLine||l?.winLine||"좋은 승부였습니다.",loseLine:c.loseLine||l?.loseLine||"훌륭한 실력입니다.",styleDesc:c.styleDesc||l?.styleDesc||"문파의 대표 고수",skills:Array.isArray(c.skills)&&c.skills.length>0?c.skills.map(String):l?.skills??[]}}const s=e.rewards??{};return{roundDurationSec:typeof t.roundDurationSec=="number"?t.roundDurationSec:90,fixedSkillLevel:typeof t.fixedSkillLevel=="number"?t.fixedSkillLevel:4,sectSkillsPickCount:typeof t.sectSkillsPickCount=="number"?t.sectSkillsPickCount:2,commonSkillsPickCount:typeof t.commonSkillsPickCount=="number"?t.commonSkillsPickCount:1,masters:r,aiTiers:Bt.aiTiers,rewards:{qfExit:s.qfExit??Bt.rewards.qfExit,sfExit:s.sfExit??Bt.rewards.sfExit,runnerUp:s.runnerUp??Bt.rewards.runnerUp,champion:s.champion??Bt.rewards.champion,dailyFirstWinBonus:typeof s.dailyFirstWinBonus=="number"?s.dailyFirstWinBonus:Bt.rewards.dailyFirstWinBonus,streakMilestones:Array.isArray(s.streakMilestones)?s.streakMilestones:Bt.rewards.streakMilestones}}}function Ia(i){if(Dt)return Dt;const e=i?.tournament;return e&&typeof e=="object"?(Dt=jn(e),Dt):Bt}async function gc(i){if(Dt)return Dt;const e=i?.tournament;return e&&typeof e=="object"?(Dt=jn(e),Dt):(mn||(mn=fetch("./data/tournament.json",{cache:"no-store"}).then(t=>t.ok?t.json():null).then(t=>(Dt=jn(t),Dt)).catch(()=>Bt)),mn)}function Ys(i,e){const t=[],a=[];for(const[r,s]of Object.entries(e.skills)){const n=s;if(n.kind!=="weapon")continue;const c=n.owner||n.sect;if(c===i){const l=e.characters[i];if(l&&l.startSkill===r)continue;t.push({id:r,name:n.name||r,icon:n.icon||r,desc:n.desc||"",isSect:!0})}else!c&&!n.isSectSkill&&a.push({id:r,name:n.name||r,icon:n.icon||r,desc:n.desc||"",isSect:!1})}if(t.length<2){const r=Fa[i]?.skills??[];for(const s of r.slice(0,2)){if(t.some(c=>c.id===s))continue;const n=e.skills[s];t.push({id:s,name:n?.name||s,icon:n?.icon||s,desc:n?.desc||"내 문파 고유 스킬",isSect:!0})}}return{sectSkills:t,commonSkills:a}}function Qs(i,e,t){const a=Ys(i,e),r=t.masters[i]??Fa[i],s=[];if(r)for(const c of r.skills)a.sectSkills.some(l=>l.id===c)&&s.length<2&&s.push(c);for(const c of a.sectSkills){if(s.length>=2)break;s.includes(c.id)||s.push(c.id)}let n="";if(r){const c=r.skills.find(l=>a.commonSkills.some(u=>u.id===l));c&&(n=c)}return!n&&a.commonSkills.length>0&&(n=a.commonSkills[0].id),{sectSkills:s,commonSkill:n}}function fc(i,e){const t=[...i];let a=e>>>0||1337;for(let r=t.length-1;r>0;r--){a=Math.imul(a,1664525)+1013904223>>>0;const s=a%(r+1),n=t[r];t[r]=t[s],t[s]=n}return t}function ga(i,e,t,a=Date.now()&268435455){const r=ht(e.characters),s=r.find(x=>x.id===i)??ae.huashan,n=s.id??i,c=r.filter(x=>x.id!==n),l=fc(c,a).slice(0,7),u={slotIdx:0,isPlayer:!0,sectId:n,sectName:s.sect,name:s.name,title:s.title||`${s.sect} 제자`,color:s.color},g=l.map((x,f)=>{const m=t.masters[x.id]??Fa[x.id];return{slotIdx:f+1,isPlayer:!1,sectId:x.id,sectName:x.sect,name:m?.name||x.name,title:m?.title||x.title||"대표 고수",color:x.color,master:m}}),b=Qs(n,e,t);return{seed:a,playerSectId:n,slots:[u,...g],roundIdx:0,qfWinners:[null,null,null,null],sfWinners:[null,null],champion:null,selectedSectSkills:b.sectSkills,selectedCommonSkill:b.commonSkill,history:[],finished:!1,wonChampionship:!1}}function Da(i){return i.roundIdx===0?i.slots[1]:i.roundIdx===1?i.qfWinners[1]??i.slots[2]:i.sfWinners[1]??i.slots[4]}function Un(i){return i.roundIdx===0?"qf":i.roundIdx===1?"sf":"final"}function bn(i,e){const t={...i,qfWinners:[...i.qfWinners],sfWinners:[...i.sfWinners],history:[...i.history,e]};return i.roundIdx===0?(t.qfWinners[0]=e.won?i.slots[0]:i.slots[1],t.qfWinners[1]=(i.seed&1)===0?i.slots[2]:i.slots[3],t.qfWinners[2]=(i.seed&2)===0?i.slots[4]:i.slots[5],t.qfWinners[3]=(i.seed&4)===0?i.slots[6]:i.slots[7],e.won?t.roundIdx=1:(t.finished=!0,t.wonChampionship=!1),t):i.roundIdx===1?(t.sfWinners[0]=e.won?i.slots[0]:t.qfWinners[1]??i.slots[2],t.sfWinners[1]=(i.seed&8)===0?t.qfWinners[2]??i.slots[4]:t.qfWinners[3]??i.slots[6],e.won?t.roundIdx=2:(t.finished=!0,t.wonChampionship=!1),t):(t.champion=e.won?i.slots[0]:t.sfWinners[1]??i.slots[4],t.finished=!0,t.wonChampionship=e.won,t)}function hc(i=Date.now()){const e=new Date(i+324e5),t=e.getUTCFullYear(),a=String(e.getUTCMonth()+1).padStart(2,"0"),r=String(e.getUTCDate()).padStart(2,"0");return`${t}-${a}-${r}`}function es(i,e,t,a,r){const s=e.history.filter(L=>L.won).length,n=i.tournament??fr(),c=hc(),u=(t.characters[e.playerSectId]??ae[e.playerSectId])?.sect||"화산파";let g=a.rewards.qfExit.label,b=a.rewards.qfExit.silver,x=0,f=!1,m=null,v=0,w=n.totalWins;const h=[...n.seals],I=[...n.titles];let y=n.lastFirstWinDateKey;if(e.wonChampionship||s>=3){g="비무대회 우승",b=a.rewards.champion.silver,n.lastFirstWinDateKey!==c&&(x=a.rewards.dailyFirstWinBonus,y=c),v=n.currentStreak+1,w=n.totalWins+1,h.includes(e.playerSectId)||(h.push(e.playerSectId),f=!0);const L=a.rewards.champion.titleTemplate.replace("{sect}",u);m=L,I.includes(L)||I.push(L)}else s===2?(g="준우승",b=a.rewards.runnerUp.silver,v=0):s===1?(g="4강 진출",b=a.rewards.sfExit.silver,v=0):(g="8강 탈락",b=a.rewards.qfExit.silver,v=0);const B=b+x,q=Math.max(n.bestStreak,v),M=[...n.streakRecords];(v>0||s>0)&&M.unshift({id:`tr_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,timestamp:Date.now(),sectId:e.playerSectId,streak:v,wins:w,buildVersion:r});const $={...i,updatedAt:Date.now(),silver:i.silver+B,stats:{...i.stats,totalSilverEarned:i.stats.totalSilverEarned+B},tournament:{seals:h,titles:I,currentStreak:v,bestStreak:q,totalWins:w,totalEntries:n.totalEntries+1,lastFirstWinDateKey:y,streakRecords:M.slice(0,30)}};return{standingLabel:g,baseSilver:b,dailyFirstWinBonus:x,totalSilver:B,newSealGranted:f,titleEarned:m,newStreak:v,bestStreak:q,updatedSave:$}}const ts=[{id:"power",labelKey:"ui.help.toc.power",fallback:"위력 보는 법"},{id:"controls",labelKey:"ui.help.toc.controls",fallback:"조작·절초"},{id:"bosses",labelKey:"ui.help.toc.bosses",fallback:"보스·이어 하기"},{id:"companion",labelKey:"ui.help.toc.companion",fallback:"혼자·함께 출전"},{id:"tournament",labelKey:"ui.help.toc.tournament",fallback:"비무대회"},{id:"events",labelKey:"ui.help.tabEvents",fallback:"수호 사건"},{id:"training",labelKey:"ui.help.toc.training",fallback:"수련장"},{id:"ranking",labelKey:"ui.help.toc.ranking",fallback:"순위·구글 연결"},{id:"refresh",labelKey:"ui.help.toc.refresh",fallback:"새로고침"},{id:"version",labelKey:"ui.help.toc.version",fallback:"버전 갱신"},{id:"evolutions",labelKey:"ui.help.tabEvolutions",fallback:"오의 조합"},{id:"credits",labelKey:"ui.help.tabCredits",fallback:"제작 표시"}];class mc{el;t;onClose;openState=!1;mode="guide";activeTab="power";manualSubTab="sects";manualSectId="huashan";manualEquippedIds=[];manualData=ki()??{};revealAll=Vo();lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-help-backdrop",this.el.style.zIndex="80",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,a="power"){this.openState=!0,this.mode="guide",this.lastSave=e,this.lastData=t;const r=ka(t);this.activeTab=!r&&a==="tournament"?"power":a,this.el.style.display="flex",this.render()}openManual(e,t,a){this.openState=!0,this.mode="manual",this.lastSave=e,this.lastData=t,this.manualSubTab=a?.subTab??"sects",this.manualSectId=a?.sectId??e.selectedCharacterId??"huashan",this.manualEquippedIds=a?.equippedSkillIds??[],this.revealAll=Vo(),this.el.style.display="flex",this.render(),ki()?this.manualData=ki()??{}:Wo().then(r=>{this.manualData=r,this.openState&&this.mode==="manual"&&this.render()})}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}txt(e,t){const a=this.t(e);return a&&a!==e?a:t}renderPowerTab(){const e=this.lastData?.skills??{},t=this.lastData?.characters,a=e.plumSword?.name||"매화검",r=e.arhatStaff?.name||"나한권",s=Ua("plumSword","huashan",e,t),n=Ua("arhatStaff","huashan",e,t),c=Je(s.basePowerPct),l=Je(n.basePowerPct),u=mt("huashan",t),g=Je(s.basePowerPct+38);return`
      <div class="u1-help-list u1-help-power-list">
        <div class="u1-help-card own-highlight">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">1</span>
            <strong class="u1-help-card-title">${o(u)} 스킬 ${o(c)}배 · 다른 스킬 ${o(l)}배</strong>
          </div>
          <p class="u1-help-card-body">고른 문파의 스킬은 ${o(c)}배로 강하게 나갑니다. 다른 문파 스킬과 누구나 쓰는 스킬은 ${o(l)}배입니다.</p>
          <div class="u1-help-compare-grid" aria-label="${o(u)} 스킬 ${o(c)}배와 다른 스킬 ${o(l)}배 비교">
            <div class="u1-help-ex-card own">
              <div class="u1-help-ex-tag own">${o(u)} ×${o(c)}</div>
              <div class="u1-help-ex-ico">${Pe("plumSword",32)}</div>
              <div class="u1-help-ex-name">${o(u)}이 든 ${o(a)}</div>
              <strong class="u1-help-ex-pct u1-tabular-num">${o(c)}배</strong>
              <span class="u1-help-ex-sub">내 문파 스킬</span>
            </div>
            <div class="u1-help-ex-card other">
              <div class="u1-help-ex-tag">다른 스킬</div>
              <div class="u1-help-ex-ico">${Pe("arhatStaff",32)}</div>
              <div class="u1-help-ex-name">${o(u)}이 든 ${o(r)}</div>
              <strong class="u1-help-ex-pct u1-tabular-num">${o(l)}배</strong>
              <span class="u1-help-ex-sub">다른 문파 · 기본</span>
            </div>
          </div>
        </div>

        <div class="u1-help-card">
          <div class="u1-help-step-head">
            <span class="u1-help-step-num u1-tabular-num">2</span>
            <strong class="u1-help-card-title">수련과 보조 스킬이 함께 쌓입니다</strong>
          </div>
          <p class="u1-help-card-body">수련장 공격력 강화와 전투 중 보조 스킬이 더해져 최종 배수가 커집니다. 치명타와 보스 빈틈 추가 피해는 마지막에 따로 적용됩니다.</p>
          <div class="u1-help-source-list">
            <div class="u1-help-source-row"><strong>${o(u)} 스킬 ${o(c)}배</strong><span>선택한 문파의 시작·문파·오의·절초에 자동 적용</span></div>
            <div class="u1-help-source-row"><strong>수련·보조 강화</strong><span>수련장 영구 강화와 전투 중 공격력 증가 (예: 총 ${o(g)}배)</span></div>
            <div class="u1-help-source-row"><strong>확인 위치</strong><span>레벨업 카드 '스킬 설명' 뒷면과 일시정지 목록에서 바로 확인</span></div>
          </div>
        </div>
      </div>
    `}renderControlsTab(){return`
      <div class="u1-help-diagram-strip">
        <div class="u1-help-mini-pill"><strong>이동</strong><span>건물 돌아가기</span></div>
        <div class="u1-help-mini-pill"><strong>경공</strong><span>눌러 조준·쓸기</span></div>
        <div class="u1-help-mini-pill"><strong>절초</strong><span>3칸 연격·구슬</span></div>
        <div class="u1-help-mini-pill"><strong>운기</strong><span>멈춰서 모으기</span></div>
      </div>
      <div class="u1-help-list">
        ${[{key:"드래그 · WASD",title:"이동 · 건물에 막힘",body:"화면을 끌거나 방향키로 움직이며, 스킬은 가까운 적에게 자동으로 나갑니다. 정자·탑·바위 같은 건물과 지형은 통과할 수 없으니 돌아서 이동하세요."},{key:"길게 누르기 · 쓸기",title:"경공 조준 · 회피",body:"화면을 눌러 방향을 잡고 떼면 그쪽으로 경공합니다. 급할 때는 화면을 빠르게 쓸어넘겨(PC는 Space) 짧은 무적 회피를 쓰세요."},{key:"절초 3칸 · 3초식",title:"절초 연격과 절초 구슬",body:"1~3칸 모은 만큼 1초식 쓸기·2초식 탈출·3초식 결정타가 이어집니다. 절초를 쓰는 동안에는 게이지가 차지 않으며, 바닥의 절초 구슬을 주우면 0.5칸씩 충전됩니다."},{key:"멈춰 서기",title:"운기 · 발경 · 파천경",body:"잠시 멈추면 발밑에 기가 모여 운기가 시작됩니다. 가득 차면 발경이 터지고, 더 버티면 문파 고유 파천경이 발동합니다."},{key:"1·2·3 / R / M",title:"PC 단축키",body:"레벨업 1·2·3 선택, R 새로고침, Space 경공, E 절초, Esc/P 일시정지, M 음소거를 지원합니다."}].map(t=>`
              <div class="u1-help-card">
                <div class="u1-help-card-head">
                  <span class="u1-help-kbd">${o(t.key)}</span>
                  <strong class="u1-help-card-title">${o(t.title)}</strong>
                </div>
                <p class="u1-help-card-body">${o(t.body)}</p>
              </div>
            `).join("")}
      </div>
    `}renderBossesTab(){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">장 시간표 (1~10장 10분 · 11장 20분)</strong>
          <div class="u1-help-timeline-grid">
            <div class="u1-help-tl-row"><em class="u1-tabular-num">03:00</em><span>첫 소두목</span><strong>비급 상자 · 은자 보상</strong></div>
            <div class="u1-help-tl-row"><em class="u1-tabular-num">06:30</em><span>둘째 소두목</span><strong>오의 각성 기회 확보</strong></div>
            <div class="u1-help-tl-row boss"><em class="u1-tabular-num">10:00</em><span>장 마두</span><strong>격파 시 다음 장 해금</strong></div>
          </div>
          <p class="u1-help-card-body">상단 시계 아래에서 다음 소두목과 마두까지 남은 시간을 볼 수 있습니다. 11장 혈월 봉인지는 20분 최종 결전입니다.</p>
        </div>

        <div class="u1-help-card">
          <strong class="u1-help-card-title">붉은 예고선과 보스 빈틈</strong>
          <p class="u1-help-card-body">바닥에 붉은 예고선이 뜨면 곧 강한 공격이 떨어집니다. 경공으로 피하면 보스가 잠시 숨을 고르는 빈틈이 열려 공격 피해가 +30% 오릅니다.</p>
        </div>

        <div class="u1-help-card">
          <strong class="u1-help-card-title">다음 장 이어 하기</strong>
          <p class="u1-help-card-body">장을 돌파하면 결과 화면에서 바로 다음 장으로 이어서 도전할 수 있습니다. 권장 수련이 부족하면 수련장을 먼저 다녀와도 다음 장이 자동으로 선택됩니다.</p>
        </div>
      </div>
    `}renderTrainingTab(){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">은자로 영구 강화 ${ji(this.lastData?.meta??null).length}종</strong>
          <div class="u1-help-diagram-strip cols-3">
            <div class="u1-help-mini-pill"><strong>공격력·체력</strong><span>위력·생존 상승</span></div>
            <div class="u1-help-mini-pill"><strong>새로고침</strong><span>횟수 무료 해금</span></div>
            <div class="u1-help-mini-pill"><strong>무료 초기화</strong><span>은자 100% 환불</span></div>
          </div>
          <p class="u1-help-card-body">매 판 얻은 은자로 수련장에서 능력을 영구히 올릴 수 있습니다. 초기화 단추를 누르면 투자한 은자를 언제든 100% 돌려받아 다시 배분할 수 있습니다.</p>
        </div>
      </div>
    `}renderCompanionTab(){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">혼자 출전과 함께 출전</strong>
          <div class="u1-help-compare-grid">
            <div class="u1-help-ex-card own">
              <div class="u1-help-ex-tag own">혼자 출전</div>
              <div class="u1-help-ex-name">내 문파 집중</div>
              <span class="u1-help-ex-sub">내 문파 스킬만 나옴 · 전부 1.5배</span>
            </div>
            <div class="u1-help-ex-card other">
              <div class="u1-help-ex-tag">함께 출전</div>
              <div class="u1-help-ex-name">다른 문파와 합동</div>
              <span class="u1-help-ex-sub">상대 문파 스킬도 섞임(1배) · 3분마다 합류 공격</span>
            </div>
          </div>
          <p class="u1-help-card-body">문파 고르기 다음 화면에서 혼자 출전할지, 해금한 다른 문파와 함께 출전할지 고릅니다. 각 장을 돌파하면 함께 출전할 문파가 늘어납니다.</p>
        </div>
      </div>
    `}renderTournamentTab(){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">1대1 8강 · 준결승 · 결승</strong>
          <div class="u1-help-diagram-strip cols-3">
            <div class="u1-help-mini-pill"><strong>스킬 3개</strong><span>경기 전 직접 조합</span></div>
            <div class="u1-help-mini-pill"><strong>8강→결승</strong><span>3연승 시 우승</span></div>
            <div class="u1-help-mini-pill"><strong>연승 기록</strong><span>우승 도장·순위</span></div>
          </div>
          <p class="u1-help-card-body">타이틀의 비무대회에서 문파를 고른 뒤 스킬 3개를 선택해 1대1 대결을 펼칩니다. 8강·준결승·결승을 모두 이기면 우승 보상과 문파 도장을 얻습니다.</p>
        </div>

        <div class="u1-help-card">
          <strong class="u1-help-card-title">연승 도전과 비무 순위</strong>
          <p class="u1-help-card-body">우승을 이어 가면 연승이 쌓이고, 최고 연승 기록은 강호 랭킹의 '비무 연승' 부문에 자동 등록됩니다. 패배하면 현재 연승만 0으로 돌아가고 최고 기록과 도장은 남습니다.</p>
        </div>
      </div>
    `}renderRankingTab(e){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">${e?"강호 랭킹 네 부문":"강호 랭킹 세 부문"}</strong>
          <div class="u1-help-source-list">
            <div class="u1-help-source-row"><strong>최단 돌파</strong><span>장별 마두 격파까지 걸린 가장 짧은 시간</span></div>
            <div class="u1-help-source-row"><strong>최다 처치</strong><span>한 판에서 가장 많은 적을 쓰러뜨린 기록</span></div>
            <div class="u1-help-source-row"><strong>최고 생존</strong><span>한 판에서 가장 오래 버틴 생존 시간</span></div>
            ${e?'<div class="u1-help-source-row"><strong>비무 연승</strong><span>비무대회 최고 연승과 누적 우승 횟수</span></div>':""}
          </div>
          <p class="u1-help-card-body">구글 계정에 연결하면 내 기록이 순위에 오르고 강조 표시되며, 상위 목록 밖이어도 하단 '내 순위' 줄에서 바로 확인할 수 있습니다. 게스트는 전체 순위를 둘러볼 수 있고 내 기록은 이 기기에만 남습니다.</p>
        </div>

        <div class="u1-help-card">
          <strong class="u1-help-card-title">구글 계정 연결</strong>
          <p class="u1-help-card-body">게스트로 시작한 수련·해금·전적은 설정이나 계정 창에서 구글 계정에 연결하면 그대로 이어집니다. 연결 창을 닫아도 취소 안내만 뜨고 게스트 기록은 유지되며, 이메일과 실명은 저장하지 않습니다.</p>
        </div>
      </div>
    `}renderRefreshTab(){return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <strong class="u1-help-card-title">레벨업·비급 상자 카드 새로고침</strong>
          <div class="u1-help-orb-preview" aria-label="새로고침 3구슬 도식">
            <span class="u1-reroll-orb filled"></span>
            <span class="u1-reroll-orb locked">${z("lock",11)}</span>
            <span class="u1-reroll-orb locked">${z("lock",11)}</span>
            <span class="u1-help-orb-caption">기본 1회 → 최대 3회 (전부 무료 해금)</span>
          </div>
          <p class="u1-help-card-body">원하는 무공이 나오지 않으면 하단 새로고침 단추(PC는 R)로 카드 3장을 다시 뽑습니다. 잠긴 2칸은 수련장 '혜안'과 업적 달성으로 무료 해금됩니다.</p>
        </div>
      </div>
    `}renderVersionTab(){const e=window.__GUPA_BUILD_INFO__?.buildLabel||"최신 버전";return`
      <div class="u1-help-list">
        <div class="u1-help-card">
          <div class="u1-help-card-head">
            <strong class="u1-help-card-title">버전 확인과 안전한 갱신</strong>
            <span class="u1-path-pill u1-tabular-num" style="margin-left:auto">${o(e)}</span>
          </div>
          <p class="u1-help-card-body">새 버전이 올라오면 타이틀이나 판 종료 뒤에 안내 창이 뜨며 [지금 받기]로 바로 갱신할 수 있습니다. 수련·해금·전적 같은 저장 기록은 안전하게 보존됩니다.</p>
        </div>
      </div>
    `}renderEvolutionsTab(){if(!this.lastData||!this.lastSave)return"";const e=this.lastData.skills,t=new Set(this.lastSave.discoveredEvolutions??[]),a=[];for(const[r,s]of Object.entries(e)){if(s.kind!=="weapon"||!s.evolve?.needs||!s.evolve?.into)continue;const n=e[s.evolve.needs],c=e[s.evolve.into];a.push({wName:s.name,wIcon:s.icon||r,pName:n?.name??s.evolve.needs,pIcon:n?.icon||s.evolve.needs,eName:c?.name??s.evolve.into,eIcon:c?.icon||s.evolve.into,awakened:t.has(s.evolve.into)})}return`
      <div class="u1-help-intro">${o(this.t("ui.guide.evolution"))}</div>
      <div class="u1-evo-chart-list">
        ${a.map(r=>`
              <div class="u1-evo-chart-row ${r.awakened?"awakened":""}">
                <div class="u1-evo-pair-side">
                  ${Pe(r.wIcon,24)}
                  <span>${o(r.wName)}</span>
                  <em class="u1-evo-op">+</em>
                  ${Pe(r.pIcon,24)}
                  <span>${o(r.pName)}</span>
                </div>
                <div class="u1-evo-result-side">
                  <em class="u1-evo-arrow">→</em>
                  ${Pe(r.eIcon,26)}
                  <strong>${o(r.eName)}</strong>
                </div>
              </div>
            `).join("")}
      </div>
    `}renderEventsTab(){const e=this.t;return`
      <div class="u1-help-list">
        ${[{ico:"ally",titleKey:"ui.hud.event.ally",descKey:"ui.guide.event.ally",fallbackDesc:"다친 사형 곁 원 안에서 30초 버텨 구해 내면, 사형이 60초 동안 함께 적을 베고 싸웁니다.",reward:"사형 60초 함께 전투"},{ico:"beacon",titleKey:"ui.hud.event.beacon",descKey:"ui.guide.event.beacon",fallbackDesc:"봉화대가 부서지지 않도록 45초 동안 주변 적을 막아 내세요.",reward:"은자 · 비급 상자"},{ico:"plaque",titleKey:"ui.hud.event.plaque",descKey:"ui.guide.event.plaque",fallbackDesc:"현판을 들고 달아나는 정예를 40초 안에 쓰러뜨리면 이번 판 은자가 30% 늘어납니다.",reward:"은자 +30%"},{ico:"ward",titleKey:"ui.hud.event.ward",descKey:"ui.guide.event.ward",fallbackDesc:"세 곳의 결계석을 차례로 5초씩 밟으면 12초 무적 결계가 섭니다.",reward:"12초 무적 결계"}].map(a=>`
              <div class="u1-help-card">
                <div class="u1-help-card-head">
                  <span class="u1-help-ev-ico">${z(a.ico,16)}</span>
                  <strong class="u1-help-card-title">${o(e(a.titleKey))}</strong>
                  <span class="u1-path-pill cleared" style="margin-left:auto">${o(a.reward)}</span>
                </div>
                <p class="u1-help-card-body">${o(this.txt(a.descKey,a.fallbackDesc))}</p>
              </div>
            `).join("")}
      </div>
    `}render(){const e=this.t,t=ka(this.lastData);!t&&this.activeTab==="tournament"&&(this.activeTab="power");let a="";switch(this.activeTab){case"power":a=this.renderPowerTab();break;case"controls":a=this.renderControlsTab();break;case"bosses":a=this.renderBossesTab();break;case"companion":a=this.renderCompanionTab();break;case"tournament":a=this.renderTournamentTab();break;case"events":a=this.renderEventsTab();break;case"training":a=this.renderTrainingTab();break;case"ranking":a=this.renderRankingTab(t);break;case"refresh":a=this.renderRefreshTab();break;case"version":a=this.renderVersionTab();break;case"evolutions":a=this.renderEvolutionsTab();break;case"credits":a=Vs(e);break}const s=(t?ts:ts.filter(l=>l.id!=="tournament")).map(l=>`
        <button
          type="button"
          class="u1-codex-pill u1-help-toc-btn ${this.activeTab===l.id?"active":""}"
          data-help-tab="${l.id}"
          role="tab"
          aria-selected="${this.activeTab===l.id}"
        >${o(this.txt(l.labelKey,l.fallback))}</button>
      `).join(""),n=this.mode==="manual";n&&this.lastSave&&this.lastData&&(a=Yl({save:this.lastSave,data:this.lastData,manual:this.manualData,subTab:this.manualSubTab,selectedSectId:this.manualSectId,revealAll:this.revealAll,equippedSkillIds:this.manualEquippedIds}));const c=`
      <div class="u1-seg-pill u1-help-mode-seg" role="tablist" aria-label="도감과 도움말 전환">
        <button type="button" class="u1-seg-pill-btn ${n?"active":""}" data-help-mode="manual">무공 도감</button>
        <button type="button" class="u1-seg-pill-btn ${n?"":"active"}" data-help-mode="guide">도움말</button>
      </div>
    `;this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet u1-help-sheet ${n?"is-manual":""}">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div style="min-width:0">
            <div class="u1-sheet-title">${o(n?"무공 도감":e("ui.help.title"))}</div>
            <div class="u1-sheet-sub">${o(n?"열 문파의 무공·절기·오의·적 패턴 매뉴얼":this.txt("ui.help.tocSub","항목을 눌러 간단히 살펴보세요"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${o(e("ui.common.close"))}">
            ${z("close",18)}
          </button>
        </div>

        ${c}
        ${n?"":`<div class="u1-help-toc-bar" role="tablist" aria-label="도움말 목차">${s}</div>`}

        <div class="u1-sheet-body">${a}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${o(e("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,lt(this.el),Kt(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(l=>{l.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-help-mode]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.helpMode;!u||u===this.mode||(this.mode=u,u==="manual"&&!ki()&&Wo().then(g=>{this.manualData=g,this.openState&&this.mode==="manual"&&this.render()}),this.render())})}),this.el.querySelectorAll("[data-manual-sub]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.manualSub;u&&u!==this.manualSubTab&&(this.manualSubTab=u,this.render())})}),this.el.querySelectorAll("[data-manual-sect]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.manualSect;u&&u!==this.manualSectId&&(this.manualSectId=u,this.render())})}),this.el.querySelector('[data-action="toggle-reveal-all"]')?.addEventListener("change",l=>{const u=l.target.checked;this.revealAll=u,Kl(u),this.render()}),this.el.querySelectorAll("[data-help-tab]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.helpTab;u&&u!==this.activeTab&&(this.activeTab=u,this.render())})})}}function bc(i){let e=0;for(const t of Object.values(i.upgrades??{}))typeof t=="number"&&Number.isFinite(t)&&t>0&&(e+=Math.floor(t));return e}function as(i,e){const a=e.stages[i]?.recommendedTraining?.totalLevels;return typeof a=="number"&&Number.isFinite(a)&&a>=0?Math.round(a):{ch01:0,ch02:10,ch03:19,ch04:29,ch05:35,ch06:38,ch07:43,ch08:50,ch09:55,ch10:61,ch11:66}[i]??0}function xc(i,e,t,a,r,s){const n=t.characters[e.selectedCharacterId]??ae[e.selectedCharacterId]??ae.huashan,c=e.selectedCompanionId&&e.selectedCompanionId!==e.selectedCharacterId?e.selectedCompanionId:null,l=c?t.characters[c]??ae[c]??null:null,u=n.color||"#e58aa5",g=qt(u,.36),b=Wt(u),x=e.characterMastery[e.selectedCharacterId]?.score??0,f=Nt(x,t.meta),m=a(f.nameKey)||f.fallbackName,v=we.filter(T=>!!e.clearedStages[T.id]?.cleared).length,w=we.find(T=>T.id===e.selectedStageId)??we.find(T=>!e.clearedStages[T.id]?.cleared&&Oa(e,T.order,t.stages[T.id]))??we[0],h=a(`ui.stageSelect.diff.${e.selectedDifficultyId||"normal"}`),I=l?`함께 · ${mt(l.sect,t.characters)}`:"혼자 출전",y=ws(e,t.meta),B=bc(e),q=as(w.id,t),M=!!s?.returnedFromDefeat||q>0&&B<q,$=Ce(e.selectedCharacterId,n.color,n.secondaryColor,"avatar",n.name),L=[...we].reverse(),C=L.map((T,F)=>{const _=Oa(e,T.order,t.stages[T.id]),S=!!e.clearedStages[T.id]?.cleared,E=T.id===w.id,U=s?.justClearedStageId===T.id,H=T.order%2===1?"align-left":"align-right",V=E?"is-active":S?"is-cleared":_?"is-open":"is-locked",J=me(`${T.id}_thumb`)||`./assets/story/${T.id}_thumb.webp`,Z=as(T.id,t),Q=T.order>1?we[T.order-2]:null,O=(Q?!!e.clearedStages[Q.id]?.cleared:!1)&&_,ie=Q&&s?.justClearedStageId===Q.id&&_,ne=F<L.length-1?`<div class="u1-hub-road-link ${O?"is-lit":""} ${ie?"is-anim-lit":""}" aria-hidden="true"><span class="u1-hub-road-stem"></span></div>`:"";return E?`
          <div class="u1-hub-node-wrap is-active-wrap" data-hub-stage="${o(T.id)}">
            <div class="u1-hub-active-card ${s?.returnedFromDefeat?"from-defeat":""} ${ie?"is-newly-reached":""}">
              <div class="u1-hub-active-bg" style="background-image:url('${o(J)}')"></div>
              <div class="u1-hub-active-scrim"></div>
              <div class="u1-hub-active-content">
                <div class="u1-hub-active-top">
                  <span class="u1-hub-stage-pill active">${T.order}장 · 지금 도전</span>
                  <button type="button" class="u1-hub-mini-link" data-action="open-stages">
                    <span>${o(h)} · 장 바꾸기 ›</span>
                  </button>
                </div>
                <div class="u1-hub-active-name">${o(T.name)}</div>
                <div class="u1-hub-active-meta">
                  <span>마두 ${o(T.bossName)}</span>
                  ${Z>0?`<span class="u1-hub-dot-sep">·</span><span class="${B<Z?"warn":""}">권장 수련 ${Z}단계</span>`:""}
                </div>
                <div class="u1-hub-active-chips">
                  <button type="button" class="u1-hub-mode-chip" data-action="open-companion">
                    <span>${o(I)} · 변경 ›</span>
                  </button>
                  ${s?.returnedFromDefeat?'<span class="u1-hub-retry-tag">수련 후 재도전 추천</span>':""}
                </div>
              </div>
            </div>
          </div>
          ${ne}
        `:`
        <div class="u1-hub-node-wrap ${H}" data-hub-stage="${o(T.id)}">
          <button
            type="button"
            class="u1-hub-node ${V} ${U?"is-just-cleared":""}"
            data-select-stage="${o(T.id)}"
            ${_?"":'aria-disabled="true"'}
          >
            <div class="u1-hub-node-thumb" style="background-image:url('${o(J)}')">
              ${_?"":`<span class="u1-hub-node-lock">${z("lock",14)}</span>`}
              ${S?`<span class="u1-hub-node-clear-mark" aria-label="돌파 완료">${z("check",12)}</span>`:""}
            </div>
            <div class="u1-hub-node-info">
              <div class="u1-hub-node-order">${T.order}장 ${S?'<em class="u1-hub-clear-tag">돌파</em>':_?'<em class="u1-hub-open-tag">열림</em>':'<em class="u1-hub-lock-tag">잠김</em>'}</div>
              <div class="u1-hub-node-title">${o(T.name)}</div>
            </div>
          </button>
        </div>
        ${ne}
      `}).join(""),k=s?.flags??Ka(t.meta),P=[`<button type="button" class="u1-hub-dock-btn ${M?"is-emphasis":""}" data-action="training">
      <span class="u1-hub-dock-ico">${z("training",18)}</span>
      <span>수련장</span>
      ${M?'<span class="u1-hub-dock-dot warn" aria-label="수련 추천"></span>':y?'<span class="u1-hub-dock-dot" aria-label="강화 가능"></span>':""}
    </button>`];k.elixir&&P.push(`
      <button type="button" class="u1-hub-dock-btn" data-action="apothecary">
        <span class="u1-hub-dock-ico">${z("elixir",18)}</span>
        <span>약방</span>
        ${(s?.elixirTotalCount??0)>0?`<span class="u1-hub-dock-badge u1-tabular-num">${s.elixirTotalCount}</span>`:""}
      </button>
    `),k.seclusion&&P.push(`
      <button type="button" class="u1-hub-dock-btn" data-action="seclusion">
        <span class="u1-hub-dock-ico">${z("seclusion",18)}</span>
        <span>폐관수련</span>
        ${s?.seclusionFull?'<span class="u1-hub-dock-dot" aria-label="수련 완료"></span>':""}
      </button>
    `),P.push(`
    <button type="button" class="u1-hub-dock-btn" data-action="characters">
      <span class="u1-hub-dock-ico">${z("ally",18)}</span>
      <span>문파</span>
    </button>
  `),P.push(`
    <button type="button" class="u1-hub-dock-btn" data-action="records">
      <span class="u1-hub-dock-ico">${z("records",18)}</span>
      <span>기록</span>
    </button>
  `),i.innerHTML=`
    <div
      class="u1-screen u1-modern-bg u1-hub-screen"
      style="--sect-color:${o(u)};--sect-glow:${g};--sect-contrast:${b}"
      data-ref="hubRoot"
    >
      <header class="u1-hub-topbar">
        <button type="button" class="u1-hub-hero-chip" data-action="open-characters" aria-label="문파 바꾸기">
          <span class="u1-hub-hero-avatar">${$}</span>
          <span class="u1-hub-hero-copy">
            <strong>${o(n.sect)} ${o(n.name)}</strong>
            <em>${o(m)} · 수호 ${v}/${we.length}장</em>
          </span>
        </button>
        <div class="u1-hub-top-right">
          <span class="u1-silver-chip u1-hub-silver">${z("silver",14)} <span class="u1-tabular-num">${G(e.silver)}${o(a("ui.common.silverUnit"))}</span></span>
          <button type="button" class="u1-icon-circle-btn u1-hub-icon-btn" data-action="settings" aria-label="설정">
            ${z("settings",18)}
          </button>
        </div>
      </header>

      <div class="u1-hub-road-header">
        <span class="u1-hub-road-title">강호 행로</span>
        <span class="u1-hub-road-sub">${v===0?"첫 산문부터 혈월을 막아 서십시오":`${v}개 산문 수호 완료 · 다음 길로 나아가십시오`}</span>
      </div>

      <div class="u1-hub-road-scroll" data-ref="hubRoadScroll" aria-label="1장부터 11장 강호 행로">
        <div class="u1-hub-road-track">
          ${C}
        </div>
      </div>

      <footer class="u1-hub-footer">
        <button type="button" class="u1-btn u1-btn-cta u1-hub-play-cta" data-action="start-stage">
          ${z("play",20)}
          <span class="u1-hub-play-copy">
            <strong>${w.order}장 출전</strong>
            <em>${o(w.name)} · ${o(h)} · ${o(I)}</em>
          </span>
        </button>

        <nav class="u1-hub-dock" aria-label="거점 메뉴" style="grid-template-columns:repeat(${P.length},minmax(0,1fr))">
          ${P.join("")}
        </nav>
      </footer>
    </div>
  `,lt(i);const D=()=>{const T=i.querySelector('[data-ref="hubRoadScroll"]'),F=i.querySelector(`[data-hub-stage="${w.id}"]`);if(T&&F){const _=T.getBoundingClientRect(),S=F.getBoundingClientRect(),E=S.top-_.top+T.scrollTop,U=Math.max(0,E+S.height*.5-T.clientHeight*.5);T.scrollTop=U}};D(),window.requestAnimationFrame(D),i.querySelector('[data-action="start-stage"]')?.addEventListener("click",()=>{r.onStartStage(w.id)}),i.querySelector('[data-action="open-stages"]')?.addEventListener("click",r.onOpenStagePicker),i.querySelector('[data-action="open-companion"]')?.addEventListener("click",r.onOpenCompanion),i.querySelector('[data-action="open-characters"]')?.addEventListener("click",r.onOpenCharacters),i.querySelector('[data-action="characters"]')?.addEventListener("click",r.onOpenCharacters),i.querySelector('[data-action="training"]')?.addEventListener("click",r.onOpenTraining),i.querySelector('[data-action="apothecary"]')?.addEventListener("click",r.onOpenApothecary),i.querySelector('[data-action="seclusion"]')?.addEventListener("click",r.onOpenSeclusion),i.querySelector('[data-action="records"]')?.addEventListener("click",r.onOpenRecords),i.querySelector('[data-action="settings"]')?.addEventListener("click",r.onOpenSettings),i.querySelectorAll("[data-select-stage]").forEach(T=>{T.addEventListener("click",()=>{const F=T.dataset.selectStage;if(!F)return;const _=we.find(S=>S.id===F);_&&Oa(e,_.order,t.stages[_.id])&&r.onSelectStage(F)})})}const Fn=20.5,is=2*Math.PI*Fn,Gn=35,Ba=2*Math.PI*Gn,Kn=9.5,ns=2*Math.PI*Kn,$i=4,os=3,vc=10,fa=64,yc={noDash:"경공 금지",no_dash:"경공 금지",threeWeapons:"무공 3칸 제한",three_weapons:"무공 3칸 제한",glassCannon:"배수의 진",glass_cannon:"배수의 진",eliteSwarm:"정예 강습",elite_hunt:"정예 강습",ironNight:"혈월 폭주",blood_moon_surge:"혈월 폭주",no_ult:"절초 봉인"};function ss(){try{const i=new URLSearchParams(window.location.search).get("rule");return i?i.trim():null}catch{return null}}function wc(i){const e=hr.find(t=>t.id===i);return e?e.title:yc[i]??i}class kc{el;t;callbacks;nightEdgeEl;lowHpEdgeEl;xpFillEl;lvTagEl;moonIconEl;clockDigitsEl;nextBossCountdownEl;milestoneEls;dailyRuleBadgeEl;killsValEl;silverValEl;comboWrapEl;comboNumEl;weaponRowEl;passiveRowEl;feetHpEl;feetHpFillEl;feetShieldEl;perfEl;bossBannerEl;bossNameEl;bossPhaseEl;bossHpNumEl;bossFillEl;eventBannerEl;eventIcoEl;eventRingEl;eventTitleEl;eventTimeEl;eventFillEl;eventDirWrapEl;eventDirArrowEl;eventDirDistEl;edgeIndicators=[];elixirBtnEl;elixirIcoEl;elixirUsedEl;elixirCountEl;lastElixirSig="";dashBtnEl;dashRingEl;dashCdEl;dashChargeEl;ultBtnEl;ultRingSvgEl;ultSegFills=[];ultSegMaxBars=0;ultSegArcLen=0;ultBarPipEl;ultSubEl;openingCtrlBarEl;swipeGuideEl;companionAlertEl;openingCtrlTimer=null;swipeGuideTimer=null;companionAlertTimer=null;lastWeaponSig="";lastPassiveSig="";lastIsDawn=!1;lastEventType="";lastBossIdShown="";bossVisible=!1;eventVisible=!1;perfVisible=!1;lastKills=0;lastSilver=0;lastKillAtSec=-99;killRingTimes=new Float64Array(fa);killRingDeltas=new Int32Array(fa);killRingHead=0;killRingCount=0;maxCombo=0;lastHp=null;damageTaken=0;activeDailyRuleId=null;activeDailyRuleTitle="";gameData=null;cachedStageId="";cachedSchedule=[];setGameData(e){this.gameData=e,this.cachedStageId="",this.cachedSchedule=[]}constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-hud",this.buildDom()}setDailyRule(e){this.activeDailyRuleId=e?.id??null,this.activeDailyRuleTitle=e?.title??"",this.activeDailyRuleTitle?(this.dailyRuleBadgeEl.textContent=this.t("ui.hud.dailyRuleBadge",{title:this.activeDailyRuleTitle}),this.dailyRuleBadgeEl.style.display="inline-flex"):(this.dailyRuleBadgeEl.style.display="none",this.dailyRuleBadgeEl.textContent="")}hasTopBanner(){return this.bossVisible||this.eventVisible}hasPerfChip(){return this.perfVisible}getRunTelemetry(){return{maxCombo:this.maxCombo,damageTaken:Math.round(this.damageTaken)}}resetRunTracking(){this.lastBossIdShown="",this.lastWeaponSig="",this.lastPassiveSig="",this.lastElixirSig="",this.updateElixirInPlace(null),this.bossVisible=!1,this.eventVisible=!1,this.perfVisible=!1,this.lastKills=0,this.lastSilver=0,Se("hud-silver"),this.lastKillAtSec=-99,this.killRingHead=0,this.killRingCount=0,this.maxCombo=0,this.lastHp=null,this.damageTaken=0,this.bossBannerEl.style.display="none",this.eventBannerEl.style.display="none",this.comboWrapEl.style.display="none",this.feetHpEl?.classList.remove("low-hp-pulse"),this.ultBtnEl.classList.remove("first-ready-pulse"),this.hideOpeningControlBar(),this.hideSwipeDashGuide(),this.hideCompanionAlert();for(const e of this.edgeIndicators)e.root.style.display="none"}setFirstUltHighlight(e){this.ultBtnEl.classList.toggle("first-ready-pulse",e)}showOpeningControlBar(e=3e3){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl.textContent=this.t("ui.controls.openingBar"),this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlBarEl.style.display="inline-flex",this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.classList.add("fading"),this.openingCtrlTimer=window.setTimeout(()=>{this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"),this.openingCtrlTimer=null},260)},Math.max(400,e-260))}hideOpeningControlBar(){this.openingCtrlTimer!==null&&(window.clearTimeout(this.openingCtrlTimer),this.openingCtrlTimer=null),this.openingCtrlBarEl&&(this.openingCtrlBarEl.style.display="none",this.openingCtrlBarEl.classList.remove("fading"))}showSwipeDashGuide(e,t=3e3){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null);const a=this.t("ui.swipeGuide.title"),r=e?this.t("ui.swipeGuide.subKbd"):this.t("ui.swipeGuide.subTouch");this.swipeGuideEl.innerHTML=`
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
        <div class="u1-swipe-guide-title">${o(a)}</div>
        <div class="u1-swipe-guide-sub">${o(r)}</div>
      </div>
    `,this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.style.display="flex",this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.classList.add("fading"),this.swipeGuideTimer=window.setTimeout(()=>{this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="",this.swipeGuideTimer=null},260)},Math.max(500,t-260))}hideSwipeDashGuide(){this.swipeGuideTimer!==null&&(window.clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null),this.swipeGuideEl&&(this.swipeGuideEl.style.display="none",this.swipeGuideEl.classList.remove("fading"),this.swipeGuideEl.innerHTML="")}isOpeningGuideVisible(){const e=!!(this.openingCtrlBarEl&&this.openingCtrlBarEl.style.display!=="none"),t=!!(this.swipeGuideEl&&this.swipeGuideEl.style.display!=="none");return e||t}showCompanionAlert(e,t,a,r,s,n,c=3400){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null);const l=Ce(e,r,s,"avatar",a);this.companionAlertEl.style.setProperty("--ally-color",r),this.companionAlertEl.innerHTML=`
      <div class="u1-comp-alert-avatar">${l}</div>
      <div class="u1-comp-alert-copy">
        <div class="u1-comp-alert-tag">${o(this.t("ui.companion.alertTag"))}</div>
        <div class="u1-comp-alert-name">${o(t)} ${o(a)}</div>
        <div class="u1-comp-alert-skill">${o(n)}</div>
      </div>
    `,lt(this.companionAlertEl),this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.style.display="flex",this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.classList.add("leaving"),this.companionAlertTimer=window.setTimeout(()=>{this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="",this.companionAlertTimer=null},240)},Math.max(800,c-240))}hideCompanionAlert(){this.companionAlertTimer!==null&&(window.clearTimeout(this.companionAlertTimer),this.companionAlertTimer=null),this.companionAlertEl&&(this.companionAlertEl.style.display="none",this.companionAlertEl.classList.remove("leaving"),this.companionAlertEl.innerHTML="")}buildDom(){const e=this.t,t=Array.from({length:$i},(r,s)=>`
      <div class="u1-edge-ind" data-edge-idx="${s}" style="display:none" aria-hidden="true">
        <span class="u1-edge-ind-arrow" data-edge-arrow>${z("arrow",12)}</span>
        <span class="u1-edge-ind-ico" data-edge-ico>${z("skull",13)}</span>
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
            <button type="button" class="u1-hud-pause-btn" data-action="pause" aria-label="${o(e("ui.hud.pause"))}">
              ${z("pause",18)}
            </button>
          </div>

          <div class="u1-hud-clock-float" aria-label="밤 시계">
            <div class="u1-hud-clock-main">
              <span class="u1-clock-moon-icon" data-ref="moonIcon">${z("moon",18)}</span>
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
            <div class="u1-float-stat" title="${o(e("ui.hud.kills"))}">
              ${z("skull",14)}
              <span data-ref="kills">0</span>
            </div>
            <div class="u1-float-stat silver" title="${o(e("ui.hud.silver"))}">
              ${z("silver",14)}
              <span data-ref="silver">0</span>
            </div>
            <div class="u1-combo-pill" data-ref="comboWrap" style="display:none" aria-live="polite">
              <strong data-ref="comboNum">0</strong>
              <span>${o(e("ui.hud.comboUnit"))}</span>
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
              <circle class="u1-event-ring-bg" cx="12" cy="12" r="${Kn}"/>
              <circle class="u1-event-ring-fg" data-ref="eventRing" cx="12" cy="12" r="${Kn}"
                stroke-dasharray="${ns.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-event-ico" data-ref="eventIco">${z("beacon",11)}</div>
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
            <span data-ref="eventDirArrow" style="display:inline-flex">${z("arrow",12)}</span>
            <span data-ref="eventDirDist"></span>
          </div>
        </div>

        <div class="u1-perf-chip" data-ref="perf" style="display:none"></div>

        <!-- QA-040 Fixed: Skill strip lives inside .u1-hud-top flex stack so it NEVER overlaps Boss HP, Defense Event, or ?perf=1! -->
        <div class="u1-skill-rail" aria-label="장비 무공과 심법">
          <div class="u1-skill-row" data-ref="weapons" aria-label="${o(e("ui.hud.weaponsLabel"))}"></div>
          <div class="u1-skill-row" data-ref="passives" aria-label="${o(e("ui.hud.passivesLabel"))}"></div>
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
          <button
            type="button"
            class="u1-glass-orb-btn u1-elixir-btn"
            data-action="elixir"
            data-ref="elixirBtn"
            aria-label="영약 사용"
            style="display:none"
          >
            <div class="u1-orb-inner u1-elixir-inner">
              <span class="u1-elixir-ico" data-ref="elixirIco">${z("elixir",18)}</span>
              <span class="u1-elixir-used-label" data-ref="elixirUsedLabel" style="display:none">사용함</span>
            </div>
            <span class="u1-elixir-count-pip u1-tabular-num" data-ref="elixirCount" style="display:none">1</span>
            <kbd class="u1-key-cap u1-orb-keycap elixir" aria-hidden="true">Q</kbd>
          </button>

          <button type="button" class="u1-glass-orb-btn u1-dash-btn u1-dash-compact" data-action="dash" aria-label="${o(e("ui.hud.dash"))}">
            <svg class="u1-ring-svg" viewBox="0 0 48 48" aria-hidden="true">
              <circle class="u1-ring-track" cx="24" cy="24" r="${Fn}"/>
              <circle class="u1-ring-progress" data-ref="dashRing" cx="24" cy="24" r="${Fn}"
                stroke-dasharray="${is.toFixed(1)}" stroke-dashoffset="0"/>
            </svg>
            <div class="u1-orb-inner">
              ${z("dash",16)}
              <span class="u1-orb-label u1-dash-compact-label">${o(e("ui.hud.dash"))}</span>
            </div>
            <div class="u1-orb-cd-mask" data-ref="dashCd" style="display:none"></div>
            <span class="u1-charge-pip" data-ref="dashCharge" style="display:none">1</span>
            <kbd class="u1-key-cap u1-orb-keycap dash-compact" aria-hidden="true">Space</kbd>
          </button>

          <button type="button" class="u1-glass-orb-btn u1-ult-btn" data-action="ultimate" aria-label="${o(e("ui.hud.ultimate"))}">
            <svg class="u1-ring-svg u1-ult-seg-svg" data-ref="ultRingSvg" viewBox="0 0 78 78" aria-hidden="true"></svg>
            <div class="u1-orb-inner">
              ${z("ultimate",22)}
              <span class="u1-orb-label">${o(e("ui.hud.ultimate"))}</span>
              <span class="u1-orb-sub u1-tabular-num" data-ref="ultSub">0/3칸</span>
            </div>
            <span class="u1-ult-bar-pip u1-tabular-num" data-ref="ultBarPip" style="display:none">1</span>
            <kbd class="u1-key-cap u1-orb-keycap ult" aria-hidden="true">E</kbd>
          </button>
        </div>
      </div>
    `,this.nightEdgeEl=this.el.querySelector('[data-ref="nightEdge"]'),this.lowHpEdgeEl=this.el.querySelector('[data-ref="lowHpEdge"]'),this.xpFillEl=this.el.querySelector('[data-ref="xpFill"]'),this.lvTagEl=this.el.querySelector('[data-ref="lvTag"]'),this.moonIconEl=this.el.querySelector('[data-ref="moonIcon"]'),this.clockDigitsEl=this.el.querySelector('[data-ref="clockDigits"]'),this.nextBossCountdownEl=this.el.querySelector('[data-ref="nextBossCountdown"]'),this.milestoneEls=this.el.querySelectorAll(".u1-clock-milestone"),this.dailyRuleBadgeEl=this.el.querySelector('[data-ref="dailyRuleBadge"]'),this.killsValEl=this.el.querySelector('[data-ref="kills"]'),this.silverValEl=this.el.querySelector('[data-ref="silver"]'),this.comboWrapEl=this.el.querySelector('[data-ref="comboWrap"]'),this.comboNumEl=this.el.querySelector('[data-ref="comboNum"]'),this.weaponRowEl=this.el.querySelector('[data-ref="weapons"]'),this.passiveRowEl=this.el.querySelector('[data-ref="passives"]'),this.feetHpEl=this.el.querySelector(".u1-feet-hp"),this.feetHpFillEl=this.el.querySelector('[data-ref="feetHpFill"]'),this.feetShieldEl=this.el.querySelector('[data-ref="feetShield"]'),this.perfEl=this.el.querySelector('[data-ref="perf"]'),this.bossBannerEl=this.el.querySelector('[data-ref="bossBanner"]'),this.bossNameEl=this.el.querySelector('[data-ref="bossName"]'),this.bossPhaseEl=this.el.querySelector('[data-ref="bossPhase"]'),this.bossHpNumEl=this.el.querySelector('[data-ref="bossHpNum"]'),this.bossFillEl=this.el.querySelector('[data-ref="bossFill"]'),this.eventBannerEl=this.el.querySelector('[data-ref="eventBanner"]'),this.eventIcoEl=this.el.querySelector('[data-ref="eventIco"]'),this.eventRingEl=this.el.querySelector('[data-ref="eventRing"]'),this.eventTitleEl=this.el.querySelector('[data-ref="eventTitle"]'),this.eventTimeEl=this.el.querySelector('[data-ref="eventTime"]'),this.eventFillEl=this.el.querySelector('[data-ref="eventFill"]'),this.eventDirWrapEl=this.el.querySelector('[data-ref="eventDirWrap"]'),this.eventDirArrowEl=this.el.querySelector('[data-ref="eventDirArrow"]'),this.eventDirDistEl=this.el.querySelector('[data-ref="eventDirDist"]'),this.edgeIndicators=Array.from(this.el.querySelectorAll("[data-edge-idx]")).map(r=>({root:r,arrow:r.querySelector("[data-edge-arrow]"),ico:r.querySelector("[data-edge-ico]"),dist:r.querySelector("[data-edge-dist]"),lastKind:"elite"})),this.elixirBtnEl=this.el.querySelector('[data-ref="elixirBtn"]'),this.elixirIcoEl=this.el.querySelector('[data-ref="elixirIco"]'),this.elixirUsedEl=this.el.querySelector('[data-ref="elixirUsedLabel"]'),this.elixirCountEl=this.el.querySelector('[data-ref="elixirCount"]'),this.dashBtnEl=this.el.querySelector('[data-action="dash"]'),this.dashRingEl=this.el.querySelector('[data-ref="dashRing"]'),this.dashCdEl=this.el.querySelector('[data-ref="dashCd"]'),this.dashChargeEl=this.el.querySelector('[data-ref="dashCharge"]'),this.ultBtnEl=this.el.querySelector('[data-action="ultimate"]'),this.ultRingSvgEl=this.el.querySelector('[data-ref="ultRingSvg"]'),this.ultBarPipEl=this.el.querySelector('[data-ref="ultBarPip"]'),this.ultSubEl=this.el.querySelector('[data-ref="ultSub"]'),this.ensureUltSegments(3),this.openingCtrlBarEl=this.el.querySelector('[data-ref="openingCtrlBar"]'),this.swipeGuideEl=this.el.querySelector('[data-ref="swipeGuide"]'),this.companionAlertEl=this.el.querySelector('[data-ref="companionAlert"]'),this.el.querySelector('[data-action="pause"]').addEventListener("click",()=>this.callbacks.onPause()),this.bindDashAimButton(),this.ultBtnEl.addEventListener("click",()=>this.callbacks.onUltimate()),this.elixirBtnEl.addEventListener("click",()=>{this.elixirBtnEl.disabled||this.elixirBtnEl.classList.contains("is-used")||this.callbacks.onUseElixir?.()})}ensureUltSegments(e){const t=Math.max(1,Math.min(4,Math.round(e)));if(this.ultSegMaxBars===t&&this.ultSegFills.length===t)return;this.ultSegMaxBars=t;const a=9,r=Math.max(8,Ba/t-a);this.ultSegArcLen=r;const s=360/t,n=a/2/Ba*360,c=[],l=[];for(let u=0;u<t;u+=1){const b=`transform="rotate(${(-90+u*s+n).toFixed(1)} 39 39)"`;c.push(`<circle class="u1-ult-seg-track" cx="39" cy="39" r="${Gn}" stroke-dasharray="${r.toFixed(1)} ${Ba.toFixed(1)}" ${b}/>`),l.push(`<circle class="u1-ult-seg-fill" data-ult-seg="${u}" cx="39" cy="39" r="${Gn}" stroke-dasharray="0 ${Ba.toFixed(1)}" style="opacity:0" ${b}/>`)}this.ultRingSvgEl.innerHTML=`${c.join("")}${l.join("")}`,this.ultSegFills=Array.from(this.ultRingSvgEl.querySelectorAll("[data-ult-seg]"))}bindDashAimButton(){const e=this.dashBtnEl;let t=null,a=!1,r=null,s=0,n=0,c=0,l=0,u=!1;const g=(f,m,v)=>{window.dispatchEvent(new CustomEvent("gupa:dash-aim",{detail:{phase:f,dirX:m,dirY:v,source:"dash-button"}}));const w=window.__game;f==="start"?w?.dashAimStart?.(m,v):f==="move"?w?.dashAimMove?.(m,v):w?.dashAimEnd?.(m,v,f==="cancel")},b=()=>{t!==null&&(window.clearTimeout(t),t=null),e.classList.remove("aiming")};e.addEventListener("pointerdown",f=>{if(e.disabled)return;r=f.pointerId,s=f.clientX,n=f.clientY,c=0,l=0,a=!1,u=!1;try{e.setPointerCapture(f.pointerId)}catch{}document.documentElement.dataset.dashAim!=="0"&&(t=window.setTimeout(()=>{t=null,a=!0,e.classList.add("aiming"),g("start",c,l)},140))}),e.addEventListener("pointermove",f=>{if(r!==f.pointerId)return;const m=f.clientX-s,v=f.clientY-n,w=Math.hypot(m,v);w>6&&(c=m/w,l=v/w),a&&g("move",c,l)});const x=(f,m)=>{r===f.pointerId&&(r=null,b(),u=!0,a?(a=!1,g(m?"cancel":"end",c,l)):m||this.callbacks.onDash())};e.addEventListener("pointerup",f=>x(f,!1)),e.addEventListener("pointercancel",f=>x(f,!0)),e.addEventListener("click",()=>{if(u){u=!1;return}this.callbacks.onDash()})}setLeftHandMode(e){this.el.classList.toggle("left-hand",e)}update(e){const t=Math.max(1,e.stageDurationSec||600),a=Math.max(0,Math.min(1,e.elapsedSec/t));e.stageId&&e.stageId!==this.cachedStageId&&(this.cachedStageId=e.stageId,this.cachedSchedule=ci(e.stageId,this.gameData?.stages,this.gameData?.enemies),this.milestoneEls.forEach((f,m)=>{const v=this.cachedSchedule[m];v&&(f.dataset.ms=Math.min(.99,v.atSec/t).toFixed(2),f.title=`${Ne(v.atSec)} ${v.name}`)}));const r=Math.max(0,Math.min(100,e.xp/Math.max(1,e.xpToNext)*100));if(this.xpFillEl.style.width=`${r.toFixed(1)}%`,this.lvTagEl.textContent=`${this.t("ui.common.levelPrefix")} ${Math.max(1,Math.floor(e.level))}`,this.clockDigitsEl.textContent=Ne(e.elapsedSec),this.nextBossCountdownEl){const m=!!(e.boss&&e.boss.hp>0)?null:this.cachedSchedule.find(v=>v.atSec>e.elapsedSec+.5);if(m){const v=Math.max(0,Math.ceil(m.atSec-e.elapsedSec)),w=m.kind==="midboss"?this.t("ui.hud.nextMidBoss",{time:Ne(v)}):this.t("ui.hud.nextBoss",{time:Ne(v)});this.nextBossCountdownEl.textContent!==w&&(this.nextBossCountdownEl.textContent=w),this.nextBossCountdownEl.classList.toggle("soon",v<=15),this.nextBossCountdownEl.style.display="inline-flex"}else this.nextBossCountdownEl.style.display="none"}const s=a>=.92;s!==this.lastIsDawn&&(this.lastIsDawn=s,this.moonIconEl.innerHTML=z(s?"sun":"moon",18)),a<.45?(this.moonIconEl.style.color="#ef5a52",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(176, 36, 44, 0.20)"):a<.85?(this.moonIconEl.style.color="#f29563",this.nightEdgeEl.style.boxShadow="inset 0 0 42px rgba(188, 86, 54, 0.14)"):(this.moonIconEl.style.color="#ffd479",this.nightEdgeEl.style.boxShadow="inset 0 0 54px rgba(250, 198, 108, 0.26)"),this.milestoneEls.forEach(f=>{const m=Number(f.dataset.ms??1);f.classList.toggle("passed",a>=m)}),this.killsValEl.textContent=G(e.kills);const n=Math.max(0,Math.round(e.silver));if(n!==this.lastSilver){const f=this.lastSilver;this.lastSilver=n,n-f>=15?(Se("hud-silver"),Ve({el:this.silverValEl,from:f,to:n,durationMs:380,format:m=>G(Math.round(m)),scope:"hud-silver",popOnFinish:!0,sound:"none"})):(Se("hud-silver"),this.silverValEl.textContent=G(n))}const c=e.dailyRuleId||this.activeDailyRuleId||ss();e.dailyRuleTitle&&e.dailyRuleTitle!==this.activeDailyRuleTitle?this.setDailyRule({id:c??"custom",title:e.dailyRuleTitle}):c&&!this.activeDailyRuleTitle&&this.setDailyRule({id:c,title:wc(c)}),this.updateComboAndTelemetry(e);const l=Math.max(1,e.maxHp),g=Math.max(0,Math.min(l,e.hp))/l*100,b=Math.min(100,Math.max(0,e.shield)/l*100);if(this.feetHpFillEl.style.width=`${g.toFixed(1)}%`,this.feetHpFillEl.classList.toggle("healthy",g>45),b>0){const f=Math.max(0,Math.min(g,100-b));this.feetShieldEl.style.display="block",this.feetShieldEl.style.left=`${f.toFixed(1)}%`,this.feetShieldEl.style.width=`${b.toFixed(1)}%`}else this.feetShieldEl.style.display="none";const x=g>0&&g<30;this.lowHpEdgeEl.classList.toggle("active",x),this.feetHpEl.classList.toggle("low-hp-pulse",x),this.updateWeaponRow(e.weapons),this.updatePassiveRow(e.passives),this.updateBossInPlace(e.boss),this.updateEventInPlace(e.defenseEvent),this.updateOffscreenIndicatorsInPlace(e),this.updateActionButtons(e),this.updateElixirInPlace(e.elixir),e.perf?(this.perfVisible=!0,this.perfEl.style.display="block",this.perfEl.textContent=`FPS ${Math.round(e.perf.fps)} · 적 ${e.perf.enemies} · 투사체 ${e.perf.projectiles} · 구슬 ${e.perf.orbs}`):(this.perfVisible=!1,this.perfEl.style.display="none")}updateComboAndTelemetry(e){this.lastHp!==null&&e.hp<this.lastHp&&(this.damageTaken+=this.lastHp-e.hp),this.lastHp=e.hp;let t=0;if(typeof e.killStreak=="number")t=Math.max(0,Math.floor(e.killStreak));else{const r=e.elapsedSec;if(e.kills<this.lastKills)this.lastKills=e.kills,this.killRingHead=0,this.killRingCount=0,this.lastKillAtSec=-99;else if(e.kills>this.lastKills){const s=e.kills-this.lastKills,n=r-this.lastKillAtSec;if(this.lastKills=e.kills,this.lastKillAtSec=r,!(n>5&&s>80)){const c=(this.killRingHead+this.killRingCount)%fa;this.killRingCount<fa?(this.killRingTimes[c]=r,this.killRingDeltas[c]=s,this.killRingCount+=1):(this.killRingTimes[this.killRingHead]=r,this.killRingDeltas[this.killRingHead]=s,this.killRingHead=(this.killRingHead+1)%fa)}}for(;this.killRingCount>0&&r-this.killRingTimes[this.killRingHead]>os;)this.killRingHead=(this.killRingHead+1)%fa,this.killRingCount-=1;if(r-this.lastKillAtSec<=os)for(let s=0;s<this.killRingCount;s+=1)t+=this.killRingDeltas[(this.killRingHead+s)%fa]}t>this.maxCombo&&(this.maxCombo=t),t>=vc&&(t<e.kills||e.elapsedSec<=4)?(this.comboWrapEl.style.display="inline-flex",this.comboNumEl.textContent=G(t),this.comboWrapEl.classList.toggle("hot",t>=20&&t<45),this.comboWrapEl.classList.toggle("blazing",t>=45)):this.comboWrapEl.style.display="none"}updateWeaponRow(e){const t=e.map(a=>`${a.id}:${a.level}:${a.evolved?1:0}`).join("|");t!==this.lastWeaponSig&&(this.lastWeaponSig=t,this.weaponRowEl.innerHTML=e.slice(0,6).map(a=>{const r=a.evolved?'<span class="u1-mini-dot evolved"></span>':Array.from({length:Math.min(6,a.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${o(a.name||a.id||"")}">
            <div class="u1-mini-circle ${a.evolved?"evolved":""}">${Pe(a.icon||a.id,24)}</div>
            <div class="u1-mini-dots">${r}</div>
          </div>
        `}).join(""),Kt(this.weaponRowEl))}updatePassiveRow(e){const t=e.map(a=>`${a.id}:${a.level}`).join("|");t!==this.lastPassiveSig&&(this.lastPassiveSig=t,this.passiveRowEl.innerHTML=e.slice(0,6).map(a=>{const r=Array.from({length:Math.min(5,a.level)},()=>'<span class="u1-mini-dot"></span>').join("");return`
          <div class="u1-mini-orb" title="${o(a.name||a.id||"")}">
            <div class="u1-mini-circle passive">${Pe(a.icon||a.id,24)}</div>
            <div class="u1-mini-dots">${r}</div>
          </div>
        `}).join(""),Kt(this.passiveRowEl))}updateBossInPlace(e){if(!e){this.bossVisible&&(this.bossVisible=!1,this.bossBannerEl.style.display="none");return}this.bossVisible||(this.bossVisible=!0,this.bossBannerEl.style.display="block"),e.id!==this.lastBossIdShown&&(this.lastBossIdShown=e.id,this.callbacks.onBossAppear?.(e));const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),a=e.phase===3,r=e.phase===2||!a&&t<=50;this.bossNameEl.textContent=e.name,this.bossPhaseEl.textContent=a?"3단계":r?this.t("ui.hud.bossPhase2Tag"):this.t("ui.hud.bossPhase1Tag"),this.bossPhaseEl.classList.toggle("phase2",r||a),this.bossFillEl.classList.toggle("phase2",r||a),this.bossHpNumEl.textContent=`${G(e.hp)} / ${G(e.maxHp)}`,this.bossFillEl.style.width=`${t.toFixed(1)}%`}updateEventInPlace(e){if(!e){this.eventVisible&&(this.eventVisible=!1,this.eventBannerEl.style.display="none");return}this.eventVisible||(this.eventVisible=!0,this.eventBannerEl.style.display="flex");const t=e.type==="beacon"||e.type==="ally"||e.type==="plaque"||e.type==="ward"?e.type:"beacon";t!==this.lastEventType&&(this.lastEventType=t,this.eventIcoEl.innerHTML=z(t,11));const a=e.title||this.t(`ui.hud.event.${e.type}`),r=Math.max(0,Math.min(100,e.progress*100)),s=Math.max(0,Math.min(1,e.remainingSec/Math.max(1,e.durationSec||30)));this.eventRingEl.style.strokeDashoffset=(ns*(1-s)).toFixed(1);let n=`${Math.max(0,Math.ceil(e.remainingSec))}${this.t("ui.common.secUnit")}`;e.status==="success"&&(n=this.t("ui.hud.eventSuccess")),e.status==="failed"&&(n=this.t("ui.hud.eventFailed")),this.eventTitleEl.textContent=a,this.eventTimeEl.textContent=n,this.eventFillEl.style.width=`${r.toFixed(1)}%`,this.eventDirWrapEl.style.display="none",this.eventDirArrowEl.style.transform="",this.eventDirDistEl.textContent=""}updateOffscreenIndicatorsInPlace(e){const t=[];if(Array.isArray(e.offscreenIndicators)){for(const r of e.offscreenIndicators)if(t.push(r),t.length>=$i)break}const a=e.defenseEvent;a&&a.status!=="success"&&a.status!=="failed"&&typeof a.dirX=="number"&&typeof a.dirY=="number"&&(a.distanceMeters===void 0||a.distanceMeters>=2)&&t.length<$i&&!t.some(r=>r.kind==="event")&&t.push({id:`event_${a.type}`,kind:"event",eventType:a.type,dirX:a.dirX,dirY:a.dirY,distanceMeters:a.distanceMeters});for(let r=0;r<$i;r+=1){const s=this.edgeIndicators[r],n=t[r];if(!n){s.root.style.display="none";continue}const c=Math.hypot(n.dirX,n.dirY)||1,l=n.dirX/c,u=n.dirY/c,g=Math.max(7,Math.min(93,50+l*44)),b=Math.max(19,Math.min(81,50+u*34)),x=Math.atan2(u,l)*180/Math.PI+90;s.root.style.display="flex",s.root.style.left=`${g.toFixed(1)}%`,s.root.style.top=`${b.toFixed(1)}%`,s.root.className=`u1-edge-ind kind-${n.kind}`,s.arrow.style.transform=`rotate(${x.toFixed(0)}deg)`,s.dist.textContent=typeof n.distanceMeters=="number"?`${Math.round(n.distanceMeters)}m`:"";const f=n.kind==="chest"?"chest":n.kind==="event"?n.eventType==="ally"||n.eventType==="plaque"||n.eventType==="ward"?n.eventType:"beacon":"skull";s.lastKind!==`${n.kind}:${f}`&&(s.lastKind=`${n.kind}:${f}`,s.ico.innerHTML=z(f,12))}}updateActionButtons(e){const t=this.activeDailyRuleId||e.dailyRuleId||ss(),a=t==="noDash"||t==="no_dash"||e.dash.maxCharges<=0,r=!a&&e.dash.charges>0,s=Math.max(0,e.dash.cooldownRemaining),n=Math.max(.1,e.dash.cooldownMax||4),c=a?0:r?1:Math.max(0,Math.min(1,1-s/n));this.dashRingEl.style.strokeDashoffset=(is*(1-c)).toFixed(1),this.dashBtnEl.disabled=a||!r&&s>0,this.dashBtnEl.classList.toggle("daily-locked",a),a?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=this.t("ui.hud.dashLocked")):!r&&s>0?(this.dashCdEl.style.display="flex",this.dashCdEl.textContent=s.toFixed(1)):this.dashCdEl.style.display="none",!a&&e.dash.maxCharges>1?(this.dashChargeEl.style.display="flex",this.dashChargeEl.textContent=String(e.dash.charges)):this.dashChargeEl.style.display="none";const l=Math.max(0,Math.min(100,e.ultimate.gauge)),u=Math.max(1,Math.min(4,Math.round(e.ultimate.maxBars??3)));this.ensureUltSegments(u);const g=100/u,b=typeof e.ultimate.bars=="number"&&Number.isFinite(e.ultimate.bars)?Math.max(0,Math.min(u,Math.floor(e.ultimate.bars))):Math.min(u,Math.floor((l+.05)/g)),x=typeof e.ultimate.barProgress=="number"&&Number.isFinite(e.ultimate.barProgress)?Math.max(0,Math.min(1,e.ultimate.barProgress)):b>=u?1:Math.max(0,Math.min(1,(l-b*g)/g)),f=!!e.ultimate.ready,m=Math.max(0,e.ultimate.cooldownRemaining??0),v=!f&&(m>0||b>=1);for(let w=0;w<this.ultSegFills.length;w+=1){const h=this.ultSegFills[w],I=w<b?1:w===b?x:0,y=w<b;I<=.01?(h.style.opacity="0",h.setAttribute("stroke-dasharray",`0 ${Ba.toFixed(1)}`)):(h.style.opacity="1",h.setAttribute("stroke-dasharray",`${(this.ultSegArcLen*I).toFixed(1)} ${Ba.toFixed(1)}`)),h.classList.toggle("filled",y)}m>0&&!f?this.ultSubEl.textContent=`${Math.ceil(m)}${this.t("ui.common.secUnit")}`:b>=1?this.ultSubEl.textContent=`${b}/${u}칸`:this.ultSubEl.textContent=`${Math.floor(x*100)}%`,b>=1?(this.ultBarPipEl.style.display="flex",this.ultBarPipEl.textContent=String(b)):this.ultBarPipEl.style.display="none",this.ultBtnEl.disabled=!f,this.ultBtnEl.classList.toggle("ready",f),this.ultBtnEl.classList.toggle("full-bars",f&&b>=u),this.ultBtnEl.classList.toggle("on-cooldown",v),this.ultBtnEl.setAttribute("aria-label",`${this.t("ui.hud.ultimate")} ${b}/${u}칸${f?" 발동 가능":""}`)}updateElixirInPlace(e){const t=e?.id??null,a=!!e?.used,r=Math.max(0,Math.floor(e?.remaining??0)),s=t?`${t}:${a?1:0}:${r}`:"";if(s===this.lastElixirSig)return;if(this.lastElixirSig=s,!t){this.elixirBtnEl.style.display="none",this.elixirBtnEl.disabled=!0;return}const n=qa(t,this.gameData),c=e?.color||n?.color||"#ef4444",l=e?.name||n?.name||"영약";this.elixirBtnEl.style.display="flex",this.elixirBtnEl.style.setProperty("--elixir-color",c),this.elixirBtnEl.classList.toggle("is-used",a),this.elixirBtnEl.disabled=a,this.elixirBtnEl.setAttribute("aria-label",a?`${l} 사용함`:`${l} 사용 (남은 ${r}개)`),this.elixirIcoEl.style.display=a?"none":"inline-flex",this.elixirUsedEl.style.display=a?"block":"none",!a&&r>0?(this.elixirCountEl.style.display="flex",this.elixirCountEl.textContent=String(r)):this.elixirCountEl.style.display="none"}}function Xs(i){if(i.key)return i.key;const e=String(i.label||"").trim();return e.includes("본문")||e.includes("내 문파")?"ownSect":e==="기본"||e.includes("기본")?"base":e.includes("공명")?"resonance":e.includes("보조")||e.includes("패시브")||e.includes("심법")?"passiveAttack":e.includes("수련")||e.includes("무력")||e.includes("공격력")?"attackPower":"other"}function Sc(i,e){switch(Xs(i)){case"ownSect":{const a=e("power.ownSectShort");return a&&a!=="power.ownSectShort"?a:"내 문파"}case"base":{const a=e("power.baseShort");return a&&a!=="power.baseShort"?a:"기본"}case"attackPower":{const a=e("power.attack");return a&&a!=="power.attack"?a:"공격력"}case"trainingAttack":{const a=e("power.training");return a&&a!=="power.training"?a:"수련장 강화"}case"passiveAttack":{const a=e("power.passive");return a&&a!=="power.passive"?a:"보조 스킬"}case"resonance":{const a=e("power.resonanceShort");return a&&a!=="power.resonanceShort"?a:"공명"}default:return String(i.label||"").replace(/수련[·\s]*무력/g,"공격력").replace(/수련[·\s]*내공/g,"공격력").replace(/본문/g,"내 문파").replace(/타문/g,"다른 문파").trim()||"보너스"}}function Zs(i,e){const t=[];for(const a of i){if(!Number.isFinite(a.pct)||a.pct===0)continue;const r=Xs(a),s=Sc(a,e),n=Math.round(a.pct),c=r==="attackPower"?t.find(l=>l.key==="attackPower"):void 0;c?c.pct+=n:t.push({key:r,label:s,pct:n})}return t}function $c(i,e,t){if(i<=0)return"";const a=t("power.training")!=="power.training"?t("power.training"):"수련장 강화",r=t("power.passive")!=="power.passive"?t("power.passive"):"보조 스킬",s=Math.max(0,Math.min(i,Math.round(e))),n=Math.max(0,Math.round(i-s));return s>0&&n>0?`${a} +${s}% · ${r} +${n}%`:s>0&&n===0?`${a} +${s}%`:s===0&&n>0?`${r} +${n}%`:`${a} + ${r}`}const rs="gupa_lu_confirm_picks_v1",Mc=400;class Cc{el;t;callbacks;currentOffer=null;characterId="huashan";sectColor="#e58aa5";equippedWeapons=[];equippedPassives=[];skillsData={};banishMode=!1;choosing=!1;rerolling=!1;flipEntrancePending=!1;lastSignature="";maxObservedRerolls=1;showRecommendations=!0;confirmTwoTap=!1;hpRatio=1;bossSoon=!1;trainingMightPct=0;focusedChoiceId=null;flippedChoiceId=null;openedAtMs=0;pointerOrigin=null;recMap=new Map;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-lu-backdrop u1-lu-floating",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label","무공 선택"),document.addEventListener("click",a=>{if(!this.currentOffer||this.choosing||this.rerolling)return;const r=a.target;r&&(r.closest(".u1-lu-card-col")||r.closest('[data-ref="confirmBox"]')||r.closest("button")||(this.flippedChoiceId&&this.setFlippedChoice(null),this.focusedChoiceId&&this.clearSelection()))})}readPickCount(){try{const e=window.localStorage.getItem(rs),t=e?Number.parseInt(e,10):0;return Number.isFinite(t)&&t>0?t:0}catch{return 0}}recordPick(){try{window.localStorage.setItem(rs,String(this.readPickCount()+1))}catch{}}shouldPulseMoreStrip(){return this.readPickCount()<3&&!this.banishMode}isOpen(){return this.currentOffer!==null}getChoiceCount(){return this.currentOffer?.choices.length??0}canReroll(){return!!(this.currentOffer&&this.currentOffer.rerollsLeft>0)}isInputGuarded(){return performance.now()-this.openedAtMs<Mc}toggleFlipByIndex(e){if(!this.currentOffer||this.choosing||this.rerolling)return!1;const t=this.currentOffer.choices[e];return t?(this.setFlippedChoice(this.flippedChoiceId===t.id?null:t.id),!0):!1}moveFocus(e){if(!this.currentOffer||this.choosing||this.rerolling)return;const t=this.currentOffer.choices;if(t.length===0)return;const a=t.findIndex(s=>s.id===this.focusedChoiceId),r=a<0?e>0?0:t.length-1:(a+e+t.length)%t.length;this.setFocusedChoice(t[r].id)}clearSelection(){const e=!!(this.focusedChoiceId||this.flippedChoiceId);return this.flippedChoiceId&&this.setFlippedChoice(null),this.focusedChoiceId=null,this.el.querySelectorAll("[data-choice-id]").forEach(t=>{t.classList.remove("is-focused"),t.setAttribute("aria-selected","false")}),this.syncConfirmBox(!1),e}confirmFocused(){if(!this.currentOffer||this.choosing||this.rerolling)return!1;const e=this.focusedChoiceId??this.flippedChoiceId;return!e||this.isInputGuarded()?!1:this.banishMode?this.commitBanish(e):(this.commitChoice(e),!0)}chooseByIndex(e){if(!this.currentOffer||this.choosing||this.rerolling)return!1;const t=this.currentOffer.choices[e];return t?!this.confirmTwoTap&&!this.banishMode?this.isInputGuarded()?!1:(this.setFocusedChoice(t.id),this.commitChoice(t.id),!0):this.focusedChoiceId!==t.id?(this.setFocusedChoice(t.id),!0):this.isInputGuarded()?!1:this.banishMode?this.commitBanish(t.id):(this.commitChoice(t.id),!0):!1}chooseRecommended(){return this.confirmFocused()}setFlippedChoice(e){if(!this.currentOffer)return;const t=e&&this.currentOffer.choices.some(r=>r.id===e)?e:null;this.flippedChoiceId=t;const a=this.el.querySelector(".u1-lu-min-row");a&&a.classList.toggle("has-flipped",!!t),this.el.querySelectorAll(".u1-lu-card-col").forEach(r=>{const s=r.dataset.colId,n=!!(t&&s===t),c=!!(t&&s!==t);r.classList.toggle("is-flipped",n),r.classList.toggle("is-receded",c);const l=r.querySelector("[data-flip-id]");if(l){l.setAttribute("aria-expanded",n?"true":"false");const g=l.querySelector('[data-ref="flipLabel"]');g&&(g.textContent=n?"앞면으로":"스킬 설명")}const u=r.querySelector(".u1-lu-back-scroll");n&&u&&(u.scrollTop=0)})}commitBanish(e){const t=this.callbacks.onBanish(e);return t&&(this.banishMode=!1,this.focusedChoiceId=null,this.flippedChoiceId=null,this.lastSignature=""),t}commitChoice(e){if(this.choosing||this.rerolling)return;this.recordPick();const t=this.el.querySelectorAll(".u1-lu-card-col");this.choosing=!0,t.forEach(a=>{a.dataset.colId===e?a.classList.add("absorbing"):a.classList.add("dimmed")}),window.setTimeout(()=>{this.choosing=!1,this.callbacks.onChoose(e)},180)}setFocusedChoice(e){if(!this.currentOffer)return;const t=e&&this.currentOffer.choices.some(r=>r.id===e)?e:null,a=this.focusedChoiceId!==t;this.focusedChoiceId=t,this.el.querySelectorAll("[data-choice-id]").forEach(r=>{const s=!!(t&&r.dataset.choiceId===t);r.classList.toggle("is-focused",s),r.setAttribute("aria-selected",s?"true":"false")}),(this.confirmTwoTap||this.banishMode)&&this.syncConfirmBox(a&&!!t)}triggerRerollWithFlip(){if(!this.currentOffer||this.choosing||this.rerolling||this.currentOffer.rerollsLeft<=0)return!1;if(this.setFlippedChoice(null),oa().reduceMotion)return this.lastSignature="",this.callbacks.onReroll();this.rerolling=!0;const t=this.el.querySelectorAll(".u1-lu-vcard");return t.forEach(a=>{a.classList.remove("flip-in"),a.classList.add("flip-out")}),window.setTimeout(()=>{this.rerolling=!1,this.flipEntrancePending=!0,this.lastSignature="",this.callbacks.onReroll()||(this.flipEntrancePending=!1,t.forEach(r=>r.classList.remove("flip-out")))},175),!0}update(e,t,a,r,s,n,c){if(t&&(this.characterId=t),a&&(this.sectColor=a),r&&(this.equippedWeapons=r),s&&(this.equippedPassives=s),n&&(this.skillsData=n),c&&(typeof c.showRecommendations=="boolean"&&(this.showRecommendations=c.showRecommendations),typeof c.confirmTwoTap=="boolean"&&(this.confirmTwoTap=c.confirmTwoTap),typeof c.hpRatio=="number"&&Number.isFinite(c.hpRatio)&&(this.hpRatio=c.hpRatio),typeof c.bossSoon=="boolean"&&(this.bossSoon=c.bossSoon),typeof c.trainingMightPct=="number"&&Number.isFinite(c.trainingMightPct)&&(this.trainingMightPct=Math.max(0,Math.round(c.trainingMightPct)))),!e){document.documentElement.classList.remove("u1-lu-open"),this.currentOffer!==null&&(Se("levelup"),this.currentOffer=null,this.banishMode=!1,this.choosing=!1,this.rerolling=!1,this.flipEntrancePending=!1,this.lastSignature="",this.focusedChoiceId=null,this.flippedChoiceId=null,this.recMap.clear(),this.el.style.display="none",this.el.innerHTML="");return}const l=`${this.equippedWeapons.map(b=>`${b.id}${b.evolved?"E":""}`).join(",")}|${this.equippedPassives.map(b=>b.id).join(",")}`,u=`${e.offerId}:${e.newLevel}:${e.queuedCount}:${e.rerollsLeft}:${e.rerollsMax??""}:${e.banishesLeft}:${this.showRecommendations?1:0}:${this.confirmTwoTap?1:0}:${e.choices.map(b=>`${b.id}:${b.nextLevel}:${b.resonanceName??""}:${b.recommendScore??""}`).join(",")}:${this.banishMode?1:0}:${l}`;if(u===this.lastSignature)return;this.currentOffer?.offerId!==e.offerId?(this.openedAtMs=performance.now(),this.banishMode=!1,this.choosing=!1,this.rerolling=!1,this.focusedChoiceId=null,this.flippedChoiceId=null,this.maxObservedRerolls=Math.max(1,e.rerollsMax??Math.max(1,e.rerollsLeft))):e.rerollsMax&&e.rerollsMax>this.maxObservedRerolls?this.maxObservedRerolls=e.rerollsMax:e.rerollsLeft>this.maxObservedRerolls&&(this.maxObservedRerolls=e.rerollsLeft),this.currentOffer=e,this.lastSignature=u,document.documentElement.classList.add("u1-lu-open"),this.el.style.display="flex",this.renderOffer(e),this.flipEntrancePending=!1}resolveSectSkillMeta(e){const t=Ua(e.skillId,this.characterId,this.skillsData,void 0,e.sectOwnerId,e.isOwnSectSkill),a=e.kind==="sect"||this.skillsData[e.skillId]?.kind==="sect";if(!t.isSectOwned&&!a||!t.ownerId)return null;const r=typeof e.basePowerPct=="number"?Math.round(e.basePowerPct):t.basePowerPct;return{ownerId:t.ownerId,sectName:t.ownerSectName,sectColor:t.ownerColor||this.sectColor,isOwnSect:t.isOwnSect,basePowerPct:r}}resolveResonanceLabel(e){if(e.resonanceName&&e.resonanceName.trim())return e.resonanceName.trim();const t=this.skillsData[e.skillId];if(!t)return null;const a=new Set([...this.equippedWeapons.map(s=>s.id),...this.equippedPassives.map(s=>s.id)]),r=Array.isArray(t.resonances)?t.resonances:t.resonance&&typeof t.resonance=="object"?[t.resonance]:[];for(const s of r){const n=typeof s.with=="string"?s.with:typeof s.requires=="string"?s.requires:"",c=typeof s.name=="string"?s.name:"";if(c&&(!n||a.has(n)||n===this.characterId))return c}return null}buildPartnerLookup(){const e=new Map;for(const t of this.equippedWeapons){if(t.evolved)continue;const a=this.skillsData[t.id],r=a?.evolve?.needs;if(!r)continue;const s=a.evolve?.into?this.skillsData[a.evolve.into]:void 0;e.has(r)||e.set(r,{weaponId:t.id,weaponName:t.name||a.name||t.id,evoName:s?.name})}return{byPassiveId:e}}resolvePassivePartnerMatch(e,t){if(e.kind!=="passive")return null;const a=t.get(e.skillId);return a||(e.evolvesWeaponName?{weaponId:e.evolvesWeaponId??"",weaponName:e.evolvesWeaponName,evoName:e.evolveResultName}:null)}computeRecommendations(e,t){if(this.recMap.clear(),e.choices.length===0||!this.showRecommendations)return;const a=this.t,r=[];for(const n of e.choices){const c=this.resolveSectSkillMeta(n),l=this.resolvePassivePartnerMatch(n,t);if(typeof n.recommendScore=="number"&&Number.isFinite(n.recommendScore)){r.push({id:n.id,score:n.recommendScore,reason:n.recommendReason?.trim()||a("ui.levelup.rec.synergy"),explicitRec:n.recommended});continue}let u=50,g=a("ui.levelup.rec.upgrade");const b=/체력|회복|방어|보호|생명|불광|금종|흡수/.test(`${n.name} ${n.deltaText}`),x=/정예|마두|급소|치명|관통/.test(`${n.name} ${n.deltaText}`);n.isEvolutionAwaken?(u=100,g=a("ui.levelup.rec.evolve")):l!==null||n.canEvolve?(u=94,g=a("ui.levelup.rec.evolve")):this.hpRatio<.55&&b?(u=91,g=a("ui.levelup.rec.lowHp")):c?.isOwnSect?(u=88,g=a("ui.levelup.rec.ownSect")):this.bossSoon&&x?(u=85,g=a("ui.levelup.rec.bossSoon")):this.equippedWeapons.length<3&&n.isNew&&(n.kind==="weapon"||n.kind==="sect")?(u=82,g=a("ui.levelup.rec.needWeapon")):n.kind==="weapon"||n.kind==="sect"?u=73+Math.min(6,n.nextLevel):u=61+Math.min(5,n.nextLevel),n.recommended&&(u=Math.max(u,95)),r.push({id:n.id,score:u,reason:g,explicitRec:n.recommended})}r.sort((n,c)=>c.score-n.score);const s=r[0];s&&s.score>0&&this.recMap.set(s.id,{score:s.score,reason:s.reason})}resolveUltStageUpgradeInfo(e){const t=`${e.id} ${e.skillId}`;if(!(e.kind==="ultUpgrade"||!!e.isUltStageUpgrade||typeof e.ultStage=="number"||/ult_up_/i.test(t)||/초식/.test(e.name)||/제[123]초/.test(e.deltaText)))return{isUltUpgrade:!1,stageNum:null};if(e.ultStage===1||e.ultStage===2||e.ultStage===3)return{isUltUpgrade:!0,stageNum:e.ultStage};const r=t.match(/_s([123])\b/i)??e.deltaText.match(/제([123])초/)??e.name.match(/([123])초식/),s=r?Number(r[1]):0;return{isUltUpgrade:!0,stageNum:s===1||s===2||s===3?s:null}}resolveSkillLine1(e){const t=this.resolveUltStageUpgradeInfo(e);if(t.isUltUpgrade)return t.stageNum===1?"1초식 쓸기":t.stageNum===2?"2초식 탈출":t.stageNum===3?"3초식 결정타":"절초 강화";const a=`skill.${e.skillId}.short`,r=this.t(a);if(r&&r!==a&&!r.startsWith("skill."))return r.trim();const s=this.skillsData[e.skillId];if(typeof s?.short=="string"&&s.short.trim())return s.short.trim();const n=typeof s?.desc=="string"?s.desc:"",c=`${e.name} ${n} ${e.deltaText}`;return e.isEvolutionAwaken?"오의 각성":/회복|흡혈|치유|체력/.test(c)?"체력·생존":/기절|빙결|둔화|밀쳐/.test(c)?"제압·둔화":/출혈|매화흔/.test(c)?"출혈·폭발":/관통|직선|검기/.test(c)?"관통 검기":/회전|주위|호위|검진/.test(c)?"호위 회전":/번개|낙뢰|폭풍|광역/.test(c)?"광역 타격":/공격 속도|공속|재사용/.test(c)?"공속 강화":/이동 속도|신법|경공/.test(c)?"이속 강화":/치명/.test(c)?"치명 강화":/범위|반경/.test(c)?"범위 확대":e.kind==="passive"?"내공 보강":"광역 베기"}resolveSkillLine2(e,t){const a=`skill.${e.skillId}.line2`,r=this.t(a);if(r&&r!==a&&!r.startsWith("skill."))return r.trim();const s=this.skillsData[e.skillId];if(typeof s?.line2=="string"&&s.line2.trim())return s.line2.trim();const c=`${typeof s?.desc=="string"?s.desc:""} ${e.deltaText}`,l=c.match(/기절\s*([\d.]+초)/);if(l)return`기절 ${l[1]}`;const u=c.match(/(?:반경|범위|충격파)\s*\(?([\d.]+m)\)?/);if(u)return`범위 ${u[1]}`;const g=c.match(/둔화\s*(\d+%)/);if(g)return`둔화 ${g[1]}`;const b=c.match(/무적\s*(\+?[\d.]+초)/);if(b)return`무적 ${b[1]}`;if(c.match(/(?:출혈|매화흔)/))return"출혈 중첩";const f=c.match(/치명[^\d]*(\+?\d+%)/);if(f)return`치명 ${f[1]}`;const m=c.match(/(?:회복|흡혈)[^\d]*(\+?\d+%)/);if(m)return`회복 ${m[1]}`;const v=c.match(/관통\s*(\+?\d+)/);if(v)return`관통 ${v[1]}`;const w=c.match(/(?:재사용|대기)[^\d-]*(-?\d+%)/);if(w)return`대기 ${w[1]}`;const h=xi(e.deltaText),I=h.statRows[1]??h.statRows[0];if(I){const B=`${I.label.replace("재사용 대기","대기").replace("충격파 반경","반경").replace("검진 반경","반경").replace("치명타 확률","치명").replace("공격 속도","공속").replace("이동 속도","이속").replace("이동 둔화","둔화").replace("체력 회복","회복").replace("무적 지속","무적")} ${I.value.replace(/\s*→\s*/g,"→")}`;if(B.length<=10)return B}return/화상|연소|불/.test(c)?"화상 지속":/독|중독/.test(c)?"독 지속":/빙결|냉기|서리/.test(c)?"냉기 둔화":/밀쳐|넉백/.test(c)?"적 밀쳐냄":/끌어|모으/.test(c)?"적 끌어모음":/보호|방어|피해 감소/.test(c)?"피해 감소":/경험|은자|자석/.test(c)?"수집·성장":/절초/.test(c)?"절초 충전":t!=="광역 타격"?"연속 타격":"강력 일격"}resolveKeyChangeLine(e,t){const a=this.resolveUltStageUpgradeInfo(e);if(a.isUltUpgrade)return{cls:"sum-lv-ult",text:a.stageNum?`${a.stageNum}초식 강화`:"초식 강화"};const r=Math.max(0,e.nextLevel-1),s=t.choices.length===2||e.id.includes("branch")||e.id.includes("_lv3_")||e.id.includes("_lv6_")||e.name.includes("갈래");if(e.isEvolutionAwaken)return{cls:"sum-lv-evolve",text:"오의 각성"};if(s){const u=xi(e.deltaText).statRows[0],g=u?u.label.replace("공격 속도","공속").replace("치명타 확률","치명"):"",b=u?`갈래: ${g}`:"변초 갈래";return{cls:"sum-lv-branch",text:b.length<=10?b:"변초 갈래"}}if(e.isNew||r<=0)return{cls:"sum-lv-new",text:e.kind==="passive"?"새 심법":"새 무공"};const c=xi(e.deltaText).statRows[0];if(c){const l=c.value.replace(/\s*→\s*/g,"→"),g=`${c.label.replace("재사용 대기","대기").replace("공격 속도","공속").replace("이동 속도","이속").replace("치명타 확률","치명").replace("마두 추가 피해","마두").replace("마두 피해","마두").replace("공격 피해","피해").replace("받는 피해","취약")} ${l}`;if(g.length<=10)return{cls:"sum-lv-upgrade",text:g}}return{cls:"sum-lv-upgrade",text:`Lv${r}→${e.nextLevel}`}}resolveSummaryPowerText(e,t,a){if(t?.isOwnSect){const r=mt(t.sectName||this.characterId),s=Je(t.basePowerPct);return{text:`${r} ×${s}`,isOwn:!0}}return{text:"",isOwn:!1}}renderInlinePowerLine(e,t,a){if(!(!!t||!!(e.powerBreakdown&&e.powerBreakdown.length>0)||typeof e.powerTotalPct=="number"||e.kind==="weapon"||e.kind==="evolution"))return"";const s=e.powerBreakdown&&e.powerBreakdown.length>0?e.powerBreakdown:(()=>{const h=[],I=t?t.basePowerPct:Math.round(e.basePowerPct??100);return h.push({key:t?.isOwnSect?"ownSect":"base",label:t?.isOwnSect?"내 문파":"기본",pct:I}),typeof e.trainingBonusPct=="number"&&e.trainingBonusPct>0&&h.push({key:"attackPower",label:"공격력",pct:Math.round(e.trainingBonusPct)}),typeof e.resonanceBonusPct=="number"&&e.resonanceBonusPct>0?h.push({key:"resonance",label:"공명",pct:Math.round(e.resonanceBonusPct)}):a&&h.push({key:"resonance",label:"공명",pct:10}),h})(),n=Zs(s,this.t),c=typeof e.powerTotalPct=="number"?Math.round(e.powerTotalPct):n.reduce((h,I)=>h+I.pct,0),l=t?t.basePowerPct:Math.round(e.basePowerPct??100),u=Je(c),g=Je(l),b=t?.isOwnSect?mt(t.sectName||this.characterId):"",x=n.find(h=>h.key==="attackPower"),f=n.find(h=>h.key==="resonance"),m=[];if(t?.isOwnSect&&m.push(`${b} ${g}배`),x&&x.pct>0){const h=Je(Math.round(c/Math.max(1,l)*100));m.push(`수련 ${h}배`)}else if(f&&f.pct>0){const h=Je(Math.round(c/Math.max(1,l)*100));m.push(`공명 ${h}배`)}const v=m.length>=2?`(${m.join(" × ")})`:m.length===1?`(${m[0]})`:"",w=x?$c(x.pct,this.trainingMightPct,this.t):"";return`
      <div class="u1-lu-back-pwr ${t?.isOwnSect?"own":""} u1-tabular-num">
        <div class="u1-lu-back-pwr-head">
          <strong>위력 ${o(u)}배${v?` ${o(v)}`:""}</strong>
        </div>
        ${w?`<div class="u1-lu-back-pwr-src">${o(w)}</div>`:""}
      </div>
    `}renderOffer(e){const t=this.t,a=this.buildPartnerLookup(),{byPassiveId:r}=a;this.computeRecommendations(e,r),this.focusedChoiceId&&!e.choices.some(g=>g.id===this.focusedChoiceId)&&(this.focusedChoiceId=null),this.flippedChoiceId&&!e.choices.some(g=>g.id===this.flippedChoiceId)&&(this.flippedChoiceId=null);const s=e.choices.length===2?"count-2":e.choices.length>=4?"count-4":"count-3",n=e.choices.map((g,b)=>this.renderFlipCardColumn(g,b,e,r)).join(""),c=this.banishMode?`<div class="u1-lu-mini-context banish">${o(t("ui.levelup.banishActiveHint"))}</div>`:e.isChest?`<div class="u1-lu-mini-context chest">${z("chest",13)}<span>${o(t("ui.levelup.chestTitle"))}</span></div>`:e.choices.length===2?'<div class="u1-lu-mini-context branch"><span>변초 갈래 선택</span></div>':e.queuedCount>0?`<div class="u1-lu-mini-context queue"><span>${o(t("ui.levelup.queueMore",{count:e.queuedCount}))}</span></div>`:"",l=Math.max(1,Math.min(3,e.rerollCap??Math.max(this.maxObservedRerolls,e.rerollsLeft))),u=Array.from({length:l},(g,b)=>`<span class="u1-lu-orb-dot ${b<e.rerollsLeft?"filled":""}"></span>`).join("");this.el.innerHTML=`
      <div class="u1-lu-float-cluster u1-lu-flip-cluster" data-ref="floatCluster">
        ${c}
        <div class="u1-lu-cards-row u1-lu-min-row u1-lu-flip-row ${s} ${this.flippedChoiceId?"has-flipped":""}" role="listbox" aria-label="무공 고르기">
          ${n}
        </div>
        <div class="u1-lu-confirm-box is-hidden" data-ref="confirmBox" aria-live="polite"></div>
        <div class="u1-lu-round-tools" aria-label="새로고침과 제외">
          <button type="button" class="u1-lu-round-btn ${e.rerollsLeft<=0?"depleted":""}" data-action="reroll" ${e.rerollsLeft<=0?"disabled":""} aria-label="새로고침 남은 횟수 ${e.rerollsLeft}" title="새로고침 (R)">
            ${z("reroll",16)}
            <span class="u1-lu-round-badge u1-tabular-num">${e.rerollsLeft}</span>
            <span class="u1-lu-round-orbs" aria-hidden="true">${u}</span>
          </button>
          <button type="button" class="u1-lu-round-btn ${this.banishMode?"active-banish":""} ${e.banishesLeft<=0?"depleted":""}" data-action="toggle-banish" ${e.banishesLeft<=0?"disabled":""} aria-label="제외 남은 횟수 ${e.banishesLeft}" title="제외">
            ${z("banish",16)}
            <span class="u1-lu-round-badge u1-tabular-num">${e.banishesLeft}</span>
          </button>
        </div>
      </div>
    `,Kt(this.el),this.syncConfirmBox(!1),this.bindEvents()}renderFlipCardColumn(e,t,a,r){const s=this.resolveSectSkillMeta(e),n=this.resolveUltStageUpgradeInfo(e),c=this.resolveResonanceLabel(e),l=this.resolvePassivePartnerMatch(e,r),u=this.banishMode?void 0:this.recMap.get(e.id),g=e.id===this.focusedChoiceId,b=e.id===this.flippedChoiceId,x=!!(this.flippedChoiceId&&!b),f=!!s?.isOwnSect,m=a.choices.length;let v="grade-upgrade";n.isUltUpgrade||e.isEvolutionAwaken?v="grade-evolve":f?v="grade-own-sect":e.isNew&&(v="grade-new");const w=["u1-lu-vcard","u1-lu-min-card","u1-lu-taller-card",v];f&&w.push("is-own-sect"),n.isUltUpgrade&&w.push("is-ult-upgrade"),u&&w.push("is-recommended"),g&&w.push("is-focused"),this.flipEntrancePending&&w.push("flip-in"),this.banishMode&&e.canBanish!==!1&&w.push("banish-mode");const I=["u1-lu-card-col",t===0?"align-left":t===m-1?"align-right":"align-center"];b&&I.push("is-flipped"),x&&I.push("is-receded");const y=(m-1)/2,B=Math.round((y-t)*90);let M=`animation-delay:${this.flipEntrancePending?t*25:t*40}ms;--absorb-x:${B}px`;s&&(M+=`;--card-sect-color:${o(s.sectColor)};--card-sect-glow:${qt(s.sectColor,.32)}`);const $=this.resolveSkillLine1(e),L=this.resolveSkillLine2(e,$),C=this.resolveKeyChangeLine(e,a),k=this.resolveSummaryPowerText(e,s,c),P=[];u&&P.push(`<span class="u1-lu-min-tag rec">${o(this.t("ui.levelup.recBadge"))}</span>`),n.isUltUpgrade&&P.push('<span class="u1-lu-min-tag ult-upg">초식 강화</span>');const D=Math.max(0,e.nextLevel-1),T=n.isUltUpgrade?n.stageNum?`제${n.stageNum}초식 강화`:"초식 강화":e.isEvolutionAwaken?"오의 각성":e.isNew||D<=0?`신규 · Lv ${e.nextLevel}`:`Lv ${D} → ${e.nextLevel}`,F=this.skillsData[e.skillId]?.desc??"",_=xi(e.deltaText),S=_.descText||F||"",E=_.statRows.length>0?`<div class="u1-lu-back-stats">${_.statRows.slice(0,4).map(J=>`<div class="u1-lu-back-stat-row"><span>${o(J.label)}</span><strong class="u1-tabular-num">${o(J.value)}</strong></div>`).join("")}</div>`:"",U=this.renderInlinePowerLine(e,s,c);let H="";if(c){const J=e.resonanceDesc?.trim()||"같은 계열 스킬 조합 보너스 +10%";H=`<div class="u1-lu-back-extra res"><strong>스킬 공명 · ${o(c)}</strong><span>${o(J)}</span></div>`}else l?H=l.evoName?`<div class="u1-lu-back-extra evo">오의 재료 · ${o(l.weaponName)} 6성 + ${o(e.name)} → 오의 ${o(l.evoName)}</div>`:`<div class="u1-lu-back-extra evo">오의 재료 · ${o(l.weaponName)}</div>`:e.canEvolve&&e.evolvePartnerName&&(H=`<div class="u1-lu-back-extra evo">오의 가능 · ${o(e.evolvePartnerName.split("→")[0]?.trim()||e.evolvePartnerName)}</div>`);const V=this.shouldPulseMoreStrip()?"pulse-hint":"";return`
      <div class="${I.join(" ")}" data-col-id="${o(e.id)}" data-idx="${t}">
        <div class="u1-lu-flip-stage">
          <div class="u1-lu-flip-inner">
            <button
              type="button"
              class="${w.join(" ")} u1-lu-face u1-lu-face-front"
              style="${M}"
              data-choice-id="${o(e.id)}"
              data-idx="${t}"
              role="option"
              aria-selected="${g?"true":"false"}"
            >
              <kbd class="u1-key-cap u1-lu-keycap-corner" aria-hidden="true">${t+1}</kbd>
              ${P.length>0?`<div class="u1-lu-min-tags">${P.join("")}</div>`:""}
              <div class="u1-lu-orb-top">${Pe(e.icon,46)}</div>
              <div class="u1-lu-name">${o(e.name)}</div>
              <div class="u1-lu-info-3lines">
                <div class="u1-lu-line1 u1-lu-sum-short">${o($)}</div>
                <div class="u1-lu-line2">${o(L)}</div>
                <div class="u1-lu-line3 u1-lu-sum-lv ${C.cls} u1-tabular-num u1-nowrap">${o(C.text)}</div>
              </div>
              ${k.text?`<div class="u1-lu-sum-pwr u1-tabular-num u1-nowrap ${k.isOwn?"own":""}">${o(k.text)}</div>`:'<div class="u1-lu-sum-pwr-spacer" aria-hidden="true"></div>'}
            </button>

            <div
              class="${w.join(" ")} u1-lu-face u1-lu-face-back"
              data-back-choice-id="${o(e.id)}"
              role="button"
              tabindex="-1"
              aria-label="${o(e.name)} 상세 효과 · 눌러서 익히기"
            >
              <div class="u1-lu-back-scroll">
                <div class="u1-lu-back-head">
                  <strong class="u1-lu-back-name">${o(e.name)}</strong>
                  <span class="u1-lu-lv-pill u1-tabular-num u1-nowrap">${o(T)}</span>
                </div>
                ${S?`<div class="u1-lu-back-desc">${no(S,18)}</div>`:""}
                ${E}
                ${U}
                ${H}
              </div>
              <div class="u1-lu-back-cta-hint">눌러서 익히기</div>
            </div>
          </div>
        </div>

        <button
          type="button"
          class="u1-lu-more-strip ${V}"
          data-flip-id="${o(e.id)}"
          aria-expanded="${b?"true":"false"}"
          aria-label="${o(e.name)} 스킬 설명 보기"
        >
          ${z("info",13)}
          <span data-ref="flipLabel">${b?"앞면으로":"스킬 설명"}</span>
        </button>
      </div>
    `}syncConfirmBox(e){const t=this.currentOffer,a=this.el.querySelector('[data-ref="confirmBox"]');if(!t||!a)return;const s=(this.confirmTwoTap||this.banishMode)&&!!this.focusedChoiceId?t.choices.find(b=>b.id===this.focusedChoiceId)??null:null;if(!s){a.classList.add("is-hidden"),a.innerHTML="";return}const n=Yr(s.name),c=s.name.length<=10?"u1-lu-confirm-name u1-nowrap":"u1-lu-confirm-name",l=this.banishMode?`<span class="${c}">「${o(s.name)}」</span>${n} 제외하시겠습니까?`:`<span class="${c}">「${o(s.name)}」</span>${n} 익히시겠습니까?`,u=this.banishMode?"제외한다":"익힌다",g=this.banishMode?"u1-btn-danger":"u1-btn-cta";a.classList.remove("is-hidden"),a.innerHTML=`
      <div class="u1-lu-confirm-q">${l}</div>
      <div class="u1-lu-confirm-actions">
        <button type="button" class="u1-btn ${g} u1-lu-confirm-yes ${e?"pop-in":""}" data-action="confirm-choice" data-ref="confirmChoiceBtn">
          <span data-ref="confirmChoiceLabel">${o(u)}</span>
        </button>
        <button type="button" class="u1-btn u1-btn-glass u1-lu-confirm-no" data-action="cancel-choice">
          <span>다시 고르기</span>
        </button>
      </div>
    `,a.querySelector('[data-action="confirm-choice"]')?.addEventListener("click",()=>{this.confirmFocused()}),a.querySelector('[data-action="cancel-choice"]')?.addEventListener("click",()=>{this.clearSelection()})}handleCardPick(e){if(!(this.choosing||this.rerolling||this.isInputGuarded())){if(!this.confirmTwoTap&&!this.banishMode){this.setFocusedChoice(e),this.commitChoice(e);return}if(this.focusedChoiceId!==e){this.setFocusedChoice(e);return}if(this.banishMode){this.commitBanish(e);return}this.commitChoice(e)}}bindEvents(){this.el.querySelectorAll("[data-choice-id]").forEach(e=>{const t=e.dataset.choiceId;t&&(e.addEventListener("pointerdown",()=>{this.pointerOrigin="body"}),e.addEventListener("pointerenter",a=>{(a.pointerType==="mouse"||a.pointerType==="")&&e.classList.add("is-hovered")}),e.addEventListener("pointerleave",a=>{(a.pointerType==="mouse"||a.pointerType==="")&&e.classList.remove("is-hovered")}),e.addEventListener("click",a=>{if(this.pointerOrigin==="strip"){this.pointerOrigin=null,a.preventDefault(),a.stopPropagation();return}this.pointerOrigin=null,this.handleCardPick(t)}))}),this.el.querySelectorAll("[data-back-choice-id]").forEach(e=>{const t=e.dataset.backChoiceId;if(!t)return;let a=0,r=!1;e.addEventListener("pointerdown",s=>{this.pointerOrigin="body",a=s.clientY,r=!1}),e.addEventListener("pointermove",s=>{Math.abs(s.clientY-a)>8&&(r=!0)}),e.addEventListener("click",s=>{if(!s.target?.closest('[data-action="open-power-help"]')){if(r||this.pointerOrigin==="strip"){this.pointerOrigin=null,s.preventDefault(),s.stopPropagation();return}this.pointerOrigin=null,this.handleCardPick(t)}})}),this.el.querySelectorAll('[data-action="open-power-help"]').forEach(e=>{e.addEventListener("pointerdown",t=>{t.stopPropagation(),this.pointerOrigin="strip"}),e.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),this.pointerOrigin=null,this.callbacks.onOpenPowerHelp?.()})}),this.el.querySelectorAll("[data-flip-id]").forEach(e=>{const t=e.dataset.flipId;t&&(e.addEventListener("pointerdown",a=>{a.stopPropagation(),this.pointerOrigin="strip"}),e.addEventListener("click",a=>{a.preventDefault(),a.stopPropagation(),this.pointerOrigin=null,this.setFlippedChoice(this.flippedChoiceId===t?null:t)}))}),this.el.querySelectorAll('[data-action="reroll"]').forEach(e=>{e.addEventListener("click",()=>{this.isInputGuarded()||this.triggerRerollWithFlip()})}),this.el.querySelectorAll('[data-action="toggle-banish"]').forEach(e=>{e.addEventListener("click",()=>{this.choosing||this.rerolling||this.isInputGuarded()||!this.currentOffer||this.currentOffer.banishesLeft<=0||(this.banishMode=!this.banishMode,this.focusedChoiceId=null,this.flippedChoiceId=null,this.lastSignature="",this.renderOffer(this.currentOffer))})})}}const Ec=`
  <svg class="u1-google-g-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
    <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"/>
    <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"/>
    <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
  </svg>
`;function Lc(){try{const i=new URLSearchParams(window.location.search);return i.get("login")==="1"||i.get("login")==="true"||i.get("login")==="nickname"}catch{return!1}}function Tc(){try{return new URLSearchParams(window.location.search).get("login")==="nickname"}catch{return!1}}function ls(){try{const i=new URLSearchParams(window.location.search);if(i.get("login")==="1"||i.get("login")==="true"||i.get("login")==="nickname")return!1;const e=["char","stage","bot","t","god","rule","perf","stacktest","screen","splash","ranking"];for(const t of e)if(i.has(t))return!0;return!1}catch{return!1}}class Ac{el;auth;t;callbacks;openState=!1;step="choose";pendingGoogleNick=!1;googleBusy=!1;pendingRedirectRetry=!1;cleanupGoogleWatchers=null;inlineMsg="";nicknameDraft="";nicknameError="";isComposing=!1;vvHandler=null;constructor(e,t,a){this.auth=e,this.t=t,this.callbacks=a,this.el=document.createElement("div"),this.el.className="u1-login-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",t("ui.auth.heading"))}isOpenModal(){return this.openState}open(e="choose"){this.cleanupGoogleWatchers?.(),this.cleanupGoogleWatchers=null,this.googleBusy=!1,this.pendingRedirectRetry=!1,this.openState=!0,this.step=e,this.inlineMsg="",this.nicknameError="";const t=this.auth.getSession().displayName;this.nicknameDraft=t&&t.trim()?t.trim():aa(),this.el.style.display="flex",this.attachVisualViewport(),this.render()}close(){this.cleanupGoogleWatchers?.(),this.cleanupGoogleWatchers=null,this.googleBusy=!1,this.pendingRedirectRetry=!1,this.openState&&(this.openState=!1,this.step="choose",this.inlineMsg="",this.nicknameError="",this.detachVisualViewport(),this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"),this.el.style.display="none",this.el.innerHTML="")}attachVisualViewport(){this.detachVisualViewport();const e=window.visualViewport;if(!e)return;const t=()=>{if(!this.openState)return;const a=Math.max(0,window.innerHeight-e.height-e.offsetTop);a>80?(this.el.classList.add("kb-open"),this.el.style.setProperty("--u1-kb-pad",`${Math.round(a+16)}px`)):(this.el.classList.remove("kb-open"),this.el.style.removeProperty("--u1-kb-pad"))};this.vvHandler=t,e.addEventListener("resize",t),e.addEventListener("scroll",t)}detachVisualViewport(){const e=window.visualViewport;e&&this.vvHandler&&(e.removeEventListener("resize",this.vvHandler),e.removeEventListener("scroll",this.vvHandler)),this.vvHandler=null}render(){this.step==="privacy"?this.renderPrivacyStep():this.step==="nickname"?this.renderNicknameStep():this.renderChooseStep()}renderPrivacyStep(){const e=this.t;this.el.innerHTML=`
      <div class="u1-login-card u1-privacy-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${o(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${o(e("ui.auth.privacyTitle"))}</h2>
        </div>

        <div class="u1-privacy-list">
          <div class="u1-privacy-item">
            <strong>${o(e("ui.auth.privacySavedTitle"))}</strong>
            <p>${o(e("ui.auth.privacySavedBody"))}</p>
          </div>
          <div class="u1-privacy-item">
            <strong>${o(e("ui.auth.privacyNotSavedTitle"))}</strong>
            <p>${o(e("ui.auth.privacyNotSavedBody"))}</p>
          </div>
          <div class="u1-privacy-item">
            <strong>${o(e("ui.auth.privacyDeleteTitle"))}</strong>
            <p>${o(e("ui.auth.privacyDeleteBody"))}</p>
          </div>
        </div>

        <button type="button" class="u1-btn u1-btn-glass" style="width:100%" data-action="privacy-back">
          <span>${o(e("ui.common.confirm"))}</span>
        </button>
      </div>
    `,this.el.querySelector('[data-action="privacy-back"]')?.addEventListener("click",()=>{this.step="choose",this.render()})}renderChooseStep(){const e=this.t,a=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel");this.el.innerHTML=`
      <div class="u1-login-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${o(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${o(e("ui.auth.heading"))}</h2>
          <p class="u1-login-sub">${o(e("ui.auth.sub"))}</p>
        </div>

        <div class="u1-login-actions">
          <button type="button" class="u1-google-signin-btn ${this.googleBusy?"is-busy":""}" data-action="google" ${this.googleBusy?"disabled":""}>
            ${Ec}
            <span class="u1-google-signin-label">${o(this.googleBusy?e("ui.auth.signingIn"):e("ui.auth.googleBtn"))}</span>
          </button>

          <button type="button" class="u1-btn u1-btn-cta u1-guest-signin-btn" data-action="guest" ${this.googleBusy?"disabled":""}>
            <span>${o(e("ui.auth.guestBtn"))}</span>
          </button>
        </div>

        ${this.inlineMsg?`<div class="u1-login-inline-msg" role="status" aria-live="polite">${o(this.inlineMsg)}</div>`:""}

        <div class="u1-login-server-box" role="note">
          <span class="u1-test-server-badge${a.includes("테스트")?"":" is-online"}">${o(a)}</span>
          <p class="u1-login-server-note">${o(e("ui.auth.testNotice"))}</p>
        </div>

        <button type="button" class="u1-login-privacy-link" data-action="open-privacy">
          ${o(e("ui.auth.privacyLink"))}
        </button>
      </div>
    `,this.el.querySelector('[data-action="google"]')?.addEventListener("click",()=>{if(this.googleBusy)return;const r=this.pendingRedirectRetry;this.pendingRedirectRetry=!1,this.googleBusy=!0,this.inlineMsg="",this.render();let s=!1,n=!1,c=null;const l=()=>{window.removeEventListener("blur",b),window.removeEventListener("focus",x),document.removeEventListener("visibilitychange",f),c!==null&&(window.clearTimeout(c),c=null),window.clearTimeout(m),this.cleanupGoogleWatchers===l&&(this.cleanupGoogleWatchers=null)};this.cleanupGoogleWatchers=l;const u=(v,w=!1)=>{s||(s=!0,l(),this.googleBusy=!1,this.pendingRedirectRetry=w,this.openState&&(this.inlineMsg=v,this.render(),this.callbacks.onNotice(v)))},g=()=>{s||!this.googleBusy||(c!==null&&window.clearTimeout(c),c=window.setTimeout(()=>{s||!this.googleBusy||this.auth.getSession().mode!=="google"&&u(e("ui.auth.errCancelled"))},1600))},b=()=>{n=!0,c!==null&&(window.clearTimeout(c),c=null)},x=()=>{n&&g()},f=()=>{document.visibilityState==="hidden"?b():document.visibilityState==="visible"&&n&&g()},m=window.setTimeout(()=>{u(e("ui.auth.errCancelled"))},3e4);window.addEventListener("blur",b),window.addEventListener("focus",x),document.addEventListener("visibilitychange",f),Promise.resolve().then(()=>this.auth.signInGoogle(r?{preferRedirect:!0}:void 0)).then(v=>{if(s||(s=!0,l(),this.googleBusy=!1,!this.openState))return;if(v.ok){this.pendingRedirectRetry=!1,!!(v.hasNickname??v.session.hasNickname)&&!!v.session.displayName&&!/^무명객\d{4}$/.test(v.session.displayName)?(this.close(),this.callbacks.onEnteredAsGuest(v.session.displayName)):(this.pendingGoogleNick=!0,this.step="nickname",this.nicknameError="",this.nicknameDraft=v.session.displayName||aa(),this.render());return}const w=v.code==="POPUP_BLOCKED",h=v.code==="CANCELLED";this.pendingRedirectRetry=w;const I=h?e("ui.auth.errCancelled"):w?e("ui.auth.errPopupBlocked"):v.message||e("ui.auth.errRetry");this.inlineMsg=I,this.render(),this.callbacks.onNotice(I)}).catch(v=>{const w=typeof v?.code=="string"?String(v.code).toLowerCase():"",h=w.includes("popup-blocked"),I=w.includes("popup-closed-by-user")||w.includes("cancelled-popup-request")||w.includes("popup-closed")||w.includes("cancelled"),y=e(h?"ui.auth.errPopupBlocked":I?"ui.auth.errCancelled":"ui.auth.errRetry");u(y,h)})}),this.el.querySelector('[data-action="guest"]')?.addEventListener("click",()=>{this.googleBusy||(this.pendingGoogleNick=!1,this.step="nickname",this.nicknameError="",this.nicknameDraft.trim()||(this.nicknameDraft=aa()),this.render())}),this.el.querySelector('[data-action="open-privacy"]')?.addEventListener("click",()=>{this.step="privacy",this.render()})}renderNicknameStep(){const e=this.t,a=this.auth.getConfig().serverLabel||e("ui.auth.serverLabel"),r=oi(this.nicknameDraft);this.el.innerHTML=`
      <div class="u1-login-card u1-nick-card">
        <div class="u1-login-head">
          <div class="u1-login-seal">${o(e("ui.game.sealText"))}</div>
          <h2 class="u1-login-title">${o(e("ui.nickname.heading"))}</h2>
          <p class="u1-login-sub">${o(e("ui.nickname.sub"))}</p>
        </div>

        <form class="u1-nick-form" data-ref="nickForm" novalidate>
          <div class="u1-nick-input-row">
            <input
              type="text"
              class="u1-nick-input"
              data-ref="nickInput"
              value="${o(this.nicknameDraft)}"
              placeholder="${o(e("ui.nickname.placeholder"))}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              inputmode="text"
              enterkeyhint="done"
              aria-label="${o(e("ui.nickname.label"))}"
            />
            <button type="button" class="u1-btn u1-btn-glass u1-nick-random-btn" data-action="random-nick">
              <span>${o(e("ui.nickname.randomBtn"))}</span>
            </button>
          </div>

          <div class="u1-nick-meta-row">
            <span class="u1-nick-hint">${o(e("ui.nickname.ruleHint"))}</span>
            <span class="u1-nick-count ${r>Ct?"over":""}" data-ref="nickCount">${r} / ${Ct}자</span>
          </div>

          <div class="u1-nick-error" data-ref="nickError" role="alert" aria-live="polite" style="display:${this.nicknameError?"block":"none"}">
            ${o(this.nicknameError)}
          </div>

          <div class="u1-nick-btn-row">
            <button type="button" class="u1-btn u1-btn-glass u1-nick-back-btn" data-action="back-choose">
              <span>${o(e("ui.common.back"))}</span>
            </button>
            <button type="submit" class="u1-btn u1-btn-cta u1-nick-confirm-btn" data-action="confirm-nick">
              <span>${o(e("ui.nickname.confirmStart"))}</span>
            </button>
          </div>
        </form>

        <div class="u1-login-server-box" role="note">
          <span class="u1-test-server-badge${a.includes("테스트")?"":" is-online"}">${o(a)}</span>
          <p class="u1-login-server-note">${o(e("ui.nickname.laterHint"))}</p>
        </div>
      </div>
    `;const s=this.el.querySelector('[data-ref="nickInput"]'),n=this.el.querySelector('[data-ref="nickCount"]'),c=this.el.querySelector('[data-ref="nickError"]'),l=this.el.querySelector('[data-ref="nickForm"]'),u=this.el.querySelector('[data-action="confirm-nick"]'),g=(b,x)=>{this.nicknameDraft=b;const f=oi(b);n&&(n.textContent=`${f} / ${Ct}자`,n.classList.toggle("over",f>Ct)),c&&this.nicknameError&&zt(b).valid&&(this.nicknameError="",c.textContent="",c.style.display="none")};s&&(s.addEventListener("compositionstart",()=>{this.isComposing=!0}),s.addEventListener("compositionend",()=>{this.isComposing=!1,g(s.value)}),s.addEventListener("input",()=>{g(s.value)}),s.addEventListener("focus",()=>{window.setTimeout(()=>{u?.scrollIntoView({behavior:"smooth",block:"nearest"})},180)})),this.el.querySelector('[data-action="random-nick"]')?.addEventListener("click",()=>{const b=Ms(this.nicknameDraft);this.nicknameDraft=b,this.nicknameError="",s&&(s.value=b,g(b)),c&&(c.textContent="",c.style.display="none")}),this.el.querySelector('[data-action="back-choose"]')?.addEventListener("click",()=>{this.step="choose",this.nicknameError="",this.render()}),l?.addEventListener("submit",b=>{if(b.preventDefault(),this.isComposing)return;const x=s?s.value:this.nicknameDraft,f=zt(x);if(!f.valid||!f.cleaned){this.nicknameError=f.error||e("ui.nickname.invalidFallback"),c&&(c.textContent=this.nicknameError,c.style.display="block"),s?.focus();return}const m=f.cleaned;this.auth.checkNicknameAvailability(m).then(v=>{if(!v.available){this.nicknameError=v.reason||e("ui.nickname.duplicateError"),c&&(c.textContent=this.nicknameError,c.style.display="block");return}this.pendingGoogleNick?this.auth.setNickname(m).then(w=>{w.ok&&(this.pendingGoogleNick=!1,this.close(),this.callbacks.onEnteredAsGuest(w.nickname||m))}):this.auth.signInGuest(m).then(w=>{w.ok&&(this.close(),this.callbacks.onEnteredAsGuest(w.session.displayName))})})})}}class Rc{el;t;onClose;openState=!1;activeCharId="huashan";lastSave=null;lastData=null;constructor(e,t){this.t=e,this.onClose=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.onClose()})}isOpenModal(){return this.openState}open(e,t,a){this.openState=!0,this.lastSave=e,this.lastData=t,this.activeCharId=a||e.selectedCharacterId||"huashan",this.el.style.display="flex",this.render()}close(){this.openState&&(this.openState=!1,this.el.style.display="none",this.el.innerHTML="")}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,a=this.t,r=eo(t.meta),s=ht(t.characters),n=s.find(M=>M.id===this.activeCharId)??s[0],c=gt(e,n.id,n),l=e.characterMastery[n.id]??{kills:0,survivalSec:0,runs:0,clears:0,score:0},u=Nt(l.score,t.meta),g=Math.max(0,r.findIndex(M=>M.id===u.id)),b=g<r.length-1?r[g+1]:null,x=a(u.nameKey)||u.fallbackName,f=b?Math.max(0,Math.min(100,Math.round((l.score-u.reqScore)/Math.max(1,b.reqScore-u.reqScore)*100))):100,m=n.color,v=qt(m,.36),w=Wt(m),h=M=>t.skills[M]?.name||na[M]||M,I=s.map(M=>{const $=e.characterMastery[M.id],L=Nt($?.score??0,t.meta),C=a(L.nameKey)||L.fallbackName,k=M.id===n.id,P=gt(e,M.id,M);return`
          <button
            type="button"
            class="u1-mastery-sect-chip ${k?"active":""} ${P?"":"locked"}"
            data-mastery-char="${o(M.id)}"
            style="--chip-color:${o(M.color)}"
          >
            <div class="u1-mastery-chip-avatar">${Ce(M.id,M.color,M.secondaryColor,"avatar",M.name,!P)}</div>
            <div class="u1-mastery-chip-sect">${o(M.sect.replace(/파$|사$/,""))}</div>
            <div class="u1-mastery-chip-rank">${o(C)}</div>
          </button>
        `}).join(""),y=r.map((M,$)=>{const L=a(M.nameKey)||M.fallbackName;return`
          <div class="u1-rank-step ${$<=g?"reached":""} ${$===g?"current":""}">
            <span class="u1-rank-dot"></span>
            <span class="u1-rank-lbl">${o(L)}</span>
          </div>
        `}).join(""),B=r.map((M,$)=>{const L=a(M.nameKey)||M.fallbackName,C=n.masteryTraits?.[M.id],k=$===0,P=$===g,D=$<=g,T=Math.max(0,M.reqScore-l.score),F=si(C?.name||(k?`${n.sect} 입문`:`${L} 비전 특성`)),_=si(C?.desc||(k?`시작 무공 ${h(n.startSkill)} · 절기 ${h(n.sectSkill)} · 절초 ${h(n.ultimate)}`:"문파 숙련이 쌓이면 고유 효과가 열린다.")),S=M.reqScore<=0?"기본 경지":`필요 숙련 ${G(M.reqScore)}점`,E=P?'<span class="u1-path-pill u1-trait-now-pill">현재 위치</span>':D?`<span class="u1-path-pill cleared">${o(a("ui.mastery.traitOpen"))}</span>`:`<span class="u1-path-pill">${o(`${G(T)}점 남음`)}</span>`;return`
          <div class="u1-trait-card ${D?"unlocked":"locked"} ${P?"current":""}" data-rank-id="${o(M.id)}">
            <div class="u1-trait-head">
              <span class="u1-trait-rank-pill ${D?"unlocked":""} ${P?"current":""}">${$+1}단 · ${o(L)}</span>
              <span class="u1-trait-name">${o(F)}</span>
              ${E}
            </div>
            <div class="u1-trait-desc">${o(_)}</div>
            <div class="u1-trait-req">${o(S)}</div>
          </div>
        `}).join(""),q=b?`${G(l.score)} / ${G(b.reqScore)}점 · ${a(b.nameKey)||b.fallbackName}까지`:`${G(l.score)}점 · 최고 경지 달성`;this.el.innerHTML=`
      <div
        class="u1-sheet-panel u1-hub-sheet"
        style="--sect-color:${o(m)};--sect-glow:${v};--sect-contrast:${w}"
      >
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div>
            <div class="u1-sheet-title">${o(a("ui.mastery.title"))}</div>
            <div class="u1-sheet-sub">${o(a("ui.mastery.sub"))}</div>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${o(a("ui.common.close"))}">
            ${z("close",18)}
          </button>
        </div>

        <div class="u1-mastery-strip">${I}</div>

        <div class="u1-sheet-body">
          <section class="u1-mastery-hero-card">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="width:54px;height:54px;flex-shrink:0">
                ${Ce(n.id,n.color,n.secondaryColor,"avatar",n.name,!c)}
              </div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;gap:7px">
                  <span style="font-size:18px;font-weight:800;color:#fff">${o(n.sect)} ${o(n.name)}</span>
                  <span class="u1-path-pill cleared">${o(x)}</span>
                </div>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px">
                  출전 ${G(l.runs)}회 · 수호 ${G(l.clears)}회 · 처치 ${G(l.kills)} · 누적 ${Ne(l.survivalSec)}
                </div>
              </div>
            </div>

            <div class="u1-rank-ladder">${y}</div>

            <div class="u1-unlock-row" style="margin-top:6px">
              <div class="u1-unlock-row-head">
                <span>${o(q)}</span>
                <span class="u1-unlock-meta">${f}%</span>
              </div>
              <div class="u1-unlock-track">
                <div class="u1-unlock-fill" style="width:${f}%"></div>
              </div>
            </div>
          </section>

          <div class="u1-section-label">${o(a("ui.mastery.traitsTitle"))} (${r.length}단)</div>
          <div class="u1-trait-list">${B}</div>
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${o(a("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,lt(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(M=>{M.addEventListener("click",()=>this.onClose())}),this.el.querySelectorAll("[data-mastery-char]").forEach(M=>{M.addEventListener("click",()=>{const $=M.dataset.masteryChar;$&&$!==this.activeCharId&&(this.activeCharId=$,this.render())})})}}const Ic=4e3;class Bc{el;t;callbacks;activeTip=null;leftHandMode=!1;keyboardMode=!0;autoHideTimer=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-coach-layer",this.el.style.display="none"}setLeftHandMode(e){this.leftHandMode=e,this.activeTip&&this.render(this.activeTip)}setKeyboardMode(e){this.keyboardMode!==e&&(this.keyboardMode=e,this.activeTip&&this.render(this.activeTip))}getActiveTip(){return this.activeTip}maybeShow(e,t){return t.dismissedAll||t.seenTips.includes(e)||this.activeTip===e?!1:(this.clearTimer(),this.activeTip=e,this.el.style.display="block",this.render(e),this.autoHideTimer=window.setTimeout(()=>{const a=this.activeTip;this.hide(),a&&this.callbacks.onDismissTip(a)},Ic),!0)}dismissIfActive(e,t=!1){this.activeTip===e&&(this.hide(),t&&this.callbacks.onDismissTip(e))}hide(){this.clearTimer(),this.activeTip&&(this.activeTip=null,this.el.style.display="none",this.el.innerHTML="")}clearTimer(){this.autoHideTimer!==null&&(window.clearTimeout(this.autoHideTimer),this.autoHideTimer=null)}render(e){const t=this.t,a=this.leftHandMode?"beside-left":"beside-right";let r=this.keyboardMode?t("ui.tip.dash.kbd"):t("ui.tip.dash.touch"),s=`${a} tip-dash`;e==="ultimate"?(r=this.keyboardMode?t("ui.tip.ultimate.kbd"):t("ui.tip.ultimate.touch"),s=`${a} tip-ultimate`):e==="chest"?(r=t("ui.tip.chest.short"),s="pos-bottom-edge tip-chest"):e==="levelUp"?(r=t("ui.tip.levelUp.short"),s="pos-levelup-mini tip-levelUp"):e==="qiGauge"?(r=t("ui.tip.qiGauge.short"),s="pos-bottom-edge tip-qi"):e==="bossPatternAim"&&(r=t("ui.tip.bossPatternAim"),s="tip-boss-aim"),this.el.innerHTML=`
      <div class="u1-coach-mini ${s}" role="status" aria-live="polite" data-tip-id="${e}">
        <span class="u1-coach-mini-text">${o(r)}</span>
        <button type="button" class="u1-coach-mini-close" data-action="ok" aria-label="${o(t("ui.common.close"))}">✕</button>
      </div>
    `,this.el.querySelector('[data-action="ok"]')?.addEventListener("click",()=>{const n=this.activeTip;this.hide(),n&&this.callbacks.onDismissTip(n)})}}function Js(i){const t=[{label:i("ui.controls.move"),keys:"WASD · 방향키 / 끌기",wide:!0},{label:i("ui.controls.dash"),keys:"길게 누르기 · 쓸기 · Space",wide:!0,sub:"화면을 눌러 방향을 잡고 떼면 경공 — 급하면 빠르게 쓸어넘기기"},{label:i("ui.controls.ultimate"),keys:"E",wide:!0,sub:"절초는 모은 만큼 이어 쓴다 — 1초식 쓸기 · 2초식 탈출 · 3초식 결정타"},{label:i("ui.controls.cards"),keys:"1 · 2 · 3"},{label:i("ui.controls.pause"),keys:"Esc / P"},{label:i("ui.controls.mute"),keys:"M"}].map(r=>`
        <div class="u1-ctrl-item ${r.wide?"wide":""}">
          <div class="u1-ctrl-main-row">
            <span class="u1-ctrl-label">${o(r.label)}</span>
            <kbd class="u1-ctrl-kbd">${o(r.keys)}</kbd>
          </div>
          ${r.sub?`<div class="u1-ctrl-sub">${o(r.sub)}</div>`:""}
        </div>
      `).join(""),a=`
    <div class="u1-ctrl-tech-list">
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${o(i("ui.controls.qiChargeLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${o(i("ui.controls.qiChargeDesc"))}</span>
      </div>
      <div class="u1-ctrl-tech-row">
        <span class="u1-ctrl-tech-tag">${o(i("ui.controls.postDashLabel"))}</span>
        <span class="u1-ctrl-tech-desc">${o(i("ui.controls.postDashDesc"))}</span>
      </div>
    </div>
  `;return`
    <div class="u1-section-label">${o(i("ui.controls.heading"))}</div>
    <div class="u1-controls-table" role="region" aria-label="${o(i("ui.controls.heading"))}">
      ${t}
    </div>
    ${a}
  `}class zc{el;t;callbacks;open=!1;confirmAbandon=!1;lastSnap=null;lastSkills=null;lastSettings=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true")}show(e,t,a){this.lastSnap=e,this.lastSkills=t,a&&(this.lastSettings=a),!this.open&&(this.open=!0,this.confirmAbandon=!1,this.el.style.display="flex",this.render(e,t))}refreshAudio(e){if(this.lastSettings=e,!this.open||!this.lastSnap||!this.lastSkills)return;const t=!e.muted&&e.bgmEnabled!==!1,a=!e.muted&&e.sfxEnabled!==!1,r=this.el.querySelector('[data-action="pause-toggle-bgm"]'),s=this.el.querySelector('[data-action="pause-toggle-sfx"]');r&&(r.classList.toggle("off",!t),r.setAttribute("aria-pressed",String(t)),r.innerHTML=z(t?"musicOn":"musicOff",16)),s&&(s.classList.toggle("off",!a),s.setAttribute("aria-pressed",String(a)),s.innerHTML=z(a?"sfxOn":"sfxOff",16))}hide(){this.open&&(this.open=!1,this.confirmAbandon=!1,this.el.style.display="none",this.el.innerHTML="")}renderEvoGuide(e,t){const a=this.t,r=new Set(e.passives.map(n=>n.id)),s=[];for(const n of e.weapons){if(n.evolved){s.push(`
          <div class="u1-evo-row awakened">
            <span class="u1-evo-pair">${o(n.name)}</span>
            <span class="u1-path-pill cleared">${o(a("ui.pause.evoAwakened"))}</span>
          </div>
        `);continue}const c=t[n.id];if(!c?.evolve)continue;const l=c.evolve.needs,u=c.evolve.into,g=t[l]?.name??l,b=t[u]?.name??u,x=r.has(l);s.push(`
        <div class="u1-evo-row ${x?"ready":""}">
          <span class="u1-evo-pair">${o(n.name)} + ${o(g)} → <strong>${o(b)}</strong></span>
          <span class="u1-path-pill ${x?"cleared":""}">${o(x?a("ui.pause.evoReady"):a("ui.pause.evoMissing",{partner:g}))}</span>
        </div>
      `)}return s.length===0?"":`
      <div class="u1-section-label">${o(a("ui.pause.evoGuideTitle"))}</div>
      <div class="u1-evo-list">${s.join("")}</div>
    `}render(e,t){const a=this.t,r=Math.max(0,Math.round(((e.stats?.might??1)-1)*100));let s="";for(let m=0;m<Co;m+=1){const v=e.weapons[m];if(!v)s+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${o(a("ui.pause.emptySlot"))}</div></div>`;else{const w=v.evolved?`${a("ui.levelup.badgeAwaken")}${v.totalDamage?` · ${ha(v.totalDamage)}`:""}`:`${v.level}${a("ui.common.starSuffix")}${v.totalDamage?` · ${ha(v.totalDamage)}`:""}`,h=Ua(v.id,e.characterId,t,void 0,v.sectOwnerId,v.isOwnSectSkill),I=v.powerBreakdown&&v.powerBreakdown.length>0?v.powerBreakdown:(()=>{const L=[],C=h.isOwnSect,k=h.basePowerPct;return L.push({key:C?"ownSect":"base",label:C?"내 문파":"기본",pct:k}),r>0&&L.push({key:"attackPower",label:"공격력",pct:r}),L})(),y=Zs(I,this.t),B=typeof v.powerTotalPct=="number"?Math.round(v.powerTotalPct):y.reduce((L,C)=>L+C.pct,0),q=Je(B),M=mt(e.characterId),$=h.isOwnSect?r>0?`${M} ${Je(h.basePowerPct)}배 · 수련·보조 포함`:`${M} ${Je(h.basePowerPct)}배`:r>0?"수련·보조 포함":"";s+=`
          <div class="u1-equip-chip weapon-chip ${h.isOwnSect?"own-sect":""}">
            <div class="u1-equip-icon">${Pe(v.icon,28)}</div>
            <div class="u1-equip-body">
              <div class="u1-equip-name">${o(v.name)}</div>
              <div class="u1-equip-meta u1-tabular-num">${o(w)}</div>
              <div class="u1-equip-pwr-row">
                <div class="u1-equip-pwr-head">
                  <span class="u1-equip-pwr-total ${h.isOwnSect?"own":""} u1-tabular-num">위력 ${o(q)}배</span>
                </div>
                ${$?`<span class="u1-equip-pwr-detail u1-tabular-num">${o($)}</span>`:""}
              </div>
            </div>
          </div>
        `}}let n="";for(let m=0;m<Eo;m+=1){const v=e.passives[m];v?n+=`
          <div class="u1-equip-chip">
            <div class="u1-equip-icon passive">${Pe(v.icon,28)}</div>
            <div style="min-width:0">
              <div class="u1-equip-name">${o(v.name)}</div>
              <div class="u1-equip-meta">${v.level}${o(a("ui.common.starSuffix"))}${v.summary?` · ${o(v.summary)}`:""}</div>
            </div>
          </div>
        `:n+=`<div class="u1-equip-chip empty"><div class="u1-equip-meta">${o(a("ui.pause.emptySlot"))}</div></div>`}const c=e.stats,l=`
      <div class="u1-stat-pills">
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${o(a("ui.pause.statMight"))}</div>
          <div class="u1-stat-pill-v">${Math.round((c?.might??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${o(a("ui.pause.statCooldown"))}</div>
          <div class="u1-stat-pill-v">${Math.round((c?.cooldown??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${o(a("ui.pause.statArea"))}</div>
          <div class="u1-stat-pill-v">${Math.round((c?.area??1)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${o(a("ui.pause.statMove"))}</div>
          <div class="u1-stat-pill-v">${(c?.moveSpeed??3.2).toFixed(1)}m/초</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${o(a("ui.pause.statCrit"))}</div>
          <div class="u1-stat-pill-v">${Math.round((c?.critChance??.05)*100)}%</div>
        </div>
        <div class="u1-stat-pill">
          <div class="u1-stat-pill-k">${o(a("ui.pause.statArmor"))}</div>
          <div class="u1-stat-pill-v">피해 -${Math.round(c?.armor??0)}</div>
        </div>
      </div>
    `,u=ae[e.characterId]??ae.huashan,g=Ce(e.characterId,e.sectColor||u.color,u.secondaryColor,"avatar",u.name),b=this.renderEvoGuide(e,t),x=!this.lastSettings?.muted&&this.lastSettings?.bgmEnabled!==!1,f=!this.lastSettings?.muted&&this.lastSettings?.sfxEnabled!==!1;this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head u1-pause-sheet-head">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <div class="u1-sheet-avatar-wrap">${g}</div>
            <div style="min-width:0">
              <div class="u1-sheet-title">${o(a("ui.pause.title"))}</div>
              <div class="u1-sheet-sub">${Ne(e.elapsedSec)} · ${o(a("ui.common.levelPrefix"))} ${e.level} · ${o(a("ui.hud.kills"))} ${G(e.kills)}</div>
            </div>
          </div>
          <div class="u1-pause-head-right">
            <div class="u1-quick-audio-row compact" role="group" aria-label="빠른 소리 켬 끔">
              <button
                type="button"
                class="u1-quick-audio-btn ${x?"":"off"}"
                data-action="pause-toggle-bgm"
                aria-pressed="${x}"
                aria-label="${o(`${a("ui.audio.bgmLabel")} ${a(x?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
                title="${o(a("ui.audio.bgmLabel"))}"
              >${z(x?"musicOn":"musicOff",16)}</button>
              <button
                type="button"
                class="u1-quick-audio-btn ${f?"":"off"}"
                data-action="pause-toggle-sfx"
                aria-pressed="${f}"
                aria-label="${o(`${a("ui.audio.sfxLabel")} ${a(f?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
                title="${o(a("ui.audio.sfxLabel"))}"
              >${z(f?"sfxOn":"sfxOff",16)}</button>
            </div>
            <span class="u1-silver-chip">${z("silver",14)} ${G(e.silver)}</span>
          </div>
        </div>

        <div class="u1-sheet-body">
          <div class="u1-section-label">${o(a("ui.pause.equippedWeapons"))} (${e.weapons.length}/${Co})</div>
          <div class="u1-equip-grid">${s}</div>

          <div class="u1-section-label">${o(a("ui.pause.equippedPassives"))} (${e.passives.length}/${Eo})</div>
          <div class="u1-equip-grid">${n}</div>

          ${b}

          ${l}

          ${Js(a)}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-cta" data-action="resume">
            ${z("play",18)}
            <span>${o(a("ui.pause.resume"))}</span>
          </button>
          <div class="u1-sheet-foot-row u1-pause-foot-4">
            <button type="button" class="u1-btn u1-btn-glass" data-action="open-manual">
              <span>도감</span>
            </button>
            <button type="button" class="u1-btn u1-btn-glass" data-action="open-help">
              <span>${o(a("ui.settings.openHelp"))}</span>
            </button>
            <button type="button" class="u1-btn u1-btn-glass" data-action="settings">
              ${z("settings",15)}
              <span>${o(a("ui.pause.settings"))}</span>
            </button>
            <button type="button" class="u1-btn ${this.confirmAbandon?"u1-btn-danger":"u1-btn-glass"}" data-action="abandon">
              <span>${o(this.confirmAbandon?a("ui.pause.abandonConfirm"):a("ui.pause.abandon"))}</span>
            </button>
          </div>
        </div>
      </div>
    `,lt(this.el),Kt(this.el),this.el.querySelector('[data-action="pause-toggle-bgm"]')?.addEventListener("click",()=>this.callbacks.onToggleBgm?.()),this.el.querySelector('[data-action="pause-toggle-sfx"]')?.addEventListener("click",()=>this.callbacks.onToggleSfx?.()),this.el.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.callbacks.onResume()),this.el.querySelector('[data-action="settings"]')?.addEventListener("click",()=>this.callbacks.onOpenSettings()),this.el.querySelector('[data-action="open-help"]')?.addEventListener("click",()=>this.callbacks.onOpenHelp?.("power")),this.el.querySelector('[data-action="open-manual"]')?.addEventListener("click",()=>{const m=[...e.weapons.map(v=>v.id),...e.passives.map(v=>v.id)];this.callbacks.onOpenManual?.(e.characterId,m)}),this.el.querySelectorAll('[data-action="open-power-help"]').forEach(m=>{m.addEventListener("click",v=>{v.stopPropagation(),this.callbacks.onOpenHelp?.("power")})}),this.el.querySelector('[data-action="abandon"]')?.addEventListener("click",()=>{this.confirmAbandon?this.callbacks.onAbandon():(this.confirmAbandon=!0,this.render(e,t))})}}const er="gupa_pwa_hint_dismissed_v1",Pc="구파일방: 혈월의 밤 — 무협 생존 액션",cs="구파일방: 혈월의 밤",xn="어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.",ds="./assets/pwa/og-image.png";let xa=null,us=!1;const Wn=new Set;function Mi(i,e){typeof document>"u"||document.head.querySelector(i)||document.head.appendChild(e())}function We(i,e,t){if(typeof document>"u")return;let a=document.head.querySelector(`meta[${i}="${e}"]`);a||(a=document.createElement("meta"),a.setAttribute(i,e),document.head.appendChild(a)),a.content=t}function Dc(){if(typeof document>"u"||us)return;us=!0,document.title=Pc;const i=document.head.querySelector('link[rel="icon"]');if(i)i.type="image/png",i.sizes.value="32x32",i.href="./assets/pwa/favicon-32.png";else{const e=document.createElement("link");e.rel="icon",e.type="image/png",e.setAttribute("sizes","32x32"),e.href="./assets/pwa/favicon-32.png",document.head.appendChild(e)}Mi('link[rel="icon"][sizes="64x64"]',()=>{const e=document.createElement("link");return e.rel="icon",e.type="image/png",e.setAttribute("sizes","64x64"),e.href="./assets/pwa/favicon-64.png",e}),We("name","description",xn),We("property","og:type","website"),We("property","og:locale","ko_KR"),We("property","og:title",cs),We("property","og:description",xn),We("property","og:image",ds),We("property","og:image:width","1200"),We("property","og:image:height","630"),We("name","twitter:card","summary_large_image"),We("name","twitter:title",cs),We("name","twitter:description",xn),We("name","twitter:image",ds),Mi('link[rel="manifest"]',()=>{const e=document.createElement("link");return e.rel="manifest",e.href="./manifest.webmanifest",e}),We("name","theme-color","#0a0e1b"),We("name","apple-mobile-web-app-capable","yes"),We("name","apple-mobile-web-app-status-bar-style","black-translucent"),We("name","mobile-web-app-capable","yes"),We("name","apple-mobile-web-app-title","구파일방"),Mi('link[rel="apple-touch-icon"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-icon",e.href="./assets/pwa/apple-touch-icon.png",e}),Mi('link[rel="apple-touch-startup-image"]',()=>{const e=document.createElement("link");return e.rel="apple-touch-startup-image",e.href="./assets/pwa/splash-portrait.png",e}),window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),xa=e,Wn.forEach(t=>t())}),window.addEventListener("appinstalled",()=>{xa=null,Vn(),Wn.forEach(e=>e())})}function tr(){if(typeof window>"u")return!1;try{return window.matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches?!0:!!navigator.standalone}catch{return!1}}function Nc(){try{return sessionStorage.getItem(er)==="1"}catch{return!1}}function Vn(){try{sessionStorage.setItem(er,"1")}catch{}}function Yn(){return xa!==null}async function ar(){if(!xa)return"unavailable";try{await xa.prompt();const i=await xa.userChoice;return xa=null,Wn.forEach(e=>e()),i.outcome}catch{return"unavailable"}}function qc(){return typeof document<"u"&&!!document.fullscreenElement}async function Hc(){if(typeof document>"u")return!1;try{if(document.fullscreenElement)return await document.exitFullscreen(),!1;const i=document.documentElement;if(i.requestFullscreen){await i.requestFullscreen();try{const e=screen.orientation;e&&typeof e.lock=="function"&&await e.lock("portrait")}catch{}return!0}}catch{}return!1}const ps=[{id:"fastestClear",label:"최단 돌파",ariaLabel:"장별 최단 돌파 시간"},{id:"mostKills",label:"최다 처치",ariaLabel:"최다 처치"},{id:"bestTime",label:"최고 생존",ariaLabel:"최고 생존 시간"},{id:"tournamentStreak",label:"비무 연승",ariaLabel:"비무대회 연승"}];function _c(i){try{const e=new Date(i),t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${t}.${a}`}catch{return"--.--"}}function Oc(){try{const i=new URLSearchParams(window.location.search);return i.get("ranking")==="1"||i.get("ranking")==="true"||i.get("ranking")==="global"}catch{return!1}}function jc(){try{return new URLSearchParams(window.location.search).get("ranking")==="local"?"local":"global"}catch{return"global"}}function vn(i,e,t){const a=(e||"").trim();if(a)return a;switch((i||"").trim().toLowerCase()){case"offline":return"오프라인 상태여서 전체 순위를 불러오지 못했습니다.";case"auth_required":case"unauthenticated":return"계정 연결을 마친 뒤 전체 순위를 불러올 수 있습니다.";case"permission_denied":return"서버 권한 확인 중이라 잠시 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.";case"index_building":return"순위 색인을 준비하는 중입니다. 잠시 뒤 다시 열어 보세요.";case"error":return"전체 순위를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.";default:return t==="tournamentStreak"?"아직 비무대회 연승 기록이 없습니다. 타이틀의 비무대회에서 첫 우승에 도전해 보세요.":t==="fastestClear"?"아직 이 부문에서 장을 돌파한 기록이 없습니다. 첫 돌파 기록을 남겨 보세요.":"아직 이 부문에 등록된 기록이 없습니다. 첫 기록을 남겨 보세요."}}function gs(){try{const i=window,e=i.__game?.leaderboardProvider??i.__game?.globalLeaderboard??i.__GUPA_LEADERBOARD_PROVIDER__;if(!e||typeof e!="object"||typeof e.isEnabled=="function"&&!e.isEnabled())return null;if(typeof e.queryGlobal=="function"||typeof e.fetchTop=="function")return e}catch{}return null}class Uc{el;t;callbacks;openState=!1;scope="global";category="bestTime";stageFilter="all";sectFilter="all";save=null;data=null;nickname="";authConfig=null;highlightRunId=null;prevBestRank=null;isTabCrossFade=!1;globalLoading=!1;globalError="";globalEmptyReason="";globalStatus="";globalEntries=[];globalMyEntry=null;globalQueryKey="";globalReqSeq=0;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop u1-rank-backdrop",this.el.style.zIndex="43",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.setAttribute("aria-label",e("ui.ranking.title")),this.el.addEventListener("click",a=>{a.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t,a,r,s){Se("ranking"),this.openState=!0,this.save=e,this.data=t,this.nickname=a,this.authConfig=r??null,this.scope=s?.scope??"global",s?.category&&(this.category=s.category),this.highlightRunId=s?.highlightRunId??null,this.prevBestRank=s?.prevBestRank??null,this.globalQueryKey="",this.globalError="",this.globalEmptyReason="",this.globalStatus="",this.isTabCrossFade=!1,this.el.style.display="flex",this.render()}refresh(e,t){this.save=e,this.nickname=t,this.openState&&(this.globalQueryKey="",this.isTabCrossFade=!1,this.render())}close(){this.openState&&(Se("ranking"),this.openState=!1,this.highlightRunId=null,this.prevBestRank=null,this.isTabCrossFade=!1,this.el.style.display="none",this.el.innerHTML="")}renderMetricPrimary(e){return this.category==="tournamentStreak"?`${G(e.kills)}연승`:this.category==="mostKills"?`${G(e.kills)}명`:Ne(e.elapsedSec)}renderMetricSub(e){if(this.category==="tournamentStreak")return`누적 우승 ${G(Math.max(0,Math.round(e.elapsedSec)))}회`;const t=we.find(r=>r.id===e.stageId),a=t?`${t.order}장`:e.stageId;return this.category==="mostKills"?`${a} · ${Ne(e.elapsedSec)}`:this.category==="fastestClear"?`${a} 돌파 · ${G(e.kills)}처치`:`${a}${e.victory?" 돌파":""} · ${G(e.kills)}처치`}renderRowHtml(e,t,a={}){const r=this.data,s=r?.characters[e.characterId]??ae[e.characterId]??ae.huashan,n=e.companionId?r?.characters[e.companionId]??ae[e.companionId]??null:null,c=e.rank===1?"rank-1":e.rank===2?"rank-2":e.rank===3?"rank-3":"rank-n",l=!a.reduceMotion&&e.rank<=3&&!a.isPinned?"has-medal-sheen":"",u=[!a.isPinned&&!a.reduceMotion?"u1-rank-row-enter":"",a.isNewRise&&!a.reduceMotion?"u1-rank-row-rise":"",a.isPushedDown&&!a.reduceMotion?"u1-rank-row-pushed":"",l].filter(Boolean).join(" "),g=[`--u1-rank-idx:${Math.min(t,12)}`];a.isNewRise&&a.riseFromPx&&g.push(`--u1-rise-from:${Math.round(a.riseFromPx)}px`);const b=a.isPinned?"":`data-rank-num="${e.rank}"`,x=`<div class="u1-rank-badge u1-tabular-num ${c}" ${b}>${e.rank}</div>`,f=Ce(e.characterId,s.color,s.secondaryColor,"avatar",s.name),m=this.category==="tournamentStreak"?"":n?`<span class="u1-rank-tag ally">함께·${o(n.sect)}</span>`:`<span class="u1-rank-tag solo">${o(this.t("ui.result.modeSolo"))}</span>`,v=`<span class="u1-rank-tag train u1-tabular-num">수련${e.trainingLevels}</span>`,w=_c(e.timestamp),h=e.versionUnverified?`<span class="u1-rank-ver-tag unverified">${o(e.versionNote||"판본 미확인")}</span>`:e.isLegacyBuild?`<span class="u1-rank-ver-tag legacy">${o(e.versionNote||"이전 판")}</span>`:"",I=e.isLegacyBuild&&!a.isPinned?"is-legacy":"";let y="";if(a.isNewRise){const k=a.rankDelta??0,P=k>0?`▲${k}`:"신규";y=`<span class="u1-rank-delta-chip" role="status">${o(P)}</span>`}const B=this.category==="tournamentStreak"?"streak":this.category==="mostKills"?"kills":"time",q=this.category==="tournamentStreak"||this.category==="mostKills"?e.kills:e.elapsedSec,M=a.isPinned?"":`data-rank-score="${Math.round(q)}" data-score-type="${B}"`,$=this.callbacks.getAuthSession?.(),L=this.scope==="global"&&(!$||$.mode!=="google"),C=!!e.isMe&&!L;return`
      <div class="u1-rank-row ${c} ${C?"is-me":""} ${I} ${a.isPinned?"pinned":""} ${u}" style="${g.join(";")}">
        ${x}
        <div class="u1-rank-avatar" style="--sect-color:${o(s.color)}">${f}</div>
        <div class="u1-rank-main">
          <div class="u1-rank-top-line">
            <div class="u1-rank-name-line">
              <strong class="u1-rank-nick">${o(e.nickname)}</strong>
              ${C&&!a.isPinned?'<span class="u1-rank-me-pill">나</span>':""}
              ${y}
              ${h}
              ${a.isPinned?'<span class="u1-rank-me-pill">나</span>':""}
            </div>
            <span class="u1-rank-sect">${o(s.sect)}</span>
          </div>
          <div class="u1-rank-bottom-line">
            <div class="u1-rank-meta-line">
              ${v}
              ${m}
            </div>
            <div class="u1-rank-score-sub u1-tabular-num">${o(this.renderMetricSub(e))}</div>
          </div>
        </div>
        <div class="u1-rank-right-col">
          <div class="u1-rank-score-val u1-tabular-num" ${M}>${o(this.renderMetricPrimary(e))}</div>
          <div class="u1-rank-date u1-tabular-num">${o(w)}</div>
        </div>
      </div>
    `}render(){if(!this.save||!this.data)return;Se("ranking");const e=this.t,t=oa(),a=this.authConfig?.serverLabel||e("ui.auth.serverLabel"),r=ka(this.data,this.authConfig);this.category==="bySect"&&(this.category="bestTime"),!r&&this.category==="tournamentStreak"&&(this.category="fastestClear");const s=r?ps:ps.filter(y=>y.id!=="tournamentStreak"),n=s.map(y=>`
        <button
          type="button"
          class="u1-rank-cat-btn ${this.category===y.id?"active":""}"
          data-cat="${y.id}"
          aria-label="${o(y.ariaLabel)}"
        >
          <span>${o(y.label)}</span>
        </button>
      `).join("");let c="";this.category!=="tournamentStreak"&&(this.scope==="local"||gs())&&(c=`<div class="u1-rank-filter-bar" role="tablist" aria-label="장 걸러보기">${[`<button type="button" class="u1-rank-filter-pill ${this.stageFilter==="all"?"active":""}" data-stage-filter="all">전체 장</button>`,...we.map(B=>`
            <button
              type="button"
              class="u1-rank-filter-pill ${this.stageFilter===B.id?"active":""}"
              data-stage-filter="${o(B.id)}"
            >${B.order}장</button>
          `)].join("")}</div>`);const l=this.callbacks.getAuthSession?.(),u=!l||l.mode!=="google",g=u?`
        <div class="u1-rank-guest-banner" data-ref="rankGuestBanner">
          <span class="u1-rank-guest-text">구글에 연결하면 내 기록도 순위에 오릅니다</span>
          ${this.callbacks.onLinkGoogle?`<button type="button" class="u1-btn u1-rank-google-btn" data-action="rank-link-google">
                   ${zi(13)}
                   <span>구글 연결</span>
                 </button>`:""}
        </div>
      `:"",b=gs();let x="",f="",m=[];const v=this.save.tournament,w=this.category==="tournamentStreak"?`
          <div class="u1-rank-tr-summary">
            <div class="u1-rank-tr-stat"><span>현재 연승</span><strong class="u1-tabular-num">${v?.currentStreak??0}연승</strong></div>
            <div class="u1-rank-tr-stat"><span>최고 연승</span><strong class="u1-tabular-num">${v?.bestStreak??0}연승</strong></div>
            <div class="u1-rank-tr-stat"><span>누적 우승</span><strong class="u1-tabular-num">${v?.totalWins??0}회</strong></div>
            <div class="u1-rank-tr-stat"><span>우승 도장</span><strong class="u1-tabular-num">${v?.seals.length??0}/10</strong></div>
          </div>
        `:"";if(this.scope==="global")if(!b)x=`
          ${g}
          ${w}
          <div class="u1-rank-locked-card" role="status">
            <div class="u1-rank-locked-icon">${z("lock",28)}</div>
            <span class="u1-test-server-badge${a.includes("테스트")?"":" is-online"}">${o(a)}</span>
            <h3 class="u1-rank-locked-title">${o(e("ui.ranking.globalLockedTitle"))}</h3>
            <p class="u1-rank-locked-desc">${o(e("ui.ranking.globalLockedDesc"))}</p>
            <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="switch-local">
              <span>${o(e("ui.ranking.viewMyRecords"))}</span>
            </button>
          </div>
        `;else{const y=this.category==="tournamentStreak"?"tournamentStreak:all:all":`${this.category}:${this.stageFilter}:${this.sectFilter}`;if(this.globalQueryKey!==y&&this.triggerGlobalFetch(b,y),this.globalLoading){const B=Array.from({length:5},()=>`
            <div class="u1-rank-skel-row" aria-hidden="true">
              <span class="u1-skel-dot"></span>
              <span class="u1-skel-avatar"></span>
              <div class="u1-skel-lines"><span class="u1-skel-line w70"></span><span class="u1-skel-line w45"></span></div>
              <span class="u1-skel-score"></span>
            </div>
          `).join("");x=`${g}${w}<div class="u1-rank-list" aria-busy="true">${B}</div>`}else if(this.globalError)x=`
            ${g}
            ${w}
            <div class="u1-rank-locked-card" role="alert">
              <h3 class="u1-rank-locked-title">${o(this.globalError)}</h3>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
                <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-action="retry-global"><span>다시 불러오기</span></button>
                <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="switch-local"><span>${o(e("ui.ranking.viewMyRecords"))}</span></button>
              </div>
            </div>
          `;else if(this.globalEntries.length===0){const B=vn(this.globalStatus,this.globalEmptyReason,this.category);x=`
            ${g}
            ${w}
            <div class="u1-rank-empty" data-ref="rankEmptyReason">
              <div class="u1-rank-empty-icon">${z("trophy",26)}</div>
              <p class="u1-rank-empty-text">${o(B)}</p>
              <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="retry-global"><span>다시 불러오기</span></button>
            </div>
          `}else if(m=this.globalEntries.slice(0,50),x=`
            ${g}
            ${w}
            <div class="u1-rank-list" role="list">
              ${m.map((B,q)=>this.renderRowHtml(B,q,{isPinned:!1,reduceMotion:t.reduceMotion})).join("")}
            </div>
          `,!u){const B=this.globalMyEntry??m.find(q=>q.isMe)??null;if(B)f=`
                <div class="u1-rank-my-pinned" aria-label="내 순위 고정" data-ref="myPinnedRank">
                  <div class="u1-rank-pinned-label">${!m.some($=>$.isMe)?`내 순위 <strong class="u1-tabular-num">${B.rank}위</strong> · 순위표 밖`:`내 순위 <strong class="u1-tabular-num">${B.rank}위</strong>`}</div>
                  ${this.renderRowHtml(B,0,{isPinned:!0,reduceMotion:t.reduceMotion})}
                </div>
              `;else{const q=this.category==="tournamentStreak"?"아직 비무대회 연승 순위가 없습니다 — 비무대회에 도전해 기록을 남겨 보세요":this.t("ui.ranking.noRankPrompt");f=`
                <div class="u1-rank-my-pinned is-unranked" aria-label="내 순위 고정" data-ref="myPinnedRank">
                  <div class="u1-rank-pinned-label">${o(q)}</div>
                </div>
              `}}}else if(this.category==="tournamentStreak"){const y=[...v?.streakRecords??[]].sort((q,M)=>M.streak-q.streak||M.timestamp-q.timestamp),B=Object.values(this.save.upgrades??{}).reduce((q,M)=>q+Math.max(0,Math.floor(M||0)),0);m=y.slice(0,30).map((q,M)=>({rank:M+1,id:`tr_${q.timestamp}_${M}`,nickname:this.nickname||"무명객",characterId:q.sectId,companionId:null,stageId:"tournament",difficultyId:"normal",victory:!0,elapsedSec:q.wins,kills:q.streak,level:1,trainingLevels:B,timestamp:q.timestamp,isMe:!0,versionNote:q.buildVersion||""})),m.length===0?x=`
          ${g}
          ${w}
          <div class="u1-rank-empty" data-ref="rankEmptyReason">
            <div class="u1-rank-empty-icon">${z("trophy",26)}</div>
            <p class="u1-rank-empty-text">아직 비무대회 연승 기록이 없습니다. 타이틀의 비무대회에서 첫 우승에 도전해 보세요.</p>
          </div>
        `:(x=`
          ${g}
          ${w}
          <div class="u1-rank-list" role="list">
            ${m.map((q,M)=>this.renderRowHtml(q,M,{isPinned:!1,reduceMotion:t.reduceMotion})).join("")}
          </div>
        `,f=`
          <div class="u1-rank-my-pinned" aria-label="내 최고 기록 고정" data-ref="myPinnedRank">
            <div class="u1-rank-pinned-label">${o(e("ui.ranking.myPinnedLabel"))}</div>
            ${this.renderRowHtml(m[0],0,{isPinned:!0,reduceMotion:t.reduceMotion})}
          </div>
        `)}else if(m=Za(this.save,this.nickname,{category:this.category,stageId:this.stageFilter,characterId:this.sectFilter}),m.length===0){const y=this.category==="fastestClear"?e("ui.ranking.emptyClear"):e("ui.ranking.emptyLocal");x=`
          ${g}
          <div class="u1-rank-empty">
            <div class="u1-rank-empty-icon">${z("trophy",26)}</div>
            <p class="u1-rank-empty-text">${o(y)}</p>
            ${this.callbacks.onStartPlay?`<button type="button" class="u1-btn u1-btn-cta u1-compact-btn" data-action="start-play">${o(e("ui.ranking.startRunBtn"))}</button>`:""}
          </div>
        `}else{const y=this.highlightRunId?m.findIndex(C=>C.id===this.highlightRunId):-1,B=y>=0?Math.max(0,m.length-1-y):0,q=y>=0?this.prevBestRank&&this.prevBestRank>m[y].rank?this.prevBestRank-m[y].rank:B:0,M=Math.min(260,Math.max(64,B*66));x=`
          ${g}
          <div class="u1-rank-list" role="list">
            ${m.map((C,k)=>this.renderRowHtml(C,k,{isPinned:!1,isNewRise:k===y,isPushedDown:y>=0&&k>y,riseFromPx:M,rankDelta:q,reduceMotion:t.reduceMotion})).join("")}
          </div>
        `;const $=m[0],L=u?"이 기기 최고 기록":e("ui.ranking.myPinnedLabel");f=`
          <div class="u1-rank-my-pinned" aria-label="내 최고 기록 고정">
            <div class="u1-rank-pinned-label">${o(L)}</div>
            ${this.renderRowHtml($,0,{isPinned:!0,isNewRise:y===0,rankDelta:y===0?q:0,reduceMotion:t.reduceMotion})}
          </div>
        `}const h=this.isTabCrossFade&&!t.reduceMotion?"u1-rank-crossfade":"";this.el.innerHTML=`
      <div class="u1-sheet-panel u1-rank-panel ${t.reduceMotion?"u1-motion-reduced":""}" data-ref="rankPanel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head u1-rank-head">
          <div class="u1-rank-head-title-wrap">
            <div class="u1-sheet-title">${o(e("ui.ranking.title"))}</div>
            <span class="u1-rank-head-nick">${o(this.nickname)}</span>
          </div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${o(e("ui.common.close"))}">
            ${z("close",18)}
          </button>
        </div>

        <div class="u1-rank-controls">
          <div class="u1-rank-scope-seg" role="tablist" aria-label="순위 범위">
            <button type="button" class="u1-rank-scope-btn ${this.scope==="global"?"active":""}" data-scope="global">
              ${b?"":z("lock",13)}
              <span>${o(e("ui.ranking.scopeGlobal"))}</span>
            </button>
            <button type="button" class="u1-rank-scope-btn ${this.scope==="local"?"active":""}" data-scope="local">
              <span>${o(e("ui.ranking.scopeLocal"))}</span>
            </button>
          </div>

          <div class="u1-rank-cat-tabs" data-count="${s.length}" role="tablist" aria-label="순위 분류" style="grid-template-columns:repeat(${s.length},minmax(0,1fr))">
            ${n}
          </div>

          ${c}
        </div>

        <div class="u1-sheet-body u1-rank-body ${h}">
          ${x}
        </div>

        ${f}
      </div>
    `,lt(this.el);const I=this.el.querySelector('[data-ref="rankPanel"]');if(m.length>0&&!this.globalLoading){const y=m.length;this.el.querySelectorAll("[data-rank-num]").forEach((M,$)=>{const L=Number(M.dataset.rankNum||"1"),C=Math.max(L+3,Math.min(y+2,L+6));Ve({el:M,from:C,to:L,durationMs:500,delayMs:Math.min($,10)*40,format:k=>String(Math.max(1,Math.round(k))),scope:"ranking",popOnFinish:L<=3,sound:$===0?"confirmOnly":"none"})}),this.el.querySelectorAll("[data-rank-score]").forEach((M,$)=>{const L=Number(M.dataset.rankScore||"0"),C=M.dataset.scoreType||"time";L>0&&Ve({el:M,from:0,to:L,durationMs:500,delayMs:Math.min($,10)*40,format:k=>C==="streak"?`${G(Math.round(k))}연승`:C==="kills"?`${G(Math.round(k))}명`:Ne(k),scope:"ranking",popOnFinish:$===0,sound:$===0?"tickAndConfirm":"none"})})}I&&(li("ranking",()=>{I.classList.add("u1-motion-skipped")}),I.addEventListener("pointerdown",y=>{if(!Nn("ranking"))return;const B=y.target;Ai("ranking"),(!B||!B.closest("button"))&&y.stopPropagation()},{capture:!0})),this.el.querySelector('[data-action="close"]')?.addEventListener("click",()=>this.callbacks.onClose()),this.el.querySelector('[data-action="switch-local"]')?.addEventListener("click",()=>{this.scope="local",this.isTabCrossFade=!0,this.render()}),this.el.querySelector('[data-action="retry-global"]')?.addEventListener("click",()=>{this.globalQueryKey="",this.globalError="",this.globalEmptyReason="",this.globalStatus="",this.render()}),this.el.querySelector('[data-action="rank-link-google"]')?.addEventListener("click",()=>{this.callbacks.onLinkGoogle?.()}),this.el.querySelector('[data-action="start-play"]')?.addEventListener("click",()=>{this.callbacks.onClose(),this.callbacks.onStartPlay?.()}),this.el.querySelectorAll("[data-scope]").forEach(y=>{y.addEventListener("click",()=>{const B=y.dataset.scope;B&&B!==this.scope&&(this.scope=B,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-cat]").forEach(y=>{y.addEventListener("click",()=>{const B=y.dataset.cat;B&&B!==this.category&&(this.category=B,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-stage-filter]").forEach(y=>{y.addEventListener("click",()=>{const B=y.dataset.stageFilter||"all";B!==this.stageFilter&&(this.stageFilter=B,this.isTabCrossFade=!0,this.render())})}),this.el.querySelectorAll("[data-sect-filter]").forEach(y=>{y.addEventListener("click",()=>{const B=y.dataset.sectFilter||"all";B!==this.sectFilter&&(this.sectFilter=B,this.isTabCrossFade=!0,this.render())})})}triggerGlobalFetch(e,t){this.globalLoading=!0,this.globalError="",this.globalEmptyReason="",this.globalStatus="",this.globalQueryKey=t;const a=++this.globalReqSeq,r=e.queryGlobal??e.fetchTop;if(!r){this.globalLoading=!1,this.globalError=this.t("ui.auth.errRetry");return}const s=this.category;Promise.resolve(r.call(e,{category:s,stageId:s==="tournamentStreak"?void 0:this.stageFilter,characterId:s==="tournamentStreak"?void 0:this.sectFilter,limit:50})).then(n=>{a!==this.globalReqSeq||!this.openState||(this.globalLoading=!1,Array.isArray(n)?(this.globalEntries=n,this.globalMyEntry=n.find(c=>c.isMe)??null,this.globalStatus=n.length>0?"ok":"empty",this.globalEmptyReason=""):n&&Array.isArray(n.entries)?(this.globalEntries=n.entries,this.globalMyEntry=n.myEntry??n.entries.find(c=>c.isMe)??null,this.globalStatus=typeof n.status=="string"?n.status:n.entries.length>0?"ok":"empty",this.globalEmptyReason=typeof n.emptyReason=="string"&&n.emptyReason||typeof n.reason=="string"&&n.reason||typeof n.message=="string"&&n.message||"",this.globalEntries.length===0&&typeof n.error=="string"&&n.error.trim()&&(this.globalError=vn(this.globalStatus||"error",n.error,s))):(this.globalEntries=[],this.globalMyEntry=null,this.globalStatus="empty",this.globalEmptyReason=""),this.isTabCrossFade=!1,this.render())}).catch(n=>{if(a!==this.globalReqSeq||!this.openState)return;this.globalLoading=!1;const c=n instanceof Error?n.message:"",l=/offline|오프라인/i.test(c)?"offline":/permission/i.test(c)?"permission_denied":/index/i.test(c)?"index_building":"error";this.globalStatus=l,this.globalError=vn(l,/^[가-힣]/.test(c)?c:"",s),this.render()})}}class Fc{el;t;callbacks;isOpen=!1;activeTab="history";storySubTab="chapters";galleryCat="protagonist";codexCat="weapons";achieveCat="all";lastSave=null;lastData=null;achievements=Kr();ribbonTitle="";ribbonTimer=null;constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="41",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.callbacks.onClose()})}open(e,t,a="history"){this.isOpen=!0,this.activeTab=a,this.lastSave=e,this.lastData=t,this.el.style.display="flex",this.render(),this.achievements.length===0&&Io().then(r=>{this.achievements=r,this.isOpen&&this.activeTab==="achievements"&&this.render()}),this.activeTab==="story"&&wa(t).then(r=>{r&&this.isOpen&&this.activeTab==="story"&&this.render()})}isOpenModal(){return this.isOpen}close(){this.isOpen&&(this.ribbonTimer!==null&&(window.clearTimeout(this.ribbonTimer),this.ribbonTimer=null),this.ribbonTitle="",this.isOpen=!1,this.el.style.display="none",this.el.innerHTML="")}showBrushRibbon(e){this.ribbonTimer!==null&&(window.clearTimeout(this.ribbonTimer),this.ribbonTimer=null),this.ribbonTitle=e,this.isOpen&&(this.render(),this.ribbonTimer=window.setTimeout(()=>{this.ribbonTimer=null,this.ribbonTitle="";const t=this.el.querySelector(".u1-ach-brush-ribbon");t&&t.remove()},2400))}render(){if(!this.lastSave||!this.lastData)return;const e=this.lastSave,t=this.lastData,a=this.t,r=[["history",a("ui.records.tabHistory")],["story","강호 이야기"],["codex",a("ui.records.tabCodex")],["achievements",a("ui.records.tabAchieve")],["daily",a("ui.records.tabDaily")]].map(([c,l])=>`<button type="button" class="u1-seg-pill-btn ${this.activeTab===c?"active":""}" data-hub-tab="${c}">${o(l)}</button>`).join("");let s="";this.activeTab==="history"?s=this.renderHistoryBody(e,t):this.activeTab==="story"?s=this.renderStoryArchiveBody(e,t):this.activeTab==="codex"?s=this.renderCodexBody(e,t):this.activeTab==="achievements"?s=this.renderAchievementsBody(e,t):s=this.renderDailyBody(e,t);const n=this.ribbonTitle?`
        <div class="u1-ach-brush-ribbon" role="status" aria-live="polite">
          <span class="u1-ach-ribbon-tag">업적 달성</span>
          <strong class="u1-ach-ribbon-title">${o(this.ribbonTitle)}</strong>
        </div>
      `:"";this.el.innerHTML=`
      <div class="u1-sheet-panel u1-hub-sheet">
        <div class="u1-sheet-handle"></div>
        ${n}
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${o(a("ui.records.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${o(a("ui.common.close"))}">
            ${z("close",18)}
          </button>
        </div>

        <div class="u1-seg-pill u1-seg-5" style="margin:0 12px 10px">${r}</div>

        <div class="u1-sheet-body">${s}</div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${o(a("ui.common.close"))}</span>
          </button>
        </div>
      </div>
    `,lt(this.el),Kt(this.el),this.el.querySelectorAll('[data-action="close"]').forEach(c=>{c.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelectorAll("[data-hub-tab]").forEach(c=>{c.addEventListener("click",()=>{this.activeTab=c.dataset.hubTab,this.activeTab==="achievements"&&this.achievements.length===0&&Io().then(l=>{this.achievements=l,this.isOpen&&this.render()}),this.activeTab==="story"&&this.lastData&&wa(this.lastData).then(l=>{l&&this.isOpen&&this.activeTab==="story"&&this.render()}),this.render()})}),this.el.querySelectorAll("[data-story-sub]").forEach(c=>{c.addEventListener("click",()=>{const l=c.dataset.storySub;l&&l!==this.storySubTab&&(this.storySubTab=l,this.render())})}),this.el.querySelectorAll("[data-gallery-cat]").forEach(c=>{c.addEventListener("click",()=>{const l=c.dataset.galleryCat;l&&l!==this.galleryCat&&(this.galleryCat=l,this.render())})}),this.el.querySelectorAll("[data-replay-stage]").forEach(c=>{c.addEventListener("click",()=>{const l=c.dataset.replayStage,u=c.dataset.replayMode==="outro"?"outro":"intro";l&&(this.close(),this.callbacks.onReplayChapterStory?.(l,u))})}),this.el.querySelector('[data-action="replay-ending"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onReplayEnding?.()}),this.el.querySelectorAll("[data-codex-cat]").forEach(c=>{c.addEventListener("click",()=>{this.codexCat=c.dataset.codexCat,this.render()})}),this.el.querySelectorAll("[data-ach-cat]").forEach(c=>{c.addEventListener("click",()=>{this.achieveCat=c.dataset.achCat||"all",this.render()})}),this.el.querySelectorAll("[data-claim-ach]").forEach(c=>{c.addEventListener("click",()=>{const l=c.dataset.claimAch,u=this.achievements.find(b=>b.id===l);if(!u)return;const g=this.callbacks.onClaimAchievement(u);g&&(this.lastSave=g,this.showBrushRibbon(u.name))})}),this.el.querySelector('[data-action="start-daily"]')?.addEventListener("click",()=>{const c=Ii();this.close(),this.callbacks.onStartDaily(c)}),this.el.querySelector('[data-action="empty-play"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onQuickPlay?.()}),this.el.querySelector('[data-action="open-mastery"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onOpenMastery?.()})}renderHistoryBody(e,t){const a=this.t,r=e.stats.bestSurvivalSec>0?Ne(e.stats.bestSurvivalSec):"--:--",s=Math.max(0,...Object.values(e.characterMastery).map(l=>l.score)),n=Nt(s,t.meta),c=e.bestRecords.length===0?`
          <div class="u1-empty-card">
            <div class="u1-empty-ico">${z("moon",26)}</div>
            <div class="u1-empty-title">${o(a("ui.records.emptyTitle"))}</div>
            <div class="u1-empty-sub">${o(a("ui.records.emptySub"))}</div>
            ${this.callbacks.onQuickPlay?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="margin-top:6px" data-action="empty-play">
                     ${z("play",15)}
                     <span>${o(a("ui.records.emptyCta"))}</span>
                   </button>`:""}
          </div>
        `:e.bestRecords.slice(0,10).map(l=>{const u=t.characters[l.characterId]??ae[l.characterId],g=u?`${u.sect} ${u.name}`:l.characterId,b=kt(l.stageId),x=l.isDaily?" · 일일":"";return`
                <div class="u1-setting-row">
                  <div style="min-width:0">
                    <div class="u1-setting-name">${o(g)} · ${o(b)}${x}</div>
                    <div class="u1-setting-desc">${Ne(l.elapsedSec)} · ${o(a("ui.hud.kills"))} ${G(l.kills)} · ${o(a("ui.common.levelPrefix"))} ${l.level}</div>
                  </div>
                  <span class="u1-path-pill ${l.victory?"cleared":""}">${o(l.victory?a("ui.records.victory"):a("ui.records.defeat"))}</span>
                </div>
              `}).join("");return`
      <div class="u1-result-metrics">
        <div class="u1-metric-card">
          <span class="u1-metric-k">${o(a("ui.records.bestSurvival"))}</span>
          <span class="u1-metric-v">${r}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${o(a("ui.records.totalKills"))}</span>
          <span class="u1-metric-v">${G(e.stats.totalKills)}</span>
        </div>
        <div class="u1-metric-card">
          <span class="u1-metric-k">${o(a("ui.records.totalClears"))}</span>
          <span class="u1-metric-v">${G(e.stats.totalClears)} / ${G(e.stats.totalRuns)}</span>
        </div>
        <button type="button" class="u1-metric-card u1-metric-btn" data-action="open-mastery">
          <span class="u1-metric-k">${o(a("ui.charSelect.mastery"))} · 보기 ›</span>
          <span class="u1-metric-v">${o(a(n.nameKey)||n.fallbackName)}</span>
        </button>
      </div>

      <div class="u1-section-label">${o(a("ui.records.recentRuns"))}</div>
      ${c}
    `}renderCodexBody(e,t){const a=this.t,r=ka(t);!r&&this.codexCat==="seals"&&(this.codexCat="weapons");const n=[["weapons",a("ui.codex.weapons")],["passives",a("ui.codex.passives")],["sect",a("ui.codex.sectSkills")],["evolutions",a("ui.codex.evolutions")],["enemies",a("ui.codex.enemies")],...r?[["seals","비무 도장"]]:[]].map(([g,b])=>`<button type="button" class="u1-codex-pill ${this.codexCat===g?"active":""}" data-codex-cat="${g}">${o(b)}</button>`).join("");let c="",l=0,u=0;if(this.codexCat==="sect"){const g=ht(t.characters);u=g.length,c=g.map(b=>{const x=gt(e,b.id,b);x&&(l+=1);const f=b.sectSkill,m=t.skills[f],v=m?.name||na[f]||f,w=b.unlock.type==="clearStage"&&b.unlock.stage?`${kt(b.unlock.stage)} 돌파 해금`:a("ui.common.locked"),h=m?.desc||`${b.sect} 문파 고유 절기`,I=mt(b.sect,t.characters),y=Fi(b.id,b.sectSkill,t),B=Je(y.totalPct);return`
            <div class="u1-codex-card ${x?"":"unseen"}" style="--codex-sect-color:${o(b.color)}">
              <div class="u1-equip-icon ${x?"":"locked-sect"}">${x?Pe(m?.icon||f,28):z("lock",15)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${o(v)}</span>
                  <div style="display:flex;align-items:center;gap:4px;flex-shrink:0">
                    <span class="u1-codex-sect-tag"><i aria-hidden="true"></i>${o(b.sect)}</span>
                    <span class="u1-path-pill ${x?"cleared":""}">${o(a(x?"ui.codex.unlockedTag":"ui.common.locked"))}</span>
                  </div>
                </div>
                <div class="u1-equip-meta">${o(x?h:w)}</div>
                <div class="u1-codex-power-pill">${o(I)} 스킬 ${o(B)}배 · 다른 스킬 1배</div>
              </div>
            </div>
          `}).join("")}else if(this.codexCat==="seals"){const g=ht(t.characters),b=new Set(e.tournament?.seals??[]);u=g.length,l=g.filter(v=>b.has(v.id)).length;const x=g.map(v=>{const w=b.has(v.id);return`
            <div class="u1-seal-card ${w?"lit":"locked"}" style="--seal-c:${o(v.color)}">
              <div class="u1-seal-emblem" aria-hidden="true">${o(v.sect.slice(0,2))}</div>
              <strong class="u1-seal-sect">${o(v.sect)}</strong>
              <span class="u1-seal-state">${w?"우승 도장":"미획득"}</span>
            </div>
          `}).join(""),f=e.tournament?.bestStreak??0,m=e.tournament?.totalWins??0;c=`
        <div class="u1-seal-summary-card">
          <div class="u1-seal-summary-head">
            <strong>비무대회 우승 도장</strong>
            <span class="u1-tabular-num">${l} / ${u} 문파</span>
          </div>
          <div class="u1-seal-summary-meta u1-tabular-num">누적 우승 ${m}회 · 최고 연승 ${f}연승 · 10문파 달성 시 천하제일 업적</div>
        </div>
        <div class="u1-seal-grid">${x}</div>
      `}else if(this.codexCat==="enemies"){const g=Object.entries(t.enemies);u=g.length,c=g.map(([b,x])=>{const f=e.discoveredEnemies.includes(b);f&&(l+=1);const m=x.tier==="boss"?"마두":x.tier==="elite"?"정예":"무리";return f?`
            <div class="u1-codex-card">
              <div class="u1-equip-icon" style="${x.tier==="boss"?"background:rgba(224,71,66,0.22);color:#ff9b95":""}">${z("skull",16)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${o(x.name)}</span>
                  <span class="u1-path-pill">${m}</span>
                </div>
                <div class="u1-equip-meta">체력 ${G(x.hp)} · 공격 피해 ${x.damage} · 이동 ${x.speed}m/초</div>
              </div>
            </div>
          `:`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${z("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${m}</span>
                  </div>
                  <div class="u1-equip-meta">${o(a("ui.codex.unknownEnemy"))}</div>
                </div>
              </div>
            `}).join("")}else{const g=this.codexCat==="weapons"?"weapon":this.codexCat==="passives"?"passive":"evolution",b=Object.entries(t.skills).filter(([,x])=>x.kind===g);u=b.length,c=b.map(([x,f])=>{const m=g==="evolution"&&e.discoveredEvolutions.includes(x)||e.discoveredSkills.includes(x);m&&(l+=1);const v=f.owner?t.characters[f.owner]?.sect??ae[f.owner]?.sect??"":"기본";if(!m){const h=a(g==="evolution"?"ui.codex.unknownEvo":"ui.codex.unknownSkill");return`
              <div class="u1-codex-card unseen">
                <div class="u1-equip-icon">${z("lock",15)}</div>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="u1-equip-name">???</span>
                    <span class="u1-path-pill">${o(v)}</span>
                  </div>
                  <div class="u1-equip-meta">${o(h)}</div>
                </div>
              </div>
            `}const w=f.evolve&&t.skills[f.evolve.into]?`오의: ${t.skills[f.evolve.into].name}`:f.desc||(f.maxLevel?`최대 ${f.maxLevel}성`:"");return`
            <div class="u1-codex-card">
              <div class="u1-equip-icon ${g==="passive"?"passive":""}">${Pe(f.icon||x,28)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="u1-equip-name">${o(f.name)}</span>
                  <span class="u1-path-pill">${o(v)}</span>
                </div>
                <div class="u1-equip-meta">${o(w)}</div>
              </div>
            </div>
          `}).join("")}return`
      <div class="u1-codex-cats">${n}</div>
      <div class="u1-section-label">${o(a("ui.codex.foundLabel",{found:l,total:u}))}</div>
      <div class="u1-codex-list">${c}</div>
    `}renderAchievementsBody(e,t){const a=this.t,r=this.achievements.map(g=>Wr(g,e,t.meta)),s=r.filter(g=>g.completed).length,n=Gr.map(g=>`<button type="button" class="u1-codex-pill ${this.achieveCat===g.id?"active":""}" data-ach-cat="${g.id}">${o(g.label)}</button>`).join(""),l=[...this.achieveCat==="all"?r:r.filter(g=>g.def.category===this.achieveCat)].sort((g,b)=>{const x=g.completed&&!g.claimed?0:g.completed?2:1,f=b.completed&&!b.claimed?0:b.completed?2:1;return x-f}),u=l.length===0?'<div class="u1-setting-row" style="justify-content:center;color:var(--text-secondary)">업적 데이터를 불러오는 중...</div>':l.map(g=>{const b=Math.round(g.current/Math.max(1,g.target)*100),x=g.def.reward.type==="gold"&&g.def.reward.amount?`+${G(g.def.reward.amount)}${a("ui.common.silverUnit")}`:g.def.reward.type==="unlockCharacter"&&g.def.reward.id?`${t.characters[g.def.reward.id]?.sect??g.def.reward.id} 해금`:"";let f=`<span class="u1-path-pill u1-ach-prog-pill u1-tabular-num">${G(g.current)}/${G(g.target)}</span>`;g.completed&&!g.claimed?f=`<button type="button" class="u1-claim-btn u1-tabular-num" data-claim-ach="${o(g.def.id)}">${o(a("ui.achieve.claimBtn"))}${x?` ${o(x)}`:""}</button>`:g.claimed&&(f=`<span class="u1-path-pill cleared u1-ach-prog-pill">${o(a("ui.achieve.claimed"))}</span>`);const m=g.def.storyLine&&g.def.storyLine.trim()||(()=>{const h=`achieve.${g.def.id}.story`,I=a(h);return I&&I!==h?I:""})();let v=(g.def.desc||"").trim();m&&v.startsWith(m)&&(v=v.slice(m.length).replace(/^\s*[—–\-·:]\s*/,"").trim());const w=`${v} (${G(g.current)} / ${G(g.target)})${x&&!g.completed?` · 보상 ${x}`:""}`;return`
                <div class="u1-ach-card ${g.completed?"done":""}">
                  <div class="u1-ach-head-grid">
                    <div class="u1-ach-copy">
                      <div class="u1-setting-name">${o(g.def.name)}</div>
                      ${m?`<div class="u1-ach-story-line">${o(m)}</div>`:""}
                      <div class="u1-setting-desc u1-tabular-num">${o(w)}</div>
                    </div>
                    <div class="u1-ach-right">${f}</div>
                  </div>
                  <div class="u1-dmg-track" style="margin-top:8px">
                    <div class="u1-dmg-fill" style="width:${b}%;${g.completed?"background:var(--accent-jade)":""}"></div>
                  </div>
                </div>
              `}).join("");return`
      <div class="u1-codex-cats">${n}</div>
      <div class="u1-section-label">${o(a("ui.achieve.progress",{done:s,total:r.length}))}</div>
      <div class="u1-codex-list">${u}</div>
    `}renderDailyBody(e,t){const a=this.t,r=Ii(),s=t.characters[r.characterId]??ae[r.characterId]??ae.huashan,n=kt(r.stageId),c=e.dailyRecords[r.dateKey],l=Ce(r.characterId,s.color,s.secondaryColor,"avatar",s.name),u=c?`${Ne(c.bestTimeSec)} · ${a("ui.hud.kills")} ${G(c.bestKills)} (${c.attempts}회 도전)`:a("ui.daily.notTried");return`
      <div class="u1-daily-hero-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
          <span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${o(r.dateKey)}</span>
          <span class="u1-path-pill">${o(a("ui.daily.seedLabel"))} #${r.seed}</span>
        </div>

        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <div style="width:52px;height:52px;flex-shrink:0">${l}</div>
          <div style="min-width:0">
            <div style="font-size:17px;font-weight:800;color:#fff">${o(n)}</div>
            <div style="font-size:12px;font-weight:600;color:var(--text-secondary)">${o(s.sect)} ${o(s.name)} · 은자 보상 +${r.silverBonusPct}%</div>
          </div>
          ${c?.cleared?`<span class="u1-path-pill cleared">${o(a("ui.daily.clearedTag"))}</span>`:""}
        </div>

        <div class="u1-daily-rule-box">
          <div style="font-size:11px;font-weight:700;color:var(--accent-silver)">${o(a("ui.daily.ruleLabel"))}</div>
          <div style="font-size:15px;font-weight:800;color:#fff;margin-top:2px">${o(r.ruleTitle)}</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;line-height:1.4">${o(r.ruleDesc)}</div>
        </div>

        <div class="u1-setting-row" style="margin-top:10px;margin-bottom:12px">
          <span class="u1-setting-desc" style="margin:0">${o(a("ui.daily.bestToday"))}</span>
          <span class="u1-setting-name" style="font-size:13px">${o(u)}</span>
        </div>

        <button type="button" class="u1-btn u1-btn-cta" style="width:100%" data-action="start-daily">
          ${z("play",18)}
          <span>${o(a("ui.daily.startBtn"))}</span>
        </button>
      </div>
    `}renderStoryArchiveBody(e,t){const a=`
      <div class="u1-story-arch-subtabs" role="tablist" aria-label="강호 이야기 분류">
        <button type="button" class="u1-rank-filter-pill ${this.storySubTab==="chapters"?"active":""}" data-story-sub="chapters">장별 이야기</button>
        <button type="button" class="u1-rank-filter-pill ${this.storySubTab==="characters"?"active":""}" data-story-sub="characters">인물 도감</button>
      </div>
    `;if(this.storySubTab==="chapters"){const g=Ws(e,t),b=e.onboarding.seenStories??[],x=e.onboarding.seenOutros??[],f=`
        <div class="u1-true-ending-card ${g.unlocked?"unlocked":""}" style="margin-bottom:10px">
          <div class="u1-true-ending-head">
            <span class="u1-true-ending-pill">${g.unlocked?"진엔딩 달성":"진엔딩 조건"}</span>
            <strong>${o(g.title)}</strong>
          </div>
          <p class="u1-true-ending-desc u1-tabular-num">${o(g.summary)}</p>
        </div>
      `,m=we.map(h=>{const I=!!e.clearedStages[h.id]?.cleared,y=h.order===1||I||b.includes(h.id),B=I||x.includes(h.id),q=me(`${h.id}_thumb`)??me(`${h.id}_1`),M=q?`style="background-image:url('${o(q)}')"`:"",$=y?`<button type="button" class="u1-btn u1-btn-glass u1-story-replay-btn" data-replay-stage="${o(h.id)}" data-replay-mode="intro">${z("play",12)}<span>도입 다시 보기</span></button>`:`<span class="u1-story-lock-chip">${z("lock",11)}<span>도입 잠김</span></span>`,L=B?`<button type="button" class="u1-btn u1-btn-sect u1-story-replay-btn" data-replay-stage="${o(h.id)}" data-replay-mode="outro">${z("play",12)}<span>결말 다시 보기</span></button>`:`<span class="u1-story-lock-chip">${z("lock",11)}<span>돌파 시 열림</span></span>`;return`
          <div class="u1-story-arch-card ${y?"":"locked"}">
            <div class="u1-story-arch-thumb ${q?"has-art":""}" ${M}>
              <span class="u1-story-arch-order u1-tabular-num">${h.order}장</span>
            </div>
            <div class="u1-story-arch-body">
              <div class="u1-story-arch-head">
                <strong>${o(h.name)}</strong>
                ${I?'<span class="u1-path-pill cleared">돌파</span>':""}
              </div>
              <div class="u1-story-arch-desc">${o(y?h.storyLine:`${h.order}장에 진입하면 이야기가 열립니다.`)}</div>
              <div class="u1-story-arch-actions">
                ${$}
                ${L}
              </div>
            </div>
          </div>
        `}).join(""),v=!!e.clearedStages.ch11?.cleared,w=`
        <div class="u1-story-arch-card finale ${v?"":"locked"}">
          <div class="u1-story-arch-thumb finale-thumb">
            <span class="u1-story-arch-order">결말</span>
          </div>
          <div class="u1-story-arch-body">
            <div class="u1-story-arch-head">
              <strong>혈월의 끝 · 문파 후일담</strong>
              ${g.unlocked?'<span class="u1-path-pill cleared">진엔딩</span>':""}
            </div>
            <div class="u1-story-arch-desc">${o(v?"11장 최종 결말과 문파별 후일담, 만든 이 목록을 다시 볼 수 있습니다.":"11장 혈월 봉인지를 돌파하면 엔딩이 열립니다.")}</div>
            <div class="u1-story-arch-actions">
              ${v?`<button type="button" class="u1-btn u1-btn-cta u1-story-replay-btn" data-action="replay-ending">${z("play",12)}<span>엔딩 다시 보기</span></button>`:`<span class="u1-story-lock-chip">${z("lock",11)}<span>11장 돌파 시 열림</span></span>`}
            </div>
          </div>
        </div>
      `;return`
        ${a}
        ${f}
        <div class="u1-story-arch-list">
          ${m}
          ${w}
        </div>
      `}const r=cc(t,this.t),n=[{id:"protagonist",label:"주인공"},{id:"senior",label:"사형"},{id:"miniboss",label:"소두목"},{id:"boss",label:"마두"}].map(g=>{const b=r.filter(f=>f.category===g.id),x=b.filter(f=>hn(f,e)).length;return`
          <button type="button" class="u1-gallery-cat-pill ${this.galleryCat===g.id?"active":""}" data-gallery-cat="${g.id}">
            <span>${o(g.label)}</span>
            <span class="u1-tabular-num">${x}/${b.length}</span>
          </button>
        `}).join(""),c=r.filter(g=>g.category===this.galleryCat),l=r.filter(g=>hn(g,e)).length,u=c.map(g=>{if(!hn(g,e))return`
            <div class="u1-gallery-card locked">
              <div class="u1-gallery-portrait locked-sil" aria-hidden="true">?</div>
              <div class="u1-gallery-copy">
                <div class="u1-gallery-head">
                  <strong>???</strong>
                  <span class="u1-gallery-role">미조우</span>
                </div>
                <div class="u1-gallery-hint">${o(g.meetHint)}</div>
              </div>
            </div>
          `;const x=g.portraitKey?Ye(`${g.portraitKey}_face`)??Ye(g.portraitKey):null,f=x?`<img class="u1-gallery-portrait-img" src="${o(x)}" alt="${o(g.name)}" decoding="async" loading="lazy"/>`:`<span class="u1-gallery-portrait-glyph" style="color:${o(g.accentColor)}">${o(g.name.slice(0,1))}</span>`;return`
          <div class="u1-gallery-card met" style="--gal-accent:${o(g.accentColor)}">
            <div class="u1-gallery-portrait">${f}</div>
            <div class="u1-gallery-copy">
              <div class="u1-gallery-head">
                <strong>${o(g.name)}</strong>
                <span class="u1-gallery-role">${o(g.roleTitle)}</span>
              </div>
              <div class="u1-gallery-place">${o(g.sectOrPlace)}</div>
              <div class="u1-gallery-bio">${o(g.bio)}</div>
              <div class="u1-gallery-quote">“${o(g.quote)}”</div>
            </div>
          </div>
        `}).join("");return`
      ${a}
      <div class="u1-gallery-cats">${n}</div>
      <div class="u1-section-label u1-tabular-num">만난 강호 인물 ${l} / ${r.length}명</div>
      <div class="u1-gallery-list">${u}</div>
    `}}let ta=null,fs=null;function Gc(i,e,t){const a=w=>{const h=w.stats.maxHp??100,I=Math.max(.5,w.stats.damageTakenMult??1),y=w.stats.armor??0,B=w.stats.regen??0,q=w.stats.stillDamagePenalty??0;return h/I+y*16+B*38-q*35},r=w=>{const h=t[w.startSkill],I=Number(h?.base?.damage??12),y=Math.max(.2,Number(h?.base?.cooldown??1)),B=Math.max(1,Number(h?.base?.count??1)),q=I*B/y,M=w.stats.critChance??.05,$=1/Math.max(.5,w.stats.cooldown??1),L=w.stats.might??1,C=w.stats.eliteDamageMult??1,k=w.stats.summonDurationMult??1;return q*L*$*(1+M*.9)*(.7+.3*C)*(.8+.2*k)},s=w=>w.stats.moveSpeed??3.2,n=(w,h,I,y,B)=>{if(I<=h+.001)return Math.round((y+B)/2);const q=Math.max(0,Math.min(1,(w-h)/(I-h)));return Math.round(y+q*(B-y))},c=e.map(a),l=e.map(r),u=e.map(s),g=Math.min(70,...c),b=Math.max(162,...c),x=Math.min(...l),f=Math.max(...l),m=Math.min(2.9,...u),v=Math.max(3.6,...u);return{attack:n(r(i),x,f,42,96),survive:n(a(i),g,b,24,96),mobility:n(s(i),m,v,40,96)}}function yn(i){return i>=86?5:i>=68?4:i>=52?3:i>=36?2:1}function Kc(i,e){const t=(e||"").trim();if(!t)return!1;const a=(i||"").trim();if(!a)return!0;if(a.includes(t))return!1;const r=[[/검/,/검/],[/권|장/,/권|주먹|장/],[/봉|장/,/봉|장/],[/창/,/창/],[/도/,/도/]];for(const[s,n]of r)if(s.test(t)&&n.test(a))return!1;return!0}function Wc(i,e,t,a,r,s,n){const c=ht(t.characters),l=Math.max(0,c.findIndex(H=>H.id===a)),u=c[l]??c[0],g=gt(e,u.id,u),b=Ga()?c.length:c.filter(H=>gt(e,H.id,H)).length,x=e.characterMastery[u.id],f=Nt(x?.score??0,t.meta),m=s(f.nameKey)||f.fallbackName,v=H=>t.skills[H]?.name||na[H]||H,w=Fi(u.id,u.startSkill,t),h=mt(u.sect,t.characters),I=Je(w.totalPct),y=Gc(u,c,t.skills),B={attack:yn(y.attack),survive:yn(y.survive),mobility:yn(y.mobility)},q=oa(),M=r!==0&&ta!==null&&fs!==u.id,$={attack:M&&ta?B.attack-ta.attack:0,survive:M&&ta?B.survive-ta.survive:0,mobility:M&&ta?B.mobility-ta.mobility:0};ta={...B},fs=u.id;const L=H=>!M||H===0?'<span class="u1-stat-delta empty" aria-hidden="true"></span>':`<span class="u1-stat-delta ${H>0?"up":"down"}" aria-hidden="true">${H>0?"▲":"▼"}</span>`,C=(H,V)=>{const J=Array.from({length:5},(Z,Q)=>`<span class="u1-stat-notch ${Q<H?"filled":""}" aria-hidden="true"></span>`).join("");return`<div class="u1-stat-notches" role="img" aria-label="${o(V)} 5칸 중 ${H}칸">${J}</div>`},k=Kc(u.title,u.weaponName)?`<span class="u1-char-weapon-pill">${o(u.weaponName??"")}</span>`:"",P=u.unlock.type==="default"?s("ui.charSelect.unlockDefault"):u.unlock.type==="clearStage"&&u.unlock.stage?s("ui.charSelect.unlockStage",{stage:kt(u.unlock.stage)}):s("ui.common.locked"),D=u.color,T=qt(D,.42),F=Wt(D),_=r>0?"slide-from-right":r<0?"slide-from-left":"",S=c.map((H,V)=>{const J=V===l,Z=gt(e,H.id,H);return`<button type="button" class="u1-dot-btn ${J?"active":""} ${Z?"":"locked"}" data-char-id="${o(H.id)}" aria-label="${o(H.sect)}"></button>`}).join("");i.innerHTML=`
    <div
      class="u1-screen u1-char-fullbleed-screen"
      style="--sect-color:${o(D)};--sect-glow:${T};--sect-contrast:${F}"
    >
      <!-- Full-bleed top ~62% hero portrait with seamless dark fade into info card -->
      <div class="u1-char-hero-layer ${_}" data-ref="swipeZone">
        ${Ce(u.id,D,u.secondaryColor,"fullbleed",`${u.sect} ${u.name}`,!g)}
        <div class="u1-char-hero-sect-wash"></div>
        <div class="u1-char-hero-fade"></div>
        ${g?"":`
              <div class="u1-char-silhouette-badge">
                <div class="u1-char-lock-circle">${z("lock",26)}</div>
                <div class="u1-char-lock-caption">${o(P)}</div>
              </div>
            `}
      </div>

      <!-- Floating Top Navigation (QA-020: single-line title, no '1 / 10' overlapping portrait head!) -->
      <header class="u1-topbar u1-char-topbar">
        <button type="button" class="u1-icon-circle-btn u1-char-top-btn" data-action="back" aria-label="${o(s("ui.common.back"))}">
          ${z("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${o(s("ui.charSelect.heading"))}</div>
        </div>
        <span class="u1-silver-chip u1-char-top-btn">해금 ${b}/${c.length}</span>
      </header>

      <!-- Inset Swipe Chevrons (always inside viewport bounds, zero right clipping!) -->
      <button type="button" class="u1-swipe-arrow prev" data-action="prev" aria-label="이전 문파">
        ${z("chevronLeft",22)}
      </button>
      <button type="button" class="u1-swipe-arrow next" data-action="next" aria-label="다음 문파">
        ${z("chevronRight",22)}
      </button>

      <!-- Lower Anchored Info Card + Dots + Always-Visible CTA -->
      <div class="u1-char-lower-stack" data-ref="swipeLower">
        <section class="u1-char-info-sheet ${_}">
          <div class="u1-char-head-row">
            <div style="min-width:0;flex:1 1 auto">
              <div class="u1-char-sect-big">${o(u.sect)}</div>
              <div class="u1-char-subname">${o(u.title??"")} ${o(u.name)}${k}</div>
            </div>
            <div class="u1-char-meta-right">
              <div class="u1-char-pill-row">
                <button type="button" class="u1-rank-pill u1-rank-pill-btn u1-char-manual-btn" data-action="open-sect-manual" aria-label="이 문파 무공 보기">
                  무공 보기 ›
                </button>
                <button type="button" class="u1-rank-pill u1-rank-pill-btn" data-action="mastery" aria-label="문파 경지 보기">
                  ${o(m)} · 경지 ›
                </button>
              </div>
              <span class="u1-diff-stars" aria-label="${o(s("ui.charSelect.difficulty"))}">${En(u.difficulty??1,3)}</span>
            </div>
          </div>

          <div class="u1-char-playstyle-line">${o(u.playstyle??"")}</div>

          <div class="u1-stat-bars u1-stat-bars-notched ${q.reduceMotion?"reduced":""}">
            <div class="u1-stat-bar-row" style="--bar-delay:0ms">
              <span>${o(s("ui.charSelect.statAttack"))}</span>
              ${C(B.attack,s("ui.charSelect.statAttack"))}
              ${L($.attack)}
            </div>
            <div class="u1-stat-bar-row" style="--bar-delay:60ms">
              <span>${o(s("ui.charSelect.statSurvive"))}</span>
              ${C(B.survive,s("ui.charSelect.statSurvive"))}
              ${L($.survive)}
            </div>
            <div class="u1-stat-bar-row" style="--bar-delay:120ms">
              <span>${o(s("ui.charSelect.statMobility"))}</span>
              ${C(B.mobility,s("ui.charSelect.statMobility"))}
              ${L($.mobility)}
            </div>
          </div>

          <div class="u1-kit-block" data-ref="sectKitBlock">
            <div class="u1-kit-block-head">${o(h)} 스킬</div>
            <div class="u1-kit-inline">
              <span class="u1-kit-chip own-sect">${o(s("ui.charSelect.startSkill"))}<strong>${o(v(u.startSkill))}</strong></span>
              <span class="u1-kit-chip own-sect">${o(s("ui.charSelect.sectSkill"))}<strong>${o(v(u.sectSkill))}</strong></span>
              <span class="u1-kit-chip own-sect">${o(s("ui.charSelect.ultimate"))}<strong>${o(v(u.ultimate))}</strong></span>
            </div>
            <div class="u1-char-sect-bonus-line u1-char-sect-mult-line">
              <span>${o(h)} 스킬은 <strong class="u1-mult-gold">${o(I)}배</strong> 강하게 나갑니다</span>
            </div>
          </div>
        </section>

        <div class="u1-dots-row" role="tablist" aria-label="문파 목록">
          ${S}
          <span class="u1-dots-index" aria-live="polite">${l+1}/${c.length}</span>
        </div>

        <footer class="u1-char-cta-bar">
          <button
            type="button"
            class="u1-btn u1-btn-glass u1-char-stage-btn"
            data-action="stage-pick"
            ${g?"":"disabled"}
          >
            <span class="u1-char-stage-label">${o(kt(e.selectedStageId).replace(/^\d+장\s*/,""))}</span>
            <span class="u1-char-stage-sub">${o(s(`ui.stageSelect.diff.${e.selectedDifficultyId}`))} · 변경</span>
          </button>
          <button
            type="button"
            class="u1-btn u1-btn-sect u1-grow"
            data-action="confirm"
            ${g?"":"disabled"}
          >
            ${g?z("play",18):z("lock",16)}
            <span>${o(s(g?"ui.charSelect.nextCompanion":"ui.charSelect.lockedBtn"))}</span>
          </button>
        </footer>
      </div>
    </div>
  `,lt(i),Se("charselect");const E=H=>{const V=(l+H+c.length)%c.length;n.onSelectCharacter(c[V].id,H)};i.querySelector('[data-action="prev"]')?.addEventListener("click",()=>E(-1)),i.querySelector('[data-action="next"]')?.addEventListener("click",()=>E(1)),i.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),i.querySelector('[data-action="mastery"]')?.addEventListener("click",()=>{n.onOpenMastery(u.id)}),i.querySelector('[data-action="open-power-help"]')?.addEventListener("click",H=>{H.stopPropagation(),n.onOpenPowerHelp?.()}),i.querySelector('[data-action="open-sect-manual"]')?.addEventListener("click",H=>{H.stopPropagation(),n.onOpenManual?.(u.id)}),i.querySelector('[data-action="stage-pick"]')?.addEventListener("click",()=>{g&&n.onConfirm(u.id)}),i.querySelector('[data-action="confirm"]')?.addEventListener("click",()=>{g&&n.onQuickStart(u.id)}),i.querySelectorAll("[data-char-id]").forEach(H=>{H.addEventListener("click",()=>{const V=H.dataset.charId;if(!V||V===u.id)return;const Z=c.findIndex(Q=>Q.id===V)>=l?1:-1;n.onSelectCharacter(V,Z)})});const U=H=>{if(!H)return;let V=null;H.addEventListener("pointerdown",J=>{J.target?.closest("button")||(V=J.clientX)}),H.addEventListener("pointerup",J=>{if(V===null)return;const Z=J.clientX-V;V=null,Math.abs(Z)>=40&&E(Z<0?1:-1)})};U(i.querySelector('[data-ref="swipeZone"]')),U(i.querySelector('[data-ref="swipeLower"]'))}const Vc={ch01:0,ch02:10,ch03:19,ch04:29,ch05:35,ch06:38,ch07:43,ch08:50,ch09:55,ch10:61,ch11:66},Qn=15,ir=2*Math.PI*Qn;function Yc(i){let e=0;for(const t of Object.values(i.upgrades??{}))typeof t=="number"&&Number.isFinite(t)&&t>0&&(e+=Math.floor(t));return e}function Qc(i,e){const t=e.stages[i],a=t?.recommendedTraining?.totalLevels,r=typeof a=="number"&&Number.isFinite(a)&&a>=0?Math.round(a):Vc[i]??0,s=t?.recommendedTraining?.label?.trim()||(r>0?`수련 ${r}단계`:"");return{totalLevels:r,label:s}}function Ci(i){return`
    <span class="u1-next-ring-wrap" aria-hidden="true">
      <svg class="u1-next-ring-svg" viewBox="0 0 36 36" width="32" height="32">
        <circle class="u1-next-ring-track" cx="18" cy="18" r="${Qn}" />
        <circle
          class="u1-next-ring-fg"
          data-ref="autoRingFg"
          cx="18"
          cy="18"
          r="${Qn}"
          stroke-dasharray="${ir.toFixed(2)}"
          stroke-dashoffset="0"
          transform="rotate(-90 18 18)"
        />
      </svg>
      <span class="u1-next-ring-num u1-tabular-num" data-ref="autoRingNum">${i}</span>
    </span>
  `}function Xc(i,e,t,a,r){const s=a.characters[i.characterId]??ae[i.characterId]??ae.huashan,n=we.find(M=>M.id===i.stageId)??we[0],c=ci(i.stageId,a.stages,a.enemies),l=[];if(e&&e.newlyUnlockedStages.length>0){const M=e.newlyUnlockedStages.map($=>kt($)).join(", ");l.push(`${M} 해금`)}if(e&&e.newlyUnlockedCharacters.length>0){const M=e.newlyUnlockedCharacters.map($=>a.characters[$]?.sect??ae[$]?.sect??$).join(", ");l.push(`새 문파 ${M}`)}if(e&&e.rankedUp){const M=r(`meta.rank.${e.newRankId}`),$=s.masteryTraits?.[e.newRankId];l.push($?.name?`${M} 돌파 (${$.name})`:`${M} 경지 돌파`)}e&&e.newlyUnlockedCostume2.length>0&&l.push("문파 복장 2번"),i.victory&&l.length===0&&l.push(`${n.order}장 수호 완료`),e?.isNewBestTime&&l.length===0&&l.push(`최고 생존 ${Ne(i.elapsedSec)}`);const u=ji(a.meta),g=[];let b=null;for(const M of u){const $=Jn(t,M.id),L=ks(M,$);if(L!==null)if(t.silver>=L)g.push({name:M.name,cost:L});else{const C=L-t.silver;(!b||C<b.diff)&&(b={name:M.name,diff:C})}}g.sort((M,$)=>M.cost-$.cost);let x="";if(g.length>0){const M=g[0],$=g.length===1?`'${M.name}' 강화 가능 (보유 ${G(t.silver)}냥)`:`'${M.name}' 등 ${g.length}종 강화 가능 (보유 ${G(t.silver)}냥)`;x=`
      <button type="button" class="u1-next-row actionable" data-action="training">
        <span class="u1-next-badge ready">${o(r("ui.result.nextTrainReady"))}</span>
        <span class="u1-next-text">${o($)}</span>
        <span class="u1-next-cta">${o(r("ui.result.goTrainingShort"))}</span>
      </button>
    `}else b&&(x=`
      <div class="u1-next-row">
        <span class="u1-next-badge muted">${o(r("ui.result.nextTrainWait"))}</span>
        <span class="u1-next-text">${o(`'${b.name}'까지 ${G(b.diff)}냥 남음`)}</span>
      </div>
    `);let f="",m="",v=0;const w=t.clearedStages[i.stageId],h=mr[i.stageId],I=h?a.characters[h]?.sect??ae[h]?.sect??"":"",y=n.order<11?n.order+1:null;if(!i.victory&&!w?.cleared){const M=y?I?`${y}장·${I} 해금`:`${y}장 해금`:`${n.order}장 수호 완료`,$=c.find(k=>k.atSec>i.elapsedSec+1),C=c[c.length-1]?.name||n.bossName;if(!$)f=`마두 ${C}의 목전에 다다랐다`,m=`${C} 격파 시 ${M}`,v=92;else{const k=Math.max(1,Math.round($.atSec-i.elapsedSec)),P=zl(k);if(v=Math.max(5,Math.min(98,Math.round(i.elapsedSec/Math.max(1,$.atSec)*100))),$.kind==="midboss"){const D=$.ordinal===1?"첫 소두목":"둘째 소두목";f=`어둠 너머 ${$.name}의 기척이 가까웠다`,m=`${D}까지 ${P} 남음 (${Ne(i.elapsedSec)} / ${Ne($.atSec)})`}else f=`혈월의 정점, ${$.name}까지 한 걸음`,m=`마두 출현까지 ${P} 남음 · ${M}`}}else{const M=y?we.find(E=>E.order===y):null,$=M&&!t.clearedStages[M.id]?.cleared,L=eo(a.meta),k=t.characterMastery[i.characterId]?.score??0,P=Nt(k,a.meta),D=L.findIndex(E=>E.id===P.id),T=D>=0&&D<L.length-1?L[D+1]:null,F=w?.clearedDifficulties??[],_=Ii(),S=!!t.dailyRecords[_.dateKey]?.cleared;if($&&M){const E=Object.values(t.clearedStages).filter(U=>U.cleared).length;f=`다음 산문, ${M.name}이 부른다`,m=`${M.order}장 ${M.name} 수호 (${E} / 11장)`,v=Math.round(E/11*100)}else if(T&&T.reqScore-k<=800){const E=r(T.nameKey)||T.fallbackName;f=`${s.sect}의 검기가 새 경지에 닿으려 한다`,m=`${E} 경지까지 ${G(Math.max(1,T.reqScore-k))}점 (${G(k)} / ${G(T.reqScore)})`;const U=Math.max(1,T.reqScore-P.reqScore);v=Math.max(4,Math.min(99,Math.round((k-P.reqScore)/U*100)))}else if(!F.includes("master"))f="더 짙은 혈월 아래 실력을 시험할 때",m=`${n.order}장 고수 난이도 돌파 (은자 +40%)`,v=33;else if(!S)f="오늘 밤 강호의 시험이 열렸다",m=`일일 도전(${_.ruleTitle}) 완료 · 은자 +${_.silverBonusPct}%`,v=0;else if(T){const E=r(T.nameKey)||T.fallbackName;f=`${s.sect} ${E}의 경지를 향해`,m=`경지 점수 ${G(k)} / ${G(T.reqScore)}점`;const U=Math.max(1,T.reqScore-P.reqScore);v=Math.max(4,Math.min(99,Math.round((k-P.reqScore)/U*100)))}else f="생사의 경계에서 이름을 새길 때",m=`${n.order}장 생사 난이도 완주 (은자 +100%)`,v=66}const B=l.length>0?`
        <div class="u1-next-row unlocked">
          <span class="u1-next-badge unlock">${o(r("ui.result.nextUnlockedLabel"))}</span>
          <span class="u1-next-text">${o(l.join(" · "))}</span>
        </div>
      `:"",q=`
    <div class="u1-next-goal-card">
      <div class="u1-next-goal-top">
        <span class="u1-next-badge goal">${o(r("ui.result.nextGoalLabel"))}</span>
        <strong class="u1-next-goal-title">${o(f)}</strong>
      </div>
      <div class="u1-next-goal-cond u1-tabular-num">${o(m)}</div>
      <div class="u1-next-goal-track" aria-hidden="true">
        <div class="u1-next-goal-fill" style="width:${v}%"></div>
      </div>
    </div>
  `;return{html:`
      <section class="u1-next-steps-card" aria-label="${o(r("ui.result.nextStepsTitle"))}">
        <div class="u1-next-steps-title">${o(r("ui.result.nextStepsTitle"))}</div>
        ${B}
        ${x}
        ${q}
      </section>
    `,affordableCount:g.length}}function Zc(i,e,t,a){const r=eo(t.meta),n=i.characterMastery[e]?.score??0,c=Nt(n,t.meta),l=r.findIndex(h=>h.id===c.id),u=l>=0&&l<r.length-1?r[l+1]:null,g=a(c.nameKey)||c.fallbackName;let b=100,x=a("ui.result.masteryMax",{cur:g}),f=`${G(n)}점`;if(u){const h=Math.max(1,u.reqScore-c.reqScore);b=Math.max(0,Math.min(100,Math.round((n-c.reqScore)/h*100)));const I=a(u.nameKey)||u.fallbackName;x=a("ui.result.masteryNext",{cur:g,next:I}),f=`${G(n)} / ${G(u.reqScore)}점`}const m=ht(t.characters),v=m.find(h=>!gt(i,h.id));let w="";if(v){const h=v.unlock.type==="clearStage"&&v.unlock.stage?a("ui.charSelect.unlockStage",{stage:kt(v.unlock.stage)}):a("ui.common.locked"),I=i.unlockedCharacters.length,y=Math.round(I/Math.max(1,m.length)*100);w=`
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${o(a("ui.result.nextSectUnlock",{sect:v.sect}))}</span>
          <span class="u1-unlock-meta">${I} / ${m.length} 문파</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill sect" style="width:${y}%"></div>
        </div>
        <div class="u1-unlock-hint">${o(h)}</div>
      </div>
    `}return`
    <section class="u1-unlock-card">
      <div class="u1-unlock-card-title">${o(a("ui.result.unlockProgressTitle"))}</div>
      <div class="u1-unlock-row">
        <div class="u1-unlock-row-head">
          <span>${o(x)}</span>
          <span class="u1-unlock-meta">${o(f)} (${b}%)</span>
        </div>
        <div class="u1-unlock-track">
          <div class="u1-unlock-fill" style="width:${b}%"></div>
        </div>
      </div>
      ${w}
    </section>
  `}function Jc(i,e,t,a,r,s,n,c,l,u,g){Se("result");const b=oa(),x=r.characters[e.characterId]??ae[e.characterId]??ae.huashan,f=we.find(j=>j.id===e.stageId)??we[0],m=f.order<11?we.find(j=>j.order===f.order+1)??null:null,v=e.victory&&f.order===11,w=m?r.stages[m.id]:void 0,h=w?.unlock,I=!!m&&e.victory&&(!h||h.type==="default"||h.type==="clearStage"&&h.stage===e.stageId),y=!!(m&&(I||Oa(a,m.order,w))),B=!m||y?"":h?.type==="clearStage"&&h.stage?`${kt(h.stage)} 돌파 시 해금`:`${f.order}장 돌파 시 해금`,q=Yc(a),M=m?Qc(m.id,r):{totalLevels:0},$=e.victory&&!!m&&y&&M.totalLevels>0&&q<M.totalLevels,L=$&&q<=Math.floor(M.totalLevels*.5),C=Math.max(0,Math.floor(g?.chapterStreak??(e.victory?1:0))),k=Math.max(2,Math.min(15,Math.round(g?.autoContinueDelaySec??6))),P=a.settings.autoContinueChapter!==!1,T=e.victory&&(!!m&&y&&!!n.onNextChapter||v&&!!n.onGoEnding)&&P&&!L,F=kt(e.stageId),_=s(`ui.stageSelect.diff.${e.difficultyId}`),S=c||a.profile?.nickname||"",E=_r(a,S,{characterId:e.characterId,stageId:e.stageId,victory:e.victory,elapsedSec:e.elapsedSec,kills:e.kills}),U=!!(t?.isNewBestTime||t?.isNewBestKills||E.isNewPersonalBest),H=`story.${e.stageId}.outro`,V=s(H),J=e.victory&&V!==H?V:"",Z=e.damageBreakdown.reduce((j,re)=>j+Math.max(0,re.totalDamage),0),Q=[...e.damageBreakdown].sort((j,re)=>re.totalDamage-j.totalDamage),de=Math.max(1,Q[0]?.totalDamage??1),O=Q[0]??null,ie=O&&Z>0?Math.round(O.totalDamage/Z*100):0,ne=Q.map((j,re)=>{const ue=Z>0?Math.round(j.totalDamage/Z*100):0,Y=Math.max(5,Math.round(j.totalDamage/de*100)),nt=j.evolved?`<span class="u1-path-pill" style="background:rgba(255,126,84,0.22);color:#ffb89c">${o(s("ui.levelup.badgeAwaken"))}</span>`:j.kind==="ultimate"?`<span class="u1-path-pill" style="background:rgba(224,71,66,0.22);color:#ffb4ae">${o(s("ui.hud.ultimate"))}</span>`:`<span style="font-size:11px;color:var(--text-muted)">${j.level}${o(s("ui.common.starSuffix"))}</span>`;return`
        <div class="u1-dmg-row ${re===0?"top-skill":""}">
          <div class="u1-equip-icon">${Pe(j.icon,24)}</div>
          <div style="min-width:0">
            <div style="display:flex;align-items:center;gap:6px">
              <span style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o(j.name)}</span>
              ${nt}
            </div>
            <div class="u1-dmg-track">
              <div class="u1-dmg-fill" data-dmg-bar-pct="${Y}" style="width:${b.reduceMotion?Y:0}%"></div>
            </div>
          </div>
          <div class="u1-dmg-right">
            <div class="u1-tabular-num" data-dmg-val="${Math.round(j.totalDamage)}">${ha(j.totalDamage)}</div>
            <div class="u1-dmg-sub">${ue}% · 초당 ${ha(j.dps)}</div>
          </div>
        </div>
      `}).join(""),le=[];if(t?.isNewBestTime&&le.push(s("ui.result.newRecordTime")),t?.isNewBestKills&&le.push(s("ui.result.newRecordKills")),t&&t.newlyUnlockedStages.length>0){const j=t.newlyUnlockedStages.map(re=>kt(re)).join(", ");le.push(`새 장 해금: ${j}`)}if(t&&t.newlyUnlockedCharacters.length>0){const j=t.newlyUnlockedCharacters.map(re=>r.characters[re]?.sect??ae[re]?.sect??re).join(", ");le.push(s("ui.result.newUnlockBanner",{names:j}))}if(t&&t.newlyUnlockedCostume2.length>0&&le.push(s("ui.result.costumeUnlockBanner")),t&&t.rankedUp){const j=s(`meta.rank.${t.newRankId}`);le.push(s("ui.result.rankUpBanner",{rank:j}));const re=x.masteryTraits?.[t.newRankId];re?.name&&le.push(s("ui.result.traitUnlockBanner",{name:re.name,desc:re.desc??""}))}const ge=le.length>0?`<div class="u1-result-celebrate">${le.map(j=>`<div class="u1-celebrate-line">✦ ${o(j)}</div>`).join("")}</div>`:"",be=Ce(e.characterId,x.color,x.secondaryColor,"avatar",x.name),$e=Gs(r.meta),Be=e.companionId??null,qe=Be?r.characters[Be]??ae[Be]??null:null;let ve="";if(qe&&Be){const j=Ce(Be,qe.color,qe.secondaryColor,"avatar",qe.name),re=mt(qe.sect,r.characters);ve=`
      <div class="u1-result-mode-badge ally" style="--ally-color:${o(qe.color)}">
        <span class="u1-result-mode-avatar">${j}</span>
        <span class="u1-result-mode-pill">${o(s("ui.result.modeCompanion"))}</span>
        <strong class="u1-result-mode-name">${o(qe.sect)} ${o(qe.name)}</strong>
        <span class="u1-result-mode-meta">${o(re)} 스킬 혼합 (1배) · ${$e.intervalMin}분마다 함께 공격</span>
      </div>
    `}else{const j=mt(x.sect,r.characters),re=Fi(e.characterId,x.startSkill,r),ue=Je(re.totalPct);ve=`
      <div class="u1-result-mode-badge solo">
        <span class="u1-result-mode-pill solo">${o(s("ui.result.modeSolo"))}</span>
        <span class="u1-result-mode-meta">${o(j)} 스킬만 나옵니다 (전부 ${o(ue)}배)</span>
      </div>
    `}const ze=g?.flags??Ka(r.meta);let ct="";if(ze.elixir&&e.elixirId){const j=qa(e.elixirId,r),re=e.elixirName||j?.name||"영약",ue=j?.color||"#ef4444",Y=!!e.elixirUsed;ct=`
      <div class="u1-result-elixir-line ${Y?"is-used":"is-kept"}" style="--elixir-color:${o(ue)}" data-ref="resultElixirLine">
        <span class="u1-result-elixir-ico">${z("elixir",13)}</span>
        <span>${Y?`${o(re)} 사용함`:`${o(re)} · 챙긴 영약은 그대로 남았습니다`}</span>
      </div>
    `}const je=!u||u.mode!=="google",Ae=[];E.fastestClearRank!==null&&Ae.push(je?E.fastestClearRank===1?"최단 돌파 최고 기록":`최단 돌파 ${E.fastestClearRank}위`:`장 최단 돌파 ${E.fastestClearRank}위`),E.bestTimeRank!==null&&Ae.push(je?E.bestTimeRank===1?"생존 최고 기록":`생존 ${E.bestTimeRank}위`:`최고 생존 ${E.bestTimeRank}위`),E.mostKillsRank!==null&&Ae.push(je?E.mostKillsRank===1?"처치 최고 기록":`처치 ${E.mostKillsRank}위`:`최다 처치 ${E.mostKillsRank}위`);const tt=U||E.fastestClearRank===1||E.bestTimeRank===1||E.mostKillsRank===1,Ht=je?"이 기기 최고 기록 갱신":s("ui.result.personalBestBanner"),Ue=je?tt?"이 기기 최고 기록":"이 기기 기록":s("ui.result.localRankLabel"),sa=je?'<div class="u1-result-rank-guest-hint" data-ref="resultGuestRankHint">구글에 연결하면 강호 랭킹에도 오릅니다</div>':"",xe=U||Ae.length>0?`
      <div class="u1-result-rank-card u1-res-stagger ${U?"is-best":""}" style="--u1-stagger-i:1" data-ref="resultRankCard">
        ${U?`<div class="u1-result-pb-banner ${b.reduceMotion?"":"has-sheen"}">${z("trophy",15)}<span>${o(Ht)}</span></div>`:""}
        <div class="u1-result-rank-row">
          <div class="u1-result-rank-info">
            <span class="u1-result-rank-label" data-ref="resultRankLabel">${o(Ue)}</span>
            <strong class="u1-result-rank-values" data-ref="resultRankValues">${Ae.length>0?Ae.map(j=>`<span class="u1-nowrap-seg">${o(j)}</span>`).join('<span class="u1-seg-dot" aria-hidden="true">·</span>'):`<span class="u1-nowrap-seg">${o(je?`이 기기 총 ${E.totalLocalRuns}판 기록`:`총 ${E.totalLocalRuns}판 기록`)}</span>`}</strong>
          </div>
          ${n.onRanking?`<button type="button" class="u1-btn u1-btn-glass u1-result-rank-btn" data-action="ranking">${z("trophy",13)}<span>${o(s("ui.ranking.title"))}</span></button>`:""}
        </div>
        ${sa}
      </div>
    `:"",he=!e.victory&&l&&Number.isFinite(l.hpPct)&&l.hpPct>0&&l.hpPct<100,Re=he?Math.max(1,Math.min(99,Math.round(l.hpPct))):0,_t=he?`
      <div class="u1-boss-closecall u1-res-stagger" style="--u1-stagger-i:1" role="status">
        <div class="u1-boss-closecall-head">
          <span class="u1-boss-closecall-name">${o(l.name)} 남은 체력</span>
          <strong class="u1-boss-closecall-pct u1-tabular-num" data-ref="bossClosePct">아깝다 ${Re}%</strong>
        </div>
        <div class="u1-boss-closecall-track">
          <div class="u1-boss-closecall-fill" data-ref="bossCloseFill" style="width:${b.reduceMotion?Re:100}%"></div>
        </div>
      </div>
    `:"",bt=Math.max(0,Math.round(e.silverEarned)),at=!Be&&$e.silverPct>0?$e.silverPct:0,Ot=at>0&&bt>0?Math.max(1,Math.round(bt/(1+at/100))):bt,ra=at>0&&bt>0?`<em class="u1-silver-bonus-chip" data-ref="silverBonusChip">+${at}%</em>`:"",Vt=Math.max(0,Math.round(t?.masteryGained??0)),dt=Vt>0?`<span class="u1-metric-sub-xp u1-tabular-num" data-ref="metricMasteryGain">+${G(Vt)} 숙련</span>`:"",Yt=e.victory?"승":"패",Sa=`<div class="u1-result-stamp ${e.victory?"win":"lose"}" aria-hidden="true">${Yt}</div>`,$a=e.victory?"":'<div class="u1-ink-splatter-bg" aria-hidden="true"></div>',Lt=Math.max(0,Math.floor(e.maxCombo??0)),Wa=Math.max(0,Math.round(e.damageTaken??0)),Ma=Xc(e,t,a,r,s),Ca=Zc(a,e.characterId,r,s),Tt=e.victory&&C>=1?`<span class="u1-result-streak-badge ${C>=2?"hot":""} u1-tabular-num" data-ref="chapterStreakBadge">연전 ${C}장</span>`:"",ui=e.victory&&m&&!y?`
        <div class="u1-result-next-locked" role="status" data-ref="nextLockedNotice">
          ${z("lock",14)}
          <span>${m.order}장 · ${o(m.name)} 잠김 (${o(B)})</span>
        </div>
      `:"",et=$?'<span class="u1-train-under-badge" data-ref="trainUnderBadge">수련 추천</span>':Ma.affordableCount>0?'<span class="u1-btn-badge-dot" aria-label="강화 가능"></span>':"",Qt=(()=>{if(ze.hub&&n.onContinueToHub){if(e.victory&&m&&y&&n.onNextChapter){const j=$?`권장 수련 ${q}/${M.totalLevels}단계 · 거점에서 수련 추천`:"";return`
          <button
            type="button"
            class="u1-btn u1-btn-cta u1-result-primary-cta u1-result-next-cta ${T?"has-countdown":""}"
            data-action="next-chapter"
            data-next-stage="${o(m.id)}"
          >
            ${T?Ci(k):z("play",20)}
            <span class="u1-result-next-copy">
              <strong class="u1-result-next-main">바로 다음 장 · ${m.order}장 ${o(m.name)}</strong>
              ${T?`<em class="u1-result-countdown-sub u1-tabular-num" data-ref="autoCountdownLabel">${k}초 뒤 자동 출발 · 화면을 누르면 멈춤</em>`:j?`<em class="u1-result-countdown-sub warn">${o(j)}</em>`:""}
            </span>
          </button>
          <div class="u1-result-secondary-row">
            <button type="button" class="u1-btn u1-btn-sect" data-action="continue-hub">
              <span>계속</span>
            </button>
            <button type="button" class="u1-btn u1-btn-glass" data-action="retry">
              <span>다시 하기</span>
            </button>
          </div>
        `}return v&&n.onGoEnding?`
          <button
            type="button"
            class="u1-btn u1-btn-cta u1-result-primary-cta u1-result-next-cta ${T?"has-countdown":""}"
            data-action="go-ending"
          >
            ${T?Ci(k):z("trophy",20)}
            <span class="u1-result-next-copy">
              <strong class="u1-result-next-main">결말 · 만든 이 보기 ▶</strong>
              ${T?`<em class="u1-result-countdown-sub u1-tabular-num" data-ref="autoCountdownLabel">${k}초 뒤 결말로 · 화면을 누르면 멈춤</em>`:""}
            </span>
          </button>
          <div class="u1-result-secondary-row">
            <button type="button" class="u1-btn u1-btn-sect" data-action="continue-hub">
              <span>계속</span>
            </button>
            <button type="button" class="u1-btn u1-btn-glass" data-action="retry">
              <span>다시 하기</span>
            </button>
          </div>
        `:`
        ${ui}
        <button type="button" class="u1-btn u1-btn-cta u1-result-primary-cta" data-action="continue-hub">
          ${z("play",20)}
          <span>계속</span>
        </button>
        <div class="u1-result-secondary-row">
          <button type="button" class="u1-btn u1-btn-glass u1-grow" data-action="retry">
            <span>다시 하기</span>
          </button>
        </div>
      `}if(e.victory&&m&&y&&n.onNextChapter){const j=$?`권장 수련 ${q}/${M.totalLevels}단계 · 먼저 수련장 추천`:"";return`
        <button
          type="button"
          class="u1-btn u1-btn-cta u1-result-primary-cta u1-result-next-cta ${T?"has-countdown":""}"
          data-action="next-chapter"
          data-next-stage="${o(m.id)}"
        >
          ${T?Ci(k):z("play",20)}
          <span class="u1-result-next-copy">
            <strong class="u1-result-next-main">다음 장으로 ▶ ${m.order}장 · ${o(m.name)}</strong>
            ${T?`<em class="u1-result-countdown-sub u1-tabular-num" data-ref="autoCountdownLabel">${k}초 뒤 다음 장으로 · 화면을 누르면 멈춤</em>`:j?`<em class="u1-result-countdown-sub muted">${o(j)}</em>`:""}
          </span>
        </button>
        <div class="u1-result-secondary-row cols-3">
          <button
            type="button"
            class="u1-btn u1-btn-glass u1-result-sec-train ${$?"warn-emphasis":""} ${L?"severe":""}"
            data-action="training"
            style="position:relative"
          >
            ${z("training",15)}
            <span>${o(s("ui.result.goTraining"))}</span>
            ${et}
          </button>
          <button type="button" class="u1-btn u1-btn-glass" data-action="retry">
            <span>다시 하기</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass" data-action="title">
            <span>${o(s("ui.result.goTitle"))}</span>
          </button>
        </div>
      `}return v&&n.onGoEnding?`
        <button
          type="button"
          class="u1-btn u1-btn-cta u1-result-primary-cta u1-result-next-cta ${T?"has-countdown":""}"
          data-action="go-ending"
        >
          ${T?Ci(k):z("trophy",20)}
          <span class="u1-result-next-copy">
            <strong class="u1-result-next-main">결말 · 만든 이 보기 ▶</strong>
            ${T?`<em class="u1-result-countdown-sub u1-tabular-num" data-ref="autoCountdownLabel">${k}초 뒤 결말로 · 화면을 누르면 멈춤</em>`:""}
          </span>
        </button>
        <div class="u1-result-secondary-row cols-3">
          <button type="button" class="u1-btn u1-btn-glass" data-action="training" style="position:relative">
            ${z("training",15)}
            <span>${o(s("ui.result.goTraining"))}</span>
            ${Ma.affordableCount>0?'<span class="u1-btn-badge-dot" aria-label="강화 가능"></span>':""}
          </button>
          <button type="button" class="u1-btn u1-btn-glass" data-action="retry">
            <span>다시 하기</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass" data-action="title">
            <span>${o(s("ui.result.goTitle"))}</span>
          </button>
        </div>
      `:`
      ${ui}
      <button type="button" class="u1-btn u1-btn-cta u1-result-primary-cta" data-action="retry">
        ${z("play",20)}
        <span>${o(e.victory?s("ui.result.oneMore"):"다시 하기")}</span>
      </button>
      <div class="u1-result-secondary-row">
        <button type="button" class="u1-btn u1-btn-glass" data-action="training" style="position:relative">
          ${z("training",16)}
          <span>${o(s("ui.result.goTraining"))}</span>
          ${Ma.affordableCount>0?'<span class="u1-btn-badge-dot" aria-label="강화 가능"></span>':""}
        </button>
        <button type="button" class="u1-btn u1-btn-glass" data-action="title">
          <span>${o(s("ui.result.goTitle"))}</span>
        </button>
      </div>
    `})();i.innerHTML=`
    <div class="u1-screen u1-modern-bg u1-result-screen ${e.victory?"victory":"defeat"} ${b.reduceMotion?"u1-motion-reduced":""}" data-ref="resultRoot">
      <div class="u1-result-rays" aria-hidden="true"></div>
      ${$a}

      <header class="u1-result-hero u1-res-stagger" style="--u1-stagger-i:0">
        ${Sa}
        <span class="u1-result-tag">${o(F)} · ${o(_)}${S?` · ${o(S)}`:""}</span>
        <div class="u1-result-head-flex">
          <div class="u1-result-avatar-wrap">${be}</div>
          <div style="text-align:left;min-width:0">
            <div class="u1-result-title-row">
              <h2 class="u1-result-title">${o(e.victory?s("ui.result.victoryTitle"):s("ui.result.defeatTitle"))}</h2>
              ${Tt}
            </div>
            <div class="u1-result-sub">${o(`${x.sect} ${x.name} · `)}${o(e.victory?s("ui.result.victorySub"):s("ui.result.defeatSub"))}</div>
          </div>
        </div>
        ${ve}
        ${ct}
        ${J?`<p class="u1-result-outro">“${o(J)}”</p>`:""}
      </header>

      <div class="u1-scroll-body">
        ${_t}
        ${xe}
        ${ge}

        <div class="u1-result-metrics u1-res-stagger" style="--u1-stagger-i:2">
          <div class="u1-metric-card ${t?.isNewBestTime?"new-record":""}">
            <span class="u1-metric-k">${o(s("ui.result.survivalTime"))}${t?.isNewBestTime?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricTime">${Ne(e.elapsedSec)}</span>
          </div>
          <div class="u1-metric-card ${t?.isNewBestKills?"new-record":""}">
            <span class="u1-metric-k">${o(s("ui.result.kills"))}${t?.isNewBestKills?' <em class="u1-new-rec-chip">신기록!</em>':""}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricKills">${G(e.kills)}</span>
          </div>
          <div class="u1-metric-card u1-silver-wallet-card" data-ref="silverWalletCard">
            <span class="u1-metric-k">${o(s("ui.result.silver"))} ${ra}</span>
            <span class="u1-metric-v silver u1-tabular-num" data-ref="metricSilver">+${G(bt)}${o(s("ui.common.silverUnit"))}</span>
          </div>
          <div class="u1-metric-card">
            <span class="u1-metric-k">${o(s("ui.result.levelReached"))}</span>
            <span class="u1-metric-v u1-tabular-num" data-ref="metricLevel">${o(s("ui.common.levelPrefix"))} ${e.level}</span>
            ${dt}
          </div>
        </div>

        <div class="u1-res-stagger" style="--u1-stagger-i:3">${Ma.html}</div>

        <!-- U1_5 Run Summary Card: Top Skill / Max Combo / Damage Taken -->
        <section class="u1-summary-strip u1-res-stagger" style="--u1-stagger-i:4" aria-label="${o(s("ui.result.summaryTitle"))}">
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${o(s("ui.result.bestSkill"))}</span>
            <span class="u1-summary-v">${O?o(O.name):"-"}</span>
            <span class="u1-summary-sub">${O?`${ie}%`:""}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${o(s("ui.result.maxCombo"))}</span>
            <span class="u1-summary-v u1-tabular-num" data-ref="metricCombo">${G(Lt)}</span>
            <span class="u1-summary-sub">${o(s("ui.hud.comboUnit"))}</span>
          </div>
          <div class="u1-summary-cell">
            <span class="u1-summary-k">${o(s("ui.result.damageTaken"))}</span>
            <span class="u1-summary-v u1-tabular-num" data-ref="metricDmgTaken">${G(Wa)}</span>
            <span class="u1-summary-sub">체력</span>
          </div>
        </section>

        <div class="u1-res-stagger" style="--u1-stagger-i:5">${Ca}</div>

        <section class="u1-dmg-card u1-res-stagger" style="--u1-stagger-i:6">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span style="font-size:13px;font-weight:800;color:#fff">${o(s("ui.result.damageTableTitle"))}</span>
            <span class="u1-tabular-num" data-ref="metricTotalDmg" style="font-size:11px;font-weight:700;color:var(--text-muted)">총 ${ha(Z)}</span>
          </div>
          ${ne}
        </section>

        <div class="u1-result-ver-corner">
          <span class="u1-result-cloud-badge" data-ref="resultCloudBadge" style="display:none"></span>
          <button type="button" class="u1-result-ver-btn u1-tabular-num" data-action="open-changelog" aria-label="판본 바뀐 점 보기">
            ${o(ft().version)}${ft().label?` · ${o(ft().label)}`:""}
          </button>
        </div>
      </div>

      <footer class="u1-sticky-bottom u1-result-cta-stack u1-res-stagger" style="--u1-stagger-i:7">
        ${Qt}
      </footer>
    </div>
  `,lt(i),Kt(i);const He=i.querySelector('[data-ref="resultRoot"]'),Ea=i.querySelector('[data-ref="metricTime"]'),oe=i.querySelector('[data-ref="metricKills"]'),se=i.querySelector('[data-ref="metricSilver"]'),la=i.querySelector('[data-ref="silverWalletCard"]'),Xt=i.querySelector('[data-ref="silverBonusChip"]'),Va=i.querySelector('[data-ref="metricLevel"]'),ee=i.querySelector('[data-ref="metricMasteryGain"]'),De=i.querySelector('[data-ref="metricCombo"]'),ye=i.querySelector('[data-ref="metricDmgTaken"]'),xt=i.querySelector('[data-ref="metricTotalDmg"]'),Ee=i.querySelector('[data-ref="bossCloseFill"]'),Xe=i.querySelector('[data-ref="bossClosePct"]'),Ie=s("ui.common.silverUnit"),St=s("ui.common.levelPrefix");Ea&&e.elapsedSec>0&&Ve({el:Ea,from:0,to:e.elapsedSec,durationMs:920,delayMs:180,format:j=>Ne(j),scope:"result",sound:"tickAndConfirm"}),oe&&e.kills>0&&Ve({el:oe,from:0,to:e.kills,durationMs:1050,delayMs:260,format:j=>G(Math.round(j)),scope:"result",sound:"tickAndConfirm"}),se&&bt>0?(kl({el:se,baseTo:Ot,finalTo:bt,badgeEl:Xt,baseDurationMs:820,bonusDurationMs:480,delayMs:320,format:j=>`+${G(Math.round(j))}${Ie}`,scope:"result"}),He&&la&&Sl(He,la,Math.min(11,Math.max(6,Math.round(bt/45))),"result")):Xt&&Xt.classList.add("shown"),Va&&e.level>1&&Ve({el:Va,from:1,to:e.level,durationMs:820,delayMs:360,format:j=>`${St} ${Math.max(1,Math.round(j))}`,scope:"result",sound:"confirmOnly"}),ee&&Vt>0&&Ve({el:ee,from:0,to:Vt,durationMs:860,delayMs:420,format:j=>`+${G(Math.round(j))} 숙련`,scope:"result",popOnFinish:!1,sound:"none"}),De&&Lt>0&&Ve({el:De,from:0,to:Lt,durationMs:900,delayMs:440,format:j=>G(Math.round(j)),scope:"result",sound:"confirmOnly"}),ye&&Wa>0&&Ve({el:ye,from:0,to:Wa,durationMs:940,delayMs:480,format:j=>G(Math.round(j)),scope:"result",sound:"none"}),xt&&Z>0&&Ve({el:xt,from:0,to:Z,durationMs:960,delayMs:520,format:j=>`총 ${ha(Math.round(j))}`,scope:"result",popOnFinish:!1,sound:"none"}),i.querySelectorAll("[data-dmg-val]").forEach((j,re)=>{const ue=Number(j.dataset.dmgVal||"0");ue>0&&Ve({el:j,from:0,to:ue,durationMs:880,delayMs:520+re*55,format:Y=>ha(Math.round(Y)),scope:"result",popOnFinish:!1,sound:"none"})});const Le=i.querySelectorAll("[data-dmg-bar-pct]");!b.reduceMotion&&Le.length>0&&ri({scope:"result",durationMs:780,delayMs:520,onStep:j=>{const re=Pn(j);Le.forEach(ue=>{const Y=Number(ue.dataset.dmgBarPct||"0");ue.style.width=`${(Y*re).toFixed(1)}%`})},onFinish:()=>{Le.forEach(j=>{j.style.width=`${j.dataset.dmgBarPct||"0"}%`})}}),he&&Ee&&Xe&&!b.reduceMotion&&ri({scope:"result",durationMs:980,delayMs:240,onStep:j=>{const re=Pn(j),ue=100-(100-Re)*re;Ee.style.width=`${ue.toFixed(1)}%`,Xe.textContent=`아깝다 ${Math.max(Re,Math.round(ue))}%`},onFinish:()=>{Ee.style.width=`${Re}%`,Xe.textContent=`아깝다 ${Re}%`}}),e.victory&&He&&$l(He,18,"result");let _e=null,it=null,vt=!1,$t=!1,Zt=!1;const ca=i.querySelector('[data-ref="autoRingFg"]'),La=i.querySelector('[data-ref="autoRingNum"]'),fe=i.querySelector('[data-ref="autoCountdownLabel"]'),Te=i.querySelector('[data-action="next-chapter"], [data-action="go-ending"]'),Ya=()=>{Zt||(Zt=!0,Oe(!1),Se("result"),v&&n.onGoEnding?n.onGoEnding():m&&y&&n.onNextChapter&&n.onNextChapter(m.id))},Oe=j=>{$t=!0,vt=!1,it!==null&&(window.clearInterval(it),it=null),_e!==null&&(window.cancelAnimationFrame(_e),_e=null),Te&&(Te.classList.remove("is-counting"),j&&Te.classList.add("is-paused")),j&&ca&&(ca.style.opacity="0"),j&&fe&&(fe.textContent="자동 넘김 멈춤 · 단추를 눌러 이동"),j&&La&&(La.textContent="▶")},pi=()=>{if(!T||$t||vt||Zt||!He||!He.isConnected)return;vt=!0,Te?.classList.add("is-counting");const j=k*1e3,re=performance.now(),ue=v?"결말로":"다음 장으로",Y=nt=>{if($t||Zt||!He.isConnected){_e=null;return}const Rt=Math.max(0,nt-re),Mt=Math.max(0,j-Rt),X=Math.min(1,Rt/j),jt=Math.max(1,Math.ceil(Mt/1e3));if(ca&&(ca.style.strokeDashoffset=(ir*X).toFixed(2)),La&&(La.textContent=String(jt)),fe&&(fe.textContent=`${jt}초 뒤 ${ue} · 화면을 누르면 멈춤`),Mt<=0){_e=null,Ya();return}_e=window.requestAnimationFrame(Y)};_e=window.requestAnimationFrame(Y)};if(T&&He){const j=performance.now();it=window.setInterval(()=>{if($t||Zt||!He.isConnected){it!==null&&(window.clearInterval(it),it=null);return}const ue=performance.now()-j;(!Nn("result")||ue>=1750)&&(it!==null&&(window.clearInterval(it),it=null),pi())},100);const re=()=>{if(!He.isConnected){window.removeEventListener("keydown",re,!0);return}(vt||!$t)&&Oe(!0),window.removeEventListener("keydown",re,!0)};window.addEventListener("keydown",re,!0)}if(He){li("result",()=>{He.classList.add("u1-motion-skipped"),Le.forEach(ue=>{ue.style.width=`${ue.dataset.dmgBarPct||"0"}%`}),Ee&&(Ee.style.width=`${Re}%`),Xe&&(Xe.textContent=`아깝다 ${Re}%`)});const j=He.querySelector(".u1-result-body, .u1-scroll-body"),re=()=>{T&&!$t&&Oe(!0)};j?.addEventListener("scroll",re,{passive:!0,once:!0}),He.addEventListener("wheel",re,{passive:!0,once:!0}),He.addEventListener("pointerdown",ue=>{const Y=ue.target,nt=!!Y?.closest('[data-action="next-chapter"], [data-action="go-ending"]');T&&!$t&&!nt&&Oe(!0),Nn("result")&&(Ai("result"),(!Y||!Y.closest("button"))&&ue.stopPropagation())},{capture:!0})}i.querySelector('[data-action="next-chapter"]')?.addEventListener("click",()=>{Ya()}),i.querySelector('[data-action="go-ending"]')?.addEventListener("click",()=>{Ya()}),i.querySelector('[data-action="retry"]')?.addEventListener("click",()=>{Oe(!1),Se("result"),n.onRetry()}),i.querySelectorAll('[data-action="training"]').forEach(j=>{j.addEventListener("click",()=>{Oe(!1),Se("result"),n.onTraining()})}),i.querySelector('[data-action="continue-hub"]')?.addEventListener("click",()=>{Oe(!1),Se("result"),n.onContinueToHub?.()}),i.querySelector('[data-action="title"]')?.addEventListener("click",()=>{Oe(!1),Se("result"),n.onTitle()}),i.querySelector('[data-action="ranking"]')?.addEventListener("click",()=>{Oe(!0),Ai("result"),n.onRanking?.()}),i.querySelector('[data-action="open-changelog"]')?.addEventListener("click",()=>{Oe(!0),Ai("result"),n.onOpenChangelog?.()});const Ge=i.querySelector('[data-ref="resultCloudBadge"]');if(Ge){const j=()=>{if(!Ge.isConnected)return;const re=u??{mode:"guest"},ue=As(re);!!ia()?.getStatus?.()?.lastRunSaveFailed||ue.saveIsError?(Ge.style.display="inline-flex",Ge.className="u1-result-cloud-badge err",Ge.title="서버에 저장하지 못했습니다 — 설정에서 다시 시도",Ge.innerHTML=`${Do(13)}<span>서버에 저장하지 못했습니다 — 설정에서 다시 시도</span>`):re.mode==="google"&&ue.saveOk?(Ge.style.display="inline-flex",Ge.className="u1-result-cloud-badge ok",Ge.title=ue.saveText,Ge.innerHTML=`${Do(13)}<span>저장됨</span>`):Ge.style.display="none"};j(),window.setTimeout(j,650),window.setTimeout(j,1800),window.setTimeout(j,3600)}}let wn=!1;function ed(i,e){if(wn||typeof fetch!="function")return;const a=Array.from({length:11},(r,s)=>`ch${String(s+1).padStart(2,"0")}`).filter(r=>!i[r]);if(a.length===0){wn=!0;return}wn=!0,Promise.all(a.map(async r=>{try{const s=await fetch(`./data/stages/${r}.json`,{cache:"default"});if(!s.ok)return!1;const n=await s.json();if(n&&n.id)return i[r]=n,!0}catch{}return!1})).then(r=>{r.some(Boolean)&&e()})}const td=["normal","master","lethal"];function ad(i){return i<=3?1:i<=7?2:3}function id(i,e,t){const a=e?e.startsWith("boss_")?e:`boss_${e}`:null,r=a?Ye(`${a}_face`)??Ye(a)??(e?Ye(e):null):null,s=i===11?"#ff4a42":t?"#e56b60":"#7b87a8";let n="";switch(i){case 1:n=`<path d="M5 17 Q20 8 35 17 Q20 20 5 17 Z" fill="#0d0f1a"/><path d="M13 19 L27 19 L29 36 L11 36 Z" fill="#0d0f1a"/><path d="M28 14 L36 30" stroke="${s}" stroke-width="2.2" stroke-linecap="round"/>`;break;case 2:n=`<path d="M11 9 Q20 6 29 9 L31 24 Q20 35 9 24 Z" fill="#0d0f1a"/><path d="M14 17 Q16.5 15 19 17 M21 17 Q23.5 15 26 17" stroke="${s}" stroke-width="1.8" fill="none"/><path d="M15 25 Q20 28 25 25" stroke="${s}" stroke-width="1.6" fill="none"/>`;break;case 3:n=`<path d="M11 8 L15 15 L25 15 L29 8 L28 19 L34 36 L6 36 L12 19 Z" fill="#0d0f1a"/><circle cx="16.5" cy="20" r="1.7" fill="${s}"/><circle cx="23.5" cy="20" r="1.7" fill="${s}"/>`;break;case 4:n=`<circle cx="14" cy="14" r="4.5" fill="#0d0f1a"/><path d="M7 36 L10 20 L18 20 L20 36 Z" fill="#0d0f1a"/><circle cx="26" cy="14" r="4.5" fill="#171b2d"/><path d="M20 36 L22 20 L30 20 L33 36 Z" fill="#171b2d"/><path d="M20 8 L20 35" stroke="${s}" stroke-width="1.4" stroke-dasharray="2 2"/>`;break;case 5:n='<path d="M20 7 Q30 10 30 23 L33 36 L7 36 L10 23 Q10 10 20 7 Z" fill="#0d0f1a"/><circle cx="20" cy="21" r="3.2" fill="#4ade80" opacity="0.88"/>';break;case 6:n='<rect x="10" y="9" width="20" height="4.5" rx="1.5" fill="#0d0f1a"/><path d="M13 13.5 L27 13.5 L31 36 L9 36 Z" fill="#0d0f1a"/><rect x="18.2" y="13.5" width="3.6" height="10" rx="1" fill="#fbbf24"/>';break;case 7:n=`<path d="M20 20 C13 9 4 11 7 20 C9 25 14 25 20 23 C26 25 31 25 33 20 C36 11 27 9 20 20 Z" fill="#0d0f1a"/><path d="M17 24 L11 35 L20 30 L29 35 L23 24 Z" fill="#0d0f1a"/><circle cx="20" cy="18" r="2.2" fill="${s}"/>`;break;case 8:n=`<path d="M15 8 Q28 20 15 32" stroke="#0d0f1a" stroke-width="3.2" fill="none" stroke-linecap="round"/><line x1="15" y1="9" x2="15" y2="31" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/><line x1="8" y1="20" x2="33" y2="20" stroke="${s}" stroke-width="2"/><polygon points="35,20 30,17 30,23" fill="${s}"/>`;break;case 9:n=`<circle cx="20" cy="11" r="4.5" fill="#0d0f1a"/><path d="M4 22 Q20 14 36 22 L33 36 L7 36 Z" fill="#0d0f1a"/><path d="M15 24 L25 24" stroke="${s}" stroke-width="2" stroke-linecap="round"/>`;break;case 10:n=`<path d="M12 11 L20 16 L28 11 L32 36 L8 36 Z" fill="#0d0f1a"/><circle cx="20" cy="12" r="3.8" fill="#0d0f1a"/><line x1="31" y1="6" x2="31" y2="36" stroke="${s}" stroke-width="2"/>`;break;default:n='<circle cx="20" cy="18" r="13" fill="#e03a34" opacity="0.45"/><path d="M9 14 L14 9 L20 13 L26 9 L31 14 L29 22 L35 36 L5 36 L11 22 Z" fill="#0b0812"/><circle cx="16.5" cy="19.5" r="1.8" fill="#ffe08a"/><circle cx="23.5" cy="19.5" r="1.8" fill="#ffe08a"/>';break}const c=r?`<img class="u1-stage-boss-img" src="${o(r)}" alt="" decoding="async" loading="lazy"/>`:"";return`
    <div class="u1-stage-boss-chip ${i===11?"finale":""}" aria-hidden="true">
      <svg viewBox="0 0 40 40" class="u1-stage-boss-svg">
        <defs>
          <radialGradient id="sbBg${i}" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stop-color="${s}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#0b0e1a" stop-opacity="0.96"/>
          </radialGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#sbBg${i})"/>
        ${n}
      </svg>
      ${c}
    </div>
  `}function nr(i,e,t,a,r,s,n,c){const l=Os(t.stages),u=l.find($=>$.id===r)??l[0],g=t.characters[a]??ae[a],b=g?.color??"#e58aa5",x=qt(b,.34),f=Wt(b),m=Ga(),v=l.filter($=>e.clearedStages[$.id]?.cleared).length,h=Oa(e,u.order,t.stages[u.id]),I=td.map($=>`
      <button type="button" class="u1-seg-pill-btn ${$===s?"active":""}" data-diff-id="${$}">
        ${o(n(`ui.stageSelect.diff.${$}`))}
      </button>
    `).join(""),y=l.map(($,L)=>{const C=t.stages[$.id],k=Oa(e,$.order,C),P=e.clearedStages[$.id],D=$.id===u.id,T=Math.round($.durationSec/60),F=ad($.order),_=P?.clearedDifficulties?.length??(P?.cleared?1:0),S=L%2===1?"bend-right":"bend-left",E=$.order===11,U=P?.cleared?z("check",13):k?String($.order):z("lock",11);let H="";P?.cleared?H=`<span class="u1-path-pill cleared">${o(n("ui.common.cleared"))} ${En(_,3)}</span>`:k?H=`<span class="u1-path-pill u1-tier-stars" aria-label="위험도">${En(F,3)}</span>`:H=`<span class="u1-path-pill">${o(n("ui.common.locked"))}</span>`;let V="";if(!k&&$.order>1){const $e=`ch${String($.order-1).padStart(2,"0")}`,Be=kt($e),qe=e.clearedStages[$e],ve=l[$.order-2]?.durationSec??600,ze=qe&&qe.bestTimeSec>0?` (최고 ${Ne(qe.bestTimeSec)} / ${Ne(ve)})`:"";V=`<div class="u1-path-lock-note">${o(`${Be}에서 새벽까지 버티면 해금${ze}`)}</div>`}const J=P&&P.bestTimeSec>0?`<div class="u1-path-best">${o(n("ui.common.bestRecord"))} ${Ne(P.bestTimeSec)} · ${o(n("ui.hud.kills"))} ${G(P.bestKills)}</div>`:V,Z=C?.boss,Q=Z&&t.enemies[Z]?.name||$.bossName,de=id($.order,Z,k),O=me(`${$.id}_thumb`)??me(`${$.id}_1`),ie=`<div class="u1-path-card-art${O?" loaded":""}" data-story-art="${o($.id)}"${O?` style="background-image:url('${o(O)}')"`:""} aria-hidden="true"></div>`,ne=E?`<div class="u1-finale-crown-badge">${o(n("ui.stageSelect.finaleBadge"))}</div>`:"",be=`<div class="u1-path-schedule" aria-label="등장 시간표">${ci($.id,t.stages,t.enemies).map($e=>{const Be=Math.floor($e.atSec/60),qe=String($e.atSec%60).padStart(2,"0"),ve=$e.kind==="boss"?"마두":"소두목";return`<div class="u1-sched-row ${$e.kind==="boss"?"boss":"mid"}"><em class="u1-sched-time u1-tabular-num">${Be}:${qe}</em><span class="u1-sched-role">${ve}</span><span class="u1-sched-name">${o($e.name)}</span></div>`}).join("")}</div>`;return`
        <div class="u1-path-node-wrap ${S} ${E?"finale":""} ${D?"selected":""} ${P?.cleared?"cleared":""} ${k?"":"locked"}">
          <div class="u1-path-dot">${U}</div>
          <button type="button" class="u1-path-card${O?" has-story-art":""}" data-stage-id="${o($.id)}" aria-current="${D?"true":"false"}">
            ${ie}
            ${ne}
            <div class="u1-path-card-body">
              ${de}
              <div class="u1-path-card-copy">
                <div class="u1-path-card-head">
                  <span class="u1-path-title">${$.order}장 · ${o($.name)}</span>
                  ${H}
                </div>
                <div class="u1-path-story">${o($.storyLine)}</div>
                <div class="u1-path-meta">
                  <span>${o(n("ui.stageSelect.bossLabel"))} ${o(Q)}</span>
                  <span>${T}${o(n("ui.common.minUnit"))}</span>
                  <span>${o($.guardianSect)}</span>
                </div>
                ${be}
                ${J}
              </div>
            </div>
          </button>
        </div>
      `}).join(""),B=h?`${u.order}장 · ${n("ui.stageSelect.startRun")}`:`${u.order-1}장에서 새벽까지 버티면 해금`,q=i.querySelector(".u1-scroll-body")?.scrollTop??0;i.innerHTML=`
    <div
      class="u1-screen u1-modern-bg"
      style="--sect-color:${o(b)};--sect-glow:${x};--sect-contrast:${f}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${o(n("ui.common.back"))}">
          ${z("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${o(n("ui.stageSelect.heading"))}</div>
          <div class="u1-topbar-sub">${o(m?"전 산문 개방 (11/11장)":n("ui.stageSelect.mapProgress",{cleared:v,total:l.length}))}</div>
        </div>
        ${g?`<span class="u1-silver-chip" style="color:${o(b)}">${o(g.name)}</span>`:'<span style="width:48px"></span>'}
      </header>

      <div class="u1-seg-pill" role="radiogroup" aria-label="${o(n("ui.stageSelect.difficultyLabel"))}">
        ${I}
      </div>
      <div class="u1-diff-caption">${o(n(`ui.stageSelect.diffDesc.${s}`))}</div>

      <div class="u1-scroll-body">
        <div class="u1-path-list u1-road-map">${y}</div>
      </div>

      <footer class="u1-sticky-bottom">
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start" ${h?"":"disabled"}>
          ${z("play",18)}
          <span>${o(B)}</span>
        </button>
      </footer>
    </div>
  `;const M=i.querySelector(".u1-scroll-body");M&&(q>0?M.scrollTop=q:u.order>=5&&window.requestAnimationFrame(()=>{i.querySelector('[aria-current="true"]')?.scrollIntoView({block:"center"})})),i.querySelectorAll(".u1-stage-boss-img").forEach($=>{const L=$.closest(".u1-stage-boss-chip"),C=()=>{$.classList.add("loaded"),L?.classList.add("has-real-portrait")};$.addEventListener("load",C),$.addEventListener("error",()=>$.remove()),$.complete&&$.naturalWidth>0&&C()}),Et(()=>{i.isConnected&&i.querySelectorAll("[data-story-art]").forEach($=>{if($.classList.contains("loaded"))return;const L=$.dataset.storyArt;if(!L)return;const C=me(`${L}_thumb`)??me(`${L}_1`);C&&($.style.backgroundImage=`url("${C}")`,$.classList.add("loaded"),$.closest(".u1-path-card")?.classList.add("has-story-art"))})}),ed(t.stages,()=>{!i.isConnected||!i.querySelector(".u1-road-map")||nr(i,e,t,a,r,s,n,c)}),i.querySelectorAll("[data-diff-id]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.diffId;L&&c.onSelectDifficulty(L)})}),i.querySelectorAll("[data-stage-id]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.stageId;L&&c.onSelectStage(L)})}),i.querySelector('[data-action="back"]')?.addEventListener("click",c.onBack),i.querySelector('[data-action="start"]')?.addEventListener("click",()=>{h&&c.onStartRun(u.id,s)})}const nd=["full","reduced","off"],od=["auto","low","medium","high"],sd=["normal","large","xlarge"],rd=["low","normal","high"],Xn=[{id:"red",hex:"#e54840"},{id:"orange",hex:"#ff8c24"},{id:"cyan",hex:"#22d3ee"},{id:"yellow",hex:"#facc15"}];class ld{el;t;callbacks;openState=!1;allowReset=!1;confirmReset=!1;importDrawerOpen=!1;statusNotice="";statusIsError=!1;accountState=Pi();couponDraft="";couponSubmitting=!1;couponError="";couponRewards=[];couponFailStreak=0;couponLockUntil=0;couponLockTimer=null;couponHistory=[];vvHandler=null;settings=null;showSeclusionNotifyOption=!1;showReturnToTitleBtn=!1;setSeclusionFeatureEnabled(e){this.showSeclusionNotifyOption=e}setReturnToTitleVisible(e){this.showReturnToTitleBtn=e}constructor(e,t){this.t=e,this.callbacks=t,this.el=document.createElement("div"),this.el.className="u1-sheet-backdrop",this.el.style.zIndex="42",this.el.style.display="none",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-modal","true"),this.el.addEventListener("click",a=>{a.target===this.el&&this.callbacks.onClose()})}isOpenModal(){return this.openState}open(e,t){this.openState=!0,this.allowReset=t,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.statusIsError=!1,Di(this.accountState),this.accountState=Pi(this.callbacks.getAuthInfo?.().session.displayName||""),this.couponError="",this.couponRewards=[],this.couponSubmitting=!1,this.couponHistory=Ls(),this.settings=Pt({...e}),this.el.style.display="flex",this.attachVisualViewport(),this.startLockCountdownIfNeeded(),this.render()}refreshAuth(){if(!this.openState)return;const e=this.callbacks.getAuthInfo?.();e&&!this.accountState.nickEditing&&(this.accountState.nickDraft=e.session.displayName||""),this.render()}syncSettings(e){this.settings=Pt({...e}),this.openState&&this.render()}close(){Di(this.accountState),this.openState&&(Se("coupon"),this.clearLockTimer(),this.detachVisualViewport(),this.el.style.removeProperty("--u1-kb-pad"),this.openState=!1,this.confirmReset=!1,this.importDrawerOpen=!1,this.statusNotice="",this.el.style.display="none",this.el.innerHTML="")}clearLockTimer(){this.couponLockTimer!==null&&(window.clearInterval(this.couponLockTimer),this.couponLockTimer=null)}getCouponLockRemainSec(){return Math.max(0,Math.ceil((this.couponLockUntil-Date.now())/1e3))}startLockCountdownIfNeeded(){this.clearLockTimer(),!(this.getCouponLockRemainSec()<=0)&&(this.couponLockTimer=window.setInterval(()=>{if(!this.openState){this.clearLockTimer();return}const e=this.getCouponLockRemainSec(),t=this.el.querySelector('[data-ref="couponError"]');e<=0?(this.clearLockTimer(),this.couponFailStreak=0,this.couponError="",this.render()):t&&(t.textContent=this.t("ui.coupon.errLocked",{sec:e}))},500))}attachVisualViewport(){this.detachVisualViewport();const e=window.visualViewport;if(!e)return;const t=()=>{if(!this.openState)return;const a=Math.max(0,window.innerHeight-e.height-e.offsetTop);a>80?this.el.style.setProperty("--u1-kb-pad",`${Math.round(a+12)}px`):this.el.style.removeProperty("--u1-kb-pad")};this.vvHandler=t,e.addEventListener("resize",t)}detachVisualViewport(){const e=window.visualViewport;e&&this.vvHandler&&e.removeEventListener("resize",this.vvHandler),this.vvHandler=null}updateSetting(e){this.settings&&(this.settings=Pt({...this.settings,...e}),this.callbacks.onChange({...this.settings}),this.render())}render(){if(!this.settings)return;const e=this.settings,t=this.t,a=nd.map(S=>`
        <button type="button" class="u1-mini-seg-btn ${e.screenShake===S?"active":""}" data-shake="${S}">
          ${o(t(`ui.settings.shake.${S}`))}
        </button>
      `).join(""),r=od.map(S=>`
        <button type="button" class="u1-mini-seg-btn ${e.quality===S?"active":""}" data-quality="${S}">
          ${o(t(`ui.settings.quality.${S}`))}
        </button>
      `).join(""),s=sd.map(S=>`
        <button type="button" class="u1-mini-seg-btn ${e.textScale===S?"active":""}" data-text-scale="${S}">
          ${o(t(`ui.settings.textScale.${S}`))}
        </button>
      `).join(""),n=rd.map(S=>`
        <button type="button" class="u1-mini-seg-btn ${e.swipeDashSensitivity===S?"active":""}" data-swipe-sens="${S}" ${e.swipeDashEnabled?"":"disabled"}>
          ${o(t(`ui.settings.swipeSens.${S}`))}
        </button>
      `).join(""),c=Xn.map(S=>`
        <button
          type="button"
          class="u1-rim-swatch-btn ${e.colorblindEnemyRim===S.id?"active":""}"
          data-enemy-rim="${S.id}"
          aria-pressed="${e.colorblindEnemyRim===S.id}"
        >
          <span class="u1-rim-dot" style="background:${S.hex};box-shadow:0 0 8px ${S.hex}"></span>
          <span>${o(t(`ui.settings.rim.${S.id}`))}</span>
        </button>
      `).join(""),l=qc(),u=Yn(),g=tr(),b=this.callbacks.onOpenHelp?`
        <div class="u1-section-label">${o(t("ui.settings.helpSection"))}</div>
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-help">
            ${z("records",15)}
            <span>${o(t("ui.settings.openHelp"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="open-credits">
            ${z("trophy",15)}
            <span>${o(t("ui.settings.openCredits"))}</span>
          </button>
        </div>
      `:"",x=`
      <div class="u1-section-label">${o(t("ui.settings.pwaSection"))}</div>
      <div class="u1-save-btn-row">
        <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="fullscreen">
          ${z("fullscreen",16)}
          <span>${o(t(l?"ui.settings.exitFullscreen":"ui.settings.fullscreen"))}</span>
        </button>
        ${u?`<button type="button" class="u1-btn u1-btn-sect u1-compact-btn" data-action="install-pwa">
                 ${z("download",16)}
                 <span>${o(t("ui.settings.installApp"))}</span>
               </button>`:""}
      </div>
      ${g?"":`<div class="u1-pwa-guide-line">${o(t(u?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</div>`}
    `,f=this.importDrawerOpen?`
        <div class="u1-import-drawer">
          <div class="u1-setting-desc" style="margin-bottom:6px">${o(t("ui.settings.importHint"))}</div>
          <div class="u1-save-btn-row" style="margin-bottom:6px">
            <label class="u1-btn u1-btn-glass u1-compact-btn" style="cursor:pointer">
              ${z("upload",15)}
              <span>${o(t("ui.settings.importFile"))}</span>
              <input type="file" accept=".json,application/json" data-ref="importFile" style="display:none"/>
            </label>
          </div>
          <textarea class="u1-save-textarea" data-ref="importText" rows="3" placeholder="${o(t("ui.settings.importHint"))}"></textarea>
          <button type="button" class="u1-btn u1-btn-sect u1-compact-btn" style="width:100%;margin-top:6px" data-action="apply-import">
            <span>${o(t("ui.settings.importApply"))}</span>
          </button>
        </div>
      `:"",m=this.callbacks.getAuthInfo?.(),v={mode:"guest",displayName:t("ui.settings.accountGuest")},w=`
      <div class="u1-section-label">${o(t("ui.settings.accountSection")||"계정")}</div>
      ${Rs(m?.session??v,m?.config,this.accountState,t,{onLinkGoogle:this.callbacks.onLinkGoogle,onSignOut:this.callbacks.onSignOut,onChangeNickname:this.callbacks.onChangeNickname})}
    `,h=this.getCouponLockRemainSec(),I=h>0,y=I?t("ui.coupon.errLocked",{sec:h}):this.couponError,B=S=>{try{const E=new Date(S);return`${String(E.getMonth()+1).padStart(2,"0")}.${String(E.getDate()).padStart(2,"0")}`}catch{return"--.--"}},q=this.couponRewards.length>0?`
          <div class="u1-coupon-reward-card" role="status" data-ref="couponRewardCard">
            <div class="u1-coupon-reward-head">
              ${z("trophy",15)}
              <span>${o(t("ui.coupon.rewardTitle"))}</span>
            </div>
            <div class="u1-coupon-reward-items">
              ${this.couponRewards.map((S,E)=>{const U=S.type==="silver"||S.type==="gold",H=S.type==="reroll"||S.type==="rerollTicket",V=z(U?"silver":H?"reroll":"check",18),J=S.label?S.label:U?"은자":H?"새로고침권":S.type,Z=U?"냥":H?"장":"";return`
                    <div class="u1-coupon-reward-pill">
                      <span class="u1-coupon-reward-ico">${V}</span>
                      <span class="u1-coupon-reward-k">${o(J)}</span>
                      <strong class="u1-coupon-reward-v u1-tabular-num" data-coupon-count="${E}" data-coupon-target="${S.amount}" data-coupon-unit="${o(Z)}">+${G(S.amount)}${o(Z)}</strong>
                    </div>
                  `}).join("")}
            </div>
          </div>
        `:"",M=this.couponHistory.length>0?`
          <div class="u1-coupon-history-wrap">
            <div class="u1-coupon-history-head">${o(t("ui.coupon.historyTitle"))}</div>
            <div class="u1-coupon-history-list">
              ${this.couponHistory.slice(0,8).map(S=>`
                    <div class="u1-coupon-history-row">
                      <code class="u1-coupon-hist-code u1-tabular-num">${o(S.prefix4)}****</code>
                      <span class="u1-coupon-hist-date u1-tabular-num">${o(B(S.redeemedAt))}</span>
                      <span class="u1-coupon-hist-reward">${o(S.rewardSummary)}</span>
                    </div>
                  `).join("")}
            </div>
          </div>
        `:`<div class="u1-coupon-history-empty">${o(t("ui.coupon.historyEmpty"))}</div>`,$=`
      <div class="u1-section-label">${o(t("ui.coupon.section"))}</div>
      <div class="u1-coupon-box" data-ref="couponBox">
        <div class="u1-coupon-input-grid">
          <input
            type="text"
            class="u1-nick-input u1-coupon-input u1-tabular-num"
            data-ref="couponInput"
            value="${o(this.couponDraft)}"
            maxlength="${ao}"
            placeholder="${o(t("ui.coupon.placeholder"))}"
            autocomplete="off"
            autocapitalize="characters"
            spellcheck="false"
            aria-label="${o(t("ui.coupon.section"))}"
            ${I||this.couponSubmitting?"disabled":""}
          />
          <button
            type="button"
            class="u1-btn u1-btn-sect u1-compact-btn u1-coupon-submit-btn"
            data-action="redeem-coupon"
            ${I||this.couponSubmitting||this.couponDraft.length<Cn?"disabled":""}
          >
            <span>${o(t("ui.coupon.submitBtn"))}</span>
          </button>
        </div>
        <div class="u1-setting-desc">${o(t("ui.coupon.ruleHint"))}</div>
        ${y?`<div class="u1-settings-notice error" role="alert" data-ref="couponError">${o(y)}</div>`:""}
        ${q}
        ${M}
      </div>
    `,L=this.statusNotice?`<div class="u1-settings-notice ${this.statusIsError?"error":""}">${o(this.statusNotice)}</div>`:"",C=this.allowReset?`
        <div class="u1-section-label">${o(t("ui.settings.dataSection"))}</div>
        ${L}
        <div class="u1-save-btn-row">
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="export-save">
            ${z("download",15)}
            <span>${o(t("ui.settings.exportSave"))}</span>
          </button>
          <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" data-action="toggle-import">
            ${z("upload",15)}
            <span>${o(t("ui.settings.importSave"))}</span>
          </button>
        </div>
        ${f}
        <button type="button" class="u1-btn ${this.confirmReset?"u1-btn-danger":"u1-btn-glass"} u1-compact-btn" style="width:100%;margin-top:6px" data-action="reset-save">
          <span>${o(this.confirmReset?t("ui.settings.resetConfirm"):t("ui.settings.resetSave"))}</span>
        </button>
      `:"",k=this.el.querySelector(".u1-sheet-body")?.scrollTop??0;this.el.innerHTML=`
      <div class="u1-sheet-panel">
        <div class="u1-sheet-handle"></div>
        <div class="u1-sheet-head">
          <div class="u1-sheet-title">${o(t("ui.settings.title"))}</div>
          <button type="button" class="u1-icon-circle-btn" data-action="close" aria-label="${o(t("ui.common.close"))}">
            ${z("close",18)}
          </button>
        </div>

        <div class="u1-sheet-body">
          ${w}

          <div class="u1-section-label">${o(t("ui.settings.soundSection"))}</div>

          <div class="u1-audio-bus-card ${e.bgmEnabled&&!e.muted?"":"is-off"}">
            <div class="u1-audio-bus-top">
              <div class="u1-audio-bus-label-wrap">
                <span class="u1-audio-bus-ico">${z(e.bgmEnabled&&!e.muted?"musicOn":"musicOff",18)}</span>
                <div>
                  <div class="u1-setting-name">${o(t("ui.audio.bgmLabel"))}</div>
                  <div class="u1-audio-bus-pct u1-tabular-num" data-ref="bgmPctLabel">${Math.round(e.bgmVolume*100)}%${e.bgmEnabled&&!e.muted?"":` · ${o(t("ui.audio.stateOff"))}`}</div>
                </div>
              </div>
              <button type="button" class="u1-switch u1-switch-lg ${e.bgmEnabled&&!e.muted?"on":""}" data-toggle="bgmEnabled" role="switch" aria-checked="${e.bgmEnabled&&!e.muted}" aria-label="${o(t("ui.audio.bgmLabel"))}"></button>
            </div>
            <input type="range" class="u1-slider u1-audio-bus-slider" min="0" max="100" value="${Math.round(e.bgmVolume*100)}" data-range="bgmVolume" ${e.muted||!e.bgmEnabled?"disabled":""}/>
          </div>

          <div class="u1-audio-bus-card ${e.sfxEnabled&&!e.muted?"":"is-off"}">
            <div class="u1-audio-bus-top">
              <div class="u1-audio-bus-label-wrap">
                <span class="u1-audio-bus-ico">${z(e.sfxEnabled&&!e.muted?"sfxOn":"sfxOff",18)}</span>
                <div>
                  <div class="u1-setting-name">${o(t("ui.audio.sfxLabel"))}</div>
                  <div class="u1-audio-bus-pct u1-tabular-num" data-ref="sfxPctLabel">${Math.round(e.sfxVolume*100)}%${e.sfxEnabled&&!e.muted?"":` · ${o(t("ui.audio.stateOff"))}`}</div>
                </div>
              </div>
              <button type="button" class="u1-switch u1-switch-lg ${e.sfxEnabled&&!e.muted?"on":""}" data-toggle="sfxEnabled" role="switch" aria-checked="${e.sfxEnabled&&!e.muted}" aria-label="${o(t("ui.audio.sfxLabel"))}"></button>
            </div>
            <input type="range" class="u1-slider u1-audio-bus-slider" min="0" max="100" value="${Math.round(e.sfxVolume*100)}" data-range="sfxVolume" ${e.muted||!e.sfxEnabled?"disabled":""}/>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${o(t("ui.settings.mute"))} <kbd class="u1-inline-kbd">M</kbd></span>
            <button type="button" class="u1-switch ${e.muted?"on":""}" data-toggle="muted" role="switch" aria-checked="${e.muted}" aria-label="${o(t("ui.settings.mute"))}"></button>
          </div>

          <div class="u1-section-label">${o(t("ui.settings.accessSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${o(t("ui.settings.textScale"))}</span>
            <div class="u1-mini-seg u1-mini-seg-full">${s}</div>
          </div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${o(t("ui.settings.colorblindRim"))}</span>
            <div class="u1-rim-swatches">${c}</div>
          </div>

          <div class="u1-section-label">${o(t("ui.settings.visualSection"))}</div>

          <div class="u1-setting-row u1-setting-col">
            <span class="u1-setting-name">${o(t("ui.settings.quality"))}</span>
            <div class="u1-mini-seg u1-mini-seg-4">${r}</div>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${o(t("ui.settings.shake"))}</span>
            <div class="u1-mini-seg">${a}</div>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${o(t("ui.settings.reduceFlash"))}</span>
            <button type="button" class="u1-switch ${e.reduceFlash?"on":""}" data-toggle="reduceFlash" role="switch" aria-checked="${e.reduceFlash}" aria-label="${o(t("ui.settings.reduceFlash"))}"></button>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${o(t("ui.settings.bloodEffect"))}</div>
              <div class="u1-setting-desc">${o(t("ui.settings.bloodEffectDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.bloodEffect!==!1?"on":""}" data-toggle="bloodEffect" role="switch" aria-checked="${e.bloodEffect!==!1}" aria-label="${o(t("ui.settings.bloodEffect"))}"></button>
          </div>

          <div class="u1-setting-row">
            <span class="u1-setting-name">${o(t("ui.settings.vibration"))}</span>
            <button type="button" class="u1-switch ${e.vibration?"on":""}" data-toggle="vibration" role="switch" aria-checked="${e.vibration}" aria-label="${o(t("ui.settings.vibration"))}"></button>
          </div>

          <div class="u1-section-label">${o(t("ui.settings.controlSection"))}</div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${o(t("ui.settings.showRecommendations"))}</div>
              <div class="u1-setting-desc">${o(t("ui.settings.showRecommendationsDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.showRecommendations!==!1?"on":""}" data-toggle="showRecommendations" role="switch" aria-checked="${e.showRecommendations!==!1}" aria-label="${o(t("ui.settings.showRecommendations"))}"></button>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">두 번 눌러 확정</div>
              <div class="u1-setting-desc">켜면 카드를 한 번 눌러 확인 물음을 띄운 뒤 다시 눌러 익힌다 (기본: 한 번 눌러 바로 익히기)</div>
            </div>
            <button type="button" class="u1-switch ${e.confirmLevelUpTwoTap===!0?"on":""}" data-toggle="confirmLevelUpTwoTap" role="switch" aria-checked="${e.confirmLevelUpTwoTap===!0}" aria-label="두 번 눌러 확정"></button>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">장을 깨면 자동으로 이어 하기</div>
              <div class="u1-setting-desc">승리 결과 뒤 6초가 지나면 같은 문파·동료로 다음 장에 바로 들어간다</div>
            </div>
            <button type="button" class="u1-switch ${e.autoContinueChapter!==!1?"on":""}" data-toggle="autoContinueChapter" role="switch" aria-checked="${e.autoContinueChapter!==!1}" aria-label="장을 깨면 자동으로 이어 하기"></button>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">이미 본 이야기 건너뛰기</div>
              <div class="u1-setting-desc">한 번 본 장 도입·결말 컷을 자동으로 넘기고 바로 전투에 들어간다</div>
            </div>
            <button type="button" class="u1-switch ${e.skipSeenStories!==!1?"on":""}" data-toggle="skipSeenStories" role="switch" aria-checked="${e.skipSeenStories!==!1}" aria-label="이미 본 이야기 건너뛰기"></button>
          </div>

          ${this.showSeclusionNotifyOption?`<div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">폐관수련 알림</div>
              <div class="u1-setting-desc">${va()==="denied"?'<span class="u1-setting-warn-inline" data-ref="seclusionNotifyDenied">브라우저에서 알림이 꺼져 있습니다</span>':"폐관수련이 가득 차면 알려 드립니다 (최대 10시간)"}</div>
            </div>
            <button type="button" class="u1-switch ${e.seclusionNotify===!0&&va()!=="denied"?"on":""}" data-toggle="seclusionNotify" role="switch" aria-checked="${e.seclusionNotify===!0&&va()!=="denied"}" aria-label="폐관수련 알림"></button>
          </div>`:""}

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${o(t("ui.settings.dashAim"))}</div>
              <div class="u1-setting-desc">${o(t("ui.settings.dashAimDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.dashAimEnabled!==!1?"on":""}" data-toggle="dashAimEnabled" role="switch" aria-checked="${e.dashAimEnabled!==!1}" aria-label="${o(t("ui.settings.dashAim"))}"></button>
          </div>

          <div class="u1-setting-row ${e.dashAimEnabled!==!1?"":"u1-setting-disabled"}">
            <span class="u1-setting-name">${o(t("ui.settings.dashAimTimeout"))}</span>
            <div class="u1-mini-seg">
              <button type="button" class="u1-mini-seg-btn ${(e.dashAimTimeoutAction??"dash")==="dash"?"active":""}" data-dash-aim-timeout="dash" ${e.dashAimEnabled!==!1?"":"disabled"}>
                ${o(t("ui.settings.dashAimTimeout.dash"))}
              </button>
              <button type="button" class="u1-mini-seg-btn ${e.dashAimTimeoutAction==="cancel"?"active":""}" data-dash-aim-timeout="cancel" ${e.dashAimEnabled!==!1?"":"disabled"}>
                ${o(t("ui.settings.dashAimTimeout.cancel"))}
              </button>
            </div>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${o(t("ui.settings.swipeDash"))}</div>
              <div class="u1-setting-desc">${o(t("ui.settings.swipeDashDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.swipeDashEnabled?"on":""}" data-toggle="swipeDashEnabled" role="switch" aria-checked="${e.swipeDashEnabled}" aria-label="${o(t("ui.settings.swipeDash"))}"></button>
          </div>

          <div class="u1-setting-row ${e.swipeDashEnabled?"":"u1-setting-disabled"}">
            <span class="u1-setting-name">${o(t("ui.settings.swipeSens"))}</span>
            <div class="u1-mini-seg">${n}</div>
          </div>

          <div class="u1-setting-row">
            <div style="min-width:0;flex:1">
              <div class="u1-setting-name">${o(t("ui.settings.leftHandMode"))}</div>
              <div class="u1-setting-desc">${o(t("ui.settings.leftHandDesc"))}</div>
            </div>
            <button type="button" class="u1-switch ${e.leftHandMode?"on":""}" data-toggle="leftHandMode" role="switch" aria-checked="${e.leftHandMode}" aria-label="${o(t("ui.settings.leftHandMode"))}"></button>
          </div>

          ${Js(t)}

          ${b}
          ${x}
          ${this.showReturnToTitleBtn&&this.callbacks.onReturnToTitle?`<div class="u1-section-label">화면 이동</div>
                 <button type="button" class="u1-btn u1-btn-glass u1-compact-btn" style="width:100%" data-action="return-to-title">
                   <span>타이틀 화면으로</span>
                 </button>`:""}
          ${$}
          ${C}
          ${(()=>{const S=ft();return`
              <div class="u1-settings-ver-row">
                <span class="u1-settings-ver-meta u1-tabular-num">판본 ${o(S.version)}${S.label?` · ${o(S.label)}`:""}</span>
                <button type="button" class="u1-settings-ver-btn" data-action="open-changelog">바뀐 점 ›</button>
              </div>
            `})()}
        </div>

        <div class="u1-sheet-foot">
          <button type="button" class="u1-btn u1-btn-glass" data-action="close">
            <span>${o(t("ui.common.confirm"))}</span>
          </button>
        </div>
      </div>
    `;const P=this.el.querySelector(".u1-sheet-body");P&&k>0&&(P.scrollTop=k),this.el.querySelectorAll('[data-action="close"]').forEach(S=>{S.addEventListener("click",()=>this.callbacks.onClose())}),this.el.querySelector('[data-action="open-changelog"]')?.addEventListener("click",()=>{this.callbacks.onOpenChangelog?.()}),this.el.querySelectorAll("[data-toggle]").forEach(S=>{S.addEventListener("click",()=>{const E=S.dataset.toggle;if(!this.settings)return;if(E==="seclusionNotify"){const H=!this.settings.seclusionNotify;if(H&&typeof Notification<"u"&&Notification.permission==="default"){Notification.requestPermission().then(V=>{this.updateSetting({seclusionNotify:V==="granted"})});return}if(H&&typeof Notification<"u"&&Notification.permission==="denied"){this.updateSetting({seclusionNotify:!1});return}this.updateSetting({seclusionNotify:H});return}if((E==="bgmEnabled"||E==="sfxEnabled")&&this.settings.muted){this.updateSetting({muted:!1,[E]:!0});return}const U=E==="dashAimEnabled"||E==="showRecommendations"||E==="bloodEffect"||E==="autoContinueChapter"||E==="skipSeenStories"?this.settings[E]!==!1:!!this.settings[E];this.updateSetting({[E]:!U})})}),this.el.querySelectorAll("[data-dash-aim-timeout]").forEach(S=>{S.addEventListener("click",()=>{const E=S.dataset.dashAimTimeout==="cancel"?"cancel":"dash";this.updateSetting({dashAimTimeoutAction:E})})}),this.el.querySelectorAll("[data-swipe-sens]").forEach(S=>{S.addEventListener("click",()=>{const E=S.dataset.swipeSens;this.updateSetting({swipeDashSensitivity:E})})}),this.el.querySelectorAll("[data-range]").forEach(S=>{S.addEventListener("input",()=>{const E=S.dataset.range,U=Math.max(0,Math.min(1,Number(S.value)/100));if(!this.settings)return;this.settings=Pt({...this.settings,[E]:U}),this.callbacks.onChange({...this.settings});const H=E==="sfxVolume"?"sfxPctLabel":"bgmPctLabel",V=this.el.querySelector(`[data-ref="${H}"]`);V&&(V.textContent=`${Math.round(U*100)}%`)})}),this.el.querySelectorAll("[data-shake]").forEach(S=>{S.addEventListener("click",()=>{const E=S.dataset.shake;this.updateSetting({screenShake:E})})}),this.el.querySelectorAll("[data-quality]").forEach(S=>{S.addEventListener("click",()=>{const E=S.dataset.quality;this.updateSetting({quality:E})})}),this.el.querySelectorAll("[data-text-scale]").forEach(S=>{S.addEventListener("click",()=>{const E=S.dataset.textScale;this.updateSetting({textScale:E})})}),this.el.querySelectorAll("[data-enemy-rim]").forEach(S=>{S.addEventListener("click",()=>{const E=S.dataset.enemyRim;this.updateSetting({colorblindEnemyRim:E})})}),this.el.querySelector('[data-action="return-to-title"]')?.addEventListener("click",()=>{this.close(),this.callbacks.onReturnToTitle?.()}),this.el.querySelector('[data-action="open-help"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("power")}),this.el.querySelector('[data-action="open-credits"]')?.addEventListener("click",()=>{this.callbacks.onOpenHelp?.("credits")}),Is(this.el,this.accountState,t,{onLinkGoogle:this.callbacks.onLinkGoogle,onSignOut:this.callbacks.onSignOut,onChangeNickname:this.callbacks.onChangeNickname},()=>{this.openState&&this.render()});const D=this.el.querySelector('[data-ref="couponInput"]'),T=this.el.querySelector('[data-action="redeem-coupon"]');if(D){const S=()=>{const E=Ja(D.value);D.value!==E&&(D.value=E),this.couponDraft=E,T&&(T.disabled=this.getCouponLockRemainSec()>0||this.couponSubmitting||E.length<Cn)};D.addEventListener("input",S),D.addEventListener("paste",E=>{const U=E.clipboardData?.getData("text")??"";if(U){E.preventDefault();const H=Ja(U);D.value=H,S()}}),D.addEventListener("focus",()=>{window.setTimeout(()=>{D.scrollIntoView({block:"center",behavior:"smooth"})},180)}),D.addEventListener("keydown",E=>{E.key==="Enter"&&(E.preventDefault(),T?.click())})}const F=S=>{if(S.message&&S.message.trim())return S.message.trim();switch(S.reason){case"invalid_format":return t("ui.coupon.errFormat");case"already_used":return t("ui.coupon.errAlreadyUsed");case"expired":return t("ui.coupon.errExpired");case"rate_limited":case"error":return t("ui.coupon.errRetry");default:return t("ui.coupon.errNotFound")}};T?.addEventListener("click",()=>{if(this.couponSubmitting||this.getCouponLockRemainSec()>0)return;const S=Ja(D?D.value:this.couponDraft);if(this.couponDraft=S,!Es(S)){this.couponError=t("ui.coupon.errFormat"),this.couponRewards=[],this.render();return}this.couponSubmitting=!0,this.couponError="",this.couponRewards=[],this.render(),(this.callbacks.onRedeemCoupon?Promise.resolve(this.callbacks.onRedeemCoupon(S)):Ts(S)).then(U=>{if(this.couponSubmitting=!1,U.ok){const H=io(U);this.couponFailStreak=0,this.couponLockUntil=0,this.clearLockTimer(),this.couponError="",this.couponRewards=H,this.couponDraft="",this.couponHistory=Ur(S,H,U.redeemedAt??Date.now()),this.openState&&(this.render(),this.animateCouponRewardCounts())}else this.couponRewards=[],this.couponFailStreak+=1,this.couponFailStreak>=Or?(this.couponLockUntil=Date.now()+Ro,this.couponError=t("ui.coupon.errLocked",{sec:Math.ceil(Ro/1e3)}),this.startLockCountdownIfNeeded()):this.couponError=F(U),this.openState&&this.render()})}),this.el.querySelector('[data-action="fullscreen"]')?.addEventListener("click",()=>{Hc().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="install-pwa"]')?.addEventListener("click",()=>{ar().then(()=>{this.openState&&this.render()})}),this.el.querySelector('[data-action="export-save"]')?.addEventListener("click",()=>{const S=this.callbacks.onExportSave();try{const E=new Blob([S],{type:"application/json"}),U=URL.createObjectURL(E),H=document.createElement("a");H.href=U,H.download="gupa-survivors-save.json",document.body.appendChild(H),H.click(),H.remove(),window.setTimeout(()=>URL.revokeObjectURL(U),1e3)}catch{}navigator.clipboard?.writeText&&navigator.clipboard.writeText(S).catch(()=>{}),this.statusNotice=t("ui.settings.exportDone"),this.statusIsError=!1,this.render()}),this.el.querySelector('[data-action="toggle-import"]')?.addEventListener("click",()=>{this.importDrawerOpen=!this.importDrawerOpen,this.statusNotice="",this.render()});const _=this.el.querySelector('[data-ref="importFile"]');_?.addEventListener("change",()=>{const S=_.files?.[0];S&&S.text().then(E=>{const U=this.el.querySelector('[data-ref="importText"]');U&&(U.value=E)})}),this.el.querySelector('[data-action="apply-import"]')?.addEventListener("click",()=>{const E=this.el.querySelector('[data-ref="importText"]')?.value.trim()??"";if(!E){this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render();return}this.callbacks.onImportSave(E)?(this.importDrawerOpen=!1,this.statusNotice=t("ui.settings.importSuccess"),this.statusIsError=!1,this.render()):(this.statusNotice=t("ui.settings.importError"),this.statusIsError=!0,this.render())}),this.el.querySelector('[data-action="reset-save"]')?.addEventListener("click",()=>{this.confirmReset?(this.confirmReset=!1,this.callbacks.onResetSave()):(this.confirmReset=!0,this.render())})}animateCouponRewardCounts(){Se("coupon"),this.el.querySelectorAll("[data-coupon-count]").forEach(t=>{const a=Number(t.dataset.couponTarget??0),r=t.dataset.couponUnit??"";!Number.isFinite(a)||a<=0||Ve({el:t,from:0,to:a,durationMs:460,format:s=>`+${G(Math.round(s))}${r}`,scope:"coupon",popOnFinish:!0,sound:"confirmOnly"})})}}const cd=550,hs=300,kn=400,Zn=11,Ei=2*Math.PI*Zn;function dd(i,e){return i==="dawn"?`
      <svg class="u1-story-art-svg" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="stDawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#17162a"/>
            <stop offset="52%" stop-color="#693442"/>
            <stop offset="84%" stop-color="#e39d62"/>
            <stop offset="100%" stop-color="#0d101c"/>
          </linearGradient>
        </defs>
        <rect width="390" height="640" fill="url(#stDawn)"/>
        <circle cx="195" cy="360" r="92" fill="#ffe19e" opacity="0.46"/>
        <path d="M-10 470 L82 344 L164 410 L244 322 L338 394 L405 352 L405 640 L-10 640 Z" fill="#101320"/>
      </svg>
    `:i==="sect"?`
      <svg class="u1-story-art-svg" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="stSectGlow" cx="50%" cy="42%" r="54%">
            <stop offset="0%" stop-color="${e}" stop-opacity="0.48"/>
            <stop offset="55%" stop-color="#151d34" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#080b16"/>
          </radialGradient>
        </defs>
        <rect width="390" height="640" fill="#080b16"/>
        <rect width="390" height="640" fill="url(#stSectGlow)"/>
        <path d="M24 440 L366 196" stroke="${e}" stroke-width="2.5" stroke-opacity="0.48" stroke-linecap="round"/>
        <path d="M0 475 Q195 430 390 480 L390 640 L0 640 Z" fill="#0a0e1b"/>
      </svg>
    `:`
    <svg class="u1-story-art-svg" viewBox="0 0 390 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="stBloodSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#070a15"/>
          <stop offset="48%" stop-color="#221327"/>
          <stop offset="100%" stop-color="#090c17"/>
        </linearGradient>
        <radialGradient id="stBloodMoon" cx="50%" cy="38%" r="44%">
          <stop offset="0%" stop-color="#ff7a60"/>
          <stop offset="42%" stop-color="#c93530"/>
          <stop offset="100%" stop-color="#1a1224" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="390" height="640" fill="url(#stBloodSky)"/>
      <rect width="390" height="640" fill="url(#stBloodMoon)"/>
      <circle cx="195" cy="236" r="98" fill="#d43934" opacity="0.88"/>
      <path d="M-10 470 L82 328 L164 398 L244 302 L338 388 L405 342 L405 640 L-10 640 Z" fill="#0f1322"/>
    </svg>
  `}function ud(i,e,t,a,r,s,n){const c=we.find(_=>_.id===e)??we[0],l=a.characters[t]??ae[t]??ae.huashan,u=l.color,g=qt(u,.38),b=Wt(u),x=oa(),f=n?.mode??"intro",m=!!n?.singleCut,v=!!n?.isReplay;let w=(()=>{if(n?.cutsOverride&&n.cutsOverride.length>0)return m?[n.cutsOverride[0]]:n.cutsOverride;const _=On(e,t,a,r),S=f==="outro"?_.outro:_.intro;return m?[S[0]]:S})(),h=0,I=!1,y=!1,B=performance.now(),q=null,M=null,$=null,L=0,C=!1,k=!1;oo([...w.map(_=>_.imageKey||""),`${e}_end`,`${e}_3`,`${e}_2`,`${e}_1`]);const P=()=>{M!==null&&(window.clearTimeout(M),M=null),$!==null&&(window.cancelAnimationFrame($),$=null)},D=_=>{k||(k=!0,P(),_?s.onSkip():s.onComplete())};n?.cutsOverride||wa(a).then(_=>{if(!_||k||!i.isConnected||h>0)return;const S=On(e,t,a,r),E=f==="outro"?S.outro:S.intro,U=m?[E[0]]:E;U.length>0&&JSON.stringify(U)!==JSON.stringify(w)&&(w=U,F(!1))});function T(_){if(_.imageKey){const E=me(_.imageKey);if(E)return{url:E,isBlurredFallback:!1}}if(f==="outro"){const E=me(`${e}_end`);if(E)return{url:E,isBlurredFallback:!1};const U=me(`${e}_3`)??me(`${e}_2`)??me(`${e}_1`)??me(`${e}_thumb`);if(U)return{url:U,isBlurredFallback:!1}}if(f==="intro"){const E=me(`${e}_${h+1}`);if(E)return{url:E,isBlurredFallback:!1}}const S=me(`${e}_3`)??me(`${e}_1`)??me(`${e}_thumb`);return S?{url:S,isBlurredFallback:!1}:{url:null,isBlurredFallback:!0}}function F(_){if(k)return;P();const S=w[h]??w[0];if(!S){D(!1);return}const E=h===w.length-1,U=n?.tagLabel||(f==="outro"?`${c.order}장 결말 · ${c.name}`:`${c.order}장 · ${c.name}`),H=w.map((xe,he)=>`<div class="u1-story-prog-seg"><div class="u1-story-prog-fill ${he<h?"done":he===h?"active":""}"></div></div>`).join(""),V=T(S),J=S.lines.length>0?S.lines:[""],Z=x.reduceMotion?0:Math.max(200,(J.length-1)*hs+480);I=x.reduceMotion||J.length===0;const Q=J.map((xe,he)=>{const Re=x.reduceMotion?0:he*hs;return`<span class="u1-story-brush-line ${x.reduceMotion?"revealed":""}" style="--line-delay:${Re}ms">${o(xe)}</span>`}).join(""),de=v?"목록으로 돌아가기":f==="outro"?"결과 보기":r("ui.story.begin")||"전투 시작",O=E?de:"누르면 다음 · 길게 눌러 건너뛰기",ie=i.querySelector('[data-ref="storyRoot"]'),ne=i.querySelector(".u1-story-band"),le=i.querySelector(".u1-story-progress"),ge=i.querySelector('[data-ref="kenBurns"] img');if(!!(ie&&ne&&le&&V.url&&q===V.url)&&ne&&le){B=performance.now(),y=!!(ge&&ge.complete&&ge.naturalWidth>0)||zn(V.url),le.innerHTML=H,ne.innerHTML=`
        <div class="u1-story-band-meta">
          <span class="u1-story-step-num u1-tabular-num" data-ref="stepNum">${h+1} / ${w.length}</span>
          <span class="u1-story-tap-hint" data-ref="tapHint">${o(O)}</span>
        </div>
        ${S.speaker?`<div class="u1-story-speaker-tag">${o(S.speaker)}</div>`:""}
        <p class="u1-story-text u1-story-brush-box" data-ref="storyText">${Q}</p>
        ${E?`<button type="button" class="u1-btn u1-btn-cta u1-story-final-btn" data-action="next">
                 <span>${o(de)}</span>
               </button>`:""}
      `,!I&&Z>0&&(M=window.setTimeout(()=>{I=!0,M=null},Z)),ne.querySelector('[data-action="next"]')?.addEventListener("click",xe=>{xe.stopPropagation(),!(!y&&performance.now()-B<kn)&&D(!1)});return}B=performance.now(),y=!V.url||zn(V.url),q=V.url;const Be=!m&&(!!S.speakerId||V.isBlurredFallback&&(f==="intro"||f==="outro")&&E)?`<div class="u1-story-disciple-wrap">${Ce(l.id??t,u,l.secondaryColor,"hero",l.name,!1)}</div>`:"",qe=h%2===0?"pan-a":"pan-b";i.innerHTML=`
      <div
        class="u1-screen u1-story-screen u1-story-v2 ${x.reduceMotion?"u1-motion-reduced":""}"
        data-ref="storyRoot"
        style="--sect-color:${o(u)};--sect-glow:${g};--sect-contrast:${b}"
      >
        <div class="u1-story-stage" data-action="advance">
          <div class="u1-story-kenburns ${qe}" data-ref="kenBurns">
            ${dd(S.mood??(f==="outro"?"dawn":"blood"),u)}
          </div>
          ${Be}
          <div class="u1-story-vignette"></div>
          <div class="u1-story-ink-veil ${_&&!x.reduceMotion?"active":""}" aria-hidden="true"></div>
        </div>

        <header class="u1-story-top">
          <div class="u1-story-progress">${H}</div>
          <div class="u1-story-top-row">
            <span class="u1-story-chapter-tag">${o(U)}</span>
            <button type="button" class="u1-btn u1-btn-glass u1-story-skip" data-action="skip">
              <span class="u1-story-hold-ring" data-ref="holdRingWrap" aria-hidden="true">
                <svg viewBox="0 0 28 28" width="18" height="18">
                  <circle class="u1-hold-ring-bg" cx="14" cy="14" r="${Zn}"/>
                  <circle class="u1-hold-ring-fg" data-ref="holdRingFg" cx="14" cy="14" r="${Zn}" stroke-dasharray="${Ei.toFixed(2)}" stroke-dashoffset="${Ei.toFixed(2)}" transform="rotate(-90 14 14)"/>
                </svg>
              </span>
              <span>${o(r("ui.story.skip")||"건너뛰기")}</span>
            </button>
          </div>
        </header>

        <footer class="u1-story-band" data-action="advance">
          <div class="u1-story-band-meta">
            <span class="u1-story-step-num u1-tabular-num" data-ref="stepNum">${h+1} / ${w.length}</span>
            <span class="u1-story-tap-hint" data-ref="tapHint">${o(O)}</span>
          </div>
          ${S.speaker?`<div class="u1-story-speaker-tag">${o(S.speaker)}</div>`:""}
          <p class="u1-story-text u1-story-brush-box" data-ref="storyText">${Q}</p>
          ${E?`<button type="button" class="u1-btn u1-btn-cta u1-story-final-btn" data-action="next">
                   <span>${o(de)}</span>
                 </button>`:""}
        </footer>
      </div>
    `,lt(i);const ve=i.querySelector(".u1-story-stage"),ze=i.querySelector('[data-ref="kenBurns"]');Et(()=>{if(!ze||!ze.isConnected||ze.querySelector("img"))return;const xe=T(S);if(q=xe.url,!xe.url){y=!0;return}const he=document.createElement("img");he.className=`u1-story-photo ${xe.isBlurredFallback?"is-blurred-ink":""}`,he.alt="",he.decoding="async";const Re=()=>{y=!0,he.classList.add("loaded"),ve?.classList.add("has-story-photo")};he.onload=Re,he.onerror=()=>{y=!0,he.remove()},he.src=xe.url,ze.appendChild(he),he.complete&&he.naturalWidth>0&&Re()}),!I&&Z>0&&(M=window.setTimeout(()=>{I=!0,M=null},Z));const je=()=>{I=!0,M!==null&&(window.clearTimeout(M),M=null),i.querySelectorAll(".u1-story-brush-line").forEach(xe=>{xe.classList.add("revealed")})},Ae=()=>{if(C){C=!1;return}if(!(!y&&performance.now()-B<kn)){if(m){D(!1);return}if(!I){je();return}h<w.length-1?(h+=1,F(!0)):D(!1)}},tt=i.querySelector('[data-ref="holdRingFg"]'),Ht=i.querySelector('[data-ref="holdRingWrap"]'),Ue=()=>{$!==null&&(window.cancelAnimationFrame($),$=null),Ht?.classList.remove("active"),tt&&(tt.style.strokeDashoffset=Ei.toFixed(2))},sa=()=>{Ue(),C=!1,L=performance.now(),Ht?.classList.add("active");const xe=he=>{if(k||!i.isConnected){Ue();return}const Re=Math.min(1,(he-L)/cd);if(tt&&(tt.style.strokeDashoffset=(Ei*(1-Re)).toFixed(2)),Re>=1){C=!0,Ue(),D(!0);return}$=window.requestAnimationFrame(xe)};$=window.requestAnimationFrame(xe)};i.querySelector('[data-action="skip"]')?.addEventListener("click",xe=>{xe.stopPropagation(),D(!0)}),i.querySelector('[data-action="next"]')?.addEventListener("click",xe=>{xe.stopPropagation(),!(!y&&performance.now()-B<kn)&&D(!1)}),i.querySelectorAll('[data-action="advance"]').forEach(xe=>{xe.addEventListener("pointerdown",he=>{he.target?.closest("button")||sa()}),xe.addEventListener("pointerup",Ue),xe.addEventListener("pointercancel",Ue),xe.addEventListener("pointerleave",Ue),xe.addEventListener("click",he=>{he.target?.closest("button")||Ae()})})}F(!1)}const ms="gupa-u1-styles",bs="gupa-u1-fonts",xs="gupa-u1-pretendard";function pd(){if(typeof document>"u")return;if(!document.getElementById(xs)){const t=document.createElement("link");t.id=xs,t.rel="stylesheet",t.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",document.head.appendChild(t)}if(!document.getElementById(bs)){const t=document.createElement("link");t.id=bs,t.rel="stylesheet",t.href="https://fonts.googleapis.com/css2?family=Yeon+Sung&display=swap",document.head.appendChild(t)}const i=document.getElementById(ms);if(i){i.textContent=vs;return}const e=document.createElement("style");e.id=ms,e.textContent=vs,document.head.appendChild(e)}const vs=`
@font-face {
  font-family: 'GupaBrushFallback';
  src: local('Malgun Gothic'), local('Apple SD Gothic Neo'), local('Noto Sans KR'), local('Batang');
  size-adjust: 92%;
  ascent-override: 90%;
  descent-override: 18%;
  line-gap-override: 0%;
}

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
  --font-display: 'Yeon Sung', 'GupaBrushFallback', 'Gungsuh', 'Batang', serif;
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

/* QA-072 / U1_52: Compact Upper-1/3 Boss Entrance Card (<=70% width, slim height, 1.6s, clear below top HUD) */
.u1-boss-intro-layer {
  position: absolute;
  inset: 0;
  z-index: 30;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: calc(clamp(220px, 24.5vh, 232px) + var(--safe-top, 0px)) 12px 0;
  pointer-events: none;
}

.u1-boss-intro-card {
  width: min(70%, 288px);
  padding: 7px 10px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 12% 50%, rgba(224, 58, 52, 0.34), transparent 56%),
    linear-gradient(125deg, rgba(18, 9, 16, 0.92), rgba(10, 12, 24, 0.9));
  border: 1.5px solid rgba(255, 118, 104, 0.58);
  box-shadow:
    0 12px 28px rgba(0, 0, 0, 0.64),
    0 0 18px rgba(224, 58, 52, 0.24),
    inset 0 1px 0 rgba(255, 226, 214, 0.2);
  display: flex;
  align-items: center;
  gap: 9px;
  animation: u1BossSlashIn 1.6s var(--ease-smooth) forwards;
}

.u1-boss-intro-portrait {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 11px;
  overflow: hidden;
  flex-shrink: 0;
  border: 1.5px solid rgba(255, 166, 140, 0.52);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  background: #0d101c;
}

.u1-boss-intro-portrait.has-real-portrait {
  background: #0d101c;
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
  gap: 2px;
}

.u1-boss-intro-head {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
}

.u1-boss-intro-seal {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #ff9c90;
  white-space: nowrap;
}

.u1-boss-intro-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #ff4742;
  box-shadow: 0 0 6px #ff4742;
}

.u1-boss-intro-name {
  font-family: var(--font-display);
  font-size: clamp(16px, 4.4vw, 19px);
  line-height: 1.1;
  color: #fff3e4;
  text-shadow: 0 2px 10px rgba(224, 52, 46, 0.6);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-boss-intro-quote {
  font-size: 10.5px;
  font-weight: 600;
  color: rgba(255, 236, 224, 0.9);
  line-height: 1.28;
  word-break: keep-all;
  max-width: 100% !important;
  margin: 0 !important;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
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
  gap: 6px;
  padding: 6px 8px 6px 10px;
  border-radius: 14px;
  background: rgba(12, 16, 30, 0.76);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.34);
  max-width: 100%;
  box-sizing: border-box;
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
  padding: 2px 0;
  cursor: pointer;
}

/* QA-070: Wrap install hint cleanly at 360px instead of clipping horizontally (dw=0) */
.u1-install-hint-main span {
  white-space: normal;
  word-break: keep-all;
  overflow-wrap: anywhere;
  line-height: 1.32;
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
  overflow-wrap: anywhere;
  max-width: 100%;
  box-sizing: border-box;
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

/* QA-084: Strictly hide all keycap badges (Space/E/1~3) and E1's WASD move hint on touch devices until a real keyboard key is pressed */
.u1-root.u1-touch-mode .u1-key-cap,
html.u1-touch-mode #move-guide-overlay > div:nth-child(3) {
  display: none !important;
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

/* QA-070: Calm green online badge for live connected server status (avoid scary red error styling!) */
.u1-test-server-badge.is-online {
  border-color: rgba(74, 222, 128, 0.48);
  background: rgba(22, 163, 74, 0.16);
  color: #86efac;
  gap: 4px;
}

.u1-test-server-badge.is-online::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #4ade80;
  flex-shrink: 0;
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

.u1-result-rank-guest-hint {
  font-size: 10.5px;
  font-weight: 700;
  color: rgba(191, 219, 254, 0.88);
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  line-height: 1.35;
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
}

.u1-rank-cat-tabs[data-count='3'] {
  gap: 6px;
}

.u1-rank-cat-tabs[data-count='3'] .u1-rank-cat-btn {
  font-size: 12px;
  padding: 5px 6px;
}

.u1-rank-cat-btn {
  min-height: 34px;
  padding: 4px 2px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 800;
  line-height: 1.2;
  white-space: nowrap;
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

/* U1_55: Keep Result header & stat cards strictly above decorative sky confetti and clear of top-right 승/패 stamp */
.u1-result-screen .u1-result-hero {
  position: relative;
  z-index: 3;
}

.u1-result-screen .u1-scroll-body {
  position: relative;
  z-index: 3;
}

.u1-result-screen .u1-sticky-bottom {
  position: relative;
  z-index: 4;
}

.u1-result-screen .u1-result-tag {
  max-width: calc(100% - 96px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u1-result-screen .u1-result-head-flex {
  padding-right: 44px;
}

.u1-result-stamp {
  position: absolute;
  top: calc(10px + var(--safe-top, 0px));
  right: 14px;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display, var(--font-title, 'Yeon Sung', serif));
  font-size: 24px;
  font-weight: 900;
  line-height: 1;
  pointer-events: none;
  z-index: 2;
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

/* U1_55: Confine celebratory confetti strictly to upper sky backdrop BEHIND cards so it never obscures '+25%' or numbers */
.u1-fx-layer.u1-confetti-layer {
  inset: 0 0 auto 0;
  height: 158px;
  z-index: 1;
  opacity: 0.7;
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
    transform: translate3d(0, -14px, 0) rotate(0deg);
  }
  16% {
    opacity: 0.85;
  }
  80% {
    opacity: 0.65;
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--cf-x, 12px), 152px, 0) rotate(var(--cf-rot, 240deg));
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

/* QA-060(2) + QA-072: Mid-boss banner shares the same compact upper-1/3 slot with warm amber accent */
.u1-boss-intro-layer.is-midboss {
  align-items: flex-start;
  padding-top: calc(clamp(220px, 24.5vh, 232px) + var(--safe-top, 0px));
}

.u1-boss-intro-card.midboss {
  padding: 7px 10px;
  border-color: rgba(245, 180, 92, 0.56);
  background: linear-gradient(135deg, rgba(44, 24, 18, 0.92), rgba(14, 18, 34, 0.92));
}

.u1-boss-intro-card.midboss .u1-boss-intro-seal {
  color: #ffd480;
}

.u1-boss-intro-card.midboss .u1-boss-intro-dot {
  background: #f5b45c;
  box-shadow: 0 0 6px rgba(245, 180, 92, 0.75);
}

.u1-boss-intro-card.midboss .u1-boss-intro-portrait {
  width: 44px;
  height: 44px;
}

.u1-boss-intro-card.midboss .u1-boss-intro-name {
  font-size: clamp(15.5px, 4.2vw, 18px);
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
  line-height: 1.28;
  color: rgba(186, 198, 226, 0.78);
  white-space: normal;
  word-break: keep-all;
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

/* ============================================================================
   SECTION 33: U1_27 Mobile Vertical Alignment, CSS Grid Column Locking,
   Tabular Nums, Keep-All Wrapping & 110%–130% Font-Scale Resilience
   ============================================================================ */

/* Global mobile typography: keep-all prevents mid-word Korean breaks; anywhere prevents horizontal overflow */
.u1-root {
  word-break: keep-all;
  overflow-wrap: anywhere;
  text-size-adjust: 100%;
  -webkit-text-size-adjust: 100%;
}

.u1-root kbd,
.u1-root .u1-key-cap {
  white-space: nowrap;
  overflow-wrap: normal;
  word-break: normal;
}

.u1-root .u1-tabular-num,
.u1-root .u1-metric-v,
.u1-root .u1-upg-lv,
.u1-root .u1-upg-price,
.u1-root .u1-stat-bar-val,
.u1-root .u1-stat-pill-v,
.u1-root .u1-hud-clock-digits,
.u1-root .u1-float-stat,
.u1-root .u1-boss-hp-num,
.u1-root .u1-rank-badge,
.u1-root .u1-rank-score-val,
.u1-root .u1-rank-date,
.u1-root .u1-dmg-right {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}

/* Consistent icon + label baseline across buttons, pills, badges */
.u1-root .u1-btn,
.u1-root .u1-silver-chip,
.u1-root .u1-path-pill,
.u1-root .u1-title-ranking-btn,
.u1-root .u1-daily-pill-btn {
  display: inline-flex;
  align-items: center;
  line-height: 1.2;
  vertical-align: middle;
}

.u1-topbar-sub {
  font-size: clamp(10.5px, 2.9vw, 12px);
  line-height: 1.3;
  word-break: keep-all;
}

/* 1) Title Screen (360x640 safe top bar — zero wrap/overlap with logo!) */
.u1-title-top-actions {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  column-gap: 6px;
}

.u1-title-ver-corner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  min-width: 0;
  max-width: 100%;
  padding: 6px 8px;
  border-radius: 14px;
  overflow: hidden;
}

.u1-title-ver-line {
  display: inline-flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 4px;
  white-space: nowrap;
}

.u1-title-build-label {
  white-space: nowrap;
  font-size: 9.5px;
  line-height: 1.15;
  color: rgba(215, 224, 245, 0.7);
  padding-left: 1px;
}

.u1-title-nick-pill {
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: clamp(10.5px, 2.9vw, 12px);
}

.u1-title-top-right-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
}

.u1-title-top-right-btns {
  display: inline-flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 5px;
}

.u1-title-ranking-btn,
.u1-daily-pill-btn {
  white-space: nowrap;
  flex-shrink: 0;
  min-height: 32px;
  padding: 0 9px;
  gap: 4px;
  font-size: clamp(10.5px, 2.9vw, 12px);
}

.u1-title-hero {
  margin-top: clamp(14px, 4vh, 32px);
}

.u1-title-tagline {
  font-size: clamp(12px, 3.3vw, 14px);
  padding: 0 10px;
  word-break: keep-all;
}

/* 2) Ranking Modal — Strict 4-Column CSS Grid (Rank | Avatar | Name+Sect / Meta | Score+Date) */
.u1-rank-row {
  display: grid;
  grid-template-columns: 26px 32px minmax(0, 1fr) minmax(56px, auto);
  align-items: center;
  column-gap: 6px;
  padding: 9px 9px;
}

.u1-rank-main {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.u1-rank-top-line {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: 6px;
  min-width: 0;
}

.u1-rank-name-line {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
}

.u1-rank-nick {
  min-width: 0;
  flex: 0 1 auto;
  font-size: clamp(12px, 3.3vw, 13.5px);
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-rank-sect {
  flex-shrink: 0;
  min-width: 3.2em;
  text-align: right;
  font-size: clamp(10.5px, 2.8vw, 11.5px);
  white-space: nowrap;
  color: rgba(214, 224, 245, 0.78);
}

.u1-rank-bottom-line {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: 6px;
  min-width: 0;
}

.u1-rank-meta-line {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
  white-space: nowrap;
}

.u1-rank-tag {
  font-size: 9.5px;
  padding: 1px 5px;
  line-height: 1.3;
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-rank-score-sub {
  min-width: 0;
  font-size: clamp(10px, 2.7vw, 11px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: rgba(196, 208, 232, 0.76);
}

.u1-rank-right-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 2px;
  text-align: right;
  flex-shrink: 0;
}

.u1-rank-score-val {
  font-size: clamp(13.5px, 3.7vw, 15.5px);
  font-weight: 900;
  line-height: 1.15;
  white-space: nowrap;
}

.u1-rank-date {
  font-size: 10px;
  line-height: 1.15;
  color: rgba(186, 198, 224, 0.65);
  white-space: nowrap;
}

.u1-rank-my-chip {
  flex-shrink: 0;
  font-size: 9px;
  padding: 1px 5px;
  white-space: nowrap;
}

.u1-rank-filter-strip {
  overflow-x: auto;
  max-width: 100%;
}

/* 3) Training Screen — Locked 3-Row Grid Cards so left/right progress bars & costs align identically */
.u1-training-grid {
  align-items: stretch;
}

.u1-upg-card {
  display: grid;
  grid-template-rows: auto 5px auto;
  align-content: space-between;
  row-gap: 8px;
  min-height: 112px;
}

.u1-upg-top {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  column-gap: 8px;
  align-items: start;
}

.u1-upg-name {
  font-size: clamp(11.5px, 3.1vw, 13.5px);
  letter-spacing: -0.02em;
  line-height: 1.22;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-upg-desc {
  margin-top: 2px;
  font-size: clamp(10.5px, 2.9vw, 11.5px);
  line-height: 1.32;
  min-height: 2.64em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: keep-all;
}

.u1-upg-foot {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: 6px;
  min-height: 36px;
}

.u1-upg-lv {
  font-size: clamp(11px, 3vw, 12px);
  white-space: nowrap;
}

.u1-upg-price-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  min-height: 34px;
  gap: 2px;
}

.u1-upg-price {
  white-space: nowrap;
  text-align: right;
  font-size: clamp(11px, 3vw, 12.5px);
}

.u1-upg-buy-tag,
.u1-upg-deficit {
  white-space: nowrap;
  text-align: right;
  font-size: clamp(9.5px, 2.6vw, 10.5px);
  line-height: 1.15;
}

/* 4) Level-Up 3 Cards — Strict Horizontal Band Alignment across all 3 cards */
.u1-lu-cards-row {
  align-items: stretch;
}

.u1-lu-vcard {
  display: grid;
  grid-template-rows: 22px 18px 48px minmax(30px, auto) 12px 54px minmax(48px, 1fr) 22px;
  justify-items: center;
  align-items: center;
  row-gap: 4px;
  padding: 6px 6px 8px;
}

.u1-lu-sect-band {
  width: calc(100% + 12px);
  margin: -6px -6px 0;
  height: 22px;
  padding: 0 5px;
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 3px;
  border-radius: 14px 14px 0 0;
}

.u1-lu-sect-band.spacer {
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  grid-template-columns: auto minmax(0, 1fr);
}

.u1-lu-sect-spacer-label {
  font-size: 9.5px;
  font-weight: 700;
  color: rgba(196, 206, 228, 0.56);
  text-align: center;
  padding-right: 14px;
  white-space: nowrap;
}

.u1-lu-keycap-inline {
  position: static;
  width: 16px;
  height: 16px;
  min-width: 16px;
  font-size: 9.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  flex-shrink: 0;
}

.u1-lu-sect-owner {
  font-size: clamp(9.5px, 2.6vw, 11px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-lu-grade-tag {
  margin: 0;
  font-size: clamp(9.5px, 2.6vw, 10.5px);
  white-space: nowrap;
  line-height: 1.2;
}

.u1-lu-name {
  font-size: clamp(11.5px, 3.2vw, 13.5px);
  line-height: 1.2;
  text-align: center;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: keep-all;
}

.u1-lu-dots-slot {
  height: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.u1-lu-power-slot {
  width: 100%;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.u1-lu-power-box {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 4px 5px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
}

.u1-lu-pwr-total {
  font-size: clamp(11.5px, 3.1vw, 13px);
  line-height: 1.15;
  white-space: nowrap;
}

.u1-lu-pwr-detail {
  font-size: clamp(8.5px, 2.3vw, 9.5px);
  line-height: 1.22;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: keep-all;
}

.u1-lu-desc {
  align-self: start;
  width: 100%;
  font-size: clamp(10px, 2.75vw, 11.5px);
  line-height: 1.32;
  word-break: keep-all;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.u1-lu-foot-slot {
  width: 100%;
  min-height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 5) Pause Modal — Single-Line Title + Full Weapon Names + Uniform Chip Grid */
.u1-pause-sheet-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 6px;
}

.u1-pause-sheet-head .u1-sheet-title {
  font-size: clamp(18px, 4.9vw, 23px);
  line-height: 1.15;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-pause-sheet-head .u1-sheet-sub {
  font-size: clamp(10px, 2.7vw, 11.5px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-variant-numeric: tabular-nums;
}

.u1-pause-sheet-head .u1-pause-head-right {
  gap: 4px;
  flex-shrink: 0;
}

.u1-equip-pwr-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  margin-top: 2px;
}

.u1-equip-grid {
  align-items: stretch;
}

.u1-equip-chip {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  align-items: start;
  column-gap: 8px;
  min-height: 56px;
}

.u1-equip-chip.weapon-chip {
  min-height: 70px;
}

.u1-equip-chip.empty {
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  min-height: 46px;
}

.u1-equip-body {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.u1-equip-sub-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 4px;
}

.u1-equip-name {
  font-size: clamp(12px, 3.3vw, 13.5px);
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-equip-meta {
  font-size: clamp(10px, 2.7vw, 11px);
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Controls table strict grid */
.u1-ctrl-main-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 8px;
}

.u1-ctrl-tech-row {
  display: grid;
  grid-template-columns: minmax(86px, auto) minmax(0, 1fr);
  align-items: baseline;
  column-gap: 8px;
}

/* 6) Settings Modal — Strict Label <-> Control Grid */
.u1-setting-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 10px;
}

.u1-setting-row.stacked,
.u1-setting-row.u1-audio-card,
.u1-setting-row:has(.u1-mini-seg),
.u1-setting-row:has(.u1-audio-card-head),
.u1-setting-row:has(.u1-rim-swatch-row),
.u1-setting-row:has(.u1-nick-input-row) {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
}

.u1-audio-card-head {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 10px;
}

.u1-audio-slider-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
}

.u1-audio-slider-row input[type='range'] {
  width: 100%;
}

/* 7) Achievements & Records — Locked Right Progress/Reward Column */
.u1-ach-head-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 10px;
}

.u1-ach-copy {
  min-width: 0;
}

.u1-ach-right {
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
}

.u1-ach-prog-pill {
  min-width: 58px;
  justify-content: center;
  text-align: center;
  white-space: nowrap;
}

.u1-claim-btn {
  min-width: 84px;
  justify-content: center;
  white-space: nowrap;
}

/* 8) Character Select — Locked Stat Table Grid */
.u1-stat-bar-row {
  display: grid;
  grid-template-columns: 3.6em minmax(0, 1fr) 2.4em;
  align-items: center;
  column-gap: 8px;
}

.u1-stat-bar-val {
  text-align: right;
  white-space: nowrap;
}

/* 9) Companion / Solo Select — Zero '독/행' vertical split + Zero solo tile overflow */
.u1-comp-link-mark,
.u1-comp-detail-title,
.u1-comp-tile-sect {
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-comp-link-mark {
  width: auto;
  min-width: 44px;
  padding: 0 10px;
  border-radius: 999px;
}

.u1-comp-detail-head {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: baseline;
  column-gap: 8px;
}

.u1-comp-strip {
  align-items: stretch;
}

.u1-comp-tile {
  display: grid;
  grid-template-rows: 42px auto minmax(26px, auto) auto;
  justify-items: center;
  align-items: center;
  row-gap: 4px;
  padding: 9px 5px;
  min-width: 0;
  overflow: hidden;
}

.u1-comp-tile-solo-stats,
.u1-comp-tile-skill {
  max-width: 100%;
  font-size: clamp(9.5px, 2.5vw, 10.5px);
  line-height: 1.25;
  text-align: center;
  white-space: normal;
  word-break: keep-all;
}

.u1-comp-tile-joint {
  max-width: 100%;
  font-size: clamp(9px, 2.4vw, 10px);
  padding: 2px 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 10) Stage Select — Strict 3-Column Boss Timeline Grid (Time | Role | Name) */
.u1-path-schedule {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 3px;
  padding: 6px 8px;
}

.u1-sched-row {
  display: grid;
  grid-template-columns: 3.1em 3.2em minmax(0, 1fr);
  align-items: baseline;
  column-gap: 6px;
  font-size: clamp(10px, 2.75vw, 11px);
  line-height: 1.3;
}

.u1-sched-time {
  font-style: normal;
  font-weight: 800;
  text-align: right;
  color: #f5c66c;
  white-space: nowrap;
}

.u1-sched-row.boss .u1-sched-time,
.u1-sched-row.boss .u1-sched-role {
  color: #ff9c92;
}

.u1-sched-role {
  font-weight: 700;
  color: rgba(214, 224, 246, 0.8);
  white-space: nowrap;
}

.u1-sched-name {
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #f3f6ff;
  font-weight: 600;
}

/* 11) HUD — Right-Aligned Tabular Counters & Zero-Clip Opening Controls Hint */
.u1-hud-right-col {
  display: grid;
  grid-template-columns: auto;
  justify-items: end;
  row-gap: 3px;
}

.u1-float-stat {
  display: grid;
  grid-template-columns: 16px minmax(4.2em, auto);
  align-items: center;
  justify-items: end;
  column-gap: 5px;
  white-space: nowrap;
}

.u1-opening-ctrl-bar {
  max-width: calc(100% - 16px);
  padding: 4px 8px;
  font-size: clamp(8.5px, 2.35vw, 10.5px);
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
}

/* 12) Result Screen — Grid-Locked Damage Table, Next-Goal Rows & 130% Font Scaling */
.u1-result-rank-values {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 5px;
  row-gap: 2px;
}

.u1-nowrap-seg {
  white-space: nowrap;
}

.u1-seg-dot {
  opacity: 0.55;
}

.u1-result-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  align-items: stretch;
}

.u1-metric-card {
  display: grid;
  grid-template-rows: auto 1fr;
  align-content: space-between;
  min-width: 0;
}

.u1-metric-v {
  font-size: clamp(18px, 5vw, 23px);
  line-height: 1.15;
  white-space: nowrap;
}

.u1-dmg-row {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr) minmax(82px, auto);
  align-items: center;
  column-gap: 9px;
}

.u1-dmg-right {
  text-align: right;
  white-space: nowrap;
}

.u1-next-row {
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr);
  align-items: center;
  column-gap: 8px;
}

.u1-next-badge {
  justify-content: center;
  text-align: center;
  white-space: nowrap;
}

.u1-next-text {
  min-width: 0;
  word-break: keep-all;
  line-height: 1.35;
}

/* Safe-area & short viewport bottom footer safety (640px height + 130% font zoom) */
.u1-sticky-bottom,
.u1-sheet-foot,
.u1-char-cta-bar {
  padding-bottom: max(12px, calc(8px + var(--safe-bottom)));
}

.u1-scroll-body,
.u1-sheet-body {
  padding-bottom: max(18px, calc(12px + var(--safe-bottom)));
}

/* ============================================================================
   SECTION 34: U1_31 Coupon Input, Reward Card & 3-Column History Grid
   ============================================================================ */
.u1-sheet-backdrop {
  padding-bottom: var(--u1-kb-pad, 0px);
}

.u1-coupon-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-coupon-input-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 8px;
}

.u1-coupon-input {
  width: 100%;
  min-width: 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 800;
  font-size: clamp(12.5px, 3.4vw, 14px);
}

.u1-coupon-submit-btn {
  min-width: 68px;
  white-space: nowrap;
}

.u1-coupon-reward-card {
  padding: 10px 12px;
  border-radius: 14px;
  background: linear-gradient(155deg, rgba(245, 198, 108, 0.16) 0%, rgba(60, 212, 168, 0.12) 100%);
  border: 1px solid rgba(245, 198, 108, 0.45);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-coupon-reward-head {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 800;
  color: #ffe399;
}

.u1-coupon-reward-items {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.u1-coupon-reward-pill {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 8px;
  padding: 6px 9px;
  border-radius: 10px;
  background: rgba(10, 14, 26, 0.55);
}

.u1-coupon-reward-ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #f5c66c;
}

.u1-coupon-reward-k {
  font-size: 12px;
  font-weight: 700;
  color: #f3f6ff;
}

.u1-coupon-reward-v {
  font-size: 14px;
  font-weight: 900;
  color: #ffe28c;
  text-align: right;
  white-space: nowrap;
}

.u1-coupon-history-wrap {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-top: 2px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-coupon-history-head {
  font-size: 11px;
  font-weight: 800;
  color: rgba(206, 216, 240, 0.72);
}

.u1-coupon-history-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.u1-coupon-history-row {
  display: grid;
  grid-template-columns: 76px 42px minmax(0, 1fr);
  align-items: center;
  column-gap: 8px;
  padding: 5px 8px;
  border-radius: 9px;
  background: rgba(8, 12, 24, 0.48);
  font-size: 11px;
}

.u1-coupon-hist-code {
  font-family: inherit;
  font-weight: 800;
  color: #e4eafc;
  white-space: nowrap;
}

.u1-coupon-hist-date {
  color: rgba(186, 198, 224, 0.68);
  text-align: center;
  white-space: nowrap;
}

.u1-coupon-hist-reward {
  min-width: 0;
  text-align: right;
  font-weight: 700;
  color: #9bfce2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-coupon-history-empty {
  font-size: 11px;
  color: rgba(186, 198, 224, 0.52);
  padding-top: 4px;
}

/* ============================================================================
   SECTION 35: U1_28 Own-Sect 150% Power Badges, (?) Shortcut & TOC Help Guide
   ============================================================================ */
.u1-quick-help-pill {
  height: 32px;
  padding: 0 9px;
  border-radius: 999px;
  background: rgba(16, 22, 38, 0.78);
  border: 1px solid rgba(245, 198, 108, 0.36);
  color: #ffe6a8;
  font-size: 11px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  cursor: pointer;
}

.u1-help-q-dot {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: rgba(245, 198, 108, 0.24);
  color: #ffe28f;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 900;
}

.u1-kit-pwr-tag {
  font-style: normal;
  padding: 1px 4px;
  border-radius: 5px;
  background: rgba(245, 198, 108, 0.22);
  color: #ffe399;
  font-size: 9.5px;
  font-weight: 900;
}

.u1-char-sect-bonus-line {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 8px;
}

.u1-pwr-qbtn {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid rgba(245, 198, 108, 0.56);
  background: rgba(245, 198, 108, 0.16);
  color: #ffe399;
  font-size: 11px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  flex-shrink: 0;
  cursor: pointer;
}

.u1-pwr-qbtn.mini {
  width: 16px;
  height: 16px;
  font-size: 9.5px;
}

.u1-lu-pwr-head,
.u1-equip-pwr-head {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.u1-equip-chip.own-sect {
  border: 1px solid rgba(245, 198, 108, 0.36);
  background: linear-gradient(155deg, rgba(245, 198, 108, 0.08) 0%, rgba(255, 255, 255, 0.03) 100%);
}

.u1-equip-pwr-total.own {
  background: rgba(245, 198, 108, 0.24);
  color: #ffeaad;
}

.u1-pause-foot-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.u1-pause-foot-3 .u1-btn {
  padding: 0 8px;
  font-size: clamp(11.5px, 3.1vw, 13px);
  white-space: nowrap;
}

/* TOC Bar inside HelpModal */
.u1-help-toc-bar {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  gap: 6px;
  padding: 2px 16px 10px;
  scrollbar-width: none;
}

.u1-help-toc-bar::-webkit-scrollbar {
  display: none;
}

.u1-help-toc-btn {
  flex-shrink: 0;
  white-space: nowrap;
}

.u1-help-step-head {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  align-items: center;
  column-gap: 7px;
  margin-bottom: 4px;
}

.u1-help-step-num {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(245, 198, 108, 0.22);
  border: 1px solid rgba(245, 198, 108, 0.45);
  color: #ffe399;
  font-size: 11px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.u1-help-card.own-highlight {
  border: 1px solid rgba(245, 198, 108, 0.42);
  background: linear-gradient(160deg, rgba(245, 198, 108, 0.1) 0%, rgba(20, 26, 46, 0.8) 100%);
}

/* Side-by-side Example Cards (화산 매화검 150% vs 화산 나한봉 100%) */
.u1-help-compare-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-top: 8px;
}

.u1-help-ex-card {
  display: grid;
  grid-template-rows: auto 34px auto auto auto;
  justify-items: center;
  align-items: center;
  row-gap: 3px;
  padding: 9px 7px;
  border-radius: 13px;
  background: rgba(10, 14, 26, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  text-align: center;
}

.u1-help-ex-card.own {
  border-color: rgba(245, 198, 108, 0.65);
  background: linear-gradient(165deg, rgba(245, 198, 108, 0.18) 0%, rgba(12, 16, 30, 0.84) 100%);
  box-shadow: 0 0 14px rgba(245, 198, 108, 0.16);
}

.u1-help-ex-tag {
  font-size: 9.5px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: rgba(218, 226, 246, 0.85);
}

.u1-help-ex-tag.own {
  background: rgba(245, 198, 108, 0.28);
  color: #ffebae;
}

.u1-help-ex-name {
  font-size: 11.5px;
  font-weight: 800;
  color: #f6f8ff;
}

.u1-help-ex-pct {
  font-size: 14px;
  font-weight: 900;
  color: #ffffff;
}

.u1-help-ex-card.own .u1-help-ex-pct {
  color: #ffe38f;
}

.u1-help-ex-sub {
  font-size: 10px;
  color: rgba(196, 208, 232, 0.8);
}

/* Additive Power Bar Diagram (150% + 40% + 10% = 200%) */
.u1-help-stack-diagram {
  margin-top: 8px;
  padding: 9px 10px;
  border-radius: 12px;
  background: rgba(8, 12, 24, 0.74);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-help-stack-eq {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 11px;
  color: #e4eafc;
}

.u1-help-stack-eq em {
  font-style: normal;
  opacity: 0.6;
}

.u1-help-stack-eq strong {
  color: #ffe28c;
  font-size: 12.5px;
}

.u1-help-stack-bar {
  display: flex;
  width: 100%;
  height: 20px;
  border-radius: 999px;
  overflow: hidden;
  font-size: 9.5px;
  font-weight: 900;
  color: #101420;
}

.u1-help-stack-bar > span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

.u1-help-stack-bar .seg-own {
  background: linear-gradient(90deg, #e7a544 0%, #ffe38f 100%);
}

.u1-help-stack-bar .seg-train {
  background: #58b8ff;
}

.u1-help-stack-bar .seg-res {
  background: #47e0b6;
  min-width: 28px;
}

.u1-help-stack-note {
  font-size: 10.5px;
  color: rgba(196, 208, 234, 0.78);
  text-align: center;
}

/* Mini Diagrams for Controls / Bosses / Training / Refresh */
.u1-help-diagram-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  margin-bottom: 8px;
}

.u1-help-diagram-strip.cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 8px;
}

.u1-help-mini-pill {
  padding: 7px 5px;
  border-radius: 11px;
  background: rgba(10, 14, 26, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-align: center;
}

.u1-help-mini-pill strong {
  font-size: 11px;
  color: #ffe399;
}

.u1-help-mini-pill span {
  font-size: 9.5px;
  color: rgba(214, 224, 246, 0.8);
}

.u1-help-timeline-grid {
  margin: 8px 0;
  display: grid;
  row-gap: 4px;
  padding: 8px 9px;
  border-radius: 11px;
  background: rgba(8, 12, 24, 0.66);
}

.u1-help-tl-row {
  display: grid;
  grid-template-columns: 3.6em 5.2em minmax(0, 1fr);
  align-items: baseline;
  column-gap: 6px;
  font-size: 11px;
}

.u1-help-tl-row em {
  font-style: normal;
  font-weight: 900;
  text-align: right;
  color: #f5c66c;
}

.u1-help-tl-row.boss em,
.u1-help-tl-row.boss span {
  color: #ff9c92;
}

.u1-help-tl-row strong {
  font-weight: 700;
  color: #f2f5ff;
}

.u1-help-orb-preview {
  margin: 8px 0;
  padding: 8px 10px;
  border-radius: 12px;
  background: rgba(8, 12, 24, 0.65);
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}

.u1-help-orb-caption {
  font-size: 11px;
  font-weight: 700;
  color: #ffe399;
}

/* ============================================================================
   SECTION 36: U1_32 Google Sign-In Busy State, Privacy Notice & Linked Badge
   ============================================================================ */
.u1-google-signin-btn.is-busy {
  opacity: 0.72;
  cursor: wait;
}

.u1-login-privacy-link {
  margin-top: 8px;
  background: transparent;
  border: none;
  color: rgba(196, 208, 232, 0.72);
  font-size: 11px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
  padding: 4px 8px;
}

.u1-privacy-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0 14px;
  text-align: left;
}

.u1-privacy-item {
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(10, 14, 26, 0.68);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-privacy-item strong {
  display: block;
  font-size: 12px;
  font-weight: 800;
  color: #ffe399;
  margin-bottom: 3px;
}

.u1-privacy-item p {
  font-size: 11.5px;
  line-height: 1.45;
  color: rgba(232, 238, 252, 0.88);
  margin: 0;
}

.u1-google-linked-pill {
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(60, 212, 168, 0.2);
  border: 1px solid rgba(60, 212, 168, 0.45);
  color: #9bfce2;
  font-size: 10px;
  font-weight: 800;
  white-space: nowrap;
}

.u1-rank-guest-hint {
  margin-bottom: 8px;
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(245, 198, 108, 0.1);
  border: 1px solid rgba(245, 198, 108, 0.25);
  color: rgba(245, 224, 178, 0.88);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1.35;
}

.u1-rank-skel-row {
  display: grid;
  grid-template-columns: 26px 32px minmax(0, 1fr) 56px;
  align-items: center;
  column-gap: 8px;
  padding: 10px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  margin-bottom: 6px;
}

.u1-skel-dot,
.u1-skel-avatar,
.u1-skel-line,
.u1-skel-score {
  display: block;
  border-radius: 8px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.05) 25%, rgba(255, 255, 255, 0.12) 50%, rgba(255, 255, 255, 0.05) 75%);
  background-size: 200% 100%;
  animation: u1SkelShimmer 1.2s ease-in-out infinite;
}

.u1-skel-dot { width: 22px; height: 22px; border-radius: 50%; }
.u1-skel-avatar { width: 32px; height: 32px; border-radius: 50%; }
.u1-skel-lines { display: flex; flex-direction: column; gap: 5px; }
.u1-skel-line { height: 10px; }
.u1-skel-line.w70 { width: 70%; }
.u1-skel-line.w45 { width: 45%; }
.u1-skel-score { height: 14px; width: 48px; justify-self: end; }

@keyframes u1SkelShimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ============================================================================
   SECTION 37: U1_33 Character Stat Bar Motion Graphics & Training Bar Motion
   ============================================================================ */
.u1-stat-bar-row {
  grid-template-columns: 3.6em minmax(0, 1fr) 3.4em;
}

.u1-stat-bar-track {
  overflow: visible;
  position: relative;
}

.u1-stat-bar-fill.u1-bar-glow {
  position: relative;
  transition: width 500ms cubic-bezier(0.34, 1.38, 0.64, 1);
  will-change: width;
}

.u1-stat-bars.reduced .u1-stat-bar-fill.u1-bar-glow {
  transition: width 150ms ease-out;
}

.u1-stat-bar-fill.u1-bar-glow::after {
  content: '';
  position: absolute;
  top: 50%;
  right: -2px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  transform: translateY(-50%);
  background: #ffffff;
  box-shadow: 0 0 9px 2px var(--sect-color, #e58aa5);
  pointer-events: none;
}

.u1-stat-bar-val-wrap {
  display: inline-grid;
  grid-template-columns: minmax(2ch, auto) 11px;
  align-items: center;
  justify-items: end;
  column-gap: 3px;
}

.u1-stat-delta {
  font-size: 9px;
  font-weight: 900;
  line-height: 1;
  animation: u1StatDeltaPop 800ms ease forwards;
}

.u1-stat-delta.up {
  color: #4be8b0;
}

.u1-stat-delta.down {
  color: #ff7c76;
}

.u1-stat-delta.empty {
  animation: none;
  opacity: 0;
}

@keyframes u1StatDeltaPop {
  0% { opacity: 0; transform: translateY(3px) scale(0.75); }
  18% { opacity: 1; transform: translateY(0) scale(1.1); }
  75% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-2px) scale(0.9); }
}

/* Training stage bars smooth spring pop on purchase/open */
.u1-upg-seg.filled {
  transition: transform 320ms cubic-bezier(0.34, 1.45, 0.64, 1), background-color 240ms ease;
}

.u1-upg-just-bought .u1-upg-seg.filled {
  animation: u1UpgSegPop 420ms cubic-bezier(0.34, 1.5, 0.64, 1) both;
}

@keyframes u1UpgSegPop {
  0% { transform: scaleX(0.35); opacity: 0.4; }
  100% { transform: scaleX(1); opacity: 1; }
}

/* ============================================================================
   SECTION 38: U1_29 Martial Arts Codex Manual & U1_30 Solo/Companion Rework
   ============================================================================ */
.u1-quick-help-pill.manual {
  border-color: rgba(114, 212, 255, 0.42);
  color: #cbeeff;
}

.u1-char-pill-row {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-wrap: nowrap;
}

.u1-char-manual-btn {
  border-color: rgba(245, 198, 108, 0.48);
  color: #ffe6a6;
}

.u1-pause-foot-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
}

.u1-pause-foot-4 .u1-btn {
  padding: 0 5px;
  font-size: clamp(10.5px, 2.8vw, 12px);
  white-space: nowrap;
}

.u1-help-mode-seg {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0 16px 10px;
}

@media (min-width: 760px) {
  .u1-help-sheet.is-manual {
    max-width: 760px;
    width: min(92vw, 760px);
    max-height: 86dvh;
    border-radius: 22px;
    margin: auto;
  }

  .u1-manual-sects-layout {
    display: grid;
    grid-template-columns: 146px minmax(0, 1fr);
    column-gap: 12px;
    align-items: start;
  }

  .u1-manual-sect-rail {
    flex-direction: column;
    overflow-x: visible;
    overflow-y: auto;
    max-height: 56dvh;
  }

  .u1-manual-sect-btn {
    width: 100%;
    justify-content: flex-start;
  }
}

.u1-manual-top-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 8px;
  margin-bottom: 10px;
}

.u1-manual-sub-tabs {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  gap: 5px;
  scrollbar-width: none;
}

.u1-manual-sub-tabs::-webkit-scrollbar {
  display: none;
}

.u1-manual-reveal-toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 700;
  color: rgba(214, 224, 246, 0.85);
  white-space: nowrap;
  cursor: pointer;
}

.u1-manual-sect-rail {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  gap: 6px;
  padding-bottom: 8px;
  scrollbar-width: none;
}

.u1-manual-sect-rail::-webkit-scrollbar {
  display: none;
}

.u1-manual-sect-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px 5px 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #e2e8f8;
  font-size: 11.5px;
  font-weight: 800;
  white-space: nowrap;
  cursor: pointer;
}

.u1-manual-sect-btn.active {
  border-color: var(--sect-c, #f5c66c);
  background: rgba(255, 255, 255, 0.13);
  color: #ffffff;
  box-shadow: 0 0 12px rgba(245, 198, 108, 0.22);
}

.u1-manual-sect-btn.locked {
  opacity: 0.62;
}

.u1-manual-sect-av {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.u1-manual-sect-hero {
  padding: 12px;
  border-radius: 16px;
  background: rgba(14, 20, 36, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 10px;
}

.u1-manual-hero-top {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  column-gap: 10px;
  align-items: center;
}

.u1-manual-hero-av {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
}

.u1-manual-hero-title {
  font-size: 15px;
  font-weight: 900;
  color: #ffffff;
}

.u1-manual-hero-summary {
  margin: 3px 0 0;
  font-size: 11.5px;
  line-height: 1.4;
  color: rgba(218, 226, 246, 0.82);
}

.u1-manual-traits {
  margin: 8px 0;
  padding: 0 0 0 16px;
  font-size: 11px;
  line-height: 1.45;
  color: rgba(226, 234, 250, 0.85);
}

.u1-manual-char-stats {
  display: grid;
  row-gap: 5px;
  margin-top: 8px;
}

.u1-manual-cbar-row {
  display: grid;
  grid-template-columns: 3.6em minmax(0, 1fr) 4.4em;
  align-items: center;
  column-gap: 8px;
  font-size: 11px;
}

.u1-manual-cbar-row strong {
  text-align: right;
  color: #ffe399;
  white-space: nowrap;
}

.u1-manual-skill-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-manual-skill-card {
  padding: 11px;
  border-radius: 14px;
  background: rgba(16, 22, 40, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-manual-skill-card.is-equipped {
  border-color: rgba(60, 212, 168, 0.65);
  box-shadow: 0 0 14px rgba(60, 212, 168, 0.2);
}

.u1-manual-skill-head {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr);
  column-gap: 10px;
  align-items: center;
}

.u1-manual-skill-name-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.u1-manual-kind-badge {
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(245, 198, 108, 0.2);
  color: #ffe399;
  font-size: 9.5px;
  font-weight: 800;
  white-space: nowrap;
}

.u1-manual-kind-badge.pacheon {
  background: rgba(224, 71, 66, 0.24);
  color: #ffb8b0;
}

.u1-manual-eq-pill {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(60, 212, 168, 0.24);
  color: #9bfce2;
  font-size: 9.5px;
  font-weight: 900;
}

.u1-manual-skill-name {
  font-size: 13.5px;
  font-weight: 900;
  color: #ffffff;
}

.u1-manual-power-line {
  font-size: 10px;
  font-weight: 700;
  color: #f5c66c;
}

.u1-manual-flavor {
  margin: 0;
  font-size: 11.5px;
  font-style: italic;
  color: rgba(235, 240, 255, 0.9);
  line-height: 1.4;
}

.u1-manual-desc {
  margin: 0;
  font-size: 11px;
  color: rgba(196, 208, 234, 0.8);
  line-height: 1.4;
}

.u1-manual-combo-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.u1-manual-combo-cell {
  padding: 6px 5px;
  border-radius: 10px;
  background: rgba(8, 12, 24, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
}

.u1-manual-combo-step {
  font-size: 9.5px;
  font-weight: 800;
  color: rgba(206, 216, 240, 0.72);
}

.u1-manual-combo-frame {
  width: 34px;
  height: 22px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.05);
  position: relative;
  overflow: hidden;
}

.u1-combo-slash {
  position: absolute;
  inset: 4px;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, var(--sect-c, #f5c66c));
  opacity: 0.9;
}

.u1-combo-slash.s1 { transform: rotate(-22deg); }
.u1-combo-slash.s2 { transform: rotate(22deg); }
.u1-combo-slash.s3 { inset: 2px; border: 2px solid var(--sect-c, #f5c66c); background: radial-gradient(circle, var(--sect-c, #f5c66c), transparent 72%); }

.u1-manual-combo-name {
  font-size: 10.5px;
  color: #f6f8ff;
}

.u1-manual-stat-tbl {
  margin-top: 2px;
  border-radius: 10px;
  background: rgba(8, 12, 24, 0.6);
  padding: 6px 9px;
  display: grid;
  row-gap: 3px;
  font-size: 10.5px;
}

.u1-manual-stat-hdr,
.u1-manual-stat-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 54px 58px;
  align-items: center;
  column-gap: 6px;
}

.u1-manual-stat-hdr {
  color: rgba(186, 198, 226, 0.65);
  font-weight: 700;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding-bottom: 3px;
}

.u1-manual-stat-hdr > :not(:first-child),
.u1-manual-stat-row > :not(:first-child) {
  text-align: right;
}

.u1-manual-stat-row strong {
  color: #ffe399;
}

.u1-manual-sect-crest-ico {
  border-radius: 10px;
  background: radial-gradient(circle at 35% 30%, var(--crest-color, #f5c66c), rgba(14, 18, 32, 0.95));
  border: 1.5px solid var(--crest-color, #f5c66c);
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-manual-evo-formula {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  padding: 7px 9px;
  border-radius: 10px;
  background: rgba(8, 12, 24, 0.62);
  font-size: 11px;
}

.u1-evo-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #edf2ff;
}

.u1-evo-chip.res {
  color: #ffe399;
}

.u1-manual-shared-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
  margin-bottom: 10px;
}

.u1-manual-shared-card {
  padding: 8px;
  border-radius: 12px;
  background: rgba(16, 22, 40, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-manual-shared-card.unseen {
  opacity: 0.56;
}

.u1-manual-shared-head {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr);
  column-gap: 7px;
  align-items: start;
}

.u1-manual-evo-table {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.u1-manual-evo-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 12px minmax(0, 1fr) 14px minmax(0, 1.15fr);
  align-items: center;
  column-gap: 4px;
  padding: 6px 8px;
  border-radius: 10px;
  background: rgba(14, 20, 36, 0.72);
  font-size: 10.5px;
}

.u1-manual-evo-row.unseen {
  opacity: 0.62;
}

.u1-manual-evo-cell {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

.u1-manual-evo-cell span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u1-manual-evo-op {
  font-style: normal;
  text-align: center;
  opacity: 0.6;
}

.u1-manual-ch-block {
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.u1-manual-ch-head {
  font-size: 12px;
  font-weight: 900;
  color: #ffe399;
}

.u1-manual-boss-card {
  padding: 8px 10px;
  border-radius: 12px;
  background: rgba(16, 22, 40, 0.74);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-manual-boss-card.is-boss {
  border-color: rgba(224, 71, 66, 0.42);
}

.u1-manual-boss-card.unseen {
  opacity: 0.6;
}

.u1-manual-boss-head {
  display: grid;
  grid-template-columns: 3.1em 3.2em minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: 6px;
  font-size: 11.5px;
}

.u1-manual-boss-role {
  font-weight: 800;
  color: rgba(214, 224, 246, 0.8);
}

.u1-manual-boss-hp {
  font-size: 10px;
  color: rgba(196, 208, 232, 0.74);
}

.u1-manual-pat-list {
  margin-top: 6px;
  display: grid;
  row-gap: 4px;
}

.u1-manual-pat-row {
  display: grid;
  grid-template-columns: minmax(76px, auto) minmax(0, 1fr);
  column-gap: 8px;
  font-size: 10.5px;
  line-height: 1.35;
}

.u1-manual-pat-row strong {
  color: #ffb8b0;
  white-space: nowrap;
}

.u1-manual-pat-locked {
  margin-top: 4px;
  font-size: 10.5px;
  color: rgba(186, 198, 224, 0.6);
}

.u1-manual-locked-pane {
  padding: 28px 16px;
  border-radius: 16px;
  background: rgba(12, 16, 30, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}

.u1-manual-locked-portrait {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  overflow: hidden;
}

/* U1_30 Companion/Solo 4-Icon Preview & Level-Up Companion Portrait Badge */
.u1-comp-rule-pill {
  padding: 6px 10px;
  border-radius: 10px;
  font-size: 11.5px;
  font-weight: 800;
  text-align: center;
  margin-bottom: 8px;
}

.u1-comp-rule-pill.solo {
  background: rgba(245, 198, 108, 0.16);
  border: 1px solid rgba(245, 198, 108, 0.48);
  color: #ffe6a6;
}

.u1-comp-rule-pill.ally {
  background: rgba(114, 212, 255, 0.14);
  border: 1px solid rgba(114, 212, 255, 0.4);
  color: #d0f0ff;
}

.u1-comp-preview-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  margin-bottom: 8px;
}

.u1-comp-prev-chip {
  padding: 6px 4px;
  border-radius: 10px;
  background: rgba(10, 14, 26, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

.u1-comp-prev-name {
  font-size: 9.5px;
  font-weight: 700;
  color: #e6ecfc;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-lu-ally-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 5px 1px 2px;
  border-radius: 999px;
  background: rgba(12, 16, 30, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 9px;
  font-weight: 800;
  color: #d6ecff;
  white-space: nowrap;
}

.u1-lu-ally-mini-av {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  overflow: hidden;
  display: inline-block;
  flex-shrink: 0;
}

/* ============================================================================
 * 39. U1_26 Brush Tagline Reveal (1.6s, 0.3s comma pause), Moon-Lit Glow,
 *     Achievement Emotional Line + Brush Celebration Ribbon, Next Goal Card,
 *     & U1_34 Boss Pattern Aim Tip + Dash-Aim Button Hold Ring
 * ============================================================================ */
@keyframes u1BrushStrokeReveal {
  0% {
    clip-path: inset(0 100% 0 0);
    opacity: 0.25;
    filter: blur(1.4px);
    transform: translateX(-4px);
  }
  70% {
    opacity: 1;
    filter: blur(0.2px);
  }
  100% {
    clip-path: inset(0 0 0 0);
    opacity: 1;
    filter: blur(0);
    transform: translateX(0);
  }
}

.u1-brush-tagline {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  line-height: 1.48;
  word-break: keep-all;
}

.u1-brush-line {
  display: inline-block;
  will-change: clip-path, opacity, transform;
}

.u1-brush-line.l1 {
  animation: u1BrushStrokeReveal 650ms cubic-bezier(0.22, 1, 0.36, 1) 0ms both;
}

.u1-brush-line.l2 {
  /* 650ms + 300ms comma pause = 950ms start -> 1600ms finish */
  animation: u1BrushStrokeReveal 650ms cubic-bezier(0.22, 1, 0.36, 1) 950ms both;
}

.u1-story-brush-box {
  font-family: var(--font-display);
  font-size: 19px;
  letter-spacing: 0.02em;
  color: #fff6e6;
  text-shadow: 0 2px 14px rgba(196, 48, 48, 0.45);
}

.u1-title-screen .u1-title-bg-photo,
.u1-title-screen .u1-title-backdrop,
.u1-story-screen .u1-story-kenburns {
  transition: filter 900ms ease;
}

.u1-title-screen.moon-lit .u1-title-bg-photo,
.u1-title-screen.moon-lit .u1-title-backdrop {
  filter: brightness(1.13) saturate(1.14);
}

.u1-title-screen.moon-lit::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(circle at 50% 24%, rgba(226, 66, 62, 0.2), transparent 52%);
  animation: u1FadeIn 900ms ease both;
  z-index: 1;
}

.u1-story-screen.moon-lit .u1-story-kenburns {
  filter: brightness(1.14) saturate(1.14);
}

/* Achievement 3-tier emotional storyLine + Brush celebration ribbon */
.u1-ach-story-line {
  font-size: 12px;
  font-weight: 700;
  color: #ffe8c2;
  line-height: 1.4;
  margin-top: 3px;
  word-break: keep-all;
}

@keyframes u1RibbonSweep {
  0% {
    opacity: 0;
    transform: translateX(-28px) scaleX(0.92);
    clip-path: inset(0 100% 0 0);
  }
  18% {
    opacity: 1;
    transform: translateX(0) scaleX(1);
    clip-path: inset(0 0 0 0);
  }
  84% {
    opacity: 1;
    transform: translateX(0);
  }
  100% {
    opacity: 0;
    transform: translateX(18px);
  }
}

.u1-ach-brush-ribbon {
  position: relative;
  margin: 4px 16px 6px;
  padding: 9px 14px;
  border-radius: 12px;
  background: linear-gradient(90deg, rgba(164, 34, 34, 0.92), rgba(212, 134, 48, 0.88) 72%, rgba(18, 22, 36, 0.25));
  border: 1px solid rgba(255, 226, 150, 0.56);
  box-shadow: 0 8px 24px rgba(176, 36, 36, 0.35);
  display: flex;
  align-items: center;
  gap: 9px;
  animation: u1RibbonSweep 2400ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  overflow: hidden;
}

.u1-ach-ribbon-tag {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(12, 16, 28, 0.65);
  color: #ffe4a0;
  font-size: 10px;
  font-weight: 900;
  white-space: nowrap;
}

.u1-ach-ribbon-title {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
  color: #fffaf0;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  word-break: keep-all;
}

/* Result Screen Next Goal Card (Emotional Title + Numeric Condition + Bar) */
.u1-next-goal-card {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 9px 11px;
  border-radius: 12px;
  background: rgba(245, 198, 108, 0.08);
  border: 1px solid rgba(245, 198, 108, 0.28);
}

.u1-next-goal-top {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.u1-next-goal-title {
  font-size: 13px;
  font-weight: 800;
  color: #fff6e2;
  line-height: 1.35;
  word-break: keep-all;
  min-width: 0;
}

.u1-next-goal-cond {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-secondary);
  line-height: 1.35;
  word-break: keep-all;
}

.u1-next-goal-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.u1-next-goal-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #e07b39, #f5c66c);
  transition: width 400ms ease;
}

/* U1_34 Boss Pattern Aim Tip + Dash-Aim Active Ring */
.u1-coach-mini.tip-boss-aim {
  left: 50%;
  bottom: calc(126px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  border-color: rgba(255, 180, 92, 0.72);
  background: rgba(26, 14, 18, 0.92);
  box-shadow: 0 8px 24px rgba(196, 48, 48, 0.36);
}

.u1-dash-btn.aiming {
  border-color: #ffe08a !important;
  box-shadow: 0 0 0 3px rgba(255, 224, 138, 0.45), 0 0 22px rgba(96, 232, 192, 0.55) !important;
  transform: scale(1.06);
}

/* ============================================================================
 * 40. U1_27_cards Zero-Clipping Level-Up Cards (Mobile Vertical 92vw Stack +
 *     PC 3-Column Horizontal Stretch) & Global Korean Line-Break Readability
 * ============================================================================ */
.u1-nowrap {
  white-space: nowrap;
}

/* Global Modal Bounds: never exceed viewport width/height, internal scroll only */
.u1-sheet-panel {
  width: min(100%, 560px);
  max-width: min(96vw, 560px);
  max-height: min(90dvh, calc(100dvh - 18px));
}

.u1-login-card,
.u1-nick-card,
.u1-privacy-card {
  width: min(92vw, 460px) !important;
  max-width: min(92vw, 560px) !important;
  max-height: calc(100dvh - 28px) !important;
  overflow-y: auto !important;
}

/* Global Korean Readability ('줄 좀 바꿔 제발'): semantic breaks, no mid-word split, generous line-height */
.u1-title-sub,
.u1-sheet-title,
.u1-stage-hero-title,
.u1-char-name,
.u1-result-hero-title,
.u1-next-goal-title,
.u1-help-card-title,
.u1-ach-name {
  word-break: keep-all;
  overflow-wrap: break-word;
  text-wrap: balance;
}

.u1-story-text,
.u1-boss-intro-quote,
.u1-help-card-body,
.u1-manual-desc,
.u1-manual-pat-body,
.u1-manual-sect-intro,
.u1-ach-story-line,
.u1-ach-desc,
.u1-upg-desc,
.u1-setting-desc,
.u1-next-goal-cond,
.u1-result-hero-sub,
.u1-stage-desc,
.u1-char-bio,
.u1-char-playstyle,
.u1-coupon-rule-hint,
.u1-auth-sub,
.u1-privacy-body {
  white-space: pre-line;
  word-break: keep-all;
  overflow-wrap: break-word;
  text-wrap: pretty;
  line-height: 1.55;
}

/* Remove legacy clipping on Training, Achievement, and Codex cards so info NEVER truncates */
.u1-upg-card,
.u1-ach-card,
.u1-manual-skill-card {
  height: auto !important;
  overflow: visible !important;
}

.u1-upg-desc,
.u1-ach-desc,
.u1-ach-story-line,
.u1-manual-desc,
.u1-manual-pat-body {
  display: block !important;
  -webkit-line-clamp: unset !important;
  overflow: visible !important;
  max-height: none !important;
}

.u1-story-text,
.u1-boss-intro-quote {
  max-width: 24ch;
  margin-left: auto;
  margin-right: auto;
}

@media (min-width: 760px) {
  .u1-story-text,
  .u1-boss-intro-quote {
    max-width: 34ch;
  }
}

/* Level-Up Modal: Zero-Clipping Vertical Stack on Mobile (360~412px), 3-Col Stretch on PC */
.u1-lu-backdrop {
  position: absolute;
  inset: 0;
  z-index: 30;
  height: 100%;
  max-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: calc(12px + var(--safe-top)) 10px calc(14px + var(--safe-bottom));
  gap: 10px;
  overflow: hidden;
}

.u1-lu-header {
  flex-shrink: 0;
  width: 100%;
  max-width: min(94vw, 960px);
}

.u1-lu-cards-scroll {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  max-width: min(94vw, 560px);
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  padding: 2px 2px 6px;
}

.u1-lu-cards-row,
.u1-lu-cards-row.count-4 {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  gap: 10px !important;
  width: 100% !important;
}

.u1-lu-vcard {
  position: relative;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: flex-start !important;
  text-align: center !important;
  gap: 7px !important;
  width: 100% !important;
  height: auto !important;
  min-height: 0 !important;
  padding: 13px 14px 14px !important;
  border-radius: 18px !important;
  overflow: visible !important;
}

@keyframes u1RecBorderPulse {
  0%, 100% {
    box-shadow:
      0 12px 30px rgba(0, 0, 0, 0.48),
      0 0 0 1.5px rgba(245, 200, 102, 0.78),
      0 0 18px rgba(245, 198, 108, 0.34);
  }
  50% {
    box-shadow:
      0 14px 34px rgba(0, 0, 0, 0.52),
      0 0 0 2px rgba(255, 224, 138, 0.96),
      0 0 26px rgba(245, 198, 108, 0.56);
  }
}

.u1-lu-vcard.is-recommended {
  border: 1.5px solid rgba(245, 200, 102, 0.82) !important;
  animation: u1RecBorderPulse 2.4s ease-in-out infinite !important;
}

.u1-lu-keycap-corner {
  position: absolute;
  top: 10px;
  left: 10px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  font-size: 10.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.u1-lu-rec-ribbon {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(245, 198, 108, 0.28), rgba(224, 134, 52, 0.26));
  border: 1px solid rgba(255, 218, 130, 0.72);
  max-width: calc(100% - 48px);
}

.u1-lu-rec-pill {
  padding: 1px 6px;
  border-radius: 999px;
  background: linear-gradient(135deg, #ffd87a, #e5a13a);
  color: #1a1206;
  font-size: 10.5px;
  font-weight: 900;
  white-space: nowrap;
}

.u1-lu-rec-reason {
  font-size: 11.5px;
  font-weight: 800;
  color: #fff2cc;
  word-break: keep-all;
}

.u1-lu-rec-enter {
  font-size: 9.5px;
  padding: 1px 5px;
  opacity: 0.9;
}

.u1-lu-orb-top {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.16), rgba(14, 18, 34, 0.85));
  border: 1.5px solid rgba(255, 255, 255, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-lu-name {
  font-size: clamp(15px, 4.1vw, 17.5px) !important;
  font-weight: 900;
  line-height: 1.28 !important;
  text-align: center !important;
  display: block !important;
  -webkit-line-clamp: unset !important;
  overflow: visible !important;
  word-break: keep-all;
  text-wrap: balance;
  color: #ffffff;
}

.u1-lu-lv-pill {
  flex-shrink: 0;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.11);
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 11.5px;
  font-weight: 800;
  color: #ffe8a8;
}

.u1-lu-badge-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 100%;
  min-width: 0;
}

.u1-lu-sect-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  white-space: nowrap;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #e4ecff;
}

.u1-lu-sect-chip.own {
  background: rgba(245, 198, 108, 0.18);
  border-color: rgba(245, 198, 108, 0.56);
  color: #ffe8a3;
}

.u1-lu-grade-tag {
  position: static !important;
  margin: 0 !important;
  padding: 2px 8px !important;
  font-size: 11px !important;
  line-height: 1.25 !important;
  white-space: nowrap !important;
}

.u1-lu-dots-slot {
  height: auto !important;
  display: flex;
  align-items: center;
  justify-content: center;
}

.u1-lu-desc {
  width: 100% !important;
  max-width: 28ch;
  margin: 0 auto;
  font-size: clamp(13px, 3.5vw, 14px) !important;
  line-height: 1.55 !important;
  color: #e6ecf8;
  text-align: center !important;
  white-space: pre-line !important;
  word-break: keep-all !important;
  overflow-wrap: break-word !important;
  text-wrap: balance;
  display: block !important;
  -webkit-line-clamp: unset !important;
  overflow: visible !important;
  max-height: none !important;
}

.u1-lu-delta-list {
  width: min(100%, 248px);
  margin: 2px auto 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(8, 12, 24, 0.56);
  border: 1px solid rgba(255, 255, 255, 0.09);
  text-align: left;
}

.u1-lu-delta-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: 12px;
  font-size: 13px;
  line-height: 1.4;
}

.u1-lu-delta-k {
  color: #b8c6e0;
  font-weight: 700;
  word-break: keep-all;
  text-align: left;
}

.u1-lu-delta-v {
  color: #82f0c4;
  font-weight: 900;
  text-align: right;
}

.u1-lu-power-slot {
  width: 100% !important;
  height: auto !important;
  min-height: 0 !important;
  display: flex !important;
  justify-content: center !important;
}

.u1-lu-power-box {
  width: min(100%, 260px) !important;
  height: auto !important;
  padding: 6px 10px !important;
  border-radius: 10px;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  gap: 3px !important;
  text-align: center !important;
}

.u1-lu-pwr-head {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.u1-lu-pwr-total {
  font-size: 13.5px !important;
  line-height: 1.25 !important;
  white-space: nowrap !important;
}

.u1-lu-pwr-detail {
  font-size: 11.5px !important;
  line-height: 1.4 !important;
  display: block !important;
  -webkit-line-clamp: unset !important;
  overflow: visible !important;
  word-break: keep-all !important;
  white-space: normal !important;
  text-align: center !important;
  color: rgba(232, 238, 252, 0.86);
}

.u1-lu-foot-slot {
  width: 100% !important;
  height: auto !important;
  min-height: 0 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex-wrap: wrap;
}

.u1-lu-resonance-line,
.u1-lu-partner {
  font-size: 12px !important;
  line-height: 1.4 !important;
  white-space: normal !important;
  word-break: keep-all !important;
  text-align: center !important;
}

.u1-lu-refresh-bar {
  flex-shrink: 0;
  width: 100%;
  max-width: min(94vw, 560px);
}

/* PC / Wide Landscape (>= 760px): 3 Horizontal Center-Aligned Cards Side-by-Side, Equal Tallest Height */
@media (min-width: 760px) and (min-height: 520px) {
  .u1-lu-backdrop {
    position: fixed !important;
    inset: 0 !important;
    z-index: 65 !important;
    justify-content: center;
    padding: 20px 24px;
  }

  .u1-lu-cards-scroll {
    max-width: min(94vw, 980px);
    flex: 0 1 auto;
  }

  .u1-lu-cards-row {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    align-items: stretch !important;
    gap: 14px !important;
  }

  .u1-lu-cards-row.count-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }

  .u1-lu-vcard {
    height: 100% !important;
    padding: 16px 15px 18px !important;
    gap: 9px !important;
  }
}

/* ============================================================================
 * 41. U1_36 + U1_35_3 Polish: Hero 2-Line Nowrap Clamp, Single-Line Refresh/Banish,
 *     Scroll-More Fade & Chevron, Version Badges & '바뀐 점' Changelog Modal
 * ============================================================================ */
.u1-brush-tagline {
  max-width: 100%;
  padding: 0 6px;
}

.u1-brush-line {
  white-space: nowrap !important;
  font-size: clamp(12px, 3.5vw, 15.5px) !important;
  letter-spacing: 0.01em;
}

.u1-story-brush-box .u1-brush-line {
  font-size: clamp(14.5px, 4.15vw, 19px) !important;
}

/* Scroll-more affordance for vertical Level-Up card list on mobile */
.u1-lu-scroll-wrap {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  max-width: min(94vw, 560px);
  display: flex;
  flex-direction: column;
}

.u1-lu-scroll-wrap .u1-lu-cards-scroll {
  max-width: 100%;
  padding-bottom: 24px;
}

.u1-lu-scroll-hint {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 36px;
  pointer-events: none;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 3px;
  background: linear-gradient(180deg, rgba(8, 11, 22, 0) 0%, rgba(8, 11, 22, 0.92) 78%);
  color: #ffe4a4;
  font-size: 11px;
  font-weight: 800;
  opacity: 0;
  transition: opacity 200ms ease;
}

.u1-lu-scroll-hint.visible {
  opacity: 1;
}

.u1-lu-utility-row {
  display: flex !important;
  flex-wrap: nowrap !important;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.u1-lu-refresh-btn,
.u1-lu-banish-btn {
  white-space: nowrap !important;
  flex-shrink: 0;
  padding: 0 14px !important;
  min-height: 44px;
}

@media (min-width: 760px) and (min-height: 520px) {
  .u1-lu-scroll-wrap {
    max-width: min(94vw, 980px);
    flex: 0 1 auto;
  }
  .u1-lu-scroll-wrap .u1-lu-cards-scroll {
    padding-bottom: 4px;
  }
  .u1-lu-scroll-hint {
    display: none !important;
  }
}

/* U1_35_3 + U1_36 #5: Clickable Version Badges (Title, Settings, Result) & Changelog Modal */
.u1-title-ver-line {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-wrap: nowrap;
}

.u1-title-ver-btn {
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid rgba(245, 198, 108, 0.45);
  background: rgba(245, 198, 108, 0.14);
  color: #ffe8a8;
  font-size: 11px;
  font-weight: 800;
  line-height: 1.25;
  white-space: nowrap;
  cursor: pointer;
  transition: background 150ms ease, border-color 150ms ease, transform 120ms ease;
}

.u1-title-ver-btn:hover,
.u1-title-ver-btn:active {
  background: rgba(245, 198, 108, 0.28);
  border-color: rgba(255, 224, 138, 0.85);
}

.u1-title-build-meta-row {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
  margin-top: 2px;
}

.u1-title-build-meta-row .u1-test-server-badge.compact {
  font-size: 9px;
  padding: 1px 5px;
  line-height: 1.25;
}

.u1-title-build-label {
  font-size: 9px !important;
  font-weight: 700;
  color: rgba(214, 222, 240, 0.72) !important;
  margin-top: 0;
  white-space: nowrap;
}

.u1-settings-ver-row {
  margin-top: 14px;
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.u1-settings-ver-meta {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-secondary);
}

.u1-settings-ver-btn {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(245, 198, 108, 0.45);
  background: rgba(245, 198, 108, 0.14);
  color: #ffe8a8;
  font-size: 11.5px;
  font-weight: 800;
  white-space: nowrap;
  cursor: pointer;
}

.u1-result-ver-corner {
  display: flex;
  justify-content: flex-end;
  padding: 4px 2px 8px;
}

.u1-result-ver-btn {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-muted);
  font-size: 10.5px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

.u1-cl-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.u1-cl-entry {
  padding: 12px 13px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.09);
}

.u1-cl-entry.current {
  background: linear-gradient(135deg, rgba(245, 198, 108, 0.14), rgba(224, 71, 66, 0.08));
  border-color: rgba(245, 198, 108, 0.46);
}

.u1-cl-entry-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.u1-cl-ver-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.u1-cl-ver-pill {
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(245, 198, 108, 0.22);
  border: 1px solid rgba(245, 198, 108, 0.55);
  color: #fff2cc;
  font-size: 12px;
  font-weight: 900;
}

.u1-cl-now-tag {
  font-size: 10.5px;
  font-weight: 800;
  color: #82f0c4;
}

.u1-cl-time {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
}

.u1-cl-notes {
  margin: 0;
  padding-left: 16px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.u1-cl-note {
  font-size: 13px;
  line-height: 1.55;
  color: #e8eefc;
  word-break: keep-all;
  white-space: pre-line;
}

/* U1_36 + U1_27 Bulletproof Title 2-Row Top Bar & Bulletproof Settings Row (no 1-char vertical squish!) */
.u1-title-top-actions.u1-title-top-2row {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  gap: 6px !important;
  padding: 0 12px !important;
  width: 100% !important;
  left: 0 !important;
  right: 0 !important;
}

.u1-title-top-row1,
.u1-title-top-row2 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  min-width: 0;
}

.u1-title-top-row1 .u1-title-ver-corner {
  flex: 0 0 auto;
  overflow: visible !important;
  padding: 4px 7px;
  max-width: none !important;
}

.u1-title-top-row1 .u1-title-top-right-btns {
  flex-shrink: 0;
  gap: 4px;
}

.u1-title-top-row1 .u1-title-ranking-btn,
.u1-title-top-row1 .u1-daily-pill-btn {
  padding: 0 7px;
  min-height: 32px;
  font-size: 10.5px;
  gap: 3px;
  white-space: nowrap;
}

.u1-title-top-row2 .u1-title-nick-pill {
  max-width: 110px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex-shrink: 1;
}

.u1-title-top-row2 .u1-quick-audio-row {
  flex-shrink: 0;
  gap: 5px;
}

.u1-title-top-row2 .u1-quick-help-pill {
  padding: 0 9px;
  min-height: 32px;
  font-size: 11px;
  white-space: nowrap;
}

.u1-title-top-row2 .u1-quick-audio-btn {
  width: 32px;
  height: 32px;
}

.u1-title-screen .u1-title-hero {
  margin-top: clamp(92px, 13.5vh, 118px);
}

/* Hide duplicate E1_66 inline build chip inside .u1-title-ver-line (U1 already renders clickable version button + timestamp below) */
.u1-title-ver-line [data-e1-build-label] {
  display: none !important;
}

/* Prevent ANY .u1-setting-row (including E1-injected visit-log/coupon/damage/hitstop rows) from squishing labels into 1-char vertical columns! */
.u1-setting-row[data-e1-visit-log-row],
.u1-setting-row[data-e1-coupon-row],
.u1-setting-row[data-e1-damage-row],
.u1-setting-row[data-e1-hitstop-row],
.u1-setting-row:has(input),
.u1-setting-row:has(button:not(.u1-switch)),
.u1-setting-row:has(select),
.u1-setting-row:has(textarea) {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  gap: 8px !important;
}

.u1-setting-row > span,
.u1-setting-row > div:first-child {
  word-break: keep-all;
  overflow-wrap: break-word;
  min-width: 0;
}

/* ============================================================================
 * 42. U1_37 Horizontal 3-Card Level-Up Layout (Mobile & PC, Zero Card Scroll)
 *     + Fixed-Height Detail Panel Below + Big Thumb-Reachable Confirm CTA
 * ============================================================================ */
.u1-lu-backdrop {
  justify-content: space-between;
  padding: calc(10px + var(--safe-top)) 10px calc(12px + var(--safe-bottom));
  gap: 8px;
}

.u1-lu-header .u1-lu-title {
  font-size: clamp(24px, 6.4vw, 32px);
}

.u1-lu-stage-area {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  max-width: min(96vw, 560px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
}

/* Always Horizontal Side-by-Side (3 cols default, 2 cols for branch offers) */
.u1-lu-cards-row,
.u1-lu-cards-row.count-3 {
  display: grid !important;
  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
  align-items: stretch !important;
  gap: 8px !important;
  width: 100% !important;
}

.u1-lu-cards-row.count-2 {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  align-items: stretch !important;
  gap: 10px !important;
  width: 100% !important;
}

.u1-lu-cards-row.count-4 {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  align-items: stretch !important;
  gap: 8px !important;
  width: 100% !important;
}

/* Mobile Compact Summary Card (~30vw, min-height 150px, aligned horizontal bands) */
.u1-lu-vcard {
  min-height: 158px !important;
  padding: 8px 6px 9px !important;
  gap: 4px !important;
  border-radius: 16px !important;
  border: 1.5px solid rgba(255, 255, 255, 0.14);
  transition: transform 160ms var(--ease-spring), border-color 160ms ease, box-shadow 160ms ease;
}

.u1-lu-vcard.is-focused {
  transform: translateY(-4px);
  border-color: #ffd87a !important;
  box-shadow:
    0 12px 26px rgba(0, 0, 0, 0.55),
    0 0 0 2px rgba(255, 216, 122, 0.92),
    0 0 22px rgba(245, 198, 108, 0.48) !important;
  z-index: 2;
}

.u1-lu-keycap-corner {
  top: 5px;
  left: 5px;
  min-width: 16px;
  height: 16px;
  font-size: 9px;
}

.u1-lu-sum-rec-slot {
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-lu-pc-rec-slot,
.u1-lu-pc-detail {
  display: none;
}

.u1-lu-vcard .u1-lu-orb-top {
  width: 48px;
  height: 48px;
}

.u1-lu-vcard .u1-lu-name {
  font-size: clamp(12px, 3.3vw, 13.5px) !important;
  line-height: 1.26 !important;
  min-height: 2.52em;
  display: flex !important;
  align-items: center;
  justify-content: center;
  text-align: center !important;
  word-break: keep-all;
}

.u1-lu-sum-lv {
  font-size: clamp(10.5px, 2.8vw, 11.5px);
  font-weight: 800;
  line-height: 1.25;
  color: #b8d0ff;
  min-height: 1.3em;
}

.u1-lu-sum-short {
  font-size: clamp(11.5px, 3.1vw, 12.5px);
  font-weight: 700;
  line-height: 1.28;
  color: #edf2ff;
  min-height: 2.56em;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  word-break: keep-all;
  text-wrap: balance;
}

.u1-lu-sum-pwr {
  margin-top: auto;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: clamp(12px, 3.2vw, 13px);
  font-weight: 900;
  color: #e8eefc;
}

.u1-lu-sum-pwr.own {
  background: rgba(245, 198, 108, 0.22);
  border-color: rgba(245, 198, 108, 0.62);
  color: #ffe8a3;
}

/* Mobile Fixed-Height Detail Panel Below the 3 Horizontal Cards (Zero Layout Shift!) */
.u1-lu-detail-panel {
  height: clamp(188px, 30dvh, 252px);
  flex-shrink: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 10px 13px 12px;
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(20, 26, 46, 0.94), rgba(12, 16, 30, 0.97));
  border: 1px solid rgba(245, 198, 108, 0.34);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-align: center;
}

.u1-lu-detail-panel > * {
  flex-shrink: 0;
}

.u1-lu-det-head {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.u1-lu-det-title-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  flex-wrap: wrap;
}

.u1-lu-det-name {
  font-size: 15.5px;
  font-weight: 900;
  color: #ffffff;
}

.u1-lu-det-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.u1-lu-det-rec {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(245, 198, 108, 0.18);
  border: 1px solid rgba(255, 218, 130, 0.52);
  font-size: 11.5px;
  font-weight: 800;
  color: #fff2cc;
}

.u1-lu-det-desc {
  font-size: 13px !important;
  line-height: 1.52 !important;
  max-width: 30ch;
}

/* Mobile Thumb-Reachable Confirm Bar + Compact Reroll/Banish */
.u1-lu-refresh-bar {
  width: 100%;
  max-width: min(96vw, 560px);
}

.u1-lu-mobile-cta-row {
  display: flex;
  align-items: stretch;
  gap: 7px;
  width: 100%;
}

.u1-lu-confirm-btn {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 54px !important;
  padding: 0 12px !important;
  border-radius: 16px !important;
  font-size: clamp(14px, 3.8vw, 16px) !important;
  font-weight: 900 !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-lu-mobile-mini-tools {
  display: flex;
  align-items: stretch;
  gap: 5px;
  flex-shrink: 0;
}

.u1-lu-mini-tool-btn {
  min-height: 54px !important;
  padding: 5px 8px !important;
  border-radius: 14px !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 4px !important;
  font-size: 11px !important;
  font-weight: 800 !important;
}

.u1-lu-mini-tool-top {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.u1-lu-mini-tool-btn .u1-reroll-orb-row {
  margin: 0 !important;
  gap: 3px !important;
}

.u1-lu-mini-tool-btn .u1-reroll-orb {
  width: 9px !important;
  height: 9px !important;
}

.u1-lu-pc-footer-row {
  display: none;
}

/* PC / Wide Landscape (>= 760px): 3 Full Horizontal Cards with Inline Details, 1-Click Pick */
@media (min-width: 760px) and (min-height: 520px) {
  .u1-lu-stage-area {
    max-width: min(94vw, 980px);
    flex: 0 1 auto;
  }

  .u1-lu-cards-row,
  .u1-lu-cards-row.count-3 {
    gap: 14px !important;
  }

  .u1-lu-vcard {
    min-height: 310px !important;
    padding: 16px 15px 18px !important;
    gap: 8px !important;
    border-radius: 20px !important;
  }

  .u1-lu-sum-rec-slot,
  .u1-lu-sum-lv,
  .u1-lu-sum-short,
  .u1-lu-sum-pwr,
  .u1-lu-detail-panel,
  .u1-lu-mobile-cta-row {
    display: none !important;
  }

  .u1-lu-pc-rec-slot {
    display: flex;
    justify-content: center;
    width: 100%;
    min-height: 24px;
  }

  .u1-lu-pc-detail {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 100%;
    flex: 1 1 auto;
  }

  .u1-lu-vcard .u1-lu-name {
    font-size: 17px !important;
    min-height: auto;
  }

  .u1-lu-keycap-corner {
    top: 10px;
    left: 10px;
    min-width: 20px;
    height: 20px;
    font-size: 10.5px;
  }

  .u1-lu-pc-footer-row {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }
}

/* ============================================================================
 * 43. U1_38 Horizontal Card Color Badges (New/Upgrade/Evolve/Branch),
 *     Own-Sect Gold Top Band, 375x667 Zero-Cutoff Detail Panel, & Codex Branches
 * ============================================================================ */
.u1-lu-vcard.is-own-sect::before {
  left: 8% !important;
  right: 8% !important;
  height: 4px !important;
  background: linear-gradient(90deg, #e5a13a, #ffe28a, #e5a13a) !important;
  box-shadow: 0 0 14px 2px rgba(255, 214, 102, 0.72) !important;
}

.u1-lu-sum-lv {
  padding: 2px 6px;
  border-radius: 999px;
  font-size: clamp(10px, 2.65vw, 11px) !important;
  font-weight: 800;
  line-height: 1.2;
  min-height: auto;
  border: 1px solid transparent;
}

.u1-lu-sum-lv.sum-lv-new {
  background: rgba(54, 214, 152, 0.18);
  border-color: rgba(54, 214, 152, 0.54);
  color: #7bf5c4;
}

.u1-lu-sum-lv.sum-lv-upgrade {
  background: rgba(96, 156, 255, 0.18);
  border-color: rgba(96, 156, 255, 0.5);
  color: #b4d4ff;
}

.u1-lu-sum-lv.sum-lv-evolve {
  background: rgba(245, 198, 108, 0.24);
  border-color: rgba(255, 222, 134, 0.72);
  color: #fff0b8;
}

.u1-lu-sum-lv.sum-lv-branch {
  background: rgba(178, 120, 255, 0.22);
  border-color: rgba(196, 146, 255, 0.62);
  color: #e4ccff;
}

/* Compact mobile spacing so 375x667 fits full description + stat table + power breakdown with 0 cutoff */
@media (max-width: 759px) {
  .u1-lu-backdrop {
    padding: calc(6px + var(--safe-top)) 10px calc(10px + var(--safe-bottom));
    gap: 6px;
  }

  .u1-lu-header .u1-lu-avatar-wrap {
    width: 38px;
    height: 38px;
  }

  .u1-lu-header .u1-lu-title {
    font-size: 23px;
  }

  .u1-lu-stage-area {
    gap: 8px;
  }

  .u1-lu-vcard {
    min-height: 150px !important;
    padding: 7px 5px 8px !important;
    gap: 3px !important;
  }

  .u1-lu-vcard .u1-lu-orb-top {
    width: 44px;
    height: 44px;
  }

  .u1-lu-detail-panel {
    height: clamp(206px, 34dvh, 258px);
    padding: 8px 11px 9px;
    gap: 4px;
  }

  .u1-lu-det-head {
    gap: 3px;
  }

  .u1-lu-det-name {
    font-size: 14.5px;
  }

  .u1-lu-det-desc {
    font-size: 13px !important;
    line-height: 1.42 !important;
  }

  .u1-lu-detail-panel .u1-lu-delta-list {
    padding: 4px 9px;
    gap: 1px;
  }

  .u1-lu-detail-panel .u1-lu-delta-row {
    font-size: 12.5px;
    line-height: 1.32;
  }

  .u1-lu-detail-panel .u1-lu-power-box {
    padding: 4px 9px !important;
    gap: 1px !important;
  }

  .u1-lu-detail-panel .u1-lu-pwr-total {
    font-size: 12.5px !important;
  }

  .u1-lu-detail-panel .u1-lu-pwr-detail {
    font-size: 11px !important;
    line-height: 1.25 !important;
  }
}

/* Codex Branch Variants ('변초 갈래') */
.u1-manual-branches-box {
  margin-top: 6px;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(154, 96, 240, 0.1);
  border: 1px solid rgba(186, 134, 255, 0.34);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-manual-branches-title {
  font-size: 11.5px;
  font-weight: 900;
  color: #e4ccff;
}

.u1-manual-branch-tier {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 6px;
  align-items: start;
}

.u1-manual-branch-lv {
  padding: 2px 5px;
  border-radius: 6px;
  background: rgba(178, 120, 255, 0.24);
  color: #f0e2ff;
  font-size: 10.5px;
  font-weight: 800;
  text-align: center;
  white-space: nowrap;
}

.u1-manual-branch-opts {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.u1-manual-branch-opt {
  display: flex;
  flex-direction: column;
  gap: 1px;
  font-size: 11.5px;
  line-height: 1.4;
  word-break: keep-all;
}

.u1-manual-branch-opt strong {
  color: #fff2ff;
  font-weight: 800;
}

.u1-manual-branch-opt span {
  color: var(--text-secondary);
}

/* ============================================================================
 * 44. U1_39 Explicit Confirmation Prompt ('「이름」을/를 익히시겠습니까?'),
 *     Hover Preview Decoupling, First-3 '한 번 더' Band, & 100dvh Zero-Cutoff Scroll Panel
 * ============================================================================ */
@keyframes u1-confirm-pop {
  0% {
    opacity: 0;
    transform: translateY(8px) scale(0.94);
  }
  70% {
    opacity: 1;
    transform: translateY(-2px) scale(1.02);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes u1-confirm-pulse {
  0%, 100% {
    box-shadow:
      0 8px 20px rgba(196, 48, 66, 0.42),
      0 0 0 0 rgba(255, 212, 128, 0.36);
  }
  50% {
    box-shadow:
      0 10px 26px rgba(214, 54, 74, 0.62),
      0 0 0 5px rgba(255, 212, 128, 0.16);
  }
}

.u1-lu-backdrop {
  height: 100%;
  max-height: 100%;
  overflow: hidden;
  justify-content: flex-start !important;
  padding: calc(8px + var(--safe-top)) 10px calc(10px + var(--safe-bottom)) !important;
  gap: 7px !important;
}

.u1-lu-header,
.u1-lu-slot-warn,
.u1-lu-banish-banner,
.u1-lu-confirm-box,
.u1-lu-refresh-bar {
  flex: 0 0 auto;
}

.u1-lu-stage-area {
  flex: 1 1 0 !important;
  min-height: 0 !important;
  justify-content: flex-start !important;
  gap: 8px !important;
}

.u1-lu-cards-row {
  flex: 0 0 auto;
}

/* Mouse hover lightweight preview (distinct from explicit gold focus) */
.u1-lu-vcard.is-hovered:not(.is-focused) {
  transform: translateY(-4px);
  border-color: rgba(255, 224, 150, 0.56) !important;
  box-shadow:
    0 10px 22px rgba(0, 0, 0, 0.46),
    0 0 0 1px rgba(255, 224, 150, 0.32) !important;
}

/* '한 번 더' micro-band on focused card (shown ONLY for first 3 level-ups) */
.u1-lu-tap-again-band {
  display: none;
  align-items: center;
  justify-content: center;
  gap: 3px;
  margin-top: 3px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(255, 216, 122, 0.22);
  border: 1px solid rgba(255, 216, 122, 0.62);
  color: #fff3c6;
  font-size: 10px;
  font-weight: 800;
  line-height: 1.2;
  white-space: nowrap;
}

.u1-lu-vcard.is-focused .u1-lu-tap-again-band {
  display: inline-flex;
  animation: u1-confirm-pop 180ms var(--ease-spring) both;
}

/* Flexible Detail Panel Wrapper (flex:1 min-height:0 inside remaining 100dvh) */
.u1-lu-detail-wrap {
  flex: 1 1 0;
  min-height: 0;
  max-height: 310px;
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(20, 26, 46, 0.94), rgba(12, 16, 30, 0.97));
  border: 1px solid rgba(245, 198, 108, 0.34);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.u1-lu-detail-panel {
  flex: 1 1 0 !important;
  min-height: 0 !important;
  height: auto !important;
  width: 100%;
  overflow-y: auto !important;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: 10px 12px 18px !important;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  gap: 5px !important;
}

.u1-lu-detail-panel > :last-child {
  scroll-margin-bottom: 18px;
}

.u1-lu-detail-panel .u1-lu-det-desc {
  flex: 0 0 auto !important;
  margin-bottom: 2px;
}

.u1-lu-detail-panel.is-empty {
  justify-content: center;
}

.u1-lu-det-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 12px 8px;
  color: var(--text-secondary);
  text-align: center;
}

.u1-lu-det-empty-ic {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(245, 198, 108, 0.14);
  border: 1px solid rgba(245, 198, 108, 0.36);
  color: #ffe39a;
}

.u1-lu-det-empty-title {
  font-size: 14px;
  font-weight: 800;
  color: #f4f6ff;
}

.u1-lu-det-empty-sub {
  font-size: 12px;
  color: var(--text-secondary);
}

.u1-lu-preview-pill {
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(130, 178, 255, 0.18);
  border: 1px solid rgba(130, 178, 255, 0.45);
  color: #cfe2ff;
  font-size: 10.5px;
  font-weight: 800;
}

/* Single-Line Power Formula inside Detail Panel */
.u1-lu-power-inline {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.13);
  line-height: 1.3;
}

.u1-lu-power-inline.own {
  background: rgba(245, 198, 108, 0.14);
  border-color: rgba(245, 198, 108, 0.48);
}

.u1-lu-pwr-inline-text {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 2px;
  font-size: 12px;
  color: #dce6fb;
}

.u1-lu-power-inline .u1-lu-pwr-total {
  font-size: 12.5px !important;
  color: #ffffff;
}

.u1-lu-power-inline.own .u1-lu-pwr-total {
  color: #ffe7a1;
}

.u1-lu-power-inline .u1-lu-pwr-detail {
  font-size: 11.5px !important;
  color: #c9d6f2;
}

/* Bottom Fade + '더 있음' Indicator when Detail Panel Overflows */
.u1-lu-detail-more {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 36px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 5px;
  background: linear-gradient(180deg, rgba(12, 16, 30, 0) 0%, rgba(12, 16, 30, 0.88) 62%, rgba(12, 16, 30, 0.98) 100%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 150ms ease;
}

.u1-lu-detail-wrap.has-more .u1-lu-detail-more {
  opacity: 1;
}

.u1-lu-detail-more span {
  padding: 1px 9px;
  border-radius: 999px;
  background: rgba(245, 198, 108, 0.22);
  border: 1px solid rgba(255, 218, 130, 0.54);
  color: #ffeab0;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.02em;
}

/* Explicit Confirmation Prompt Box (Visible on Focus across ALL widths) */
.u1-lu-confirm-box {
  width: 100%;
  max-width: min(96vw, 560px);
  padding: 8px 10px 9px;
  border-radius: 15px;
  background: linear-gradient(180deg, rgba(28, 22, 36, 0.96), rgba(16, 14, 26, 0.98));
  border: 1px solid rgba(255, 214, 128, 0.44);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.48);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
}

.u1-lu-confirm-box.is-hidden {
  display: none;
}

.u1-lu-confirm-q {
  font-size: clamp(13px, 3.4vw, 14.5px);
  font-weight: 800;
  color: #fff6dc;
  text-align: center;
  line-height: 1.3;
  word-break: keep-all;
}

.u1-lu-confirm-actions {
  width: 100%;
  display: flex;
  align-items: stretch;
  gap: 8px;
}

.u1-lu-confirm-yes {
  flex: 1 1 auto;
  min-width: 96px;
  min-height: 46px !important;
  padding: 0 16px !important;
  border-radius: 14px !important;
  font-size: 15.5px !important;
  font-weight: 900 !important;
  white-space: nowrap;
  animation: u1-confirm-pulse 2.2s ease-in-out infinite;
}

.u1-lu-confirm-yes.pop-in {
  animation:
    u1-confirm-pop 200ms var(--ease-spring) both,
    u1-confirm-pulse 2.2s ease-in-out 220ms infinite;
}

.u1-lu-confirm-no {
  flex: 0 0 auto;
  min-width: 92px;
  min-height: 46px !important;
  padding: 0 12px !important;
  border-radius: 14px !important;
  font-size: 13px !important;
  font-weight: 800 !important;
  white-space: nowrap;
}

.u1-lu-tool-count {
  display: none;
}

@media (max-width: 350px) {
  .u1-lu-tool-label {
    display: none;
  }

  .u1-lu-tool-count {
    display: inline;
  }

  .u1-lu-confirm-no {
    min-width: 82px;
    padding: 0 9px !important;
    font-size: 12px !important;
  }
}

/* Slim Mobile/Narrow Utility Row (새로고침 · 제외) */
.u1-lu-mobile-tools-bar {
  display: flex;
  align-items: stretch;
  justify-content: center;
  gap: 8px;
  width: 100%;
}

.u1-lu-tool-pill {
  flex: 1 1 0;
  min-height: 38px !important;
  padding: 4px 10px !important;
  border-radius: 12px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 7px !important;
  font-size: 12px !important;
  font-weight: 800 !important;
}

.u1-lu-tool-pill .u1-reroll-orb-row {
  margin: 0 !important;
  gap: 3px !important;
}

.u1-lu-tool-pill .u1-reroll-orb {
  width: 9px !important;
  height: 9px !important;
}

/* Short-Height Mobile/Narrow Screens (<= 700px height): Compact Cards & Header so 568px fits 0-clip! */
@media (max-width: 759px) and (max-height: 700px) {
  .u1-lu-backdrop {
    padding: calc(5px + var(--safe-top)) 9px calc(8px + var(--safe-bottom)) !important;
    gap: 5px !important;
  }

  .u1-lu-header .u1-lu-avatar-wrap {
    width: 34px;
    height: 34px;
  }

  .u1-lu-header .u1-lu-title {
    font-size: 20px !important;
  }

  .u1-lu-header .u1-lu-sub {
    font-size: 11px !important;
  }

  .u1-lu-stage-area {
    gap: 6px !important;
  }

  .u1-lu-vcard {
    min-height: 126px !important;
    padding: 6px 4px 6px !important;
    gap: 2px !important;
  }

  .u1-lu-sum-rec-slot {
    height: 15px;
  }

  .u1-lu-vcard .u1-lu-orb-top {
    width: 40px !important;
    height: 40px !important;
  }

  .u1-lu-vcard .u1-lu-name {
    font-size: 12px !important;
    line-height: 1.2 !important;
    min-height: 2.35em;
  }

  .u1-lu-sum-short {
    font-size: 11px !important;
    line-height: 1.2 !important;
    min-height: 2.1em;
  }

  .u1-lu-sum-pwr {
    font-size: 11px !important;
    padding: 1px 6px;
  }

  .u1-lu-detail-panel {
    padding: 8px 10px 16px !important;
    gap: 4px !important;
  }

  .u1-lu-confirm-box {
    padding: 6px 9px 7px;
    gap: 5px;
  }

  .u1-lu-confirm-yes,
  .u1-lu-confirm-no {
    min-height: 40px !important;
    font-size: 14px !important;
  }

  .u1-lu-confirm-no {
    font-size: 12.5px !important;
  }

  .u1-lu-tool-pill {
    min-height: 34px !important;
    font-size: 11.5px !important;
  }
}

/* PC Wide (>= 760px & >= 520px): Full 3 Cards + Shared Confirmation Box Below */
@media (min-width: 760px) and (min-height: 520px) {
  .u1-lu-backdrop {
    justify-content: center !important;
    gap: 12px !important;
  }

  .u1-lu-stage-area {
    flex: 0 1 auto !important;
    max-width: min(94vw, 980px);
  }

  .u1-lu-detail-wrap,
  .u1-lu-mobile-tools-bar {
    display: none !important;
  }

  .u1-lu-confirm-box {
    max-width: 520px;
  }
}

/* ============================================================================
 * 45. U1_40 Google/Guest Account Visibility (Title Badge, Account Modal,
 *     Settings Top Card, Result Cloud Badge) & U1_41 Minimal Floating 3-Card Level-Up
 * ============================================================================ */

/* Title Screen Account Status Pill */
.u1-title-nick-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: min(52vw, 220px);
  padding: 4px 9px 4px 6px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  white-space: nowrap;
}

.u1-title-nick-pill.is-google {
  background: rgba(14, 24, 34, 0.86);
  border: 1px solid rgba(74, 222, 128, 0.56);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.34), inset 0 0 0 1px rgba(74, 222, 128, 0.14);
  color: #f4fff7;
}

.u1-title-nick-pill.is-guest {
  background: rgba(20, 24, 36, 0.82);
  border: 1px solid rgba(186, 198, 222, 0.34);
  color: #dde5f5;
}

.u1-title-g-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-google-g-svg {
  display: block;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
}

.u1-acc-online-dot {
  position: absolute;
  right: -2px;
  bottom: -2px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  border: 1.5px solid #0d161f;
  box-shadow: 0 0 6px rgba(34, 197, 94, 0.85);
}

.u1-title-nick-text {
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 24px;
}

.u1-title-acc-state.linked {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(34, 197, 94, 0.22);
  border: 1px solid rgba(74, 222, 128, 0.45);
  color: #9bf6bc;
  font-size: 10px;
  font-weight: 800;
  flex-shrink: 0;
}

@media (max-width: 410px) {
  .u1-title-nick-pill {
    gap: 4px;
    padding: 3px 7px 3px 5px;
    font-size: 11.5px;
  }

  .u1-title-acc-state.linked {
    display: none;
  }
}

.u1-acc-guest-tag {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.24);
  border: 1px solid rgba(148, 163, 184, 0.44);
  color: #cbd5e1;
  font-size: 10px;
  font-weight: 800;
  flex-shrink: 0;
}

/* Shared Account Card (AccountModal + Settings Top) */
.u1-account-modal-panel {
  max-width: 440px;
}

.u1-acc-panel-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 13px 14px;
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(22, 28, 46, 0.94), rgba(14, 18, 32, 0.96));
  border: 1px solid rgba(255, 255, 255, 0.14);
  margin-bottom: 10px;
}

.u1-acc-panel-card.is-google {
  border-color: rgba(74, 222, 128, 0.46);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(134, 239, 172, 0.16);
}

.u1-acc-status-hero {
  display: flex;
  align-items: center;
  gap: 11px;
}

.u1-acc-status-badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-acc-status-badge.google {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: rgba(34, 197, 94, 0.14);
  border: 1px solid rgba(74, 222, 128, 0.44);
}

.u1-acc-status-badge.google .u1-acc-online-dot {
  right: 3px;
  bottom: 3px;
  width: 9px;
  height: 9px;
}

.u1-acc-guest-badge-pill {
  padding: 5px 10px;
  border-radius: 10px;
  background: rgba(148, 163, 184, 0.22);
  border: 1px solid rgba(148, 163, 184, 0.42);
  color: #e2e8f0;
  font-size: 12px;
  font-weight: 800;
}

.u1-acc-status-text {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.u1-acc-status-headline {
  font-size: 15.5px;
  font-weight: 900;
  color: #ffffff;
  line-height: 1.25;
  word-break: keep-all;
}

.u1-acc-panel-card.is-google .u1-acc-status-headline {
  color: #bbf7d0;
}

.u1-acc-status-sub {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.u1-acc-masked-email {
  font-size: 12px;
  font-weight: 700;
  color: #cbd5e1;
}

.u1-acc-meta-rows {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 9px 11px;
  border-radius: 12px;
  background: rgba(6, 9, 18, 0.48);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-acc-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12.5px;
}

.u1-acc-meta-k {
  color: var(--text-muted);
  font-weight: 700;
  flex-shrink: 0;
}

.u1-acc-meta-v-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.u1-acc-nick-val {
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 900;
}

.u1-acc-mini-btn {
  min-height: 28px !important;
  padding: 2px 10px !important;
  border-radius: 8px !important;
  font-size: 11.5px !important;
  font-weight: 800 !important;
}

.u1-acc-meta-v {
  text-align: right;
  font-weight: 700;
  word-break: keep-all;
}

.u1-acc-meta-v.ok {
  color: #86efac;
}

.u1-acc-meta-v.err {
  color: #fca5a5;
}

.u1-acc-meta-v.muted {
  color: var(--text-secondary);
}

.u1-acc-nick-editor {
  padding-top: 4px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-acc-link-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.u1-acc-link-cta {
  width: 100%;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px !important;
  font-weight: 900 !important;
}

.u1-acc-link-hint {
  font-size: 11.5px;
  color: var(--text-secondary);
  text-align: center;
}

.u1-acc-action-row {
  display: flex;
  justify-content: flex-end;
}

.u1-acc-signout-btn {
  min-height: 36px !important;
  padding: 0 14px !important;
  font-size: 12.5px !important;
}

.u1-acc-signout-confirm {
  padding: 10px 11px;
  border-radius: 12px;
  background: rgba(127, 29, 29, 0.24);
  border: 1px solid rgba(248, 113, 113, 0.45);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-acc-signout-q {
  font-size: 12.5px;
  font-weight: 800;
  color: #fee2e2;
  line-height: 1.4;
  word-break: keep-all;
}

.u1-acc-signout-btns {
  display: flex;
  gap: 8px;
}

.u1-acc-signout-btns button {
  flex: 1;
}

/* Result Screen Cloud-Saved Corner Indicator */
.u1-result-ver-corner {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.u1-result-cloud-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  line-height: 1.2;
}

.u1-result-cloud-badge.ok {
  background: rgba(34, 197, 94, 0.16);
  border: 1px solid rgba(74, 222, 128, 0.45);
  color: #bbf7d0;
}

.u1-result-cloud-badge.err {
  background: rgba(239, 68, 68, 0.18);
  border: 1px solid rgba(248, 113, 113, 0.5);
  color: #fecaca;
}

/* ============================================================================
 * U1_41 Minimal Floating 3-Card Level-Up (25% Scrim, Zero Blur, Compact Cards)
 * ============================================================================ */
@keyframes u1-lu-rise-in {
  0% {
    opacity: 0;
    transform: translateY(22px) scale(0.95);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Hide behind-card coaching/callout/control overlays & dim Dash/Ult to 40% while Level-Up cards float */
html.u1-lu-open [data-e1-qi-hint],
html.u1-lu-open #move-guide-overlay,
html.u1-lu-open .u1-dlg-layer,
html.u1-lu-open .u1-coach-layer,
html.u1-lu-open .u1-swipe-guide,
html.u1-lu-open .u1-opening-ctrl-bar,
html.u1-lu-open .u1-banner-slot {
  opacity: 0 !important;
  visibility: hidden !important;
  pointer-events: none !important;
}

html.u1-lu-open .u1-elixir-btn,
html.u1-lu-open .u1-dash-btn,
html.u1-lu-open .u1-ult-btn {
  opacity: 0.4 !important;
  pointer-events: none !important;
}

.u1-lu-backdrop.u1-lu-floating {
  background: rgba(6, 8, 16, 0.25) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  justify-content: center !important;
  align-items: center !important;
  padding: 12px 10px !important;
  gap: 0 !important;
}

.u1-lu-float-cluster {
  position: relative;
  width: 100%;
  max-width: min(94vw, 396px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  transform: translateY(2vh);
}

.u1-lu-mini-context {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 11px;
  border-radius: 999px;
  background: rgba(15, 20, 34, 0.86);
  border: 1px solid rgba(255, 218, 130, 0.46);
  color: #ffefc4;
  font-size: 11.5px;
  font-weight: 800;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.42);
}

.u1-lu-mini-context.banish {
  border-color: rgba(248, 113, 113, 0.65);
  color: #fecaca;
}

.u1-lu-mini-context.branch {
  border-color: rgba(196, 146, 255, 0.6);
  color: #ede0ff;
}

.u1-lu-min-row {
  gap: 7px !important;
}

.u1-lu-min-row.count-2 {
  max-width: 280px;
}

.u1-lu-min-card {
  position: relative;
  min-height: 152px !important;
  max-height: 174px;
  padding: 12px 5px 9px !important;
  gap: 4px !important;
  border-radius: 16px !important;
  background: linear-gradient(180deg, rgba(20, 26, 44, 0.94), rgba(11, 15, 28, 0.96)) !important;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.56) !important;
  animation: u1-lu-rise-in 250ms var(--ease-spring) both !important;
  user-select: none;
  -webkit-touch-callout: none;
}

.u1-lu-min-card.is-hovered {
  transform: translateY(-6px);
  border-color: rgba(255, 224, 150, 0.78) !important;
  box-shadow:
    0 16px 32px rgba(0, 0, 0, 0.62),
    0 0 0 1.5px rgba(255, 224, 150, 0.52) !important;
}

.u1-lu-min-tags {
  position: absolute;
  top: 5px;
  right: 5px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  pointer-events: none;
}

.u1-lu-min-tag {
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 900;
  line-height: 1.25;
  white-space: nowrap;
}

.u1-lu-min-tag.rec {
  background: linear-gradient(180deg, #ffd87a, #e2a238);
  color: #1a1204;
}

.u1-lu-min-tag.own {
  background: rgba(245, 198, 108, 0.24);
  border: 1px solid rgba(255, 220, 130, 0.66);
  color: #ffeab0;
}

.u1-lu-min-card .u1-lu-orb-top {
  width: 44px !important;
  height: 44px !important;
  margin-top: 6px;
}

.u1-lu-min-card .u1-lu-name {
  font-size: clamp(11.5px, 3.15vw, 13.5px) !important;
  line-height: 1.22 !important;
  min-height: 2.44em;
  display: flex !important;
  align-items: center;
  justify-content: center;
}

.u1-lu-min-card .u1-lu-sum-short {
  font-size: clamp(10.5px, 2.85vw, 12px) !important;
  line-height: 1.2 !important;
  min-height: 1.25em !important;
  color: #cbd8f5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.u1-lu-min-card .u1-lu-sum-lv {
  margin-top: auto;
  font-size: clamp(10px, 2.7vw, 11.5px) !important;
  padding: 2px 7px;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 759px) and (max-height: 600px) {
  .u1-lu-min-card {
    padding: 10px 3px 7px !important;
  }

  .u1-lu-min-card .u1-lu-sum-short {
    font-size: 9.5px !important;
  }

  .u1-lu-min-card .u1-lu-sum-lv {
    font-size: 9px !important;
    padding: 1px 4px;
  }
}

/* On-Demand Floating Detail Speech-Bubble Above Cards */
.u1-lu-detail-bubble {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(100% + 10px);
  z-index: 8;
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(12, 16, 30, 0.96);
  border: 1px solid rgba(255, 218, 130, 0.48);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.62);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  text-align: center;
  pointer-events: none;
  animation: u1-confirm-pop 140ms var(--ease-spring) both;
}

.u1-lu-detail-bubble.is-hidden {
  display: none;
}

.u1-lu-detail-bubble::after {
  content: '';
  position: absolute;
  left: var(--u1-bubble-arrow-x, 50%);
  bottom: -6px;
  width: 10px;
  height: 10px;
  background: rgba(12, 16, 30, 0.96);
  border-right: 1px solid rgba(255, 218, 130, 0.48);
  border-bottom: 1px solid rgba(255, 218, 130, 0.48);
  transform: translateX(-50%) rotate(45deg);
}

.u1-lu-bubble-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 13.5px;
  color: #ffffff;
}

.u1-lu-bubble-sect {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
  font-size: 10.5px;
  font-weight: 800;
}

.u1-lu-bubble-sect.own {
  background: rgba(245, 198, 108, 0.22);
  color: #ffe8a3;
}

.u1-lu-bubble-desc {
  font-size: 12.5px;
  line-height: 1.42;
  color: #e2e8f0;
  max-width: 34ch;
  word-break: keep-all;
}

.u1-lu-bubble-pwr {
  font-size: 11.5px;
  color: #cbd8f5;
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
}

.u1-lu-bubble-pwr.own {
  background: rgba(245, 198, 108, 0.16);
  color: #ffeaa8;
}

.u1-lu-bubble-stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.u1-lu-bubble-stat {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.07);
  font-size: 11.5px;
  color: #cbd5e1;
}

.u1-lu-bubble-stat strong {
  color: #86efac;
  font-weight: 800;
}

.u1-lu-hold-hint {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 3px 11px;
  border-radius: 999px;
  background: rgba(10, 14, 26, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.44);
  font-size: 11px;
  font-weight: 800;
  color: #edf2ff;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

/* Compact Circular Reroll & Banish Buttons Below the 3 Cards */
.u1-lu-round-tools {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 2px;
}

.u1-lu-round-btn {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.24);
  background: rgba(14, 18, 32, 0.88);
  color: #f1f5f9;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.48);
  transition: transform 140ms var(--ease-spring), border-color 140ms ease, background 140ms ease;
}

.u1-lu-round-btn:hover:not(:disabled) {
  transform: translateY(-2px) scale(1.05);
  border-color: rgba(255, 220, 130, 0.72);
}

.u1-lu-round-btn:disabled,
.u1-lu-round-btn.depleted {
  opacity: 0.42;
  cursor: not-allowed;
}

.u1-lu-round-btn.active-banish {
  background: rgba(185, 28, 28, 0.88);
  border-color: #fca5a5;
  color: #ffffff;
}

.u1-lu-round-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 999px;
  background: #1e293b;
  border: 1px solid rgba(255, 220, 130, 0.65);
  color: #fff3c4;
  font-size: 10.5px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.u1-lu-round-orbs {
  position: absolute;
  left: 50%;
  bottom: -10px;
  transform: translateX(-50%);
  display: inline-flex;
  gap: 3px;
  pointer-events: none;
}

.u1-lu-orb-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.24);
}

.u1-lu-orb-dot.filled {
  background: #ffd87a;
  box-shadow: 0 0 5px rgba(255, 216, 122, 0.85);
}

/* PC Wide (>= 760px): Compact ~180x220px Floating Cards Centered Over Battlefield */
@media (min-width: 760px) and (min-height: 520px) {
  .u1-lu-backdrop.u1-lu-floating {
    justify-content: center !important;
    padding: 16px !important;
  }

  .u1-lu-float-cluster {
    max-width: 580px;
    transform: none;
  }

  .u1-lu-min-row {
    gap: 14px !important;
  }

  .u1-lu-min-row.count-2 {
    max-width: 390px;
  }

  .u1-lu-min-card {
    min-height: 214px !important;
    max-height: 230px;
    padding: 16px 12px 14px !important;
    gap: 7px !important;
    border-radius: 18px !important;
  }

  .u1-lu-min-card .u1-lu-orb-top {
    width: 54px !important;
    height: 54px !important;
    margin-top: 8px;
  }

  .u1-lu-min-card .u1-lu-name {
    font-size: 15.5px !important;
  }

  .u1-lu-min-card .u1-lu-sum-short {
    display: block !important;
    font-size: 12.5px !important;
  }

  .u1-lu-min-card .u1-lu-sum-lv {
    display: inline-block !important;
    font-size: 12px !important;
    padding: 3px 10px;
  }

  .u1-lu-min-tag {
    font-size: 10px;
    padding: 2px 6px;
  }

  .u1-lu-detail-bubble {
    max-width: 440px;
    margin: 0 auto;
  }
}

/* ============================================================================
 * 46. U1_42 3-Bar Ultimate Ring, Codex 3 Forms, & Level-Up '초식 강화' Badges
 * ============================================================================ */
.u1-ult-seg-svg {
  overflow: visible;
}

.u1-ult-seg-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.16);
  stroke-width: 4.5;
  stroke-linecap: round;
}

.u1-ult-seg-fill {
  fill: none;
  stroke: var(--sect-color, #f5c66c);
  stroke-width: 4.8;
  stroke-linecap: round;
  transition: stroke-dasharray 120ms ease, opacity 120ms ease;
}

.u1-ult-seg-fill.filled {
  stroke: #ffd87a;
  filter: drop-shadow(0 0 5px rgba(255, 214, 110, 0.82));
}

.u1-ult-btn.full-bars .u1-ult-seg-fill.filled {
  stroke: #ff9c54;
  filter: drop-shadow(0 0 7px rgba(255, 160, 80, 0.92));
}

.u1-ult-bar-pip {
  position: absolute;
  top: -3px;
  right: -3px;
  min-width: 21px;
  height: 21px;
  padding: 0 5px;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffe08a, #d89428);
  border: 1.5px solid #121622;
  color: #1c1204;
  font-size: 11px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.52);
  z-index: 3;
}

/* Codex Sect Ultimate 3-Form Showcase */
.u1-manual-ult-stages {
  margin-top: 6px;
  padding: 9px 10px;
  border-radius: 11px;
  background: rgba(245, 198, 108, 0.09);
  border: 1px solid rgba(255, 214, 122, 0.36);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-manual-ult-stages-title {
  font-size: 11.5px;
  font-weight: 900;
  color: #ffe8a3;
}

.u1-manual-ult-stage-row {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr);
  gap: 8px;
  align-items: start;
  padding-top: 4px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}

.u1-manual-ult-stage-row:first-of-type {
  padding-top: 0;
  border-top: none;
}

.u1-manual-ult-stage-badges {
  display: flex;
  flex-direction: column;
  gap: 3px;
  align-items: stretch;
}

.u1-manual-ult-stage-num {
  padding: 1px 5px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  color: #f8fafc;
  font-size: 10px;
  font-weight: 900;
  text-align: center;
}

.u1-manual-ult-role {
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 900;
  text-align: center;
}

.u1-manual-ult-role.role-sweep {
  background: rgba(56, 189, 248, 0.2);
  color: #bae6fd;
}

.u1-manual-ult-role.role-escape {
  background: rgba(52, 211, 153, 0.2);
  color: #a7f3d0;
}

.u1-manual-ult-role.role-finisher {
  background: rgba(248, 113, 113, 0.24);
  color: #fecaca;
}

.u1-manual-ult-stage-body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  font-size: 11.5px;
  line-height: 1.4;
  word-break: keep-all;
}

.u1-manual-ult-stage-body strong {
  color: #ffffff;
  font-weight: 800;
}

.u1-manual-ult-stage-body span {
  color: var(--text-secondary);
}

/* Level-Up Card '초식 강화' Highlight */
.u1-lu-min-tag.ult-upg {
  background: linear-gradient(180deg, #ff7b6b, #c73446);
  color: #fff8f0;
  border: 1px solid rgba(255, 218, 148, 0.65);
}

.u1-lu-sum-lv.sum-lv-ult {
  background: linear-gradient(90deg, rgba(220, 62, 78, 0.28), rgba(245, 198, 108, 0.26));
  border-color: rgba(255, 196, 118, 0.72);
  color: #ffefc2;
}

/* ============================================================================
 * 47. U1_44 Taller 3-Line Floating Cards + Separate '스킬 설명' Strip + 3D Flip
 * ============================================================================ */
.u1-lu-flip-cluster {
  gap: 8px;
}

.u1-lu-flip-row {
  align-items: start !important;
  overflow: visible !important;
  gap: 7px !important;
}

.u1-lu-card-col {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 4px;
  min-width: 0;
  z-index: 1;
  transition: transform 260ms var(--ease-spring), opacity 220ms ease;
  animation: u1-lu-rise-in 250ms var(--ease-spring) backwards;
}

.u1-lu-card-col.is-receded {
  opacity: 0.42;
  transform: scale(0.94);
  z-index: 1;
}

.u1-lu-card-col.is-flipped {
  z-index: 14;
}

.u1-lu-card-col.absorbing {
  transform: scale(1.06) translateY(-10px);
  opacity: 0.96;
  transition: transform 180ms var(--ease-spring), opacity 180ms ease;
}

.u1-lu-card-col.dimmed {
  opacity: 0.18;
  transform: scale(0.92);
  transition: transform 180ms ease, opacity 180ms ease;
}

.u1-lu-flip-stage {
  position: relative;
  width: 100%;
  height: 230px;
  perspective: 1000px;
}

.u1-lu-flip-inner {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transform: rotateY(0deg);
  transition:
    transform 350ms cubic-bezier(0.22, 1, 0.36, 1),
    width 280ms var(--ease-spring),
    height 280ms var(--ease-spring),
    top 280ms var(--ease-spring);
}

.u1-lu-card-col.align-center .u1-lu-flip-inner {
  left: 50%;
  transform: translateX(-50%) rotateY(0deg);
}

.u1-lu-card-col.align-right .u1-lu-flip-inner {
  left: auto;
  right: 0;
}

.u1-lu-card-col.is-flipped .u1-lu-flip-inner {
  width: clamp(180px, 50vw, 248px);
  height: 258px;
  top: -28px;
  transform: rotateY(180deg);
}

.u1-lu-card-col.align-center.is-flipped .u1-lu-flip-inner {
  width: clamp(180px, 50vw, 248px);
  height: 258px;
  top: -28px;
  transform: translateX(-50%) rotateY(180deg);
}

.u1-lu-card-col.align-right.is-flipped .u1-lu-flip-inner {
  width: clamp(180px, 50vw, 248px);
  height: 258px;
  top: -28px;
  transform: rotateY(180deg);
}

.u1-lu-face {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
  max-height: none !important;
  margin: 0 !important;
  animation: none !important;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.u1-lu-face-front {
  z-index: 2;
  pointer-events: auto;
  padding: 19px 5px 8px !important;
  gap: 3px !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: flex-start !important;
}

.u1-lu-face-front.is-hovered {
  transform: translateY(-5px);
}

.u1-lu-card-col.is-flipped .u1-lu-face-front {
  pointer-events: none;
  z-index: 1;
}

.u1-lu-face-front .u1-lu-orb-top {
  width: 44px !important;
  height: 44px !important;
  margin-top: 2px;
  flex-shrink: 0;
}

.u1-lu-face-front .u1-lu-name {
  font-size: clamp(11px, 3.05vw, 13px) !important;
  line-height: 1.2 !important;
  height: 2.4em;
  min-height: 2.4em;
  max-height: 2.4em;
  width: 100%;
  overflow: hidden;
  display: flex !important;
  align-items: center;
  justify-content: center;
  text-align: center;
  flex-shrink: 0;
}

.u1-lu-info-3lines {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}

.u1-lu-line1 {
  width: 100%;
  height: 15px;
  min-height: 15px !important;
  line-height: 15px !important;
  font-size: clamp(10px, 2.75vw, 11.5px) !important;
  font-weight: 700;
  color: #dbeafe;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-lu-line2 {
  width: 100%;
  height: 15px;
  line-height: 15px;
  font-size: clamp(9.5px, 2.6vw, 11px);
  font-weight: 600;
  color: #9fb4dc;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-lu-line3 {
  width: 100%;
  max-width: 100%;
  height: 21px;
  line-height: 17px !important;
  margin-top: 2px !important;
  padding: 1px 5px !important;
  font-size: clamp(9.5px, 2.6vw, 11px) !important;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-sizing: border-box;
}

.u1-lu-sum-pwr {
  margin-top: auto;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #cbd5e1;
  font-size: 9.5px;
  font-weight: 800;
  line-height: 1.25;
  flex-shrink: 0;
}

.u1-lu-sum-pwr.own {
  background: rgba(245, 198, 108, 0.2);
  border-color: rgba(255, 214, 122, 0.46);
  color: #ffe8a3;
}

/* Back Face (Detailed Effects, Scrollable Inside, Zero Cutoff) */
.u1-lu-face-back {
  z-index: 1;
  pointer-events: none;
  transform: rotateY(180deg);
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  justify-content: space-between !important;
  text-align: left !important;
  padding: 9px 9px 6px !important;
  gap: 5px !important;
  background: linear-gradient(180deg, rgba(16, 22, 40, 0.98), rgba(9, 13, 26, 0.99)) !important;
  border: 1.5px solid rgba(255, 216, 130, 0.56) !important;
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.72) !important;
  cursor: pointer;
}

.u1-lu-card-col.is-flipped .u1-lu-face-back {
  z-index: 3;
  pointer-events: auto;
}

.u1-lu-back-scroll {
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 216, 130, 0.35) transparent;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 0 1px 10px;
  font-size: 12px;
  line-height: 1.35;
  color: #e2e8f0;
  text-align: left;
}

.u1-lu-back-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  flex-wrap: wrap;
}

.u1-lu-back-name {
  font-size: 12.5px;
  font-weight: 900;
  color: #ffffff;
  line-height: 1.25;
  word-break: keep-all;
}

.u1-lu-back-head .u1-lu-lv-pill {
  font-size: 10px;
  padding: 1px 6px;
  line-height: 1.3;
}

.u1-lu-back-desc {
  font-size: 12px;
  line-height: 1.35;
  color: #dbe7fb;
  word-break: keep-all;
}

.u1-lu-back-stats {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 5px 6px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-lu-back-stat-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  line-height: 1.3;
}

.u1-lu-back-stat-row span {
  color: #a9bcdb;
  font-weight: 700;
}

.u1-lu-back-stat-row strong {
  color: #86efac;
  font-weight: 800;
  text-align: right;
}

.u1-lu-back-pwr {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
  line-height: 1.32;
  padding: 5px 7px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.07);
  color: #cbd8f5;
  word-break: keep-all;
}

.u1-lu-back-pwr-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.u1-lu-back-pwr-eq {
  font-size: 10.5px;
  color: #dce7ff;
  line-height: 1.3;
}

.u1-lu-back-pwr-src {
  font-size: 10px;
  color: #a9bde4;
  line-height: 1.28;
}

.u1-lu-back-pwr.own .u1-lu-back-pwr-eq {
  color: #ffefc4;
}

.u1-lu-back-pwr.own .u1-lu-back-pwr-src {
  color: rgba(255, 232, 163, 0.84);
}

.u1-lu-pwr-qbtn {
  flex-shrink: 0;
  pointer-events: auto;
}

.u1-lu-back-extra.res {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.u1-lu-back-extra.res strong {
  font-size: 11px;
  color: #f3e8ff;
}

.u1-lu-back-extra.res span {
  font-size: 10px;
  font-weight: 600;
  color: #d8b4fe;
}

.u1-help-source-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-help-source-row {
  display: grid;
  grid-template-columns: 98px minmax(0, 1fr);
  align-items: baseline;
  gap: 8px;
  font-size: 12px;
  line-height: 1.38;
  word-break: keep-all;
}

.u1-help-source-row strong {
  color: #ffe8a3;
  font-weight: 800;
  white-space: nowrap;
}

.u1-help-source-row span {
  color: #dbe7fb;
}

.u1-lu-back-pwr strong {
  color: #ffffff;
  font-weight: 800;
}

.u1-lu-back-pwr.own {
  background: rgba(245, 198, 108, 0.16);
  color: #ffe8a3;
}

.u1-lu-back-pwr.own strong {
  color: #ffeeb8;
}

.u1-lu-back-extra {
  font-size: 11px;
  line-height: 1.3;
  padding: 3px 6px;
  border-radius: 7px;
  background: rgba(167, 139, 250, 0.16);
  color: #e9d5ff;
  font-weight: 700;
  word-break: keep-all;
}

.u1-lu-back-extra.evo {
  background: rgba(251, 191, 36, 0.16);
  color: #fde68a;
}

.u1-lu-back-cta-hint {
  flex-shrink: 0;
  width: 100%;
  text-align: center;
  padding: 3px 6px;
  border-radius: 8px;
  background: rgba(255, 214, 122, 0.16);
  border: 1px solid rgba(255, 214, 122, 0.36);
  color: #ffeab0;
  font-size: 11px;
  font-weight: 800;
  line-height: 1.25;
}

/* Separate '스킬 설명' / '앞면으로' Strip Button Directly Below Each Card */
@keyframes u1-lu-strip-pulse {
  0%, 100% {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4), 0 0 0 0 rgba(147, 197, 253, 0.36);
    border-color: rgba(154, 186, 245, 0.42);
  }
  50% {
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.44), 0 0 0 3px rgba(147, 197, 253, 0.24);
    border-color: rgba(191, 219, 254, 0.78);
  }
}

.u1-lu-more-strip {
  width: 100%;
  min-height: 36px;
  height: 36px;
  padding: 0 5px;
  border-radius: 10px;
  background: rgba(22, 32, 54, 0.92);
  border: 1px solid rgba(154, 186, 245, 0.38);
  color: #dbeafe;
  font-size: clamp(10px, 2.75vw, 11.5px);
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.42);
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease, transform 140ms var(--ease-spring);
  user-select: none;
  -webkit-touch-callout: none;
}

.u1-lu-more-strip:hover {
  background: rgba(34, 48, 82, 0.96);
  border-color: rgba(191, 219, 254, 0.72);
  color: #ffffff;
}

.u1-lu-more-strip:active {
  transform: scale(0.97);
}

.u1-lu-more-strip.pulse-hint {
  animation: u1-lu-strip-pulse 1.9s ease-in-out infinite;
}

.u1-lu-card-col.is-flipped .u1-lu-more-strip {
  background: rgba(58, 42, 18, 0.95);
  border-color: rgba(255, 214, 122, 0.74);
  color: #ffeab0;
  animation: none;
}

/* Short-Height Mobile Guard (<= 600px height, e.g. 320x568 SE) */
@media (max-width: 759px) and (max-height: 600px) {
  .u1-lu-flip-stage {
    height: 196px;
  }

  .u1-lu-card-col.is-flipped .u1-lu-flip-inner,
  .u1-lu-card-col.align-center.is-flipped .u1-lu-flip-inner,
  .u1-lu-card-col.align-right.is-flipped .u1-lu-flip-inner {
    width: clamp(164px, 50vw, 224px);
    height: 222px;
    top: -26px;
  }

  .u1-lu-face-front {
    padding: 15px 3px 6px !important;
    gap: 2px !important;
  }

  .u1-lu-face-front .u1-lu-orb-top {
    width: 36px !important;
    height: 36px !important;
    margin-top: 0;
  }

  .u1-lu-face-front .u1-lu-name {
    font-size: 10.5px !important;
  }

  .u1-lu-line1,
  .u1-lu-line2 {
    height: 13px;
    min-height: 13px !important;
    line-height: 13px !important;
    font-size: 9px !important;
  }

  .u1-lu-line3 {
    height: 18px;
    line-height: 14px !important;
    font-size: 8.8px !important;
    padding: 1px 3px !important;
  }

  .u1-lu-sum-pwr {
    font-size: 8.5px;
    padding: 0 5px;
  }

  .u1-lu-more-strip {
    font-size: 9.5px;
    gap: 3px;
  }
}

/* PC Wide (>= 760px): ~184x276px Taller Cards + 236px Expanded Back */
@media (min-width: 760px) and (min-height: 520px) {
  .u1-lu-flip-row {
    gap: 14px !important;
  }

  .u1-lu-flip-stage {
    height: 276px;
  }

  .u1-lu-card-col.is-flipped .u1-lu-flip-inner,
  .u1-lu-card-col.align-center.is-flipped .u1-lu-flip-inner,
  .u1-lu-card-col.align-right.is-flipped .u1-lu-flip-inner {
    width: 244px;
    height: 294px;
    top: -18px;
  }

  .u1-lu-face-front {
    padding: 22px 10px 12px !important;
    gap: 6px !important;
  }

  .u1-lu-face-front .u1-lu-orb-top {
    width: 54px !important;
    height: 54px !important;
    margin-top: 4px;
  }

  .u1-lu-face-front .u1-lu-name {
    font-size: 15px !important;
  }

  .u1-lu-info-3lines {
    gap: 4px;
  }

  .u1-lu-line1 {
    height: 18px;
    min-height: 18px !important;
    line-height: 18px !important;
    font-size: 12.5px !important;
  }

  .u1-lu-line2 {
    height: 18px;
    line-height: 18px;
    font-size: 12px;
  }

  .u1-lu-line3 {
    height: 25px;
    line-height: 21px !important;
    font-size: 12px !important;
    padding: 2px 9px !important;
  }

  .u1-lu-sum-pwr {
    font-size: 10.5px;
    padding: 2px 8px;
  }

  .u1-lu-face-back {
    padding: 12px 12px 8px !important;
    gap: 7px !important;
  }

  .u1-lu-back-name {
    font-size: 14px;
  }

  .u1-lu-more-strip {
    min-height: 36px;
    height: 36px;
    font-size: 12px;
    gap: 5px;
  }
}

/* Reduce-Motion: Cross-Fade Front/Back Instead of 3D Spin */
.u1-root.reduce-motion .u1-lu-flip-inner,
.u1-root.reduce-motion .u1-lu-card-col.is-flipped .u1-lu-flip-inner,
.u1-root.reduce-motion .u1-lu-card-col.align-right.is-flipped .u1-lu-flip-inner {
  transform: none !important;
}

.u1-root.reduce-motion .u1-lu-card-col.align-center .u1-lu-flip-inner,
.u1-root.reduce-motion .u1-lu-card-col.align-center.is-flipped .u1-lu-flip-inner {
  transform: translateX(-50%) !important;
}

.u1-root.reduce-motion .u1-lu-face-back {
  transform: none !important;
  opacity: 0;
  visibility: hidden;
}

.u1-root.reduce-motion .u1-lu-card-col.is-flipped .u1-lu-face-front {
  opacity: 0;
  visibility: hidden;
}

.u1-root.reduce-motion .u1-lu-card-col.is-flipped .u1-lu-face-back {
  opacity: 1;
  visibility: visible;
}

@media (prefers-reduced-motion: reduce) {
  .u1-lu-flip-inner,
  .u1-lu-card-col.is-flipped .u1-lu-flip-inner,
  .u1-lu-card-col.align-right.is-flipped .u1-lu-flip-inner {
    transform: none !important;
  }

  .u1-lu-card-col.align-center .u1-lu-flip-inner,
  .u1-lu-card-col.align-center.is-flipped .u1-lu-flip-inner {
    transform: translateX(-50%) !important;
  }

  .u1-lu-face-back {
    transform: none !important;
    opacity: 0;
    visibility: hidden;
  }

  .u1-lu-card-col.is-flipped .u1-lu-face-front {
    opacity: 0;
    visibility: hidden;
  }

  .u1-lu-card-col.is-flipped .u1-lu-face-back {
    opacity: 1;
    visibility: visible;
  }
}

/* ============================================================================
 * 48. U1_43 Victory Auto-Continue CTA, 6s Circular Ring Countdown, Streak & Training Warning
 * ============================================================================ */
.u1-result-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: nowrap;
}

.u1-result-streak-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 208, 102, 0.22);
  border: 1px solid rgba(255, 214, 122, 0.72);
  color: #fff3c4;
  font-size: 11.5px;
  font-weight: 900;
  letter-spacing: 0.02em;
  white-space: nowrap;
  flex-shrink: 0;
}

.u1-result-streak-badge.hot {
  background: linear-gradient(90deg, rgba(236, 98, 64, 0.42), rgba(255, 204, 86, 0.34));
  border-color: rgba(255, 204, 102, 0.92);
  color: #fff8dc;
  box-shadow: 0 0 12px rgba(255, 178, 72, 0.38);
}

.u1-result-next-cta {
  display: flex !important;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 56px;
  padding: 8px 12px !important;
  text-align: left;
}

.u1-result-next-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-width: 0;
  gap: 1px;
}

.u1-result-next-main {
  font-size: clamp(12.2px, 3.35vw, 14.8px);
  font-weight: 900;
  line-height: 1.22;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  color: #ffffff;
}

.u1-result-countdown-sub {
  font-style: normal;
  font-size: 11px;
  font-weight: 800;
  line-height: 1.2;
  color: rgba(255, 245, 224, 0.92);
}

.u1-result-countdown-sub.muted {
  color: rgba(255, 238, 214, 0.84);
}

.u1-result-next-cta.is-paused .u1-result-countdown-sub {
  opacity: 0.85;
}

.u1-next-ring-wrap {
  position: relative;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.u1-next-ring-svg {
  width: 32px;
  height: 32px;
  display: block;
}

.u1-next-ring-track {
  fill: rgba(12, 8, 16, 0.28);
  stroke: rgba(255, 245, 224, 0.28);
  stroke-width: 3.2;
}

.u1-next-ring-fg {
  fill: none;
  stroke: #fff6db;
  stroke-width: 3.4;
  stroke-linecap: round;
  filter: drop-shadow(0 0 4px rgba(255, 236, 178, 0.65));
}

.u1-next-ring-num {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 900;
  color: #ffffff;
  line-height: 1;
}

.u1-result-secondary-row.cols-3 {
  display: grid;
  grid-template-columns: 1.18fr 1fr 0.9fr;
  gap: 7px;
  width: 100%;
}

.u1-result-secondary-row.cols-3 .u1-btn {
  min-height: 44px;
  padding: 6px 6px !important;
  font-size: clamp(11.5px, 3.1vw, 13px) !important;
  gap: 4px;
  white-space: nowrap;
}

.u1-result-sec-train.warn-emphasis {
  border-color: rgba(251, 191, 36, 0.72) !important;
  background: rgba(245, 158, 11, 0.2) !important;
  color: #fef3c7 !important;
  box-shadow: 0 0 14px rgba(245, 158, 11, 0.24);
}

.u1-result-sec-train.severe {
  border-color: rgba(251, 146, 60, 0.92) !important;
  background: linear-gradient(180deg, rgba(234, 88, 12, 0.34), rgba(180, 83, 9, 0.36)) !important;
  color: #fff7ed !important;
  box-shadow: 0 0 18px rgba(249, 115, 22, 0.38);
}

.u1-train-under-badge {
  position: absolute;
  top: -9px;
  left: 50%;
  transform: translateX(-50%);
  padding: 1px 6px;
  border-radius: 999px;
  background: linear-gradient(180deg, #fb923c, #dc2626);
  border: 1px solid rgba(255, 237, 213, 0.72);
  color: #ffffff;
  font-size: 9px;
  font-weight: 900;
  line-height: 1.25;
  white-space: nowrap;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.45);
  pointer-events: none;
}

.u1-result-train-warn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 11px;
  background: rgba(180, 62, 18, 0.28);
  border: 1px solid rgba(251, 146, 60, 0.65);
  color: #ffedd5;
  font-size: 11.5px;
  font-weight: 800;
  line-height: 1.3;
}

.u1-train-warn-pill {
  padding: 1px 7px;
  border-radius: 999px;
  background: #ea580c;
  color: #ffffff;
  font-size: 10px;
  font-weight: 900;
  white-space: nowrap;
}

.u1-result-next-locked {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #cbd5e1;
  font-size: 11.5px;
  font-weight: 700;
}

/* ============================================================================
 * 49. U1_45 Ranking Global-First, '나' Row Highlight, Pinned '내 순위 n위', Guest Google CTA
 * ============================================================================ */
.u1-rank-guest-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  margin-bottom: 8px;
  border-radius: 11px;
  background: rgba(59, 130, 246, 0.14);
  border: 1px solid rgba(147, 197, 253, 0.36);
}

.u1-rank-guest-text {
  font-size: 11.5px;
  font-weight: 700;
  color: #e0f2fe;
  line-height: 1.32;
  word-break: keep-all;
}

.u1-rank-google-btn {
  flex-shrink: 0;
  min-height: 30px !important;
  padding: 4px 9px !important;
  border-radius: 999px !important;
  background: #ffffff !important;
  color: #1f2937 !important;
  border: 1px solid rgba(255, 255, 255, 0.72) !important;
  font-size: 11px !important;
  font-weight: 800 !important;
  display: inline-flex !important;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

.u1-rank-row.is-me {
  background: linear-gradient(90deg, rgba(245, 198, 108, 0.2), rgba(245, 198, 108, 0.08)) !important;
  border-color: rgba(255, 214, 122, 0.72) !important;
  box-shadow: 0 0 14px rgba(245, 198, 108, 0.2);
}

.u1-rank-me-pill {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffe08a, #d89428);
  color: #1b1204;
  font-size: 9.5px;
  font-weight: 900;
  line-height: 1.25;
  white-space: nowrap;
}

.u1-rank-my-pinned.is-unranked {
  padding: 8px 12px;
}

.u1-rank-my-pinned .u1-rank-pinned-label strong {
  color: #ffe8a3;
  font-weight: 900;
}

/* ============================================================================
 * 50. U1_50 Generalized N-Cut Story, Ink Bleed, Brush Reveal, Dialogue Strip,
 *     Hero Opening Speech Bubble, Expanded Ending & '강호 이야기' Archive/Gallery
 * ============================================================================ */

/* Alternating Slow Ken Burns Pan & Zoom + Blurred Ink-Wash Fallback */
@keyframes u1-story-pan-a {
  0% { transform: scale(1.03) translate3d(-1.5%, 0%, 0); }
  100% { transform: scale(1.12) translate3d(1.5%, -1.8%, 0); }
}

@keyframes u1-story-pan-b {
  0% { transform: scale(1.06) translate3d(1.6%, -1%, 0); }
  100% { transform: scale(1.14) translate3d(-1.4%, 1.2%, 0); }
}

.u1-story-kenburns.pan-a {
  animation: u1-story-pan-a 11s ease-out forwards;
}

.u1-story-kenburns.pan-b {
  animation: u1-story-pan-b 11s ease-out forwards;
}

.u1-story-photo.is-blurred-ink {
  filter: blur(3px) brightness(0.72) saturate(0.95);
  transform: scale(1.04);
}

/* Ink-Bleed Cut Transition */
@keyframes u1-ink-bleed-fade {
  0% {
    opacity: 0.94;
    transform: scale(1.06);
  }
  100% {
    opacity: 0;
    transform: scale(1);
  }
}

.u1-story-ink-veil {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 4;
  opacity: 0;
  background: radial-gradient(circle at 50% 45%, rgba(6, 8, 16, 0.72) 0%, rgba(5, 7, 14, 0.96) 72%, #05070e 100%);
}

.u1-story-ink-veil.active {
  animation: u1-ink-bleed-fade 360ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

/* U1_56: Crisp fade-up sequential reveal (no clip-path right-edge glyph slicing!) */
@keyframes u1-brush-line-reveal {
  0% {
    opacity: 0;
    transform: translateY(6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.u1-story-v2 .u1-story-band {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px clamp(20px, 6vw, 26px) calc(22px + var(--safe-bottom));
  box-sizing: border-box;
}

.u1-story-v2 .u1-story-band-meta {
  width: 100%;
  margin-bottom: 10px;
}

.u1-story-brush-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: min(328px, 100%) !important;
  margin: 4px auto 2px !important;
  padding: 0 8px;
  box-sizing: border-box;
  text-align: center !important;
  font-family: var(--font-sans) !important;
  font-size: clamp(14.5px, 3.85vw, 16.5px) !important;
  font-weight: 600 !important;
  line-height: 1.56 !important;
  letter-spacing: -0.015em;
  word-break: keep-all;
  overflow-wrap: break-word;
  text-shadow: 0 2px 10px rgba(4, 6, 14, 0.72);
}

.u1-story-brush-line {
  display: block;
  width: 100%;
  padding: 0 4px;
  box-sizing: border-box;
  text-align: center;
  word-break: keep-all;
  overflow-wrap: break-word;
  text-wrap: balance;
  overflow: visible;
  opacity: 0;
  animation: u1-brush-line-reveal 360ms cubic-bezier(0.22, 1, 0.36, 1) var(--line-delay, 0ms) forwards;
}

.u1-story-brush-line.revealed {
  opacity: 1 !important;
  animation: none !important;
  transform: none !important;
}

.u1-story-step-num.is-epilogue {
  color: #ffe89e;
  letter-spacing: 0.04em;
}

.u1-story-speaker-tag {
  display: inline-flex;
  align-self: center;
  padding: 2px 10px;
  margin-bottom: 6px;
  border-radius: 999px;
  background: rgba(245, 198, 108, 0.2);
  border: 1px solid rgba(255, 214, 122, 0.56);
  color: #ffefc4;
  font-size: 11.5px;
  font-weight: 800;
}

.u1-story-final-btn {
  width: 100%;
  margin-top: 10px;
}

/* Hold-to-Skip Ring Indicator Inside Skip Button */
.u1-story-skip {
  display: inline-flex !important;
  align-items: center;
  gap: 5px;
}

.u1-story-hold-ring {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 0;
  opacity: 0;
  overflow: hidden;
  transition: width 140ms ease, opacity 140ms ease;
}

.u1-story-hold-ring.active {
  width: 18px;
  opacity: 1;
}

.u1-hold-ring-bg {
  fill: none;
  stroke: rgba(255, 255, 255, 0.25);
  stroke-width: 2.6;
}

.u1-hold-ring-fg {
  fill: none;
  stroke: #ffe08a;
  stroke-width: 2.8;
  stroke-linecap: round;
}

/* In-Run Non-Blocking Bottom Dialogue Strip & Hero Opening Speech Bubble */
.u1-dlg-layer {
  position: absolute;
  inset: 0;
  z-index: 26;
  pointer-events: none;
}

.u1-hero-speech-slot {
  position: absolute;
  top: calc(78px + var(--safe-top));
  left: 50%;
  transform: translateX(-50%);
  width: min(330px, calc(100% - 28px));
  display: flex;
  justify-content: center;
}

@keyframes u1-dlg-rise {
  0% { opacity: 0; transform: translateY(12px) scale(0.97); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

.u1-hero-speech {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 11px;
  border-radius: 14px;
  background: rgba(11, 15, 28, 0.88);
  border: 1px solid var(--speech-accent, rgba(255, 214, 122, 0.6));
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.52);
  animation: u1-dlg-rise 220ms var(--ease-spring) both;
  max-width: 100%;
}

.u1-hero-speech-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  border: 1.5px solid var(--speech-accent, #ffe08a);
  background: #14192a;
}

.u1-hero-speech-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.u1-hero-speech-who {
  font-size: 10.5px;
  font-weight: 800;
  color: #ffe8a3;
}

.u1-hero-speech-line {
  font-size: 12.5px;
  font-weight: 700;
  color: #f8fafc;
  line-height: 1.35;
  word-break: keep-all;
}

.u1-dlg-strip-slot {
  position: absolute;
  left: 50%;
  bottom: calc(96px + var(--safe-bottom));
  transform: translateX(-50%);
  width: min(364px, calc(100% - 20px));
  display: flex;
  justify-content: center;
}

.u1-dlg-strip {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 15px;
  background: linear-gradient(180deg, rgba(14, 17, 30, 0.94), rgba(8, 10, 20, 0.96));
  border: 1.5px solid var(--dlg-accent, #ff6b5b);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.65);
  animation: u1-dlg-rise 220ms var(--ease-spring) both;
}

.u1-dlg-portrait {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  border: 1.5px solid var(--dlg-accent, #ff6b5b);
  background: #131626;
}

.u1-dlg-portrait-img,
.u1-dlg-crest-svg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.u1-dlg-body {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.u1-dlg-head {
  display: flex;
  align-items: center;
  gap: 6px;
}

.u1-dlg-role {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 107, 91, 0.24);
  border: 1px solid var(--dlg-accent, #ff6b5b);
  color: #ffe8e2;
  font-size: 10px;
  font-weight: 900;
  white-space: nowrap;
}

.u1-dlg-strip.mood-defeat .u1-dlg-role {
  background: rgba(255, 209, 102, 0.22);
  color: #fff3c4;
}

.u1-dlg-name {
  font-size: 13px;
  font-weight: 900;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-dlg-text {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.38;
  color: #e2e8f0;
  word-break: keep-all;
  min-height: 2.76em;
}

/* True Ending Condition Card & Credits Scroll Polish */
.u1-true-ending-card {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 214, 122, 0.36);
  margin-bottom: 10px;
}

.u1-true-ending-card.unlocked {
  background: linear-gradient(135deg, rgba(245, 198, 108, 0.22), rgba(224, 92, 76, 0.14));
  border-color: rgba(255, 214, 122, 0.78);
}

.u1-true-ending-head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 4px;
  font-size: 13px;
  color: #ffffff;
}

.u1-true-ending-pill {
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(255, 214, 122, 0.22);
  border: 1px solid rgba(255, 214, 122, 0.56);
  color: #ffefc4;
  font-size: 10px;
  font-weight: 900;
  white-space: nowrap;
}

.u1-true-ending-desc {
  margin: 0;
  font-size: 12px;
  line-height: 1.42;
  color: #dbe7fb;
  word-break: keep-all;
}

.u1-credits-end-mark {
  text-align: center;
  padding: 16px 0 24px;
  font-size: 12px;
  font-weight: 800;
  color: rgba(255, 224, 150, 0.72);
  letter-spacing: 0.06em;
}

/* RecordsModal 5-Tab Bar & '강호 이야기' Story Archive + Character Gallery */
.u1-seg-5 {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 3px;
  padding: 3px;
}

.u1-seg-5 .u1-seg-pill-btn {
  padding: 6px 2px;
  font-size: clamp(10px, 2.7vw, 11.5px);
  white-space: nowrap;
}

.u1-story-arch-subtabs {
  display: flex;
  gap: 6px;
  margin-bottom: 10px;
}

.u1-story-v2 .u1-story-progress {
  display: flex !important;
  flex-wrap: nowrap !important;
  gap: 5px;
}

.u1-story-v2 .u1-story-prog-seg {
  flex: 1 1 0;
  min-width: 0;
}

.u1-gallery-cats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
  margin-bottom: 10px;
}

.u1-gallery-cat-pill {
  appearance: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  padding: 6px 4px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #cbd5e1;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;
}

.u1-gallery-cat-pill.active {
  background: rgba(245, 198, 108, 0.22);
  border-color: rgba(255, 214, 122, 0.72);
  color: #fff3c4;
}

.u1-story-arch-list,
.u1-gallery-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-story-arch-card {
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr);
  gap: 10px;
  padding: 9px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-story-arch-card.locked {
  opacity: 0.72;
}

.u1-story-arch-card.finale {
  border-color: rgba(255, 214, 122, 0.48);
  background: rgba(245, 198, 108, 0.09);
}

.u1-story-arch-thumb {
  width: 74px;
  height: 74px;
  border-radius: 10px;
  background: linear-gradient(160deg, #1b152a, #0e1220);
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding: 4px;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.u1-story-arch-thumb.finale-thumb {
  background: linear-gradient(160deg, #692b3d, #d88f54);
}

.u1-story-arch-order {
  padding: 1px 6px;
  border-radius: 6px;
  background: rgba(8, 11, 20, 0.84);
  color: #ffefc4;
  font-size: 10.5px;
  font-weight: 900;
}

.u1-story-arch-body {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.u1-story-arch-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 13.5px;
  color: #ffffff;
}

.u1-story-arch-desc {
  font-size: 12px;
  line-height: 1.4;
  color: var(--text-secondary);
  word-break: keep-all;
}

.u1-story-arch-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

.u1-story-replay-btn {
  min-height: 30px !important;
  padding: 4px 9px !important;
  font-size: 11px !important;
  gap: 4px;
}

.u1-story-lock-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-muted);
  font-size: 11px;
  font-weight: 700;
}

.u1-gallery-card {
  display: grid;
  grid-template-columns: 54px minmax(0, 1fr);
  gap: 10px;
  padding: 9px 10px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-gallery-card.met {
  border-color: color-mix(in srgb, var(--gal-accent, #ffe08a) 38%, rgba(255, 255, 255, 0.12));
}

.u1-gallery-card.locked {
  opacity: 0.68;
}

.u1-gallery-portrait {
  width: 54px;
  height: 54px;
  border-radius: 12px;
  overflow: hidden;
  background: #131829;
  border: 1.5px solid var(--gal-accent, rgba(255, 255, 255, 0.18));
  display: flex;
  align-items: center;
  justify-content: center;
}

.u1-gallery-portrait.locked-sil {
  border-color: rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.36);
  font-size: 20px;
  font-weight: 900;
}

.u1-gallery-portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.u1-gallery-portrait-glyph {
  font-size: 22px;
  font-weight: 900;
}

.u1-gallery-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.u1-gallery-head {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.u1-gallery-head strong {
  font-size: 13.5px;
  font-weight: 800;
  color: #ffffff;
}

.u1-gallery-role {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #dbeafe;
  font-size: 10px;
  font-weight: 800;
}

.u1-gallery-place {
  font-size: 11px;
  font-weight: 700;
  color: #ffe299;
}

.u1-gallery-bio {
  font-size: 12px;
  line-height: 1.4;
  color: #cbd5e1;
  word-break: keep-all;
}

.u1-gallery-quote {
  font-size: 11.5px;
  line-height: 1.38;
  color: #fde68a;
  font-style: italic;
  word-break: keep-all;
}

.u1-gallery-hint {
  font-size: 12px;
  line-height: 1.4;
  color: var(--text-muted);
  word-break: keep-all;
}

/* =====================================================================
 * U1_T1..T4 Tournament ('비무대회') Mobile-First (360~412px) Styles
 * ===================================================================== */
.u1-title-cta-row {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 8px;
  width: 100%;
}

.u1-title-cta-row .u1-title-start-btn {
  width: 100%;
  margin: 0;
}

.u1-title-tourney-btn {
  min-height: 54px;
  padding: 8px 10px !important;
  border-color: rgba(255, 214, 122, 0.48) !important;
  background: linear-gradient(135deg, rgba(245, 198, 108, 0.18), rgba(22, 27, 46, 0.88)) !important;
  color: #fff3c4 !important;
  gap: 7px;
}

.u1-title-tourney-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.15;
  text-align: left;
}

.u1-title-tourney-copy strong {
  font-size: 14px;
  font-weight: 900;
  color: #fff7dc;
}

.u1-title-tourney-copy em {
  font-style: normal;
  font-size: 10px;
  font-weight: 700;
  color: #fcd34d;
  opacity: 0.92;
}

.u1-tr-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 16px;
}

.u1-tr-body > * {
  flex-shrink: 0;
}

.u1-tr-fair-banner {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 9px 12px;
  border-radius: 13px;
  background: linear-gradient(135deg, rgba(245, 198, 108, 0.16), rgba(56, 189, 248, 0.1));
  border: 1px solid rgba(255, 214, 122, 0.44);
}

.u1-tr-fair-banner strong {
  font-size: 13px;
  font-weight: 900;
  color: #ffefc4;
}

.u1-tr-fair-banner span {
  font-size: 11px;
  color: #dbeafe;
  line-height: 1.35;
}

.u1-tr-sect-strip {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding: 2px 0 4px;
  scrollbar-width: none;
}

.u1-tr-sect-strip::-webkit-scrollbar { display: none; }

.u1-tr-sect-chip {
  appearance: none;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #dbeafe;
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
}

.u1-tr-sect-chip.active {
  background: color-mix(in srgb, var(--chip-c, #e58aa5) 28%, rgba(16, 20, 34, 0.92));
  border-color: var(--chip-c, #e58aa5);
  color: #ffffff;
}

.u1-tr-seal-dot {
  font-style: normal;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #dc2626;
  color: #fff7dc;
  font-size: 9px;
  font-weight: 900;
}

.u1-tr-card {
  padding: 11px;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.11);
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.u1-tr-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13.5px;
  color: #ffffff;
}

.u1-tr-round-track {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.u1-tr-round-step {
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-muted);
  font-size: 10.5px;
  font-weight: 800;
}

.u1-tr-round-step.active {
  background: rgba(245, 198, 108, 0.26);
  border: 1px solid rgba(255, 214, 122, 0.72);
  color: #fff3c4;
}

.u1-tr-round-step.done {
  background: rgba(52, 211, 153, 0.2);
  color: #a7f3d0;
}

.u1-tr-round-arrow {
  color: rgba(255, 255, 255, 0.35);
  font-size: 11px;
}

.u1-tr-bracket-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 8px;
}

.u1-tr-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.u1-tr-col-label {
  font-size: 10.5px;
  font-weight: 800;
  color: var(--text-muted);
  padding-left: 2px;
}

.u1-tr-col-label.active { color: #fde68a; }

.u1-tr-match-box,
.u1-tr-final-box {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 5px;
  border-radius: 10px;
  background: rgba(8, 11, 22, 0.56);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-tr-match-box.current,
.u1-tr-final-box.current {
  border-color: rgba(255, 214, 122, 0.7);
  background: rgba(245, 198, 108, 0.08);
}

.u1-tr-final-tag {
  font-size: 10px;
  font-weight: 900;
  color: #fcd34d;
  padding-left: 2px;
}

.u1-tr-slot {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 5px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.04);
  min-width: 0;
}

.u1-tr-slot.is-player {
  background: color-mix(in srgb, var(--slot-c, #e58aa5) 22%, rgba(255, 255, 255, 0.06));
  border: 1px solid color-mix(in srgb, var(--slot-c, #e58aa5) 56%, transparent);
}

.u1-tr-slot.is-out { opacity: 0.42; }
.u1-tr-slot.tbd { color: var(--text-muted); font-size: 10.5px; justify-content: center; }

.u1-tr-slot-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--slot-c, #94a3b8);
  flex-shrink: 0;
}

.u1-tr-slot-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: 1.18;
}

.u1-tr-slot-name {
  font-size: 11px;
  font-weight: 800;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-tr-slot-title {
  font-size: 9.5px;
  color: #cbd5e1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-tr-tier-pill {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(248, 113, 113, 0.45);
  color: #fecaca;
  font-size: 10.5px;
  font-weight: 800;
  white-space: nowrap;
}

.u1-tr-opp-hero {
  display: flex;
  align-items: center;
  gap: 10px;
}

.u1-tr-opp-av,
.u1-tr-swap-opp-av {
  width: 52px;
  height: 52px;
  border-radius: 13px;
  overflow: hidden;
  flex-shrink: 0;
  border: 1.5px solid var(--opp-c, #f87171);
  background: #131829;
}

.u1-tr-opp-copy { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 2px; }
.u1-tr-opp-name-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.u1-tr-opp-name-row strong { font-size: 14px; font-weight: 900; color: #ffffff; }
.u1-tr-opp-title { font-size: 10.5px; font-weight: 800; color: #fde68a; background: rgba(245, 198, 108, 0.16); padding: 1px 6px; border-radius: 999px; }
.u1-tr-opp-sect { font-size: 11px; color: #94a3b8; font-weight: 700; }
.u1-tr-opp-quote { font-size: 11.5px; color: #fde68a; font-style: italic; word-break: keep-all; line-height: 1.35; }
.u1-tr-opp-style { margin: 0; font-size: 12px; color: #dbeafe; line-height: 1.4; word-break: keep-all; }

.u1-tr-opp-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.u1-tr-opp-skill,
.u1-tr-loadout-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 11px;
  font-weight: 700;
  color: #f1f5f9;
}

.u1-tr-swap-opp {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid color-mix(in srgb, var(--opp-c, #f87171) 44%, rgba(255, 255, 255, 0.1));
}

.u1-tr-swap-opp-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 12.5px; color: #ffffff; }
.u1-tr-swap-opp-desc { font-size: 11px; color: #cbd5e1; margin-top: 2px; word-break: keep-all; }

.u1-tr-loadout-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-tr-loadout-slots { display: flex; flex-wrap: wrap; gap: 5px; min-width: 0; flex: 1; }
.u1-tr-rec-btn { min-height: 32px !important; padding: 5px 9px !important; font-size: 11px !important; white-space: nowrap; }

.u1-tr-skill-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-tr-skill-card {
  appearance: none;
  width: 100%;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.11);
  color: #ffffff;
  cursor: pointer;
}

.u1-tr-skill-card.selected {
  background: rgba(245, 198, 108, 0.15);
  border-color: rgba(255, 214, 122, 0.72);
}

.u1-tr-skill-ico { flex-shrink: 0; }
.u1-tr-skill-copy { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 2px; }
.u1-tr-skill-head { display: flex; align-items: center; gap: 6px; font-size: 13px; }
.u1-tr-lv-badge { padding: 1px 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.1); font-size: 10px; font-weight: 800; color: #fde68a; }
.u1-tr-skill-desc { font-size: 11px; color: #cbd5e1; line-height: 1.35; word-break: keep-all; }

.u1-tr-check-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.24);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 900;
  color: #0b0e18;
  flex-shrink: 0;
}

.u1-tr-skill-card.selected .u1-tr-check-dot {
  background: #fde047;
  border-color: #fde047;
}

/* U1_T3: 1v1 Duel Dedicated HUD */
.u1-tr-hud {
  position: absolute;
  inset: 0;
  z-index: 28;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
  padding: calc(10px + var(--safe-top)) 10px calc(18px + var(--safe-bottom));
}

.u1-tr-hud-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 74px minmax(0, 1fr);
  align-items: start;
  gap: 6px;
  pointer-events: auto;
}

.u1-tr-fighter {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 7px 8px;
  border-radius: 12px;
  background: rgba(10, 13, 24, 0.86);
  border: 1px solid color-mix(in srgb, var(--f-c, #e58aa5) 48%, rgba(255, 255, 255, 0.12));
}

.u1-tr-f-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  font-size: 11px;
  font-weight: 800;
  color: #ffffff;
}

.u1-tr-f-name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.u1-tr-f-hpnum { font-size: 10.5px; color: #fde68a; }

.u1-tr-hp-track {
  height: 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.u1-tr-hp-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--f-c, #ef4444), #fde047);
  transition: width 160ms ease;
}

.u1-tr-fighter.right .u1-tr-hp-fill { margin-left: auto; }

.u1-tr-ult-track {
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.u1-tr-ult-fill {
  height: 100%;
  background: linear-gradient(90deg, #38bdf8, #fde047);
  transition: width 160ms ease;
}

.u1-tr-clock-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 5px 4px;
  border-radius: 12px;
  background: rgba(10, 13, 24, 0.9);
  border: 1px solid rgba(255, 214, 122, 0.44);
}

.u1-tr-round-pill {
  font-size: 10px;
  font-weight: 900;
  color: #fde68a;
}

.u1-tr-clock-num {
  font-size: 20px;
  font-weight: 900;
  line-height: 1.05;
  color: #ffffff;
}

.u1-tr-clock-num.urgent { color: #f87171; }
.u1-tr-clock-num.overtime { font-size: 13px; color: #fb923c; }

.u1-tr-exit-mini {
  appearance: none;
  border: 0;
  background: rgba(255, 255, 255, 0.1);
  color: #cbd5e1;
  font-size: 9.5px;
  font-weight: 700;
  border-radius: 6px;
  padding: 2px 6px;
  cursor: pointer;
}

.u1-tr-intro-banner {
  margin: 10px auto auto;
  width: min(340px, calc(100% - 12px));
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 14px;
  background: rgba(12, 15, 28, 0.92);
  border: 1.5px solid var(--opp-c, #f87171);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55);
  transition: opacity 220ms ease;
}

.u1-tr-intro-banner.is-hidden { opacity: 0; visibility: hidden; }
.u1-tr-intro-av { width: 40px; height: 40px; border-radius: 10px; overflow: hidden; flex-shrink: 0; }
.u1-tr-intro-copy { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.u1-tr-intro-copy strong { font-size: 12px; color: #fde68a; }
.u1-tr-intro-copy span { font-size: 12px; color: #f8fafc; word-break: keep-all; line-height: 1.35; }

.u1-tr-countdown-pop {
  position: absolute;
  top: 42%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-brush);
  font-size: 56px;
  color: #ffefc4;
  text-shadow: 0 6px 24px rgba(220, 38, 38, 0.72), 0 2px 0 #0b0e18;
}

.u1-tr-hud-actions {
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  gap: 12px;
  pointer-events: auto;
  padding-right: 4px;
}

.u1-tr-hud-actions .u1-orb-btn {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: rgba(12, 16, 30, 0.88);
  border: 2px solid rgba(125, 211, 252, 0.72);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.56);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  cursor: pointer;
}

.u1-tr-hud-actions .u1-ult-btn {
  width: 72px;
  height: 72px;
  border-color: rgba(255, 214, 122, 0.52);
}

.u1-tr-hud-actions .u1-ult-btn.ready {
  border-color: #fde047;
  box-shadow: 0 0 22px rgba(253, 224, 71, 0.45), 0 8px 22px rgba(0, 0, 0, 0.56);
}

.u1-tr-hud-actions .u1-orb-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
}

.u1-tr-hud-actions .u1-orb-label {
  font-size: 11px;
  font-weight: 800;
  color: #f8fafc;
}

/* QA-078: Engine-managed tournament HUD (controls + exit/continue strictly at bottom, 0 overlap with E1 canvas top HUD) */
.u1-tr-hud.is-engine-managed {
  justify-content: flex-end;
}

.u1-tr-engine-bottom {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.u1-tr-engine-continue-wrap {
  display: flex;
  justify-content: center;
  padding: 0 16px;
  pointer-events: auto;
}

.u1-tr-engine-ctrl-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
}

.u1-tr-exit-pill {
  appearance: none;
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 38px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(10, 14, 26, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #e2e8f0;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
}

.u1-tr-verdict-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(6, 8, 16, 0.74);
  backdrop-filter: blur(4px);
  pointer-events: auto;
  padding: 16px;
}

.u1-tr-verdict-card {
  width: min(332px, 100%);
  padding: 18px 16px;
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(22, 26, 44, 0.96), rgba(11, 14, 24, 0.98));
  border: 1.5px solid rgba(255, 214, 122, 0.56);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}

.u1-tr-verdict-stamp {
  font-family: var(--font-brush);
  font-size: 42px;
  line-height: 1;
  color: #ffefc4;
  text-shadow: 0 4px 18px rgba(239, 68, 68, 0.58);
}

.u1-tr-verdict-quote { margin: 0; font-size: 12.5px; color: #dbeafe; word-break: keep-all; line-height: 1.4; }
.u1-tr-verdict-compare { width: 100%; display: flex; flex-direction: column; gap: 5px; }
.u1-tr-vc-labels { display: flex; justify-content: space-between; font-size: 11.5px; color: #f8fafc; }
.u1-tr-vc-bars { display: flex; gap: 4px; height: 10px; border-radius: 999px; overflow: hidden; background: rgba(255, 255, 255, 0.1); }
.u1-tr-vc-left, .u1-tr-vc-right { height: 100%; border-radius: 999px; }
.u1-tr-verdict-btn { width: 100%; margin-top: 4px; }

/* U1_T4: Result, 10-Sect Seal Gallery, & Streak Ranking */
.u1-tr-result-hero {
  position: relative;
  padding: 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.14);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-align: center;
}

.u1-tr-result-hero.champion {
  background: linear-gradient(155deg, rgba(245, 198, 108, 0.2), rgba(220, 38, 38, 0.14));
  border-color: rgba(255, 214, 122, 0.72);
}

.u1-tr-seal-stamp {
  width: 58px;
  height: 58px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-brush);
  font-size: 24px;
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid rgba(255, 255, 255, 0.25);
  color: #cbd5e1;
}

.u1-tr-seal-stamp.lit {
  background: linear-gradient(145deg, #b91c1c, #dc2626);
  border-color: #fde047;
  color: #fff7dc;
  box-shadow: 0 8px 22px rgba(220, 38, 38, 0.48);
}

.u1-tr-result-title { margin: 0; font-size: 20px; font-weight: 900; color: #ffffff; }
.u1-tr-result-sect { font-size: 12.5px; color: #fde68a; font-weight: 700; }

.u1-tr-title-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(245, 198, 108, 0.22);
  border: 1px solid rgba(255, 214, 122, 0.6);
  color: #fff3c4;
  font-size: 11.5px;
  font-weight: 800;
}

.u1-tr-new-seal-banner {
  font-size: 12px;
  font-weight: 900;
  color: #86efac;
}

.u1-tr-reward-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: #dbeafe;
}

.u1-tr-reward-row.bonus strong { color: #fde047; }
.u1-tr-reward-row.total {
  padding-top: 7px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 14.5px;
  color: #ffffff;
}

.u1-tr-streak-line {
  display: flex;
  justify-content: space-between;
  gap: 6px;
  padding-top: 6px;
  font-size: 11.5px;
  color: #cbd5e1;
}

.u1-tr-streak-line strong { color: #ffefc4; }

.u1-tr-hist-list { display: flex; flex-direction: column; gap: 6px; }
.u1-tr-hist-row {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) auto;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  padding: 5px 7px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
}
.u1-tr-hist-round { font-weight: 800; color: #fde68a; }
.u1-tr-hist-opp { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #ffffff; }
.u1-tr-hist-res { color: #94a3b8; font-weight: 700; }
.u1-tr-hist-row.win .u1-tr-hist-res { color: #86efac; }
.u1-tr-hist-row.lose .u1-tr-hist-res { color: #fca5a5; }

/* Codex 10-Sect Seals Grid */
.u1-seal-summary-card {
  padding: 10px 12px;
  border-radius: 13px;
  background: rgba(245, 198, 108, 0.1);
  border: 1px solid rgba(255, 214, 122, 0.36);
  margin-bottom: 10px;
}
.u1-seal-summary-head { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: #fff3c4; }
.u1-seal-summary-meta { font-size: 11px; color: #dbeafe; margin-top: 3px; }

.u1-seal-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.u1-seal-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 8px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-seal-card.lit {
  background: color-mix(in srgb, var(--seal-c, #e58aa5) 18%, rgba(255, 255, 255, 0.06));
  border-color: color-mix(in srgb, var(--seal-c, #e58aa5) 62%, transparent);
}

.u1-seal-card.locked { opacity: 0.56; }

.u1-seal-emblem {
  width: 42px;
  height: 42px;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-brush);
  font-size: 19px;
  background: rgba(255, 255, 255, 0.08);
  border: 1.5px solid rgba(255, 255, 255, 0.18);
  color: #94a3b8;
}

.u1-seal-card.lit .u1-seal-emblem {
  background: linear-gradient(145deg, #b91c1c, #dc2626);
  border-color: #fde047;
  color: #fff7dc;
}

.u1-seal-sect { font-size: 12.5px; color: #ffffff; }
.u1-seal-state { font-size: 10.5px; color: #94a3b8; }
.u1-seal-card.lit .u1-seal-state { color: #fde68a; font-weight: 800; }

/* RankingModal Tournament Streak Summary & 5-Tab Fit */
.u1-rank-tr-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
  margin-bottom: 10px;
}

.u1-rank-tr-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 7px 4px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.u1-rank-tr-stat span { font-size: 10px; color: var(--text-muted); }
.u1-rank-tr-stat strong { font-size: 12.5px; font-weight: 900; color: #ffefc4; }

/* =====================================================================
   U1_64: Save Conflict Resolution Modal & Account Backup Restore Drawer
   ===================================================================== */
.u1-conflict-backdrop {
  background: rgba(8, 10, 18, 0.78);
  backdrop-filter: blur(8px);
}

.u1-conflict-panel {
  max-height: 92dvh;
}

.u1-conflict-head .u1-sheet-sub {
  margin-top: 4px;
  line-height: 1.45;
  word-break: keep-all;
}

.u1-conflict-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 4px;
}

.u1-conflict-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.u1-conflict-col {
  min-width: 0;
  padding: 11px 10px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.11);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-conflict-col.is-remote {
  background: rgba(96, 165, 250, 0.06);
  border-color: rgba(147, 197, 253, 0.22);
}

.u1-conflict-col-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px;
}

.u1-conflict-col-title {
  font-size: 13.5px;
  font-weight: 800;
  color: #f8fafc;
}

.u1-conflict-col-time {
  font-size: 10.5px;
  color: var(--text-muted);
  white-space: nowrap;
}

.u1-conflict-col-hint {
  font-size: 10.5px;
  color: var(--text-secondary);
  margin-top: -2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u1-conflict-metrics {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-conflict-metric-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  font-size: 12px;
}

.u1-conflict-metric-k {
  color: var(--text-muted);
  font-size: 11px;
  white-space: nowrap;
}

.u1-conflict-metric-v {
  color: #e2e8f0;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

.u1-conflict-metric-row.is-higher .u1-conflict-metric-v {
  color: #fde68a;
  font-weight: 800;
}

.u1-conflict-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-conflict-choice-btn {
  width: 100%;
  min-height: 52px;
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 2px;
  text-align: left;
}

.u1-conflict-btn-main {
  font-size: 14px;
  font-weight: 800;
  line-height: 1.25;
}

.u1-conflict-btn-sub {
  font-size: 11px;
  font-weight: 500;
  opacity: 0.86;
  line-height: 1.35;
  word-break: keep-all;
}

.u1-conflict-choice-btn.has-loss {
  border-color: rgba(251, 191, 36, 0.28);
}

.u1-conflict-choice-btn.has-loss .u1-conflict-btn-sub {
  color: #fde68a;
}

.u1-conflict-confirm-box {
  padding: 13px 12px;
  border-radius: 14px;
  background: rgba(239, 68, 68, 0.09);
  border: 1px solid rgba(248, 113, 113, 0.34);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-conflict-confirm-title {
  font-size: 14px;
  font-weight: 800;
  color: #fee2e2;
}

.u1-conflict-confirm-desc {
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: #e2e8f0;
  word-break: keep-all;
}

.u1-conflict-loss-list {
  margin: 0;
  padding: 8px 10px;
  list-style: none;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.24);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.u1-conflict-loss-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
}

.u1-conflict-loss-k {
  color: var(--text-muted);
}

.u1-conflict-loss-v {
  color: #cbd5e1;
}

.u1-conflict-loss-v strong {
  color: #fca5a5;
  font-weight: 800;
}

.u1-conflict-confirm-btns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-top: 2px;
}

.u1-conflict-confirm-btns .u1-btn {
  min-height: 44px;
  font-size: 13px;
}

/* Account Card Backup Restore Drawer (Settings -> Account & AccountModal) */
.u1-acc-backup-wrap {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-acc-backup-toggle {
  width: 100%;
  min-height: 38px;
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
}

.u1-acc-backup-toggle:active {
  transform: scale(0.99);
}

.u1-acc-backup-toggle-pill {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
  color: var(--text-secondary);
}

.u1-acc-backup-empty {
  padding: 10px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px dashed rgba(255, 255, 255, 0.12);
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--text-muted);
  word-break: keep-all;
}

.u1-acc-backup-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-acc-backup-item {
  padding: 9px 10px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-acc-backup-item.is-confirming {
  border-color: rgba(248, 113, 113, 0.36);
  background: rgba(239, 68, 68, 0.07);
}

.u1-acc-backup-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.u1-acc-backup-info {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.u1-acc-backup-title {
  font-size: 12.5px;
  font-weight: 700;
  color: #f1f5f9;
}

.u1-acc-backup-time {
  font-size: 11px;
  color: var(--text-muted);
}

.u1-acc-backup-summary {
  font-size: 11.5px;
  color: #cbd5e1;
  word-break: keep-all;
}

.u1-acc-backup-confirm {
  padding-top: 7px;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.u1-acc-backup-confirm-q {
  font-size: 11.5px;
  line-height: 1.4;
  color: #fecaca;
  word-break: keep-all;
}

.u1-acc-backup-confirm-btns {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}

@media (max-width: 375px) {
  .u1-conflict-col {
    padding: 9px 8px;
  }
  .u1-conflict-col-title {
    font-size: 13px;
  }
  .u1-conflict-metric-k,
  .u1-conflict-metric-v {
    font-size: 11px;
  }
}

/* =====================================================================
   U1_66: Character Select 5-Notch Bars, Weapon Pill, Sect Skill Block & Level-Up Gold Multiplier Pill
   ===================================================================== */
.u1-char-weapon-pill {
  display: inline-flex;
  align-items: center;
  margin-left: 6px;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 700;
  color: rgba(241, 245, 249, 0.88);
  background: rgba(255, 255, 255, 0.09);
  border: 1px solid rgba(255, 255, 255, 0.14);
  vertical-align: middle;
}

.u1-stat-bars-notched .u1-stat-bar-row {
  grid-template-columns: 46px minmax(0, 1fr) 16px;
  gap: 8px;
}

.u1-stat-notches {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 5px;
  height: 8px;
}

.u1-stat-notch {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: background-color 200ms ease, box-shadow 200ms ease;
}

.u1-stat-notch.filled {
  background: linear-gradient(90deg, var(--sect-color, #e58aa5), rgba(255, 236, 179, 0.92));
  border-color: rgba(255, 236, 179, 0.42);
  box-shadow: 0 0 8px var(--sect-glow, rgba(229, 138, 165, 0.42));
}

.u1-kit-block {
  margin-top: 2px;
  padding: 8px 9px 7px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.u1-kit-block-head {
  font-size: 10.5px;
  font-weight: 800;
  color: rgba(255, 232, 168, 0.92);
  letter-spacing: 0.02em;
}

.u1-kit-block .u1-kit-inline {
  margin-top: 0;
}

.u1-char-sect-mult-line {
  margin-top: 0;
  padding-top: 4px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  font-size: 12px;
  font-weight: 600;
  color: rgba(241, 245, 249, 0.92);
  justify-content: flex-start;
}

.u1-mult-gold {
  color: #facc15;
  font-weight: 900;
}

.u1-lu-sum-pwr-spacer {
  height: 20px;
  flex-shrink: 0;
}

.u1-lu-sum-pwr.own {
  background: linear-gradient(135deg, rgba(250, 204, 21, 0.24), rgba(245, 158, 11, 0.22));
  border: 1px solid rgba(250, 204, 21, 0.58);
  color: #fde047;
  font-weight: 900;
}

/* =====================================================================
   U1_70 HUB SCREEN ('강호 행로' — Between-Runs Central Base)
   ===================================================================== */
.u1-hub-screen {
  display: flex;
  flex-direction: column;
  height: 100%;
  background:
    radial-gradient(ellipse 90% 42% at 50% 6%, rgba(190, 40, 56, 0.26), transparent 68%),
    radial-gradient(ellipse 80% 50% at 50% 65%, rgba(245, 198, 108, 0.08), transparent 72%),
    linear-gradient(180deg, #0c101d 0%, #101627 52%, #0a0d18 100%);
}

.u1-hub-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 8px;
  flex-shrink: 0;
}

.u1-hub-hero-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1 1 auto;
  padding: 5px 10px 5px 5px;
  border-radius: 999px;
  background: rgba(18, 24, 42, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #fff;
  text-align: left;
  cursor: pointer;
}

.u1-hub-hero-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  overflow: hidden;
  border: 1.5px solid var(--sect-color, #e58aa5);
  box-shadow: 0 0 10px var(--sect-glow, rgba(229, 138, 165, 0.36));
  flex-shrink: 0;
}

.u1-hub-hero-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.2;
}

.u1-hub-hero-copy strong {
  font-size: 13px;
  font-weight: 800;
  color: #fff8ee;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-hub-hero-copy em {
  font-style: normal;
  font-size: 10.5px;
  font-weight: 700;
  color: rgba(245, 212, 146, 0.88);
  white-space: nowrap;
}

.u1-hub-top-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.u1-hub-silver {
  min-height: 34px;
  padding: 0 10px;
  font-size: 12px;
}

.u1-hub-icon-btn {
  width: 36px;
  height: 36px;
}

.u1-hub-road-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 16px 6px;
  flex-shrink: 0;
}

.u1-hub-road-title {
  font-family: var(--font-title);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fff3df;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.55);
}

.u1-hub-road-sub {
  font-size: 11px;
  font-weight: 600;
  color: rgba(203, 213, 225, 0.78);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-hub-road-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 8px 14px 16px;
  -webkit-overflow-scrolling: touch;
  mask-image: linear-gradient(180deg, transparent 0%, #000 5%, #000 94%, transparent 100%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 5%, #000 94%, transparent 100%);
}

.u1-hub-road-track {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 440px;
  margin: 0 auto;
  padding: 40px 0 210px;
}

.u1-hub-node-wrap {
  width: 100%;
  display: flex;
}

.u1-hub-node-wrap.align-left {
  justify-content: flex-start;
  padding-right: 14%;
}

.u1-hub-node-wrap.align-right {
  justify-content: flex-end;
  padding-left: 14%;
}

.u1-hub-node-wrap.is-active-wrap {
  justify-content: center;
  padding: 0;
}

.u1-hub-road-link {
  width: 100%;
  height: 22px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.u1-hub-road-stem {
  width: 3px;
  height: 100%;
  border-radius: 999px;
  background: repeating-linear-gradient(
    180deg,
    rgba(148, 163, 184, 0.34) 0 4px,
    transparent 4px 8px
  );
}

.u1-hub-road-link.is-lit .u1-hub-road-stem {
  width: 4px;
  background: linear-gradient(180deg, #fde047, #f59e0b);
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.65);
}

@keyframes u1HubRoadExtend {
  0% { transform: scaleY(0); transform-origin: bottom; opacity: 0.25; }
  100% { transform: scaleY(1); transform-origin: bottom; opacity: 1; }
}

@keyframes u1HubClearFlash {
  0% { box-shadow: 0 0 0 rgba(250, 204, 21, 0); transform: scale(0.98); }
  45% { box-shadow: 0 0 26px rgba(250, 204, 21, 0.85), inset 0 0 14px rgba(250, 204, 21, 0.35); transform: scale(1.02); }
  100% { box-shadow: 0 4px 16px rgba(245, 198, 108, 0.18); transform: scale(1); }
}

@keyframes u1HubActiveArrive {
  0% { transform: scale(0.97); border-color: rgba(250, 204, 21, 0.4); }
  65% { transform: scale(1.015); border-color: #fde047; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.52), 0 0 30px rgba(250, 204, 21, 0.55); }
  100% { transform: scale(1); border-color: rgba(250, 204, 21, 0.76); }
}

.u1-hub-node.is-just-cleared {
  animation: u1HubClearFlash 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.u1-hub-road-link.is-anim-lit .u1-hub-road-stem {
  animation: u1HubRoadExtend 0.56s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both;
}

.u1-hub-active-card.is-newly-reached {
  animation: u1HubActiveArrive 0.45s ease-out 0.45s both;
}

.u1-hub-node {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 10px 7px 7px;
  border-radius: 15px;
  background: rgba(18, 24, 42, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  text-align: left;
  cursor: pointer;
  transition: transform 0.16s ease, border-color 0.16s ease;
}

.u1-hub-node.is-cleared {
  background: linear-gradient(135deg, rgba(245, 198, 108, 0.16), rgba(18, 24, 42, 0.86));
  border-color: rgba(245, 198, 108, 0.5);
  box-shadow: 0 4px 16px rgba(245, 198, 108, 0.14);
}

.u1-hub-node.is-locked {
  opacity: 0.46;
  cursor: default;
  filter: grayscale(0.45);
}

.u1-hub-node-thumb {
  position: relative;
  width: 58px;
  height: 40px;
  border-radius: 10px;
  background-size: cover;
  background-position: center;
  border: 1px solid rgba(255, 255, 255, 0.18);
  flex-shrink: 0;
  overflow: hidden;
}

.u1-hub-node-lock {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(6, 10, 20, 0.56);
  color: rgba(226, 232, 240, 0.85);
}

.u1-hub-node-clear-mark {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fde047, #d97706);
  color: #1c1205;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
}

.u1-hub-node-info {
  min-width: 0;
  flex: 1 1 auto;
}

.u1-hub-node-order {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 800;
  color: rgba(203, 213, 225, 0.82);
}

.u1-hub-clear-tag {
  font-style: normal;
  font-size: 9.5px;
  font-weight: 900;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(250, 204, 21, 0.22);
  color: #fde047;
}

.u1-hub-open-tag {
  font-style: normal;
  font-size: 9.5px;
  font-weight: 800;
  color: #93c5fd;
}

.u1-hub-lock-tag {
  font-style: normal;
  font-size: 9.5px;
  font-weight: 700;
  color: rgba(148, 163, 184, 0.72);
}

.u1-hub-node-title {
  font-size: 13.5px;
  font-weight: 800;
  color: #fff6e8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Active (current challenge) hero chapter card on the road */
.u1-hub-active-card {
  position: relative;
  width: 100%;
  border-radius: 18px;
  overflow: hidden;
  border: 1.5px solid rgba(250, 204, 21, 0.76);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.52), 0 0 22px rgba(245, 198, 108, 0.24);
  min-height: 126px;
}

.u1-hub-active-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transform: scale(1.03);
}

.u1-hub-active-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10, 14, 28, 0.55) 0%,
    rgba(10, 14, 28, 0.78) 58%,
    rgba(10, 14, 28, 0.94) 100%
  );
}

.u1-hub-active-content {
  position: relative;
  z-index: 1;
  padding: 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.u1-hub-active-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.u1-hub-stage-pill.active {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  background: linear-gradient(135deg, #fde047, #f59e0b);
  color: #1c1205;
  font-size: 11px;
  font-weight: 900;
}

.u1-hub-mini-link {
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(15, 23, 42, 0.66);
  color: #f1f5f9;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  cursor: pointer;
}

.u1-hub-active-name {
  font-family: var(--font-title);
  font-size: 21px;
  font-weight: 700;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
  line-height: 1.18;
}

.u1-hub-active-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 700;
  color: rgba(226, 232, 240, 0.9);
}

.u1-hub-active-meta .warn {
  color: #fcd34d;
}

.u1-hub-dot-sep {
  opacity: 0.45;
}

.u1-hub-active-chips {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

.u1-hub-mode-chip {
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  color: #fff6e6;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  cursor: pointer;
}

.u1-hub-retry-tag {
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(239, 68, 68, 0.24);
  border: 1px solid rgba(248, 113, 113, 0.55);
  color: #fecaca;
}

/* Bottom fixed CTA + 5-button Hub dock */
.u1-hub-footer {
  flex-shrink: 0;
  padding: 8px 12px calc(10px + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(180deg, rgba(10, 14, 26, 0) 0%, rgba(10, 14, 26, 0.94) 22%, #0a0e1a 100%);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-hub-play-cta {
  width: 100%;
  min-height: 54px;
  padding: 8px 16px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.u1-hub-play-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.2;
}

.u1-hub-play-copy strong {
  font-size: 16px;
  font-weight: 900;
  color: #fff;
}

.u1-hub-play-copy em {
  font-style: normal;
  font-size: 11px;
  font-weight: 700;
  color: rgba(255, 245, 232, 0.88);
}

.u1-hub-dock {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
}

.u1-hub-dock-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 50px;
  padding: 6px 2px;
  border-radius: 13px;
  background: rgba(20, 26, 46, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #e2e8f0;
  font-size: 10.5px;
  font-weight: 800;
  white-space: nowrap;
  cursor: pointer;
}

.u1-hub-dock-btn.is-emphasis {
  border-color: rgba(250, 204, 21, 0.55);
  background: rgba(245, 198, 108, 0.14);
  color: #fef3c7;
}

.u1-hub-dock-ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #f5d08a;
}

.u1-hub-dock-dot {
  position: absolute;
  top: 5px;
  right: 7px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #facc15;
  box-shadow: 0 0 8px rgba(250, 204, 21, 0.85);
}

.u1-hub-dock-dot.warn {
  background: #fb7185;
  box-shadow: 0 0 8px rgba(251, 113, 133, 0.9);
}

.u1-hub-dock-badge {
  position: absolute;
  top: 3px;
  right: 4px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.25);
  border: 1px solid rgba(125, 211, 252, 0.55);
  color: #e0f2fe;
  font-size: 9.5px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* =====================================================================
   U1_68 ELIXIRS ('영약' — HUD Orb, Apothecary Tab, Companion Strip, Result Line)
   ===================================================================== */
.u1-elixir-btn {
  width: 42px;
  height: 42px;
  min-width: 40px;
  min-height: 40px;
  border: 1.5px solid color-mix(in srgb, var(--elixir-color, #ef4444) 72%, #ffffff);
  background: radial-gradient(
    circle at 32% 28%,
    color-mix(in srgb, var(--elixir-color, #ef4444) 36%, rgba(16, 22, 38, 0.85)),
    rgba(10, 15, 28, 0.88) 88%
  );
  box-shadow:
    0 6px 18px rgba(0, 0, 0, 0.45),
    0 0 12px color-mix(in srgb, var(--elixir-color, #ef4444) 34%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.u1-elixir-ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: color-mix(in srgb, var(--elixir-color, #ef4444) 45%, #ffffff);
  filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.55));
}

.u1-elixir-count-pip {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--elixir-color, #ef4444);
  border: 1.5px solid #0e1322;
  color: #ffffff;
  font-size: 10px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.48);
}

.u1-elixir-btn.is-used {
  opacity: 0.52;
  filter: grayscale(0.82);
  border-color: rgba(148, 163, 184, 0.35);
  background: rgba(12, 16, 28, 0.78);
  box-shadow: none;
  cursor: default;
}

.u1-elixir-used-label {
  font-size: 9px;
  font-weight: 900;
  color: rgba(203, 213, 225, 0.9);
  letter-spacing: -0.04em;
  line-height: 1;
}

.u1-orb-keycap.elixir {
  bottom: -7px;
  min-width: 18px;
  height: 15px;
  padding: 0 5px;
  font-size: 8.5px;
}

@media (max-width: 390px) {
  .u1-elixir-btn {
    width: 40px;
    height: 40px;
  }
}

/* Training Screen Tabs ('수련' | '약방' | '폐관수련') */
.u1-train-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  padding: 2px 14px 8px;
  flex-shrink: 0;
}

.u1-train-tab-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 36px;
  padding: 6px 6px;
  border-radius: 12px;
  background: rgba(20, 26, 44, 0.76);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(203, 213, 225, 0.82);
  font-size: 12.5px;
  font-weight: 800;
  white-space: nowrap;
  cursor: pointer;
}

.u1-train-tab-dot {
  position: absolute;
  top: 5px;
  right: 7px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #facc15;
  box-shadow: 0 0 8px rgba(250, 204, 21, 0.9);
}

.u1-train-tab-btn.active {
  background: linear-gradient(135deg, rgba(245, 198, 108, 0.24), rgba(224, 71, 66, 0.16));
  border-color: rgba(245, 198, 108, 0.6);
  color: #fff6e6;
  box-shadow: 0 4px 14px rgba(245, 198, 108, 0.14);
}

.u1-train-tab-badge {
  font-style: normal;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.24);
  color: #bae6fd;
  font-size: 10.5px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Apothecary ('약방') Cards */
.u1-apothecary-banner {
  margin: 0 0 10px;
  padding: 9px 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(226, 232, 240, 0.88);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  word-break: keep-all;
}

.u1-elixir-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.u1-elixir-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 16px;
  background: rgba(18, 24, 42, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.13);
  color: #f8fafc;
  text-align: left;
  cursor: pointer;
  transition: transform 0.14s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.u1-elixir-card.affordable {
  border-color: color-mix(in srgb, var(--elixir-color, #f59e0b) 52%, rgba(255, 255, 255, 0.2));
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.u1-elixir-card.unaffordable,
.u1-elixir-card.maxed {
  opacity: 0.72;
  cursor: default;
}

.u1-elixir-card-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.u1-elixir-card-ico {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: radial-gradient(
    circle at 35% 30%,
    color-mix(in srgb, var(--elixir-color, #ef4444) 36%, rgba(18, 24, 42, 0.9)),
    rgba(10, 14, 26, 0.94)
  );
  border: 1.5px solid color-mix(in srgb, var(--elixir-color, #ef4444) 68%, #ffffff);
  color: color-mix(in srgb, var(--elixir-color, #ef4444) 45%, #ffffff);
}

.u1-elixir-card-meta {
  min-width: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.u1-elixir-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.u1-elixir-card-name {
  font-size: 15px;
  font-weight: 900;
  color: #fff8ee;
}

.u1-elixir-owned-pill {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(203, 213, 225, 0.85);
  font-size: 11px;
  font-weight: 800;
  flex-shrink: 0;
}

.u1-elixir-owned-pill.has-stock {
  background: color-mix(in srgb, var(--elixir-color, #f59e0b) 24%, rgba(16, 22, 38, 0.8));
  border: 1px solid color-mix(in srgb, var(--elixir-color, #f59e0b) 58%, transparent);
  color: #fff6e6;
}

.u1-elixir-card-desc {
  font-size: 12.5px;
  font-weight: 600;
  color: rgba(226, 232, 240, 0.88);
  word-break: keep-all;
}

.u1-elixir-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.u1-elixir-max-tag {
  font-size: 11px;
  font-weight: 800;
  color: #fcd34d;
}

.u1-apothecary-foot {
  justify-content: center;
}

.u1-apothecary-foot-note {
  font-size: 11.5px;
  font-weight: 700;
  color: rgba(203, 213, 225, 0.82);
  text-align: center;
}

/* Companion Select 1-row '이번 판에 챙길 영약' picker */
.u1-comp-elixir-row {
  margin-top: 8px;
  padding: 9px 11px;
  border-radius: 14px;
  background: rgba(18, 24, 42, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.u1-comp-elixir-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.u1-comp-elixir-title {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 800;
  color: #f5d08a;
  flex-shrink: 0;
}

.u1-comp-elixir-effect {
  font-size: 11px;
  font-weight: 600;
  color: rgba(226, 232, 240, 0.84);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-comp-elixir-shop-link {
  border: none;
  background: transparent;
  color: #93c5fd;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  padding: 0;
}

.u1-comp-elixir-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
}

.u1-comp-elixir-pills::-webkit-scrollbar {
  display: none;
}

.u1-comp-elixir-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  min-height: 30px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(226, 232, 240, 0.86);
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
}

.u1-comp-elixir-pill.active {
  background: color-mix(in srgb, var(--elixir-color, #f59e0b) 24%, rgba(16, 22, 38, 0.92));
  border-color: color-mix(in srgb, var(--elixir-color, #f59e0b) 72%, #ffffff);
  color: #ffffff;
}

.u1-comp-elixir-pill em {
  font-style: normal;
  font-size: 10.5px;
  opacity: 0.9;
}

.u1-comp-elixir-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--elixir-color, #ef4444);
}

.u1-comp-elixir-empty {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: rgba(148, 163, 184, 0.88);
}

/* Result Screen 1-line Elixir status */
.u1-result-elixir-line {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 6px;
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(16, 22, 40, 0.78);
  border: 1px solid color-mix(in srgb, var(--elixir-color, #ef4444) 45%, rgba(255, 255, 255, 0.16));
  color: #e2e8f0;
  font-size: 11.5px;
  font-weight: 700;
}

.u1-result-elixir-line.is-kept {
  border-color: rgba(134, 239, 172, 0.45);
  color: #dcfce7;
}

.u1-result-elixir-ico {
  display: inline-flex;
  color: var(--elixir-color, #ef4444);
}

/* =====================================================================
   U1_69 SECLUDED MEDITATION ('폐관수련' — Multi-Slot, 10h Cap, Notify)
   ===================================================================== */
.u1-setting-warn-inline {
  color: #fca5a5;
  font-weight: 700;
}

.u1-sec-top-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
  padding: 8px 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(226, 232, 240, 0.88);
  font-size: 11.5px;
  font-weight: 700;
}

.u1-sec-slot-count {
  color: #fde047;
  font-weight: 900;
  flex-shrink: 0;
}

.u1-sec-notify-denied {
  margin-bottom: 10px;
  padding: 8px 12px;
  border-radius: 11px;
  background: rgba(239, 68, 68, 0.14);
  border: 1px solid rgba(248, 113, 113, 0.42);
  color: #fecaca;
  font-size: 11.5px;
  font-weight: 700;
}

.u1-sec-notify-prompt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
  padding: 9px 12px;
  border-radius: 12px;
  background: rgba(59, 130, 246, 0.16);
  border: 1px solid rgba(147, 197, 253, 0.45);
}

.u1-sec-notify-q {
  font-size: 12px;
  font-weight: 800;
  color: #e0f2fe;
}

.u1-sec-notify-btns {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.u1-sec-tiny-btn {
  min-height: 28px !important;
  padding: 4px 11px !important;
  font-size: 11.5px !important;
  border-radius: 999px !important;
}

.u1-sec-claim-banner {
  margin-bottom: 10px;
  padding: 10px 13px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(250, 204, 21, 0.2), rgba(245, 158, 11, 0.12));
  border: 1px solid rgba(250, 204, 21, 0.56);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.u1-sec-claim-xp {
  font-size: 13px;
  font-weight: 800;
  color: #fef9c3;
}

.u1-sec-claim-xp strong {
  color: #fde047;
  font-size: 15px;
  font-weight: 900;
}

.u1-sec-rankup-line {
  font-size: 12px;
  font-weight: 900;
  color: #fde047;
}

.u1-sec-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.u1-sec-slot {
  padding: 12px;
  border-radius: 16px;
  background: rgba(18, 24, 42, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.13);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.u1-sec-slot.is-active {
  border-color: color-mix(in srgb, var(--sect-color, #e58aa5) 54%, rgba(255, 255, 255, 0.16));
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.34);
}

.u1-sec-slot.is-full {
  border-color: rgba(250, 204, 21, 0.72);
  background: linear-gradient(145deg, rgba(245, 198, 108, 0.14), rgba(18, 24, 42, 0.92));
}

.u1-sec-slot.is-coming {
  opacity: 0.58;
}

.u1-sec-active-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.u1-sec-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--sect-color, #e58aa5);
  flex-shrink: 0;
}

.u1-sec-head-copy {
  min-width: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.u1-sec-head-name {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.u1-sec-head-name strong {
  font-size: 14px;
  font-weight: 900;
  color: #fff8ee;
}

.u1-sec-rank-pill {
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: #fde68a;
  font-size: 10.5px;
  font-weight: 800;
}

.u1-sec-mood-line {
  font-size: 11.5px;
  font-weight: 700;
  color: rgba(203, 213, 225, 0.88);
}

.u1-sec-swap-btn {
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.08);
  color: #e2e8f0;
  font-size: 11px;
  font-weight: 800;
  padding: 5px 9px;
  border-radius: 999px;
  cursor: pointer;
}

.u1-sec-prog-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.u1-sec-prog-top,
.u1-sec-prog-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 700;
  color: rgba(226, 232, 240, 0.9);
}

.u1-sec-elapsed strong {
  color: #fde047;
  font-weight: 900;
}

.u1-sec-rate {
  color: #93c5fd;
  font-size: 11px;
  font-weight: 800;
  flex-shrink: 0;
}

.u1-sec-bar-track {
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.u1-sec-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--sect-color, #e58aa5), #facc15);
  transition: width 0.35s ease;
}

.u1-sec-bar-fill.is-full {
  background: linear-gradient(90deg, #f59e0b, #fde047);
  box-shadow: 0 0 10px rgba(250, 204, 21, 0.65);
}

.u1-sec-remain {
  color: rgba(203, 213, 225, 0.82);
  font-size: 11px;
}

.u1-sec-cap-label {
  color: rgba(148, 163, 184, 0.78);
  font-size: 10.5px;
}

.u1-sec-actions {
  display: flex;
  gap: 8px;
}

.u1-sec-claim-btn {
  min-height: 38px !important;
  font-size: 13px !important;
  font-weight: 900 !important;
}

.u1-sec-empty-row,
.u1-sec-locked-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.u1-sec-empty-avatar,
.u1-sec-lock-ico {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px dashed rgba(255, 255, 255, 0.22);
  color: rgba(203, 213, 225, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.u1-sec-empty-copy,
.u1-sec-locked-copy {
  min-width: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.u1-sec-empty-copy strong,
.u1-sec-locked-copy strong {
  font-size: 13px;
  font-weight: 900;
  color: #f8fafc;
}

.u1-sec-empty-copy span,
.u1-sec-locked-copy span {
  font-size: 11px;
  font-weight: 600;
  color: rgba(148, 163, 184, 0.9);
  word-break: keep-all;
}

.u1-sec-enter-btn,
.u1-sec-expand-btn {
  flex-shrink: 0;
  min-height: 34px !important;
  padding: 6px 10px !important;
  font-size: 11.5px !important;
  font-weight: 800 !important;
  border-radius: 10px !important;
  white-space: nowrap;
}

.u1-sec-soon-pill {
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(148, 163, 184, 0.9);
  font-size: 11px;
  font-weight: 800;
}

.u1-sec-picker {
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.u1-sec-picker-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  font-weight: 800;
  color: #fde68a;
}

.u1-sec-picker-close {
  border: none;
  background: transparent;
  color: rgba(203, 213, 225, 0.8);
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
}

.u1-sec-picker-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.u1-sec-pick-chip {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 8px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  text-align: left;
  cursor: pointer;
}

.u1-sec-pick-chip.active {
  border-color: var(--sect-color, #facc15);
  background: color-mix(in srgb, var(--sect-color, #facc15) 20%, rgba(16, 22, 40, 0.9));
}

.u1-sec-pick-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  overflow: hidden;
  border: 1.5px solid var(--sect-color, #e58aa5);
  flex-shrink: 0;
}

.u1-sec-pick-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.2;
}

.u1-sec-pick-copy strong {
  font-size: 12px;
  font-weight: 800;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u1-sec-pick-copy em {
  font-style: normal;
  font-size: 10px;
  color: rgba(203, 213, 225, 0.76);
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
`;function gd(i,e,t,a,r,s,n,c,l){const u=l??Ka(t),g=ws(e,t),b=u.seclusion&&to(e,t),x=g||b,f=Ii(),m=!!e.dailyRecords[f.dateKey]?.cleared,v=!tr()&&!Nc(),w=Yn(),h=s?.serverLabel??a("ui.auth.serverLabel"),I=ft(),y=I.version||s?.buildVersion||"v0.005",B=I.label||"",q=n||c?.displayName||e.profile?.nickname||"무명객",$=c?.mode==="google"?`<button type="button" class="u1-title-nick-pill is-google" data-action="account" aria-label="구글 계정 연결됨 · ${o(q)} · 계정 정보 열기">
         <span class="u1-title-g-wrap" aria-hidden="true">${zi(14)}<span class="u1-acc-online-dot"></span></span>
         <span class="u1-title-nick-text">${o(q)}</span>
         <span class="u1-title-acc-state linked">연결됨</span>
       </button>`:`<button type="button" class="u1-title-nick-pill is-guest" data-action="account" aria-label="${o(a("ui.auth.guestTag"))} 계정 · ${o(q)} · 계정 정보 열기">
         <span class="u1-acc-guest-tag">${o(a("ui.auth.guestTag"))}</span>
         <span class="u1-title-nick-text">${o(q)}</span>
       </button>`,L=!e.settings.muted&&e.settings.bgmEnabled!==!1,C=!e.settings.muted&&e.settings.sfxEnabled!==!1,k=v?`
      <div class="u1-install-hint-bar" data-ref="installHint">
        <button type="button" class="u1-install-hint-main" data-action="install-hint" ${w?"":'aria-label="홈 화면에 추가 안내"'}>
          ${z("download",13)}
          <span>${o(a(w?"ui.pwa.installHintPrompt":"ui.pwa.installHintManual"))}</span>
          ${w?`<em class="u1-install-hint-pill">${o(a("ui.pwa.installNow"))}</em>`:""}
        </button>
        <button type="button" class="u1-install-hint-close" data-action="dismiss-install" aria-label="${o(a("ui.common.close"))}">×</button>
      </div>
    `:"";i.innerHTML=`
    <div class="u1-screen u1-title-screen">
      ${Xr()}
      <div class="u1-title-photo-slot" data-ref="titlePhotoSlot"></div>
      <div class="u1-title-scrim" aria-hidden="true"></div>

      <div class="u1-title-top-actions u1-title-top-2row">
        <div class="u1-title-top-row1">
          <div class="u1-title-ver-corner" aria-label="판본과 서버">
            <div class="u1-title-ver-line">
              <button type="button" class="u1-title-ver-btn u1-tabular-num" data-action="changelog" data-ref="titleVerNum" aria-label="판본 바뀐 점 보기">${o(y)}</button>
            </div>
            <div class="u1-title-build-meta-row">
              ${h?`<span class="u1-test-server-badge compact${h.includes("테스트")?"":" is-online"}">${o(h)}</span>`:""}
              <span class="u1-title-build-label u1-tabular-num" data-ref="titleBuildLabel" ${B?"":'style="display:none"'}>${o(B)}</span>
            </div>
          </div>
          <div class="u1-title-top-right-btns">
            <button type="button" class="u1-title-ranking-btn" data-action="ranking">
              ${z("trophy",14)}
              <span>${o(a("ui.ranking.title"))}</span>
            </button>
            <button type="button" class="u1-daily-pill-btn ${m?"done":""}" data-action="daily">
              ${z(m?"check":"ultimate",14)}
              <span>${o(a("ui.daily.titleChip"))}</span>
            </button>
          </div>
        </div>
        <div class="u1-title-top-row2">
          ${$}
          <div class="u1-quick-audio-row" role="group" aria-label="무공 도감과 도움말과 빠른 소리">
            <button
              type="button"
              class="u1-quick-help-pill manual"
              data-action="manual"
              aria-label="무공 도감"
            ><span>무공 도감</span></button>
            <button
              type="button"
              class="u1-quick-help-pill"
              data-action="help"
              aria-label="${o(a("ui.settings.openHelp"))}"
            ><span class="u1-help-q-dot" aria-hidden="true">?</span><span>${o(a("ui.settings.openHelp"))}</span></button>
            <button
              type="button"
              class="u1-quick-audio-btn ${L?"":"off"}"
              data-action="toggle-bgm"
              aria-pressed="${L}"
              aria-label="${o(`${a("ui.audio.bgmLabel")} ${a(L?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
              title="${o(a("ui.audio.bgmLabel"))}"
            >${z(L?"musicOn":"musicOff",16)}</button>
            <button
              type="button"
              class="u1-quick-audio-btn ${C?"":"off"}"
              data-action="toggle-sfx"
              aria-pressed="${C}"
              aria-label="${o(`${a("ui.audio.sfxLabel")} ${a(C?"ui.audio.stateOn":"ui.audio.stateOff")}`)}"
              title="${o(a("ui.audio.sfxLabel"))}"
            >${z(C?"sfxOn":"sfxOff",16)}</button>
          </div>
        </div>
      </div>

      <div class="u1-title-hero">
        <div class="u1-title-seal-mark">${o(a("ui.game.sealText"))}</div>
        <h1 class="u1-title-logo-main">${o(a("ui.game.titleMain"))}</h1>
        <div class="u1-title-logo-sub">${o(a("ui.game.titleSub"))}</div>
        ${(()=>{const S=a("ui.game.tagline")||"어둠이 가장 짙은 혈월 아래, 진짜 고수들의 밤이 시작된다.",E=S.indexOf(",");if(E>0&&E<S.length-1){const U=S.slice(0,E+1).trim(),H=S.slice(E+1).trim();return`
              <p class="u1-title-tagline u1-brush-tagline" aria-label="${o(S)}">
                <span class="u1-brush-line l1">${o(U)}</span>
                <span class="u1-brush-line l2">${o(H)}</span>
              </p>
            `}return`<p class="u1-title-tagline u1-brush-tagline"><span class="u1-brush-line l1">${o(S)}</span></p>`})()}
      </div>

      <div class="u1-title-lower">
        ${k}
        ${r.onTournament?`<div class="u1-title-cta-row">
                 <button type="button" class="u1-btn u1-btn-cta u1-title-start-btn" data-action="start">
                   ${z("play",20)}
                   <span>${o(a("ui.title.start"))}</span>
                 </button>
                 <button type="button" class="u1-btn u1-btn-glass u1-title-tourney-btn" data-action="tournament" aria-label="비무대회 1대1 토너먼트">
                   ${z("trophy",17)}
                   <span class="u1-title-tourney-copy">
                     <strong>비무대회</strong>
                     ${e.clearedStages.ch01?.cleared?'<em class="u1-tabular-num">1대1 8강</em>':"<em>1장 이후 권장</em>"}
                   </span>
                 </button>
               </div>`:`<button type="button" class="u1-btn u1-btn-cta u1-title-start-btn" data-action="start">
                 ${z("play",20)}
                 <span>${o(a("ui.title.start"))}</span>
               </button>`}

        <nav class="u1-dock" aria-label="주 메뉴">
          <button type="button" class="u1-dock-item active" data-action="start">
            ${z("plumSword",20)}
            <span>${o(a("ui.title.tabPlay"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="training">
            ${z("training",20)}
            <span>${o(a("ui.title.training"))}</span>
            ${x?`<span class="u1-dock-badge ${b?"is-seclusion-full":""}" data-ref="titleTrainingDot" aria-label="${b?"폐관수련 가득 참":"강화 가능"}"></span>`:""}
          </button>
          <button type="button" class="u1-dock-item" data-action="records">
            ${z("records",20)}
            <span>${o(a("ui.title.records"))}</span>
          </button>
          <button type="button" class="u1-dock-item" data-action="settings">
            ${z("settings",20)}
            <span>${o(a("ui.title.settings"))}</span>
          </button>
        </nav>
      </div>
    </div>
  `;const P=i.querySelector(".u1-title-screen");P&&window.setTimeout(()=>{P.isConnected&&P.classList.add("moon-lit")},1600);const D=i.querySelector('[data-ref="titlePhotoSlot"]');Et(()=>{if(!D||!D.isConnected)return;const S=me("title");if(!S||D.querySelector("img"))return;const E=document.createElement("img");E.className="u1-title-bg-photo",E.alt="",E.decoding="async",E.onload=()=>E.classList.add("loaded"),E.onerror=()=>E.remove(),E.src=S,D.appendChild(E)}),i.querySelectorAll('[data-action="start"]').forEach(S=>{S.addEventListener("click",r.onStart)}),i.querySelector('[data-action="tournament"]')?.addEventListener("click",()=>{r.onTournament?.()}),i.querySelector('[data-action="training"]')?.addEventListener("click",r.onTraining),i.querySelector('[data-action="records"]')?.addEventListener("click",r.onRecords),i.querySelector('[data-action="ranking"]')?.addEventListener("click",r.onRanking),i.querySelector('[data-action="daily"]')?.addEventListener("click",r.onDaily),i.querySelector('[data-action="manual"]')?.addEventListener("click",()=>r.onManual?.()),i.querySelector('[data-action="help"]')?.addEventListener("click",()=>r.onHelp?.()),i.querySelector('[data-action="changelog"]')?.addEventListener("click",()=>r.onOpenChangelog?.());const F=i.querySelector('[data-ref="titleVerNum"]'),_=i.querySelector('[data-ref="titleBuildLabel"]');El(S=>{F&&F.isConnected&&(F.textContent=S.version),_&&_.isConnected&&S.label&&(_.textContent=S.label,_.style.display="")}),i.querySelector('[data-action="toggle-bgm"]')?.addEventListener("click",()=>r.onToggleBgm?.()),i.querySelector('[data-action="toggle-sfx"]')?.addEventListener("click",()=>r.onToggleSfx?.()),i.querySelectorAll('[data-action="settings"]').forEach(S=>{S.addEventListener("click",r.onSettings)}),i.querySelector('[data-action="account"]')?.addEventListener("click",()=>{r.onOpenAccount?r.onOpenAccount():r.onSettings()}),i.querySelector('[data-action="dismiss-install"]')?.addEventListener("click",()=>{Vn(),i.querySelector('[data-ref="installHint"]')?.remove()}),i.querySelector('[data-action="install-hint"]')?.addEventListener("click",()=>{Yn()?ar().then(S=>{S==="accepted"&&(Vn(),i.querySelector('[data-ref="installHint"]')?.remove())}):r.onSettings()})}class fd{el;callbacks;visible=!1;engineManaged=!1;introShownKey="";introHideTimer=null;constructor(e){this.callbacks=e,this.el=document.createElement("div"),this.el.className="u1-tr-hud",this.el.style.display="none"}setEngineManaged(e){this.engineManaged=e,this.el.classList.toggle("is-engine-managed",e)}isVisible(){return this.visible}hide(){this.visible=!1,this.engineManaged=!1,this.el.classList.remove("is-engine-managed"),this.introShownKey="",this.introHideTimer!==null&&(window.clearTimeout(this.introHideTimer),this.introHideTimer=null),this.el.style.display="none",this.el.innerHTML=""}update(e){this.visible=!0,this.el.style.display="flex";const t=Math.max(0,Math.min(100,Math.round(e.playerHp/Math.max(1,e.playerMaxHp)*100))),a=Math.max(0,Math.min(100,Math.round(e.opponentHp/Math.max(1,e.opponentMaxHp)*100))),r=Math.max(0,Math.min(100,Math.round(e.playerUltPct))),s=Math.max(0,Math.min(100,Math.round(e.opponentUltPct))),n=Math.max(0,Math.ceil(e.timeRemainingSec)),c=n<=15&&!e.isOvertime,l=`${e.roundId}:${e.opponentSectId}`;let u=!1;this.introShownKey!==l&&(this.introShownKey=l,u=!0,this.introHideTimer!==null&&window.clearTimeout(this.introHideTimer),this.introHideTimer=window.setTimeout(()=>{this.el.querySelector('[data-ref="trIntroBanner"]')?.classList.add("is-hidden")},2400));const g=e.status==="countdown"&&e.countdownText?`<div class="u1-tr-countdown-pop" data-ref="trCountdown">${o(e.countdownText)}</div>`:"",b=e.status==="finished"&&e.outcome?`
          <div class="u1-tr-verdict-overlay" data-ref="trVerdict">
            <div class="u1-tr-verdict-card ${e.outcome.won?"win":"lose"}">
              <div class="u1-tr-verdict-stamp">${o(e.outcome.verdictLabel)}</div>
              <p class="u1-tr-verdict-quote">“${o(e.outcome.quote)}”</p>
              <div class="u1-tr-verdict-compare">
                <div class="u1-tr-vc-labels u1-tabular-num">
                  <span>${o(e.playerSectName)} <strong>${e.outcome.playerHpPct}%</strong></span>
                  <span><strong>${e.outcome.opponentHpPct}%</strong> ${o(e.opponentName)}</span>
                </div>
                <div class="u1-tr-vc-bars">
                  <div class="u1-tr-vc-left" style="width:${Math.max(4,e.outcome.playerHpPct)}%;background:${o(e.playerColor)}"></div>
                  <div class="u1-tr-vc-right" style="width:${Math.max(4,e.outcome.opponentHpPct)}%;background:${o(e.opponentColor)}"></div>
                </div>
              </div>
              <button type="button" class="u1-btn u1-btn-cta u1-tr-verdict-btn" data-action="continue-after-match">
                <span>${e.outcome.won&&e.roundId!=="final"?"다음 라운드 준비":"결과 보기"}</span>
              </button>
            </div>
          </div>
        `:"",x=e.playerDashCd<=.05,f=r>=100;if(this.engineManaged){const m=e.status==="finished"&&e.outcome?`
            <div class="u1-tr-engine-continue-wrap">
              <button type="button" class="u1-btn u1-btn-cta u1-tr-verdict-btn" data-action="continue-after-match">
                <span>${e.outcome.won&&e.roundId!=="final"?"다음 라운드 준비":"결과 보기"}</span>
              </button>
            </div>
          `:"";this.el.innerHTML=`
        <div class="u1-tr-engine-bottom">
          ${m}
          <div class="u1-tr-engine-ctrl-row">
            <button type="button" class="u1-tr-exit-pill" data-action="forfeit" aria-label="비무 중단">
              ${z("back",14)}
              <span>나가기</span>
            </button>
            <div class="u1-tr-hud-actions" aria-label="전투 조작">
              <button type="button" class="u1-orb-btn u1-dash-btn ${x?"ready":"cooling"}" data-action="dash" aria-label="경공">
                <span class="u1-orb-inner">
                  ${z("dash",20)}
                  <span class="u1-orb-label">${x?"경공":`${e.playerDashCd.toFixed(1)}`}</span>
                </span>
              </button>
              <button type="button" class="u1-orb-btn u1-ult-btn ${f?"ready":""}" data-action="ult" aria-label="절초">
                <span class="u1-orb-inner">
                  ${z("ultimate",22)}
                  <span class="u1-orb-label u1-tabular-num">${f?"절초 발동":`${r}%`}</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      `,this.el.querySelector('[data-action="dash"]')?.addEventListener("click",()=>this.callbacks.onDash()),this.el.querySelector('[data-action="ult"]')?.addEventListener("click",()=>this.callbacks.onUltimate()),this.el.querySelector('[data-action="forfeit"]')?.addEventListener("click",()=>this.callbacks.onForfeit()),this.el.querySelector('[data-action="continue-after-match"]')?.addEventListener("click",()=>{this.callbacks.onContinueAfterMatch()});return}this.el.innerHTML=`
      <div class="u1-tr-hud-top">
        <div class="u1-tr-fighter left" style="--f-c:${o(e.playerColor)}">
          <div class="u1-tr-f-head">
            <span class="u1-tr-f-name">${o(e.playerSectName)}</span>
            <span class="u1-tr-f-hpnum u1-tabular-num">${Math.max(0,Math.round(e.playerHp))}</span>
          </div>
          <div class="u1-tr-hp-track"><div class="u1-tr-hp-fill" style="width:${t}%"></div></div>
          <div class="u1-tr-ult-track"><div class="u1-tr-ult-fill" style="width:${r}%"></div></div>
        </div>

        <div class="u1-tr-clock-center">
          <span class="u1-tr-round-pill">${o(e.roundName)}</span>
          <strong class="u1-tr-clock-num u1-tabular-num ${c?"urgent":""} ${e.isOvertime?"overtime":""}">${e.isOvertime?`연장 ${n}`:n}</strong>
          <button type="button" class="u1-tr-exit-mini" data-action="forfeit" aria-label="비무 중단">나가기</button>
        </div>

        <div class="u1-tr-fighter right" style="--f-c:${o(e.opponentColor)}">
          <div class="u1-tr-f-head">
            <span class="u1-tr-f-hpnum u1-tabular-num">${Math.max(0,Math.round(e.opponentHp))}</span>
            <span class="u1-tr-f-name">${o(e.opponentName)}</span>
          </div>
          <div class="u1-tr-hp-track"><div class="u1-tr-hp-fill" style="width:${a}%"></div></div>
          <div class="u1-tr-ult-track"><div class="u1-tr-ult-fill" style="width:${s}%"></div></div>
        </div>
      </div>

      <div class="u1-tr-intro-banner ${u?"":"is-hidden"}" data-ref="trIntroBanner" style="--opp-c:${o(e.opponentColor)}">
        <div class="u1-tr-intro-av">${Ce(e.opponentSectId,e.opponentColor,"#1e293b","avatar",e.opponentName)}</div>
        <div class="u1-tr-intro-copy">
          <strong>${o(e.opponentName)} · ${o(e.opponentTitle)}</strong>
          <span>“${o(e.opponentIntroLine)}”</span>
        </div>
      </div>

      ${g}
      ${b}

      <div class="u1-tr-hud-actions" aria-label="전투 조작">
        <button type="button" class="u1-orb-btn u1-dash-btn ${x?"ready":"cooling"}" data-action="dash" aria-label="경공">
          <span class="u1-orb-inner">
            ${z("dash",20)}
            <span class="u1-orb-label">${x?"경공":`${e.playerDashCd.toFixed(1)}`}</span>
          </span>
        </button>
        <button type="button" class="u1-orb-btn u1-ult-btn ${f?"ready":""}" data-action="ult" aria-label="절초">
          <span class="u1-orb-inner">
            ${z("ultimate",22)}
            <span class="u1-orb-label u1-tabular-num">${f?"절초 발동":`${r}%`}</span>
          </span>
        </button>
      </div>
    `,this.el.querySelector('[data-action="dash"]')?.addEventListener("click",()=>this.callbacks.onDash()),this.el.querySelector('[data-action="ult"]')?.addEventListener("click",()=>this.callbacks.onUltimate()),this.el.querySelector('[data-action="forfeit"]')?.addEventListener("click",()=>this.callbacks.onForfeit()),this.el.querySelector('[data-action="continue-after-match"]')?.addEventListener("click",()=>{this.callbacks.onContinueAfterMatch()})}destroy(){this.hide(),this.el.remove()}}function hd(i,e,t,a,r,s,n,c,l){const u=ht(s.characters),g=u.find(k=>k.id===t.playerSectId)??ae.huashan,b=g.color,x=qt(b,.34),f=Wt(b),m=Da(t),v=Un(t),w=n.aiTiers[v],h=r.tournament,I=h?.seals.length??0,y=h?.currentStreak??0,B=k=>s.skills[k]?.name||k,q=k=>s.skills[k]?.icon||k,M=(k,P=!1,D=!1)=>k?`
      <div class="u1-tr-slot ${k.isPlayer?"is-player":""} ${P?"is-active":""} ${D?"is-out":""}" style="--slot-c:${o(k.color)}">
        <span class="u1-tr-slot-dot" aria-hidden="true"></span>
        <div class="u1-tr-slot-copy">
          <strong class="u1-tr-slot-name">${o(k.isPlayer?`${k.sectName} ${k.name}`:k.name)}</strong>
          <span class="u1-tr-slot-title">${o(k.isPlayer?"내 문파":`${k.sectName} · ${k.title}`)}</span>
        </div>
      </div>
    `:'<div class="u1-tr-slot tbd"><span>미정</span></div>';let $="",L="",C="8강 토너먼트 · 수련 미반영 공정 대결";if(e==="bracket"){C=`${w.roundName} 준비 · 공정 고정 능력치`;const k=u.filter(_=>gt(r,_.id,_)),P=t.roundIdx===0&&t.history.length===0?`
          <div class="u1-tr-sect-strip" role="radiogroup" aria-label="출전 문파 선택">
            ${k.map(_=>{const S=_.id===t.playerSectId,E=!!h?.seals.includes(_.id);return`
                  <button type="button" class="u1-tr-sect-chip ${S?"active":""}" style="--chip-c:${o(_.color)}" data-pick-sect="${o(_.id)}" aria-pressed="${S}">
                    <span>${o(_.sect)}</span>
                    ${E?'<em class="u1-tr-seal-dot" title="우승 도장 보유">인</em>':""}
                  </button>
                `}).join("")}
          </div>
        `:"",D=(m.master?.skills??[]).slice(0,3).map(_=>`
          <span class="u1-tr-opp-skill">
            ${Pe(q(_),20)}
            <span>${o(B(_))}</span>
          </span>
        `).join(""),T=[[t.slots[0],t.slots[1],t.qfWinners[0]],[t.slots[2],t.slots[3],t.qfWinners[1]],[t.slots[4],t.slots[5],t.qfWinners[2]],[t.slots[6],t.slots[7],t.qfWinners[3]]],F=["qf","sf","final"].map((_,S)=>{const E=S===t.roundIdx,U=S<t.roundIdx,H=n.aiTiers[_].roundName;return`<span class="u1-tr-round-step ${E?"active":""} ${U?"done":""}">${o(H)}</span>`}).join('<span class="u1-tr-round-arrow" aria-hidden="true">›</span>');$=`
      <div class="u1-tr-fair-banner">
        <strong>수련 미반영 · 공정 대결</strong>
        <span>고정 Lv ${n.fixedSkillLevel} · 모든 문파 동일 기준 · ${n.roundDurationSec}초 1대1</span>
      </div>

      ${P}

      <section class="u1-tr-card u1-tr-bracket-card">
        <div class="u1-tr-card-head">
          <strong>8강 대진표</strong>
          <div class="u1-tr-round-track">${F}</div>
        </div>
        <div class="u1-tr-bracket-grid">
          <div class="u1-tr-col">
            <div class="u1-tr-col-label ${t.roundIdx===0?"active":""}">8강</div>
            ${T.map(([_,S,E],U)=>`
                  <div class="u1-tr-match-box ${U===0&&t.roundIdx===0?"current":""}">
                    ${M(_,U===0&&t.roundIdx===0,!!(E&&E.slotIdx!==_.slotIdx))}
                    ${M(S,U===0&&t.roundIdx===0,!!(E&&E.slotIdx!==S.slotIdx))}
                  </div>
                `).join("")}
          </div>
          <div class="u1-tr-col">
            <div class="u1-tr-col-label ${t.roundIdx===1?"active":""}">4강 · 결승</div>
            <div class="u1-tr-match-box ${t.roundIdx===1?"current":""}">
              ${M(t.qfWinners[0],t.roundIdx===1)}
              ${M(t.qfWinners[1],t.roundIdx===1)}
            </div>
            <div class="u1-tr-match-box">
              ${M(t.qfWinners[2])}
              ${M(t.qfWinners[3])}
            </div>
            <div class="u1-tr-final-box ${t.roundIdx===2?"current":""}">
              <div class="u1-tr-final-tag">결승</div>
              ${M(t.sfWinners[0],t.roundIdx===2)}
              ${M(t.sfWinners[1],t.roundIdx===2)}
            </div>
          </div>
        </div>
      </section>

      <section class="u1-tr-card u1-tr-opp-card" style="--opp-c:${o(m.color)}">
        <div class="u1-tr-card-head">
          <strong>${o(w.roundName)} 상대</strong>
          <span class="u1-tr-tier-pill">${o(w.roundName)} · ${o(w.difficultyLabel)}</span>
        </div>
        <div class="u1-tr-opp-hero">
          <div class="u1-tr-opp-av">
            ${Ce(m.sectId,m.color,"#1e293b","avatar",m.name)}
          </div>
          <div class="u1-tr-opp-copy">
            <div class="u1-tr-opp-name-row">
              <strong>${o(m.name)}</strong>
              <span class="u1-tr-opp-title">${o(m.title)}</span>
            </div>
            <div class="u1-tr-opp-sect">${o(m.sectName)}</div>
            <div class="u1-tr-opp-quote">“${o(m.master?.introLine||"한 수 겨뤄 봅시다.")}”</div>
          </div>
        </div>
        <p class="u1-tr-opp-style">${o(m.master?.styleDesc||"")}</p>
        <div class="u1-tr-opp-skills">${D}</div>
      </section>
    `,L=`
      <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="go-prep">
        ${z("play",16)}
        <span>스킬 3개 고르기</span>
      </button>
    `}else if(e==="prep"||e==="swap"){const k=e==="swap";C=k?`${w.roundName} 준비 · 스킬 1개 교체 가능`:"내 문파 스킬 2개 + 공용 스킬 1개 (고정 Lv 4)";const P=Ys(t.playerSectId,s),D=t.selectedSectSkills,T=t.selectedCommonSkill,F=D.length+(T?1:0),_=k?`
        <div class="u1-tr-swap-opp" style="--opp-c:${o(m.color)}">
          <div class="u1-tr-swap-opp-av">${Ce(m.sectId,m.color,"#1e293b","avatar",m.name)}</div>
          <div style="min-width:0;flex:1">
            <div class="u1-tr-swap-opp-head">
              <strong>다음 상대 · ${o(m.name)}</strong>
              <span class="u1-tr-tier-pill">${o(w.roundName)}</span>
            </div>
            <div class="u1-tr-swap-opp-desc">${o(m.master?.styleDesc||m.sectName)}</div>
          </div>
        </div>
      `:"",S=(U,H,V)=>`
      <button type="button" class="u1-tr-skill-card ${H?"selected":""}" data-pick-kind="${V}" data-pick-skill="${o(U.id)}" aria-pressed="${H}">
        <div class="u1-tr-skill-ico">${Pe(U.icon,32)}</div>
        <div class="u1-tr-skill-copy">
          <div class="u1-tr-skill-head">
            <strong>${o(U.name)}</strong>
            <span class="u1-tr-lv-badge u1-tabular-num">Lv ${n.fixedSkillLevel}</span>
          </div>
          <div class="u1-tr-skill-desc">${o(U.desc||"고정 능력치 적용")}</div>
        </div>
        <span class="u1-tr-check-dot" aria-hidden="true">${H?"✓":""}</span>
      </button>
    `;$=`
      <div class="u1-tr-fair-banner">
        <strong>수련 미반영 · 공정 대결</strong>
        <span>${k?"다음 상대에 맞춰 1개까지 교체하거나 그대로 출전하세요":`내 문파 스킬 ${n.sectSkillsPickCount}개 + 공용 스킬 ${n.commonSkillsPickCount}개 선택`}</span>
      </div>

      ${_}

      <div class="u1-tr-loadout-bar">
        <div class="u1-tr-loadout-slots">
          ${[...D,T].filter(Boolean).map(U=>`
            <span class="u1-tr-loadout-chip">
              ${Pe(q(U),18)}
              <span>${o(B(U))}</span>
            </span>
          `).join("")}
        </div>
        <button type="button" class="u1-btn u1-btn-glass u1-tr-rec-btn" data-action="fill-rec">
          <span>추천 조합</span>
        </button>
      </div>

      <div class="u1-section-label">내 문파 스킬 (${D.length} / ${n.sectSkillsPickCount}개 선택 · ${o(g.sect)})</div>
      <div class="u1-tr-skill-list">
        ${P.sectSkills.map(U=>S(U,D.includes(U.id),"sect")).join("")}
      </div>

      <div class="u1-section-label">공용 스킬 (${T?1:0} / ${n.commonSkillsPickCount}개 선택)</div>
      <div class="u1-tr-skill-list">
        ${P.commonSkills.slice(0,8).map(U=>S(U,T===U.id,"common")).join("")}
      </div>
    `;const E=D.length===n.sectSkillsPickCount&&!!T;L=k?`
        <button type="button" class="u1-btn u1-btn-glass" data-action="go-bracket">
          <span>대진표</span>
        </button>
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start-match" ${E?"":"disabled"}>
          ${z("play",16)}
          <span>${o(w.roundName)} 그대로 출전</span>
        </button>
      `:`
        <button type="button" class="u1-btn u1-btn-glass" data-action="go-bracket">
          <span>대진표</span>
        </button>
        <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="start-match" ${E?"":"disabled"}>
          ${z("play",16)}
          <span>${o(w.roundName)} 출전 (${F}/3)</span>
        </button>
      `}else{const k=a,P=t.wonChampionship;C=P?"천하 비무대 우승 달성":"비무대회 정산";const D=t.history.map(T=>{const F=n.aiTiers[T.roundId].roundName;return`
          <div class="u1-tr-hist-row ${T.won?"win":"lose"}">
            <span class="u1-tr-hist-round">${o(F)}</span>
            <strong class="u1-tr-hist-opp">${o(T.opponent.sectName)} ${o(T.opponent.name)}</strong>
            <span class="u1-tr-hist-res u1-tabular-num">${T.won?T.byDecision?"판정승":"승리":"패배"} (${T.playerHpPct}% : ${T.opponentHpPct}%)</span>
          </div>
        `}).join("");$=`
      <section class="u1-tr-result-hero ${P?"champion":""}">
        <div class="u1-tr-seal-stamp ${P?"lit":""}" aria-hidden="true">${P?"우승":"비무"}</div>
        <h2 class="u1-tr-result-title">${o(k?.standingLabel||(P?"비무대회 우승":"비무 종료"))}</h2>
        <div class="u1-tr-result-sect">${o(g.sect)} ${o(g.name)}</div>
        ${k?.titleEarned?`<div class="u1-tr-title-pill">${z("trophy",13)}<span>새 칭호 · ${o(k.titleEarned)}</span></div>`:""}
        ${k?.newSealGranted?`<div class="u1-tr-new-seal-banner">문파 우승 도장 획득! (${I}/10)</div>`:""}
      </section>

      <section class="u1-tr-card u1-tr-reward-card">
        <div class="u1-tr-reward-row">
          <span>기본 보상</span>
          <strong class="u1-tabular-num">+${G(k?.baseSilver??0)}냥</strong>
        </div>
        ${k&&k.dailyFirstWinBonus>0?`<div class="u1-tr-reward-row bonus"><span>하루 첫 우승 보너스</span><strong class="u1-tabular-num">+${G(k.dailyFirstWinBonus)}냥</strong></div>`:""}
        <div class="u1-tr-reward-row total">
          <span>총 획득 은자</span>
          <strong class="u1-tabular-num">+${G(k?.totalSilver??0)}냥</strong>
        </div>
        <div class="u1-tr-streak-line u1-tabular-num">
          <span>현재 연승 <strong>${k?.newStreak??y}연승</strong></span>
          <span>최고 연승 <strong>${k?.bestStreak??h?.bestStreak??0}연승</strong></span>
          <span>도장 <strong>${I}/10</strong></span>
        </div>
      </section>

      ${D?`<section class="u1-tr-card"><div class="u1-tr-card-head"><strong>대전 기록</strong></div><div class="u1-tr-hist-list">${D}</div></section>`:""}
    `,L=`
      <button type="button" class="u1-btn u1-btn-glass" data-action="open-ranking">
        ${z("trophy",15)}
        <span>연승 랭킹</span>
      </button>
      <button type="button" class="u1-btn u1-btn-cta u1-grow" data-action="restart">
        ${z("play",16)}
        <span>다시 도전</span>
      </button>
    `}i.innerHTML=`
    <div
      class="u1-screen u1-modern-bg u1-tournament-screen"
      style="--sect-color:${o(b)};--sect-glow:${x};--sect-contrast:${f}"
    >
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${o(c("ui.common.back"))}">
          ${z("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">비무대회</div>
          <div class="u1-topbar-sub">${o(C)}</div>
        </div>
        <span class="u1-silver-chip u1-tabular-num">${y>0?`${y}연승`:`도장 ${I}/10`}</span>
      </header>

      <div class="u1-scroll-body u1-tr-body">
        ${$}
      </div>

      <footer class="u1-sticky-bottom u1-tr-foot">
        ${L}
      </footer>
    </div>
  `,Kt(i),i.querySelector('[data-action="back"]')?.addEventListener("click",()=>{e==="prep"?l.onSetView("bracket"):l.onBack()}),i.querySelectorAll("[data-pick-sect]").forEach(k=>{k.addEventListener("click",()=>{const P=k.dataset.pickSect;P&&l.onSelectSect(P)})}),i.querySelector('[data-action="go-prep"]')?.addEventListener("click",()=>l.onSetView("prep")),i.querySelector('[data-action="go-bracket"]')?.addEventListener("click",()=>l.onSetView("bracket")),i.querySelector('[data-action="start-match"]')?.addEventListener("click",()=>l.onStartMatch()),i.querySelector('[data-action="restart"]')?.addEventListener("click",()=>l.onRestartTournament()),i.querySelector('[data-action="open-ranking"]')?.addEventListener("click",()=>l.onOpenRanking()),i.querySelector('[data-action="fill-rec"]')?.addEventListener("click",()=>{const k=Qs(t.playerSectId,s,n);l.onUpdateLoadout(k.sectSkills,k.commonSkill)}),i.querySelectorAll("[data-pick-skill]").forEach(k=>{k.addEventListener("click",()=>{const P=k.dataset.pickKind,D=k.dataset.pickSkill;if(D)if(P==="sect"){const T=[...t.selectedSectSkills],F=T.indexOf(D);F>=0?T.length>1&&T.splice(F,1):(T.length<n.sectSkillsPickCount||T.shift(),T.push(D)),l.onUpdateLoadout(T,t.selectedCommonSkill)}else P==="common"&&l.onUpdateLoadout(t.selectedSectSkills,D)})})}function md(i,e,t,a,r,s,n,c,l="upgrades",u){Se("training");const g=u?.flags??Ka(t),b=g.elixir,x=g.seclusion,f=l==="apothecary"&&b?"apothecary":l==="seclusion"&&x?"seclusion":"upgrades",m=ji(t),v=ys(t),w=br(e,t),h=b?Ss(e):0,I=x?to(e,t):!1,y=[`
      <button
        type="button"
        role="tab"
        class="u1-train-tab-btn ${f==="upgrades"?"active":""}"
        aria-selected="${f==="upgrades"}"
        data-train-tab="upgrades"
      >
        ${z("training",14)}
        <span>수련</span>
      </button>
    `];b&&y.push(`
      <button
        type="button"
        role="tab"
        class="u1-train-tab-btn ${f==="apothecary"?"active":""}"
        aria-selected="${f==="apothecary"}"
        data-train-tab="apothecary"
      >
        ${z("elixir",14)}
        <span>약방</span>
        ${h>0?`<em class="u1-train-tab-badge u1-tabular-num">${h}</em>`:""}
      </button>
    `),x&&y.push(`
      <button
        type="button"
        role="tab"
        class="u1-train-tab-btn ${f==="seclusion"?"active":""}"
        aria-selected="${f==="seclusion"}"
        data-train-tab="seclusion"
      >
        ${z("seclusion",14)}
        <span>폐관수련</span>
        ${I?'<span class="u1-train-tab-dot" aria-label="가득 참"></span>':""}
      </button>
    `);const B=y.length>1?`<div class="u1-train-tabs" role="tablist" aria-label="수련장 구분" style="grid-template-columns:repeat(${y.length},minmax(0,1fr))">${y.join("")}</div>`:"";let q="",M="";if(f==="apothecary")q=`
      <div class="u1-apothecary-banner">
        한 판에 1개까지 챙겨 전투 중 급할 때 꺼내 씁니다. 쓰지 않으면 그대로 남습니다.
      </div>
      <div class="u1-elixir-grid" data-ref="apothecaryGrid">${v.map(k=>{const P=Na(e,k.id),D=P>=k.maxStack,T=xr(e,k),F=r===`elixir:${k.id}`,_=!D&&!T?Math.max(1,k.cost-e.silver):0,S=D?"max":T?"ready":"cant",E=D?s("ui.common.max"):`${G(k.cost)}${s("ui.common.silverUnit")}`,U=D?'<span class="u1-elixir-max-tag">가득</span>':T?'<span class="u1-upg-buy-tag">사기</span>':`<span class="u1-upg-deficit">${o(s("ui.training.shortBy",{diff:G(_)}))}</span>`;return`
          <button
            type="button"
            class="u1-elixir-card ${D?"maxed":T?"affordable":"unaffordable"} ${F?"u1-upg-just-bought":""}"
            style="--elixir-color:${o(k.color)}"
            data-elixir-buy="${o(k.id)}"
            ${D||!T?'aria-disabled="true"':""}
          >
            <div class="u1-elixir-card-top">
              <div class="u1-elixir-card-ico">${z("elixir",22)}</div>
              <div class="u1-elixir-card-meta">
                <div class="u1-elixir-card-head">
                  <span class="u1-elixir-card-name">${o(k.name)}</span>
                  <span class="u1-elixir-owned-pill u1-tabular-num ${P>0?"has-stock":""}">보유 ${P}/${k.maxStack}</span>
                </div>
                <div class="u1-elixir-card-desc">${o(k.desc)}</div>
              </div>
            </div>
            <div class="u1-elixir-card-foot">
              <span class="u1-upg-price ${S}">${o(E)}</span>
              ${U}
            </div>
          </button>
        `}).join("")}</div>
    `,M=`
      <footer class="u1-sticky-bottom u1-apothecary-foot">
        <span class="u1-apothecary-foot-note">챙길 영약은 출전 방식 고르기 화면에서 고를 수 있습니다</span>
      </footer>
    `;else if(f==="seclusion"){const C=$n(t),k=Mn(e),P=Date.now(),D=ht(u?.data?.characters??{}),T=Ga(),F=D.filter(O=>T||gt(e,O.id,O)),_=va(),S=u?.seclusionPickerSlot??null,E=vr(e,t,P),U=u?.seclusionClaimNotice??null,H=U?(()=>{const O=U.items.filter(ie=>ie.rankedUp).map(ie=>{const le=(u?.data?.characters?.[ie.characterId]??ae[ie.characterId])?.sect??ie.characterId;return`<div class="u1-sec-rankup-line">✦ ${o(le)} 경지 상승 · ${o(ie.prevRankName)} → ${o(ie.newRankName)}</div>`}).join("");return`
            <div class="u1-sec-claim-banner" data-ref="seclusionClaimBanner" role="status">
              <div class="u1-sec-claim-xp">출관 완료 · <strong class="u1-tabular-num" data-ref="seclusionClaimXpVal">+${G(U.totalClaimedXp)}</strong> 경지 경험</div>
              ${O}
            </div>
          `})():"",V=u?.seclusionNotifyPromptOpen?`
        <div class="u1-sec-notify-prompt" data-ref="seclusionNotifyPrompt" role="dialog" aria-label="폐관수련 알림 확인">
          <span class="u1-sec-notify-q">다 되면 알려 드릴까요?</span>
          <div class="u1-sec-notify-btns">
            <button type="button" class="u1-btn u1-btn-sect u1-sec-tiny-btn" data-sec-notify="yes">예</button>
            <button type="button" class="u1-btn u1-btn-glass u1-sec-tiny-btn" data-sec-notify="no">아니오</button>
          </div>
        </div>
      `:"",J=_==="denied"?'<div class="u1-sec-notify-denied" data-ref="seclusionDeniedNotice">브라우저에서 알림이 꺼져 있습니다</div>':"",Z=new Set(k.slots.filter(O=>O.slotIndex<k.unlockedSlots&&!!O.characterId).map(O=>O.characterId)),Q=(O,ie)=>S!==O?"":`
        <div class="u1-sec-picker" data-ref="seclusionPicker">
          <div class="u1-sec-picker-head">
            <span>들여보낼 문파 고르기</span>
            <button type="button" class="u1-sec-picker-close" data-sec-open-picker="-1">닫기</button>
          </div>
          <div class="u1-sec-picker-grid">${F.map(le=>{const ge=le.id===ie,be=!ge&&Z.has(le.id),$e=e.characterMastery[le.id]?.score??0,Be=Nt($e,t??void 0);return`
            <button
              type="button"
              class="u1-sec-pick-chip ${ge?"active":""}"
              style="--sect-color:${o(le.color)}"
              data-sec-assign-slot="${O}"
              data-sec-assign-char="${o(le.id)}"
            >
              <span class="u1-sec-pick-avatar">${Ce(le.id,le.color,le.secondaryColor,"avatar",le.name)}</span>
              <span class="u1-sec-pick-copy">
                <strong>${o(le.sect)}</strong>
                <em>${o(be?"다른 수련실":Be.fallbackName)}</em>
              </span>
            </button>
          `}).join("")}</div>
        </div>
      `,de=[0,1,2].map(O=>{if(O===2)return`
            <div class="u1-sec-slot is-locked is-coming" data-sec-slot="2">
              <div class="u1-sec-locked-row">
                <div class="u1-sec-lock-ico">${z("lock",18)}</div>
                <div class="u1-sec-locked-copy">
                  <strong>3번 수련실</strong>
                  <span>준비 중</span>
                </div>
                <span class="u1-sec-soon-pill">준비 중</span>
              </div>
            </div>
          `;if(O===1&&k.unlockedSlots<2){const Be=e.silver>=C.slot2UnlockCost;return`
            <div class="u1-sec-slot is-locked" data-sec-slot="1">
              <div class="u1-sec-locked-row">
                <div class="u1-sec-lock-ico">${z("lock",18)}</div>
                <div class="u1-sec-locked-copy">
                  <strong>2번 수련실</strong>
                  <span>문파 하나를 더 들여보낼 수 있습니다</span>
                </div>
                <button
                  type="button"
                  class="u1-btn ${Be?"u1-btn-sect":"u1-btn-glass"} u1-sec-expand-btn"
                  data-action="unlock-seclusion-slot2"
                >
                  <span>수련실 넓히기 ${G(C.slot2UnlockCost)}냥</span>
                </button>
              </div>
            </div>
          `}const ie=k.slots[O]??{slotIndex:O,characterId:null,startedAt:null},ne=$s(ie,C,P);if(!ne.active||!ne.characterId)return`
            <div class="u1-sec-slot is-empty" data-sec-slot="${O}">
              <div class="u1-sec-empty-row">
                <div class="u1-sec-empty-avatar">${z("seclusion",22)}</div>
                <div class="u1-sec-empty-copy">
                  <strong>${O+1}번 수련실 · 비어 있음</strong>
                  <span>시간당 +${G(C.xpPerHour)} 경지 경험 · 최대 ${C.maxHours}시간</span>
                </div>
                <button type="button" class="u1-btn u1-btn-sect u1-sec-enter-btn" data-sec-open-picker="${O}">
                  문파를 들여보내기
                </button>
              </div>
              ${Q(O,null)}
            </div>
          `;const le=u?.data?.characters?.[ne.characterId]??ae[ne.characterId]??ae.huashan,ge=e.characterMastery[ne.characterId]?.score??0,be=Nt(ge,t??void 0),$e=Math.max(0,Math.min(100,Math.round(ne.progress01*100)));return`
          <div class="u1-sec-slot is-active ${ne.isFull?"is-full":""}" style="--sect-color:${o(le.color)}" data-sec-slot="${O}">
            <div class="u1-sec-active-head">
              <div class="u1-sec-avatar">${Ce(ne.characterId,le.color,le.secondaryColor,"avatar",le.name)}</div>
              <div class="u1-sec-head-copy">
                <div class="u1-sec-head-name">
                  <strong>${o(le.sect)} ${o(le.name)}</strong>
                  <span class="u1-sec-rank-pill">${o(be.fallbackName)}</span>
                </div>
                <div class="u1-sec-mood-line">${ne.isFull?"수련이 가득 찼습니다 · 출관할 때입니다":"문 닫고 수련 중"}</div>
              </div>
              <button type="button" class="u1-sec-swap-btn" data-sec-open-picker="${O}">문파 바꾸기</button>
            </div>

            <div class="u1-sec-prog-block">
              <div class="u1-sec-prog-top">
                <span class="u1-sec-elapsed u1-tabular-num">${o(ne.elapsedLabel)} · <strong>+${G(ne.gainedXp)} 경지 경험</strong></span>
                <span class="u1-sec-rate u1-tabular-num">시간당 +${G(C.xpPerHour)}</span>
              </div>
              <div class="u1-sec-bar-track">
                <div class="u1-sec-bar-fill ${ne.isFull?"is-full":""}" style="width:${$e}%"></div>
              </div>
              <div class="u1-sec-prog-foot">
                <span class="u1-sec-remain u1-tabular-num" data-ref="seclusionRemainText">${o(ne.remainingLabel)}</span>
                <span class="u1-sec-cap-label u1-tabular-num">한도 ${C.maxHours}시간</span>
              </div>
            </div>

            <div class="u1-sec-actions">
              <button type="button" class="u1-btn ${ne.isFull?"u1-btn-cta":"u1-btn-sect"} u1-grow u1-sec-claim-btn" data-sec-claim="${O}">
                <span>출관 (받기${ne.gainedXp>0?` +${G(ne.gainedXp)}`:""})</span>
              </button>
            </div>

            ${Q(O,ne.characterId)}
          </div>
        `}).join("");q=`
      <div class="u1-sec-top-meta">
        <span>시간당 +${G(C.xpPerHour)} 경지 경험 · 한도 ${C.maxHours}시간</span>
        <span class="u1-sec-slot-count u1-tabular-num">열린 칸 ${k.unlockedSlots}/3</span>
      </div>
      ${J}
      ${V}
      ${H}
      <div class="u1-sec-list" data-ref="seclusionSlotList">${de}</div>
    `,M=`
      <footer class="u1-sticky-bottom">
        <button
          type="button"
          class="u1-btn ${E>0?"u1-btn-cta":"u1-btn-glass"} u1-grow"
          data-action="claim-all-seclusion"
          ${E<=0?"disabled":""}
        >
          <span>${E>0?`모두 받기 (+${G(E)} 경지 경험)`:"모두 받기"}</span>
        </button>
      </footer>
    `}else q=`<div class="u1-training-grid">${m.map(k=>{const P=Jn(e,k.id),D=P>=k.maxLevel,T=ks(k,P),F=yr(e,k),_=r===k.id,S=!D&&!F&&T!==null?Math.max(1,T-e.silver):0;let E="";for(let J=0;J<k.maxLevel;J+=1)E+=`<span class="u1-upg-seg ${J<P?"filled":""}"></span>`;const U=D?"max":F?"ready":"cant",H=D?s("ui.common.max"):`${G(T??0)}${s("ui.common.silverUnit")}`,V=D?"":F?`<span class="u1-upg-buy-tag">+${o(s("ui.training.buy"))}</span>`:`<span class="u1-upg-deficit">${o(s("ui.training.shortBy",{diff:G(S)}))}</span>`;return`
          <button
            type="button"
            class="u1-upg-card ${D?"maxed":F?"affordable":"unaffordable"} ${_?"u1-upg-just-bought":""}"
            data-upgrade-id="${o(k.id)}"
            ${D||!F?'aria-disabled="true"':""}
          >
            <div class="u1-upg-top">
              <div class="u1-upg-icon">${z(k.id,18)}</div>
              <div style="min-width:0;flex:1">
                <div class="u1-upg-name">${o(k.name)}</div>
                <div class="u1-upg-desc">${no(k.desc??"",18)}</div>
              </div>
            </div>
            <div class="u1-upg-bars">${E}</div>
            <div class="u1-upg-foot">
              <span class="u1-upg-lv">${P}/${k.maxLevel}</span>
              <div class="u1-upg-price-col">
                <span class="u1-upg-price ${U}">${o(H)}</span>
                ${V}
              </div>
            </div>
          </button>
        `}).join("")}</div>`,M=`
      <footer class="u1-sticky-bottom">
        <button
          type="button"
          class="u1-btn ${a?"u1-btn-danger":"u1-btn-glass"} u1-grow"
          data-action="refund"
          ${w<=0?"disabled":""}
        >
          ${z("reroll",16)}
          <span>${o(a?s("ui.training.refundConfirm"):`${s("ui.training.refund")} (${G(w)}${s("ui.common.silverUnit")})`)}</span>
        </button>
      </footer>
    `;const $=f==="apothecary"?"약방":f==="seclusion"?"폐관수련":s("ui.training.heading"),L=f==="apothecary"?"전투에 챙길 영약 구비":f==="seclusion"?"쉬는 동안 쌓이는 문파 경지":s("ui.training.subheading");if(i.innerHTML=`
    <div class="u1-screen u1-modern-bg">
      <header class="u1-topbar">
        <button type="button" class="u1-icon-circle-btn" data-action="back" aria-label="${o(s("ui.common.back"))}">
          ${z("back",20)}
        </button>
        <div class="u1-topbar-center">
          <div class="u1-topbar-title">${o($)}</div>
          <div class="u1-topbar-sub">${o(L)}</div>
        </div>
        <span class="u1-silver-chip">${z("silver",14)} <span class="u1-tabular-num" data-ref="trainingSilverVal">${G(e.silver)}${o(s("ui.common.silverUnit"))}</span></span>
      </header>

      ${B}

      <div class="u1-scroll-body">
        ${q}
      </div>

      ${M}
    </div>
  `,lt(i),typeof c=="number"&&c!==e.silver){const C=i.querySelector('[data-ref="trainingSilverVal"]');if(C){const k=s("ui.common.silverUnit");Ve({el:C,from:c,to:e.silver,durationMs:420,format:P=>`${G(Math.round(P))}${k}`,scope:"training",popOnFinish:!0,sound:"confirmOnly"})}}if(f==="seclusion"&&u?.seclusionClaimNotice&&u.seclusionClaimNotice.totalClaimedXp>0){const C=i.querySelector('[data-ref="seclusionClaimXpVal"]');C&&Ve({el:C,from:0,to:u.seclusionClaimNotice.totalClaimedXp,durationMs:650,format:k=>`+${G(Math.round(k))}`,scope:"training",popOnFinish:!0,sound:"tickAndConfirm"})}i.querySelectorAll("[data-train-tab]").forEach(C=>{C.addEventListener("click",()=>{const k=C.dataset.trainTab;k&&k!==f&&n.onSwitchTab?.(k)})}),i.querySelectorAll("[data-upgrade-id]").forEach(C=>{C.addEventListener("click",()=>{const k=C.dataset.upgradeId,P=m.find(D=>D.id===k);P&&n.onPurchase(P)})}),i.querySelectorAll("[data-elixir-buy]").forEach(C=>{C.addEventListener("click",()=>{const k=C.dataset.elixirBuy,P=v.find(D=>D.id===k);P&&n.onBuyElixir?.(P)})}),i.querySelectorAll("[data-sec-open-picker]").forEach(C=>{C.addEventListener("click",()=>{const k=Number(C.dataset.secOpenPicker);n.onOpenSeclusionPicker?.(k>=0?k:null)})}),i.querySelectorAll("[data-sec-assign-char]").forEach(C=>{C.addEventListener("click",()=>{const k=Number(C.dataset.secAssignSlot),P=C.dataset.secAssignChar;Number.isFinite(k)&&P&&n.onAssignSeclusion?.(k,P)})}),i.querySelectorAll("[data-sec-claim]").forEach(C=>{C.addEventListener("click",()=>{const k=Number(C.dataset.secClaim);Number.isFinite(k)&&n.onClaimSeclusionSlot?.(k)})}),i.querySelector('[data-action="claim-all-seclusion"]')?.addEventListener("click",()=>{n.onClaimAllSeclusion?.()}),i.querySelector('[data-action="unlock-seclusion-slot2"]')?.addEventListener("click",()=>{n.onUnlockSeclusionSlot2?.()}),i.querySelector('[data-sec-notify="yes"]')?.addEventListener("click",()=>{n.onAnswerSeclusionNotify?.(!0)}),i.querySelector('[data-sec-notify="no"]')?.addEventListener("click",()=>{n.onAnswerSeclusionNotify?.(!1)}),i.querySelector('[data-action="back"]')?.addEventListener("click",n.onBack),i.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{w>0&&n.onRefundAll()})}const bd=[{sec:1,id:"grunt"},{sec:30,id:"wolf"},{sec:90,id:"jiangshi"},{sec:180,id:"archer"},{sec:240,id:"bomber"},{sec:300,id:"shield"},{sec:390,id:"assassin"},{sec:480,id:"shaman"}];function vd(i,e){pd(),Dc(),Ds();const t=e.getData(),a=oc(t.texts),r=ac(i,a),s=Lo();let n=s.data;const c=window.__GUPA_AUTH_PROVIDER__??window.__game?.authProvider,l=c&&typeof c.getSession=="function"&&typeof c.onChange=="function"?c:new Nr(Dr(t),n.profile?.nickname);let u=l.getSession().mode,g=0,b=null,x=!1;function f(){return b?{...b}:l.getSession()}const m="구글 계정에 연결되었다 — 기록이 계정에 저장된다";function v(){const d=Date.now();d-g<1200||(g=d,Me(m))}function w(){g=0,He.delete(`toast:${m}`)}let h="title",I=!1,y=e.getRunState(),B=null,q="",M=!1,$=0,L=null,C=null,k="",P=null,D=null,T=null,F=null,_=null,S="",E=!1,U=!1,H=0,V=0,J=0,Z=null,Q=null,de=null,O,ie=0,ne,le=null,ge=null,be=!1,$e=0,Be="",qe=null;const ve=()=>Ka(t.meta,qe);function ze(d){try{if(typeof window>"u"||!window.history||typeof window.history.pushState!="function"||d===Be)return;d!=="title"&&d!=="playing"&&window.history.pushState({gupaScreen:d},""),Be=d}catch{}}function ct(d){if(ve().hub){ge=d?.justClearedStageId??null,be=!!d?.returnedFromDefeat,h="hub",ze("hub"),W();return}ge=null,be=!1,h="title",W()}let je="upgrades",Ae=null,tt=!1,Ht=!1,Ue=null,sa=!1,xe=null,he=null;function Re(){if(he!==null&&(window.clearTimeout(he),he=null),!n.settings.seclusionNotify||va()!=="granted")return;const d=$n(t.meta),p=Mn(n);let A=Number.POSITIVE_INFINITY;const R=Date.now();for(let N=0;N<p.unlockedSlots;N+=1){const K=p.slots[N];if(!K?.characterId||!K.startedAt)continue;const te=$s(K,d,R);te.active&&!te.isFull&&te.remainingToCapMs>0&&(A=Math.min(A,te.remainingToCapMs))}Number.isFinite(A)&&A<2e9&&(he=window.setTimeout(()=>{he=null;try{n.settings.seclusionNotify&&typeof Notification<"u"&&Notification.permission==="granted"&&new Notification("구파일방: 혈월의 밤",{body:"폐관수련이 가득 찼습니다. 수련장에서 출관해 경지 경험을 받아 가십시오."})}catch{}},Math.max(1e3,Math.round(A))))}let _t=!1,bt=!1,at="intro",Ot=!1,ra=!1,Vt=!1,dt=null,Yt="",Sa=1,$a="ch01",Lt=null;try{const d=new URLSearchParams(window.location.search).get("input");(d==="touch"||d==="keyboard")&&(Lt=d)}catch{Lt=null}function Wa(){if(typeof window>"u")return!1;const d=typeof navigator<"u"?navigator:null,p=!!(d&&typeof d.maxTouchPoints=="number"&&d.maxTouchPoints>0),A="ontouchstart"in window,R=typeof window.matchMedia=="function"&&(window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(any-pointer: coarse)").matches);return p||A||R}function Ma(){return Lt==="touch"?!1:Lt==="keyboard"?!0:!Wa()}let Ca=Ma();function Tt(){_!==null&&(window.clearTimeout(_),_=null),S="",ee.el.classList.remove("cinematic-hide")}function ui(d){return typeof d.resultRevealDelayMs=="number"?Math.max(0,d.resultRevealDelayMs):0}const et=[];let Qt=null;const He=new Map;function Ea(){return!!window.__game}const oe=document.createElement("div");oe.className="u1-root",i.innerHTML="",i.appendChild(oe),wa(t),oe.addEventListener("pointerdown",d=>{d.pointerType==="touch"&&Lt!=="keyboard"&&Ki(!1);const p=d.target;p&&p.closest("button:not(:disabled)")&&zo(n.settings.vibration,10)});const se=document.createElement("div");se.style.cssText="position:absolute;inset:0;pointer-events:none;",oe.appendChild(se);const la=document.createElement("div");la.className="u1-hurt-vignette",oe.appendChild(la);function Xt(){let d="";try{d=new URLSearchParams(window.location.search).get("rule")??""}catch{d=""}const p=C?.ruleId||y?.dailyRuleId||d;return p==="noDash"||p==="no_dash"||y!==null&&y.dash.maxCharges<=0}const Va=()=>{if(!ve().elixir||h!=="playing")return;if(typeof e.useElixir=="function"){if(e.useElixir()===!1)return;tt=!0;return}if(!Ae||tt)return;const d=qa(Ae,t);tt=!0,Ht||(n=$r(n,Ae),Ht=!0,ce(n)),Me(`${d?.name||"영약"} 사용`),y&&ee.update({...y,elixir:{id:Ae,name:d?.name,color:d?.color,remaining:Na(n,Ae),used:!0}})},ee=new kc(a,{onPause:()=>e.setPaused(!0),onDash:()=>{Xt()||(ye.getActiveTip()==="dash"&&Jt("dash"),e.triggerDash())},onUltimate:()=>{ee.setFirstUltHighlight(!1),ye.getActiveTip()==="ultimate"&&Jt("ultimate"),e.triggerUltimate()},onUseElixir:()=>Va(),onBossAppear:d=>fo(d)});ee.setGameData(t),ee.el.style.display="none",oe.appendChild(ee.el);const De=new Cc(a,{onChoose:d=>{ye.getActiveTip()==="levelUp"&&Jt("levelUp"),e.chooseLevelUp(d)},onReroll:()=>e.rerollLevelUp(),onBanish:d=>e.banishLevelUp(d),onOpenPowerHelp:()=>Ie.open(n,t,"power")});oe.appendChild(De.el);const ye=new Bc(a,{onDismissTip:d=>Jt(d),onDismissAll:()=>{n={...n,onboarding:{...n.onboarding,dismissedAll:!0}},ce(n)}});oe.appendChild(ye.el);const xt=new zc(a,{onResume:()=>e.setPaused(!1),onOpenSettings:()=>fe.open(n.settings,!1),onOpenHelp:d=>Ie.open(n,t,d),onOpenManual:(d,p)=>Ie.openManual(n,t,{sectId:d,equippedSkillIds:p}),onToggleBgm:()=>Zt(),onToggleSfx:()=>ca(),onAbandon:()=>{xt.hide(),ye.hide(),ea(),C=null,ee.setDailyRule(null),e.endRun("abandon")}});oe.appendChild(xt.el);const Ee=new Fc(a,{onClose:()=>Ee.close(),onClaimAchievement:d=>{const p=Vr(n,d);return p?(n=p,ce(n),Me(`${d.name} 보상 수령!`),n):null},onStartDaily:d=>{C=d,gi(d.characterId,d.stageId,d.difficultyId,d.seed)},onQuickPlay:()=>{$=0,h="characters",W()},onOpenMastery:()=>{Xe.open(n,t,n.selectedCharacterId)},onReplayChapterStory:(d,p)=>{Ot=!0,at=p,_t=!1,n={...n,selectedStageId:d},h="story",W()},onReplayEnding:()=>{ra=!0,I=!1,h="ending",W()}});oe.appendChild(Ee.el);const Xe=new Rc(a,()=>Xe.close());oe.appendChild(Xe.el);const Ie=new mc(a,()=>Ie.close());oe.appendChild(Ie.el);const St=new Rl(a,void 0,()=>ka(t,l.getConfig()));oe.appendChild(St.el);const At=new tl(a);oe.appendChild(At.el);const Le=new Uc(a,{onClose:()=>Le.close(),onStartPlay:()=>{$=0,h="characters",W()},getAuthSession:()=>f(),onLinkGoogle:()=>{l.signInGoogle().then(d=>{d.ok?Le.refresh(n,_e()):Te.open()})}});oe.appendChild(Le.el);function _e(){return n.profile?.nickname||l.getSession().displayName}function it(d){n={...n,profile:{nickname:d,updatedAt:Date.now()}},ce(n),Le.refresh(n,d),(h==="title"||h==="result")&&W({preserveModals:!0})}function vt(d){const p=Pt(d),A=Mr(p);e.applySettings({...A,reduceFlash:p.reduceFlash||p.bloodEffect===!1});const R=window.__game,N=!p.muted&&p.bgmEnabled,K=!p.muted&&p.sfxEnabled;R?.setBgmEnabled?.(N),R?.setSfxEnabled?.(K),R?.audio?.setBgmEnabled?.(N),R?.audio?.setSfxEnabled?.(K)}function $t(d){const p=Pt(d);n={...n,settings:p},ce(n),ua(p),vt(p),xt.refreshAudio(p),fe.isOpenModal()&&fe.syncSettings(p),h==="title"&&W()}function Zt(){const d=Pt(n.settings),p=d.muted?!0:!d.bgmEnabled;$t({...d,muted:!1,bgmEnabled:p}),Me(a(p?"ui.audio.bgmOnToast":"ui.audio.bgmOffToast"))}function ca(){const d=Pt(n.settings),p=d.muted?!0:!d.sfxEnabled;$t({...d,muted:!1,sfxEnabled:p}),Me(a(p?"ui.audio.sfxOnToast":"ui.audio.sfxOffToast"))}function La(){const d=Pt(n.settings),p=!d.muted;$t({...d,muted:p}),Me(a(p?"ui.audio.muteOnToast":"ui.audio.muteOffToast"))}const fe=new ld(a,{onReturnToTitle:()=>{ge=null,be=!1,h="title",W()},onChange:d=>{const p=Pt(d);n={...n,settings:p},ce(n),ua(p),vt(p),xt.refreshAudio(p),h==="title"&&W()},onExportSave:()=>Sr(n),onImportSave:d=>{const p=kr(d);return p?(n=p,n.profile?.nickname&&l.setNickname(n.profile.nickname),ua(n.settings),vt(n.settings),W(),!0):!1},onResetSave:()=>{n=wr(),ua(n.settings),vt(n.settings),Me(a("ui.settings.resetDone")),fe.close(),W()},onOpenHelp:d=>{fe.close(),Ie.open(n,t,d)},onOpenChangelog:()=>{fe.close(),St.open()},onLinkGoogle:async d=>{const p=await l.linkGuestToGoogle(d);p.ok&&h==="title"&&W();const A=p.ok?p.message||"구글 계정에 연결되었다":p.code==="CANCELLED"?a("ui.auth.errCancelled"):p.code==="POPUP_BLOCKED"?a("ui.auth.errPopupBlocked"):p.message||a("ui.auth.errRetry");return p.ok?v():Me(A),{ok:p.ok,code:p.code,message:A}},onSignOut:async()=>{b=null,await l.signOut(),Te.refresh(),fe.refreshAuth(),Me(a("ui.settings.signedOutToast")),(h==="title"||h==="result")&&W()},onChangeNickname:async d=>{const p=await l.setNickname(d);return p.ok&&p.nickname&&it(p.nickname),p},onRedeemCoupon:async d=>{const p=await Ts(d);if(p.ok){const A=io(p);let R=0;for(const N of A)(N.type==="silver"||N.type==="gold")&&(R+=Math.max(0,Math.floor(N.amount)));R>0&&(n={...n,silver:n.silver+R,stats:{...n.stats,totalSilverEarned:n.stats.totalSilverEarned+R},updatedAt:Date.now()},ce(n),h==="training"&&W()),Me(a("ui.coupon.rewardTitle"))}return p},getAuthInfo:()=>({session:f(),config:l.getConfig()}),onClose:()=>fe.close()});oe.appendChild(fe.el);const Te=new sl(a,{getAuthInfo:()=>({session:f(),config:l.getConfig()}),onLinkGoogle:async d=>{const p=await l.linkGuestToGoogle(d);p.ok&&(h==="title"||h==="result")&&W();const A=p.ok?p.message||"구글 계정에 연결되었다":p.code==="CANCELLED"?a("ui.auth.errCancelled"):p.code==="POPUP_BLOCKED"?a("ui.auth.errPopupBlocked"):p.message||a("ui.auth.errRetry");return p.ok?v():Me(A),{ok:p.ok,code:p.code,message:A}},onSignOut:async()=>{b=null,await l.signOut(),Te.refresh(),fe.refreshAuth(),Me(a("ui.settings.signedOutToast")),(h==="title"||h==="result")&&W()},onChangeNickname:async d=>{const p=await l.setNickname(d);return p.ok&&p.nickname&&it(p.nickname),p},onClose:()=>{}});oe.appendChild(Te.el);const Ya=l.onChange(d=>{const p=u;u=d.mode,d.displayName&&d.displayName!==n.profile?.nickname&&(n={...n,profile:{nickname:d.displayName,updatedAt:Date.now()}},ce(n)),Te.refresh(),fe.refreshAuth(),Le.refresh(n,d.displayName||_e()),(h==="title"||h==="result")&&W({preserveModals:!0}),d.mode!=="google"?w():p!=="google"&&d.mode==="google"&&v()}),Oe=new Ac(l,a,{onEnteredAsGuest:d=>{it(d)},onNotice:d=>Me(d)});oe.appendChild(Oe.el);const pi=Hl(oe,a,n.settings.reduceFlash),Ge=new _l(a);oe.appendChild(Ge.el);const j=document.createElement("div");j.className="u1-banner-slot",j.style.display="none",oe.appendChild(j);const re=new Cl(a);oe.appendChild(re.el);const ue=new sc;oe.appendChild(ue.el);let Y=null,nt="bracket",Rt=null,Mt=null,X=null,jt=!1;function da(d=!1){if(Mt!==null&&(window.clearInterval(Mt),Mt=null),d&&jt){const p=window;try{p.__game?.stopTournament?.()}catch{}}jt=!1,X=null,ot.hide(),oe.classList.remove("in-tournament-duel")}function Gi(d,p,A,R,N){if(!Y)return;Mt!==null&&(window.clearInterval(Mt),Mt=null);const K=Da(Y),te=Un(Y),Fe=d?K.master?.loseLine||"훌륭한 실력입니다.":K.master?.winLine||"좋은 승부였습니다.";if(X&&(X={...X,status:"finished",outcome:{won:d,byDecision:p,verdictLabel:d?p?"판정승":"승리":"패배",playerHpPct:A,opponentHpPct:R,quote:Fe}},ot.update(X)),Y=bn(Y,{roundId:te,won:d,byDecision:p,playerHpPct:A,opponentHpPct:R,elapsedSec:N,opponent:K}),Y.finished){const st=Ia(t),pa=ft(),pe=es(n,Y,t,st,pa.version);Rt=pe,n=pe.updatedSave,ce(n)}}function or(){if(!Y)return;const d=Ia(t),p=Da(Y),A=Un(Y),R=d.aiTiers[A],N=t.characters[Y.playerSectId]??ae.huashan,K=[...Y.selectedSectSkills,Y.selectedCommonSkill].filter(Boolean),te=window;da(!0),ue.hideAll(),ea(),se.innerHTML="",ee.el.style.display="none",oe.classList.add("in-tournament-duel");const Fe=Math.round((N.stats?.maxHp??92)*10),ke=Math.round((t.characters[p.sectId]?.stats?.maxHp??92)*10);if(X={roundId:A,roundName:R.roundName,timeRemainingSec:d.roundDurationSec,isOvertime:!1,countdownText:"셋",playerSectId:Y.playerSectId,playerSectName:N.sect,playerName:N.name,playerColor:N.color,playerHp:Fe,playerMaxHp:Fe,playerUltPct:0,playerDashCd:0,playerDashMax:2.2,opponentSectId:p.sectId,opponentSectName:p.sectName,opponentName:p.name,opponentTitle:p.title,opponentColor:p.color,opponentIntroLine:p.master?.introLine||"한 수 겨뤄 봅시다.",opponentHp:ke,opponentMaxHp:ke,opponentUltPct:0,status:"countdown"},typeof te.__game?.startTournament=="function"){jt=!0,ot.setEngineManaged(!1),ot.update(X);try{te.__game.startTournament({charId:Y.playerSectId,opponentSectId:p.sectId,roundId:A,seed:Y.seed+Y.roundIdx,skills:K,hideHudRoot:!1})}catch{}let st=!1;Mt=window.setInterval(()=>{if(!X)return;const pe=te.__game?.getTournamentState?.()?.match;if(!pe)return;const Aa=typeof pe.countdownTimer=="number"?pe.countdownTimer:0,It=pe.status==="countdown"?Aa>2?"셋":Aa>1?"둘":"하나":void 0,yt={...X,countdownText:It,timeRemainingSec:typeof pe.timeRemainingSec=="number"?pe.timeRemainingSec:X.timeRemainingSec,isOvertime:pe.status==="overtime",playerHp:typeof pe.player?.hp=="number"?pe.player.hp:X.playerHp,playerMaxHp:typeof pe.player?.maxHp=="number"?pe.player.maxHp:X.playerMaxHp,playerUltPct:typeof pe.player?.ultGauge=="number"?pe.player.ultGauge:X.playerUltPct,playerDashCd:typeof pe.player?.dashCooldown=="number"?pe.player.dashCooldown:0,playerDashMax:typeof pe.player?.dashCooldownMax=="number"?pe.player.dashCooldownMax:2.2,opponentHp:typeof pe.opponent?.hp=="number"?pe.opponent.hp:X.opponentHp,opponentMaxHp:typeof pe.opponent?.maxHp=="number"?pe.opponent.maxHp:X.opponentMaxHp,opponentUltPct:typeof pe.opponent?.ultGauge=="number"?pe.opponent.ultGauge:X.opponentUltPct,status:pe.status==="finished"?"finished":pe.status==="countdown"?"countdown":"fighting"};if(X=yt,pe.status==="finished"&&pe.result&&!st){st=!0;const pt=pe.result.winner==="player",mi=pe.result.reason!=="ko"&&pe.result.reason!=="overtimeKo",Xi=Math.round((pe.result.playerHpRatio??0)*100),gr=Math.round((pe.result.opponentHpRatio??0)*100);Gi(pt,mi,Xi,gr,Math.round(pe.result.elapsedSec??0));return}ot.update(yt)},160);return}jt=!1,ot.setEngineManaged(!1);let Ke=0;ot.update(X),Mt=window.setInterval(()=>{if(!X||X.status==="finished")return;if(Ke+=1,Ke<=3){X={...X,countdownText:["셋","둘","하나","개전!"][Ke]??"개전!",status:Ke>=3?"fighting":"countdown"},ot.update(X);return}const st=Math.max(0,X.timeRemainingSec-1),pa=Math.max(0,X.playerDashCd-1),pe=34+Ke*17%28,Aa=26+Ke*13%24,It=Math.max(0,X.opponentHp-pe),yt=Math.max(0,X.playerHp-Aa);if(X={...X,status:"fighting",countdownText:void 0,timeRemainingSec:st,playerDashCd:pa,playerHp:yt,opponentHp:It,playerUltPct:Math.min(100,X.playerUltPct+12),opponentUltPct:Math.min(100,X.opponentUltPct+9)},ot.update(X),It<=0||yt<=0||st<=0){const pt=Math.round(yt/Math.max(1,Fe)*100),mi=Math.round(It/Math.max(1,ke)*100),Xi=It<=0||st<=0&&pt>=mi;Gi(Xi,st<=0&&It>0&&yt>0,pt,mi,d.roundDurationSec-st)}},850)}const ot=new fd({onDash:()=>{if(jt){e.triggerDash();return}!X||X.status!=="fighting"||X.playerDashCd>.05||(X={...X,playerDashCd:X.playerDashMax,playerUltPct:Math.min(100,X.playerUltPct+8)},ot.update(X))},onUltimate:()=>{if(jt){e.triggerUltimate();return}if(!X||X.status!=="fighting"||X.playerUltPct<100)return;const d=Math.round(X.opponentMaxHp*.22),p=Math.max(0,X.opponentHp-d);if(X={...X,playerUltPct:0,opponentHp:p},ot.update(X),p<=0){const A=Math.round(X.playerHp/Math.max(1,X.playerMaxHp)*100);Gi(!0,!1,A,0,Math.max(1,90-X.timeRemainingSec))}},onForfeit:()=>{da(!0),h="tournament",nt="bracket",W()},onContinueAfterMatch:()=>{da(!0),h="tournament",Y?.finished?nt="result":nt="swap",W()}});oe.appendChild(ot.el);function Ki(d){Ca=d,oe.classList.toggle("u1-kbd-mode",d),oe.classList.toggle("u1-touch-mode",!d),typeof document<"u"&&document.documentElement&&(document.documentElement.classList.toggle("u1-kbd-mode",d),document.documentElement.classList.toggle("u1-touch-mode",!d)),ye.setKeyboardMode(d)}function uo(d){const p=n.selectedCompanionId??null;if(!p||p===d)return null;const A=t.characters[p]??ae[p];return A&&(Ga()||gt(n,p,A))?p:null}function Wi(d,p){const A=Date.now();if(A-J<3200)return;const R=window.__game?.stats?.();let N=d||R?.companionId||null;if(!N&&p){for(const[ke,Ke]of Object.entries({...ae,...t.characters}))if(Ke.name&&p.includes(Ke.name)||Ke.sect&&p.includes(Ke.sect)){N=ke;break}}if(!N)try{const ke=new URLSearchParams(window.location.search);N=ke.get("companion")||ke.get("ally")||n.selectedCompanionId||null}catch{N=n.selectedCompanionId||null}if(!N)return;const K=t.characters[N]??ae[N];if(!K)return;J=A;const te=t.skills[K.ultimate]?.name||na[K.ultimate]||"합격 지원",Fe=a("ui.companion.alertJoined",{name:te});ee.showCompanionAlert(N,K.sect,K.name,K.color,K.secondaryColor??"#1a1e2e",Fe,3400)}function Jt(d){d==="ultimate"&&ee.setFirstUltHighlight(!1),ye.hide(),!n.onboarding.seenTips.includes(d)&&(n={...n,onboarding:{...n.onboarding,seenTips:[...n.onboarding.seenTips,d]}},ce(n))}function Ut(d){n.onboarding.seenTips.includes(d)||(n={...n,onboarding:{...n.onboarding,seenTips:[...n.onboarding.seenTips,d]}},ce(n))}function ua(d){ee.setLeftHandMode(d.leftHandMode),ye.setLeftHandMode(d.leftHandMode),oe.classList.toggle("reduce-motion",d.reduceFlash),oe.classList.toggle("blood-off",d.bloodEffect===!1),document.documentElement.dataset.bloodEffect=d.bloodEffect===!1?"0":"1",pi.setReduceMotion(d.reduceFlash),hl({reduceMotion:d.reduceFlash,lowSpec:d.quality==="low",muted:d.muted||d.sfxEnabled===!1,sfxVolume:Math.max(0,Math.min(1,d.sfxVolume*d.masterVolume))}),oe.classList.toggle("u1-text-large",d.textScale==="large"),oe.classList.toggle("u1-text-xlarge",d.textScale==="xlarge");const p=Xn.find(R=>R.id===d.colorblindEnemyRim)??Xn[0];oe.style.setProperty("--enemy-rim-color",p.hex),document.documentElement.dataset.enemyRim=p.id,document.documentElement.dataset.quality=d.quality,document.documentElement.dataset.swipeDash=d.swipeDashEnabled?"1":"0",document.documentElement.dataset.swipeDashSensitivity=d.swipeDashSensitivity,document.documentElement.dataset.dashAim=d.dashAimEnabled!==!1?"1":"0",document.documentElement.dataset.dashAimTimeout=d.dashAimTimeoutAction==="cancel"?"cancel":"dash",document.documentElement.style.setProperty("--enemy-rim-color",p.hex),window.__game?.setDashAimSettings?.({enabled:d.dashAimEnabled!==!1,timeoutAction:d.dashAimTimeoutAction==="cancel"?"cancel":"dash"})}function Vi(){D!==null&&(window.clearTimeout(D),D=null),T!==null&&(window.clearTimeout(T),T=null)}function ut(){ea()}function ea(){Vi(),et.length=0,Qt=null,j.innerHTML="",j.style.display="none",re.hide()}function po(){if(Qt!==null||T!==null)return;const d=et.shift();if(!d){j.innerHTML="",j.style.display="none";return}if(h==="playing"&&(y?.phase==="paused"||y?.phase==="levelUp")){et.length=0,j.innerHTML="",j.style.display="none";return}if(Qt=d.key,oe.classList.toggle("in-combat",h==="playing"),oe.classList.toggle("has-top-banner",ee.hasTopBanner()),oe.classList.toggle("has-perf-chip",ee.hasPerfChip()),d.kind==="bossEntry"){const p=d.boss.introLine?`<div class="u1-boss-entry-quote">“${o(d.boss.introLine)}”</div>`:"";j.innerHTML=`
        <div class="u1-boss-entry-banner u1-banner-capped" role="status">
          <div class="u1-boss-entry-tag">${o(a("ui.hud.bossTag"))}</div>
          <div class="u1-boss-entry-name">${o(d.boss.name)}</div>
          ${p}
        </div>
      `}else d.kind==="cutin"?(d.sectColor&&Yi(d.sectColor),j.innerHTML=`
        <div class="u1-cutin-banner u1-banner-capped" role="status">
          <div class="u1-cutin-tag">${o(d.tag)}</div>
          <div class="u1-cutin-name">${o(d.name)}</div>
        </div>
      `):j.innerHTML=`
        <div class="u1-toast u1-toast-queued" role="status">${o(d.text)}</div>
      `;j.style.display="flex",D=window.setTimeout(()=>{D=null,Qt=null,j.innerHTML="",j.style.display="none",et.length>0&&(T=window.setTimeout(()=>{T=null,po()},120))},d.durationMs)}function go(d){const p=Date.now(),A=He.get(d.key)??0;if(p-A<2500||Qt===d.key||et.some(N=>N.key===d.key))return;if(He.set(d.key,p),et.length>=3){let N=et.findIndex(K=>K.priority<=d.priority);if(N<0)return;et.splice(N,1)}let R=et.length;for(let N=0;N<et.length;N+=1)if(d.priority>et[N].priority){R=N;break}et.splice(R,0,d),po()}function Me(d){const p=d.trim();if(p&&!p.startsWith("마두 출현")&&!(Ea()&&p.startsWith("정예 등장"))){if(h==="playing"&&(p.includes("동행 합격")||p.includes("합격 지원"))){Wi(void 0,p);return}h==="playing"&&y?.defenseEvent&&(p.includes("봉화대")||p.includes("사형제")||p.includes("현판")||p.includes("결계석"))&&!p.includes("성공")&&!p.includes("실패")||h==="playing"&&(y?.phase==="paused"||y?.phase==="levelUp")||(p.includes("비급 상자")&&ye.maybeShow("chest",n.onboarding)&&Ut("chest"),go({kind:"toast",priority:1,key:`toast:${p}`,durationMs:2e3,text:p}))}}function fo(d){Vi(),et.length=0,Qt=null,j.innerHTML="",j.style.display="none",ue.hideAll();const p=_a(d.id,d.name,y?.stageId??n.selectedStageId,t,a,d.introLine);re.show({...d,introLine:p.appear||d.introLine}),ye.maybeShow("bossPatternAim",n.onboarding)&&Ut("bossPatternAim")}function ho(d,p,A){A&&Yi(A),!Ea()&&go({kind:"cutin",priority:2,key:`cutin:${d}:${p}`,durationMs:950,tag:d,name:p,sectColor:A})}function sr(){n.settings.reduceFlash||n.settings.bloodEffect===!1||(la.classList.add("active"),F!==null&&window.clearTimeout(F),F=window.setTimeout(()=>{la.classList.remove("active"),F=null},150),zo(n.settings.vibration,28))}function Yi(d){oe.style.setProperty("--sect-color",d),oe.style.setProperty("--sect-glow",qt(d,.36)),oe.style.setProperty("--sect-contrast",Wt(d))}function gi(d,p,A,R){Tt(),q="",B=null,k="",E=!1,U=!1,H=0,V=0,J=0,Z=null,Vt=!1,dt=null,Yt="",Sa=1,$a=p,ue.hideAll(),Se("result"),Se("training"),Se("hud-silver"),ee.resetRunTracking(),ee.setDailyRule(C?{id:C.ruleId,title:C.ruleTitle}:null),ea(),ye.hide();const N=uo(d);n={...n,selectedCharacterId:d,selectedCompanionId:N,selectedStageId:p,selectedDifficultyId:A},ce(n);const K=Zi(n,t.meta),te=ve().elixir?Sn(n,t):null;Ae=te,tt=!1,Ht=!1,Ge.show({characterId:d,companionId:N,stageId:p,difficultyId:A,data:t,onRetry:()=>gi(d,p,A,R)}),h="playing",se.innerHTML="",ee.el.style.display="flex",e.startRun({characterId:d,companionId:N,stageId:p,difficultyId:A,metaBonuses:K,seed:R,dailyRuleId:C?.ruleId,dailyRuleTitle:C?.ruleTitle,dailyRuleDesc:C?.ruleDesc,elixirId:te})}function fi(d,p,A,R){if(C=null,n={...n,selectedCharacterId:d,selectedStageId:p,selectedDifficultyId:A},ce(n),R?.singleCutStory){at="intro",Ot=!1,_t=!0,h="story",W();return}!(n.settings.skipSeenStories!==!1)||!n.onboarding.seenStories.includes(p)?(at="intro",Ot=!1,_t=!1,h="story",W()):gi(d,p,A)}function rr(d){const p=n.onboarding.seenOutros??[];p.includes(d)||(n={...n,onboarding:{...n.onboarding,seenOutros:[...p,d]}},ce(n))}function mo(d){if(!d)return;const p=n.onboarding.metCharacters??[];p.includes(d)||(n={...n,onboarding:{...n.onboarding,metCharacters:[...p,d]}},ce(n))}async function lr(){const d=window.__game?.cloudSave?.awaitLastRunSync;if(typeof d=="function")try{await Promise.race([Promise.resolve(d()),new Promise(A=>window.setTimeout(A,1500))])}catch{}const p=ft().build;try{const A=await Promise.race([_i(!0),new Promise(R=>window.setTimeout(()=>R(null),900))]);A&&p&&A.build&&A.build!==p&&Me("새 판본이 반영되었다 — 다음 판 뒤 새로고침을 권한다")}catch{}}function cr(d,p,A,R){bt||(bt=!0,lr().finally(()=>{bt=!1,Tt(),C=null,ee.setDailyRule(null),n={...n,selectedCharacterId:p,selectedCompanionId:A,selectedStageId:d,selectedDifficultyId:R},ce(n);const N=n.onboarding.seenStories.includes(d);fi(p,d,R,{singleCutStory:N&&n.settings.skipSeenStories===!1})}))}function dr(d){n.onboarding.seenStories.includes(d)||(n={...n,onboarding:{...n.onboarding,seenStories:[...n.onboarding.seenStories,d]}},ce(n))}function ur(d){let p=!1,A=n.discoveredSkills,R=n.discoveredEvolutions,N=n.discoveredEnemies,K=n.stats.eventSuccessCounts;for(const te of d.weapons)te.id&&!A.includes(te.id)&&(A===n.discoveredSkills&&(A=[...A]),A.push(te.id),p=!0),te.evolved&&te.id&&!R.includes(te.id)&&(R===n.discoveredEvolutions&&(R=[...R]),R.push(te.id),p=!0);for(const te of d.passives)te.id&&!A.includes(te.id)&&(A===n.discoveredSkills&&(A=[...A]),A.push(te.id),p=!0);d.boss?.id&&!N.includes(d.boss.id)&&(N===n.discoveredEnemies&&(N=[...N]),N.push(d.boss.id),p=!0);for(const te of bd)d.elapsedSec>=te.sec&&t.enemies[te.id]&&!N.includes(te.id)&&(N===n.discoveredEnemies&&(N=[...N]),N.push(te.id),p=!0);if(d.defenseEvent&&d.defenseEvent.status==="success"){const te=`${d.defenseEvent.type}:${Math.floor(d.elapsedSec/30)}`;te!==k&&(k=te,K={...K,[d.defenseEvent.type]:(K[d.defenseEvent.type]??0)+1},p=!0)}p&&(n={...n,discoveredSkills:A,discoveredEvolutions:R,discoveredEnemies:N,stats:{...n.stats,eventSuccessCounts:K}},ce(n))}function W(d){if(M=!1,Se("result"),Se("training"),d?.preserveModals||(Ee.close(),Le.close(),Ie.close()),ut(),ea(),h==="playing"){se.innerHTML="",ee.el.style.display="flex";return}if(ee.el.style.display="none",x||De.update(null),xt.hide(),ye.hide(),ze(h),h==="title")$=0,gd(se,n,t.meta,a,{onStart:()=>{$=0;const p=n.stats.totalRuns>0||Object.values(n.clearedStages).some(A=>!!A?.cleared);ve().hub&&p?ct():(h="characters",ze("characters"),W())},onTournament:ka(t,l.getConfig())?()=>{ut();const p=Ia(t);Y=ga(n.selectedCharacterId||"huashan",t,p),nt="bracket",Rt=null,h="tournament",W(),gc(t).then(A=>{h!=="tournament"||!Y||Y.history.length===0&&(Y=ga(Y.playerSectId,t,A,Y.seed),W())})}:void 0,onTraining:()=>{L=null,h="training",W()},onRecords:()=>{ut(),Ee.open(n,t,"history")},onRanking:()=>{ut(),Le.open(n,t,_e(),l.getConfig(),{highlightRunId:Q,prevBestRank:de})},onDaily:()=>{ut(),Ee.open(n,t,"daily")},onSettings:()=>{ut(),fe.setSeclusionFeatureEnabled(ve().seclusion),fe.setReturnToTitleVisible(!1),fe.open(n.settings,!0)},onOpenAccount:()=>{ut(),Te.open()},onHelp:()=>{ut(),Ie.open(n,t,"power")},onManual:()=>{ut(),Ie.openManual(n,t,{sectId:n.selectedCharacterId})},onOpenChangelog:()=>{ut(),St.open()},onToggleBgm:()=>Zt(),onToggleSfx:()=>ca()},l.getConfig(),_e(),f(),ve());else if(h==="hub"){if(!ve().hub){h="title",W();return}xc(se,n,t,a,{onStartStage:p=>{fi(n.selectedCharacterId,p,n.selectedDifficultyId)},onSelectStage:p=>{n={...n,selectedStageId:p},ce(n),W()},onOpenStagePicker:()=>{h="stages",W()},onOpenTraining:()=>{L=null,je="upgrades",h="training",W()},onOpenApothecary:()=>{L=null,je="apothecary",h="training",W()},onOpenSeclusion:()=>{L=null,je="seclusion",Ue=null,xe=null,h="training",W()},onOpenCharacters:()=>{$=0,h="characters",W()},onOpenCompanion:()=>{h="companion",W()},onOpenRecords:()=>{ut(),Ee.open(n,t,"history")},onOpenSettings:()=>{ut(),fe.setSeclusionFeatureEnabled(ve().seclusion),fe.setReturnToTitleVisible(!0),fe.open(n.settings,!0)}},{justClearedStageId:ge,returnedFromDefeat:be,...le??{},flags:ve(),elixirTotalCount:le?.elixirTotalCount??Ss(n),seclusionFull:le?.seclusionFull??to(n,t.meta)})}else if(h==="characters")Wc(se,n,t,n.selectedCharacterId,$,a,{onSelectCharacter:(p,A)=>{$=A,n={...n,selectedCharacterId:p},ce(n),W()},onBack:()=>{$=0,ct()},onConfirm:p=>{$=0;const A=n.selectedCompanionId===p?null:n.selectedCompanionId??null;n={...n,selectedCharacterId:p,selectedCompanionId:A},ce(n),h="stages",W()},onQuickStart:p=>{$=0;const A=n.selectedCompanionId===p?null:n.selectedCompanionId??null;n={...n,selectedCharacterId:p,selectedCompanionId:A},ce(n),h="companion",W()},onOpenMastery:p=>{Xe.open(n,t,p)},onOpenPowerHelp:()=>{Ie.open(n,t,"power")},onOpenManual:p=>{Ie.openManual(n,t,{sectId:p})}});else if(h==="companion"){const p=n.selectedCharacterId,A=uo(p);tc(se,n,t,p,A,a,{onSelectCompanion:R=>{n={...n,selectedCompanionId:R},ce(n),W()},onSelectElixir:R=>{n=Er(n,R),ce(n),W()},onGoApothecary:()=>{L=null,je="apothecary",h="training",W()},onBack:()=>{$=0,ve().hub?ct():(h="characters",W())},onPickStage:()=>{h="stages",ze("stages"),W()},onStartRun:R=>{n={...n,selectedCompanionId:R},ce(n),fi(p,n.selectedStageId,n.selectedDifficultyId)}},ve())}else if(h==="stages")nr(se,n,t,n.selectedCharacterId,n.selectedStageId,n.selectedDifficultyId,a,{onSelectStage:p=>{n={...n,selectedStageId:p},ce(n),W()},onSelectDifficulty:p=>{n={...n,selectedDifficultyId:p},ce(n),W()},onBack:()=>{$=0,ve().hub?ct():(h="companion",W())},onStartRun:(p,A)=>{fi(n.selectedCharacterId,p,A)}});else if(h==="story"){const p=n.selectedStageId,A=n.selectedCharacterId,R=n.selectedDifficultyId,N=_t,K=at,te=Ot;_t=!1;const Fe=()=>{if(te){Ot=!1,at="intro",h="title",W(),Ee.open(n,t,"story");return}if(K==="outro"){rr(p),B?.newlyUnlockedStages?.[0]&&(n={...n,selectedStageId:B.newlyUnlockedStages[0]},ce(n)),at="intro",h="result",W();return}dr(p),gi(A,p,R)};ud(se,p,A,t,a,{onComplete:Fe,onSkip:Fe},{singleCut:N,mode:K,isReplay:te})}else if(h==="training")Ze();else if(h==="result"){const p=y?.result??null;if(!p){h="title",W();return}const A=ee.getRunTelemetry(),R=window.__game?.stats?.(),N=p.companionId!==void 0?p.companionId:R&&"companionId"in R?R.companionId??null:n.selectedCompanionId??null,K=ve().elixir?p.elixirId!==void 0?p.elixirId:Ae:null,te=K?qa(K,t):null,Fe={...p,companionId:N,maxCombo:p.maxCombo??A.maxCombo,damageTaken:p.damageTaken??A.damageTaken,elixirId:K,elixirName:K?p.elixirName??te?.name:void 0,elixirUsed:K?p.elixirUsed!==void 0?p.elixirUsed:tt:!1};Jc(se,Fe,B,n,t,a,{onNextChapter:ke=>{cr(ke,Fe.characterId,N??null,Fe.difficultyId)},onGoEnding:()=>{Tt(),I=!1,h="ending",W()},onRetry:()=>{Tt(),ie=0,q="",B=null,k="",E=!1,U=!1,H=0,V=0,J=0,Ae=ve().elixir?Sn(n,t):null,tt=!1,Ht=!1,ee.resetRunTracking(),h="playing",se.innerHTML="",ee.el.style.display="flex",e.retryRun()},onTraining:()=>{C=null,ee.setDailyRule(null),e.endRun("returnToTitle"),L=null,h="training",W()},onContinueToHub:()=>{ie=p.victory?ie:0,C=null,ee.setDailyRule(null),e.endRun("returnToTitle"),p.victory&&B?.newlyUnlockedStages?.[0]&&(n={...n,selectedStageId:B.newlyUnlockedStages[0]},ce(n)),ct({justClearedStageId:p.victory?p.stageId:null,returnedFromDefeat:!p.victory})},onTitle:()=>{ie=0,C=null,ee.setDailyRule(null),e.endRun("returnToTitle"),h="title",W()},onRanking:()=>{Le.open(n,t,_e(),l.getConfig(),{highlightRunId:Q,prevBestRank:de})},onOpenChangelog:()=>{St.open()}},_e(),Z,f(),{chapterStreak:ie,autoContinueDelaySec:ne,flags:ve()})}else if(h==="ending"){const p=ra,A=!p&&!!y?.result;pc(se,a,{onGoResult:A?()=>{h="result",W()}:void 0,onGoTitle:()=>{if(p){ra=!1,h="title",W(),Ee.open(n,t,"story");return}C=null,ee.setDailyRule(null),A&&e.endRun("returnToTitle"),ct({justClearedStageId:"ch11"})}},I,{characterId:y?.result?.characterId??n.selectedCharacterId,save:n,data:t,isReplay:p}),I=!1}else if(h==="tournament"){if(!ka(t,l.getConfig())&&!Y){h="title",W();return}const p=Ia(t);Y||(Y=ga(n.selectedCharacterId||"huashan",t,p)),hd(se,nt,Y,Rt,n,t,p,a,{onBack:()=>{da(),h="title",W()},onSelectSect:A=>{n={...n,selectedCharacterId:A},ce(n),Y=ga(A,t,p),Rt=null,W()},onSetView:A=>{nt=A,W()},onUpdateLoadout:(A,R)=>{Y&&(Y={...Y,selectedSectSkills:A,selectedCommonSkill:R},W())},onStartMatch:()=>or(),onRestartTournament:()=>{Y=ga(Y?.playerSectId||n.selectedCharacterId||"huashan",t,p),nt="bracket",Rt=null,W()},onOpenRanking:()=>{Le.open(n,t,_e(),l.getConfig(),{scope:"local",category:"tournamentStreak"})}})}}function Ze(){const d=O;O=void 0,md(se,n,t.meta,M,L,a,{onSwitchTab:p=>{je=p,M=!1,Ue=null,xe=null,Ze()},onOpenSeclusionPicker:p=>{Ue=Ue===p?null:p,Ze()},onAssignSeclusion:(p,A)=>{n=Br(n,p,A),Ue=null,xe=null,!Mn(n).notifyPrompted&&!n.settings.seclusionNotify&&va()!=="denied"&&(sa=!0),ce(n),Re();const N=t.characters[A]?.sect??A;Me(`${N} 폐관수련 시작`),Ze()},onClaimSeclusionSlot:p=>{const A=To(n,[p],t.meta);n=A.save,Ue=null,xe=A.items.length>0?{totalClaimedXp:A.totalClaimedXp,items:A.items}:null,ce(n),Re(),Ze()},onClaimAllSeclusion:()=>{const p=To(n,[0,1],t.meta);p.items.length!==0&&(n=p.save,Ue=null,xe={totalClaimedXp:p.totalClaimedXp,items:p.items},ce(n),Re(),Ze())},onUnlockSeclusionSlot2:()=>{if($n(t.meta).slot2UpgradeId){je="upgrades",Me("수련 목록에서 수련실 넓히기를 익힐 수 있습니다"),Ze();return}const A=n.silver,R=Ir(n,t.meta);if(!R){Me(a("ui.training.needSilver"));return}n=R,O=A,ce(n),Me("2번 수련실이 열렸습니다"),Ze()},onAnswerSeclusionNotify:p=>{if(sa=!1,n=Rr(n),!p){n={...n,settings:{...n.settings,seclusionNotify:!1}},ce(n),Ze();return}if(typeof Notification<"u"&&Notification.permission==="default"){ce(n),Notification.requestPermission().then(R=>{const N=R==="granted";n={...n,settings:{...n.settings,seclusionNotify:N}},ce(n),Re(),h==="training"&&Ze()}),Ze();return}const A=va()==="granted";n={...n,settings:{...n.settings,seclusionNotify:A}},ce(n),Re(),Ze()},onBuyElixir:p=>{const A=n.silver,R=Ar(n,p);if(!R){const N=Na(n,p.id);Me(N>=p.maxStack?`${p.name} 보유 한도(${p.maxStack}개)에 도달했습니다`:a("ui.training.needSilver"));return}n=R,O=A,M=!1,L=`elixir:${p.id}`,ce(n),Me(`${p.name} 구비 완료 (보유 ${Na(n,p.id)}/${p.maxStack})`),Ze(),P!==null&&window.clearTimeout(P),he!==null&&window.clearTimeout(he),P=window.setTimeout(()=>{L=null,P=null},620)},onPurchase:p=>{const A=n.silver,R=Tr(n,p);if(!R){Me(a("ui.training.needSilver"));return}n=R,O=A,M=!1,L=p.id,ce(n),Me(a("ui.training.purchased",{name:p.name})),Ze(),P!==null&&window.clearTimeout(P),he!==null&&window.clearTimeout(he),P=window.setTimeout(()=>{L=null,P=null},620)},onRefundAll:()=>{if(!M){M=!0,Ze();return}const p=n.silver;n=Lr(n,t.meta),O=p,M=!1,L=null,ce(n),Me(a("ui.training.refundDone")),Ze()},onBack:()=>{Se("training"),L=null,Ue=null,xe=null,ct()}},d,je,{data:t,flags:ve(),seclusionPickerSlot:Ue,seclusionNotifyPromptOpen:sa,seclusionClaimNotice:xe})}function pr(d){const p=ye.getActiveTip();if(p==="ultimate"&&!d.ultimate.ready?(ee.setFirstUltHighlight(!1),ye.dismissIfActive("ultimate",!0)):p==="dash"&&d.dash.charges<=0?ye.dismissIfActive("dash",!0):p==="levelUp"&&d.phase!=="levelUp"&&ye.dismissIfActive("levelUp",!0),n.onboarding.dismissedAll)return;if(d.phase==="levelUp"&&d.levelUp){ee.hideSwipeDashGuide(),ee.hideOpeningControlBar(),ye.maybeShow("levelUp",n.onboarding)&&(H=Date.now(),Ut("levelUp"));return}if(d.phase!=="playing"){ee.setFirstUltHighlight(!1),ee.hideSwipeDashGuide(),ee.hideOpeningControlBar(),ye.hide();return}const A=Date.now();if(d.ultimate.ready&&!n.onboarding.seenTips.includes("ultimate")){ee.hideSwipeDashGuide(),ee.hideOpeningControlBar(),ye.getActiveTip()&&ye.getActiveTip()!=="ultimate"&&ye.hide(),ye.maybeShow("ultimate",n.onboarding)&&(H=A,ee.setFirstUltHighlight(!0),Ut("ultimate"));return}if(ye.getActiveTip()||ee.isOpeningGuideVisible())return;const R=H===0||A-H>=6500;if(!E&&Ca&&d.elapsedSec>=6&&d.elapsedSec<14&&R&&(E=!0,!n.onboarding.seenTips.includes("controlsBar"))){ee.showOpeningControlBar(3e3),H=A,Ut("controlsBar");return}if(!U&&!Xt()&&d.elapsedSec>=11&&d.elapsedSec<40&&R&&!n.onboarding.seenTips.includes("swipeDash")){U=!0,ee.showSwipeDashGuide(Ca,3200),H=A,Ut("swipeDash"),Ut("dash");return}if(!R)return;if(d.elapsedSec>=22&&!n.onboarding.seenTips.includes("qiGauge")&&(d.qiReady||typeof d.qiGauge=="number"&&d.qiGauge>=85)){ye.maybeShow("qiGauge",n.onboarding)&&(H=A,Ut("qiGauge"));return}!Xt()&&d.dash.charges>0&&d.elapsedSec>=16&&d.elapsedSec<=35&&ye.maybeShow("dash",n.onboarding)&&(H=A,Ut("dash"))}function hi(d){const p=d!==void 0?d:e.getRunState();if(y=p,!p)return;if(Yi(p.sectColor),p.phase==="victory"||p.phase==="defeat"){ye.hide(),De.update(null),xt.hide(),ea();let N=!1,K=q;if(p.result){const ke=`${p.result.characterId}:${p.result.stageId}:${Math.round(p.result.elapsedSec)}:${p.result.kills}:${p.result.silverEarned}:${p.result.victory}`;if(K=ke,ke!==q){q=ke,N=!0;const Ke=C!==null,st=Ke?Math.round(p.result.silverEarned*(C.silverBonusPct/100)):0,pa=p.result.silverEarned+st,pe=window.__game?.stats?.(),Aa=p.result.companionId!==void 0?p.result.companionId:pe&&"companionId"in pe?pe.companionId??null:n.selectedCompanionId??null,It=Za(n,_e(),{category:"bestTime",stageId:"all"});de=It.length>0?It.length+1:null;const yt=Cr(n,{characterId:p.result.characterId,companionId:Aa,stageId:p.result.stageId,difficultyId:p.result.difficultyId,victory:p.result.victory,elapsedSec:p.result.elapsedSec,kills:p.result.kills,silverEarned:pa,level:p.result.level,weaponIds:p.result.weapons.map(pt=>pt.id),passiveIds:p.result.passives.map(pt=>pt.id),evolvedIds:p.result.weapons.filter(pt=>pt.evolved).map(pt=>pt.id),isDaily:Ke,dailyDateKey:C?.dateKey},t.characters,t.meta);n=yt.save,p.result.victory&&yt.newlyUnlockedStages.length>0&&(n={...n,selectedStageId:yt.newlyUnlockedStages[0]}),Q=n.bestRecords[0]?.id??null,B=yt,ie=p.result.victory?ie+1:0,ce(n)}}const te=p.phase==="victory"&&p.result?.stageId==="ch11";if(p.phase==="victory"){const ke=p.result?.stageId||p.stageId;ke&&No(ke),wa(t)}if(p.phase==="victory"&&dt){const ke=_a(dt,Yt||"마두",$a,t,a);ue.showDialogue({speakerId:dt,speakerName:Yt||"마두",roleTag:"격파",text:ke.defeat,mood:"defeat",durationMs:2200}),dt=null}const Fe=()=>{if(_=null,S="",ee.el.classList.remove("cinematic-hide"),ue.hideAll(),te)ra=!1,I=!1,h="ending";else if(p.phase==="victory"&&p.result?.stageId){const ke=p.result.stageId,Ke=n.settings.skipSeenStories!==!1,st=(n.onboarding.seenOutros??[]).includes(ke);!!(me(`${ke}_end`)||me(`${ke}_3`)||me(`${ke}_1`))&&(!Ke||!st)?(at="outro",Ot=!1,_t=!1,n={...n,selectedStageId:ke},h="story"):(B?.newlyUnlockedStages?.[0]&&(n={...n,selectedStageId:B.newlyUnlockedStages[0]},ce(n)),h="result")}else h="result";W()};if(N){const ke=ui(p);if(ke>0&&h==="playing"){Tt(),S=K,ee.el.classList.add("cinematic-hide"),_=window.setTimeout(()=>{S===K&&Fe()},ke);return}Tt(),Fe();return}if(_!==null)return;h!=="result"&&h!=="ending"&&!(h==="story"&&at==="outro")&&Fe();return}if(p.phase==="idle"){h==="playing"&&ct();return}if(h!=="playing"&&(h="playing",se.innerHTML="",ee.el.style.display="flex"),p.phase==="playing"&&Ge.isActive()&&Ge.markReady(),ur(p),p.phase==="playing"&&!Vt&&p.elapsedSec>=.4&&p.elapsedSec<8){Vt=!0;const N=t.characters[p.characterId]??ae[p.characterId]??ae.huashan,K=On(p.stageId,p.characterId,t,a);ue.showHeroSpeech({characterId:p.characterId,name:N.name,sect:N.sect,text:K.defaultStartLine,accentColor:p.sectColor||N.color,durationMs:3200})}if(p.boss&&p.boss.hp>0&&p.boss.maxHp>0){if(Z={name:p.boss.name,hpPct:Math.max(1,Math.min(99,Math.round(p.boss.hp/p.boss.maxHp*100)))},p.boss.id!==dt)dt=p.boss.id,Yt=p.boss.name,Sa=p.boss.phase,$a=p.stageId,mo(p.boss.id),No(p.stageId),wa(t),ue.hideAll();else if(p.boss.phase>Sa){Sa=p.boss.phase;const N=_a(p.boss.id,p.boss.name,p.stageId,t,a),K=p.boss.phase>=3&&N.phase3||N.phase2;K&&(re.hide(),ue.showDialogue({speakerId:p.boss.id,speakerName:p.boss.name,roleTag:`${p.boss.phase}단계 격노`,text:K,mood:"phase",durationMs:2200}))}}else if(dt&&(!p.boss||p.boss.hp<=0)){p.boss&&p.boss.hp<=0&&(Z=null);const N=_a(dt,Yt||"마두",$a,t,a);re.hide(),ue.showDialogue({speakerId:dt,speakerName:Yt||"마두",roleTag:"격파",text:N.defeat,mood:"defeat",durationMs:2200}),dt=null}if(p.defenseEvent?.type==="ally"&&p.defenseEvent.status==="success"){const N=t.stages[p.stageId]?.sect;N&&N!=="all"&&mo(`senior_${N}`)}const A=ve().elixir?p.elixir!==void 0?p:Ae?{...p,elixir:{id:Ae,name:qa(Ae,t)?.name,color:qa(Ae,t)?.color,remaining:Na(n,Ae),used:tt}}:p:{...p,elixir:null};ee.update(A);const R=window.__game?.stats?.();if(R&&typeof R.companionStrikeCount=="number"&&(R.companionStrikeCount>V&&R.companionId?(V=R.companionStrikeCount,Wi(R.companionId)):R.companionStrikeCount<V&&(V=R.companionStrikeCount)),ee.el.classList.toggle("cinematic-hide",p.hp<=0),oe.classList.toggle("in-combat",!0),oe.classList.toggle("has-top-banner",ee.hasTopBanner()),oe.classList.toggle("has-perf-chip",ee.hasPerfChip()),p.phase==="levelUp"&&p.levelUp){ea(),xt.hide();const N=p.hp/Math.max(1,p.maxHp),K=!!p.boss||p.elapsedSec>=Math.max(120,(p.stageDurationSec||600)-90),te=Math.round((Zi(n,t.meta).stats.might??0)*100);De.update(p.levelUp,p.characterId,p.sectColor,p.weapons,p.passives,t.skills,{showRecommendations:n.settings.showRecommendations!==!1,confirmTwoTap:n.settings.confirmLevelUpTwoTap===!0,hpRatio:N,bossSoon:K,trainingMightPct:te})}else x||De.update(null);p.phase==="paused"?(ut(),ea(),xt.show(p,t.skills,n.settings)):xt.hide(),pr(p)}function Ta(d,p){if(d.length===0)return;const A=document.activeElement,R=A?d.indexOf(A):-1,N=R<0?0:(R+p+d.length)%d.length,K=d[N];K.focus(),K.scrollIntoView({block:"nearest",behavior:"smooth"})}function bo(d){const p=document.activeElement?.tagName;if(p==="TEXTAREA"||p==="INPUT"){d.key==="Escape"&&fe.isOpenModal()&&(d.preventDefault(),fe.close());return}if(Lt!=="touch"&&d.key!=="Unidentified"&&Ki(!0),(d.code==="KeyM"||d.key==="m"||d.key==="M")&&!d.ctrlKey&&!d.metaKey&&!d.altKey){d.preventDefault(),La();return}if(Oe.isOpenModal()){const R=Oe.el.querySelector('[data-action="guest"]');R&&(d.key==="Enter"||d.code==="Space")&&(d.preventDefault(),R.click());return}if(Le.isOpenModal()){if(d.key==="Escape")d.preventDefault(),Le.close();else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const R=Array.from(Le.el.querySelectorAll("[data-cat]")),N=R.findIndex(K=>K.classList.contains("active"));R.length>0&&R[(Math.max(0,N)+(d.key==="ArrowRight"?1:-1)+R.length)%R.length].click()}return}if(At.isOpenModal()){d.key==="Escape"&&(d.preventDefault(),At.handleEscape());return}if(Ie.isOpenModal()){if(d.key==="Escape")d.preventDefault(),Ie.close();else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const R=Array.from(Ie.el.querySelectorAll("[data-help-tab]")),N=R.findIndex(K=>K.classList.contains("active"));R.length>0&&R[(Math.max(0,N)+(d.key==="ArrowRight"?1:-1)+R.length)%R.length].click()}return}if(Xe.isOpenModal()){if(d.key==="Escape")d.preventDefault(),Xe.close();else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const R=Array.from(Xe.el.querySelectorAll("[data-mastery-char]")),N=R.findIndex(K=>K.classList.contains("active"));R.length>0&&R[(Math.max(0,N)+(d.key==="ArrowRight"?1:-1)+R.length)%R.length].click()}return}if(Te.isOpenModal()){d.key==="Escape"&&(d.preventDefault(),Te.close());return}if(fe.isOpenModal()){d.key==="Escape"&&(d.preventDefault(),fe.close());return}if(Ee.isOpenModal()){if(d.key==="Escape")d.preventDefault(),Ee.close();else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const R=Array.from(Ee.el.querySelectorAll("[data-hub-tab]")),N=R.findIndex(K=>K.classList.contains("active"));R.length>0&&R[(Math.max(0,N)+(d.key==="ArrowRight"?1:-1)+R.length)%R.length].click()}return}if(De.isOpen()){const R=De.getChoiceCount();if(d.shiftKey&&(d.code==="Digit1"||d.code==="Digit2"||d.code==="Digit3")){const K=Number(d.code.slice(-1))-1;if(K>=0&&K<R){d.preventDefault(),De.toggleFlipByIndex(K);return}}const N=Number(d.key);!d.shiftKey&&N>=1&&N<=R?(d.preventDefault(),ye.getActiveTip()==="levelUp"&&Jt("levelUp"),De.chooseByIndex(N-1)):d.key==="ArrowLeft"?(d.preventDefault(),De.moveFocus(-1)):d.key==="ArrowRight"?(d.preventDefault(),De.moveFocus(1)):d.key==="Enter"||d.code==="Space"?(d.preventDefault(),ye.getActiveTip()==="levelUp"&&Jt("levelUp"),De.confirmFocused()):d.key==="Escape"?(d.preventDefault(),De.clearSelection()):(d.key==="r"||d.key==="R")&&De.canReroll()&&(d.preventDefault(),De.triggerRerollWithFlip());return}if(h==="title"){const R=Array.from(se.querySelectorAll(".u1-title-start-btn, .u1-dock-item, .u1-title-ranking-btn, .u1-daily-pill-btn"));if(d.key==="ArrowRight"||d.key==="ArrowDown")d.preventDefault(),Ta(R,1);else if(d.key==="ArrowLeft"||d.key==="ArrowUp")d.preventDefault(),Ta(R,-1);else if(d.key==="Enter"||d.code==="Space"){d.preventDefault();const N=document.activeElement;N&&R.includes(N)?N.click():se.querySelector(".u1-title-start-btn")?.click()}return}if(h==="story"){d.code==="Space"||d.key==="Enter"||d.key==="ArrowRight"?(d.preventDefault(),se.querySelector('[data-action="next"], [data-action="advance"]')?.click()):d.key==="Escape"&&(d.preventDefault(),se.querySelector('[data-action="skip"]')?.click());return}if(h==="ending"){d.code==="Space"||d.key==="Enter"||d.key==="ArrowRight"?(d.preventDefault(),se.querySelector('[data-action="next"], [data-action="advance"], [data-action="result"], [data-action="title"]')?.click()):d.key==="Escape"&&(d.preventDefault(),se.querySelector('[data-action="skip"], [data-action="title"]')?.click());return}if(h==="characters"){if(d.key==="ArrowLeft")d.preventDefault(),se.querySelector('[data-action="prev"]')?.click();else if(d.key==="ArrowRight")d.preventDefault(),se.querySelector('[data-action="next"]')?.click();else if(d.key==="Enter"||d.code==="Space"){d.preventDefault();const R=document.activeElement;R&&se.contains(R)&&R.tagName==="BUTTON"?R.click():se.querySelector('[data-action="confirm"]')?.click()}else d.key==="ArrowDown"?(d.preventDefault(),se.querySelector('[data-action="stage-pick"]')?.focus()):d.key==="m"||d.key==="M"?(d.preventDefault(),se.querySelector('[data-action="mastery"]')?.click()):d.key==="Escape"&&(d.preventDefault(),se.querySelector('[data-action="back"]')?.click());return}if(h==="companion"){const R=Array.from(se.querySelectorAll("[data-companion-id]"));if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const N=R.findIndex(K=>K.classList.contains("active"));if(R.length>0){const K=R[(Math.max(0,N)+(d.key==="ArrowRight"?1:-1)+R.length)%R.length];K.click(),K.scrollIntoView({inline:"nearest",block:"nearest"})}}else d.key==="Enter"||d.code==="Space"?(d.preventDefault(),se.querySelector('[data-action="start"]')?.click()):d.key==="Escape"&&(d.preventDefault(),se.querySelector('[data-action="back"]')?.click());return}if(h==="stages"){const R=Array.from(se.querySelectorAll("[data-stage-id]")),N=Array.from(se.querySelectorAll("[data-diff-id]"));if(d.key==="ArrowDown"||d.key==="ArrowUp"){d.preventDefault();const K=R.findIndex(te=>te.getAttribute("aria-current")==="true");R.length>0&&(R[(Math.max(0,K)+(d.key==="ArrowDown"?1:-1)+R.length)%R.length].click(),window.requestAnimationFrame(()=>{se.querySelector('[aria-current="true"]')?.scrollIntoView({block:"nearest"})}))}else if(d.key==="ArrowLeft"||d.key==="ArrowRight"){d.preventDefault();const K=N.findIndex(te=>te.classList.contains("active"));N.length>0&&N[(Math.max(0,K)+(d.key==="ArrowRight"?1:-1)+N.length)%N.length].click()}else d.key==="Enter"||d.code==="Space"?(d.preventDefault(),se.querySelector('[data-action="start"]')?.click()):d.key==="Escape"&&(d.preventDefault(),se.querySelector('[data-action="back"]')?.click());return}if(h==="training"){const R=Array.from(se.querySelectorAll("[data-upgrade-id]"));if(d.key==="ArrowRight")d.preventDefault(),Ta(R,1);else if(d.key==="ArrowLeft")d.preventDefault(),Ta(R,-1);else if(d.key==="ArrowDown")d.preventDefault(),Ta(R,2);else if(d.key==="ArrowUp")d.preventDefault(),Ta(R,-2);else if(d.key==="Enter"||d.code==="Space"){const N=document.activeElement;N&&R.includes(N)&&(d.preventDefault(),N.click())}else d.key==="Escape"&&(d.preventDefault(),se.querySelector('[data-action="back"]')?.click());return}if(h==="result"){d.key==="Enter"||d.code==="Space"?(d.preventDefault(),se.querySelector('[data-action="retry"]')?.click()):d.key==="Escape"&&(d.preventDefault(),se.querySelector('[data-action="title"]')?.click());return}if(h!=="playing"||!y)return;if(d.key==="Escape"||!Ea()&&(d.code==="KeyP"||d.key==="p"||d.key==="P"))d.preventDefault(),y.phase==="paused"?(fe.close(),e.setPaused(!1)):y.phase==="playing"&&e.setPaused(!0);else if(y.phase==="playing")if(d.code==="Space"){if(d.preventDefault(),Xt())return;ye.getActiveTip()==="dash"&&Jt("dash"),e.triggerDash()}else d.key==="e"||d.key==="E"?(d.preventDefault(),ee.setFirstUltHighlight(!1),ye.getActiveTip()==="ultimate"&&Jt("ultimate"),e.triggerUltimate()):(d.code==="KeyQ"||d.key==="q"||d.key==="Q")&&(d.preventDefault(),Va())}function xo(d){d.preventDefault()}function vo(d){const p=d.target,A=Te.isOpenModal()||fe.isOpenModal()||Ee.isOpenModal()||Le.isOpenModal()||Xe.isOpenModal()||Ie.isOpenModal()||Oe.isOpenModal();if(h==="playing"&&!A&&y?.phase==="playing"){d.preventDefault();return}(!p||!p.closest(".u1-scroll-body, .u1-sheet-body, .u1-mastery-strip, .u1-rank-filter-bar, .u1-login-backdrop, .u1-lu-detail-panel, .u1-lu-back-scroll"))&&d.preventDefault()}function yo(){if(fe.isOpenModal()){fe.close(),ze(h);return}if(Ee.isOpenModal()){Ee.close(),ze(h);return}if(Le.isOpenModal()){Le.close(),ze(h);return}if(Ie.isOpenModal()){Ie.close(),ze(h);return}if(Te.isOpenModal()){Te.close(),ze(h);return}if(Xe.isOpenModal()){Xe.close(),ze(h);return}if(St.isOpenModal()){St.close(),ze(h);return}if(h==="training"||h==="characters"||h==="companion"||h==="stages"){Be="",ct();return}if(h==="hub"){Be="title",ge=null,be=!1,h="title",W();return}if(h==="title"){const d=Date.now();if(d-$e>3e3){$e=d,Me("한 번 더 뒤로 누르면 종료합니다");try{window.history.pushState({gupaScreen:"title-exit-guard"},"")}catch{}}}}window.addEventListener("keydown",bo),window.addEventListener("contextmenu",xo),window.addEventListener("wheel",vo,{passive:!1}),window.addEventListener("popstate",yo),Ki(Ca),ua(n.settings),vt(n.settings),s.recoveredFromCorruption&&Me(a("ui.settings.recoveredToast"));let Qi=null;e.subscribe&&(Qi=e.subscribe(d=>hi(d)));const wo=d=>{const p=d.detail,A=Lo().data;n=p?.save&&typeof p.save=="object"?{...A,...p.save}:A,ua(n.settings),vt(n.settings),Te.refresh(),fe.refreshAuth(),Le.refresh(n,_e()),h!=="playing"&&W()},ko=()=>{Te.refresh(),fe.refreshAuth()},So=d=>{if(!d||typeof d!="object"||At.isOpenModal())return;const p=ia();At.open(el(d,p?.resolveConflict))},$o=d=>{const p=d.detail;So(p)};window.addEventListener("gupa:save-updated",wo),window.addEventListener("gupa:cloud-save-status",ko),window.addEventListener("gupa:cloud-save-conflict",$o);const Mo=ia()?.getPendingConflict?.();if(Mo&&window.setTimeout(()=>So(Mo),150),window.__GUPA_SAVE_SAFETY_UI__={openSaveConflict:d=>At.open(d),closeSaveConflict:()=>At.close(),refreshSaveStatus:()=>{Te.refresh(),fe.refreshAuth()},applyRestoredSave:d=>{n=d,ce(n),ua(n.settings),vt(n.settings),Te.refresh(),fe.refreshAuth(),W()}},y&&y.phase!=="idle")hi(y);else{try{const d=new URLSearchParams(window.location.search).get("screen");d==="ending"?(I=!1,h="ending"):d==="credits"?(I=!0,h="ending"):(d==="stages"||d==="characters"||d==="companion"||d==="training"||d==="story")&&(h=d)}catch{}W(),h==="title"&&(Lc()||!l.hasEnteredOnce()&&!ls())?Oe.open(Tc()?"nickname":"choose"):h==="title"&&Oc()?Le.open(n,t,_e(),l.getConfig(),{scope:jc()}):h==="title"&&!ls()&&_i().then(d=>{h==="title"&&!Oe.isOpenModal()&&Al(d)&&St.open()})}return window.__u1Qa={getData:()=>t,getSave:()=>n,showLevelUpOffer:(d,p)=>{x=!0;const A=Math.round((Zi(n,t.meta).stats.might??0)*100);De.update(d,n.selectedCharacterId||"huashan",t.characters[n.selectedCharacterId||"huashan"]?.color??"#e58aa5",[{id:"plumSword",name:"매화검",icon:"plumSword",level:4,maxLevel:6,evolved:!1}],[{id:"swiftStep",name:"신법",icon:"swiftStep",level:2,maxLevel:5}],t.skills,p??{showRecommendations:n.settings.showRecommendations!==!1,confirmTwoTap:n.settings.confirmLevelUpTwoTap===!0,hpRatio:.7,bossSoon:!1,trainingMightPct:A})},closeLevelUp:()=>{x=!1,De.update(null)},openAccount:()=>Te.open(),closeAccount:()=>Te.close(),simulateAuthSession:d=>{const p=f().mode;b=d;const A=f();A.displayName&&(n={...n,profile:{nickname:A.displayName,updatedAt:Date.now()}}),Te.refresh(),fe.refreshAuth(),(h==="title"||h==="result")&&W(),A.mode!=="google"?w():p!=="google"&&A.mode==="google"&&v()},openScreen:d=>{h=d,W()},openLogin:(d="choose")=>Oe.open(d),closeLogin:()=>Oe.close(),openSettings:()=>fe.open(n.settings,!0),closeSettings:()=>fe.close(),openHelp:(d="power")=>Ie.open(n,t,d),openManual:()=>Ie.openManual(n,t,{sectId:"huashan",subTab:"sects"}),closeHelp:()=>Ie.close(),openRecords:(d="achievements")=>Ee.open(n,t,d),closeRecords:()=>Ee.close(),openRanking:()=>Le.open(n,t,_e(),l.getConfig()),closeRanking:()=>Le.close(),openHubPreview:d=>{le=d??null,h=ve().hub?"hub":"title",W()},setFeatureFlags:d=>{qe=d,fe.setSeclusionFeatureEnabled(ve().seclusion),W()},getFeatureFlags:()=>ve(),openTrainingTab:d=>{je=d,h="training",W()},showHudWithElixir:d=>{h="playing",se.innerHTML="",ee.el.style.display="flex",y={...y??{phase:"playing",characterId:n.selectedCharacterId||"huashan",sectColor:t.characters[n.selectedCharacterId]?.color??"#e58aa5",stageId:n.selectedStageId||"ch01",difficultyId:n.selectedDifficultyId||"normal",elapsedSec:185,stageDurationSec:600,hp:72,maxHp:100,shield:0,xp:45,xpToNext:100,level:7,kills:214,silver:185,weapons:[],passives:[],dash:{cooldownRemaining:0,cooldownMax:3,charges:1,maxCharges:1},ultimate:{id:"petalStorm",name:"만천화우",gauge:68,ready:!1,activeRemaining:0,bars:1,maxBars:3,barProgress:.4},boss:null,defenseEvent:null,levelUp:null,result:null},phase:"playing",elixir:ve().elixir?d:null},ee.update(y)},openChangelog:()=>St.open(),closeChangelog:()=>St.close(),openSaveConflict:d=>At.open(d),closeSaveConflict:()=>At.close(),showBossIntro:d=>fo(d),showDialogue:d=>ue.showDialogue(d),showHeroSpeech:d=>ue.showHeroSpeech(d),openStoryReplay:(d,p="intro")=>{y&&(y.phase==="playing"||y.phase==="paused"||y.phase==="levelUp")&&e.endRun("returnToTitle"),Ot=!1,at=p,_t=!1,n={...n,selectedStageId:d},h="story",W()},openEnding:d=>{y&&(y.phase==="playing"||y.phase==="paused"||y.phase==="levelUp")&&e.endRun("returnToTitle"),ra=!1,I=!1,d&&(n={...n,selectedCharacterId:d}),h="ending",W()},openTournament:(d="bracket",p)=>{da();const A=Ia(t);if(Y=ga(n.selectedCharacterId||"huashan",t,A,20261130),Rt=null,d==="swap"){const R=Da(Y);Y=bn(Y,{roundId:"qf",won:!0,byDecision:!1,playerHpPct:68,opponentHpPct:0,elapsedSec:47,opponent:R})}else if(d==="result"&&p?.simulateChampion){for(const K of["qf","sf","final"]){const te=Da(Y);Y=bn(Y,{roundId:K,won:!0,byDecision:!1,playerHpPct:64,opponentHpPct:0,elapsedSec:52,opponent:te})}const R=ft(),N=es(n,Y,t,A,R.version);Rt=N,n=N.updatedSave,ce(n)}nt=d,h="tournament",W()},showTournamentHud:d=>{const p=Ia(t);Y||(Y=ga(n.selectedCharacterId||"huashan",t,p,20261130));const A=Da(Y),R=t.characters[Y.playerSectId]??ae.huashan;da(),se.innerHTML="",ee.el.style.display="none",oe.classList.add("in-tournament-duel");const N={roundId:"qf",roundName:"8강",timeRemainingSec:74,isOvertime:!1,playerSectId:R.id??Y.playerSectId,playerSectName:R.sect,playerName:R.name,playerColor:R.color,playerHp:740,playerMaxHp:920,playerUltPct:68,playerDashCd:0,playerDashMax:2.2,opponentSectId:A.sectId,opponentSectName:A.sectName,opponentName:A.name,opponentTitle:A.title,opponentColor:A.color,opponentIntroLine:A.master?.introLine||"한 수 겨뤄 봅시다.",opponentHp:580,opponentMaxHp:940,opponentUltPct:45,status:"fighting",...d};X=N,ot.update(N)},showResult:(d,p)=>{if(typeof p?.chapterStreak=="number"?ie=Math.max(0,Math.floor(p.chapterStreak)):ie=d.victory?Math.max(1,ie):0,ne=p?.autoContinueDelaySec,typeof p?.autoContinueChapter=="boolean"&&(n={...n,settings:{...n.settings,autoContinueChapter:p.autoContinueChapter}}),typeof p?.trainingTotalLevels=="number"){const A=Math.max(0,Math.floor(p.trainingTotalLevels));n={...n,upgrades:A>0?{attack:A}:{}}}h="result",y={phase:d.victory?"victory":"defeat",characterId:d.characterId,sectColor:t.characters[d.characterId]?.color??"#e58aa5",stageId:d.stageId,difficultyId:d.difficultyId,elapsedSec:d.elapsedSec,stageDurationSec:600,hp:d.victory?100:0,maxHp:100,shield:0,xp:0,xpToNext:100,level:d.level,kills:d.kills,silver:d.silverEarned,weapons:[],passives:[],dash:{cooldownRemaining:0,cooldownMax:3,charges:1,maxCharges:1},ultimate:{id:"petalStorm",name:"만천화우",gauge:0,ready:!1,activeRemaining:0},boss:null,defenseEvent:null,levelUp:null,result:d},W()},triggerAchRibbon:d=>Ee.showBrushRibbon(d)},{render(d){hi(d)},openScreen(d){Tt(),$=0,h=d==="tournament"&&!ve().tournament||d==="hub"&&!ve().hub?"title":d,d==="playing"&&y?hi(y):W()},openSettings(d){d?fe.open(n.settings,h!=="playing"):fe.close()},openRecords(d="history"){Ee.open(n,t,d)},notify(d){d.type==="playerHurt"?sr():d.type==="ultimateCast"?ho(a("ui.hud.ultimate"),d.name,d.sectColor):d.type==="evolutionAwaken"?ho(a("ui.hud.evolutionAwaken"),d.name,d.sectColor):d.type==="companionAppear"?Wi(d.companionId,d.skillName||d.name):d.type==="toast"&&Me(d.text)},destroy(){Se("result"),Se("ranking"),Se("training"),Se("levelup"),Se("hud-silver"),window.removeEventListener("keydown",bo),window.removeEventListener("contextmenu",xo),window.removeEventListener("wheel",vo),window.removeEventListener("popstate",yo),window.removeEventListener("gupa:save-updated",wo),window.removeEventListener("gupa:cloud-save-status",ko),window.removeEventListener("gupa:cloud-save-conflict",$o),r.destroy(),re.destroy(),ue.destroy(),da(),ot.destroy(),pi.destroy(),Ge.destroy(),Ya(),Qi&&Qi(),P!==null&&window.clearTimeout(P),he!==null&&window.clearTimeout(he),Vi(),Tt(),F!==null&&window.clearTimeout(F),oe.remove()}}}export{Nr as L,aa as g,vd as m,zt as v};
